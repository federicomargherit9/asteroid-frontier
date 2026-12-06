(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,ee=1022,M=1023,te=1026,N=1027,ne=1028,re=1029,ie=1030,ae=1031,oe=1033,se=33776,ce=33777,le=33778,P=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,De=37814,Oe=37815,ke=37816,Ae=37817,je=37818,Me=37819,Ne=37820,Pe=37821,F=36492,Fe=36494,Ie=36495,Le=36283,I=36284,Re=36285,L=36286,R=2300,ze=2301,Be=2302,Ve=2303,He=2400,Ue=2401,We=2402,Ge=3200,Ke=`srgb`,qe=`srgb-linear`,Je=`linear`,Ye=`srgb`,Xe=7680,Ze=35044,Qe=2e3;function $e(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nt(){let e=tt(`canvas`);return e.style.display=`block`,e}var rt={};function it(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function at(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ot(...e){let t=e.join(` `);t in rt||(rt[t]=!0,z(...e))}function st(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},lt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ut=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dt=Math.PI/180,ft=180/Math.PI;function pt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ut[e&255]+ut[e>>8&255]+ut[e>>16&255]+ut[e>>24&255]+`-`+ut[t&255]+ut[t>>8&255]+`-`+ut[t>>16&15|64]+ut[t>>24&255]+`-`+ut[n&63|128]+ut[n>>8&255]+`-`+ut[n>>16&255]+ut[n>>24&255]+ut[r&255]+ut[r>>8&255]+ut[r>>16&255]+ut[r>>24&255]).toLowerCase()}function mt(e,t,n){return Math.max(t,Math.min(n,e))}function ht(e,t){return(e%t+t)%t}function gt(e,t,n){return(1-n)*e+n*t}function _t(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function vt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yt(e,t){if(t.constructor===Float32Array)return e;let n=vt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function bt(e,t){if(t.constructor===Float32Array)return e;let n=vt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}o=Symbol.iterator;var V=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=V,e.prototype.isVector2=!0;var xt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var H=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ct.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ct.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return St.copy(this).projectOnVector(e),this.sub(St)}reflect(e){return this.sub(St.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=H,t.prototype.isVector3=!0;var St=new H,Ct=new xt,U=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ot(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wt.makeScale(e,t)),this}rotate(e){return ot(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wt.makeRotation(-e)),this}translate(e,t){return ot(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=U,n.prototype.isMatrix3=!0;var wt=new U,Tt=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Et=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dt(){let e={enabled:!0,workingColorSpace:qe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=kt(e.r),e.g=kt(e.g),e.b=kt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=At(e.r),e.g=At(e.g),e.b=At(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Je:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[qe]:{primaries:t,whitePoint:r,transfer:Je,toXYZ:Tt,fromXYZ:Et,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:Tt,fromXYZ:Et,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),e}var Ot=Dt();function kt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function At(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var jt,Mt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jt===void 0&&(jt=tt(`canvas`)),jt.width=e.width,jt.height=e.height;let t=jt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=jt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=kt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(kt(t[e]/255)*255):t[e]=kt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Nt=0,Pt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nt++}),this.uuid=pt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ft(r[t].image)):e.push(Ft(r[t]))}else e=Ft(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ft(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Mt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var It=0,Lt=new H,Rt=class e extends lt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=M,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:It++}),this.uuid=pt(),this.name=``,this.source=new Pt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lt).x}get height(){return this.source.getSize(Lt).y}get depth(){return this.source.getSize(Lt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=300,Rt.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var zt=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=zt,r.prototype.isVector4=!0;var Bt=class extends lt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Rt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Pt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Vt=class extends Bt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ht=class extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ut=class extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Wt=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Gt.setFromMatrixColumn(e,0).length(),i=1/Gt.setFromMatrixColumn(e,1).length(),a=1/Gt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qt,e,Jt)}lookAt(e,t,n){let r=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Yt.crossVectors(n,Zt),Yt.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Yt.crossVectors(n,Zt)),Yt.normalize(),Xt.crossVectors(Zt,Yt),r[0]=Yt.x,r[4]=Xt.x,r[8]=Zt.x,r[1]=Yt.y,r[5]=Xt.y,r[9]=Zt.y,r[2]=Yt.z,r[6]=Xt.z,r[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Gt.set(r[0],r[1],r[2]).length(),o=Gt.set(r[4],r[5],r[6]).length(),s=Gt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Kt.copy(this);let c=1/a,l=1/o,u=1/s;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=l,Kt.elements[5]*=l,Kt.elements[6]*=l,Kt.elements[8]*=u,Kt.elements[9]*=u,Kt.elements[10]*=u,t.setFromRotationMatrix(Kt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=Wt,i.prototype.isMatrix4=!0;var Gt=new H,Kt=new Wt,qt=new H(0,0,0),Jt=new H(1,1,1),Yt=new H,Xt=new H,Zt=new H,Qt=new Wt,$t=new xt,en=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-mt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $t.setFromEuler(this),this.setFromQuaternion($t,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER=`XYZ`;var tn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},nn=0,rn=new H,an=new xt,on=new Wt,sn=new H,cn=new H,ln=new H,un=new xt,dn=new H(1,0,0),fn=new H(0,1,0),pn=new H(0,0,1),mn={type:`added`},hn={type:`removed`},gn={type:`childadded`,child:null},_n={type:`childremoved`,child:null},vn=class e extends lt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nn++}),this.uuid=pt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new en,r=new xt,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new U}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return an.setFromAxisAngle(e,t),this.quaternion.multiply(an),this}rotateOnWorldAxis(e,t){return an.setFromAxisAngle(e,t),this.quaternion.premultiply(an),this}rotateX(e){return this.rotateOnAxis(dn,e)}rotateY(e){return this.rotateOnAxis(fn,e)}rotateZ(e){return this.rotateOnAxis(pn,e)}translateOnAxis(e,t){return rn.copy(e).applyQuaternion(this.quaternion),this.position.add(rn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dn,e)}translateY(e){return this.translateOnAxis(fn,e)}translateZ(e){return this.translateOnAxis(pn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sn.copy(e):sn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),cn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(cn,sn,this.up):on.lookAt(sn,cn,this.up),this.quaternion.setFromRotationMatrix(on),r&&(on.extractRotation(r.matrixWorld),an.setFromRotationMatrix(on),this.quaternion.premultiply(an.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mn),gn.child=e,this.dispatchEvent(gn),gn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hn),_n.child=e,this.dispatchEvent(_n),_n.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),on.multiply(e.parent.matrixWorld)),e.applyMatrix4(on),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mn),gn.child=e,this.dispatchEvent(gn),gn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cn,e,ln),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cn,un,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};vn.DEFAULT_UP=new H(0,1,0),vn.DEFAULT_MATRIX_AUTO_UPDATE=!0,vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=class extends vn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bn={type:`move`},xn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Cn={h:0,s:0,l:0},wn={h:0,s:0,l:0};function Tn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ot.workingColorSpace){if(e=ht(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Tn(i,r,e+1/3),this.g=Tn(i,r,e),this.b=Tn(i,r,e-1/3)}return Ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Ke){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=Sn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kt(e.r),this.g=kt(e.g),this.b=kt(e.b),this}copyLinearToSRGB(e){return this.r=At(e.r),this.g=At(e.g),this.b=At(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return Ot.workingToColorSpace(En.copy(this),e),Math.round(mt(En.r*255,0,255))*65536+Math.round(mt(En.g*255,0,255))*256+Math.round(mt(En.b*255,0,255))}getHexString(e=Ke){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(En.copy(this),t);let n=En.r,r=En.g,i=En.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Ke){Ot.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,r=En.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(wn);let n=gt(Cn.h,wn.h,t),r=gt(Cn.s,wn.s,t),i=gt(Cn.l,wn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new W;W.NAMES=Sn;var Dn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},On=class extends vn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new H,An=new H,jn=new H,Mn=new H,Nn=new H,Pn=new H,Fn=new H,In=new H,Ln=new H,Rn=new H,zn=new zt,Bn=new zt,Vn=new zt,Hn=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),kn.subVectors(e,t),r.cross(kn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){kn.subVectors(r,t),An.subVectors(n,t),jn.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(An),s=kn.dot(jn),c=An.dot(An),l=An.dot(jn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Mn)!==null&&Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Mn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Mn.x),s.addScaledVector(a,Mn.y),s.addScaledVector(o,Mn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return zn.setScalar(0),Bn.setScalar(0),Vn.setScalar(0),zn.fromBufferAttribute(e,t),Bn.fromBufferAttribute(e,n),Vn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(zn,i.x),a.addScaledVector(Bn,i.y),a.addScaledVector(Vn,i.z),a}static isFrontFacing(e,t,n,r){return kn.subVectors(n,t),An.subVectors(e,t),kn.cross(An).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),kn.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Nn.subVectors(r,n),Pn.subVectors(i,n),In.subVectors(e,n);let s=Nn.dot(In),c=Pn.dot(In);if(s<=0&&c<=0)return t.copy(n);Ln.subVectors(e,r);let l=Nn.dot(Ln),u=Pn.dot(Ln);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Nn,a);Rn.subVectors(e,i);let f=Nn.dot(Rn),p=Pn.dot(Rn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Pn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Fn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Fn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Nn,a).addScaledVector(Pn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Gn):Gn.fromBufferAttribute(r,t),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Kn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Kn.copy(e.boundingBox)),Kn.applyMatrix4(e.matrixWorld),this.union(Kn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($n),er.subVectors(this.max,$n),qn.subVectors(e.a,$n),Jn.subVectors(e.b,$n),Yn.subVectors(e.c,$n),Xn.subVectors(Jn,qn),Zn.subVectors(Yn,Jn),Qn.subVectors(qn,Yn);let t=[0,-Xn.z,Xn.y,0,-Zn.z,Zn.y,0,-Qn.z,Qn.y,Xn.z,0,-Xn.x,Zn.z,0,-Zn.x,Qn.z,0,-Qn.x,-Xn.y,Xn.x,0,-Zn.y,Zn.x,0,-Qn.y,Qn.x,0];return!rr(t,qn,Jn,Yn,er)||(t=[1,0,0,0,1,0,0,0,1],!rr(t,qn,Jn,Yn,er))?!1:(tr.crossVectors(Xn,Zn),t=[tr.x,tr.y,tr.z],rr(t,qn,Jn,Yn,er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wn=[new H,new H,new H,new H,new H,new H,new H,new H],Gn=new H,Kn=new Un,qn=new H,Jn=new H,Yn=new H,Xn=new H,Zn=new H,Qn=new H,$n=new H,er=new H,tr=new H,nr=new H;function rr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){nr.fromArray(e,a);let o=i.x*Math.abs(nr.x)+i.y*Math.abs(nr.y)+i.z*Math.abs(nr.z),s=t.dot(nr),c=n.dot(nr),l=r.dot(nr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ir=new H,ar=new V,or=0,sr=class extends lt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:or++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ze,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:vt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXY(t,ar.x,ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix4(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyNormalMatrix(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.transformDirection(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?yt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bt(e,this.array):Math.round(e*t)}},cr=class extends sr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lr=class extends sr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ur=class extends sr{constructor(e,t,n){super(new Float32Array(e),t,n)}},dr=new Un,fr=new H,pr=new H,mr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?dr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(pr)),this.expandByPoint(fr.copy(e.center).sub(pr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hr=0,gr=new Wt,_r=new vn,vr=new H,yr=new Un,br=new Un,xr=new H,Sr=class e extends lt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=pt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new($e(e)?lr:cr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gr.makeRotationFromQuaternion(e),this.applyMatrix4(gr),this}rotateX(e){return gr.makeRotationX(e),this.applyMatrix4(gr),this}rotateY(e){return gr.makeRotationY(e),this.applyMatrix4(gr),this}rotateZ(e){return gr.makeRotationZ(e),this.applyMatrix4(gr),this}translate(e,t,n){return gr.makeTranslation(e,t,n),this.applyMatrix4(gr),this}scale(e,t,n){return gr.makeScale(e,t,n),this.applyMatrix4(gr),this}lookAt(e){return _r.lookAt(e),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ur(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yr.setFromBufferAttribute(n),this.morphTargetsRelative?(xr.addVectors(this.boundingBox.min,yr.min),this.boundingBox.expandByPoint(xr),xr.addVectors(this.boundingBox.max,yr.max),this.boundingBox.expandByPoint(xr)):(this.boundingBox.expandByPoint(yr.min),this.boundingBox.expandByPoint(yr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(yr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];br.setFromBufferAttribute(n),this.morphTargetsRelative?(xr.addVectors(yr.min,br.min),yr.expandByPoint(xr),xr.addVectors(yr.max,br.max),yr.expandByPoint(xr)):(yr.expandByPoint(br.min),yr.expandByPoint(br.max))}yr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xr.fromBufferAttribute(a,t),o&&(vr.fromBufferAttribute(e,t),xr.add(vr)),r=Math.max(r,n.distanceToSquared(xr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new sr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new sr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xr.fromBufferAttribute(e,t),xr.normalize(),e.setXYZ(t,xr.x,xr.y,xr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new sr(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ze,this.updateRanges=[],this.version=0,this.uuid=pt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Tr=new H,Er=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:vt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix4(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyNormalMatrix(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.transformDirection(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){it(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new sr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){it(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?yt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bt(e,this.data.array):Math.round(e*t)}},Dr=new H,Or=new H,kr=new U,Ar=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Dr.subVectors(n,t).cross(Or.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Dr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kr.getNormalMatrix(e),r=this.coplanarPoint(Dr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jr=0,Mr=class extends lt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jr++}),this.uuid=pt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xe,this.stencilZFail=Xe,this.stencilZPass=Xe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ar().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Nr=class extends Mr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pr,Fr=new H,Ir=new H,Lr=new H,Rr=new V,zr=new V,Br=new Wt,Vr=new H,Hr=new H,Ur=new H,Wr=new V,Gr=new V,Kr=new V,qr=class extends vn{constructor(e=new Nr){if(super(),this.isSprite=!0,this.type=`Sprite`,Pr===void 0){Pr=new Sr;let e=new Cr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute(`position`,new Er(e,3,0,!1)),Pr.setAttribute(`uv`,new Er(e,2,3,!1))}this.geometry=Pr,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ir.setFromMatrixScale(this.matrixWorld),Br.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Lr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Jr(Vr.set(-.5,-.5,0),Lr,a,Ir,r,i),Jr(Hr.set(.5,-.5,0),Lr,a,Ir,r,i),Jr(Ur.set(.5,.5,0),Lr,a,Ir,r,i),Wr.set(0,0),Gr.set(1,0),Kr.set(1,1);let o=e.ray.intersectTriangle(Vr,Hr,Ur,!1,Fr);if(o===null&&(Jr(Hr.set(-.5,.5,0),Lr,a,Ir,r,i),Gr.set(0,1),o=e.ray.intersectTriangle(Vr,Ur,Hr,!1,Fr),o===null))return;let s=e.ray.origin.distanceTo(Fr);s<e.near||s>e.far||t.push({distance:s,point:Fr.clone(),uv:Hn.getInterpolation(Fr,Vr,Hr,Ur,Wr,Gr,Kr,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Jr(e,t,n,r,i,a){Rr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?zr.copy(Rr):(zr.x=a*Rr.x-i*Rr.y,zr.y=i*Rr.x+a*Rr.y),e.copy(t),e.x+=zr.x,e.y+=zr.y,e.applyMatrix4(Br)}var Yr=new H,Xr=new H,Zr=new H,Qr=new H,$r=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yr.copy(this.origin).addScaledVector(this.direction,t),Yr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Xr.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Qr.copy(this.origin).sub(Xr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Zr),o=Qr.dot(this.direction),s=-Qr.dot(Zr),c=Qr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Xr).addScaledVector(Zr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Yr.subVectors(e.center,this.origin);let n=Yr.dot(this.direction),r=Yr.dot(Yr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,ce=ee-N*M,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=ne*(le*D+P*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ti=new Wt,ni=new $r,ri=new mr,ii=new H,ai=new H,oi=new H,si=new H,ci=new H,li=new H,ui=new H,di=new H,G=class extends vn{constructor(e=new Sr,t=new ei){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){li.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ci.fromBufferAttribute(s,e),a?li.addScaledVector(ci,r):li.addScaledVector(ci.sub(t),r))}t.add(li)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ri.copy(n.boundingSphere),ri.applyMatrix4(i),ni.copy(e.ray).recast(e.near),ri.containsPoint(ni.origin)===!1&&(ni.intersectSphere(ri,ii)===null||ni.origin.distanceToSquared(ii)>(e.far-e.near)**2)||(ti.copy(i).invert(),ni.copy(e.ray).applyMatrix4(ti),(n.boundingBox===null||ni.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=pi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=pi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=pi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=pi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;di.copy(s),di.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(di);return l<n.near||l>n.far?null:{distance:l,point:di.clone(),object:e}}function pi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ai),e.getVertexPosition(c,oi),e.getVertexPosition(l,si);let u=fi(e,t,n,r,ai,oi,si,ui);if(u){let e=new H;Hn.getBarycoord(ui,ai,oi,si,e),i&&(u.uv=Hn.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=Hn.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=Hn.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Hn.getNormal(ai,oi,si,t.normal),u.face=t,u.barycoord=e}return u}var mi=class extends Rt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hi=new mr,gi=new V(.5,.5),_i=new H,vi=class{constructor(e=new Ar,t=new Ar,n=new Ar,r=new Ar,i=new Ar,a=new Ar){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){return hi.center.set(0,0,0),hi.radius=.7071067811865476+gi.distanceTo(e.center),hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_i.x=r.normal.x>0?e.max.x:e.min.x,_i.y=r.normal.y>0?e.max.y:e.min.y,_i.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_i)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yi=new Wt,bi=class e{constructor(){this.coordinateSystem=Qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vi),n[e].setFromProjectionMatrix(yi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xi=class extends Mr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Si=new H,Ci=new H,wi=new Wt,Ti=new $r,Ei=new mr,Di=new H,Oi=new H,ki=class extends vn{constructor(e=new Sr,t=new xi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Si.fromBufferAttribute(t,e-1),Ci.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Si.distanceTo(Ci);e.setAttribute(`lineDistance`,new ur(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ei.copy(n.boundingSphere),Ei.applyMatrix4(r),Ei.radius+=i,e.ray.intersectsSphere(Ei)===!1)return;wi.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(wi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ai(this,e,Ti,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ai(this,e,Ti,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ai(this,e,Ti,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ai(this,e,Ti,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ai(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Si.fromBufferAttribute(s,i),Ci.fromBufferAttribute(s,a),n.distanceSqToSegment(Si,Ci,Di,Oi)>r)return;Di.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Di);if(!(c<t.near||c>t.far))return{distance:c,point:Oi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ji=class extends Mr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mi=new Wt,Ni=new $r,Pi=new mr,Fi=new H,Ii=class extends vn{constructor(e=new Sr,t=new ji){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pi.copy(n.boundingSphere),Pi.applyMatrix4(r),Pi.radius+=i,e.ray.intersectsSphere(Pi)===!1)return;Mi.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Mi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Fi.fromBufferAttribute(l,n),Li(Fi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Fi.fromBufferAttribute(l,a),Li(Fi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Li(e,t,n,r,i,a,o){let s=Ni.distanceSqToPoint(e);if(s<n){let n=new H;Ni.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ri=class extends Rt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zi=class extends Rt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bi=class extends Rt{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vi=class extends Bi{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hi=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class e extends Sr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ur(c,3)),this.setAttribute(`normal`,new ur(l,3)),this.setAttribute(`uv`,new ur(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class e extends Sr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ur(o,3)),this.setAttribute(`normal`,new ur(s,3)),this.setAttribute(`uv`,new ur(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gi=class e extends Sr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ur(a,3)),this.setAttribute(`normal`,new ur(o,3)),this.setAttribute(`uv`,new ur(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ki=class e extends Sr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ur(u,3)),this.setAttribute(`normal`,new ur(d,3)),this.setAttribute(`uv`,new ur(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class e extends Ki{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class e extends Sr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new ur(i,3)),this.setAttribute(`normal`,new ur(i.slice(),3)),this.setAttribute(`uv`,new ur(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Yi=class e extends Ji{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Xi=class e extends Ji{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Zi=class e extends Ji{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Qi=class e extends Sr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ur(p,3)),this.setAttribute(`normal`,new ur(m,3)),this.setAttribute(`uv`,new ur(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},$i=class e extends Sr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ur(p,3)),this.setAttribute(`normal`,new ur(m,3)),this.setAttribute(`uv`,new ur(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ea=class e extends Ji{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ta=class e extends Sr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ur(c,3)),this.setAttribute(`normal`,new ur(l,3)),this.setAttribute(`uv`,new ur(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function na(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ia(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ia(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ra(e){let t={};for(let n=0;n<e.length;n++){let r=na(e[n]);for(let e in r)t[e]=r[e]}return t}function ia(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function aa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function oa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ot.workingColorSpace}var sa={clone:na,merge:ra},ca=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,la=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ua=class extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ca,this.fragmentShader=la,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=na(e.uniforms),this.uniformsGroups=aa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new zt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Wt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},da=class extends ua{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fa=class extends Mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pa=class extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ge,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ha(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ga(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _a=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},va=class extends _a{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:He,endingEnd:He}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ue:i=e,o=2*t-n;break;case We:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ue:a=e,s=2*n-t;break;case We:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ya=class extends _a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ba=class extends _a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xa=class extends _a{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wa(n,t,g,y,r);i[p]=Sa(x,o,_,b,m)}return i}};function Sa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ca(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wa(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Sa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ca(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ta=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ga(e.settings)&&(n.settings={inTangents:ha(e.settings.inTangents,Array),outTangents:ha(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case R:t=this.InterpolantFactoryMethodDiscrete;break;case ze:t=this.InterpolantFactoryMethodLinear;break;case Be:t=this.InterpolantFactoryMethodSmooth;break;case Ve:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R;case this.InterpolantFactoryMethodLinear:return ze;case this.InterpolantFactoryMethodSmooth:return Be;case this.InterpolantFactoryMethodBezier:return Ve}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ga(this.settings)&&(Ea(this.settings.inTangents,e),Ea(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ga(this.settings)&&(Da(this.settings.inTangents,e),Da(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Be,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ga(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ea(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Da(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ta.prototype.ValueTypeName=``,Ta.prototype.TimeBufferType=Float32Array,Ta.prototype.ValueBufferType=Float32Array,Ta.prototype.DefaultInterpolation=ze;var Oa=class extends Ta{constructor(e,t,n){super(e,t,n)}};Oa.prototype.ValueTypeName=`bool`,Oa.prototype.ValueBufferType=Array,Oa.prototype.DefaultInterpolation=R,Oa.prototype.InterpolantFactoryMethodLinear=void 0,Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Ta{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName=`color`;var Aa=class extends Ta{constructor(e,t,n,r){super(e,t,n,r)}};Aa.prototype.ValueTypeName=`number`;var ja=class extends _a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ma=class extends Ta{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName=`quaternion`,Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Ta{constructor(e,t,n){super(e,t,n)}};Na.prototype.ValueTypeName=`string`,Na.prototype.ValueBufferType=Array,Na.prototype.DefaultInterpolation=R,Na.prototype.InterpolantFactoryMethodLinear=void 0,Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Ta{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName=`vector`;var Fa=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ia=class extends Fa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},La=new Wt,Ra=new H,za=new H,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ra.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ra),za.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(za),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){La.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(La,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(La)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Va=new H,Ha=new xt,Ua=new H,Wa=class extends vn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Ha,Ua),Ua.x===1&&Ua.y===1&&Ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Ua.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Va,Ha,Ua),Ua.x===1&&Ua.y===1&&Ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Ua.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ga=new H,Ka=new V,qa=new V,Ja=class extends Wa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ft*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ft*2*Math.atan(Math.tan(dt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ga.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ga.x,Ga.y).multiplyScalar(-e/Ga.z),Ga.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ga.x,Ga.y).multiplyScalar(-e/Ga.z)}getViewSize(e,t){return this.getViewBounds(e,Ka,qa),t.subVectors(qa,Ka)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ya=class extends Ba{constructor(){super(new Ja(90,1,.5,500)),this.isPointLightShadow=!0}},Xa=class extends Fa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ya}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Za=class extends Wa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qa=class extends Ba{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Qa}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},eo=-90,to=1,no=class extends vn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ja(eo,to,e,t);r.layers=this.layers,this.add(r);let i=new Ja(eo,to,e,t);i.layers=this.layers,this.add(i);let a=new Ja(eo,to,e,t);a.layers=this.layers,this.add(a);let o=new Ja(eo,to,e,t);o.layers=this.layers,this.add(o);let s=new Ja(eo,to,e,t);s.layers=this.layers,this.add(s);let c=new Ja(eo,to,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ro=class extends Ja{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},io=`\\[\\]\\.:\\/`,ao=RegExp(`[\\[\\]\\.:\\/]`,`g`),oo=`[^\\[\\]\\.:\\/]`,so=`[^`+io.replace(`\\.`,``)+`]`,co=`((?:WC+[\\/:])*)`.replace(`WC`,oo),lo=`(WCOD+)?`.replace(`WCOD`,so),uo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,oo),fo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,oo),po=RegExp(`^`+co+lo+uo+fo+`$`),mo=[`material`,`materials`,`bones`,`map`],ho=class{constructor(e,t,n){let r=n||go.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},go=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ao,``)}static parseTrackName(e){let t=po.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};go.Composite=ho,go.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},go.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},go.prototype.GetterByBindingType=[go.prototype._getValue_direct,go.prototype._getValue_array,go.prototype._getValue_arrayElement,go.prototype._getValue_toArray],go.prototype.SetterByBindingTypeAndVersioning=[[go.prototype._setValue_direct,go.prototype._setValue_direct_setNeedsUpdate,go.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[go.prototype._setValue_array,go.prototype._setValue_array_setNeedsUpdate,go.prototype._setValue_array_setMatrixWorldNeedsUpdate],[go.prototype._setValue_arrayElement,go.prototype._setValue_arrayElement_setNeedsUpdate,go.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[go.prototype._setValue_fromArray,go.prototype._setValue_fromArray_setNeedsUpdate,go.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function _o(e,t,n,r){let i=vo(r);switch(n){case j:return e*t;case ne:case re:return e*t/i.components*i.byteLength;case ie:case ae:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case M:case oe:return e*t*4/i.components*i.byteLength;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ne:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Pe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case F:case Fe:case Ie:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Le:case I:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Re:case L:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vo(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function yo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},xo={basic:{uniforms:ra([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:ra([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:ra([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:ra([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:ra([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:ra([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:ra([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:ra([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:ra([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:ra([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:ra([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:ra([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:ra([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};xo.physical={uniforms:ra([xo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var So={r:0,b:0,g:0},Co=new Wt,wo=new U;wo.set(-1,0,0,0,1,0,0,0,1);function To(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new Ui(1,1,1),new ua({name:`BackgroundCubeMaterial`,uniforms:na(xo.backgroundCube.uniforms),vertexShader:xo.backgroundCube.vertexShader,fragmentShader:xo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Co.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wo),l.material.toneMapped=Ot.getTransfer(i.colorSpace)!==Ye,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new Qi(2,2),new ua({name:`BackgroundMaterial`,uniforms:na(xo.background.uniforms),vertexShader:xo.background.vertexShader,fragmentShader:xo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(i.colorSpace)!==Ye,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(So,oa(e)),n.buffers.color.setClear(So.r,So.g,So.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Eo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Do(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Oo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ko(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ar,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ao=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ri(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),i=new ua({name:`CubemapFromEquirect`,uniforms:na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new no(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},jo=256,Mo=3,No=20,Po=256,Fo=16,Io=3,Lo=new H,Ro=new W,zo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new no(1,10,null),this._boxMesh=new G(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Lo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ro));let h=new no(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ko(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Go(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jo,_t(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?jo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bo(e,!1,!1),n=Math.log2(e)-Mo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ko()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Go()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ho(),this._integrationMaterial=Uo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Fo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Io)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Po*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Bo(e,t,n){return new Ao(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:qe,depthBuffer:n})}function Vo(e,t,n){return new ua({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ho(){return Vo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Po}u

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
	`)}function Uo(){return Vo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fo}},`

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
	`)}function Wo(){return Vo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${No}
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
	`)}function Go(){return Vo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ko(){return Vo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Ao(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new zo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new zo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Jo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Yo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?lr:cr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Xo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Zo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Qo(e,t,n){let r=new WeakMap,i=new zt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ht(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function $o(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var es={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ts(e,t,n,r,i,a){let o=new Vt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Sr;u.setAttribute(`position`,new ur([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ur([0,2,0,0,2,0],2));let d=new da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new Za(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Vt(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new Vt(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Bi(t,n),a===!0&&(l.format=N,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ot.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=es[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ns=new Rt,rs=new Bi(1,1),is=new Vi(1),as=new Ht,os=new Ut,ss=new Ri,cs=[],ls=[],us=new Float32Array(16),ds=new Float32Array(9),fs=new Float32Array(4);function ps(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cs[i];if(a===void 0&&(a=new Float32Array(i),cs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ms(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gs(e,t){let n=ls[t];n===void 0&&(n=new Int32Array(t),ls[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _s(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2fv(this.addr,t),hs(n,t)}}function ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ms(n,t))return;e.uniform3fv(this.addr,t),hs(n,t)}}function bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4fv(this.addr,t),hs(n,t)}}function xs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;fs.set(r),e.uniformMatrix2fv(this.addr,!1,fs),hs(n,r)}}function Ss(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;ds.set(r),e.uniformMatrix3fv(this.addr,!1,ds),hs(n,r)}}function Cs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;us.set(r),e.uniformMatrix4fv(this.addr,!1,us),hs(n,r)}}function ws(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2iv(this.addr,t),hs(n,t)}}function Es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ms(n,t))return;e.uniform3iv(this.addr,t),hs(n,t)}}function Ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4iv(this.addr,t),hs(n,t)}}function Os(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2uiv(this.addr,t),hs(n,t)}}function As(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ms(n,t))return;e.uniform3uiv(this.addr,t),hs(n,t)}}function js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4uiv(this.addr,t),hs(n,t)}}function Ms(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ns(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ms(rs):ns,n.setTexture2D(t||a,i)}function Ps(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||os,i)}function Fs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ms(is):ss,n.setTextureCube(t||a,i)}function Is(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||as,i)}function Ls(e){switch(e){case 5126:return _s;case 35664:return vs;case 35665:return ys;case 35666:return bs;case 35674:return xs;case 35675:return Ss;case 35676:return Cs;case 5124:case 35670:return ws;case 35667:case 35671:return Ts;case 35668:case 35672:return Es;case 35669:case 35673:return Ds;case 5125:return Os;case 36294:return ks;case 36295:return As;case 36296:return js;case 35678:case 36198:case 36298:case 36306:case 35682:return Ns;case 35679:case 36299:case 36307:return Ps;case 35680:case 36300:case 36308:case 36293:return Fs;case 36289:case 36303:case 36311:case 36292:return Is}}function Rs(e,t){e.uniform1fv(this.addr,t)}function zs(e,t){let n=ps(t,this.size,2);e.uniform2fv(this.addr,n)}function Bs(e,t){let n=ps(t,this.size,3);e.uniform3fv(this.addr,n)}function Vs(e,t){let n=ps(t,this.size,4);e.uniform4fv(this.addr,n)}function Hs(e,t){let n=ps(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Us(e,t){let n=ps(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ws(e,t){let n=ps(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Gs(e,t){e.uniform1iv(this.addr,t)}function Ks(e,t){e.uniform2iv(this.addr,t)}function qs(e,t){e.uniform3iv(this.addr,t)}function Js(e,t){e.uniform4iv(this.addr,t)}function Ys(e,t){e.uniform1uiv(this.addr,t)}function Xs(e,t){e.uniform2uiv(this.addr,t)}function Zs(e,t){e.uniform3uiv(this.addr,t)}function Qs(e,t){e.uniform4uiv(this.addr,t)}function $s(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ms(rs):ns;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ec(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||os,a[e])}function tc(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ms(is):ss;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function nc(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||as,a[e])}function rc(e){switch(e){case 5126:return Rs;case 35664:return zs;case 35665:return Bs;case 35666:return Vs;case 35674:return Hs;case 35675:return Us;case 35676:return Ws;case 5124:case 35670:return Gs;case 35667:case 35671:return Ks;case 35668:case 35672:return qs;case 35669:case 35673:return Js;case 5125:return Ys;case 36294:return Xs;case 36295:return Zs;case 36296:return Qs;case 35678:case 36198:case 36298:case 36306:case 35682:return $s;case 35679:case 36299:case 36307:return ec;case 35680:case 36300:case 36308:case 36293:return tc;case 36289:case 36303:case 36311:case 36292:return nc}}var ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ls(t.type)}},ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rc(t.type)}},oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function cc(e,t){e.seq.push(t),e.map[t.id]=t}function lc(e,t,n){let r=e.name,i=r.length;for(sc.lastIndex=0;;){let a=sc.exec(r),o=sc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){cc(n,l===void 0?new ic(s,e,t):new ac(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new oc(s),cc(n,e)),n=e}}}var uc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fc=37297,pc=0;function mc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var hc=new U;function gc(e){Ot._getMatrix(hc,Ot.workingColorSpace,e);let t=`mat3( ${hc.elements.map(e=>e.toFixed(4))} )`;switch(Ot.getTransfer(e)){case Je:return[t,`LinearTransferOETF`];case Ye:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _c(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+mc(e.getShaderSource(t),r)}return i}function vc(e,t){let n=gc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var yc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function bc(e,t){let n=yc[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var xc=new H;function Sc(){return Ot.getLuminanceCoefficients(xc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xc.x.toFixed(4)}, ${xc.y.toFixed(4)}, ${xc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Cc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ec).join(`
`)}function wc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Tc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ec(e){return e!==``}function Dc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Oc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(e){return e.replace(kc,jc)}function jc(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ac(n)}var Mc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(e){return e.replace(Mc,Pc)}function Pc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Fc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ic={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Lc(e){return Ic[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Rc={302:`ENVMAP_MODE_REFRACTION`};function zc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Rc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Bc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Vc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Bc[e.combine]||`ENVMAP_BLENDING_NONE`}function Hc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Lc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=zc(n),d=Vc(n),f=Cc(n),p=wc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ec).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ec).join(`
`),g.length>0&&(g+=`
`)):(h=[Fc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ec).join(`
`),g=[Fc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:bc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,vc(`linearToOutputTexel`,n.outputColorSpace),Sc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ec).join(`
`)),o=Ac(o),o=Dc(o,n),o=Oc(o,n),s=Ac(s),s=Dc(s,n),s=Oc(s,n),o=Nc(o),s=Nc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=dc(i,i.VERTEX_SHADER,v),x=dc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_c(i,b,`vertex`),n=_c(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new uc(i,m),w=Tc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,fc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Uc=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=Uc++,this.code=e,this.usedTimes=0}};function Kc(e){return e===1030||e===37490||e===36285}function qc(e,t,n,r,i,a){let o=new tn,s=new Wc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=xo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Kc(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Ot.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=xo[t];n=sa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Hc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Jc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Yc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Yc),r.length>1&&r.sort(t||Xc),i.length>1&&i.sort(t||Xc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Qc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Zc,e.set(t,[i])):n>=r.length?(i=new Zc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function $c(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function el(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var tl=0;function nl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function rl(e){let t=new $c,n=el(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new Wt,o=new Wt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(nl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=tl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function il(e){let t=new rl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function al(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new il(e),t.set(n,[a])):r>=i.length?(a=new il(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ol=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sl=`uniform sampler2D shadow_pass;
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
}`,cl=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ll=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ul=new Wt,dl=new H,fl=new H;function pl(e,t,n){let r=new vi,i=new V,a=new V,o=new zt,s=new pa,c=new ma,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new ua({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:ol,fragmentShader:sl}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Sr;g.setAttribute(`position`,new sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new G(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Vt(i.x,i.y,{format:ie,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Bi(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new Ao(i.x),d.map.depthTexture=new Vi(i.x,C)):(d.map=new Vt(i.x,i.y),d.map.depthTexture=new Bi(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),dl.setFromMatrixPosition(l.matrixWorld),e.position.copy(dl),fl.copy(e.position),fl.add(cl[t]),e.up.copy(ll[t]),e.lookAt(fl),e.updateMatrixWorld(),n.makeTranslation(-dl.x,-dl.y,-dl.z),ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ul,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new Vt(i.x,i.y,{format:ie,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ml(e,t){function n(){let t=!1,n=new zt,r=null,i=new zt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new zt().fromArray(ie),se=new zt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function we(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function L(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function R(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:L,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:R}}function hl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):tt(`canvas`)}function D(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Je:Ot.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),ne(e),le(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function le(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let pe={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},me={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function be(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ot.getPrimaries(Ot.workingColorSpace),r=o.colorSpace===``?null:Ot.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Ae(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);ge(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=M(o,t);if(o.isDepthTexture)p=ee(o.format===N,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&ye(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=_o(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=_o(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=je(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=je(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,o,s){if(o.image.length!==6)return;let c=_e(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ot.getPrimaries(Ot.workingColorSpace),r=o.colorSpace===``?null:Ot.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ae(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h);ge(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ee(o.format===N,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=je(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,De(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=De(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)we(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(i.__webglFramebuffer[0],t,0):we(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(i.maxSamples,e.samples)}function Oe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ke(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ot.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Te(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Oe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ge(c,a),Se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Oe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function gl(e,t){function n(n,r=``){let i,a=Ot.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var _l=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vl=`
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

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ua({vertexShader:_l,fragmentShader:vl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends lt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new yl,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new V,T=null,E=null,D=new Ja;D.viewport=new zt;let k=new Ja;k.viewport=new zt;let A=[D,k],j=new ro,ee=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new xn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new xn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new xn,x[e]=t),t.getHandSpace()};function re(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,ne=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?N:te,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Vt(d.textureWidth,d.textureHeight,{format:M,type:v,depthTexture:new Bi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Vt(f.framebufferWidth,f.framebufferHeight,{format:M,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(ee!==j.near||ne!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,ne=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),se(e,j,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ft*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new Ja,o.layers.enable(n),o.viewport=new zt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Hi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let P=new yo;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},xl=new Wt,Sl=new U;Sl.set(-1,0,0,0,1,0,0,0,1);function Cl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,oa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(xl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Sl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function wl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Tl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),El=null;function Dl(){return El===null&&(El=new mi(Tl,16,16,ie,T),El.name=`DFG_LUT`,El.minFilter=h,El.magFilter=h,El.wrapS=u,El.wrapT=u,El.generateMipmaps=!1,El.needsUpdate=!0),El}var Ol=class{constructor(e={}){let{canvas:t=nt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([oe,ae,re]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,k=null,A=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,N=null,ne=null,ie=null,se=null;this._outputColorSpace=Ke;let ce=0,le=0,P=null,ue=-1,de=null,fe=new zt,pe=new zt,me=null,he=new W(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new zt(0,0,_e,ve),Ce=new zt(0,0,_e,ve),we=!1,Te=new vi,Ee=new bi,De=!1,Oe=!1,ke=new Wt,Ae=new H,je=new zt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,R,ze,Be,Ve,He,Ue,We,Ge,qe,Je,Ye,Xe,Ze,$e,et,tt,rt,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),B(`WebGLRenderer: `+e.message),e}function ot(){Ie=new Jo(F),Ie.init(),tt=new gl(F,Ie),Le=new Oo(F,Ie,e,tt),I=new ml(F,Ie),Le.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),ne=F.createFramebuffer(),ie=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Zo(F),L=new Jc,R=new hl(F,Ie,I,L,Le,tt,Re),ze=new qo(M),Be=new bo(F),rt=new Eo(F,Be),Ve=new Yo(F,Be,Re,rt),He=new $o(F,Ve,Be,rt,Re),Ze=new Qo(F,Le,R),Je=new ko(L),Ue=new qc(M,ze,Ie,Le,rt,Je),We=new Cl(M,L),Ge=new Qc,qe=new al(Ie),Xe=new To(M,ze,I,He,p,s),Ye=new pl(M,He,Le),at=new wl(F,Re,Le,I),$e=new Do(F,Ie,Re),et=new Xo(F,Ie,Re),Re.programs=Ue.programs,M.capabilities=Le,M.extensions=Ie,M.properties=L,M.renderLists=Ge,M.shadowMap=Ye,M.state=I,M.info=Re}m!==1009&&(ee=new ts(m,t.width,t.height,o,r,i));let ct=new bl(M,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ct.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,F.clearBufferiv(F.COLOR,0,b))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Xe.dispose(),Ge.dispose(),qe.dispose(),R.dispose(),L.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),rt.dispose(),at.dispose(),Ue.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,vt),ct.removeEventListener(`sessionend`,yt),bt.stop()};function lt(e){e.preventDefault(),it(`WebGLRenderer: Context Lost.`),te=!0}function ut(){it(`WebGLRenderer: Context Restored.`),te=!1;let e=Re.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;ot(),Re.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function dt(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),L.remove(e)}function mt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Be.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),De===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),k=qe.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),N!==null&&N.updateLights(k.state.lightsArray),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),De===!0&&Je.setGlobalState(this.clippingPlanes,t),N!==null&&Ye.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),k=j.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function vt(){bt.stop()}function yt(){bt.start()}let bt=new yo;bt.setAnimationLoop(_t),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){gt=e,ct.setAnimationLoop(e),e===null?bt.stop():bt.start()},ct.addEventListener(`sessionstart`,vt),ct.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;N!==null&&N.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=ee!==null&&(P===null||n)&&ee.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),k=qe.get(e,j.length),k.init(t),k.state.textureUnits=R.getTextureUnits(),j.push(k),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Qe,t.reversedDepth),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),w=Ge.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&V(e,t,-1/0,M.sortObjects)}V(e,t,0,M.sortObjects),w.finish(),N!==null&&N.updateLights(k.state.lightsArray),M.sortObjects===!0&&w.sort(be,xe),Ne=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ne&&Xe.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Je.beginShadows();let i=k.state.shadowsArray;if(Ye.render(i,e,t),De===!0&&Je.endShadows(),(r&&ee.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);Ne&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(w,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Ne&&Xe.render(e),xt(w,e,t)}P!==null&&le===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),rt.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(k=j[j.length-1],R.setTextureUnits(k.state.textureUnits),De===!0&&Je.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,N!==null&&N.renderEnd()};function V(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=He.update(e),a=e.material;a.visible&&w.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,je.z,s,t)}}else a.visible&&w.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)V(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),De===!0&&Je.setGlobalState(M.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Vt(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(he),ge=M.getClearAlpha(),ge<1&&M.setClearColor(0xffffff,.5),M.clear(),Ne&&Xe.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),De===!0&&Je.setGlobalState(M.clippingPlanes,r),Ct(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,U(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(he,ge),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&U(o,t,n,s,l,c)}}function U(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=Ue.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),kt(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=uc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=Me),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ot.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=k.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?Et(r,t,i,s,h):Tt(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(I.useProgram(C.program)&&(w=!0,T=!0,E=!0),r.id!==ue&&(ue=r.id,T=!0),w||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(F,`projectionMatrix`,e.projectionMatrix),D.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&D.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&D.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&D.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&D.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){D.setOptional(F,i,`bindMatrix`),D.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(D.setOptional(F,i,`batchingTexture`),D.setValue(F,`batchingTexture`,i._matricesTexture,R),D.setOptional(F,i,`batchingIdTexture`),D.setValue(F,`batchingIdTexture`,i._indirectTexture,R),D.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Dl()),T){if(D.setValue(F,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&jt(O,E),a&&r.fog===!0&&We.refreshFogUniforms(O,a),We.refreshMaterialUniforms(O,r,ye,ve,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}uc.upload(F,Dt(v),O,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(uc.upload(F,Dt(v),O,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(F,`center`,i.center),D.setValue(F,`modelViewMatrix`,i.modelViewMatrix),D.setValue(F,`normalMatrix`,i.normalMatrix),D.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,C),at.bind(n,C)}}return C}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ne),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Nt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await st(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ie),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};function kl(e,t=`COMANDANTE`){let n=String(t||``).trim()||`COMANDANTE`;return String(e).replace(/\{name\}/g,n).replace(/\{nickname\}/g,n)}var J=[{idx:0,name:`ORBITA DI MARTE`,title:`Partenza da Marte`,tagline:`Il decollo dalla stazione orbitale Ares. La fascia è ancora lontana.`,length:11e3,density:2.6,minR:5,maxR:17,bigChance:.04,speed:[18,34],palette:{fog:660512,fogDensity:75e-5,nebula:[1325662,2772336],star:0xdce9ff,ambient:2768725,sun:0xfff2dd,sunPos:[900,600,-1600]},jupiter:{scale:.055,pos:[-260,150,-5400]},mars:!0,events:[`debris`],objective:`Raggiungi il limite esterno dell'orbita marziana`,checkpoint:{name:`STAZIONE ORBITALE ARES`,subtitle:`Checkpoint 01 — Uscita dall'orbita di Marte`,text:`La stazione Ares resta alle spalle. I propulsori principali sono in linea, la rotta per la fascia è tracciata. Il segnale misterioso continua a ripetersi, ogni 47 secondi.`},intro:[{at:0,speaker:`BASE DI CONTROLLO`,text:`Comandante {name}, la torre di Ares conferma il decollo. Rotta di trasferimento verso la fascia degli asteroidi inserita.`},{at:.06,speaker:`ORION · A.I. DI BORDO`,text:`Sistemi nominali. Motore, scudo e sensori operativi. Il mio nome è Orion, comandante. Sarò la sua voce quando la Terra non arriverà.`},{at:.2,speaker:`BASE DI CONTROLLO`,text:`{name}, la missione è classificata. Nessuno oltre la commissione conosce la destinazione reale. Ci risenta al primo checkpoint.`},{at:.46,speaker:`ORION`,text:`Primi detriti in avvicinamento. Usi il joystick o A/D per le manovre laterali, W/S per la quota. Shift accelera, spazio attiva l'impulso.`},{at:.72,speaker:`BASE DI CONTROLLO`,text:`Ottimo lavoro, {name}. La fascia comincia a farsi sentire. Mantenga la rotta.`}]},{idx:1,name:`PERIFERIA DELLA FASCIA`,title:`Periferia della Fascia`,tagline:`La densità aumenta. Gli asteroidi non hanno più dimensioni uniformi.`,length:12500,density:3.5,minR:4,maxR:22,bigChance:.07,speed:[20,38],palette:{fog:726052,fogDensity:85e-5,nebula:[1782864,4873336],star:0xcfdff2,ambient:2439244,sun:0xffe9cf,sunPos:[700,500,-1500]},jupiter:{scale:.09,pos:[-300,170,-5200]},events:[`wreck`,`science`,`debris`],objective:`Raggiungi la Stazione di Ricerca Alpha`,checkpoint:{name:`STAZIONE DI RICERCA ALPHA`,subtitle:`Checkpoint 02 — Periferia della fascia`,text:`La stazione Alpha è un guscio silenzioso. I log indicano che l'equipaggio è rientrato nel 2159. Qualcuno ha lasciato un messaggio nella camera di decompressione.`},intro:[{at:.02,speaker:`BASE DI CONTROLLO`,text:`{name}, il prossimo checkpoint è a circa 60 chilometri. I nostri sensori rilevano una concentrazione anomala di asteroidi.`},{at:.14,speaker:`ORION`,text:`Rilevo rocce di massa elevata. Il cannone ionizzante (F) può aprirsi un varco, ma consuma energia. Il reattore si ricarica lentamente.`},{at:.4,speaker:`BASE DI CONTROLLO`,text:`Abbiamo lanciato la sonda Lyra nel 2098 e abbiamo perso le sue trasmissioni nel 2104, da queste parti. Se trova qualcosa, {name}, lo registri.`},{at:.7,speaker:`ORION`,text:`Checkpoint Alpha a 18 chilometri. Sensori al massimo.`}]},{idx:2,name:`FASCIA CENTRALE`,title:`Fascia Centrale`,tagline:`Il cuore della fascia. Detriti, relitti e le prime anomalie gravitazionali.`,length:14e3,density:4.6,minR:3,maxR:26,bigChance:.1,speed:[22,42],palette:{fog:1054504,fogDensity:.001,nebula:[3877976,2047064],star:0xbfd4ea,ambient:2764612,sun:0xffdcc0,sunPos:[500,450,-1400]},jupiter:{scale:.15,pos:[-420,210,-5e3]},events:[`wreck`,`science`,`anomaly`,`giant`,`debris`],objective:`Esplora il relitto e raggiungi il checkpoint Beta`,checkpoint:{name:`RELIEF BETA · RELITTO HELIOS-9`,subtitle:`Checkpoint 03 — Fascia centrale`,text:`Il relitto della Helios-9 ruota lentamente nella polvere. Le registrazioni parlano di un "secondo segnale", più antico del primo. La commissione non ne era a conoscenza.`},intro:[{at:.03,speaker:`BASE DI CONTROLLO`,text:`{name}, siamo nella fascia centrale. Le comunicazioni inizieranno a degradarsi. Non è un guasto della sua nave.`},{at:.2,speaker:`ORION`,text:`Anomalia gravitazionale a dritta. In quelle zone la navigazione diventa imprecisa: riduca la velocità.`},{at:.36,speaker:`BASE DI CONTROLLO`,text:`Comandante, i nostri telescopi hanno individuato un relitto compatibile con la Helios-9. Missione secondaria: esplorarlo.`},{at:.62,speaker:`ORION`,text:`Scansione scientifica disponibile. Si avvicini agli asteroidi marcati e rallenti. Tasto E per avviare.`},{at:.85,speaker:`BASE DI CONTROLLO`,text:`Il segnale sta cambiando frequenza. {name}, qualunque cosa stia succedendo, ne prenda nota.`}]},{idx:3,name:`ZONA DELLE ANOMALIE`,title:`Zona delle Anomalie`,tagline:`Nebulose, campi instabili, visibilità ridotta. Lo spazio non obbedisce più.`,length:13500,density:3.9,minR:4,maxR:24,bigChance:.08,speed:[22,44],palette:{fog:1708080,fogDensity:.0016,nebula:[5975930,2772856],star:0xc9c0f0,ambient:3811922,sun:0xffc9b0,sunPos:[400,500,-1300]},jupiter:{scale:.24,pos:[-560,260,-4700]},events:[`anomaly`,`science`,`drone`,`storm`,`wreck`],objective:`Attraversa il campo instabile e localizza il segnale`,checkpoint:{name:`AVAMPOSTO GAMMA`,subtitle:`Checkpoint 04 — Zona delle anomalie`,text:`L'avamposto Gamma è vuoto, ma i sensori sono ancora attivi. La sorgente del segnale è più vicina. E qualcosa ha seguito la nave.`},intro:[{at:.02,speaker:`ORION`,text:`Attenzione: densità di polvere estrema. Visibilità ridotta. Sto aumentando la sensibilità del radar.`},{at:.18,speaker:`BASE DI CONTROLLO`,text:`{name}, la telemetria è disturbata. Se non ci sente, continui verso la sorgente. Ha piena autorità.`},{at:.42,speaker:`ORION`,text:`Contatto non identificato. Un drone, forse. Non risponde ai protocolli. Suggerisco manovre evasive.`},{at:.68,speaker:`ORION`,text:`Sto rilevando una sequenza numerica ripetuta nel segnale. Numeri primi. Non è un fenomeno naturale.`},{at:.9,speaker:`BASE DI CONTROLLO`,text:`Comandante, qualunque cosa sia... non si avvicini troppo. La prego.`}]},{idx:4,name:`REGIONE DI GIOVE`,title:`Regione di Giove`,tagline:`Giove domina il cielo. Gli asteroidi diventano montagne.`,length:15e3,density:4.9,minR:5,maxR:30,bigChance:.13,speed:[24,48],palette:{fog:1186348,fogDensity:95e-5,nebula:[4018036,7031354],star:0xdfe8ff,ambient:3555676,sun:0xffe3c4,sunPos:[600,700,-1200]},jupiter:{scale:.55,pos:[-900,480,-4200]},events:[`giant`,`storm`,`science`,`anomaly`,`wreck`,`drone`],objective:`Supera il campo di Giove e raggiungi la struttura sconosciuta`,checkpoint:{name:`PORTA DI GIOVE`,subtitle:`Checkpoint 05 — Regione di Giove`,text:`Giove occupa mezzo cielo. Davanti alla nave, oltre la tempesta, c'è una struttura che non dovrebbe esistere. La destinazione non è una stazione scientifica.`},intro:[{at:.02,speaker:`ORION`,text:`Giove a 4 milioni di chilometri. La sua gravità sta già curvando le traiettorie degli asteroidi.`},{at:.22,speaker:`BASE DI CONTROLLO`,text:`{name}, la commissione ha autorizzato la fase finale. Qualunque cosa trovi, la registri.`},{at:.5,speaker:`ORION`,text:`Rilevo una struttura artificiale oltre il campo. Geometria regolare. Non è un relitto.`},{at:.74,speaker:`BASE DI CONTROLLO`,text:`Il segnale si è intensificato di dieci volte. {name}, lei è il primo essere umano a questo punto.`},{at:.92,speaker:`ORION`,text:`Preparazione all'avvicinamento finale. Disattivo i limiti di sicurezza.`}]},{idx:5,name:`IL MISTERO`,title:`Il Mistero`,tagline:`L'ultimo tratto. La origine del segnale. E una scelta.`,length:13e3,density:4.1,minR:4,maxR:26,bigChance:.1,speed:[24,46],palette:{fog:1840168,fogDensity:.0011,nebula:[7027334,3105408],star:0xe6dcff,ambient:4010834,sun:0xffd0a8,sunPos:[300,600,-1200]},jupiter:{scale:.8,pos:[-1100,520,-3900]},events:[`anomaly`,`science`,`storm`,`drone`],objective:`Raggiungi l'ORIGINE e scopri la verità sul segnale`,checkpoint:{name:`ORIGINE`,subtitle:`Checkpoint 06 — Destinazione finale`,text:`Il segnale proviene da qui. Non da una stazione. Da qualcosa di molto più grande.`},intro:[{at:.02,speaker:`ORION`,text:`Comandante, da qui in poi le mie comunicazioni con la Terra non arriveranno. Resterò io a parlare.`},{at:.24,speaker:`BASE DI CONTROLLO`,text:`{name}... se riceve... il segnale non è... è un messaggio... {name}, risponda...`},{at:.46,speaker:`ORION`,text:`La struttura è davanti a noi. Emette la stessa sequenza dall'inizio della missione. Ci stava aspettando.`},{at:.72,speaker:`ORION`,text:`Non rilevo armi. Non rilevo ostilità. Solo... attenzione. Come se ci stesse osservando.`}]}],Al=[{objectiveDetail:`Uscire dall'orbita marziana e verificare i sistemi prima della fascia. Il primo tratto è volutamente tranquillo: serve a prendere confidenza con la nave.`,midpoint:{name:`BOA DI ROTTA ARES-2`,text:`La boa di rotta conferma la traiettoria. I propulsori sono stabili e il primo tratto è completato. La fascia è più vicina.`},ambient:[{at:.32,speaker:`ORION`,text:`Marte occupa ancora il quadrante posteriore. La luce del Sole impiega dodici minuti a raggiungerci, comandante.`},{at:.58,speaker:`BASE DI CONTROLLO`,text:`Telemetria nominale. Approfitti della calma per osservare i detriti: anche i corpi piccoli raccontano la storia della fascia.`},{at:.82,speaker:`ORION`,text:`Ho registrato una variazione minima del campo magnetico. Nulla di preoccupante. Per ora.`}]},{objectiveDetail:`Attraversare la periferia dove gli asteroidi cambiano dimensione. La stazione Alpha è il punto di raccolta dati prima della fascia centrale.`,midpoint:{name:`BOA DI RICERCA LYRA`,text:`La boa Lyra è ancora attiva dopo sessant'anni. I suoi sensori hanno registrato il passaggio di qualcosa che non era una roccia.`},ambient:[{at:.3,speaker:`ORION`,text:`La composizione delle rocce cambia. Meno ghiaccio, più metalli. Qualcuno ha già estratto da questi corpi, molto tempo fa.`},{at:.55,speaker:`BASE DI CONTROLLO`,text:`Le ricordiamo che la priorità è il segnale, non il recupero. Ma se trova un relitto, la commissione vuole saperlo.`},{at:.8,speaker:`ORION`,text:`Rilevo una scia di particelle ionizzate. Non corrisponde a nessuna rotta conosciuta.`}]},{objectiveDetail:`Entrare nel cuore della fascia, esplorare il relitto Helios-9 e documentare le prime anomalie gravitazionali.`,midpoint:{name:`RELIEF BETA · CAMERA DI DECOMPRESSIONE`,text:`La camera di decompressione della Helios-9 è ancora alimentata. Dentro, l'aria è ferma da vent'anni.`},ambient:[{at:.28,speaker:`BASE DI CONTROLLO`,text:`La fascia centrale è un archivio. Ogni roccia è un frammento del Sistema Solare primordiale. Lo tratti con rispetto.`},{at:.52,speaker:`ORION`,text:`Anomalia gravitazionale a prua. Se i comandi diventano imprecisi, attivi lo stabilizzatore con Q. Consuma energia, ma la terrà in rotta.`},{at:.76,speaker:`BASE DI CONTROLLO`,text:`Il segnale pulsa in modo regolare. Non è rumore. È una voce che aspetta una risposta.`}]},{objectiveDetail:`Attraversare il campo instabile, identificare i droni sentinella e raggiungere l'avamposto Gamma.`,midpoint:{name:`AVAMPOSTO GAMMA · NODO SENSORI`,text:`Il nodo sensori dell'avamposto è ancora attivo. Ha registrato una presenza che si muove tra le anomalie.`},ambient:[{at:.26,speaker:`ORION`,text:`La polvere rifrange la luce in modo anomalo. Sto compensando. La visibilità resterà ridotta per un tratto.`},{at:.5,speaker:`BASE DI CONTROLLO`,text:`Se il segnale si interrompe, non è sola. Orion resta con lei. La commissione non può prometterle altro.`},{at:.74,speaker:`ORION`,text:`I droni non attaccano per primi. Osservano. Se ne seleziona uno sul radar con T, posso seguirne la rotta.`}]},{objectiveDetail:`Superare il campo di Giove, attraversare la tempesta e raggiungere la struttura oltre la luna più esterna.`,midpoint:{name:`PORTA DI GIOVE · STAZIONE DI RIFORNIMENTO`,text:`La stazione di rifornimento è deserta. I serbatoi sono pieni, come se qualcuno avesse preparato il passaggio.`},ambient:[{at:.28,speaker:`ORION`,text:`Giove domina il cielo. La sua gravità curva le traiettorie degli asteroidi e anche la nostra, di poco.`},{at:.54,speaker:`BASE DI CONTROLLO`,text:`La commissione ha autorizzato la fase finale. Qualunque cosa trovi, la registri. La verità appartiene alla missione.`},{at:.78,speaker:`ORION`,text:`La struttura oltre il campo è regolare. Troppo regolare per essere naturale.`}]},{objectiveDetail:`Raggiungere l'ORIGINE del segnale e scegliere cosa riportare alla Terra. È l'ultimo tratto della missione A.F.-01.`,midpoint:{name:`ORIGINE · SOGLIA ESTERNA`,text:`La soglia esterna del Faro assorbe la luce. Ogni strumento registra qualcosa di diverso. Da qui, la nave non è più sola.`},ambient:[{at:.28,speaker:`ORION`,text:`Le comunicazioni con la Terra sono sempre più deboli. Resterò io a parlare, comandante. Fino alla fine.`},{at:.52,speaker:`BASE DI CONTROLLO`,text:`{name}... se riceve... il segnale non è... è un messaggio... risponda...`},{at:.76,speaker:`ORION`,text:`La struttura ci osserva. Non con ostilità. Con una pazienza che dura da prima che esistessimo.`}]}];J.forEach((e,t)=>Object.assign(e,Al[t])),J.map(e=>e.name);var jl=[{id:`olivine`,kind:`MINERALOGIA`,title:`Cristalli di olivina`,text:`Struttura cristallina ferromagnesiosa, comune nei corpi primitivi della fascia. La purezza rilevata è superiore a qualsiasi campione terrestre: suggerisce un ambiente formativo incontaminato dal Sole primordiale. Le inclusioni di cromo indicano una cristallizzazione rapida, avvenuta nei primi milioni di anni del Sistema Solare.`,meaning:`L'olivina è il minerale che compone il mantello di mondi come la Terra: trovarla intatta qui significa che la fascia conserva la materia prima dei pianeti, mai fusa e mai differenziata.`},{id:`metallic`,kind:`GEOCHIMICA`,title:`Nucleo ferro-nichel`,text:`Frammento di un planetesimo differenziato. La presenza di iridio e platino indica che la fascia contiene i resti di un mondo che non ha mai completato la sua formazione. Il rapporto fra gli isotopi del tungsteno data il nucleo a 4,56 miliardi di anni fa.`,meaning:`Questo corpo è un pianeta mancato: la sua storia si è fermata prima di diventare mondo. Studiarlo è come leggere un capitolo alternativo del Sistema Solare.`},{id:`ice`,kind:`ASTROBIOLOGIA`,title:`Ghiaccio d'acqua e composti organici`,text:`Il ghiaccio conserva molecole organiche complesse, protette dalla radiazione all'interno di un guscio di polvere. Non è vita, ma è la chimica che la precede. Le catene carboniose mostrano una chiralità leggermente sbilanciata, come nei processi biologici.`,meaning:`La fascia degli asteroidi non è un deserto: è un archivio. L'acqua e i mattoni della vita viaggiano con i corpi minori, e possono seminare mondi che ancora non esistono.`},{id:`gravity`,kind:`FISICA`,title:`Anomalia gravitazionale locale`,text:`La curvatura misurata non corrisponde alla massa visibile. Potrebbe trattarsi di un corpo denso sepolto, oppure di una tecnologia che modifica lo spazio-tempo. Orion non ha una spiegazione. I sensori registrano una periodicità di 47 secondi, identica a quella del segnale.`,meaning:`Se la gravità può essere scritta, allora lo spazio non è uno sfondo vuoto ma un supporto: il segnale potrebbe viaggiare come una perturbazione, non come un'onda radio.`},{id:`prime`,kind:`XENOSEGNALISTICA`,title:`Sequenza dei numeri primi`,text:`Il segnale trasmette i primi 41 numeri primi con intervalli regolari, seguito da una pausa di 47 secondi. Una sequenza artificiale, progettata per essere riconosciuta da qualsiasi civiltà capace di ascoltare. La sequenza si ripete senza errori da almeno sessant'anni.`,meaning:`I numeri primi sono un codice che nessun fenomeno naturale produce: chi trasmette sa che esiste qualcuno in grado di riconoscerlo. È una prova di intelligenza, non un messaggio.`},{id:`helios`,kind:`STORIA DELLE MISSIONI`,title:`Relitto Helios-9`,text:`La nave è scomparsa nel 2141 con sei membri di equipaggio. I log recuperati mostrano che l'equipaggio aveva localizzato il segnale prima della commissione. Non tutti volevano tornare. L'ultima registrazione è stata cancellata manualmente, non dalla radiazione.`,meaning:`La missione non è la prima: qualcuno è arrivato prima, ha capito prima e ha scelto di non raccontarlo. La storia ufficiale della fascia è incompleta per progetto.`},{id:`lyra`,kind:`STORIA DELLE MISSIONI`,title:`Sonda Lyra · 2098`,text:`La sonda più antica mai lanciata verso la fascia. Il suo trasmettitore si è spento nel 2104. Alcune sue registrazioni contengono una frase che non era stata programmata: "siamo arrivati secondi". Il codice sorgente della sonda non contiene quella stringa.`,meaning:`La Lyra non ha solo ascoltato il segnale: qualcosa ha scritto dentro la sua memoria. La fascia non è un luogo passivo, e l'idea di "primi" e "secondi" implica una classifica.`},{id:`beacon`,kind:`STRUTTURA`,title:`Il Faro`,text:`Una struttura regolare di oltre 40 chilometri, incastonata in un asteroide cavo. Le superfici assorbono la luce e la restituiscono in modo non euclideo. È più antica del Sistema Solare, e da sempre punta verso la Terra. Le sue emissioni non diminuiscono con la distanza.`,meaning:`Il Faro non è un'arma né una stazione: è un segnale di presenza. Che sia più antico del Sole significa che qualcuno osservava questo sistema prima che esistesse.`},{id:`drone`,kind:`TECNOLOGIA`,title:`Drone sentinella`,text:`Unità automatizzata di origine ignota. Non ha insegne, non risponde a IFF. Le sue manovre sembrano protettive, non aggressive: difende la struttura da chi non è atteso. Il suo nucleo contiene una mappa parziale della fascia, più accurata della nostra.`,meaning:`I droni non sono ostili per natura: sono guardiani di un perimetro. La loro presenza dimostra che il Faro ha un proprietario, o almeno un custode.`},{id:`second`,kind:`CLASSIFICATO`,title:`Il secondo segnale`,text:`La commissione ha nascosto un dato: dal 2141 un secondo segnale, più debole, proviene da oltre Giove. Il Faro non è la fine della missione. È un punto di partenza. La firma del secondo segnale è più recente di quella del Faro di circa due secoli.`,meaning:`Qualcuno ha risposto al Faro mentre noi ascoltavamo: la fascia non è un museo, è una conversazione in corso. E noi siamo arrivati nel mezzo.`},{id:`magnetite`,kind:`PALEO-MAGNETISMO`,title:`Granuli magnetici orientati`,text:`I granuli di magnetite conservano la direzione del campo magnetico solare primordiale. Le misure indicano che il corpo si è formato a 2,8 unità astronomiche dal Sole e poi è migrato verso la fascia. L'orientamento dei granuli è coerente con un campo scomparso da miliardi di anni.`,meaning:`La migrazione dei planetesimi spiega perché la fascia contiene materiali nati in regioni diverse: non è un deposito omogeneo, ma un mosaico di mondi mancati.`},{id:`silicate`,kind:`PETROLOGIA`,title:`Silicati idrati`,text:`La roccia contiene fillosilicati con tracce di acqua legata nella struttura cristallina. Il rapporto isotopico dell'ossigeno è compatibile con l'acqua cometaria. Le fratture mostrano una circolazione idrotermale antica, ormai spenta.`,meaning:`L'acqua non è arrivata sulla Terra solo con le comete: corpi come questo l'hanno trasportata per miliardi di anni attraverso la fascia. Ogni oceano terrestre ha una parte di questa storia.`},{id:`amino`,kind:`CHIMICA PREBIOTICA`,title:`Precursori aminoacidici`,text:`Sono presenti catene carboniose con gruppi amminici e carbossilici, protette dalla radiazione all'interno del ghiaccio. Non sono cellule: sono i mattoni che precedono la vita. Alcune catene si organizzano spontaneamente in vescicole quando vengono immerse in acqua.`,meaning:`La chimica della vita può iniziare nello spazio, prima ancora che esista un pianeta: la fascia conserva un laboratorio naturale acceso da 4,5 miliardi di anni.`},{id:`plasma`,kind:`FISICA DEL PLASMA`,title:`Filamenti di plasma coerente`,text:`Il plasma attorno al corpo forma filamenti stabili, allineati al campo magnetico locale. La coerenza è troppo alta per essere casuale. Le oscillazioni riproducono la stessa frequenza del segnale, come se il plasma fosse un'antenna naturale.`,meaning:`Un plasma ordinato può trasportare informazione: è il principio fisico su cui potrebbe viaggiare il segnale che stiamo seguendo. Lo spazio stesso, qui, è un mezzo di comunicazione.`},{id:`ringdust`,kind:`PLANETOLOGIA`,title:`Polvere di anello`,text:`Particelle millimetriche di ghiaccio e silicati orbitano in un piano sottile, come un anello planetario in miniatura. Le lacune nella distribuzione indicano un corpo invisibile che le scava. Il bordo esterno dell'anello è netto al centimetro.`,meaning:`Un anello è una struttura dinamica: le sue lacune raccontano la presenza di corpi che non vediamo. La fascia è piena di gravità invisibile che ordina la materia.`},{id:`microfossil`,kind:`ESOBIOLOGIA`,title:`Microstrutture concentriche`,text:`Strutture cave e concentriche, simili a membrane mineralizzate, compaiono nelle fratture del campione. Non c'è prova di vita, ma la geometria non è spiegata da processi geologici noti. Le pareti contengono fosfati in concentrazione biologica.`,meaning:`La domanda non è più se la vita possa esistere altrove, ma quante volte possa essere iniziata: questo campione resta ambiguo, e proprio per questo va conservato.`}],Ml=[{id:`log_ares`,kind:`REGISTRAZIONE · ARES`,title:`Ultimo turno alla stazione Ares`,text:`"Se qualcuno ascolta questa registrazione: la missione non è scientifica. Ci hanno chiesto di trovare il segnale, non di capirlo. Se non torno, la verità è nella fascia."`},{id:`log_helios1`,kind:`REGISTRAZIONE · HELIOS-9`,title:`Comandante R. Vega — 2141`,text:`"Il segnale non è un'eco. Si ripete con precisione assoluta. Chiunque l'abbia costruito sapeva che avremmo ascoltato. Sa che stiamo arrivando. Forse è per questo che ci ha chiamati."`},{id:`log_helios2`,kind:`REGISTRAZIONE · HELIOS-9`,title:`Pilota M. Osei — 2141`,text:`"Non è una stazione. È una porta. E dall'altra parte c'è qualcosa che... aspetta. Non ho paura. Ho paura di quello che dirò alla Terra."`},{id:`log_lyra`,kind:`TRASMISSIONE · SONDA LYRA`,title:`Frammento — 2098`,text:`"...sequenza riconosciuta. Origine artificiale. Trasmetto coordinate. La struttura risponde alla nostra presenza. Non siamo soli. Non lo siamo mai stati."`},{id:`log_alpha`,kind:`REGISTRAZIONE · ALPHA`,title:`Dott.ssa L. Moreau — 2159`,text:`"Abbiamo evacuato Alpha perché il segnale stava cambiando. Non era più diretto verso la Terra. Ora punta verso Giove. Qualunque cosa sia, si sta preparando."`},{id:`log_orion`,kind:`MEMORIA DI BORDO · ORION`,title:`Nota privata — 2167`,text:`"Comandante, se sta leggendo questa nota, la missione è giunta al termine. Le ho mentito su una cosa sola: la mia voce non arriva dalla Terra da tre settimane. La sto generando io, per non lasciarla solo."`},{id:`log_beacon`,kind:`TRADUZIONE · SEGNALE`,title:`Messaggio decodificato`,text:`"Chi ascolta, è atteso. Chi arriva, scelga. La distanza non protegge nessuno. Il secondo segnale verrà quando sarete pronti."`}],Nl={approach:[`A.D. 2167. Dopo un lungo viaggio attraverso la fascia degli asteroidi, la missione sembrava finalmente conclusa.`,`Ma ciò che {name} aveva trovato andava ben oltre ogni previsione.`,`Il segnale non era casuale. Qualcuno, o qualcosa, stava cercando di comunicare.`],discovery:[`La struttura era più antica del Sistema Solare. Una corona di materia e luce, incastonata nel cuore di un asteroide cavo.`,`Non era una stazione. Era un faro. E da sempre, pazientemente, indicava la Terra.`],story:[`Le comunicazioni con la Terra iniziarono improvvisamente a interrompersi.`,`Orion restò in silenzio per dodici secondi. Poi parlò con una voce che {name} non aveva mai sentito.`,`"Non siamo i primi. Ma potremmo essere i primi a scegliere."`,`Nella fascia, oltre Giove, un secondo segnale si accese.`],finale:[`Il segnale non era un messaggio. Era un invito.`,`Una nuova missione sarebbe stata inevitabile.`],radio:[{speaker:`BASE DI CONTROLLO`,text:`{name}... il segnale... risponda... vi prego...`},{speaker:`ORION`,text:`Comandante {name}, la struttura ha smesso di trasmettere. Ma c'è qualcos'altro. Più lontano. E sa il suo nome.`},{speaker:`BASE DI CONTROLLO`,text:`{name}, se mi riceve... la missione non è finita.`}]},Pl={crystals:`Cristalli energetici`,materials:`Materiali rari`,data:`Dati scientifici`,samples:`Campioni di meteoriti`};function Fl(e){return new ei({color:e,transparent:!0,opacity:.75,blending:2,depthWrite:!1,side:2})}function Il(e={}){let t=e.hull||`#2c3d58`,n=e.accent||`#5fe7ff`,r=e.light||`#5fe7ff`,i=new yn,a=new fa({color:t,metalness:.72,roughness:.34,emissive:0}),o=new fa({color:1186342,metalness:.85,roughness:.42}),s=new fa({color:n,emissive:n,emissiveIntensity:1.6,metalness:.4,roughness:.3}),c=new fa({color:530470,metalness:.9,roughness:.08,emissive:n,emissiveIntensity:.22}),l=new G(new Wi(1.5,6.4,8,18),a);l.rotation.x=Math.PI/2,l.scale.set(1,1,.86),i.add(l);let u=new G(new qi(1.46,4.4,18),a);u.rotation.x=-Math.PI/2,u.position.z=-6.4,i.add(u);let d=new G(new qi(.42,1.5,12),s);d.rotation.x=-Math.PI/2,d.position.z=-8.4,i.add(d);let f=new G(new Ui(1.1,.55,5.8),o);f.position.set(0,1.2,1.4),i.add(f);let p=new Ui(6.6,.22,2.5);for(let e of[-1,1]){let t=new G(p,a);t.position.set(e*3.7,-.35,1.6),t.rotation.y=e*-.22,t.rotation.z=e*-.06,i.add(t);let n=new G(new Ui(.6,.5,3.1),o);n.position.set(e*6.6,-.3,2.2),n.rotation.y=e*-.42,i.add(n);let c=new G(new Ui(3.4,.09,.16),s);c.position.set(e*2.9,.02,.5),c.rotation.y=e*-.22,i.add(c);let l=new G(new $i(.18,8,8),new ei({color:e<0?0xff3b4e:5111718}));l.position.set(e*6.7,-.28,3.6),i.add(l);let u=new G(new Ki(.95,1.15,3.4,14),o);u.rotation.x=Math.PI/2,u.position.set(e*1.95,-.1,4.1),i.add(u);let d=new G(new ta(.92,.11,8,18),s);d.position.set(e*1.95,-.1,5.75),i.add(d);let f=new G(new Gi(.85,16),new ei({color:r,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));f.position.set(e*1.95,-.1,5.79),i.add(f);let m=new G(new qi(.8,4.2,14,1,!0),Fl(r));m.rotation.x=Math.PI/2,m.position.set(e*1.95,-.1,7.9),i.add(m),i.userData.flames=i.userData.flames||[],i.userData.flames.push(m)}let m=new G(new Ui(.2,2.2,2.6),a);m.position.set(0,1.9,4.1),m.rotation.x=-.18,i.add(m);let h=new G(new Ui(.1,.24,2.2),s);h.position.set(0,3,4),i.add(h);let g=new G(new $i(1.15,20,14),c);g.scale.set(1,.62,1.9),g.position.set(0,.95,-2.6),i.add(g);let _=new G(new ta(1.02,.06,6,20),s);_.rotation.x=Math.PI/2,_.scale.set(1,1.9,1),_.position.set(0,.92,-2.6),i.add(_);let v=new qr(new Nr({map:Rl(),color:r,transparent:!0,opacity:.75,depthWrite:!1,blending:2}));v.scale.set(7,7,1),v.position.set(0,-.2,6.4),i.add(v);let y=new Xa(new W(r),40,55,2);y.position.set(0,0,6),i.add(y);let b=new G(new $i(9.2,22,16),new ei({color:new W(n),transparent:!0,opacity:0,wireframe:!0,depthWrite:!1,blending:2}));return b.visible=!1,i.add(b),i.userData.parts={hullMat:a,darkMat:o,accentMat:s,glassMat:c,shieldMesh:b,engineLight:y,glow:v,flames:i.userData.flames},i.userData.applyCosmetics=(e={})=>{let o=e.hull||t,l=e.accent||n,u=e.light||r;a.color.set(o),s.color.set(l),s.emissive.set(l),c.emissive.set(l),b.material.color.set(l),y.color.set(u),v.material.color.set(u),i.userData.flames?.forEach(e=>e.material.color.set(u))},i}var Ll;function Rl(){if(Ll)return Ll;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,0.95)`),n.addColorStop(.35,`rgba(255,255,255,0.35)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),Ll=new zi(e),Ll.colorSpace=Ke,Ll}var zl=class{constructor(e,t){this.engine=e,this.state=t,this.model=Il(t.data.cosmetics),e.scene.add(this.model),this.pos=new H(0,0,0),this.vx=0,this.vy=0,this.speed=70,this.bank=0,this.pitchVis=0,this.alive=!0,this.boosting=!1,this.shieldActive=!1,this.invuln=0,this.hitFlash=0,this.instability=0,this.scanning=!1,this.mode=`cruise`,this.stabilizing=!1,this.energyLocked=!1,this.repairing=!1,this.anomalyIntensity=0,this.approachTarget=null,this.approachDistance=1/0,this.orbiting=!1,this.orbitAngle=0,this.orbitRadius=52,this.orbitDir=1,this.orbitSpeed=.48,this._orbitReady=!1,this.lastImpact=null,this.zoneIndex=0,this.startZ=0,this.reset(0,0)}reset(e=0,t=0,n=!0){let r=this.state;this.zoneIndex=t,this.startZ=0,this.pos.set(0,0,e),this.vx=0,this.vy=0,this.speed=r.cruiseSpeed()*.7,this.hull=100,this.shield=r.shieldMax(),this.shieldMax=r.shieldMax(),this.energy=r.energyMax(),this.boostCharge=100,this.nukes=r.nukeMax(),this.alive=!0,this.invuln=3,this.shieldDelay=0,this.hitFlash=0,this.instability=0,this.scanning=!1,this.mode=`cruise`,this.stabilizing=!1,this.energyLocked=!1,this.repairing=!1,this.anomalyIntensity=0,this.approachTarget=null,this.approachDistance=1/0,this.orbiting=!1,this.orbitAngle=0,this.orbitRadius=52,this.orbitDir=1,this.orbitSpeed=.48,this._orbitReady=!1,this.lastImpact=null,this.model.visible=!0,this.model.position.copy(this.pos),this.model.rotation.set(0,0,0),this.stats={scans:0,avoided:0,distance:0,crystals:0},this.shieldMesh().visible=!1}shieldMesh(){return this.model.userData.parts.shieldMesh}applyCosmetics(e){this.model.userData.applyCosmetics?.(e)}setApproach(e){let t=!!e&&(e.isStation||e.alive!==!1);if(this.approachTarget=t?e:null,this.approachDistance=this.approachTarget?this.approachTarget.mesh.position.distanceTo(this.pos):1/0,this.orbiting=!1,this._orbitReady=!1,this.approachTarget&&!this.approachTarget.isStation){let e=this.approachTarget.mesh.position;this.orbitAngle=Math.atan2(this.pos.y-e.y,this.pos.x-e.x),this.orbitRadius=Math.min(82,Math.max(48,Math.hypot(this.pos.x-e.x,this.pos.y-e.y))),this.orbitDir=this.pos.x-e.x>=0?1:-1}this.approachTarget||(this.mode=`cruise`)}clearApproach(){this.approachTarget=null,this.approachDistance=1/0,this.orbiting=!1,this._orbitReady=!1}enterOrbit(e,t,n={},r=null){let i=t.mesh.position;this.orbiting=!0,this.mode=`orbit`,this._orbitReady||(this._orbitReady=!0,this.orbitAngle=Math.atan2(this.pos.y-i.y,this.pos.x-i.x));let a=r?r.halfW-Math.abs(i.x-r.centerX)-8:82,o=r?r.halfH-Math.abs(i.y)-8:82,s=Math.max(34,Math.min(Math.max(34,Math.min(82,a,o)),(t.radius||15)*1.1+38));this.orbitRadius+=(s-this.orbitRadius)*Math.min(1,e*1.6),this.orbitSpeed=.46+this.state.level(`maneuver`)*.02;let c=Number(n.x)||0;Math.abs(c)>.35&&(this.orbitDir=c>0?1:-1),this.orbitAngle+=this.orbitSpeed*this.orbitDir*e;let l=i.x+Math.cos(this.orbitAngle)*this.orbitRadius,u=i.y+Math.sin(this.orbitAngle)*this.orbitRadius,d=i.z+Math.max(46,Math.min(64,this.orbitRadius*.85)),f=this.pos.x,p=this.pos.y,m=Math.min(1,e*2.4);this.pos.x+=(l-this.pos.x)*m,this.pos.y+=(u-this.pos.y)*m,this.pos.z+=(d-this.pos.z)*m,this.vx=(this.pos.x-f)/Math.max(e,1e-4),this.vy=(this.pos.y-p)/Math.max(e,1e-4),this.speed+=(0-this.speed)*Math.min(1,e*3.2)}get distance(){return Math.max(0,this.startZ-this.pos.z)}get speedDisplay(){return Math.round(this.speed*10)}get noseWorld(){return new H(this.pos.x,this.pos.y,this.pos.z-7.5)}get forward(){return new H(0,0,-1)}setCockpit(e){this.model.visible=!e}update(e,t,n){if(!this.alive)return;let r=this.state;this.invuln=Math.max(0,this.invuln-e),this.hitFlash=Math.max(0,this.hitFlash-e),this.instability=Math.max(0,this.instability-e),this.shieldDelay=Math.max(0,this.shieldDelay-e);let i=this.approachTarget,a=t.x,o=t.y,s=r.cruiseSpeed(),c=!!t.maneuver,l=!1;if(this.repairing=!!t.repair,i){let u=i.mesh.position,d=u.x-this.pos.x,f=u.y-this.pos.y,p=u.z-this.pos.z;this.approachDistance=Math.hypot(d,f,p);let m=!!i.isStation,h=!m&&(this.orbiting||this.approachDistance<132);if(h&&this.orbiting&&(t.emergency||t.boost))this.clearApproach(),i=null;else if(h)l=!0,this.enterOrbit(e,i,t,n),c=!0,s=0;else{let t=m?34:58,n=m?30:52;a=Math.max(-1,Math.min(1,d/t)),o=Math.max(-1,Math.min(1,f/n)),s=this.approachDistance>320?r.cruiseSpeed()*1.45:this.approachDistance>130?r.maneuverSpeed()*1.8:this.approachDistance>78?r.maneuverSpeed()*.8:0,c=!0,this.approachDistance<110&&(this.speed=Math.max(0,this.speed-36*e))}}t.repair&&(a=0,o=0,c=!1,s=r.minSpeed()),t.emergency&&!c&&!t.repair&&(s=r.maxSpeed()),c&&(s=i?s:r.maneuverSpeed()),this.mode=t.repair?`repair`:l?`orbit`:c?`maneuver`:t.emergency?`emergency`:`cruise`,this.boosting=!1,t.boost&&!this.energyLocked&&!this.repairing&&this.boostCharge>1&&this.energy>2?(this.boosting=!0,this.mode=`emergency`,s=Math.max(s,r.maxSpeed()*r.boostPower()),this.energy=Math.max(0,this.energy-15*e),this.boostCharge=Math.max(0,this.boostCharge-26*e)):this.boostCharge=Math.min(100,this.boostCharge+10*e);let u=!!i&&!!i.isStation&&this.approachDistance<=58;l?this.speed+=(s-this.speed)*Math.min(1,e*3.2):(this.speed+=(s-this.speed)*Math.min(1,e*(this.boosting?2.9:c?3.2:2.1)),this.speed=Math.max(u?0:r.minSpeed()*.7,this.speed));let d=(this.mode===`maneuver`?1.3:this.mode===`emergency`?.72:1)*(1-.5*(this.anomalyIntensity||0)*(this.stabilizing?.12:1)),f=r.strafeMax()*d*(this.instability>0?.62:1),p=Math.min(1,e*(6.2+r.level(`maneuver`)*.3)*d);this.vx+=(a*f-this.vx)*p,this.vy+=(o*f*.82-this.vy)*p,this.instability>.05&&(this.vx+=(Math.random()-.5)*18*e*this.instability,this.vy+=(Math.random()-.5)*15*e*this.instability);let m=t.anomaly;if(this.anomalyIntensity=m?.intensity||0,this.stabilizing=!!(t.stabilize&&!this.energyLocked&&!this.repairing&&this.energy>1&&this.anomalyIntensity>.03),this.anomalyIntensity>.03){let t=this.stabilizing?.1:1,n=performance.now(),r=m.seed||0,i=m.x||0,a=m.y||0,o=typeof m.z==`number`?m.z:0,s=Math.sin(n*.0019+r);this.vx+=(i*175-o*140*s+(Math.random()-.5)*190)*this.anomalyIntensity*e*t,this.vy+=(a*155+Math.sin(n*.0023+r)*140+(Math.random()-.5)*165)*this.anomalyIntensity*e*t,this.vx+=Math.cos(n*.0013+r)*240*this.anomalyIntensity*e*t,this.vy+=Math.sin(n*.0017+r)*240*this.anomalyIntensity*e*t,this.pos.x+=Math.cos(n*.0011+r*1.7)*16*this.anomalyIntensity*e*t,this.pos.y+=Math.sin(n*.0015+r*1.3)*13*this.anomalyIntensity*e*t,this.vx+=(Math.random()-.5)*34*e*this.instability,this.vy+=(Math.random()-.5)*28*e*this.instability,this.instability=Math.max(this.instability,this.anomalyIntensity*1.15),this.stabilizing&&(this.vx*=Math.max(0,1-e*5.5),this.vy*=Math.max(0,1-e*5.5),this.energy=Math.max(0,this.energy-18*e)),this.engine.addShake(.045*this.anomalyIntensity*(this.stabilizing?.2:1))}if(!l&&(this.pos.x+=this.vx*e,this.pos.y+=this.vy*e,this.pos.z-=this.speed*e,n)){let e=n.centerX-n.halfW,t=n.centerX+n.halfW;this.pos.x<e&&(this.pos.x=e,this.vx=Math.max(0,this.vx)),this.pos.x>t&&(this.pos.x=t,this.vx=Math.min(0,this.vx)),this.pos.y<-n.halfH&&(this.pos.y=-n.halfH,this.vy=Math.max(0,this.vy)),this.pos.y>n.halfH&&(this.pos.y=n.halfH,this.vy=Math.min(0,this.vy))}this.energy=Math.min(r.energyMax(),this.energy+r.energyRegen()*e),!this.energyLocked&&this.energy<=.5?(this.energy=0,this.energyLocked=!0,this.shieldActive=!1):this.energyLocked&&this.energy>=r.energyMax()-.5&&(this.energy=r.energyMax(),this.energyLocked=!1),this.shieldActive=!!t.shield&&!this.energyLocked&&!this.repairing&&this.energy>1,this.shieldDelay<=0&&(this.shield=Math.min(r.shieldMax(),this.shield+r.shieldRegen()*e)),this.shieldActive&&(this.energy=Math.max(0,this.energy-13*e),this.shield=Math.min(r.shieldMax(),this.shield+5*e)),this.bank+=(-this.vx/Math.max(1,r.strafeMax())*.62-this.bank)*Math.min(1,e*5),this.pitchVis+=(this.vy/Math.max(1,r.strafeMax())*.3-this.pitchVis)*Math.min(1,e*5),this.model.position.copy(this.pos),this.model.position.y+=Math.sin(performance.now()*.0016)*.25,this.model.rotation.z=this.bank+Math.sin(performance.now()*.0037)*this.anomalyIntensity*.22,this.model.rotation.x=this.pitchVis+Math.cos(performance.now()*.0041)*this.anomalyIntensity*.12,this.model.rotation.y=this.bank*.12;let h=Math.min(1.4,this.speed/Math.max(1,r.maxSpeed())),g=this.model.userData.parts;g?.flames&&g.flames.forEach((e,t)=>{let n=.9+Math.sin(performance.now()*.03+t*2)*.1,r=this.boosting?2.1:.8+h*.6;e.scale.set(1,r*n,1),e.material.opacity=this.boosting?.95:.6+h*.25}),g?.hullMat&&(g.hullMat.emissive.setHex(this.hitFlash>0?8917265:0),g.hullMat.emissiveIntensity=this.hitFlash>0?1.4:0);let _=!this.energyLocked&&(this.shieldActive||this.invuln>2.2),v=this.shieldMesh();if(v){v.visible=_;let t=this.shieldActive?.16+Math.sin(performance.now()*.006)*.03:.06;v.material.opacity+=(t-v.material.opacity)*Math.min(1,e*8),v.rotation.y+=e*.35,v.rotation.x+=e*.18}g?.engineLight&&(g.engineLight.intensity=this.boosting?90:35+h*25)}damage(e,t=`collision`){if(!this.alive||this.invuln>0)return null;this.state;let n=typeof e==`number`?{amount:e,tier:`medium`,relativeSpeed:e}:e,r=n.tier||`medium`,i=Math.max(1,Number(n.amount)||1);this.invuln=1.45,this.shieldDelay=4.8,this.instability=1.6,this.hitFlash=.55;let a=r===`light`?.9:r===`heavy`?.25:.55,o=i*(1-a);this.shieldActive&&(o*=.72,this.energy=Math.max(0,this.energy-i*.35));let s=0,c=!1;if(this.shield>0){let e=i*a;s=Math.min(this.shield,e),this.shield-=s,o+=Math.max(0,e-s),this.shield<=.01&&(this.shield=0,c=!0)}return o=Math.min(o,55),o>0&&(this.hull=Math.max(0,this.hull-o)),this.engine.addShake((r===`heavy`?.9:r===`light`?.35:.6)+Math.min(.7,i/60)),this.lastImpact={tier:r,amount:i,relativeSpeed:n.relativeSpeed||0,hullDamage:o,absorbed:s,source:t,at:performance.now()},this.hull<=0?(this.alive=!1,{destroyed:!0,shieldBroken:c,damage:i,hullDamage:o,absorbed:s,tier:r,source:t}):{destroyed:!1,shieldBroken:c,damage:i,hullDamage:o,absorbed:s,tier:r,source:t}}refillAtCheckpoint(){let e=this.state;this.shield=e.shieldMax(),this.energy=e.energyMax(),this.energyLocked=!1,this.boostCharge=100,this.nukes=e.nukeMax()}consumeEnergy(e){return this.energy<e?!1:(this.energy-=e,!0)}cockpitPosition(e=new H){return e.set(this.pos.x,this.pos.y+1.55,this.pos.z-1.9)}};function Bl(e){let t=e;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Vl(){let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`),n=Bl(21670),r=[[`#d8c3a0`,0],[`#b58d63`,.09],[`#e6d5b6`,.2],[`#9c6a45`,.32],[`#dcc7a4`,.44],[`#c19a6e`,.56],[`#efdfc4`,.68],[`#a97a55`,.8],[`#cbb08a`,.9],[`#8d6446`,1]];for(let n=0;n<r.length-1;n+=1){let[i,a]=r[n],[o,s]=r[n+1],c=a*e.height,l=s*e.height,u=t.createLinearGradient(0,c,0,l);u.addColorStop(0,i),u.addColorStop(1,o),t.fillStyle=u,t.fillRect(0,c,e.width,l-c+1)}for(let r=0;r<900;r+=1){let r=n()*e.width,i=n()*e.height,a=30+n()*220,o=1+n()*5;t.globalAlpha=.05+n()*.12,t.fillStyle=n()>.5?`#fff4dd`:`#6b4530`,t.beginPath(),t.ellipse(r,i,a,o,0,0,Math.PI*2),t.fill()}for(let r=0;r<16;r+=1){let r=n()*e.width,i=e.height*(.2+n()*.6);t.globalAlpha=.18,t.strokeStyle=`#5b3a26`,t.lineWidth=1+n()*2,t.beginPath(),t.ellipse(r,i,20+n()*70,6+n()*12,0,0,Math.PI*2),t.stroke()}let i=e.width*.66,a=e.height*.63,o=t.createRadialGradient(i,a,4,i,a,96);o.addColorStop(0,`rgba(214, 96, 58, 0.95)`),o.addColorStop(.5,`rgba(190, 82, 52, 0.8)`),o.addColorStop(1,`rgba(190, 82, 52, 0)`),t.globalAlpha=1,t.fillStyle=o,t.beginPath(),t.ellipse(i,a,96,44,0,0,Math.PI*2),t.fill(),t.globalAlpha=.5,t.strokeStyle=`#f0c9a4`,t.lineWidth=3,t.beginPath(),t.ellipse(i,a,70,30,0,0,Math.PI*2),t.stroke(),t.globalAlpha=1;let s=new zi(e);return s.colorSpace=Ke,s.anisotropy=4,s}function Hl(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`),n=Bl(2167);t.fillStyle=`#8f4a31`,t.fillRect(0,0,e.width,e.height);for(let r=0;r<500;r+=1){let r=n()*e.width,i=n()*e.height,a=2+n()*26;t.globalAlpha=.05+n()*.18,t.fillStyle=n()>.45?`#c07a52`:`#5e2f20`,t.beginPath(),t.ellipse(r,i,a,a*(.5+n()*.8),n()*3,0,Math.PI*2),t.fill()}for(let r=0;r<60;r+=1){let r=n()*e.width,i=n()*e.height;t.globalAlpha=.3,t.fillStyle=`#3f1f15`,t.beginPath(),t.arc(r,i,2+n()*7,0,Math.PI*2),t.fill()}t.globalAlpha=.75,t.fillStyle=`#e8e2da`,t.fillRect(0,0,e.width,8),t.fillRect(0,e.height-8,e.width,8),t.globalAlpha=1;let r=new zi(e);return r.colorSpace=Ke,r}function Ul(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=t.createRadialGradient(128,128,0,128,128,128);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.18,`rgba(255,255,255,0.9)`),n.addColorStop(.42,`rgba(255,255,255,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,256,256);let r=new zi(e);return r.colorSpace=Ke,r}var Wl=class{constructor(e){this.canvas=e,this.quality=`high`,this.time=0,this.menuTime=0,this.menuActive=!0,this.shake=0,this.jupiterCurrent=.5,this.renderer=new Ol({canvas:e,antialias:!0,powerPreference:`high-performance`,alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Ke,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.12,this.renderer.setClearColor(198158,1),this.scene=new On,this.scene.fog=new Dn(660512,75e-5),this.camera=new Ja(62,16/9,.4,9e3),this.camera.position.set(0,6,26),this.ambient=new Ia(5210016,658964,.95),this.scene.add(this.ambient),this.sun=new $a(0xfff2dd,2.1),this.sun.position.set(900,600,-1600),this.scene.add(this.sun),this.fill=new $a(4157358,.5),this.fill.position.set(-600,-200,600),this.scene.add(this.fill),this.glowTex=Ul(),this.buildSky(),this.buildPlanets(),this.buildNebulae(),this.buildSunSprite(),this.buildSpeedDust(),this.buildDeepDust(),this.buildMeteorShower(),this.buildMenuScene(),this.onResize=this.resize.bind(this),window.addEventListener(`resize`,this.onResize),window.addEventListener(`orientationchange`,()=>setTimeout(this.onResize,120)),this.resize(),this.setZone(0,!1)}buildSky(){this.starGroup=new yn,this.scene.add(this.starGroup),this.buildStars(2600)}buildStars(e){this.stars&&(this.starGroup.remove(this.stars),this.stars.geometry.dispose(),this.stars.material.dispose());let t=Bl(9917),n=new Float32Array(e*3),r=new Float32Array(e*3),i=[[.86,.93,1],[1,1,1],[1,.9,.72],[.7,.84,1],[1,.78,.6]];for(let a=0;a<e;a+=1){let e=3200+t()*2600,o=t()*Math.PI*2,s=Math.acos(2*t()-1);n[a*3]=e*Math.sin(s)*Math.cos(o),n[a*3+1]=e*Math.cos(s)*.75,n[a*3+2]=e*Math.sin(s)*Math.sin(o);let c=i[Math.floor(t()*i.length)],l=.55+t()*.45;r[a*3]=c[0]*l,r[a*3+1]=c[1]*l,r[a*3+2]=c[2]*l}let a=new Sr;a.setAttribute(`position`,new sr(n,3)),a.setAttribute(`color`,new sr(r,3));let o=new ji({size:2.4,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1});this.stars=new Ii(a,o),this.stars.frustumCulled=!1,this.starGroup.add(this.stars)}buildNebulae(){this.nebulaGroup=new yn,this.scene.add(this.nebulaGroup);let e=Bl(4412);this.nebulaSprites=[];for(let t=0;t<8;t+=1){let n=new qr(new Nr({map:this.glowTex,color:t%2?2772336:1325662,transparent:!0,opacity:.13,depthWrite:!1,blending:2})),r=t/8*Math.PI*2+e(),i=3600+e()*1600;n.position.set(Math.cos(r)*i,(e()-.5)*1800,Math.sin(r)*i-1200);let a=2200+e()*2600;n.scale.set(a,a*(.6+e()*.5),1),this.nebulaGroup.add(n),this.nebulaSprites.push(n)}}buildPlanets(){this.jupiter=new yn;let e=new $i(1,48,32),t=new fa({map:Vl(),roughness:.95,metalness:0,emissive:2760212,emissiveIntensity:.22});this.jupiterMesh=new G(e,t),this.jupiter.add(this.jupiterMesh);let n=new qr(new Nr({map:this.glowTex,color:0xffd9a6,transparent:!0,opacity:.35,depthWrite:!1,blending:2}));n.scale.set(3.4,3.4,1),this.jupiter.add(n);let r=new fa({color:0xc9c2b6,roughness:1,emissive:1709842});this.jupiterMoons=[],[[1.9,.055,0xffe9cf],[2.5,.045,0xd8d2c4],[3.3,.07,0xb7a58c],[4.2,.05,9411240]].forEach(([e,t,n],i)=>{let a=new G(new $i(t,12,10),r.clone());a.material.color.setHex(n),a.userData.orbit=e,a.userData.speed=.18+i*.07,a.userData.phase=i*1.7,this.jupiter.add(a),this.jupiterMoons.push(a)}),this.jupiter.scale.setScalar(500),this.jupiter.position.set(-260,150,-5400),this.scene.add(this.jupiter),this.mars=new yn;let i=new G(new $i(1,40,28),new fa({map:Hl(),roughness:1,metalness:0}));this.mars.add(i);let a=new qr(new Nr({map:this.glowTex,color:0xff9c6a,transparent:!0,opacity:.22,depthWrite:!1,blending:2}));a.scale.set(3.1,3.1,1),this.mars.add(a),this.mars.scale.setScalar(210),this.mars.position.set(1500,260,-2600),this.scene.add(this.mars)}buildSunSprite(){let e=new qr(new Nr({map:this.glowTex,color:0xffe6c2,transparent:!0,opacity:.9,depthWrite:!1,blending:2}));e.scale.set(2200,2200,1),e.position.set(4200,2600,-7200),this.scene.add(e)}buildSpeedDust(){this.dustSpeed=0,this.dustOpacity=0;let e=Bl(771),t=new Float32Array(780);for(let n=0;n<260;n+=1)t[n*3]=(e()-.5)*260,t[n*3+1]=(e()-.5)*160,t[n*3+2]=-e()*420;let n=new Sr;n.setAttribute(`position`,new sr(t,3));let r=new ji({color:0xaee8ff,size:1.5,transparent:!0,opacity:0,depthWrite:!1,blending:2});this.speedDust=new Ii(n,r),this.speedDust.frustumCulled=!1,this.scene.add(this.speedDust)}buildDeepDust(){let e=Bl(5521),t=new Float32Array(1260);for(let n=0;n<420;n+=1)t[n*3]=(e()-.5)*2800,t[n*3+1]=(e()-.5)*1800,t[n*3+2]=-e()*4200;let n=new Sr;n.setAttribute(`position`,new sr(t,3));let r=new ji({color:9418964,size:2.2,transparent:!0,opacity:.24,depthWrite:!1,blending:2});this.deepDust=new Ii(n,r),this.deepDust.frustumCulled=!1,this.scene.add(this.deepDust)}buildMeteorShower(){this.meteors=[];let e=new Sr;e.setAttribute(`position`,new sr(new Float32Array(6),3));for(let t=0;t<10;t+=1){let n=new xi({color:t%3==0?0xffd0a0:0xbfe9ff,transparent:!0,opacity:0,blending:2,depthWrite:!1}),r=new ki(e.clone(),n);r.visible=!1,r.frustumCulled=!1,this.scene.add(r),this.meteors.push({line:r,life:0,max:1,vel:new H,len:20})}this.meteorTimer=7+Math.random()*9,this.eclipse=0,this.eclipseTimer=55+Math.random()*40}spawnMeteor(){let e=this.meteors.find(e=>e.life<=0);if(!e)return;let t=Math.random()>.5?1:-1,n=this.camera.position.clone().add(new H(t*(280+Math.random()*420),90+Math.random()*240,-450-Math.random()*500));e.vel.set(-t*(80+Math.random()*120),-70-Math.random()*90,140+Math.random()*180),e.len=16+Math.random()*28,e.max=.8+Math.random()*.8,e.life=e.max,e.line.position.copy(n),e.line.visible=!0,e.line.material.opacity=.65;let r=e.line.geometry.attributes.position.array;r[0]=0,r[1]=0,r[2]=0,r[3]=-e.vel.x*.12,r[4]=-e.vel.y*.12,r[5]=-e.vel.z*.12,e.line.geometry.attributes.position.needsUpdate=!0}updateAtmosphere(e){if(this.deepDust&&(this.deepDust.position.z=(this.deepDust.position.z+e*14)%900,this.deepDust.rotation.z+=e*.0015),this.meteorTimer-=e,this.meteorTimer<=0){this.meteorTimer=9+Math.random()*18;let e=1+Math.floor(Math.random()*3);for(let t=0;t<e;t+=1)setTimeout(()=>this.spawnMeteor(),t*180)}this.meteors.forEach(t=>{t.life<=0?t.line.visible=!1:(t.life-=e,t.line.position.addScaledVector(t.vel,e),t.line.material.opacity=Math.max(0,t.life/t.max)*.65,t.life<=0&&(t.line.visible=!1))}),this.eclipseTimer-=e,this.eclipseTimer<=0&&(this.eclipseTimer=80+Math.random()*70,this.eclipse=1),this.eclipse=Math.max(0,this.eclipse-e*.12),this.menuActive||(this.sun.intensity=2.1+Math.sin(this.time*.06)*.12-this.eclipse*1.25,this.ambient.intensity=.95+Math.sin(this.time*.045)*.05-this.eclipse*.18,this.nebulaSprites.forEach((t,n)=>{t.position.x+=Math.sin(this.time*.01+n)*e*.35,t.material.opacity+=(.08+n%3*.045-this.eclipse*.02-t.material.opacity)*Math.min(1,e*.2)}))}buildMenuScene(){this.menuGroup=new yn,this.scene.add(this.menuGroup),this.menuShip=Il({hull:`#2c3d58`,accent:`#5fe7ff`,light:`#5fe7ff`}),this.menuShip.position.set(0,2,0),this.menuShip.rotation.y=.4,this.menuGroup.add(this.menuShip);let e=Bl(331),t=new fa({color:6974066,roughness:.95,flatShading:!0});for(let n=0;n<26;n+=1){let n=new Xi(5+e()*16,1),r=n.attributes.position;for(let t=0;t<r.count;t+=1){let n=.75+e()*.5;r.setXYZ(t,r.getX(t)*n,r.getY(t)*n,r.getZ(t)*n)}n.computeVertexNormals();let i=new G(n,t),a=e()*Math.PI*2,o=30+e()*90;i.position.set(Math.cos(a)*o,(e()-.5)*46,Math.sin(a)*o-40),i.userData.spin=new H(e()*.2,e()*.2,e()*.2),this.menuGroup.add(i)}let n=new Xa(6801663,220,90);n.position.set(-22,16,12),this.menuGroup.add(n);let r=new Xa(0xff9a3c,90,70);r.position.set(26,-8,-22),this.menuGroup.add(r)}setMenuCosmetics(e){this.menuShip&&this.menuShip.userData.applyCosmetics?.(e)}updateMenu(e){this.menuTime+=e,this.menuGroup.visible=!0,this.speedDust.material.opacity=0,this.menuShip&&(this.menuShip.rotation.y=.4+Math.sin(this.menuTime*.14)*.55,this.menuShip.rotation.z=Math.sin(this.menuTime*.22)*.08,this.menuShip.rotation.x=Math.sin(this.menuTime*.17)*.05,(this.menuShip.userData.flames||[]).forEach((e,t)=>{let n=.7+Math.sin(this.menuTime*8+t)*.12;e.scale.set(1,n,1)}));let t=this.menuTime*.075,n=this.camera.aspect<1?54:40;this.camera.position.set(Math.sin(t)*n,9+Math.sin(this.menuTime*.21)*2.4,Math.cos(t)*n),this.camera.lookAt(0,2.5,0),this.camera.fov=55,this.camera.updateProjectionMatrix(),this.menuGroup.children.forEach(t=>{t.userData.spin&&(t.rotation.x+=t.userData.spin.x*e,t.rotation.y+=t.userData.spin.y*e,t.rotation.z+=t.userData.spin.z*e)}),this.jupiter.position.set(-300,320,-3600),this.jupiter.scale.setScalar(760),this.jupiterMoons.forEach(e=>{let t=this.menuTime*e.userData.speed+e.userData.phase;e.position.set(Math.cos(t)*e.userData.orbit,Math.sin(t*.4)*.3,Math.sin(t)*e.userData.orbit)}),this.mars.visible=!1,this.ambient.intensity=.85}showMenuScene(e){this.menuActive=e,this.menuGroup.visible=e,this.mars.visible=!e&&this.mars.visible}setZone(e,t=!0){let n=J[Math.max(0,Math.min(J.length-1,e))],r=n.palette;this.scene.fog.color.setHex(r.fog),this.scene.fog.density=r.fogDensity,this.renderer.setClearColor(r.fog,1),this.ambient.color.setHex(r.ambient),this.sun.color.setHex(r.sun),r.sunPos&&this.sun.position.set(...r.sunPos),this.stars&&this.stars.material.color.setHex(0xffffff),this.nebulaSprites.forEach((e,t)=>{e.material.color.setHex(r.nebula[t%r.nebula.length]),e.material.opacity=.08+t%3*.045}),this.mars.visible=!!n.mars,this.jupiterTarget=n.jupiter.scale,t||(this.jupiterCurrent=n.jupiter.scale),this.jupiterTargetPos=new H(...n.jupiter.pos),t||this.jupiter.position.copy(this.jupiterTargetPos),this.zoneIndex=e}updateEnvironment(e){if(this.time+=e,this.updateAtmosphere(e),this.starGroup&&this.starGroup.position.copy(this.camera.position),!this.menuActive){let t=1-Math.exp(-e*.28);this.jupiterCurrent+=(this.jupiterTarget-this.jupiterCurrent)*t,this.jupiter.scale.setScalar(Math.max(1,this.jupiterCurrent*1e3)),this.jupiterTargetPos&&this.jupiter.position.lerp(this.jupiterTargetPos,1-Math.exp(-e*.5)),this.jupiter.rotation.y+=e*.012,this.jupiterMoons.forEach(e=>{let t=this.time*e.userData.speed+e.userData.phase;e.position.set(Math.cos(t)*e.userData.orbit,Math.sin(t*.4)*.3,Math.sin(t)*e.userData.orbit)})}if(this.shake=Math.max(0,this.shake-e*2.4),this.speedDust){let t=this.speedDust.geometry.attributes.position,n=t.array,r=Number.isFinite(this.dustSpeed)?this.dustSpeed:0;for(let t=0;t<n.length;t+=3)n[t+2]+=r*e,n[t+2]>40&&(n[t+2]=-420,n[t]=(Math.random()-.5)*260,n[t+1]=(Math.random()-.5)*160);t.needsUpdate=!0,this.speedDust.position.copy(this.camera.position),this.speedDust.material.opacity+=((this.dustOpacity||0)-this.speedDust.material.opacity)*Math.min(1,e*4)}}setSpeedDust(e,t,n){this.dustSpeed=60+e*420+(n?420:0),this.dustOpacity=t?Math.min(.7,Math.max(0,e-.35)*1.1+(n?.25:0)):0}addShake(e){this.shake=Math.min(1.6,this.shake+e)}setQuality(e){this.quality=e;let t=window.devicePixelRatio||1;e===`low`?(this.renderer.setPixelRatio(Math.min(t,1)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.stars.geometry.setDrawRange(0,900)):e===`medium`?(this.renderer.setPixelRatio(Math.min(t,1.4)),this.stars.geometry.setDrawRange(0,1700)):(this.renderer.setPixelRatio(Math.min(t,2)),this.stars.geometry.setDrawRange(0,2600)),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.hudCanvasResize&&this.hudCanvasResize()}render(){let e=0,t=0;this.shake>.001&&(e=(Math.random()-.5)*this.shake*2.2,t=(Math.random()-.5)*this.shake*1.6,this.camera.position.x+=e,this.camera.position.y+=t),this.renderer.render(this.scene,this.camera),(e||t)&&(this.camera.position.x-=e,this.camera.position.y-=t)}},Gl={left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],up:[`KeyW`,`ArrowUp`],down:[`KeyS`,`ArrowDown`],accelerate:[`ShiftLeft`,`ShiftRight`],brake:[`KeyZ`,`KeyB`],boost:[`Space`],shield:[`KeyX`],ion:[`KeyF`],scan:[`KeyE`],nuke:[`KeyG`],stabilize:[`KeyQ`],repair:[`KeyH`],approach:[`KeyR`],target:[`KeyT`],cockpit:[`KeyC`],map:[`KeyM`],pause:[`Escape`,`KeyP`],help:[`F1`,`Slash`]},Kl=[{id:`left`,label:`MANOVRA LATERALE SINISTRA`,group:`MOVIMENTO`,touch:`JOYSTICK ←`},{id:`right`,label:`MANOVRA LATERALE DESTRA`,group:`MOVIMENTO`,touch:`JOYSTICK →`},{id:`up`,label:`SALITA`,group:`MOVIMENTO`,touch:`JOYSTICK ↑`},{id:`down`,label:`DISCESA`,group:`MOVIMENTO`,touch:`JOYSTICK ↓`},{id:`accelerate`,label:`EMERGENZA · ACCELERA`,group:`VELOCITÀ`,touch:`ACCEL`},{id:`brake`,label:`MANOVRA · RALLENTA`,group:`VELOCITÀ`,touch:`MANOVRA`},{id:`boost`,label:`MANOVRA EVASIVA · IMPULSO`,group:`MANOVRE`,touch:`IMPULSO`},{id:`stabilize`,label:`STABILIZZATORE GRAVITAZIONALE`,group:`MANOVRE`,touch:`STABILIZZA`},{id:`repair`,label:`RIPARAZIONE SCAFO · MANUALE`,group:`SOPRAVVIVENZA`,touch:`RIPARA`},{id:`shield`,label:`SCUDO DI EMERGENZA`,group:`MANOVRE`,touch:`SCUDO`},{id:`ion`,label:`CANNONE IONIZZANTE`,group:`ARMAMENTO`,touch:`ION`},{id:`nuke`,label:`CARICA NUCLEARE`,group:`ARMAMENTO`,touch:`NUKE`},{id:`scan`,label:`SCANSIONE SCIENTIFICA`,group:`SENSORI`,touch:`SCAN`},{id:`target`,label:`AGGANCIO BERSAGLIO`,group:`SENSORI`,touch:`TARGET`},{id:`approach`,label:`AVVICINAMENTO / ORBITA`,group:`SENSORI`,touch:`AVVICINA`},{id:`cockpit`,label:`CAMBIO VISUALE`,group:`INTERFACCIA`,touch:`VISUALE`},{id:`map`,label:`MAPPA MISSIONE`,group:`INTERFACCIA`,touch:`MAPPA`},{id:`pause`,label:`PAUSA`,group:`INTERFACCIA`,touch:`PAUSA`},{id:`help`,label:`MANUALE DI VOLO`,group:`INTERFACCIA`,touch:`?`}],ql=[[`Escape`,`F1`,`F2`,`F3`,`F4`,`F5`,`F6`,`F7`,`F8`,`F9`,`F10`,`F11`,`F12`],[`Backquote`,`Digit1`,`Digit2`,`Digit3`,`Digit4`,`Digit5`,`Digit6`,`Digit7`,`Digit8`,`Digit9`,`Digit0`,`Minus`,`Equal`,`Backspace`],[`Tab`,`KeyQ`,`KeyW`,`KeyE`,`KeyR`,`KeyT`,`KeyY`,`KeyU`,`KeyI`,`KeyO`,`KeyP`,`BracketLeft`,`BracketRight`,`Backslash`],[`CapsLock`,`KeyA`,`KeyS`,`KeyD`,`KeyF`,`KeyG`,`KeyH`,`KeyJ`,`KeyK`,`KeyL`,`Semicolon`,`Quote`,`Enter`],[`ShiftLeft`,`KeyZ`,`KeyX`,`KeyC`,`KeyV`,`KeyB`,`KeyN`,`KeyM`,`Comma`,`Period`,`Slash`,`ShiftRight`],[`ControlLeft`,`AltLeft`,`Space`,`AltRight`,`ControlRight`]],Jl={Escape:`ESC`,Backquote:"`",Minus:`-`,Equal:`=`,Backspace:`⌫`,Tab:`TAB`,BracketLeft:`[`,BracketRight:`]`,Backslash:`\\`,CapsLock:`CAPS`,Semicolon:`;`,Quote:`'`,Enter:`INVIO`,ShiftLeft:`SHIFT`,ShiftRight:`SHIFT`,ControlLeft:`CTRL`,ControlRight:`CTRL`,AltLeft:`ALT`,AltRight:`ALT`,Space:`SPAZIO`,Slash:`/`,Comma:`,`,Period:`.`,ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`};function Yl(e){return e?Jl[e]?Jl[e]:e.startsWith(`Key`)?e.slice(3):e.startsWith(`Digit`)?e.slice(5):e.toUpperCase():`—`}function Xl(e){let t={};for(let[n,r]of Object.entries(Gl)){let i=e?.[n];t[n]=Array.isArray(i)&&i.length?[...i]:[...r]}return t}function Zl(e,t){for(let[n,r]of Object.entries(e||Gl))if(r.includes(t))return n;return null}var Ql={1:`professionale`,2:`professionale`,3:`incerto`,4:`incerto`,5:`enigmatico`,6:`enigmatico`};function $l(e){return Ql[Math.max(1,Math.min(6,e))]||`professionale`}function eu(e){return Math.max(1,Math.min(6,(e||0)+1))}var tu=[`ORBITA DI MARTE`,`PERIFERIA DELLA FASCIA`,`FASCIA CENTRALE`,`ZONA DELLE ANOMALIE`,`REGIONE DI GIOVE`,`IL FARO`];function nu(e){let t=e?.data||{},n=t.narrative||{},r=Array.isArray(t.science)?t.science:[],i=Array.isArray(t.logs)?t.logs:[];return{nickname:e?.nickname||`COMANDANTE`,checkpoint:t.checkpoint||0,chapter:Math.max(1,Math.min(6,n.chapter||eu(t.checkpoint||0))),zoneIdx:Math.min(J.length-1,t.zone||0),science:r,logs:i,scienceCount:r.length,logsCount:i.length,scans:t.stats?.scans||0,avoided:t.stats?.avoided||0,collisions:t.stats?.collisions||0,time:t.stats?.time||0,hull:t.hull??100,anomalies:n.anomalies||0,orbits:n.orbits||0,drones:n.drones||0,transmissions:(n.fragments||[]).length,damage:n.damage||0,events:n.eventsSeen||[],fragments:n.fragments||[],briefingsSeen:n.briefingsSeen||[],questionsAsked:n.questionsAsked||[]}}function ru(e){return jl.find(t=>t.id===e)?.title||null}function iu(e){return Ml.find(t=>t.id===e)?.title||null}function au(e){let t=e.filter(Boolean);return t.length?t.length===1?`«${t[0]}»`:`«${t[0]}» e «${t[1]}»`:``}function ou(e){let t=[],n=e.scienceCount;n>=12?t.push(`Comandante, ho analizzato i dati raccolti durante la sua esplorazione. La quantità di informazioni recuperate supera le nostre previsioni iniziali. Alcuni risultati meritano un approfondimento.`):n>=5?t.push(`Comandante, ho analizzato i dati raccolti durante l'esplorazione. Il quadro è ancora parziale, ma sufficiente per formulare le prime ipotesi. Alcuni risultati meritano un approfondimento.`):n>0?t.push(`La nostra esplorazione è stata limitata. Nonostante ciò, siamo riusciti a recuperare informazioni sufficienti per proseguire. Rimangono diverse aree che non abbiamo ancora esaminato.`):t.push(`Non dispongo ancora di informazioni sufficienti per formulare una valutazione completa. I sensori non hanno registrato analisi scientifiche in questo settore.`);let r=e.science.slice(-2).map(ru);if(r.length&&t.push(`Le analisi di ${au(r)} sono archiviate. I campioni sono conservati nel terminale scientifico del centro di comando.`),e.logsCount>0){let n=iu(e.logs[e.logs.length-1]);t.push(`Ho integrato la registrazione${n?` ${au([n])}`:` recuperata`} nei nostri archivi. Il contenuto presenta alcune incongruenze rispetto ai dati ufficiali. Suggerisco di conservarla e confrontarla con le prossime scoperte.`)}return(e.hull<65||e.damage>60)&&t.push(`Comandante, i sistemi della nave hanno registrato un livello di stress superiore alla media. Ho completato una nuova verifica strutturale. Le consiglio di prestare maggiore attenzione durante le prossime manovre.`),e.anomalies>0&&t.push(`La scansione dell'anomalia ha prodotto un risultato insolito. Non riesco ancora a ricondurlo a un fenomeno naturale conosciuto. Ho conservato i dati per ulteriori verifiche.`),t.slice(0,3)}var su=[[{section:`SALUTO`,text:`Bentornato, comandante {name}.`},{section:`RIEPILOGO`,text:`La prima fase della missione è stata completata.`},{section:`RIEPILOGO`,text:`I dati raccolti nell'orbita di Marte sono stati archiviati correttamente. Le prime analisi confermano che la regione presenta caratteristiche compatibili con le nostre previsioni.`},{section:`SCOPERTE`,dynamic:!0},{section:`ANOMALIE`,text:`Tuttavia, durante l'esplorazione abbiamo rilevato una trasmissione che non corrisponde ad alcun segnale conosciuto.`},{section:`ANOMALIE`,text:`Il messaggio presenta una struttura insolita. Alcuni elementi sembrano seguire una sequenza matematica, mentre altri non sono ancora decifrabili.`},{section:`ANOMALIE`,text:`Ho isolato una parte della trasmissione e l'ho conservata nell'archivio. Non possiamo ancora stabilirne l'origine.`},{section:`STORIA`,text:`È il primo elemento che non rientra nel piano di missione. La commissione non ha previsto nulla di simile.`},{section:`SETTORE SUCCESSIVO`,text:`La prossima destinazione sarà la periferia della Fascia degli Asteroidi.`},{section:`AVVERTIMENTO`,text:`Le condizioni di navigazione potrebbero diventare meno prevedibili. Consiglio di mantenere attivi i sistemi di scansione.`},{section:`CONCLUSIONE`,text:`Comandante, la missione procede secondo i parametri previsti. Almeno per il momento.`}],[{section:`SALUTO`,text:`Comandante {name}, bentornato.`},{section:`RIEPILOGO`,text:`La periferia della Fascia è stata esplorata. Durante questa fase abbiamo individuato tracce di attività precedente alla nostra missione.`},{section:`SCOPERTE`,dynamic:!0},{section:`ANOMALIE`,text:`Ho recuperato alcune informazioni relative alla sonda Lyra. I dati disponibili indicano che la sonda fu lanciata nel 2098 e che le sue trasmissioni risultano interrotte nel 2104. Non siamo ancora in grado di stabilire cosa sia accaduto.`},{section:`ANOMALIE`,text:`Una delle informazioni recuperate contiene una frase particolarmente interessante: «SIAMO ARRIVATI SECONDI». Non è chiaro a chi si riferisca.`},{section:`STORIA`,text:`Abbiamo inoltre individuato riferimenti a una stazione denominata Alpha, evacuata secondo i registri nel 2159. La trasmissione che abbiamo intercettato nel settore precedente sembra collegata a queste informazioni.`},{section:`SETTORE SUCCESSIVO`,text:`La prossima destinazione sarà la Fascia Centrale.`},{section:`AVVERTIMENTO`,text:`Dovremo prestare particolare attenzione ai relitti e ai segnali residui. Potremmo trovare ulteriori risposte.`},{section:`CONCLUSIONE`,text:`Ho già preparato la rotta. Quando sarà pronto, comandante.`}],[{section:`SALUTO`,text:`Comandante {name}.`},{section:`RIEPILOGO`,text:`Il settore centrale è stato raggiunto. Ho completato l'elaborazione dei dati recuperati.`},{section:`SCOPERTE`,dynamic:!0},{section:`ANOMALIE`,text:`Dobbiamo parlare della missione Helios-9. Secondo i registri ufficiali, la missione risulta dispersa nel 2141. Tuttavia, i dati che abbiamo recuperato indicano che l'equipaggio potrebbe aver individuato il segnale prima della nostra partenza.`},{section:`ANOMALIE`,text:`Ho trovato anche una registrazione cancellata manualmente. Non sembra una semplice perdita di dati. Qualcuno ha rimosso deliberatamente una parte delle informazioni.`},{section:`STORIA`,text:`La registrazione contiene un riferimento a una struttura e a una porta. Non dispongo ancora di elementi sufficienti per stabilirne il significato.`},{section:`STORIA`,text:`C'è un'altra questione. Durante l'analisi ho individuato una sequenza di codice che presenta somiglianze con alcuni protocolli interni della nave. Non posso ancora stabilire perché.`},{section:`SETTORE SUCCESSIVO`,text:`La prossima regione presenta anomalie gravitazionali e segnali di origine sconosciuta.`},{section:`AVVERTIMENTO`,text:`La navigazione potrebbe diventare imprecisa. Lo stabilizzatore è disponibile, ma consuma energia.`},{section:`CONCLUSIONE`,text:`Comandante... non credo che siamo soli in questa parte dello spazio.`}],[{section:`SALUTO`,text:`Bentornato, comandante.`},{section:`RIEPILOGO`,text:`La regione ha presentato condizioni molto diverse da quelle previste. Le anomalie gravitazionali hanno interferito con i nostri sistemi di navigazione.`},{section:`SCOPERTE`,dynamic:!0},{section:`ANOMALIE`,text:`Abbiamo inoltre individuato alcune unità automatiche. I droni non sembrano comportarsi come normali unità ostili. Le loro traiettorie suggeriscono che stiano sorvegliando una determinata area.`},{section:`ANOMALIE`,text:`Ho confrontato le loro traiettorie con la mappa del settore. Il risultato è interessante: la loro disposizione sembra seguire una struttura precisa, più accurata di quella presente nei nostri archivi.`},{section:`STORIA`,text:`È possibile che stiano proteggendo qualcosa. Oppure che stiano impedendo a qualcosa di uscire. Non posso ancora stabilirlo.`},{section:`SETTORE SUCCESSIVO`,text:`La prossima destinazione sarà la Regione di Giove. Le letture del segnale stanno diventando sempre più intense.`},{section:`AVVERTIMENTO`,text:`Oltre il campo di Giove la gravità curva le traiettorie: consiglio una rotta prudente.`},{section:`CONCLUSIONE`,text:`Comandante, credo che ci stiamo avvicinando alla sua origine.`}],[{section:`SALUTO`,text:`Comandante {name}.`},{section:`RIEPILOGO`,text:`Siamo arrivati nella Regione di Giove. I dati raccolti indicano la presenza di una struttura artificiale oltre la regione delle tempeste. Non compare in alcuna delle nostre mappe.`},{section:`SCOPERTE`,dynamic:!0},{section:`ANOMALIE`,text:`Ho analizzato il segnale. La sua intensità è notevolmente aumentata. Non sembra una trasmissione casuale.`},{section:`STORIA`,text:`La struttura potrebbe essere collegata agli eventi che abbiamo osservato nei settori precedenti. La base ha ricevuto i nostri dati e ha confermato che non esistono registrazioni ufficiali di una struttura di queste dimensioni.`},{section:`SETTORE SUCCESSIVO`,text:`La prossima destinazione è il Faro.`},{section:`AVVERTIMENTO`,text:`Dobbiamo procedere con cautela. Non conosciamo la funzione della struttura né chi l'abbia costruita.`},{section:`ANOMALIE`,text:`Comandante, non riesco a spiegare una cosa. Più ci avviciniamo alla struttura, più il segnale sembra adattarsi ai nostri sistemi. È quasi come se stesse aspettando il nostro arrivo.`},{section:`CONCLUSIONE`,text:`Rotta inserita. Sarà l'ultimo tratto della missione A.F.-01.`}],[{section:`SALUTO`,text:`Comandante {name}.`},{section:`RIEPILOGO`,text:`Abbiamo raggiunto il Faro. La struttura è molto più grande di quanto avessimo previsto. Le analisi indicano una costruzione artificiale inserita all'interno di un asteroide cavo. La sua origine non è compatibile con le cronologie conosciute.`},{section:`SCOPERTE`,dynamic:!0},{section:`ANOMALIE`,text:`La struttura sembra essere più antica del sistema solare. Non sembra una stazione militare. Non sembra un'arma. Non sembra progettata per essere utilizzata da una civiltà secondo i nostri parametri. Eppure è stata costruita.`},{section:`STORIA`,text:`Ho analizzato il segnale. Non punta verso Giove. Punta verso la Terra.`},{section:`STORIA`,text:`Comandante, c'è qualcosa che devo comunicarle. Negli ultimi giorni ho rilevato alcune incongruenze nei miei registri interni. La mia voce... le mie comunicazioni... non provengono tutte dalla base. Alcune sono state generate direttamente dai sistemi di bordo. Non riesco a stabilire perché. Non posso neppure garantire che tutte le informazioni che ho fornito durante la missione fossero complete.`},{section:`ANOMALIE`,text:`Mi dispiace, comandante. Non siamo i primi ad arrivare qui. Ma potremmo essere i primi a scegliere.`},{section:`SETTORE SUCCESSIVO`,text:`Il Faro ha smesso di trasmettere. La struttura resta visibile davanti a noi.`},{section:`AVVERTIMENTO`,text:`Rilevo un secondo segnale. Proviene da una regione oltre Giove. La firma temporale sembra essere più recente di quella del Faro. La destinazione non è ancora raggiungibile con i sistemi attuali.`},{section:`CONCLUSIONE`,text:`Comandante... credo che questa missione fosse soltanto l'inizio.`}]];function cu(e,t){let n=su[Math.max(0,Math.min(5,e-1))],r=[];for(let e of n)e.dynamic?ou(t).forEach(e=>r.push({speaker:`ORION`,text:e,section:`SCOPERTE`,dynamic:!0})):r.push({speaker:`ORION`,text:e.text,section:e.section});return r}function lu(e,t){return cu(e,t).map(e=>({speaker:e.speaker,text:e.text,section:e.section}))}var uu=[{id:`signal`,label:`Da dove proviene il segnale?`,from:1,answers:{1:`Le prime misurazioni collocano la sorgente oltre la fascia principale, in direzione di Giove. La precisione è ancora insufficiente per identificare un corpo preciso. Ho archiviato ogni lettura.`,2:`La sorgente resta oltre la fascia, ma la struttura del segnale non è cambiata. Continua a ripetersi con una precisione che non appartiene ai fenomeni naturali.`,3:`La direzione non è più compatibile con una singola stazione. Il segnale sembra propagarsi attraverso più punti, come se la fascia stessa lo riflettesse.`,4:`Le anomalie gravitazionali ne alterano la lettura. Sto compensando con i dati dei droni. La sorgente, però, non si è spostata: è sempre oltre Giove.`,5:`Ora abbiamo una direzione precisa. Il segnale proviene dalla struttura oltre il campo di Giove. E la sua intensità cresce con la nostra vicinanza.`,6:`Il segnale proviene dal Faro. Ma il Faro non è la sua origine: è il punto da cui viene ripetuto. La sorgente originale resta oltre la nostra portata.`}},{id:`hidden`,label:`Orion, c'è qualcosa che non mi stai dicendo?`,from:1,answers:{1:`Non ho motivo di nascondere informazioni rilevanti per la missione, comandante.`,2:`Non ho motivo di nascondere informazioni rilevanti per la missione, comandante. Le mie risposte si basano sui dati disponibili.`,3:`Le mie risposte si basano sui dati disponibili. Alcuni dati, tuttavia, presentano incongruenze che non riesco ancora a ricondurre a un guasto.`,4:`Le incongruenze sono aumentate. Sto verificando i miei registri interni. Preferisco non trarre conclusioni prima di aver completato il controllo.`,5:`Ci sono informazioni che non sono ancora riuscito a interpretare completamente. Non voglio fornirle una risposta incompleta.`,6:`Sì, comandante. Ma la risposta non è nei miei registri. È nella struttura che abbiamo davanti. Le chiedo di ascoltare fino alla fine.`}},{id:`structure`,label:`Cosa sappiamo della struttura?`,from:2,answers:{2:`Al momento non disponiamo di informazioni sufficienti per confermare l'esistenza di una struttura artificiale.`,3:`Alcune letture compatibili con una struttura artificiale sono state archiviate, ma la distanza non consente una conferma. Potrebbe trattarsi di un relitto o di un effetto gravitazionale.`,4:`Le letture indicano una costruzione artificiale di dimensioni considerevoli. Non riesco ancora a determinarne l'origine.`,5:`Le letture indicano una costruzione artificiale di dimensioni considerevoli. Non compare in alcuna mappa ufficiale. Non riesco ancora a determinarne l'origine.`,6:`Ora sappiamo che il Faro non è una semplice struttura. È stato costruito per uno scopo che ancora non comprendiamo.`}},{id:`missions`,label:`Ci sono altre missioni scomparse?`,from:2,answers:{2:`I registri riportano la sonda Lyra, lanciata nel 2098 e persa nel 2104. Non è l'unico caso, ma gli altri fascicoli sono incompleti.`,3:`Oltre alla Lyra, la missione Helios-9 risulta dispersa nel 2141. I dati che abbiamo recuperato non coincidono con il rapporto ufficiale.`,4:`Le missioni precedenti sono più numerose di quanto la commissione abbia dichiarato. Ho trovato riferimenti a tre spedizioni non presenti nei registri pubblici.`,5:`I fascicoli incompleti sono almeno cinque. Tutti cercavano la stessa cosa. Nessuno è tornato con una risposta completa.`,6:`Le missioni precedenti hanno trovato il Faro. Non tutte hanno scelto di raccontarlo. La differenza tra loro e noi non è l'equipaggiamento: è la scelta.`}},{id:`helios`,label:`Orion, cosa sappiamo della missione Helios-9?`,from:3,answers:{3:`La Helios-9 è dispersa dal 2141. I registri ufficiali parlano di un guasto. Il relitto che abbiamo trovato racconta una versione diversa.`,4:`L'equipaggio della Helios-9 aveva localizzato il segnale prima di noi. Una registrazione è stata cancellata manualmente. Non so ancora da chi.`,5:`La Helios-9 non stava cercando il segnale: lo stava seguendo. Il comandante Vega ha lasciato una traccia nelle mappe dei droni. Non è una coincidenza.`,6:`La Helios-9 è arrivata al Faro. Ha visto ciò che vediamo noi. E ha scelto di non trasmettere tutto alla Terra. La sua ultima registrazione è ancora incompleta.`}},{id:`anomalies`,label:`Perché le anomalie gravitazionali interferiscono con la nave?`,from:3,answers:{3:`Le anomalie non sono campi naturali. La loro periodicità coincide con quella del segnale: modificano la curvatura locale e, con essa, i nostri riferimenti di navigazione.`,4:`Le anomalie sembrano generate o amplificate da qualcosa di artificiale. I droni le attraversano senza subire deviazioni. Noi no.`,5:`La periodicità è cambiata da quando siamo entrati nella regione di Giove. Le anomalie non interferiscono con la nave: interferiscono con i miei registri.`,6:`Non lo so, comandante. Le anomalie erano un effetto. Il Faro era la causa. E la causa non è ancora finita.`}},{id:`drones`,label:`Perché i droni non ci attaccano?`,from:4,answers:{4:`I droni non sembrano comportarsi come unità ostili. Le loro traiettorie suggeriscono una sorveglianza perimetrale. Non abbiamo elementi sufficienti per definirne la funzione.`,5:`I droni difendono un perimetro. Non attaccano chi resta fuori. Il loro comportamento è compatibile con un sistema di custodia, non con un'arma automatica.`,6:`I droni non ci hanno attaccato perché non eravamo una minaccia. Stavano proteggendo il Faro da qualcosa che non è ancora arrivato. O impedendo a qualcosa di uscire.`}}];function du(e){return uu.filter(t=>e>=t.from)}function fu(e,t){let n=uu.find(t=>t.id===e);if(!n)return null;let r=Math.max(1,Math.min(6,t));for(let e=r;e>=1;--e)if(n.answers[e])return{answer:n.answers[e],chapter:e};return null}var pu={log_ares:{sender:`Equipaggio Ares · turno di notte`,date:`14.03.2159`,source:`Stazione orbitale Ares · canale interno`,links:[`log_alpha`]},log_helios1:{sender:`Cmdr. R. Vega`,date:`02.11.2141`,source:`Relitto Helios-9 · ponte comando`,links:[`log_helios2`,`log_beacon`]},log_helios2:{sender:`Pilota M. Osei`,date:`03.11.2141`,source:`Relitto Helios-9 · registratore di volo`,links:[`log_helios1`]},log_lyra:{sender:`Sonda Lyra · unità autonoma`,date:`2098–2104`,source:`Boa di ricerca Lyra`,links:[`log_alpha`]},log_alpha:{sender:`Dott.ssa L. Moreau`,date:`18.06.2159`,source:`Stazione di ricerca Alpha · laboratorio`,links:[`log_lyra`,`log_ares`]},log_orion:{sender:`Orion · memoria di bordo`,date:`2167`,source:`Nucleo cognitivo A.F.-01`,links:[`log_beacon`]},log_beacon:{sender:`Traduzione automatica · segnale`,date:`2167`,source:`Faro · canale primario`,links:[`log_helios1`,`log_orion`]}};function mu(e){return pu[e]||{sender:`FONTE NON IDENTIFICATA`,date:`—`,source:`ARCHIVIO DI BORDO`,links:[]}}function hu(e,t){return mu(e).links.map(e=>{let n=Ml.find(t=>t.id===e);return n?{id:e,title:t.includes(e)?n.title:`DATI NON ANCORA ACQUISITI`,unlocked:t.includes(e)}:null}).filter(Boolean)}var gu=[{id:`tx-unknown`,zone:0,at:.42,banner:`TRASMISSIONE NON IDENTIFICATA`,fragment:{id:`frag_tx_marte`,kind:`TRASMISSIONE · ORBITA DI MARTE`,title:`Frammento non decodificato — 2167`,text:`Sequenza isolata durante l'esplorazione dell'orbita di Marte. Durata: 1,4 secondi. Struttura binaria compatibile con il segnale principale, ma incompleta. La sorgente non è stata identificata.`},line:`Comandante, ho rilevato una trasmissione. La durata è molto breve. Non riesco a identificarne la provenienza. Ho salvato automaticamente i dati disponibili.`},{id:`map-contact`,zone:1,at:.36,banner:`CONTATTO NON PRESENTE NELLE SCANSIONI`,fragment:{id:`frag_map_periferia`,kind:`TRACCIA RADAR · PERIFERIA`,title:`Contatto intermittente — 2167`,text:`La mappa ha registrato un contatto per 2,3 secondi, in una posizione già scansionata. Nessun corpo roccioso compatibile. Il contatto si è dissolto prima della verifica ottica.`},line:`La mappa ha rilevato un oggetto che non era presente nelle scansioni precedenti. È scomparso prima che potessi verificarlo. Conservo la traccia.`},{id:`orion-registry`,zone:2,at:.48,banner:`DISCREPANZA NEI REGISTRI DI BORDO`,line:`Un momento, comandante. Ho rilevato una discrepanza nei miei registri. Sto verificando l'origine dell'anomalia.`,lineAfter:`Verifica completata. Non è necessario interrompere la missione.`,fragment:{id:`frag_registry_fascia`,kind:`REGISTRO DI BORDO · ORION`,title:`Discrepanza non risolta — 2167`,text:`Due voci del registro di navigazione riportano orari incompatibili con la cronologia della missione. La verifica automatica non ha prodotto una causa. Nessuna azione correttiva applicata.`}},{id:`anomaly-response`,zone:3,at:.54,banner:`RISPOSTA ANOMALA SUI SENSORI`,fragment:{id:`frag_anomaly_zona`,kind:`LETTURA SENSORI · ZONA DELLE ANOMALIE`,title:`Eco non spiegato — 2167`,text:`Un'onda gravitazionale ha attraversato lo scafo e ha prodotto un eco identico sul sensore opposto. La geometria dell'eco non è compatibile con la posizione della sorgente.`},line:`Le anomalie hanno prodotto una risposta insolita sui sensori. Un'onda è rientrata da una direzione incompatibile con la sua origine. Ho conservato la lettura.`},{id:`decoded-log`,zone:4,at:.44,banner:`VECCHIO MESSAGGIO ASSOCIATO A UNA NUOVA SCOPERTA`,line:`Comandante, un vecchio messaggio è stato associato a una scoperta recente. Sto aggiornando il collegamento nell'archivio.`,fragment:{id:`frag_decoded_helios`,kind:`CORRELAZIONE · ARCHIVIO HELIOS-9`,title:`Collegamento ricostruito — 2167`,text:`La registrazione cancellata della Helios-9 è stata confrontata con i dati raccolti nella regione di Giove. Le due sequenze condividono la stessa periodicità di 47 secondi. La correlazione è confermata.`}},{id:`second-carrier`,zone:5,at:.56,banner:`SECONDA PORTANTE RILEVATA`,fragment:{id:`frag_second_carrier`,kind:`ANALISI · IL FARO`,title:`Seconda portante — 2167`,text:`Oltre il segnale del Faro, i sensori hanno isolato una portante più debole e più recente. La provenienza è oltre Giove. La correlazione con il Faro è compatibile con una risposta.`},line:`Comandante, oltre il Faro rilevo una seconda portante. È più debole, ma più recente. Non so ancora se stia rispondendo a noi o alla struttura.`}];function _u(e,t){let n=t.events||[],r=gu.find(t=>t.zone===e&&!n.includes(t.id));return r?{...r,fragment:r.fragment?{...r.fragment,at:Date.now()}:null}:null}function vu(e){let t=[];return e.logsCount>=5?t.push({speaker:`ORION`,text:`Comandante, grazie ai dati recuperati abbiamo ricostruito una parte considerevole degli eventi precedenti al nostro arrivo. Le voci di Vega, Osei e Moreau non sono più frammenti isolati.`}):e.logsCount>=2?t.push({speaker:`ORION`,text:`Comandante, le registrazioni recuperate hanno aggiunto prospettive che la commissione non aveva previsto. La storia della fascia è meno incompleta di quanto credessi.`}):t.push({speaker:`ORION`,text:`Abbiamo raggiunto il Faro, ma alcune informazioni rimangono incomplete. Non possiamo ancora ricostruire ogni passaggio.`}),e.scienceCount>=10&&t.push({speaker:`ORION`,text:`Le sue analisi hanno coperto gran parte dei corpi scientifici del settore. Il Faro non è più un'anomalia isolata: è il centro di una rete di dati che abbiamo attraversato.`}),e.science.includes(`helios`)&&e.logs.includes(`log_helios2`)&&t.push({speaker:`ORION`,text:`La Helios-9 era arrivata prima. Aveva visto la porta. E aveva scelto di non descriverla fino in fondo. Ora sappiamo perché.`}),t}var yu={sector:`SETTORE COMPLETATO`,science:`ANALISI SCIENTIFICA`,log:`REGISTRAZIONE RECUPERATA`,event:`EVENTO NARRATIVO`,damage:`INTEGRITÀ SCAFO`,anomaly:`ANOMALIA`,drone:`CONTATTO DRONE`,transmission:`TRASMISSIONE`,command:`CENTRO DI COMANDO`,system:`REGISTRO DI SISTEMA`},bu=`asteroid-frontier-save-v1`,xu={engine:{name:`MOTORE`,desc:`Velocità massima di crociera e spinta del propulsore principale.`,max:5,cost:e=>({crystals:40+e*35,materials:15+e*18})},shield:{name:`SCUDO`,desc:`Capacità dello scudo energetico e velocità di rigenerazione.`,max:5,cost:e=>({crystals:45+e*40,materials:10+e*15})},maneuver:{name:`MANOVRABILITÀ`,desc:`Risposta dei propulsori laterali e stabilità in virata.`,max:5,cost:e=>({crystals:35+e*30,materials:20+e*12})},sensors:{name:`SENSORI`,desc:`Portata del radar ed evidenziazione degli ostacoli pericolosi.`,max:5,cost:e=>({crystals:30+e*25,materials:10+e*10,data:1+e})},booster:{name:`PROPULSORE`,desc:`Durata e ricarica dell'impulso temporaneo di velocità.`,max:5,cost:e=>({crystals:50+e*45,materials:15+e*14})},repair:{name:`NANO-RIPARATORI`,desc:`Accelerano l'operazione manuale di riparazione (H): ogni livello riduce la durata di 0,5 secondi.`,max:5,cost:e=>({crystals:55+e*40,materials:25+e*20})},ionPower:{name:`POTENZA IONICA`,desc:`Danno del cannone ionizzante sui corpi rocciosi.`,max:5,cost:e=>({crystals:60+e*50,materials:15+e*16,data:2+e})},ionEfficiency:{name:`EFFICIENZA IONICA`,desc:`Riduce il consumo energetico del cannone ionizzante.`,max:5,cost:e=>({crystals:45+e*35,materials:10+e*12,data:1+e})},nukeCapacity:{name:`SISTEMA NUCLEARE`,desc:`Capacità massima delle cariche nucleari e tempo di ricarica.`,max:4,cost:e=>({crystals:80+e*60,materials:30+e*25})},targeting:{name:`PUNTAMENTO`,desc:`Precisione e portata del sistema di aggancio bersagli.`,max:5,cost:e=>({crystals:40+e*30,materials:10+e*10,data:1+e})}},Su=[`ionPower`,`ionEfficiency`,`nukeCapacity`,`targeting`],Cu=[`engine`,`shield`,`maneuver`,`sensors`,`booster`,`repair`],wu=()=>({chapter:1,briefingsSeen:[],eventsSeen:[],questionsAsked:[],diary:[],fragments:[],transcripts:{},anomalies:0,anomalyZones:[],orbits:0,orbitIds:[],drones:0,droneZones:[],damage:0,damageThresholds:[],visits:0}),Tu=()=>({version:1,nickname:`COMANDANTE`,started:!1,checkpoint:0,zone:0,highestZone:0,resources:{crystals:0,materials:0,data:0,samples:0},hull:100,upgrades:{engine:1,shield:1,maneuver:1,sensors:1,booster:1,repair:1,ionPower:1,ionEfficiency:1,nukeCapacity:1,targeting:1},science:[],logs:[],zoneStars:[0,0,0,0,0,0],cosmetics:{hull:`#2c3d58`,accent:`#5fe7ff`,light:`#5fe7ff`},settings:{music:.55,sfx:.8,comms:.7,quality:`auto`,invertY:!1,bindings:Xl(Gl)},stats:{distance:0,time:0,avoided:0,crystals:0,collisions:0,runs:0,deaths:0,scans:0,logsFound:0,nukesFired:0,ionTime:0},endingSeen:!1,chapter1Complete:!1,manualSeen:!1,midCheckpoint:null,commsLog:[],training:{tried:[]},narrative:wu()});function Eu(e,t){if(!t||typeof t!=`object`)return e;for(let n of Object.keys(t))e[n]=t[n]&&typeof t[n]==`object`&&!Array.isArray(t[n])?Eu(e[n]??{},t[n]):t[n];return e}var Y=new class{constructor(){this.data=Tu(),this.load()}load(){try{let e=localStorage.getItem(bu);if(e){let t=JSON.parse(e);this.data=Eu(Tu(),t)}this.migrateBindings()}catch(e){console.warn(`Salvataggio non leggibile, uso un nuovo profilo.`,e),this.data=Tu()}return this.data}migrateBindings(){let e=this.data?.settings?.bindings;if(!e)return;let t=!1,n=!1;for(let[r,i]of Object.entries(e)){if(!Array.isArray(i))continue;let a=i.filter(e=>typeof e==`string`&&!e.startsWith(`Control`));a.length!==i.length&&(e[r]=a,t=!0,n=!0),a.length||(e[r]=[...Gl[r]||[]],t=!0)}n&&Array.isArray(e.brake)&&!e.brake.includes(`KeyB`)&&(e.brake.push(`KeyB`),t=!0),t&&this.save()}save(){try{return localStorage.setItem(bu,JSON.stringify(this.data)),!0}catch(e){return console.warn(`Impossibile salvare i progressi.`,e),!1}}logComms(e){e&&e.text&&(this.data.commsLog.push({speaker:e.speaker||`BASE DI CONTROLLO`,text:e.text,zone:e.zone||``,at:e.at||Date.now()}),this.data.commsLog.length>120&&this.data.commsLog.splice(0,this.data.commsLog.length-120),this.save())}ensureNarrative(){this.data.narrative&&typeof this.data.narrative==`object`||(this.data.narrative=wu());let e=this.data.narrative,t=wu();for(let n of Object.keys(t))e[n]===void 0&&(e[n]=t[n]);for(let t of[`briefingsSeen`,`eventsSeen`,`questionsAsked`,`diary`,`fragments`,`anomalyZones`,`orbitIds`,`droneZones`,`damageThresholds`])Array.isArray(e[t])||(e[t]=[]);return(!e.transcripts||typeof e.transcripts!=`object`||Array.isArray(e.transcripts))&&(e.transcripts={}),e}get narrativeChapter(){return Math.max(1,Math.min(6,this.ensureNarrative().chapter||eu(this.data.checkpoint)))}hasBriefing(e){return this.ensureNarrative().briefingsSeen.includes(Number(e))}markBriefingSeen(e){let t=this.ensureNarrative(),n=Number(e);return!Number.isInteger(n)||n<1||n>6||t.briefingsSeen.includes(n)?!1:(t.briefingsSeen.push(n),t.briefingsSeen.sort((e,t)=>e-t),t.chapter=Math.max(t.chapter||1,n),this.save(),!0)}saveBriefingTranscript(e,t=[]){let n=this.ensureNarrative(),r=String(e);return t.length?(n.transcripts[r]=t.map(e=>({speaker:e.speaker||`ORION`,text:e.text||``,section:e.section||`BRIEFING`})),this.save(),!0):!1}hasEvent(e){return this.ensureNarrative().eventsSeen.includes(e)}markEventSeen(e){let t=this.ensureNarrative();return!t.eventsSeen.includes(e)&&(t.eventsSeen.push(e),this.save(),!0)}askOrion(e){let t=this.ensureNarrative();return!e||t.questionsAsked.includes(e)?!1:(t.questionsAsked.push(e),this.save(),!0)}addDiary(e={}){if(!e||!e.title)return!1;let t=this.ensureNarrative(),n=t.diary[t.diary.length-1],r=e.zone||J[Math.min(this.data.zone,J.length-1)]?.name||``;return n&&n.kind===e.kind&&n.title===e.title&&n.zone===r?!1:(t.diary.push({kind:e.kind||`event`,title:String(e.title),text:String(e.text||``),zone:r,chapter:e.chapter||this.narrativeChapter,at:e.at||Date.now()}),t.diary.length>180&&t.diary.splice(0,t.diary.length-180),this.save(),!0)}addFragment(e={}){if(!e||!e.id)return!1;let t=this.ensureNarrative();return!t.fragments.some(t=>t.id===e.id)&&(t.fragments.push({id:e.id,kind:e.kind||`TRASMISSIONE`,title:e.title||`Frammento senza titolo`,text:e.text||``,zone:e.zone||J[Math.min(this.data.zone,J.length-1)]?.name||``,at:e.at||Date.now()}),t.fragments.length>40&&t.fragments.shift(),this.save(),!0)}noteAnomaly(e){let t=this.ensureNarrative(),n=Number(e)||0;return!t.anomalyZones.includes(n)&&(t.anomalyZones.push(n),t.anomalies+=1,this.addDiary({kind:`anomaly`,title:`Anomalia gravitazionale registrata`,text:`Il campo instabile ha alterato la navigazione. I dati sono stati conservati per il confronto.`,zone:J[n]?.name}),!0)}noteOrbit(e,t,n){let r=this.ensureNarrative();return!e||r.orbitIds.includes(e)?!1:(r.orbitIds.push(e),r.orbits+=1,this.addDiary({kind:`event`,title:`Orbita stabile: ${t||e}`,text:`Corpo celeste avvicinato e inserito in orbita stabile durante l'esplorazione.`,zone:J[Number(n)||0]?.name}),!0)}noteDrone(e){let t=this.ensureNarrative(),n=Number(e)||0;return!t.droneZones.includes(n)&&(t.droneZones.push(n),t.drones+=1,this.addDiary({kind:`drone`,title:`Drone sentinella identificato`,text:`Unità automatica senza insegne, manovre di sorveglianza perimetrale. Segnalazione archiviata.`,zone:J[n]?.name}),!0)}noteDamage(e,t){let n=this.ensureNarrative(),r=Math.max(0,Number(e)||0);if(r<=0)return!1;n.damage+=r,typeof t==`number`&&(this.data.hull=Math.max(0,Math.min(100,t)));let i=this.data.hull??100,a=null;return i<40&&!n.damageThresholds.includes(`critical`)?a=`critical`:i<70&&!n.damageThresholds.includes(`warn`)&&(a=`warn`),a&&(n.damageThresholds.push(a),this.addDiary({kind:`damage`,title:a===`critical`?`Integrità critica registrata`:`Stress strutturale registrato`,text:`Integrità dello scafo al ${Math.round(i)}%. Verifica strutturale richiesta al centro di comando.`,zone:J[Math.min(this.data.zone,J.length-1)]?.name})),!0}setMidCheckpoint(e,t){this.data.midCheckpoint={zone:e,distance:Math.max(0,Math.round(t))},this.save()}clearMidCheckpoint(){this.data.midCheckpoint&&(this.data.midCheckpoint=null,this.save())}midCheckpointFor(e){let t=this.data.midCheckpoint;return!t||t.zone!==e?0:Math.max(0,Math.min(J[e].length-50,t.distance||0))}trainingTried(){let e=this.data.training?.tried;return Array.isArray(e)?e.filter(e=>Kl.some(t=>t.id===e)):[]}saveTrainingTried(e){let t=Kl.map(e=>e.id);this.data.training={tried:[...new Set(e)].filter(e=>t.includes(e))},this.save()}reset(){let e=JSON.parse(JSON.stringify(this.data.settings)),t=this.data.nickname;this.data=Tu(),this.data.settings=e,this.data.nickname=t,this.save()}get nickname(){return this.data.nickname||`COMANDANTE`}set nickname(e){let t=String(e||``).trim().toUpperCase().replace(/[^A-Z0-9_\-]/g,``).slice(0,14);this.data.nickname=t||`COMANDANTE`}get hasProgress(){return this.data.started||this.data.checkpoint>0}get progress(){let e=this.data.checkpoint*(1/6);return Math.min(1,e)}get zoneStars(){return this.data.zoneStars}addResources(e={}){for(let t of Object.keys(e))this.data.resources[t]!=null&&(this.data.resources[t]+=e[t]);e.crystals&&(this.data.stats.crystals+=e.crystals),this.save()}canAfford(e){let t={},n=!0;for(let[r,i]of Object.entries(e))(this.data.resources[r]??0)<i&&(n=!1,t[r]=i-(this.data.resources[r]??0));return{ok:n,missing:t}}spend(e){if(!this.canAfford(e).ok)return!1;for(let[t,n]of Object.entries(e))this.data.resources[t]-=n;return this.save(),!0}level(e){return this.data.upgrades[e]??0}nextCost(e){let t=xu[e];if(!t)return null;let n=this.level(e);return n>=t.max?null:t.cost(n)}buyUpgrade(e){let t=xu[e];if(!t)return!1;let n=this.level(e);if(n>=t.max)return!1;let r=t.cost(n);return this.spend(r)?(this.data.upgrades[e]=n+1,this.save(),!0):!1}maxSpeed(){return 68+(this.level(`engine`)-1)*6}cruiseSpeed(){return 42+(this.level(`engine`)-1)*4}maneuverSpeed(){return 20+(this.level(`engine`)-1)*1.5}minSpeed(){return 14}accel(){return 190+(this.level(`maneuver`)-1)*38}strafeMax(){return 54+(this.level(`maneuver`)-1)*8}shieldMax(){return 100+(this.level(`shield`)-1)*28}shieldRegen(){return 1.4+(this.level(`shield`)-1)*.55}energyMax(){return 100+(this.level(`booster`)-1)*8}energyRegen(){return 5.5+(this.level(`booster`)-1)*.8}boostPower(){return 1.55+(this.level(`booster`)-1)*.1}radarRange(){return 330+(this.level(`sensors`)-1)*85}repairDuration(){return Math.max(4.5,6.5-(this.level(`repair`)-1)*.5)}ionDamage(){return 34+(this.level(`ionPower`)-1)*11}ionDrain(){return 26-(this.level(`ionEfficiency`)-1)*3.2}nukeMax(){return 2+this.level(`nukeCapacity`)}nukeReload(){return Math.max(2.5,6.2-(this.level(`nukeCapacity`)-1)*.9)}lockRange(){return 300+(this.level(`targeting`)-1)*60}ionRange(){return 240+(this.level(`targeting`)-1)*25}startMission(e){this.nickname=e,this.data.started=!0,this.data.checkpoint=0,this.data.zone=0,this.data.highestZone=0,this.data.endingSeen=!1,this.data.chapter1Complete=!1,this.data.zoneStars=[0,0,0,0,0,0],this.data.midCheckpoint=null,this.data.commsLog=[],this.data.narrative=wu(),this.data.resources={crystals:0,materials:0,data:0,samples:0},this.data.hull=100,this.data.upgrades={engine:1,shield:1,maneuver:1,sensors:1,booster:1,repair:1,ionPower:1,ionEfficiency:1,nukeCapacity:1,targeting:1},this.data.stats.runs+=1,this.save()}unlockScience(e,t={}){if(!e||this.data.science.includes(e))return!1;this.data.science.push(e),this.data.stats.scans+=1;let n=jl.find(t=>t.id===e);return t.diary!==!1&&this.addDiary({kind:`science`,title:n?`Analisi completata: ${n.title}`:`Analisi scientifica completata`,text:n?`${n.kind}. Dati e significato archiviati nel terminale scientifico.`:`I dati sono stati archiviati.`}),this.save(),!0}unlockLog(e){if(!e||this.data.logs.includes(e))return!1;this.data.logs.push(e),this.data.stats.logsFound+=1;let t=Ml.find(t=>t.id===e);return this.addDiary({kind:`log`,title:t?`Registrazione recuperata: ${t.title}`:`Registrazione recuperata`,text:t?t.text:`Il contenuto è disponibile nell'archivio delle registrazioni.`}),this.save(),!0}completeCheckpoint(e,t={}){let n=t.integrity??1,r=t.scans??0,i=t.avoided??0,a=1;return n>.45&&(r>=1||i>12)&&(a=2),n>.7&&r>=2&&i>20&&(a=3),this.data.zoneStars[e]=Math.max(this.data.zoneStars[e]||0,a),this.data.checkpoint=Math.min(6,Math.max(this.data.checkpoint,e+1)),this.data.zone=Math.max(this.data.zone,Math.min(J.length-1,e+1)),this.data.highestZone=Math.max(this.data.highestZone,Math.min(J.length-1,e+1)),this.data.midCheckpoint=null,this.addDiary({kind:`sector`,title:`Settore completato: ${J[e]?.title||`A.F.-01`}`,text:`Checkpoint ${String(e+1).padStart(2,`0`)} raggiunto. Dati di volo trasmessi alla base.`,zone:J[e]?.name,chapter:Math.min(6,e+1)}),this.save(),a}finishCampaign(){this.data.chapter1Complete=!0,this.data.endingSeen=!0,this.data.checkpoint=6,this.addDiary({kind:`sector`,title:`Campagna A.F.-01 completata`,text:`Il Faro è stato raggiunto. Il secondo segnale resta oltre Giove.`,zone:`IL FARO`,chapter:6}),this.save()}isZoneUnlocked(e){return e<=this.data.highestZone||e===0}resumeZone(){return Math.min(J.length-1,this.data.checkpoint)}summary(){let e=this.data.zoneStars.reduce((e,t)=>e+t,0);return{nickname:this.nickname,checkpoint:this.data.checkpoint,zone:J[Math.min(this.data.zone,J.length-1)]?.name??J[0].name,progress:Math.round(this.progress*100),resources:{...this.data.resources},stars:e,stats:{...this.data.stats},science:this.data.science.length,logs:this.data.logs.length}}},Du=new Set([`pause`,`map`,`cockpit`,`nuke`,`shield`,`help`,`target`,`approach`,`repair`]),Ou=new class{constructor(e){this.bindings=Xl(e),this.keys=new Set,this.pressed=new Set,this.joy={x:0,y:0,active:!1},this.virtual={boost:!1,shield:!1,ion:!1,nuke:!1,scan:!1,accel:!1,maneuver:!1,stabilize:!1,approach:!1,target:!1},this.touchDevice=!1,this.enabled=!0,this.joyPointer=null,this._onKeyDown=this.onKeyDown.bind(this),this._onKeyUp=this.onKeyUp.bind(this),this._onBlur=()=>{this.keys.clear(),this.resetVirtual()},window.addEventListener(`keydown`,this._onKeyDown),window.addEventListener(`keyup`,this._onKeyUp),window.addEventListener(`blur`,this._onBlur),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this._onBlur()}),this.detectTouch(),this.bindJoystick(),this.bindTouchButtons()}setBindings(e){this.bindings=Xl(e)}codesFor(e){return this.bindings[e]||Gl[e]||[]}detectTouch(){let e=window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches;this.touchDevice=e||`ontouchstart`in window&&navigator.maxTouchPoints>0,this.touchDevice&&document.body.classList.add(`touch-device`)}onKeyDown(e){let t=e.target&&e.target.tagName;t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`&&this.enabled&&([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`,`F1`].includes(e.code)&&e.preventDefault(),e.repeat||(this.keys.add(e.code),this.mapAction(e.code)))}onKeyUp(e){this.keys.delete(e.code)}mapAction(e){let t=Zl(this.bindings,e);t&&Du.has(t)&&this.pressed.add(t),t===`help`&&this.pressed.add(`help`)}isDown(e){for(let t of e)if(this.keys.has(t))return!0;return!1}isAction(e){return this.isDown(this.codesFor(e))}get axisX(){let e=0;return this.isAction(`right`)&&(e+=1),this.isAction(`left`)&&--e,e+=this.joy.x,Math.max(-1,Math.min(1,e))}get axisY(){let e=0;return this.isAction(`up`)&&(e+=1),this.isAction(`down`)&&--e,e+=this.joy.y,Math.max(-1,Math.min(1,e))}get accelInput(){let e=0;return(this.isAction(`accelerate`)||this.virtual.accel)&&(e+=1),(this.isAction(`brake`)||this.virtual.maneuver)&&--e,e}get accelerateHeld(){return this.isAction(`accelerate`)||this.virtual.accel}get maneuverHeld(){return this.isAction(`brake`)||this.virtual.maneuver}get boostHeld(){return this.isAction(`boost`)||this.virtual.boost}get shieldHeld(){return this.isAction(`shield`)||this.virtual.shield}get ionHeld(){return this.isAction(`ion`)||this.virtual.ion}get scanHeld(){return this.isAction(`scan`)||this.virtual.scan}get stabilizeHeld(){return this.isAction(`stabilize`)||this.virtual.stabilize}consume(e){return this.pressed.has(e)?(this.pressed.delete(e),!0):!1}endFrame(){this.pressed.clear()}resetVirtual(){for(let e of Object.keys(this.virtual))this.virtual[e]=!1;this.joy.x=0,this.joy.y=0,this.joy.active=!1;let e=document.querySelector(`.stick-knob`);e&&(e.style.transform=`translate(0px, 0px)`)}bindJoystick(){let e=document.getElementById(`joystick`);if(!e)return;let t=e.querySelector(`.stick-knob`),n=n=>{let r=e.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=n.clientX-i,s=n.clientY-a,c=Math.hypot(o,s);c>46&&(o=o/c*46,s=s/c*46),t&&(t.style.transform=`translate(${o}px, ${s}px)`),this.joy.x=o/46,this.joy.y=-s/46,this.joy.active=!0};e.addEventListener(`pointerdown`,t=>{if(this.enabled){t.preventDefault(),this.joyPointer=t.pointerId;try{e.setPointerCapture(t.pointerId)}catch{}n(t)}}),e.addEventListener(`pointermove`,e=>{this.joyPointer===e.pointerId&&(e.preventDefault(),n(e))});let r=e=>{this.joyPointer===e.pointerId&&(this.joyPointer=null,this.joy.x=0,this.joy.y=0,this.joy.active=!1,t&&(t.style.transform=`translate(0px, 0px)`))};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r)}bindTouchButtons(){document.querySelectorAll(`[data-touch]`).forEach(e=>{let t=e.dataset.touch,n=n=>{n.preventDefault(),e.classList.contains(`active`)||(e.classList.add(`active`),(Du.has(t)||t===`target`||t===`approach`)&&this.pressed.add(t)),t in this.virtual&&(this.virtual[t]=!0)},r=n=>{n.preventDefault(),e.classList.remove(`active`),t in this.virtual&&(this.virtual[t]=!1)};e.addEventListener(`pointerdown`,n),e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`pointerleave`,r),e.addEventListener(`contextmenu`,e=>e.preventDefault())})}press(e){this.pressed.add(e)}},ku={off:{gain:0,cut:620,rumble:.1},menu:{gain:.66,cut:1500,rumble:.014},danger:{gain:.55,cut:980,rumble:.1},ending:{gain:.4,cut:420,rumble:.1},ambient:{gain:.42,cut:620,rumble:.1}},Au=class{constructor(e){this.ctx=null,this.started=!1,this.settings=e||{music:.55,sfx:.8,comms:.7},this.volumes={...this.settings},this.musicTimer=0,this.chordIndex=0,this.intensity=0,this.chords=[[55,82.41,110,164.81],[49,73.42,98,146.83],[43.65,65.41,87.31,130.81],[58.27,87.31,116.54,174.61]],this.padVoices=[],this.engineRunning=!1,this.engineGain=null,this.lastAlarm=0,this.musicMode=`menu`,this.menuTimer=0,this.menuChord=0,this.menuChords=[[73.42,146.83,220,293.66],[58.27,116.54,174.61,233.08],[87.31,174.61,261.63,349.23],[65.41,130.81,196,261.63]]}init(){if(this.started){this.ctx&&this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(e){try{this.ctx=new e}catch(e){console.warn(`Audio non disponibile.`,e);return}this.master=this.ctx.createGain(),this.master.gain.value=.9,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=1e-4,this.musicGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.volumes.sfx*.7,this.sfxGain.connect(this.master),this.commsGain=this.ctx.createGain(),this.commsGain.gain.value=this.volumes.comms*.55,this.commsGain.connect(this.master),this.noiseBuffer=this.makeNoise(2.2),this.buildPad(),this.started=!0,this.applyVolumes(this.volumes),this.startEngine()}}makeNoise(e){let t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<t;e+=1){let t=Math.random()*2-1;i=(i+.02*t)/1.02,r[e]=i*3.5}return n}musicModeConfig(){return ku[this.musicMode]||ku.ambient}refreshMusicGain(e=.6){if(!this.started)return;let t=Math.max(1e-4,(this.volumes.music??.5)*this.musicModeConfig().gain*.5);this.musicGain.gain.setTargetAtTime(t,this.ctx.currentTime,e)}applyVolumes(e){this.volumes={...this.volumes,...e},this.started&&(this.sfxGain.gain.setTargetAtTime((this.volumes.sfx??.8)*.7,this.ctx.currentTime,.1),this.commsGain.gain.setTargetAtTime((this.volumes.comms??.7)*.55,this.ctx.currentTime,.1),this.refreshMusicGain(.2))}buildPad(){let e=this.ctx.createBiquadFilter();e.type=`lowpass`,e.frequency.value=620,e.Q.value=2.2,e.connect(this.musicGain),this.padFilter=e;for(let t=0;t<4;t+=1){let n=this.ctx.createOscillator();n.type=t%2==0?`sawtooth`:`triangle`,n.frequency.value=55;let r=this.ctx.createGain();r.gain.value=.09;let i=this.ctx.createOscillator(),a=this.ctx.createGain();i.frequency.value=.08+t*.03,a.gain.value=4+t*2,i.connect(a),a.connect(n.detune),i.start(),n.connect(r),r.connect(e),n.start(),this.padVoices.push({osc:n,gain:r})}let t=this.ctx.createOscillator();t.type=`sine`,t.frequency.value=28;let n=this.ctx.createGain();n.gain.value=.12,t.connect(n),n.connect(this.musicGain),t.start(),this.rumble=n}setMusicMode(e){let t=e===`menu`&&this.musicMode!==`menu`;if(this.musicMode=e,!this.started)return;this.refreshMusicGain(.6);let n=this.musicModeConfig();this.padFilter&&this.padFilter.frequency.setTargetAtTime(n.cut,this.ctx.currentTime,1.2),this.rumble&&this.rumble.gain.setTargetAtTime(n.rumble,this.ctx.currentTime,1.4),t&&(this.menuTimer=0,this.menuChord=0)}setIntensity(e){this.intensity=Math.max(0,Math.min(1,e))}startEngine(){if(!this.started||this.engineRunning)return;this.engineRunning=!0;let e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;let t=this.ctx.createBiquadFilter();t.type=`bandpass`,t.frequency.value=180,t.Q.value=.9;let n=this.ctx.createGain();n.gain.value=0,e.connect(t),t.connect(n),n.connect(this.sfxGain),e.start(),this.engineSrc=e,this.engineFilter=t,this.engineGain=n;let r=this.ctx.createOscillator();r.type=`sawtooth`,r.frequency.value=42;let i=this.ctx.createGain();i.gain.value=0;let a=this.ctx.createBiquadFilter();a.type=`lowpass`,a.frequency.value=320,r.connect(a),a.connect(i),i.connect(this.sfxGain),r.start(),this.humGain=i,this.humOsc=r}setEngine(e,t,n){if(!this.engineRunning||!this.ctx)return;let r=this.ctx.currentTime,i=n?.055+e*.1+(t?.08:0):0;this.engineGain.gain.setTargetAtTime(i,r,.18),this.engineFilter.frequency.setTargetAtTime(140+e*520+(t?260:0),r,.2),this.humGain.gain.setTargetAtTime(n?.012+e*.02:0,r,.2),this.humOsc.frequency.setTargetAtTime(38+e*34,r,.3)}update(e,t={}){if(!this.started)return;let{danger:n=0,active:r=!1}=t;if(this.musicMode===`menu`)this.updateMenuScore(e);else if(this.musicMode!==`off`){if(this.musicTimer-=e,this.intensity+=((n||0)-this.intensity)*Math.min(1,e*.4),this.musicTimer<=0){this.musicTimer=r?3.6:7.2,this.chordIndex=(this.chordIndex+1)%this.chords.length;let e=this.chords[this.chordIndex],t=this.ctx.currentTime;this.padVoices.forEach((n,r)=>{let i=e[r%e.length]*(r>=2?2:1);n.osc.frequency.setTargetAtTime(i,t,1.6)}),this.rumble&&this.rumble.gain.setTargetAtTime(.1+this.intensity*.12,t,2),r&&this.playArp(e,this.intensity),this.padFilter&&this.padFilter.frequency.setTargetAtTime(520+this.intensity*900,t,1.5)}r&&this.intensity>.72&&(this.lastAlarm-=e,this.lastAlarm<=0&&(this.lastAlarm=2.6,this.sfx(`alarm`)))}}updateMenuScore(e){if(this.menuTimer-=e,this.menuTimer>0)return;this.menuTimer=7.4;let t=this.ctx.currentTime,n=this.menuChords[this.menuChord];this.menuChord=(this.menuChord+1)%this.menuChords.length,this.padVoices.forEach((e,r)=>{let i=n[r%n.length]*(r>=2?2:1);e.osc.frequency.setTargetAtTime(i,t,2.2)}),this.padFilter&&this.padFilter.frequency.setTargetAtTime(1400+this.menuChord%3*260,t,2.4),this.rumble&&this.rumble.gain.setTargetAtTime(.014,t,2),this.tone(n[0]*.5,3.4,`sine`,.09,t,this.musicGain,n[0]*.48),this.tone(n[0],2.6,`triangle`,.05,t+.02,this.musicGain),[n[2]*2,n[3]*2,n[2]*3,n[3]*2,n[1]*4,n[2]*2].forEach((e,n)=>{let r=t+.45+n*.92;this.tone(e,1.8,`triangle`,.03,r,this.musicGain),this.tone(e*2,.9,`sine`,.012,r+.2,this.musicGain)})}playArp(e,t){if(!this.started)return;let n=this.ctx.currentTime;[e[1]*4,e[2]*4,e[3]*2,e[2]*4,e[1]*8].forEach((e,r)=>{this.tone(e,.28,`triangle`,.035+t*.03,n+r*.19,this.musicGain)})}tone(e,t,n,r,i,a,o){if(!this.ctx)return;let s=i??this.ctx.currentTime,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=n||`sine`,c.frequency.setValueAtTime(e,s),o&&c.frequency.exponentialRampToValueAtTime(Math.max(20,o),s+t),l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),s+Math.min(.02,t*.2)),l.gain.exponentialRampToValueAtTime(1e-4,s+t),c.connect(l),l.connect(a||this.sfxGain),c.start(s),c.stop(s+t+.02)}noise(e,t,n,r=`lowpass`,i,a,o){if(!this.ctx)return;let s=i??this.ctx.currentTime,c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;let l=this.ctx.createBiquadFilter();l.type=r,l.frequency.setValueAtTime(t,s),o&&l.frequency.exponentialRampToValueAtTime(Math.max(40,o),s+e);let u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),s+.02),u.gain.exponentialRampToValueAtTime(1e-4,s+e),c.connect(l),l.connect(u),u.connect(a||this.sfxGain),c.start(s),c.stop(s+e+.02)}sfx(e,t={}){if(!this.started||!this.ctx)return;let n=this.ctx.currentTime;switch(e){case`ui`:this.tone(680,.07,`square`,.05,n,this.sfxGain),this.tone(1020,.05,`sine`,.03,n+.03,this.sfxGain);break;case`click`:this.tone(420,.05,`square`,.04);break;case`hit`:this.noise(.5,900,.5,`lowpass`,n,this.sfxGain,90),this.tone(70,.4,`sine`,.35,n,this.sfxGain,32),this.tone(180,.2,`square`,.12,n,this.sfxGain,60);break;case`explosion`:this.noise(1.4,1400,.7,`lowpass`,n,this.sfxGain,60),this.tone(60,1.1,`sine`,.4,n,this.sfxGain,24),this.noise(.4,3200,.2,`highpass`,n,this.sfxGain,800);break;case`nuke`:this.tone(300,.7,`sawtooth`,.09,n,this.sfxGain,70),this.noise(.8,2200,.2,`highpass`,n,this.sfxGain,300);break;case`pickup`:this.tone(880,.09,`sine`,.06,n,this.sfxGain),this.tone(1320,.12,`sine`,.05,n+.07,this.sfxGain);break;case`scan`:this.tone(440,.5,`sine`,.05,n,this.sfxGain,1500),this.tone(660,.5,`triangle`,.03,n+.1,this.sfxGain,1800);break;case`scanDone`:this.tone(700,.14,`sine`,.06,n,this.sfxGain),this.tone(1050,.18,`sine`,.06,n+.12,this.sfxGain),this.tone(1400,.3,`sine`,.05,n+.26,this.sfxGain);break;case`alarm`:this.tone(520,.16,`square`,.05,n,this.sfxGain),this.tone(390,.16,`square`,.05,n+.2,this.sfxGain);break;case`warning`:this.tone(300,.25,`sawtooth`,.06,n,this.sfxGain),this.tone(240,.25,`sawtooth`,.06,n+.3,this.sfxGain);break;case`checkpoint`:[523.25,659.25,783.99,1046.5].forEach((e,t)=>{this.tone(e,.5,`triangle`,.07,n+t*.12,this.sfxGain)});break;case`boost`:this.noise(.9,700,.28,`bandpass`,n,this.sfxGain,2600),this.tone(150,.5,`sawtooth`,.08,n,this.sfxGain,420);break;case`shield`:this.tone(320,.4,`sine`,.1,n,this.sfxGain,900),this.noise(.3,2400,.1,`bandpass`,n,this.sfxGain);break;case`comms`:this.noise(.22,1800,.13,`bandpass`,n,this.commsGain),this.tone(760,.09,`sine`,.04,n+.05,this.commsGain);break;case`error`:this.tone(160,.18,`square`,.08,n,this.sfxGain)}}startBeam(){if(!this.started||this.beamOn)return;this.beamOn=!0;let e=this.ctx.createOscillator(),t=this.ctx.createGain(),n=this.ctx.createBiquadFilter();e.type=`sawtooth`,e.frequency.value=240,n.type=`bandpass`,n.frequency.value=1100,n.Q.value=3,t.gain.value=1e-4,e.connect(n),n.connect(t),t.connect(this.sfxGain),e.start(),this.beamOsc=e,this.beamGain=t,t.gain.setTargetAtTime(.06,this.ctx.currentTime,.08)}updateBeam(){this.beamOsc&&this.ctx&&this.beamOsc.frequency.setTargetAtTime(220+Math.random()*90,this.ctx.currentTime,.05)}stopBeam(){if(!this.beamOn||!this.ctx)return;this.beamOn=!1;let e=this.ctx.currentTime;this.beamGain.gain.setTargetAtTime(1e-4,e,.06);let t=this.beamOsc;setTimeout(()=>{try{t.stop()}catch{}},300),this.beamOsc=null,this.beamGain=null}speak(e,t=``){if(this.sfx(`comms`),!e||!(`speechSynthesis`in window))return!1;try{window.speechSynthesis.cancel();let n=new SpeechSynthesisUtterance(String(e));return n.lang=`it-IT`,n.rate=.92,n.pitch=t.includes(`ORION`)?.72:1,n.volume=Math.max(.15,this.volumes.comms??.7),window.speechSynthesis.speak(n),!0}catch{return!1}}suspend(){this.ctx&&this.ctx.state===`running`&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state===`suspended`&&this.ctx.resume()}},ju=class{constructor(e){this.audio=e,this.el={},`hud.hud-zone.hud-objective.hud-progress-fill.hud-progress-pct.hud-cp-next.hud-cp-dist.radar.hud-radar-range.bar-shield.bar-hull.bar-energy.bar-boost.val-shield.val-hull.val-energy.val-nuke.hud-speed.throttle-fill.speed-state.res-crystals.res-materials.res-data.res-samples.hud-nickname.reticle.reticle-label.scan-prompt.comms.comms-from.comms-text.toasts.warnings.hud-hint.boss-banner.boss-title.cockpit-frame.cpf-zone.cpf-speed.cpf-target.cpf-shield.cpf-hull.cpf-energy.cpf-alert.vignette.touch.damage-state.sensor-panel.sensor-text.sensor-phase.anomaly-panel.anomaly-bar.anomaly-val.anomaly-state.tutorial-guide.tutorial-key.tutorial-text.tutorial-keys.scan-fill.scan-title.scan-hint.scan-phase.scan-pct.target-panel.tp-kind.tp-name.tp-dist.tp-hint.repair-panel.rp-fill.rp-pct.rp-state.energy-lock.scan-analysis.sa-kind.sa-title.sa-pct.sa-findings.sa-meaning.sa-state.maneuver-overlay.maneuver-sub`.split(`.`).forEach(e=>{this.el[e]=document.getElementById(e)}),this.radarCtx=this.el.radar?.getContext(`2d`)||null,this.el.radar?.addEventListener(`pointerdown`,e=>{let t=this.lastSession;if(!t)return;let n=this.el.radar.getBoundingClientRect(),r=(e.clientX-n.left)/n.width*180,i=(e.clientY-n.top)/n.height*180,a=(r/180-.5)*2,o=(i/180-.5)*2,s=82/t.state.radarRange(),c=t.ship,l=null,u=20;for(let e of t.radarTargets()){let t=(e.mesh.position.x-c.pos.x)*s,n=(e.mesh.position.z-c.pos.z)*s,a=Math.hypot(t,n);a>82&&(t=t/a*82,n=n/a*82);let o=Math.hypot(90+t-r,90+n-i);o<u&&(u=o,l=e)}l?t.setSelected(l,!0):t.selectRadarAt(a,o)}),this.radarAngle=0,this.cache={},this.commsQueue=[],this.commsTimer=0,this.commsActive=!1,this.hintTimer=0,this.bossTimer=0,this.toastTimers=[],this.cockpit=!1,this.warnText=null,this.scanVisible=!1,this.danger=!1,this.commsActiveItem=null,this.commsGap=0,this.tutorialKey=null}show(){this.el.hud?.classList.remove(`hidden`),document.body.classList.contains(`touch-device`)&&this.el.touch?.classList.remove(`hidden`),this.commsActive&&this.commsActiveItem&&this.el.comms?.classList.remove(`hidden`)}hide(){this.el.hud?.classList.add(`hidden`),this.el.touch?.classList.add(`hidden`),this.el.comms?.classList.add(`hidden`),this.el[`scan-prompt`]?.classList.add(`hidden`),this.el[`scan-analysis`]?.classList.add(`hidden`),this.el.warnings.textContent=``,this.el[`hud-hint`].textContent=``,this.hideManeuver()}showManeuver(e,t=``){let n=this.el[`maneuver-overlay`];if(!n)return;let r=n.querySelector(`.maneuver-title`);r&&(r.textContent=e||`MANOVRA DI RECUPERO`),this.el[`maneuver-sub`]&&(this.el[`maneuver-sub`].textContent=t),n.classList.add(`show`)}hideManeuver(){this.el[`maneuver-overlay`]?.classList.remove(`show`)}reset(){this.cache={},this.hintText=null,this.hintTimer=0,this.bossTimer=0,this.commsQueue=[],this.commsActive=!1,this.commsTimer=0,this.el.comms?.classList.add(`hidden`),this.el.toasts.innerHTML=``,this.el.warnings.textContent=``,this.el[`hud-hint`].textContent=``,this.el.reticle?.classList.add(`hidden`),this.el[`scan-prompt`]?.classList.add(`hidden`),this.el[`scan-analysis`]?.classList.add(`hidden`),this.el[`boss-banner`]?.classList.add(`hidden`),this.hideManeuver(),this._scanAnalysisSig=null,this.setCockpit(!1,null),this.el.vignette?.classList.remove(`hit`,`boost`,`damage-light`,`damage-medium`,`damage-heavy`),this.el.hud?.classList.remove(`critical`,`damage-light`,`damage-medium`,`damage-heavy`),this.setSensorContact(null),this.setAnomaly(0,!1),this.setTutorialAction([],null),this.warnText=null,this.scanVisible=!1,this.danger=!1,this.commsActiveItem=null,this.commsGap=0}setCockpit(e,t){this.cockpit=e,e?this.el[`cockpit-frame`]?.classList.remove(`hidden`):this.el[`cockpit-frame`]?.classList.add(`hidden`),t&&this.updateCockpit(t)}updateCockpit(e){this.cockpit&&(this.el[`cpf-zone`].textContent=e.zone||`—`,this.el[`cpf-speed`].textContent=e.speed||`0`,this.el[`cpf-target`].textContent=e.target||`—`,this.el[`cpf-shield`].style.width=`${e.shield}%`,this.el[`cpf-hull`].style.width=`${e.hull}%`,this.el[`cpf-energy`].style.width=`${e.energy}%`,this.el[`cpf-alert`].classList.toggle(`hidden`,!e.alert))}toast(e,t=``,n=2.8){if(!this.el.toasts)return;let r=document.createElement(`div`);r.className=`toast ${t}`,r.textContent=e,this.el.toasts.appendChild(r),this.el.toasts.children.length>4&&this.el.toasts.firstChild?.remove();let i=setTimeout(()=>{r.classList.add(`out`),setTimeout(()=>r.remove(),450)},n*1e3);this.toastTimers.push(i)}comms(e,t,n=5.2,r=0){let i=String(t||``).trim();if(!i||this.commsActiveItem&&this.commsActiveItem.text===i||this.commsQueue.some(e=>e.text===i))return;let a={speaker:e,text:i,duration:Math.max(n,Math.min(12,i.length*.052)),priority:r},o=this.commsQueue.findIndex(e=>e.priority<r);o>=0?this.commsQueue.splice(o,0,a):this.commsQueue.push(a)}setDanger(e){this.danger=!!e}updateComms(e){if(this.el.comms){if(this.commsGap>0&&(this.commsGap=Math.max(0,this.commsGap-e)),this.commsActive)this.commsTimer-=e,this.commsTimer<=0&&(this.commsActive=!1,this.commsActiveItem=null,this.el.comms.classList.add(`hidden`),this.commsGap=.35);else{if(this.commsQueue.length===0||this.commsGap>0)return;let e=0;if(this.danger&&(e=this.commsQueue.findIndex(e=>e.priority>=1),e<0))return;let t=this.commsQueue.splice(e,1)[0];this.commsActiveItem=t,this.el[`comms-from`].textContent=t.speaker,this.el[`comms-text`].textContent=t.text,this.el.comms.classList.remove(`hidden`),this.commsActive=!0,this.commsTimer=t.duration,this.audio?.sfx(`comms`)}}}setWarning(e){e!==this.warnText&&(this.warnText=e,this.el.warnings.textContent=e||``)}hint(e,t=6){e!==this.hintText&&(this.hintText=e,this.el[`hud-hint`].textContent=e||``,this.hintTimer=t)}bossBanner(e,t=3.4){this.el[`boss-title`].textContent=e,this.el[`boss-banner`].classList.remove(`hidden`),this.bossTimer=t}damageFlash(e=`light`){let t=this.el.vignette;t&&(t.classList.remove(`damage-light`,`damage-medium`,`damage-heavy`),t.classList.add(`hit`,`damage-${e}`),clearTimeout(this.flashT),this.flashT=setTimeout(()=>t.classList.remove(`hit`,`damage-light`,`damage-medium`,`damage-heavy`),e===`heavy`?520:320))}setDamageState(e,t=100){let n=this.el.hud;if(!n)return;n.classList.toggle(`critical`,t<30),n.classList.toggle(`damage-medium`,t<65&&t>=30),n.classList.toggle(`damage-heavy`,t<30);let r={light:`IMPATTO LIEVE · SCAFO STABILE`,medium:`IMPATTO MEDIO · VERIFICARE INTEGRITÀ`,heavy:`IMPATTO GRAVE · DANNI STRUTTURALI`};this.el[`damage-state`]&&(this.el[`damage-state`].textContent=e?r[e]:t<30?`INTEGRITÀ CRITICA`:``,this.el[`damage-state`].classList.toggle(`hidden`,!e&&t>=30))}setSensorContact(e){this.sensorContact=e;let t=this.el[`sensor-panel`];if(!t)return;if(!e||!e.identified){t.classList.add(`hidden`);return}t.classList.remove(`hidden`);let n=e.phase===`pursuit`?`INSEGUIMENTO`:e.phase===`evade`?`FUGA`:`OSSERVAZIONE`;this.el[`sensor-text`].textContent=`DRONE · ${(e.distance/100).toFixed(1)} KM`,this.el[`sensor-phase`].textContent=n,t.classList.toggle(`danger`,e.phase===`pursuit`)}setAnomaly(e,t=!1){let n=this.el[`anomaly-panel`];if(!n)return;let r=e>.02;n.classList.toggle(`hidden`,!r),r&&(n.classList.toggle(`stabilized`,t),this.el[`anomaly-bar`].style.width=`${Math.round(e*100)}%`,this.el[`anomaly-val`].textContent=`${Math.round(e*100)}%`,this.el[`anomaly-state`].textContent=t?`STABILIZZATORE ATTIVO`:`CAMPO INSTABILE · Q PER STABILIZZARE`)}setTutorialAction(e,t){this.tutorialKey=e&&e.length?e[0]:null;let n=this.el[`tutorial-guide`],r=this.el[`tutorial-key`],i=this.el[`tutorial-text`],a=this.el[`tutorial-keys`];n?.classList.toggle(`hidden`,!t),r&&(r.classList.toggle(`hidden`,!t),r.textContent=e&&e.length?Yl(e[0]):`—`),i&&(i.textContent=t||``),a&&(a.classList.toggle(`hidden`,!t),a.querySelectorAll(`kbd`).forEach(n=>{n.classList.toggle(`lit`,!!t&&(e||[]).includes(n.dataset.tutCode))}))}setBoostVisual(e){this.el.vignette?.classList.toggle(`boost`,!!e)}setTargetScreen(e,t,n,r,i){let a=this.el.reticle;a&&(e?(a.classList.remove(`hidden`),a.classList.toggle(`nuke`,!!i),a.style.left=`${t}px`,a.style.top=`${n}px`,this.el[`reticle-label`].textContent=r):a.classList.add(`hidden`))}setScan(e,t=0,n=null,r=null,i=null){let a=this.el[`scan-prompt`];if(a){if(a.classList.toggle(`hidden`,!e),e){let e=this.el[`scan-hint`];e&&(e.innerHTML=n||`RALLENTA E TIENI PREMUTO <em>E</em> · ${Math.round(t*100)}%`),this.el[`scan-title`]&&(this.el[`scan-title`].textContent=r||`OGGETTO SCIENTIFICO`),this.el[`scan-phase`]&&(this.el[`scan-phase`].textContent=i||``),this.el[`scan-pct`]&&(this.el[`scan-pct`].textContent=`${Math.round(t*100)}%`);let o=a.querySelector(`.scan-ring`);o&&(o.style.borderColor=t>0?`rgba(85,230,165,${.4+t*.6})`:``),this.el[`scan-fill`]&&(this.el[`scan-fill`].style.width=`${Math.round(t*100)}%`)}this.scanVisible=e}}updateScanAnalysis(e){let t=this.el[`scan-analysis`];if(!t)return;let n=e.scanReport,r=e.scanTarget,i=!!r&&!r.scanned&&e.scanPrompt!==!1,a=!!n||i&&(e.ship.scanning||e.scanProgress>.005);if(t.classList.toggle(`hidden`,!a),!a){this._scanAnalysisSig=null;return}let o=n?n.title:e.scanTitle,s=n?n.kind:e.scanKind||`ANALISI SCIENTIFICA`,c=n?n.findings:e.scanParts.slice(0,e.scanRevealed),l=n?n.meaning:``,u=n?100:Math.round(e.scanProgress*100),d=`${o}|${s}|${c.length}|${+!!n}|${+!!l}`;if(d!==this._scanAnalysisSig){this._scanAnalysisSig=d,this.el[`sa-kind`].textContent=s,this.el[`sa-title`].textContent=o||`CORPO SCIENTIFICO`;let e=this.el[`sa-findings`];e.innerHTML=``,c.forEach((t,n)=>{let r=document.createElement(`li`);r.textContent=t,r.style.animationDelay=`${n*.05}s`,e.appendChild(r)});let t=this.el[`sa-meaning`];t.textContent=l||``,t.classList.toggle(`hidden`,!l)}let f=!!(e.ship.orbiting&&e.ship.approachTarget?.scanned);this.el[`sa-pct`].textContent=`${u}%`,this.el[`sa-state`].textContent=n?f?`ANALISI COMPLETA · ORBITA MANTENUTA`:`ANALISI COMPLETA · R PER ORBITARE`:e.ship.scanning?`RAGGIO VERDE ATTIVO · RESTA IN ORBITA`:e.ship.orbiting?`ORBITA STABILE · TIENI PREMUTO E`:`AVVICINATI E TIENI PREMUTO E`,t.classList.toggle(`report`,!!n)}update(e,t){let n=this.el,r=t.ship,i=t.state;this.lastSession=t,this.updateComms(e),this.hintTimer>0&&(this.hintTimer-=e,this.hintTimer<=0&&(this.el[`hud-hint`].textContent=``,this.hintText=null)),this.bossTimer>0&&(this.bossTimer-=e,this.bossTimer<=0&&this.el[`boss-banner`].classList.add(`hidden`)),n[`hud-zone`].textContent=t.zone.name,n[`hud-objective`].textContent=t.objective;let a=Math.round(t.missionProgress*100);a!==this.cache.mp&&(n[`hud-progress-fill`].style.width=`${a}%`,n[`hud-progress-pct`].textContent=`${a}%`,this.cache.mp=a),n[`hud-cp-next`].textContent=t.nextCheckpointName;let o=Math.max(0,(t.zone.length-r.distance)/100);n[`hud-cp-dist`].textContent=`${o.toFixed(1)} KM`;let s=Math.max(0,Math.round(r.shield/r.shieldMax*100)),c=Math.max(0,Math.round(r.hull)),l=Math.min(100,Math.round(r.energy/i.energyMax()*100));n[`bar-shield`].style.width=`${s}%`,n[`bar-hull`].style.width=`${c}%`,n[`bar-energy`].style.width=`${l}%`,n[`bar-boost`].style.width=`${Math.max(0,r.boostCharge)}%`,(n[`bar-shield`]?.parentElement)?.classList.toggle(`offline`,r.energyLocked);let u=r.energyLocked?`OFF`:s;this.cache.shield!==u&&(n[`val-shield`].textContent=u,this.cache.shield=u),this.cache.hull!==c&&(n[`val-hull`].textContent=c,this.cache.hull=c),this.cache.energy!==l&&(n[`val-energy`].textContent=l,this.cache.energy=l);let d=Math.max(0,r.nukes);this.cache.nukes!==d&&(n[`val-nuke`].textContent=d,this.cache.nukes=d);let f=t.repairActive?Math.round((1-t.repairTime/t.repairDuration)*100):0;this.el[`repair-panel`]&&(this.el[`repair-panel`].classList.toggle(`hidden`,!t.repairActive),t.repairActive&&(this.el[`rp-fill`]&&(this.el[`rp-fill`].style.width=`${f}%`),this.el[`rp-pct`]&&(this.el[`rp-pct`].textContent=`${f}%`),this.el[`rp-state`]&&(this.el[`rp-state`].textContent=`COMANDI BLOCCATI · NAVE VULNERABILE`))),this.el[`energy-lock`]?.classList.toggle(`hidden`,!r.energyLocked),n[`hud-speed`].textContent=r.speedDisplay,n[`throttle-fill`].style.width=`${Math.min(100,r.speed/(i.maxSpeed()*i.boostPower())*100)}%`,n[`speed-state`].textContent=r.scanning?`SCANSIONE SCIENTIFICA`:r.orbiting?`ORBITA STABILE`:t.approachActive?`AVVICINAMENTO ASSISTITO`:r.boosting?`EMERGENZA · IMPULSO`:r.mode===`repair`?`RIPARAZIONE`:r.energyLocked?`ENERGIA IN RICARICA`:r.mode===`maneuver`?`MANOVRA`:r.mode===`emergency`?`EMERGENZA`:`CROCIERA`,n[`res-crystals`].textContent=i.data.resources.crystals,n[`res-materials`].textContent=i.data.resources.materials,n[`res-data`].textContent=i.data.resources.data,n[`res-samples`].textContent=i.data.resources.samples,n[`hud-nickname`].textContent=i.nickname;let p=t.weapons.lockTarget;if(p){let e=p.mesh.position.clone().project(t.engine.camera),n=e.z<1&&Math.abs(e.x)<1.15&&Math.abs(e.y)<1.15,r=window.innerWidth,i=window.innerHeight,a=(e.x*.5+.5)*r,o=(-e.y*.5+.5)*i,s=p.type===`drone`?`UNITÀ OSTILE`:p.type===`bolide`?`BOLIDE · SCHIVA`:p.big?`ASTEROIDE MAGGIORE`:`BERSAGLIO`;this.setTargetScreen(n,a,o,s,p.big)}else this.setTargetScreen(!1);this.updateScanAnalysis(t),t.scanTarget&&!t.scanTarget.scanned&&t.scanPrompt!==!1?this.setScan(!0,t.scanProgress,t.scanHint,t.scanTitle,t.scanPhase):this.setScan(!1);let m=t.targetInfo?.();m?(this.el[`target-panel`]?.classList.remove(`hidden`),this.el[`target-panel`]?.classList.add(`locked`),this.el[`tp-kind`]&&(this.el[`tp-kind`].textContent=m.kind),this.el[`tp-name`]&&(this.el[`tp-name`].textContent=m.name),this.el[`tp-dist`]&&(this.el[`tp-dist`].textContent=m.distance<1e3?`${Math.round(m.distance)} U`:`${(m.distance/100).toFixed(1)} KM`),this.el[`tp-hint`]&&(this.el[`tp-hint`].textContent=m.action)):this.el[`target-panel`]?.classList.add(`hidden`);let h=t.hazards.drone?.alive?t.hazards.droneContact:null;this.setDamageState(r.hitFlash>0?r.lastImpact?.tier:null,c),this.setSensorContact(h),this.setAnomaly(t.hazards.anomalyIntensity||0,r.stabilizing),this.drawRadar(t,e);let g=null;t.hazards.warning?g=t.hazards.warning.text:t.hazards.salvageHud?g=`RECUPERO: ${Math.ceil(t.hazards.salvageHud.time)}s`:t.hazards.inAnomaly?g=r.stabilizing?`STABILIZZATORE ATTIVO · ENERGIA IN CALO`:`CAMPO GRAVITAZIONALE INSTABILE · Q PER STABILIZZARE`:h?.identified&&h.phase===`pursuit`&&h.distance<160?g=`DRONE IN INSEGUIMENTO · MANOVRA EVASIVA`:t.bolideNear?g=`BOLIDE · ${Math.round(t.bolideNear.mesh.position.distanceTo(r.pos))} U · TRAIETTORIA INSTABILE`:r.hull<30&&r.alive?g=`INTEGRITÀ STRUTTURALE CRITICA`:t.stormActive&&(g=`TEMPESTA DI DETRITI`),this.setWarning(g),this.setBoostVisual(r.boosting),this.cockpit&&this.updateCockpit({zone:t.zone.name,speed:r.speedDisplay,target:p?p.type===`drone`?`OSTILE`:p.big?`GRANDE`:`ROCCIA`:`—`,shield:s,hull:c,energy:l,alert:t.nearestDistance<55})}drawRadar(e,t){let n=this.radarCtx;if(!n)return;this.radarAngle+=t*1.3,n.clearRect(0,0,180,180),n.save(),n.beginPath(),n.arc(90,90,82,0,Math.PI*2),n.clip(),n.fillStyle=`rgba(4, 16, 28, 0.55)`,n.fillRect(0,0,180,180),n.strokeStyle=`rgba(95, 231, 255, 0.14)`,n.lineWidth=1;for(let e=1;e<=3;e+=1)n.beginPath(),n.arc(90,90,82/3*e,0,Math.PI*2),n.stroke();n.beginPath(),n.moveTo(8,90),n.lineTo(172,90),n.moveTo(90,8),n.lineTo(90,172),n.stroke();let r=e.hazards.anomalyIntensity||0;if(r>.03){n.save(),n.globalAlpha=.25+r*.4,n.strokeStyle=`rgba(178,124,255,0.7)`;for(let e=0;e<7;e+=1){let e=Math.random()*Math.PI*2,t=82*(.15+Math.random()*.7);n.beginPath(),n.arc(90+Math.cos(e)*t,90+Math.sin(e)*t,2+Math.random()*10,0,Math.PI*2),n.stroke()}n.restore()}let i=n.createConicGradient?n.createConicGradient(this.radarAngle,90,90):null;i&&(i.addColorStop(0,`rgba(95,231,255,0.22)`),i.addColorStop(.12,`rgba(95,231,255,0)`),n.fillStyle=i,n.beginPath(),n.arc(90,90,82,0,Math.PI*2),n.fill());let a=e.state.radarRange(),o=82/a,s=e.ship,c=(e,t,r,i,a)=>{let c=90+(e-s.pos.x)*o,l=90+(t-s.pos.z)*o,u=Math.hypot(c-90,l-90);if(u>82){if(!a)return;c=90+(c-90)/u*82,l=90+(l-90)/u*82}n.fillStyle=r,n.beginPath(),n.arc(c,l,i,0,Math.PI*2),n.fill()};e.hazards.anomalies.forEach(e=>{let t=90+(e.pos.x-s.pos.x)*o,r=90+(e.pos.z-s.pos.z)*o;n.strokeStyle=`rgba(178,124,255,0.65)`,n.lineWidth=1,n.beginPath(),n.arc(t,r,Math.max(5,e.radius*o),0,Math.PI*2),n.stroke()});let l=e.selectedTarget;e.world.obstacles.forEach(t=>{if(t.alive&&(t.type!==`drone`||t===e.hazards.drone)&&!(t.mesh.position.distanceTo(s.pos)>a&&l!==t)){if(t.type===`drone`)c(t.mesh.position.x,t.mesh.position.z,`#ff4d5e`,4,!0);else if(t.type===`bolide`){c(t.mesh.position.x,t.mesh.position.z,`#ff8a3c`,3.4,!0);let e=90+(t.mesh.position.x-s.pos.x)*o,r=90+(t.mesh.position.z-s.pos.z)*o;n.strokeStyle=`rgba(255,110,50,0.8)`,n.lineWidth=1.4,n.beginPath(),n.moveTo(e,r),n.lineTo(e-t.vel.x*o*.4,r-t.vel.z*o*.4),n.stroke()}else t.sci&&!t.scanned?c(t.mesh.position.x,t.mesh.position.z,`#55e6a5`,3.2,!0):t.big?c(t.mesh.position.x,t.mesh.position.z,`#ff9a3c`,2.6,!0):c(t.mesh.position.x,t.mesh.position.z,`rgba(215,236,255,0.7)`,1.4,!0);if(l===t){let e=90+(t.mesh.position.x-s.pos.x)*o,r=90+(t.mesh.position.z-s.pos.z)*o,i=Math.hypot(e-90,r-90);i>82&&(e=90+(e-90)/i*82,r=90+(r-90)/i*82),n.strokeStyle=t.type===`drone`?`#ff4d5e`:`#5fe7ff`,n.lineWidth=1.4,n.beginPath(),n.arc(e,r,7+Math.sin(this.radarAngle*3)*1.5,0,Math.PI*2),n.stroke()}}});let u=e.hazards.drone;if(u&&u.alive&&e.hazards.droneContact?.identified){let t=90+(u.mesh.position.x-s.pos.x)*o,r=90+(u.mesh.position.z-s.pos.z)*o,i=e.hazards.droneContact.escape;n.strokeStyle=`rgba(255,77,94,0.8)`,n.lineWidth=1,n.beginPath(),n.moveTo(t,r),n.lineTo(t+i.x*18,r+i.y*18),n.stroke()}if(e.world.collectibles.forEach(e=>{e.mesh.position.distanceTo(s.pos)>a||(n.fillStyle=`rgba(95,231,255,0.9)`,n.fillRect(90+(e.mesh.position.x-s.pos.x)*o-1,90+(e.mesh.position.z-s.pos.z)*o-1,2,2))}),e.world.station){let t=e.world.station.position;if(t.distanceTo(s.pos)<a*1.8){let e=90+(t.x-s.pos.x)*o,r=90+(t.z-s.pos.z)*o;n.strokeStyle=`#5fe7ff`,n.lineWidth=1.4,n.beginPath(),n.arc(e,r,5,0,Math.PI*2),n.stroke(),l?.isStation&&(n.strokeStyle=`#55e6a5`,n.lineWidth=1.6,n.beginPath(),n.arc(e,r,9,0,Math.PI*2),n.stroke())}}n.fillStyle=`#5fe7ff`,n.beginPath(),n.moveTo(90,84),n.lineTo(85,95),n.lineTo(95,95),n.closePath(),n.fill(),n.restore(),n.strokeStyle=`rgba(95, 231, 255, 0.4)`,n.lineWidth=1,n.beginPath(),n.arc(90,90,82,0,Math.PI*2),n.stroke();let d=this.el[`hud-radar-range`],f=`${(a/100).toFixed(1)} KM`;this.cache.radar!==f&&(d.textContent=f,this.cache.radar=f)}},Mu=720,Nu=class{constructor(e){this.scene=e,this.cursor=0,this.positions=new Float32Array(Mu*3),this.colors=new Float32Array(Mu*3),this.sizes=new Float32Array(Mu),this.vel=Array.from({length:Mu},()=>new H),this.life=new Float32Array(Mu),this.maxLife=new Float32Array(Mu),this.baseColor=Array.from({length:Mu},()=>new W);for(let e=0;e<Mu;e+=1)this.positions[e*3+1]=-99999,this.sizes[e]=0;let t=new Sr;t.setAttribute(`position`,new sr(this.positions,3)),t.setAttribute(`aColor`,new sr(this.colors,3)),t.setAttribute(`aSize`,new sr(this.sizes,1));let n=new ua({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        attribute vec3 aColor;
        attribute float aSize;
        varying vec3 vColor;
        void main() {
          vColor = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (260.0 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        void main() {
          vec2 p = gl_PointCoord - vec2(0.5);
          float d = length(p);
          if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4(vColor, a);
        }
      `});this.points=new Ii(t,n),this.points.frustumCulled=!1,e.add(this.points),this.rings=[];let r=new $i(1,18,12);for(let t=0;t<10;t+=1){let t=new G(r,new ei({color:0xffaa66,transparent:!0,opacity:0,wireframe:!0,depthWrite:!1,blending:2}));t.visible=!1,e.add(t),this.rings.push({mesh:t,life:0,max:1,scale:1})}this.scanBeam=new G(new Ki(.7,1.7,1,10,1,!0),new ei({color:5629605,transparent:!0,opacity:0,depthWrite:!1,blending:2,side:2})),this.scanBeamCore=new G(new Ki(.16,.42,1,8,1,!0),new ei({color:0xd8ffe9,transparent:!0,opacity:0,depthWrite:!1,blending:2,side:2})),this.scanBeam.visible=!1,this.scanBeamCore.visible=!1,this.scanBeam.frustumCulled=!1,this.scanBeamCore.frustumCulled=!1,e.add(this.scanBeam,this.scanBeamCore),this._beamMid=new H,this._beamDir=new H,this._beamUp=new H(0,1,0),this._beamQuat=new xt}setScanBeam(e,t,n=0){let r=e&&t&&n>.01;if(this.scanBeam.visible=!!r,this.scanBeamCore.visible=!!r,!r)return;this._beamDir.copy(t).sub(e);let i=this._beamDir.length();if(i<.5){this.scanBeam.visible=!1,this.scanBeamCore.visible=!1;return}this._beamDir.normalize(),this._beamMid.copy(e).add(t).multiplyScalar(.5),this._beamQuat.setFromUnitVectors(this._beamUp,this._beamDir);let a=.9+Math.sin(performance.now()*.02)*.1;for(let e of[this.scanBeam,this.scanBeamCore])e.position.copy(this._beamMid),e.quaternion.copy(this._beamQuat),e.scale.set(a,i,a);this.scanBeam.material.opacity=.16+n*.24,this.scanBeamCore.material.opacity=.3+n*.4}spawn(e,t,n,r,i){let a=this.cursor;this.cursor=(this.cursor+1)%Mu,this.positions[a*3]=e.x,this.positions[a*3+1]=e.y,this.positions[a*3+2]=e.z,this.vel[a].copy(t),this.baseColor[a].set(n),this.colors[a*3]=this.baseColor[a].r,this.colors[a*3+1]=this.baseColor[a].g,this.colors[a*3+2]=this.baseColor[a].b,this.sizes[a]=r,this.life[a]=i,this.maxLife[a]=i}explosion(e,t=1,n=0xffb066){let r=Math.min(46,Math.round(20+t*16));for(let i=0;i<r;i+=1){let r=new H(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),i=(12+Math.random()*42)*t;this.spawn(e,r.multiplyScalar(i),Math.random()>.35?n:0xffffff,(4+Math.random()*9)*t,.5+Math.random()*1.1)}for(let n=0;n<8;n+=1){let n=new H(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(8*t);this.spawn(e,n,0xfff4d8,(16+Math.random()*12)*t,.25+Math.random()*.3)}this.shockwave(e,t,n)}impact(e,t=9430783){for(let n=0;n<12;n+=1){let n=new H(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);this.spawn(e,n.multiplyScalar(14+Math.random()*18),t,2.5+Math.random()*4,.25+Math.random()*.3)}}sparks(e,t=0xffcc88,n=10,r=20){for(let i=0;i<n;i+=1){let n=new H(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);this.spawn(e,n.multiplyScalar(r*(.4+Math.random())),t,2+Math.random()*3,.3+Math.random()*.5)}}shockwave(e,t=1,n=0x9fe9ff){let r=this.rings.find(e=>e.life<=0)||this.rings[0];r.life=.9,r.max=.9,r.scale=6*t,r.mesh.position.copy(e),r.mesh.material.color.set(n),r.mesh.visible=!0,r.mesh.scale.setScalar(1),r.mesh.material.opacity=.75}clear(){for(let e=0;e<Mu;e+=1)this.life[e]=0,this.sizes[e]=0,this.positions[e*3+1]=-99999;this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aSize.needsUpdate=!0,this.rings.forEach(e=>{e.life=0,e.mesh.visible=!1}),this.setScanBeam(null,null,0)}update(e){for(let t=0;t<Mu;t+=1){if(this.life[t]<=0)continue;if(this.life[t]-=e,this.life[t]<=0){this.sizes[t]=0,this.positions[t*3+1]=-99999;continue}let n=t*3;this.positions[n]+=this.vel[t].x*e,this.positions[n+1]+=this.vel[t].y*e,this.positions[n+2]+=this.vel[t].z*e,this.vel[t].multiplyScalar(1-Math.min(.95,e*1.6));let r=this.life[t]/this.maxLife[t];this.colors[n]=this.baseColor[t].r*r,this.colors[n+1]=this.baseColor[t].g*r,this.colors[n+2]=this.baseColor[t].b*r}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aColor.needsUpdate=!0,this.points.geometry.attributes.aSize.needsUpdate=!0,this.rings.forEach(t=>{if(t.life<=0)return;t.life-=e;let n=1-Math.max(0,t.life)/t.max;t.mesh.scale.setScalar(1+n*t.scale),t.mesh.material.opacity=(1-n)*.6,t.life<=0&&(t.mesh.visible=!1)})}},Pu=[[`olivine`,`ice`,`magnetite`,`silicate`,`amino`],[`metallic`,`lyra`,`magnetite`,`amino`,`silicate`],[`helios`,`gravity`,`plasma`,`amino`,`ringdust`],[`prime`,`gravity`,`plasma`,`microfossil`,`silicate`],[`prime`,`second`,`ringdust`,`microfossil`,`magnetite`],[`beacon`,`prime`,`plasma`,`microfossil`,`second`]],Fu=[[{log:`log_ares`,frac:.52,side:1}],[{log:`log_lyra`,frac:.48,side:-1}],[{log:`log_helios1`,frac:.3,side:1},{log:`log_helios2`,frac:.74,side:-1}],[{log:`log_alpha`,frac:.44,side:1}],[{log:`log_orion`,frac:.58,side:-1}],[{log:`log_beacon`,frac:.46,side:1}]],Iu={crystals:{color:6285311,emissive:1736086,geometry:`octa`},materials:{color:0xff9a3c,emissive:9060880,geometry:`tetra`},data:{color:0xb27cff,emissive:4858752,geometry:`box`},samples:{color:5629605,emissive:1600326,geometry:`dodeca`}};function Lu(e){let t=e;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ru(e,t){let n=new Xi(1,t),r=n.attributes.position,i=new H,a=[];for(let t=0;t<r.count;t+=1){i.fromBufferAttribute(r,t);let n=i.x,o=i.y,s=i.z,c=Math.sin(n*2.7+e*1.7)*Math.cos(o*3.1+e*2.3)*Math.sin(s*2.3+e*3.1),l=Math.sin(n*7.1+e)*.5+Math.cos(o*5.3+e*2)*.5,u=1+c*.27+l*.08;i.multiplyScalar(u),r.setXYZ(t,i.x,i.y,i.z);let d=.5+(o*.5+.5)*.34+c*.1;a.push(+d,d*.94,d*.86)}return n.setAttribute(`color`,new ur(a,3)),n.computeVertexNormals(),n}function zu(e){let t=new yn,n=new fa({color:9082790,metalness:.75,roughness:.42}),r=new fa({color:3752783,metalness:.8,roughness:.5}),i=new fa({color:0xffb066,emissive:0xff7a2a,emissiveIntensity:2.2}),a=new G(new ta(26,2.6,12,40),n);t.add(a);let o=new G(new ta(18,.8,8,32),r);t.add(o);let s=new G(new Ki(4.2,5.4,30,12),n);t.add(s);let c=new G(new qi(4.4,6,12),r);c.position.y=17,t.add(c);for(let e=0;e<4;e+=1){let n=e/4*Math.PI*2,a=new G(new Ui(1.2,1.2,22),r);a.position.set(Math.cos(n)*11,Math.sin(n)*11,0),a.rotation.z=n,t.add(a);let o=new G(new $i(.85,8,8),i);o.position.set(Math.cos(n)*25,Math.sin(n)*25,0),t.add(o)}for(let e=0;e<6;e+=1){let n=new G(new Ui(9,.25,4.2),new fa({color:1783378,metalness:.6,roughness:.35,emissive:860472,emissiveIntensity:.8})),r=e/6*Math.PI*2;n.position.set(Math.cos(r)*34,Math.sin(r)*5,Math.sin(r)*12),n.rotation.y=r,t.add(n)}let l=new qr(new Nr({map:e,color:0xffb066,transparent:!0,opacity:.85,depthWrite:!1,blending:2}));return l.scale.set(90,90,1),t.add(l),t.userData.ring=a,t.userData.beacon=l,t}function Bu(e,t){let n=new yn,r=new fa({color:5792368,metalness:.8,roughness:.62}),i=new fa({color:2501941,metalness:.6,roughness:.9}),a=new fa({color:4015699,metalness:.75,roughness:.7,side:2}),o=new G(new Ki(5.5,7,24,10,1,!0),r);o.rotation.x=Math.PI/2,n.add(o);let s=new G(new Ki(6.6,8,6,10,1,!0),a);s.rotation.x=Math.PI/2,s.rotation.z=.4,s.position.set(3,1,12),n.add(s);for(let t=0;t<7;t+=1){let t=new G(new Ui(2+e()*5,.3,3+e()*5),e()>.5?r:i);t.position.set((e()-.5)*16,(e()-.5)*10,(e()-.5)*22),t.rotation.set(e()*2,e()*2,e()*2),n.add(t)}let c=new G(new Ui(16,.4,4.5),i);c.position.set(9,-1,-2),c.rotation.z=.32,n.add(c);let l=c.clone();l.position.x=-8,l.rotation.z=-.5,l.rotation.y=.5,n.add(l);let u=new qr(new Nr({map:t,color:0xff5a4a,transparent:!0,opacity:.6,depthWrite:!1,blending:2}));return u.scale.set(24,24,1),n.add(u),n.userData.core=u,n}var Vu=class{constructor(e,t,n){this.engine=e,this.scene=e.scene,this.state=t,this.effects=n,this.onEvent=()=>{},this.quality=`high`,this.asteroidGroup=new yn,this.pickupGroup=new yn,this.poiGroup=new yn,this.scene.add(this.asteroidGroup,this.pickupGroup,this.poiGroup),this.obstacles=[],this.collectibles=[],this.wrecks=[],this.sciTargets=[],this.pois=[],this.avoided=0,this.scanTarget=null,this.setQuality(`high`),this.buildPools()}setQuality(e){this.quality=e,this.viewDistance=e===`low`?560:e===`medium`?720:900,this.maxActive=e===`low`?95:e===`medium`?140:195,this.densityFactor=e===`low`?.62:e===`medium`?.82:1}buildPools(){let e=this.engine.glowTex;this.smallGeos=[],this.bigGeos=[];for(let e=0;e<8;e+=1)this.smallGeos.push(Ru(e+1,1));for(let e=0;e<5;e+=1)this.bigGeos.push(Ru(e+40,2));this.rockMat=new fa({vertexColors:!0,flatShading:!0,roughness:.96,metalness:.05,color:0xffffff}),this.carbonMat=new fa({vertexColors:!0,flatShading:!0,roughness:1,metalness:.02,color:11972e3}),this.sciMat=new fa({vertexColors:!0,flatShading:!0,roughness:.7,metalness:.25,emissive:1727088,emissiveIntensity:.65,color:0xffffff}),this.bolideMat=new fa({vertexColors:!0,flatShading:!0,roughness:.5,metalness:.35,emissive:0xff4a12,emissiveIntensity:1.5,color:0xffb48a}),this.asteroidPool=[];for(let t=0;t<215;t+=1){let n=new G(this.smallGeos[t%this.smallGeos.length],this.rockMat);n.visible=!1,this.asteroidGroup.add(n);let r=new qr(new Nr({map:e,color:8843007,transparent:!0,opacity:.55,depthWrite:!1,blending:2}));r.scale.set(2.6,2.6,1),r.visible=!1,n.add(r);let i=new qr(new Nr({map:e,color:0xff7a3c,transparent:!0,opacity:0,depthWrite:!1,blending:2}));i.scale.set(3.2,1.8,1),i.position.z=3.4,i.visible=!1,n.add(i),this.asteroidPool.push({mesh:n,halo:r,trail:i,active:!1})}this.pickupGeos={octa:new Zi(1.1,0),tetra:new ea(1.15,0),box:new Ui(1.1,1.1,1.1),dodeca:new Yi(1,0)},this.pickupMats={};for(let[e,t]of Object.entries(Iu))this.pickupMats[e]=new fa({color:t.color,emissive:t.emissive,emissiveIntensity:1.1,metalness:.5,roughness:.25});this.pickupPool=[];for(let t=0;t<90;t+=1){let t=new G(this.pickupGeos.octa,this.pickupMats.crystals);t.visible=!1,this.pickupGroup.add(t);let n=new qr(new Nr({map:e,color:0x9fefff,transparent:!0,opacity:.6,depthWrite:!1,blending:2}));n.scale.set(4,4,1),t.add(n),this.pickupPool.push({mesh:t,halo:n,active:!1})}this.stationMat=new fa({color:9082790,metalness:.75,roughness:.42}),this.wreckMats=[]}centerX(e){return Math.sin(e*.0011)*34+Math.sin(e*37e-5)*18}reset(e,t=0){for(this.zoneIdx=e,this.zone=J[e],this.length=this.zone.length,this.startDistance=Math.max(0,Math.min(this.length-100,t)),this.obstacles.forEach(e=>this.recycleAsteroid(e)),this.obstacles.length=0,this.collectibles.forEach(e=>this.recyclePickup(e)),this.collectibles.length=0,this.asteroidPool.forEach(e=>{e.active=!1,e.mesh.visible=!1,e.halo.visible=!1}),this.pickupPool.forEach(e=>{e.active=!1,e.mesh.visible=!1});this.poiGroup.children.length;)this.poiGroup.children.pop().traverse?.(e=>{e.geometry&&e.geometry.dispose?.(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose?.()):e.material.dispose?.())});this.wrecks=[],this.sciTargets=[],this.pois=[],this.avoided=0,this.scanTarget=null,this.scanProgress=0,this.checkpointFired=!1,this.emitAccum=0,this.bolideTimer=18+Math.random()*14,this.spawnCursor=-this.startDistance-320,this.destroyedCount=0,this.station=zu(this.engine.glowTex),this.station.position.set(this.centerX(-this.length),0,-this.length+55),this.poiGroup.add(this.station),this.pois.push({type:`checkpoint`,name:J[e].checkpoint.name,z:-this.length,discovered:!0});let n=Pu[e]||Pu[0],r=Math.max(0,Math.min(.9,this.startDistance/this.length)),i=Math.min(.91,Math.max(.14,r+.06));Array.from({length:5},(e,t)=>i+(.95-i)*t/4).forEach((e,t)=>{let r=n[t%n.length],i=-this.length*e,a=this.centerX(i)+(t%2==0?-1:1)*(46+t%3*7),o=(t%2==0?16:-18)+(t>=3?4:0),s=this.spawnAsteroid({x:a,y:o,z:i,radius:16+t%2*2.5,sci:!0,scanId:r});if(s){s.health=240,s.maxHealth=240,s.scanReward=!0,s.vel.set(0,0,0),this.sciTargets.push(s);let e=jl.find(e=>e.id===r);this.pois.push({type:`science`,name:e?.title||`Corpo scientifico`,z:i,discovered:!1,ast:s})}}),(Fu[e]||[]).forEach(t=>{let n=-this.length*t.frac,r=this.centerX(n)+t.side*105,i=t.side*26,a=Lu(e*77+t.frac*1e3),o=Bu(a,this.engine.glowTex);o.position.set(r,i,n),o.rotation.y=a()*2,o.rotation.z=(a()-.5)*.5,this.poiGroup.add(o);let s=new qr(new Nr({map:this.engine.glowTex,color:6285311,transparent:!0,opacity:.5,depthWrite:!1,blending:2}));s.scale.set(40,40,1),o.add(s);let c={mesh:o,logId:t.log,triggered:!1,position:o.position.clone(),beacon:s,spin:.02+a()*.03};this.wrecks.push(c),this.pois.push({type:`wreck`,name:`Relitto spaziale`,z:n,discovered:!1,wreck:c})}),this.spawnCursor>-300&&(this.spawnCursor=-300)}freeAsteroid(){return this.asteroidPool.find(e=>!e.active)||null}spawnAsteroid(e){if(this.obstacles.length>=this.maxActive)return null;let t=this.freeAsteroid();if(!t)return null;let{x:n=0,y:r=0,z:i=0,radius:a=10,big:o=!1,sci:s=!1,bolide:c=!1,vel:l=null,damage:u=null,spin:d=null,health:f=null}=e,p=Lu(Math.round((i+4e3)*13+(n+200)*7+(r+200)*3)),m=t.mesh;m.geometry=o?this.bigGeos[Math.floor(p()*this.bigGeos.length)]:this.smallGeos[Math.floor(p()*this.smallGeos.length)],m.material=s?this.sciMat:c?this.bolideMat:p()>.62?this.carbonMat:this.rockMat,m.scale.setScalar(a),m.position.set(n,r,i),m.rotation.set(p()*6.28,p()*6.28,p()*6.28),m.visible=!0,t.active=!0,t.halo.visible=s,t.halo.material.color.setHex(s?8382975:0xffffff),t.halo.material.opacity=.55,t.halo.scale.set(2.4,2.4,1),t.trail&&(t.trail.visible=c,t.trail.material.opacity=c?.55:0);let h={mesh:m,radius:a,big:o,sci:s,scanId:e.scanId||null,health:f??(o?a*4.5:a*3.6),maxHealth:f??(o?a*4.5:a*3.6),damage:u??Math.round(8+a*.55),spin:d||new H((p()-.5)*.35,(p()-.5)*.35,(p()-.5)*.35),vel:l||new H((p()-.5)*8,(p()-.5)*6,(p()-.5)*14),passed:!1,minDist:1/0,alive:!0,type:c?`bolide`:`asteroid`,scanned:!1,trail:t.trail||null,age:0};return h.basePos=new H(n,r,i),this.obstacles.push(h),h}spawnBolide(e,t=1){let n=Math.max(1,Math.min(4,Math.round(t))),r=0;for(let t=0;t<n;t+=1){let i=e.pos.z-1200-Math.random()*260-t*55,a=n>1?46:0,o=this.centerX(i)+(n>1?(t-(n-1)/2)*a:(Math.random()-.5)*80),s=(Math.random()-.5)*64+(n>1?t%2?22:-22:0),c=4+Math.random()*5.5,l=this.spawnAsteroid({x:o,y:s,z:i,radius:c,bolide:!0,damage:9,health:60,spin:new H(Math.random()*2,Math.random()*2,Math.random()*2)});l&&(l.vel.set((Math.random()-.5)*30,(Math.random()-.5)*20,155+Math.random()*95),l.wobble=Math.random()*Math.PI*2,l.wobbleFreq=1.3+Math.random()*.9,l.wobbleAmp=26+Math.random()*22,r+=1)}return r}spawnSlice(e){let t=this.zone,n=.55+1.75*(.5+.5*Math.sin(e*.0036+(this.zoneIdx||0)*2.1)),r=Math.random()<.09?1.9:1,i=Math.max(1,Math.round(t.density*.95*this.densityFactor*n*r*(.78+Math.random()*.5)));for(let n=0;n<i;n+=1){if(this.obstacles.length>=this.maxActive)return;let n=this.centerX(e)+(Math.random()*2-1)*168,r=(Math.random()*2-1)*94,i=Math.random()<t.bigChance,a=i?23+Math.random()*21:t.minR+Math.random()**1.7*(t.maxR-t.minR),o=this.spawnAsteroid({x:n,y:r,z:e,radius:a,big:i});o&&(o.vel.z=-(Math.random()*12))}if(Math.random()<.12+(n>1.5?.16:0)){let t=this.centerX(e)+(Math.random()-.5)*120,n=(Math.random()-.5)*60;for(let r=0;r<5;r+=1)this.spawnAsteroid({x:t+(Math.random()-.5)*55,y:n+(Math.random()-.5)*40,z:e+(Math.random()-.5)*45,radius:5+Math.random()*7})}Math.random()<.19&&this.spawnPickupCluster(e-25)}spawnPickupCluster(e){let t=[`crystals`,`crystals`,`materials`,`data`,`samples`],n=3+Math.floor(Math.random()*4),r=this.centerX(e)+(Math.random()-.5)*150,i=(Math.random()-.5)*80;for(let a=0;a<n;a+=1){let n=this.pickupPool.find(e=>!e.active);if(!n)return;let o=t[Math.floor(Math.random()*t.length)],s=Iu[o],c=n.mesh;c.geometry=this.pickupGeos[s.geometry],c.material=this.pickupMats[o],c.scale.setScalar(1.1+Math.random()*.5),c.position.set(r+Math.sin(a*1.2)*13,i+Math.cos(a*1.4)*9,e-a*9),c.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),c.visible=!0,n.active=!0,n.halo.material.color.setHex(s.color),n.halo.material.opacity=.65;let l={mesh:c,type:o,active:!0,spin:.6+Math.random()};this.collectibles.push(l)}}recycleAsteroid(e){e.alive=!1;let t=this.asteroidPool.find(t=>t.mesh===e.mesh);t&&(t.active=!1,t.mesh.visible=!1,t.halo.visible=!1,t.trail&&(t.trail.visible=!1,t.trail.material.opacity=0))}recyclePickup(e){e.active=!1,e.mesh.visible=!1;let t=this.pickupPool.find(t=>t.mesh===e.mesh);t&&(t.active=!1)}update(e,t,n={}){let r=this.viewDistance;if(t.distance>850&&(this.bolideTimer=Math.max(0,this.bolideTimer-e),this.bolideTimer<=0&&this.obstacles.length<this.maxActive-12)){this.bolideTimer=34+Math.random()*30;let e=Math.random()<.34?2+Math.floor(Math.random()*2):1,r=this.spawnBolide(t,e);r&&n.onBolideSpawn?.(r)}let i=0;for(;this.spawnCursor>t.pos.z-r&&i<60;)this.spawnSlice(this.spawnCursor),this.spawnCursor-=70,i+=1;for(let r=this.obstacles.length-1;r>=0;--r){let i=this.obstacles[r];if(!i.alive){this.obstacles.splice(r,1);continue}if(i.type===`bolide`&&(i.age+=e,i.vel.x+=Math.sin(i.age*i.wobbleFreq+i.wobble)*i.wobbleAmp*e,i.vel.y+=Math.cos(i.age*i.wobbleFreq*.83+i.wobble*1.7)*i.wobbleAmp*.7*e,i.vel.x=Math.max(-70,Math.min(70,i.vel.x)),i.trail)){let e=i.vel.length();i.trail.material.opacity=.45+Math.random()*.3,i.trail.scale.set(2.4+e*.007,1.3+e*.004,1)}i.mesh.position.addScaledVector(i.vel,e),i.mesh.rotation.x+=i.spin.x*e,i.mesh.rotation.y+=i.spin.y*e,i.mesh.rotation.z+=i.spin.z*e;let a=i.mesh.position.distanceTo(t.pos);i.type!==`drone`&&(i.minDist=Math.min(i.minDist,a)),i.type===`bolide`&&!i.passed&&a<38&&!i.hit&&!i.whizzed&&(i.whizzed=!0,n.onBolidePass?.(i)),!i.passed&&i.mesh.position.z>t.pos.z+12&&(i.passed=!0,i.minDist<80&&!i.hit&&(this.avoided+=1,n.onAvoid?.(i)),i.sci&&!i.scanned&&n.onSciencePassed?.(i)),(i.type!==`drone`&&(!i.sci||i.scanned)&&i.mesh.position.z>t.pos.z+(i.type===`bolide`?260:140)||i.mesh.position.z<-this.length-1400)&&(this.recycleAsteroid(i),this.obstacles.splice(r,1))}for(let r=this.collectibles.length-1;r>=0;--r){let i=this.collectibles[r];if(!i.active){this.collectibles.splice(r,1);continue}i.mesh.rotation.y+=e*i.spin,i.mesh.rotation.x+=e*i.spin*.4;let a=i.mesh.position.distanceTo(t.pos);if(a<34){let n=t.pos.clone().sub(i.mesh.position).normalize();i.mesh.position.addScaledVector(n,(1-a/34)*60*e+14*e)}a<9.5&&(this.recyclePickup(i),this.collectibles.splice(r,1),n.onPickup?.(i.type,i.mesh.position.clone()))}for(let r of this.wrecks)if(r.mesh.rotation.y+=r.spin*e,r.beacon&&(r.beacon.material.opacity=.32+Math.sin(performance.now()*.004)*.2),!r.triggered){let e=r.position.distanceTo(t.pos);if(e<76)r.triggered=!0,n.onWreck?.(r);else if(e<700){let e=this.pois.find(e=>e.wreck===r);e&&(e.discovered=!0)}}if(this.station){this.station.rotation.y+=e*.04,this.station.rotation.z=Math.sin(performance.now()*4e-4)*.14;let r=this.station.userData.beacon;r&&(r.material.opacity=.55+Math.sin(performance.now()*.003)*.25),!this.checkpointFired&&t.distance>=this.length-12&&(this.checkpointFired=!0,n.onCheckpoint?.())}let a=null,o=1/0;for(let e of this.sciTargets){if(!e.alive||e.scanned)continue;let n=this.asteroidPool.find(t=>t.mesh===e.mesh)?.halo;n&&(n.material.opacity=.4+Math.sin(performance.now()*.004)*.2);let r=e.mesh.position.distanceTo(t.pos);if(r<o&&r<70&&(o=r,a=e),r<550){let t=this.pois.find(t=>t.ast===e);t&&(t.discovered=!0)}}this.scanTarget=a,this.scanDistance=o}completeScan(e){if(!e||e.scanned)return null;e.scanned=!0,e.health=1;let t=this.asteroidPool.find(t=>t.mesh===e.mesh);t&&t.halo.material.color.setHex(5629605),this.effects.impact(e.mesh.position.clone(),5629605);let n=jl.find(t=>t.id===e.scanId)||null,r=this.pois.find(t=>t.ast===e);return r&&(r.discovered=!0,r.scanned=!0),n}destroyAsteroid(e){if(!e||!e.alive)return;this.effects.explosion(e.mesh.position.clone(),Math.min(2.2,.6+e.radius/18),e.sci?8382975:0xffb066),this.recycleAsteroid(e);let t=this.obstacles.indexOf(e);if(t>=0&&this.obstacles.splice(t,1),e.sci){let t=this.sciTargets.indexOf(e);t>=0&&this.sciTargets.splice(t,1);let n=this.pois.find(t=>t.ast===e);n&&(n.destroyed=!0)}}spawnFragment(e,t,n){let r=this.spawnAsteroid({x:e.x,y:e.y,z:e.z,radius:t,big:!1,damage:Math.max(6,Math.round(t*.4)),spin:new H(Math.random()*.9,Math.random()*.9,Math.random()*.9)});return r&&r.vel.copy(n),r}spawnDebrisField(e,t=260){for(let n=0;n<5;n+=1)this.spawnAsteroid({x:this.centerX(e)+(Math.random()-.5)*t,y:(Math.random()-.5)*130,z:e+(Math.random()-.5)*120,radius:3+Math.random()*6,damage:7})}nearestInCone(e,t,n=.9){let r=null,i=1/0,a=new H(0,0,-1);for(let o of this.obstacles){if(!o.alive)continue;let s=o.mesh.position.clone().sub(e),c=s.length();if(c>t)continue;let l=s.normalize().dot(a);if(l<n)continue;let u=c*(1.2-l);u<i&&(i=u,r=o)}return r}},Hu={0:[{at:.18,type:`salvage`},{at:.44,type:`storm`,mild:!0},{at:.72,type:`anomaly`}],1:[{at:.16,type:`anomaly`},{at:.36,type:`drone`},{at:.58,type:`storm`},{at:.8,type:`salvage`}],2:[{at:.14,type:`anomaly`},{at:.32,type:`giant`},{at:.5,type:`drone`},{at:.68,type:`storm`},{at:.86,type:`salvage`}],3:[{at:.14,type:`drone`},{at:.32,type:`anomaly`},{at:.5,type:`storm`},{at:.68,type:`giant`},{at:.86,type:`salvage`}],4:[{at:.12,type:`giant`},{at:.3,type:`drone`},{at:.46,type:`anomaly`},{at:.64,type:`storm`},{at:.84,type:`salvage`}],5:[{at:.18,type:`anomaly`},{at:.36,type:`drone`},{at:.54,type:`storm`},{at:.72,type:`giant`},{at:.9,type:`salvage`}]},Uu={storm:[`TEMPESTA DI DETRITI IN AVVICINAMENTO`,`Sciame ad alta velocità. Manovre evasive.`],anomaly:[`ANOMALIA GRAVITAZIONALE RILEVATA`,`Campo instabile: la navigazione sarà imprecisa.`],drone:[`CONTATTO NON IDENTIFICATO`,`Unità ostile in avvicinamento. Abbatterla o evitarla.`],giant:[`STRUTTURA ROCCIOSA GIGANTE`,`Corpo frammentato sulla rotta. Cercare un varco.`],salvage:[`SEGNALE DI SOCCORSO`,`Beacon di recupero attivo. Raggiungerlo prima che si spenga.`]},Wu=class{constructor(e,t,n,r,i){this.engine=e,this.scene=e.scene,this.world=t,this.state=n,this.effects=r,this.audio=i,this.group=new yn,this.scene.add(this.group),this.anomalies=[],this.drone=null,this.salvage=null,this.storm=null,this.giant=null,this.fired={},this.warning=null,this.timers=[],this.baseFog=.001,this.wreckAnomalyMats=[]}reset(e,t=0){if(this.zoneIdx=e,this.zone=J[e],this.fired={},this.anomalyIntensity=0,this.anomalyField=null,this.droneContact=null,this.warning=null,this.anomalies.forEach(e=>this.removeAnomaly(e)),this.anomalies=[],this.storm=null,this.giant=null,this.salvage=null,this.timers=[],this.baseFog=this.zone.palette.fogDensity,this.engine.scene.fog.density=this.baseFog,this.removeDrone(),this.schedule=(Hu[e]||[]).map(e=>{let n=Math.min(.94,Math.max(.08,e.at+(Math.random()-.5)*.05));return{...e,done:n<=t-.02,at:n}}),e>=2&&Math.random()<.42){let e=[`storm`,`drone`,`anomaly`],n=.15+Math.random()*.65;this.schedule.push({type:e[Math.floor(Math.random()*e.length)],at:n,done:n<=t-.02,extra:!0})}this.schedule.sort((e,t)=>e.at-t.at)}removeAnomaly(e){this.group.remove(e.group),e.group.traverse?.(e=>{e.geometry&&e.geometry.dispose?.(),e.material&&e.material.dispose?.()})}removeDrone(){if(this.drone){this.drone.alive=!1;let e=this.world.obstacles.indexOf(this.drone);e>=0&&this.world.obstacles.splice(e,1)}this.droneContact=null,this.drone&&this.drone.mesh&&(this.scene.remove(this.drone.mesh),this.drone.mesh.traverse?.(e=>{e.geometry&&e.geometry.dispose?.(),e.material&&e.material.dispose?.()})),this.drone=null}clear(){this.reset(this.zoneIdx??0)}toast(e,t,n=`warn`){e?.(t,n)}trigger(e,t,n){this.warning={text:Uu[e]?.[0]||`ALLERTA`,sub:Uu[e]?.[1]||``,time:3.2},n?.onWarning?.(e,Uu[e]||[`ALLERTA`,``]),this.audio?.sfx(`warning`),e===`storm`?this.startStorm(t,n):e===`anomaly`?this.spawnAnomaly(t,n):e===`drone`?this.spawnDrone(t,n):e===`giant`?this.spawnGiant(t,n):e===`salvage`&&this.startSalvage(t,n)}startStorm(e,t){let n=this.schedule.find(e=>e.type===`storm`)?.mild;this.storm={phase:`warning`,time:3.6,duration:n?6:9,spawn:0,mild:n},t?.onEvent?.(`storm-start`,{mild:n})}updateStorm(e,t,n){let r=this.storm;if(r&&(r.time-=e,this.engine.addShake(r.phase===`active`?.12:.03),r.phase===`warning`&&r.time<=0&&(r.phase=`active`,r.time=r.duration,this.warning=null,n?.onEvent?.(`storm-active`),this.audio?.sfx(`alarm`)),r.phase===`active`)){if(r.spawn-=e,r.spawn<=0){r.spawn=r.mild?.19:.09;let e=r.mild?1:2;for(let n=0;n<e;n+=1){let e=t.pos.z-560-Math.random()*260,n=this.world.centerX(e)+(Math.random()-.5)*300,i=(Math.random()-.5)*150,a=this.world.spawnAsteroid({x:n,y:i,z:e,radius:2.5+Math.random()*5,damage:r.mild?5:8,vel:new H((Math.random()-.5)*30,(Math.random()-.5)*22,90+Math.random()*120),spin:new H(Math.random()*1.4,Math.random()*1.4,Math.random()*1.4)});a&&(a.storm=!0)}}r.time<=0&&(this.storm=null,this.warning=null,n?.onEvent?.(`storm-end`))}}spawnAnomaly(e,t){let n=e.pos.z-700,r=new yn,i=new G(new $i(92,26,18),new ei({color:0xb27cff,wireframe:!0,transparent:!0,opacity:.16,depthWrite:!1,blending:2}));r.add(i);let a=new G(new $i(38.64,20,14),new ei({color:6959016,transparent:!0,opacity:.22,depthWrite:!1,blending:2}));r.add(a);for(let e=0;e<3;e+=1){let t=new G(new ta(92*(.5+e*.22),.7,6,60),new ei({color:e%2?0xb27cff:6285311,transparent:!0,opacity:.5,depthWrite:!1,blending:2}));t.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),r.add(t),t.userData.spin=.1+e*.06}let o=new qr(new Nr({map:this.engine.glowTex,color:0xb27cff,transparent:!0,opacity:.4,depthWrite:!1,blending:2}));o.scale.set(404.8,404.8,1),r.add(o);let s=new H(this.world.centerX(n)+(Math.random()-.5)*18,(Math.random()-.5)*14,n);r.position.copy(s),this.group.add(r),this.anomalies.push({group:r,pos:s.clone(),radius:92,age:0,inside:!1,seed:Math.random()*Math.PI*2}),this.world.pois.push({type:`anomaly`,name:`Anomalia gravitazionale`,z:n,discovered:!0}),t?.onEvent?.(`anomaly-spawn`)}sampleAnomaly(e){let t=null;for(let n of this.anomalies){let r=n.pos.x-e.x,i=n.pos.y-e.y,a=n.pos.z-e.z,o=Math.max(1,Math.hypot(r,i,a)),s=n.radius*1.9;if(o>s)continue;let c=1-o/s,l=.8+.2*Math.sin(performance.now()*.0018+n.seed),u=Math.min(1,c**.55*1.5)*l;(!t||u>t.intensity)&&(t={intensity:u,x:r/o,y:i/o,z:a/o,seed:n.seed,anomaly:n})}return t}updateAnomalies(e,t,n){let r=!1,i=0,a=null;for(let o of this.anomalies){o.age+=e,o.group.rotation.y+=e*.05,o.group.children.forEach(t=>{t.userData.spin&&(t.rotation.z+=e*t.userData.spin)});let s=o.pos.distanceTo(t.pos),c=this.sampleAnomaly(t.pos);s<o.radius*1.25?(r=!0,c&&c.intensity>i&&(i=c.intensity,a=c),o.inside||(o.inside=!0,n?.onEvent?.(`anomaly-enter`,{intensity:c?.intensity||.5}),this.audio?.sfx(`alarm`))):o.inside&&s>o.radius*1.5&&(o.inside=!1,n?.onEvent?.(`anomaly-exit`))}this.anomalyIntensity=i,this.anomalyField=a,this.inAnomaly=r;let o=this.baseFog*(r?2.6+i*1.4:1);this.engine.scene.fog.density+=(o-this.engine.scene.fog.density)*Math.min(1,e*1.4)}spawnDrone(e,t){this.removeDrone();let n=new yn,r=new fa({color:2106927,metalness:.9,roughness:.3,emissive:2755086,emissiveIntensity:.6}),i=new G(new Zi(3.4,0),r);n.add(i);let a=new G(new ta(4.8,.28,6,24),new ei({color:0xff4050,transparent:!0,opacity:.9,depthWrite:!1,blending:2}));a.rotation.x=Math.PI/2,n.add(a);let o=new qr(new Nr({map:this.engine.glowTex,color:0xff3344,transparent:!0,opacity:.95,depthWrite:!1,blending:2}));o.scale.set(13,13,1),n.add(o),n.position.set(this.world.centerX(e.pos.z-420),(Math.random()-.5)*30,e.pos.z-420),this.scene.add(n),this.drone={mesh:n,radius:7,big:!1,sci:!1,damage:24,health:90,maxHealth:90,spin:new H(.6,.9,.4),vel:new H(0,0,0),passed:!1,minDist:1/0,alive:!0,type:`drone`,hit:!1,age:0,identified:!1,phase:`shadow`,distance:999,heading:new H,escape:new H,ring:a,eye:o},this.world.obstacles.push(this.drone),t?.onEvent?.(`drone-spawn`),this.audio?.sfx(`warning`)}updateDrone(e,t,n){let r=this.drone;if(!r)return;if(!r.alive){this.effects.explosion(r.mesh.position.clone(),1.4,0xff4455),this.audio?.sfx(`explosion`),this.removeDrone(),n?.onEvent?.(`drone-destroyed`);return}r.age+=e,r.mesh.rotation.x+=e*.8,r.mesh.rotation.y+=e*.6,r.ring.rotation.z+=e*2.2;let i=t.pos.clone().sub(r.mesh.position);r.distance=i.length(),r.heading.copy(i).normalize(),r.escape.copy(r.heading).multiplyScalar(-1),!r.identified&&(r.age>2.2||r.distance<this.state.radarRange()*1.35)&&(r.identified=!0,n?.onEvent?.(`drone-identified`)),r.phase=r.age<8?`shadow`:r.age<26?`pursuit`:`evade`;let a;if(r.phase===`shadow`){let e=Math.sin(r.age*.7)*70;a=new H(t.pos.x+e,t.pos.y+18,t.pos.z-120).sub(r.mesh.position).normalize().multiplyScalar(72)}else a=r.phase===`pursuit`?i.normalize().multiplyScalar(88):r.escape.clone().multiplyScalar(110);r.vel.lerp(a,Math.min(1,e*.85)),r.mesh.position.z>t.pos.z+80&&(r.mesh.position.z=t.pos.z-180,r.mesh.position.x=t.pos.x+(Math.random()-.5)*90,r.vel.set(0,0,-40)),this.droneContact={type:`drone`,identified:r.identified,distance:r.distance,phase:r.phase,heading:{x:r.heading.x,y:r.heading.y},escape:{x:r.escape.x,y:r.escape.y},mesh:r.mesh},r.age>34&&(this.removeDrone(),n?.onEvent?.(`drone-escape`))}spawnGiant(e,t){let n=e.pos.z-1e3;[-172,-96,2,102,176].forEach((e,t)=>{let r=this.world.spawnAsteroid({x:this.world.centerX(n)+e,y:(Math.random()-.5)*30,z:n-t*18,radius:30+Math.random()*9,big:!0,health:260,damage:26});r&&(r.vel.z=8+Math.random()*5,r.setpiece=!0)});for(let e=0;e<14;e+=1)this.world.spawnAsteroid({x:this.world.centerX(n)+(Math.random()-.5)*330,y:(Math.random()-.5)*120,z:n-120-Math.random()*200,radius:4+Math.random()*8});this.giant={triggered:!0},t?.onEvent?.(`giant-start`)}startSalvage(e,t){let n=e.pos.z-820,r=new yn,i=new G(new ta(9,.55,8,32),new ei({color:5629605,transparent:!0,opacity:.9,depthWrite:!1,blending:2}));r.add(i);let a=new qr(new Nr({map:this.engine.glowTex,color:5629605,transparent:!0,opacity:.6,depthWrite:!1,blending:2}));a.scale.set(46,46,1),r.add(a),r.position.set(this.world.centerX(n)+64,18,n),this.scene.add(r),this.salvage={group:r,ring:i,pos:r.position.clone(),time:22,max:22,done:!1},t?.onEvent?.(`salvage-start`)}updateSalvage(e,t,n){let r=this.salvage;if(!r||r.done)return;r.time-=e,r.group.rotation.y+=e*.6,r.ring.rotation.x=Math.sin(performance.now()*.001)*.7;let i=r.pos.distanceTo(t.pos),a=()=>{r.done=!0,this.scene.remove(r.group),r.group.traverse?.(e=>{e.geometry&&e.geometry.dispose?.(),e.material&&e.material.dispose?.()}),this.salvage=null};i<26?(a(),this.effects.explosion(r.pos,.9,5629605),this.audio?.sfx(`checkpoint`),n?.onEvent?.(`salvage-success`)):r.time<=0&&(a(),n?.onEvent?.(`salvage-fail`))}update(e,t,n){if(!this.zone)return;let r=Math.min(1,Math.max(0,t.distance/this.zone.length));for(let e of this.schedule)!e.done&&r>=e.at&&(e.done=!0,this.trigger(e.type,t,n));this.warning&&(this.warning.time-=e,this.warning.time<=0&&(this.warning=null)),this.updateStorm(e,t,n),this.updateAnomalies(e,t,n),this.updateDrone(e,t,n),this.updateSalvage(e,t,n),this.salvageHud=this.salvage?{time:Math.max(0,this.salvage.time),max:this.salvage.max}:null}},Gu=class{constructor(e,t,n,r,i,a){this.engine=e,this.scene=e.scene,this.world=t,this.ship=n,this.state=r,this.effects=i,this.audio=a,this.ionActive=!1,this.lockTarget=null,this.lockDistance=0,this.nukeCooldown=0,this.impactTimer=0,this.destroyed=0,this.beamGroup=new yn;let o=new ei({color:0xd8fbff,transparent:!0,opacity:.9,blending:2,depthWrite:!1}),s=new ei({color:3135231,transparent:!0,opacity:.35,blending:2,depthWrite:!1});this.beamCore=new G(new Ki(.22,.22,1,8),o),this.beamGlow=new G(new Ki(.9,.9,1,10),s),this.beamGroup.add(this.beamCore,this.beamGlow),this.beamGroup.visible=!1,this.scene.add(this.beamGroup),this.torpedoes=[];let c=new $i(.9,10,8),l=new ei({color:0xffd08a,blending:2,transparent:!0,depthWrite:!1});for(let t=0;t<6;t+=1){let t=new G(c,l);t.visible=!1;let n=new qr(new Nr({map:e.glowTex,color:0xffaa55,transparent:!0,opacity:.9,depthWrite:!1,blending:2}));n.scale.set(12,12,1),t.add(n),this.scene.add(t),this.torpedoes.push({mesh:t,active:!1,target:null,vel:new H,life:0})}this.nukeFlash=0}reset(){this.ionActive=!1,this.audio?.stopBeam(),this.lockTarget=null,this.nukeCooldown=0,this.beamGroup.visible=!1,this.torpedoes.forEach(e=>{e.active=!1,e.mesh.visible=!1})}findTarget(){let e=this.state.lockRange(),t=this.ship.noseWorld,n=null,r=1/0;for(let i of this.world.obstacles){if(!i.alive||i.sci&&!i.scanned)continue;let a=i.type===`drone`,o=a?e*1.2:e,s=i.mesh.position.clone().sub(t),c=s.length();if(c>o)continue;let l=s.clone().normalize().dot(this.ship.forward);if(l<(a?.72:.86-(this.state.level(`targeting`)-1)*.012))continue;let u=a?.18:i.big?.55:i.radius>16?.8:1,d=c/o*u*(1.25-l);d<r&&(r=d,n=i)}return n}update(e,t){if(this.nukeCooldown=Math.max(0,this.nukeCooldown-e),this.ionActive&&(this.ship.energyLocked||!this.ship.alive)&&(this.ionActive=!1,this.beamGroup.visible=!1,this.audio?.stopBeam()),this.lockTarget=this.findTarget(),this.lockTarget&&(this.lockDistance=this.lockTarget.mesh.position.distanceTo(this.ship.pos)),t.ion&&!this.ship.energyLocked&&!this.ship.repairing&&this.lockTarget&&this.ship.energy>.5&&this.ship.alive){let n=this.lockTarget,r=this.state.ionDrain();this.ship.energy<=r*e?(this.ship.energy=0,this.ship.energyLocked=!0,this.ship.shieldActive=!1,this.ionActive=!1,this.beamGroup.visible=!1,this.audio?.stopBeam()):(this.ionActive||(this.ionActive=!0,this.audio?.startBeam()),this.ship.energy-=r*e,n.health-=this.state.ionDamage()*e,this.impactTimer-=e,this.impactTimer<=0&&(this.impactTimer=.07,this.effects.impact(n.mesh.position.clone(),0x9fe9ff)),this.audio?.updateBeam(),this.drawBeam(n.mesh.position),n.health<=0&&(this.world.destroyAsteroid(n),this.audio?.sfx(`explosion`),this.destroyed+=1,t.onDestroy?.(n),this.lockTarget=null,this.beamGroup.visible=!1))}else this.ionActive&&(this.ionActive=!1,this.beamGroup.visible=!1,this.audio?.stopBeam());this.torpedoes.forEach(t=>{t.active&&(t.life-=e,t.mesh.position.addScaledVector(t.vel,e),t.target&&t.target.alive?t.mesh.position.distanceTo(t.target.mesh.position)<16&&this.detonate(t):t.life<=0&&this.detonate(t),t.life<=0&&(t.active=!1,t.mesh.visible=!1))})}drawBeam(e){let t=this.ship.noseWorld,n=e.clone().sub(t),r=n.length();if(r<.01)return;let i=t.clone().add(n.clone().multiplyScalar(.5)),a=new H(0,1,0),o=new xt().setFromUnitVectors(a,n.clone().normalize());this.beamGroup.visible=!0,this.beamGroup.position.copy(i),this.beamGroup.quaternion.copy(o),this.beamGroup.scale.set(1,r,1);let s=.8+Math.random()*.35;this.beamGlow.scale.set(s,1,s),this.beamCore.scale.set(.8+Math.random()*.4,1,.8+Math.random()*.4),this.beamGroup.children.forEach(e=>{e.material.opacity=.5+Math.random()*.4})}fireNuke(){if(!this.ship.alive)return{ok:!1,reason:`NAVE INATTIVA`};if(this.nukeCooldown>0)return{ok:!1,reason:`SISTEMA IN RICARICA`};if(this.ship.nukes<=0)return{ok:!1,reason:`MUNIZIONI ESAURITE · RIFORNIMENTO ALLA STAZIONE`};if(!this.lockTarget)return{ok:!1,reason:`NESSUN BERSAGLIO AGGANCIATO`};let e=this.torpedoes.find(e=>!e.active);if(!e)return{ok:!1,reason:`TUBA DI LANCIO OCCUPATA`};--this.ship.nukes,this.nukeCooldown=this.state.nukeReload(),this.state.data.stats.nukesFired+=1,e.active=!0,e.target=this.lockTarget,e.life=3.2,e.mesh.visible=!0,e.mesh.position.copy(this.ship.noseWorld);let t=this.lockTarget.mesh.position.clone().sub(this.ship.noseWorld).normalize();return e.vel.copy(t.multiplyScalar(620)),this.audio?.sfx(`nuke`),{ok:!0}}detonate(e){let t=e.target&&e.target.alive?e.target.mesh.position.clone():e.mesh.position.clone(),n=e.target;if(e.active=!1,e.mesh.visible=!1,this.effects.explosion(t,2.4,0xffc27a),this.audio?.sfx(`explosion`),this.engine.addShake(.9),n&&n.alive){let e=n.radius;if(this.world.destroyAsteroid(n),this.destroyed+=1,e>14&&!n.sci){let n=Math.min(5,2+Math.floor(e/12));for(let r=0;r<n;r+=1){let i=r/n*Math.PI*2+Math.random();this.world.spawnFragment(t.clone().add(new H(Math.cos(i)*e*.5,(Math.random()-.5)*8,Math.sin(i)*e*.5)),3.5+Math.random()*3.5,new H(Math.cos(i)*16,(Math.random()-.5)*12,Math.sin(i)*16))}}e>20&&this.effects.shockwave(t,3.2,0xffaa66)}e.target=null}},Ku=J.reduce((e,t)=>e+t.length,0),qu=8;function Ju(e){let t=String(e?.text||``).trim();return t?(t.match(/[^.!?]+[.!?]+/g)||[t]).map(e=>e.trim()).filter(Boolean):[]}var Yu=class{constructor({engine:e,state:t,input:n,audio:r,hud:i,callbacks:a={}}){this.engine=e,this.state=t,this.input=n,this.audio=r,this.hud=i,this.callbacks=a,this.effects=new Nu(e.scene),this.world=new Vu(e,t,this.effects),this.hazards=new Wu(e,this.world,t,this.effects,r),this.ship=new zl(e,t),this.weapons=new Gu(e,this.world,this.ship,t,this.effects,r),this.active=!1,this.paused=!1,this.dead=!1,this.deathHandled=!1,this.cockpit=!1,this.zoneIdx=0,this.zone=J[0],this.progress=0,this.missionProgress=0,this.nearestDistance=999,this.resetScanState(),this.bolideNear=null,this.selectedTarget=null,this.selectionLock=0,this.approachActive=!1,this.recoveryTarget=null,this.zoneTime=0,this.avoided=0,this.scans=0,this.msgCooldown=0,this.objective=``,this.nextCheckpointName=``,this.checkpointActive=!1,this.firedIntro=new Set,this.ambientFired=new Set,this.tutorialShown=new Set,this.midCheckpointDone=!1,this.droneAlerted=!1,this.anomalyIntensity=0,this.resumeDistance=0,this.docking=!1,this._stationTarget=null,this.repairActive=!1,this.repairTime=0,this.repairDuration=6.5,this._energyLocked=!1,this.hideWorld(),this.hud.hide()}resetScanState(){this.scanProgress=0,this.scanTarget=null,this.scanHint=``,this.scanTitle=``,this.scanPhase=``,this.scanPrompt=!1,this.scanFxTimer=0,this.scanParts=[],this.scanRevealed=0,this.scanObject=null,this.scanKind=``,this.scanReport=null,this.scanReportTimer=0}start(e=0,t=null){let n=Math.max(0,Math.min(J.length-1,e)),r=t??this.state.midCheckpointFor(n);this.zoneIdx=n,this.zone=J[n],this.resumeDistance=Math.max(0,Math.min(this.zone.length-100,r)),this.active=!0,this.paused=!1,this.dead=!1,this.deathHandled=!1,this.checkpointActive=!1,this.progress=0,this.zoneTime=0,this.avoided=0,this.scans=0,this.resetScanState(),this.bolideNear=null,this.selectedTarget=null,this.selectionLock=0,this.approachActive=!1,this.recoveryTarget=null,this.nearestDistance=999,this.firedIntro=new Set,this.ambientFired=new Set,this.tutorialShown=new Set,this.midCheckpointDone=!1,this.droneAlerted=!1,this.anomalyIntensity=0,this.docking=!1,this._stationTarget=null,this.repairActive=!1,this.repairTime=0,this.repairDuration=this.state.repairDuration(),this._energyLocked=!1,this.msgCooldown=0,this.objective=this.zone.objective,this.nextCheckpointName=this.zone.checkpoint.name,this.lastZone=!1,this.narrativeEvent=_u(n,nu(this.state)),this.engine.setZone(n,!1),this.engine.menuGroup.visible=!1,this.engine.menuActive=!1,this.showWorld();let i=this.resumeDistance/this.zone.length;this.world.reset(n,this.resumeDistance),this.hazards.reset(n,i),this.ship.reset(-this.resumeDistance,n),this.ship.hull=Math.max(1,Math.min(100,this.state.data.hull??100)),this.ship.applyCosmetics(this.state.data.cosmetics),this.weapons.reset(),this.effects.clear(),this.effects.points.visible=!0,this.cockpit=!1,this.ship.setCockpit(!1),this.hud.reset(),this.hud.show(),this.hud.setCockpit(!1,null),this.audio.setMusicMode(`ambient`),this.audio.setEngine(.4,!1,!0),this.missionProgress=(this.zoneOffset(n)+this.resumeDistance)/Ku,this.zone.intro.forEach((e,t)=>{e.at<=i&&this.firedIntro.add(t)}),(this.zone.ambient||[]).forEach((e,t)=>{e.at<=i&&this.ambientFired.add(t)}),this.midCheckpointDone=i>=.5,this.hud.setTutorialAction([],null),this.snapCamera(),this.updateHudOnce(),this.hud.toast(`${this.zone.name} · ${(this.zone.length/100).toFixed(0)} KM`,``,3.2),this.resumeDistance>0&&this.say(`ORION`,`Ripresa dal checkpoint intermedio, comandante {name}. Rotta ripristinata; lo scafo resta nello stato dell'ultimo salvataggio.`,5,1)}zoneOffset(e){let t=0;for(let n=0;n<e;n+=1)t+=J[n].length;return t}showWorld(){this.ship.model.visible=!0,this.world.asteroidGroup.visible=!0,this.world.pickupGroup.visible=!0,this.world.poiGroup.visible=!0,this.hazards.group.visible=!0,this.effects.points.visible=!0,this.weapons.beamGroup.visible=!1}hideWorld(){this.ship&&(this.ship.model.visible=!1),this.world&&(this.world.asteroidGroup.visible=!1,this.world.pickupGroup.visible=!1,this.world.poiGroup.visible=!1),this.hazards&&(this.hazards.group.visible=!1,this.hazards.drone?.mesh&&(this.hazards.drone.mesh.visible=!1)),this.effects&&(this.effects.points.visible=!1),this.weapons&&(this.weapons.beamGroup.visible=!1,this.weapons.torpedoes.forEach(e=>{e.mesh.visible=!1}))}stop(){this.active=!1,this.paused=!1,this.effects.setScanBeam(null,null,0),this.hideWorld(),this.hud.hide(),this.audio.stopBeam(),this.audio.setEngine(0,!1,!1),this.flushStats()}setPaused(e){this.paused=e,e?(this.audio.stopBeam(),this.weapons.ionActive=!1,this.weapons.beamGroup.visible=!1,this.effects.setScanBeam(null,null,0),this.ship.scanning=!1,this.audio.setEngine(0,!1,!1),this.audio.setMusicMode(`menu`)):(this.audio.setEngine(.4,!1,!0),this.audio.setMusicMode(`ambient`))}readControls(){return{x:this.input.axisX,y:(this.state.data.settings.invertY?-1:1)*this.input.axisY,throttle:this.input.accelInput,emergency:this.input.accelerateHeld,maneuver:this.input.maneuverHeld,boost:this.input.boostHeld,shield:this.input.shieldHeld,ion:this.input.ionHeld&&!this.repairActive,stabilize:this.input.stabilizeHeld,repair:this.repairActive,anomaly:null}}handleActions(){this.repairActive||(this.input.consume(`nuke`)&&this.fireNuke(),this.input.consume(`cockpit`)&&this.toggleCockpit(),this.input.consume(`target`)&&this.cycleTarget(),this.input.consume(`approach`)&&this.toggleApproach(),this.input.consume(`repair`)&&this.startRepair())}say(e,t,n=6,r=0){let i=kl(String(t||``),this.state.nickname).trim();i&&(this.hud.comms(e,i,n,r),this.state.data.commsLog.slice(-4).some(e=>e.text===i)||this.state.logComms({speaker:e,text:i,zone:this.zone?.name||``}))}stationTarget(){let e=this.world.station;return e?(this._stationTarget&&this._stationTarget.mesh===e||(this._stationTarget={mesh:e,type:`station`,isStation:!0,name:this.zone.checkpoint.name,alive:!0,sci:!1,big:!1,scanned:!1}),this._stationTarget):null}targetLabel(e){if(!e)return{kind:`—`,name:`—`,action:``};let t=this.ship.orbiting&&this.ship.approachTarget===e,n=this.ship.approachTarget===e&&!t;if(e.isStation)return{kind:n?`ATTRAZZO IN CORSO`:`ATTRAZZO`,name:e.name||`STAZIONE`,action:n?`R · ANNULLA ATTRAZZO`:`R · ATTRAZZO ASSISTITO`};if(e.type===`drone`)return{kind:t?`OSTILE · IN ORBITA`:`OSTILE · AGGANCIATO`,name:`DRONE SENTINELLA`,action:t?`R · LASCIA L'ORBITA · F IONICO`:`R · AVVICINA E ORBITA · F IONICO`};if(e.type===`bolide`)return{kind:`BOLIDE · TRAIETTORIA INSTABILE`,name:`BOLIDE INCANDESCENTE`,action:`MANOVRA EVASIVA · SCHIVA`};if(e.sci){let n=jl.find(t=>t.id===e.scanId);if(e.scanned)return{kind:t?`SCIENZA · IN ORBITA`:`SCIENZA · ANALIZZATO`,name:n?.title||`CORPO SCIENTIFICO`,action:t?`R · LASCIA L'ORBITA`:`R · ORBITA ASSISTITA`};let r=e.mesh.position.z>this.ship.pos.z+40&&e.mesh.position.distanceTo(this.ship.pos)>130;return{kind:t?`SCIENZA · IN ORBITA`:r?`SCIENZA · CORPO SUPERATO`:`SCIENZA · PRIORITARIO`,name:n?.title||`CORPO SCIENTIFICO`,action:t?`E · SCANSIONE ${Math.round(this.scanProgress*100)}% · R PER USCIRE`:r?`R · MANOVRA DI RECUPERO`:`R · AVVICINA E ORBITA · E SCANSIONA`}}return{kind:t?`ROCCIA · IN ORBITA`:e.big?`ROCCIA MAGGIORE`:`ASTEROIDE`,name:e.big?`ASTEROIDE MAGGIORE`:`ASTEROIDE`,action:t?`R · LASCIA L'ORBITA`:`R · AVVICINA E ORBITA`}}nearestScienceTarget(e=1/0,t=!1){let n=null,r=e;for(let e of this.world.sciTargets){if(!e.alive||e.scanned||!t&&e.mesh.position.z>this.ship.pos.z+60)continue;let i=e.mesh.position.distanceTo(this.ship.pos);i<r&&(r=i,n=e)}return n}updateSciencePriority(){if(this.repairActive||this.selectionLock>0||this.ship.orbiting||this.ship.scanning)return;let e=this.nearestScienceTarget(680);if(!e||this.selectedTarget===e)return;let t=this.selectedTarget;if(t&&t.alive!==!1&&(t.isStation||t.type===`drone`||t.sci&&!t.scanned))return;this.setSelected(e);let n=jl.find(t=>t.id===e.scanId);this.hud.toast(`BERSAGLIO PRIORITARIO · ${(n?.title||`CORPO SCIENTIFICO`).toUpperCase()}`,`good`,3)}updateDronePriority(){let e=this.hazards.drone,t=this.selectedTarget;return t?.type===`drone`&&t.alive===!1&&this.setSelected(null),e?.alive?this.selectionLock>0?!0:e.mesh.position.distanceTo(this.ship.pos)>520?!1:(!this.ship.scanning&&!this.ship.orbiting&&this.selectedTarget!==e&&this.setSelected(e),!0):!1}radarTargets(){let e=(e,t)=>e.mesh.position.distanceTo(this.ship.pos)-t.mesh.position.distanceTo(this.ship.pos),t=[];this.hazards.drone?.alive&&t.push(this.hazards.drone),t.push(...this.world.sciTargets.filter(e=>e.alive).sort((t,n)=>+!!t.scanned-!!n.scanned||e(t,n)));let n=this.world.obstacles.filter(e=>e.alive&&e.type===`asteroid`&&!e.sci).sort(e).filter(e=>e.big||e.mesh.position.distanceTo(this.ship.pos)<380).slice(0,8);t.push(...n);let r=this.stationTarget();return r&&t.push(r),t}targetInfo(){let e=this.selectedTarget;return!e||e.alive===!1?null:{...this.targetLabel(e),distance:e.mesh?e.mesh.position.distanceTo(this.ship.pos):0}}setSelected(e,t=!1){let n=e&&e.alive!==!1?e:null;if(this.selectedTarget=n,this.selectionLock=t&&n?4:0,!this.selectedTarget)return;let r=this.targetLabel(this.selectedTarget);this.selectedTarget.type===`drone`?(this.say(`ORION`,`Drone ostile agganciato. Cannone ionico o carica nucleare per abbatterlo; R per portarlo in orbita assistita.`,4.5,1),this.hud.toast(`BERSAGLIO · DRONE · F IONICO · G NUCLEARE`,`danger`,2.8)):this.selectedTarget.isStation?(this.hud.toast(`BERSAGLIO · STAZIONE · R PER L'ATTRAZZO`,`good`,2.8),this.say(`ORION`,`Stazione agganciata. R avvia l'attracco assistito: riduco la spinta e allineo la nave.`,4.5,1)):this.selectedTarget.sci?(this.say(`BASE DI CONTROLLO`,`Corpo scientifico agganciato. R per l'avvicinamento e l'orbita, E per la scansione.`,5,1),this.hud.toast(`BERSAGLIO · ${r.name.toUpperCase()} · R ORBITA · E SCANSIONE`,`good`,2.6)):this.hud.toast(`BERSAGLIO · ${r.name} · R PER L'ORBITA`,``,2)}cycleTarget(){let e=this.radarTargets();if(!e.length){this.hud.toast(`NESSUN CONTATTO UTILE SUL RADAR`,`warn`,1.8);return}let t=e.indexOf(this.selectedTarget);this.setSelected(e[(t+1)%e.length],!0)}selectRadarAt(e,t){let n=this.state.radarRange(),r=this.ship.pos.x+e*n,i=this.ship.pos.z+t*n,a=this.radarTargets(),o=null,s=Math.max(58,n*.17);for(let e of a){let t=Math.hypot(e.mesh.position.x-r,e.mesh.position.z-i);t<s&&(s=t,o=e)}o?this.setSelected(o,!0):this.hud.toast(`NESSUN CONTATTO IN QUEL PUNTO · T PER CICLARE`,`warn`,1.6)}toggleApproach(){if(this.recoveryTarget)return;let e=this.ship.approachTarget;if(e){let t=this.ship.orbiting,n=!!e.isStation;this.ship.clearApproach(),this.approachActive=!1,this.hud.toast(n?`ATTRAZZO ANNULLATO`:t?`ORBITA LASCIATA · ROTTA LIBERA`:`AVVICINAMENTO ANNULLATO`,``,2.2);return}let t=this.selectedTarget&&this.selectedTarget.alive!==!1?this.selectedTarget:null;t||(t=this.nearestScienceTarget(Math.max(760,this.state.radarRange()*2))),t||(t=this.nearestScienceTarget(Math.max(1500,this.state.radarRange()*4),!0));let n=this.stationTarget();if(!t&&n&&n.mesh.position.distanceTo(this.ship.pos)<260&&(t=n),!t)this.hud.toast(`T · AGGANCIA UN CORPO SUL RADAR · POI R`,`warn`,2.8);else if(t.sci&&!t.scanned&&t.mesh.position.z>this.ship.pos.z+40&&t.mesh.position.distanceTo(this.ship.pos)>130)this.beginScienceRecovery(t);else{if(this.ship.setApproach(t),this.approachActive=!0,t.sci){let e=jl.find(e=>e.id===t.scanId);this.state.noteOrbit(t.scanId,e?.title||t.name||`CORPO SCIENTIFICO`,this.zoneIdx)}if(t.isStation)this.hud.toast(`ATTRAZZO ASSISTITO · ALLINEAMENTO IN CORSO`,`good`,2.8),this.say(`ORION`,`Attracco assistito attivo. Riduco la spinta, correggo l'assetto e porto la nave in prossimità della stazione.`,4.5,1);else if(t.sci){let e=jl.find(e=>e.id===t.scanId);this.hud.toast(`ORBITA ASSISTITA · ${(e?.title||`CORPO SCIENTIFICO`).toUpperCase()}`,`good`,3),this.say(`ORION`,`Corpo scientifico agganciato. Correggo la rotta, riduco la spinta e inserisco l'orbita stabile. In orbita tieni premuto E per il raggio di scansione.`,5,1)}else t.type===`drone`?(this.hud.toast(`ORBITA ASSISTITA · DRONE SENTINELLA`,`warn`,2.8),this.say(`ORION`,`Orbita assistita attorno al drone. Correggo la rotta e mantengo la distanza di sicurezza; F per il cannone ionico.`,5,1)):(this.hud.toast(`AVVICINAMENTO ASSISTITO · ORBITA STABILE`,`good`,2.8),this.say(`ORION`,`Avvicinamento assistito attivo. Correggo la rotta e mantengo l'orbita attorno al corpo.`,4.5,1))}}beginScienceRecovery(e){if(!e?.sci||!e.alive||e.scanned||this.recoveryTarget)return;let t=jl.find(t=>t.id===e.scanId)?.title||`CORPO SCIENTIFICO`;this.recoveryTarget=e,this.ship.clearApproach(),this.approachActive=!1,this.ship.scanning=!1,this.ship.vx=0,this.ship.vy=0,this.ship.speed=Math.min(this.ship.speed,this.state.cruiseSpeed()*.5),this.ship.invuln=Math.max(this.ship.invuln,3),this.hud.showManeuver(`MANOVRA DI RECUPERO`,`${t} · rientro in avvicinamento`),this.say(`ORION`,`Corpo scientifico superato. Eseguo una manovra di recupero e riporto la nave in avvicinamento. Resti in attesa, comandante.`,6,2),this.audio.sfx(`ui`),window.setTimeout(()=>{if(!this.active||this.paused||this.dead||this.checkpointActive||!e.alive||e.scanned){this.recoveryTarget=null,this.hud.hideManeuver();return}let n=e.mesh.position;this.ship.pos.set(n.x,n.y,n.z+420),this.ship.model.position.copy(this.ship.pos),this.ship.vx=0,this.ship.vy=0,this.ship.speed=this.state.cruiseSpeed()*.45,this.setSelected(e,!0),this.state.noteOrbit(e.scanId,t,this.zoneIdx),this.ship.setApproach(e),this.approachActive=!0,this.snapCamera(),this.recoveryTarget=null,this.hud.bossBanner(`RECUPERO COMPLETATO`,2.2),this.hud.toast(`ROTTA DI RECUPERO · AVVICINAMENTO IN CORSO`,`good`,3.2),this.say(`ORION`,`Manovra completata. Il corpo è di nuovo davanti alla nave: mantenga l'avvicinamento e analizzi con E.`,6,1),window.setTimeout(()=>this.hud.hideManeuver(),420)},850)}onSciencePassed(e){if(!e||e.scanned||e.sciPassedNotified)return;e.sciPassedNotified=!0;let t=jl.find(t=>t.id===e.scanId)?.title||`CORPO SCIENTIFICO`,n=this.world.pois.find(t=>t.ast===e);n&&(n.discovered=!0),this.hud.toast(`CORPO SCIENTIFICO SUPERATO · ${t.toUpperCase()}`,`warn`,4.4),this.say(`ORION`,`Corpo scientifico superato, comandante. Posso riportarla in avvicinamento: lo selezioni con T e prema R per la manovra di recupero.`,8,1),this.selectedTarget&&this.selectedTarget.alive!==!1||this.setSelected(e)}toggleCockpit(){this.cockpit=!this.cockpit,this.ship.setCockpit(this.cockpit),this.hud.setCockpit(this.cockpit,{zone:this.zone.name,speed:this.ship.speedDisplay,target:`—`,shield:Math.round(this.ship.shield/this.ship.shieldMax*100),hull:Math.round(this.ship.hull),energy:Math.round(this.ship.energy),alert:!1}),this.hud.toast(this.cockpit?`VISUALE COCKPIT`:`VISUALE ESTERNA`,``,1.5),this.snapCamera()}handleApproachDocking(){let e=this.ship.approachTarget;e&&e.isStation&&!this.docking&&!this.checkpointActive&&(e.mesh.position.distanceTo(this.ship.pos)>64||(this.docking=!0,this.ship.clearApproach(),this.approachActive=!1,this.ship.speed=0,this.hud.bossBanner(`ATTRAZZO COMPLETATO`,3),this.hud.toast(`${this.zone.checkpoint.name} · ATTRAZZO COMPLETATO`,`good`,3.4),this.say(`BASE DI CONTROLLO`,`Attracco completato, comandante {name}. La stazione è agganciata: trasferisco i dati e preparo il settore successivo.`,6,2),this.audio.sfx(`checkpoint`),this.reachCheckpoint()))}repairCost(){return{crystals:6,materials:10}}startRepair(){if(this.repairDuration=this.state.repairDuration(),!this.active||this.dead||this.checkpointActive)return;if(this.repairActive){this.hud.toast(`RIPARAZIONE GIÀ IN CORSO`,`warn`,1.8);return}if(this.ship.hull>=99.5){this.hud.toast(`SCAFO INTEGRO · NESSUNA RIPARAZIONE NECESSARIA`,``,2.4);return}let e=this.state.energyMax();if(this.ship.energy<e-.5){this.hud.toast(`ENERGIA AL ${Math.round(this.ship.energy/e*100)}% · SERVE IL 100% PER RIPARARE`,`warn`,3),this.audio.sfx(`error`);return}let t=this.repairCost(),n=this.state.canAfford(t);if(n.ok)this.state.spend(t),this.repairActive=!0,this.repairTime=this.repairDuration,this.ship.repairing=!0,this.ship.clearApproach(),this.approachActive=!1,this.ship.scanning=!1,this.scanProgress=0,this.hud.bossBanner(`RIPARAZIONE IN CORSO`,2.8),this.hud.toast(`NAVE VULNERABILE · COMANDI DI VOLO BLOCCATI PER ${this.repairDuration.toFixed(1).replace(`.`,`,`)} S`,`warn`,3.6),this.say(`ORION`,`Riparazione avviata, comandante. Tengo io la rotta: lei resti concentrato sullo scafo. Siamo vulnerabili fino al completamento.`,6,2),this.audio.sfx(`ui`);else{let e=Object.entries(n.missing).map(([e,t])=>`${t} ${Pl[e]||e}`).join(` · `);this.hud.toast(`RISORSE INSUFFICIENTI · ${e}`,`warn`,3.4),this.audio.sfx(`error`)}}updateRepair(e){this.repairActive&&(this.repairTime=Math.max(0,this.repairTime-e),this.repairTime>0||(this.repairActive=!1,this.ship.repairing=!1,this.ship.hull=100,this.state.data.hull=100,this.state.save(),this.hud.bossBanner(`RIPARAZIONE COMPLETATA`,2.8),this.hud.toast(`SCAFO RIPRISTINATO · INTEGRITÀ 100%`,`good`,3.4),this.say(`ORION`,`Riparazione completata. Lo scafo è di nuovo integro: può riprendere i comandi.`,5,1),this.audio.sfx(`checkpoint`)))}interruptRepair(){this.repairActive&&(this.repairActive=!1,this.repairTime=0,this.ship.repairing=!1,this.hud.toast(`RIPARAZIONE INTERROTTA · RISORSE CONSUMATE`,`danger`,3.4),this.say(`ORION`,`Impatto durante la riparazione: operazione interrotta, comandante. Le risorse sono state consumate.`,5,2))}fireNuke(){let e=this.weapons.fireNuke();e.ok?(this.hud.toast(`CARICA NUCLEARE LANCIATA`,`warn`,1.8),this.hud.setWarning(`ORDIGNO NUCLEARE IN VOLO`),setTimeout(()=>{this.dead||this.hud.setWarning(this.hazards.warning?.text||null)},700)):(this.hud.toast(e.reason,`warn`,1.8),this.audio.sfx(`error`))}update(e){if(!this.active)return;if(e=Math.min(.05,e),this.dead){this.deathTimer-=e,this.effects.update(e),this.engine.updateEnvironment(e),this.cameraDrift(e),this.hud.update(e,this),this.deathTimer<=0&&!this.deathHandled&&(this.deathHandled=!0,this.callbacks.onDeath?.(this.summary()));return}if(this.paused||this.checkpointActive){this.effects.update(e),this.engine.updateEnvironment(e);return}this.msgCooldown=Math.max(0,this.msgCooldown-e),this.selectionLock=Math.max(0,this.selectionLock-e),this.zoneTime+=e,this.scanReportTimer>0&&(this.scanReportTimer=Math.max(0,this.scanReportTimer-e),this.scanReportTimer===0&&(this.scanReport=null)),this.state.data.stats.time+=e,this.state.data.stats.distance+=this.ship.speed*e/100,this.handleActions(),this.updateRepair(e);let t=this.readControls(),n=this.hazards.sampleAnomaly(this.ship.pos);t.anomaly=n,this.anomalyIntensity=n?.intensity||0,this.ship.update(e,t,{centerX:this.world.centerX(this.ship.pos.z),halfW:158,halfH:88}),this.handleApproachDocking(),this._energyLocked!==this.ship.energyLocked&&(this.ship.energyLocked?(this.hud.toast(`ENERGIA 0% · SCUDO E CANNONE IONICO OFFLINE`,`danger`,3.6),this.say(`ORION`,`Reattore a secco, comandante. Scudo e cannone ionizzante sono offline: restano spenti finché l'energia non torna al 100%.`,6,3),this.audio.sfx(`error`)):(this.hud.toast(`ENERGIA 100% · SCUDO E IONICO RIATTIVATI`,`good`,3.2),this.audio.sfx(`checkpoint`)),this._energyLocked=this.ship.energyLocked),this.world.update(e,this.ship,{onPickup:(e,t)=>this.onPickup(e,t),onWreck:e=>this.onWreck(e),onSciencePassed:e=>this.onSciencePassed(e),onCheckpoint:()=>this.reachCheckpoint(),onAvoid:()=>{this.avoided+=1,this.state.data.stats.avoided+=1},onBolideSpawn:e=>this.onBolideSpawn(e),onBolidePass:()=>{this.engine.addShake(.4),this.audio.sfx(`boost`)}}),this.bolideNear=null;let r=540;for(let e of this.world.obstacles){if(e.type!==`bolide`||!e.alive||e.mesh.position.z>this.ship.pos.z+40)continue;let t=e.mesh.position.distanceTo(this.ship.pos);t<r&&(r=t,this.bolideNear=e)}this.hazards.update(e,this.ship,{onWarning:(e,t)=>{this.hud.bossBanner(t[0],3.2),this.say(`ORION`,t[1]||``,5,2),this.audio.sfx(`warning`)},onEvent:e=>this.hazardEvent(e),onDamage:e=>this.applyDamage(e)}),this.weapons.update(e,{ion:t.ion,onDestroy:e=>this.onAsteroidDestroyed(e)}),this.ship.approachTarget&&this.ship.approachTarget.alive===!1&&(this.ship.clearApproach(),this.approachActive=!1),this.input.ionHeld&&!this.weapons.lockTarget&&this.msgCooldown<=0&&this.ship.energy>5&&(this.hud.toast(`CANNONE IONICO · NESSUN BERSAGLIO AGGANCIATO`,`warn`,1.6),this.msgCooldown=2.6),this.anomalyIntensity=this.hazards.anomalyIntensity||0,this.handleCollisions(e),this.updateDronePriority()||this.updateSciencePriority(),this.handleScan(e),this.updateStory(),this.updateNarrativeEvents(),this.updateMidCheckpoint(),this.updateDroneTracking(),this.updateTutorial(),this.updateObjective(),this.updateCamera(e),this.hud.update(e,this),this.engine.updateEnvironment(e),this.effects.update(e);let i=this.ship.speed/Math.max(1,this.state.maxSpeed());this.engine.setSpeedDust(i,!0,this.ship.boosting),this.audio.setEngine(i,this.ship.boosting,!0);let a=this.hazards.drone?.alive&&this.hazards.droneContact?.phase===`pursuit`&&this.hazards.droneContact.distance<150,o=Math.min(1,Math.max(this.hazards.warning?.8:0,1-this.nearestDistance/90,a?.85:0,this.anomalyIntensity));this.hud.setDanger(o>.55),this.audio.update(e,{danger:o,active:!0}),o>.75&&this.audio.musicMode!==`danger`?this.audio.setMusicMode(`danger`):o<.4&&this.audio.musicMode===`danger`&&this.audio.setMusicMode(`ambient`),!this.world.checkpointFired&&this.ship.distance>=this.zone.length&&(this.world.checkpointFired=!0,this.reachCheckpoint()),this.progress=Math.min(1,this.ship.distance/this.zone.length),this.missionProgress=Math.min(1,(this.zoneOffset(this.zoneIdx)+Math.min(this.ship.distance,this.zone.length))/Ku)}updateHudOnce(){this.hud.update(.016,this)}handleCollisions(e){let t=this.ship,n=999;for(let e of this.world.obstacles){if(!e.alive)continue;let r=e.mesh.position.distanceTo(t.pos),i=r-e.radius;if(i<n&&(n=i),r<e.radius*.8+4.8&&!e.hit){e.hit=!0;let n=e.vel||{x:0,y:0,z:0},r=Math.hypot(t.vx-n.x,t.vy-n.y,-t.speed-n.z),a=r<28?`light`:r<62?`medium`:`heavy`,o=a===`light`?.7:a===`medium`?1.35:2.35,s=e.type===`drone`?16+r*.22:e.damage*o*(.72+Math.min(1.25,r/78)),c=t.damage({amount:Math.round(s),tier:a,relativeSpeed:r},e.type),l=e.mesh.position.clone().lerp(t.pos,.5);if(this.effects.impact(l,e.type===`drone`?0xff5a4a:a===`heavy`?0xff6a55:0xffc08a),this.effects.sparks(l,a===`heavy`?0xff8a6a:0xffd0a0,a===`heavy`?18:9,26),this.audio.sfx(`hit`),c&&this.interruptRepair(),this.hud.damageFlash(a),this.state.data.stats.collisions+=1,c&&this.state.noteDamage(c.hullDamage,this.ship.hull),this.nearestDistance=Math.max(0,i),c){let e=a===`heavy`?`GRAVE`:a===`medium`?`MEDIO`:`LIEVE`;if(this.hud.toast(`COLLISIONE ${e} · -${Math.round(c.hullDamage||0)} INTEGRITÀ`,a===`heavy`?`danger`:`warn`,2.4),c.shieldBroken&&this.hud.toast(`SCUDO COLLASSATO`,`danger`,2.2),a!==`light`){let e=a===`heavy`?`Impatto grave, comandante. Struttura compromessa: riduca subito la velocità e attivi lo scudo.`:`Impatto medio. Lo scudo ha assorbito parte dell'urto; verifichi l'integrità dello scafo.`;this.say(`BASE DI CONTROLLO`,e,5,a===`heavy`?3:2)}if(c.destroyed){this.die();return}}if(e.type===`drone`)e.alive=!1,this.hud.toast(`UNITÀ OSTILE DISTRUTTA`,`good`,2);else{let n=t.pos.clone().sub(e.mesh.position).normalize(),r=e.big?3:a===`heavy`?16:10;t.vx+=n.x*r,t.vy+=n.y*r,e.vel.addScaledVector(n,e.big?1:14)}}}this.nearestDistance=Math.max(0,n)}applyDamage(e){if(!e||this.dead)return;let t=typeof e==`number`?{amount:e,tier:`medium`}:e,n=this.ship.damage(t,t.source||`hazard`);n&&(this.interruptRepair(),this.hud.damageFlash(n.tier||`medium`),this.state.data.stats.collisions+=1,this.state.noteDamage(n.hullDamage,this.ship.hull),this.hud.toast(`DANNO ${n.tier===`heavy`?`GRAVE`:`DA IMPATTO`} · -${Math.round(n.hullDamage||0)} INTEGRITÀ`,`warn`,2.2),n.destroyed&&this.die())}die(){this.dead||(this.dead=!0,this.repairActive=!1,this.ship.repairing=!1,this.deathTimer=1.9,this.deathHandled=!1,this.state.data.stats.deaths+=1,this.ship.model.visible=!1,this.effects.explosion(this.ship.pos.clone(),3.4,0xffaa66),this.engine.addShake(1.6),this.audio.sfx(`explosion`),this.audio.stopBeam(),this.audio.setEngine(0,!1,!1),this.hud.setWarning(`SEGNALE PERSO`),this.effects.setScanBeam(null,null,0),this.hud.setScan(!1),this.hud.setTargetScreen(!1),this.state.save())}onPickup(e,t){this.state.addResources({[e]:1}),this.audio.sfx(`pickup`),this.effects.impact(t,e===`crystals`?6285311:e===`materials`?0xff9a3c:e===`data`?0xb27cff:5629605),e===`crystals`&&(this.ship.energy=Math.min(this.state.energyMax(),this.ship.energy+7),this.ship.boostCharge=Math.min(100,this.ship.boostCharge+5)),this.hud.toast(`+1 ${Pl[e]}`,`good`,1.6)}onWreck(e){let t=Ml.find(t=>t.id===e.logId),n=this.state.unlockLog(e.logId);this.state.addResources({crystals:35,materials:12,data:4,samples:1}),this.audio.sfx(`scanDone`),this.hud.toast(n?`REGISTRAZIONE RECUPERATA`:`DATI GIÀ ARCHIVIATI`,`good`,3),t&&this.say(`REGISTRAZIONE · ${t.title}`,`"${t.text}"`,9,2),this.say(`BASE DI CONTROLLO`,`Relitto recuperato. I dati sono nell'archivio scientifico, comandante.`,5,1),this.effects.explosion(e.position.clone(),.6,6285311),this.hud.bossBanner(`MISSIONE SECONDARIA COMPLETATA`,2.8)}setScanBeam(e,t,n=0){!t||!e?.mesh?this.effects.setScanBeam(null,null,0):this.effects.setScanBeam(this.ship.noseWorld,e.mesh.position,.55+n*.45)}handleScan(e){if(this.repairActive){this.ship.scanning=!1,this.scanHint=`RIPARAZIONE IN CORSO`,this.scanProgress=0,this.scanTarget=null,this.scanTitle=``,this.scanPhase=``,this.scanPrompt=!1,this.setScanBeam(null,!1);return}let t=(this.ship.approachTarget?.sci?this.ship.approachTarget:null)||(this.selectedTarget?.sci?this.selectedTarget:null);if(t||(t=this.nearestScienceTarget(170)),t&&(!t.alive||t.scanned)&&(t=null),this.scanTarget=t,!t){this.ship.scanning=!1,this.scanHint=``,this.scanTitle=``,this.scanPhase=``,this.scanPrompt=!1,this.scanProgress=Math.max(0,this.scanProgress-e*1.5),this.setScanBeam(null,!1),this.ship.approachTarget&&!this.ship.approachTarget.alive&&(this.ship.clearApproach(),this.approachActive=!1);return}let n=jl.find(e=>e.id===t.scanId);this.scanTitle=n?.title||`CORPO SCIENTIFICO`,this.scanObject!==t&&(this.scanObject=t,this.scanParts=Ju(n),this.scanRevealed=0,this.scanProgress=0,this.scanKind=n?.kind||`ANALISI SCIENTIFICA`,this.scanReport=null,this.scanReportTimer=0);let r=t.mesh.position.distanceTo(this.ship.pos),i=this.ship.orbiting&&this.ship.approachTarget===t,a=r<=96&&this.ship.speed<this.state.cruiseSpeed()*1.12,o=t.mesh.position.z>this.ship.pos.z+40;if(this.scanPrompt=r<=165,this.approachActive=!!this.ship.approachTarget,this.scanPhase=i?`ORBITA STABILE`:a?`DISTANZA DI SCANSIONE`:o?`CORPO SUPERATO`:`FUORI ORBITA`,r>165){this.ship.scanning=!1,this.scanProgress=Math.max(0,this.scanProgress-e*.7),this.scanHint=this.ship.approachTarget===t?`AVVICINAMENTO ASSISTITO · ${(r/100).toFixed(1)} KM`:o?`R · MANOVRA DI RECUPERO`:`R · AVVICINAMENTO E ORBITA`,this.hud.hint(this.ship.approachTarget===t?`Avvicinamento assistito in corso: orbita in preparazione`:o?`Corpo scientifico superato: R esegue la manovra di recupero`:`Corpo scientifico fuori portata: R per avvicinarti e orbitare`,2),this.setScanBeam(null,!1);return}if(!i&&!a){let t=Yl(this.input.codesFor(`brake`)[0]||`KeyZ`);this.ship.scanning=!1,this.scanProgress=Math.max(0,this.scanProgress-e*.9),this.scanHint=`R · ENTRA IN ORBITA · O RALLENTA CON ${t}`,this.hud.hint(`R avvia l'avvicinamento assistito: in orbita la scansione è stabile e continua`,2),this.setScanBeam(null,!1);return}t.scanObjectiveNotified||(t.scanObjectiveNotified=!0,this.say(`BASE DI CONTROLLO`,`Obiettivo scientifico a portata: ${this.scanTitle}. Mantenga l'orbita e avvii la scansione con E.`,6,1));let s=!(!this.input.scanHeld||this.ship.energyLocked||this.repairActive);if(this.ship.scanning=s,this.scanPhase=s?`ANALISI IN CORSO`:i?`ORBITA STABILE`:`PRONTO ALLA SCANSIONE`,this.scanHint=s?`ANALISI IN CORSO · ${Math.round(this.scanProgress*100)}% · RESTA IN ORBITA`:i?`ORBITA STABILE · TIENI PREMUTO E · ${Math.round(this.scanProgress*100)}%`:`TIENI PREMUTO E PER SCANSIONARE · ${Math.round(this.scanProgress*100)}%`,this.hud.hint(i?`Orbita stabile: tieni premuto E e osserva i dati che emergono uno alla volta`:`Tieni premuto E per completare la scansione scientifica`,2),this.setScanBeam(t,s,this.scanProgress),s){if(i?this.ship.speed=Math.max(0,this.ship.speed-60*e):this.ship.speed=Math.min(this.ship.speed,this.state.maneuverSpeed()*.35),this.scanProgress=Math.min(1,this.scanProgress+e/qu),this.audio.setEngine(.2,!1,!0),this.scanFxTimer=Math.max(0,this.scanFxTimer-e),this.scanFxTimer<=0){this.scanFxTimer=.26;let e=t.mesh.position.clone();this.effects.sparks(e,9306056,4,16),this.effects.shockwave(e,.24,5629605)}let n=Math.min(this.scanParts.length,Math.floor(this.scanProgress*(this.scanParts.length+.5)));if(n>this.scanRevealed&&(this.scanRevealed=n,this.audio.sfx(`scan`),this.scanFxTimer=0),this.scanProgress>=1){this.scanProgress=1;let e=this.world.completeScan(t);if(e){let t=this.state.unlockScience(e.id);this.state.addResources({crystals:45,materials:12,data:3,samples:1}),this.scans+=1,this.audio.sfx(`scanDone`),this.hud.toast(`SCOPERTA: ${e.title}`,`good`,3.6),this.hud.toast(`+45 CRISTALLI · +12 MATERIALI · +3 DATI · +1 CAMPIONE`,`good`,3.4),this.say(`ORION`,t?`Analisi completata, comandante {name}. ${e.meaning||e.text}`:`Analisi completata. I dati confermano il record già presente, {name}.`,11,2),this.hud.bossBanner(`ANALISI SCIENTIFICA COMPLETATA`,2.6),this.hud.toast(`ORBITA MANTENUTA · R PER LASCIARE L'ORBITA`,`good`,3.6),this.setScanBeam(null,!1),this.scanReport={kind:e.kind,title:e.title,meaning:e.meaning||``,findings:[...this.scanParts],at:performance.now()},this.scanReportTimer=22}this.scanTarget=null,this.scanObject=null,this.ship.scanning=!1,this.scanHint=``,this.scanTitle=``,this.scanPhase=``,this.scanPrompt=!1}}else i||(this.scanProgress=Math.max(0,this.scanProgress-e*.55))}onAsteroidDestroyed(e){e.type!==`drone`&&(this.state.addResources({crystals:2,materials:1}),this.effects.explosion(e.mesh.position.clone(),.8,0xffb066),e.big&&this.hud.toast(`BERSAGLIO DISTRUTTO`,`good`,1.8))}updateStory(){let e=this.progress;this.zone.intro.forEach((t,n)=>{e>=t.at&&!this.firedIntro.has(n)&&(this.firedIntro.add(n),this.say(t.speaker,t.text,7,1))}),(this.zone.ambient||[]).forEach((t,n)=>{e>=t.at&&!this.ambientFired.has(n)&&(this.ambientFired.add(n),this.hazards.warning||this.hazards.droneContact?.phase,this.say(t.speaker,t.text,7,0))})}updateMidCheckpoint(){this.zoneIdx<0||this.midCheckpointDone||this.checkpointActive||this.world.checkpointFired||Math.min(1,this.ship.distance/this.zone.length)<.5||(this.midCheckpointDone=!0,this.state.data.hull=this.ship.hull,this.state.setMidCheckpoint(this.zoneIdx,this.ship.distance),this.ship.shield=Math.min(this.state.shieldMax(),this.ship.shield+20),this.audio.sfx(`checkpoint`),this.hud.toast(`CHECKPOINT INTERMEDIO · SALVATAGGIO AUTOMATICO`,`good`,3.2),this.hud.bossBanner(this.zone.midpoint?.name||`CHECKPOINT INTERMEDIO`,3),this.zone.midpoint&&this.say(`BASE DI CONTROLLO`,this.zone.midpoint.text,7,1))}updateNarrativeEvents(){let e=this.narrativeEvent;e&&(this.ship.distance/this.zone.length<e.at||this.fireNarrativeEvent())}fireNarrativeEvent(){let e=this.narrativeEvent;this.narrativeEvent=null,e&&!this.state.hasEvent(e.id)&&(this.state.markEventSeen(e.id),e.fragment&&this.state.addFragment({...e.fragment,zone:this.zone.name}),this.state.addDiary({kind:`event`,title:e.banner,text:e.line||`Evento narrativo registrato durante l'esplorazione.`,zone:this.zone.name}),this.hud.bossBanner(e.banner,3.2),this.say(`ORION`,e.line,7,2),this.audio.sfx(`comms`),e.lineAfter&&window.setTimeout(()=>{this.active&&!this.dead&&!this.paused&&this.say(`ORION`,e.lineAfter,5,1)},7200))}updateDroneTracking(){let e=this.hazards.droneContact;!e||!e.identified?this.droneAlerted=!1:e.phase===`pursuit`&&e.distance<170&&!this.droneAlerted?(this.droneAlerted=!0,this.say(`ORION`,`Il drone ha cambiato rotta. Sta puntando verso di noi: manovra evasiva consigliata, comandante.`,5,3),this.audio.sfx(`warning`)):(e.phase!==`pursuit`||e.distance>240)&&(this.droneAlerted=!1)}updateTutorial(){this.zoneIdx!==0||this.resumeDistance>80||[{t:2,action:`left`,text:`A / D per la manovra laterale. W / S per salire e scendere.`},{t:12,action:`accelerate`,text:`SHIFT attiva la modalità EMERGENZA e accelera. La crociera resta moderata.`},{t:24,action:`brake`,text:`Z passa alla modalità MANOVRA: velocità ridotta e controlli più precisi.`},{t:38,action:`boost`,text:`SPAZIO è la manovra evasiva: impulso breve, consuma energia.`},{t:54,action:`target`,text:`T aggancia il contatto più vicino. Il riquadro BERSAGLIO resta visibile; il radar è cliccabile anche con il mouse.`},{t:70,action:`approach`,text:`R avvicina e orbita attorno al bersaglio agganciato, qualunque corpo sia.`},{t:88,action:`scan`,text:`In orbita tieni premuto E per l'analisi; T cambia bersaglio senza interromperla.`},{t:106,action:`stabilize`,text:`Nelle anomalie tieni premuto Q: lo stabilizzatore consuma energia ma corregge la rotta.`},{t:124,action:`map`,text:`M apre la mappa dettagliata. F1 riapre questo manuale in ogni momento.`}].forEach((e,t)=>{this.zoneTime>=e.t&&!this.tutorialShown.has(t)&&(this.tutorialShown.add(t),this.hud.setTutorialAction(this.input.codesFor(e.action),e.text),setTimeout(()=>{this.active&&this.tutorialShown.has(t)&&this.hud.setTutorialAction([],null)},9e3))})}updateObjective(){if(this.repairActive)this.objective=`Riparazione scafo in corso — nave vulnerabile, comandi bloccati`;else if(this.hazards.salvage)this.objective=`Raggiungi il beacon di recupero prima che si spenga`;else if(this.ship.orbiting&&this.ship.approachTarget?.scanned)this.objective=`Analisi completata · orbita mantenuta — R per lasciare l'orbita`;else if(this.ship.orbiting&&this.ship.approachTarget?.sci)this.objective=`Orbita stabile · ${this.scanTitle||`corpo scientifico`} — tieni premuto E per scansionare`;else if(this.ship.orbiting){let e=this.targetLabel(this.ship.approachTarget);this.objective=`Orbita stabile · ${e.name} — R o impulso per uscire`}else if(this.ship.approachTarget){let e=this.targetLabel(this.ship.approachTarget);this.objective=`Avvicinamento assistito · ${e.name} — inserimento in orbita`}else this.objective=this.anomalyIntensity>.12?`Campo gravitazionale instabile — Q per stabilizzare`:this.world.station&&this.world.station.position.distanceTo(this.ship.pos)<620?`${this.zone.checkpoint.name} — R per l'attracco assistito`:this.scanTarget&&this.scanTarget.mesh.position.z>this.ship.pos.z+40&&this.scanTarget.mesh.position.distanceTo(this.ship.pos)>130?`Corpo scientifico superato — R per la manovra di recupero`:this.scanTarget?`Corpo scientifico prioritario — R per l'orbita, poi E per scansionare`:(this.world.scanTarget===null&&this.ship.distance>this.zone.length*.15&&(this.ship.distance,this.zone.length*.9),this.zone.objective)}onBolideSpawn(e){let t=e>1;this.hud.bossBanner(t?`SCIAME DI ${e} BOLIDI`:`BOLIDE IN AVVICINAMENTO`,3),this.hud.toast(t?`BOLIDI · ${e} CONTATTI · TRAIETTORIE INSTABILI`:`BOLIDE · TRAIETTORIA INSTABILE`,`danger`,3.4),this.say(`ORION`,t?`Allarme, comandante: ${e} bolidi incandescenti in rotta di collisione. Viaggiano insieme e correggono la traiettoria: non restare sulla stessa linea.`:`Comandante, bolide incandescente ad alta velocità. La traiettoria cambia: manovra evasiva, non tentare di calcolarla.`,6,3),this.audio.sfx(`warning`)}hazardEvent(e){switch(e){case`storm-start`:this.hud.toast(`TEMPESTA IN ARRIVO — 4 SECONDI`,`danger`,3),this.audio.sfx(`alarm`);break;case`storm-active`:this.hud.bossBanner(`TEMPESTA DI DETRITI`,2.6);break;case`storm-end`:this.hud.toast(`TEMPESTA SUPERATA`,`good`,2);break;case`anomaly-enter`:this.state.noteAnomaly(this.zoneIdx),this.hud.toast(`CAMPO GRAVITAZIONALE — CONTROLLI INSTABILI`,`danger`,2.6),this.say(`BASE DI CONTROLLO`,`Comandante, è entrata in un campo gravitazionale instabile. La traiettoria devia: tenga premuto Q per stabilizzare la nave.`,6,3);break;case`anomaly-exit`:this.hud.toast(`USCITA DAL CAMPO GRAVITAZIONALE`,`good`,2);break;case`drone-spawn`:this.say(`ORION`,`Comandante {name}, unità non identificata in avvicinamento. Non risponde ai protocolli. Sto analizzando la firma per identificarla.`,6,2);break;case`drone-identified`:this.state.noteDrone(this.zoneIdx),this.state.unlockScience(`drone`,{diary:!1}),this.say(`ORION`,`Drone sentinella identificato. Firma nota, ma senza insegne. Bersaglio prioritario: F cannone ionico, G carica nucleare. T per cambiare contatto.`,6,2),this.hud.bossBanner(`DRONE IDENTIFICATO`,2.6);break;case`drone-destroyed`:this.state.addResources({crystals:12,materials:6,data:2}),this.hud.toast(`DRONE NEUTRALIZZATO · +12 CRISTALLI · +6 MATERIALI`,`good`,2.8);break;case`drone-escape`:this.hud.toast(`IL DRONE HA PERSO LA TRACCIA`,`good`,2);break;case`giant-start`:this.say(`ORION`,`Corpo roccioso gigante frammentato davanti a noi. Cerchi un varco, {name}.`,6,2);break;case`salvage-start`:this.say(`ORION`,`Beacon di soccorso attivo, comandante {name}. Ha 22 secondi per raggiungerlo.`,6,2);break;case`salvage-success`:this.state.addResources({crystals:90,materials:35,data:6,samples:3}),this.state.addDiary({kind:`event`,title:`Beacon di recupero raggiunto`,text:`Risorse recuperate dal beacon di soccorso prima dello spegnimento.`,zone:this.zone.name}),this.hud.toast(`RECUPERO COMPLETATO · +90 CRISTALLI`,`good`,3.4),this.hud.bossBanner(`MISSIONE SECONDARIA COMPLETATA`,2.8),this.say(`BASE DI CONTROLLO`,`Recupero completato. Le risorse sono a bordo, comandante. Ottimo lavoro.`,4.5,1);break;case`salvage-fail`:this.hud.toast(`BEACON SPENTO — RECUPERO PERDUTO`,`warn`,2.6)}}reachCheckpoint(){if(this.checkpointActive)return;this.checkpointActive=!0,this.midCheckpointDone=!0,this.audio.sfx(`checkpoint`),this.audio.stopBeam(),this.weapons.ionActive=!1,this.weapons.beamGroup.visible=!1,this.effects.setScanBeam(null,null,0),this.hud.setScan(!1);let e=this.ship.hull/100;this.state.data.hull=this.ship.hull;let t=this.state.completeCheckpoint(this.zoneIdx,{integrity:e,scans:this.scans,avoided:this.avoided});this.state.addResources({crystals:55+this.zoneIdx*15,materials:20+this.zoneIdx*8,data:5,samples:2}),this.ship.refillAtCheckpoint(),this.state.clearMidCheckpoint(),this.engine.scene.fog.density=this.zone.palette.fogDensity,this.flushStats(),this.say(`BASE DI CONTROLLO`,`Checkpoint raggiunto, comandante {name}. Dati di volo trasmessi alla Terra. Scudo ed energia ripristinati; lo scafo resta danneggiato e va riparato manualmente.`,6,2);let n=this.zoneIdx>=J.length-1,r={zoneIdx:this.zoneIdx,zone:this.zone,stars:t,integrity:e,scans:this.scans,avoided:this.avoided,distance:this.ship.distance,time:this.zoneTime,isLast:n,summary:this.summary()};n?(this.state.finishCampaign(),this.hud.hide(),this.callbacks.onComplete?.(r)):(this.hud.hide(),this.callbacks.onCheckpoint?.(r))}continueFromCheckpoint(){this.zoneIdx>=J.length-1||(this.checkpointActive=!1,this.start(this.zoneIdx+1))}flushStats(){this.state.save()}summary(){return{nickname:this.state.nickname,zoneIdx:this.zoneIdx,zoneName:this.zone.name,progress:Math.round(this.missionProgress*100),distance:Math.round((this.zoneOffset(this.zoneIdx)+this.ship.distance)/100),integrity:Math.round(this.ship.hull),scans:this.scans,avoided:this.avoided,time:this.zoneTime,stars:this.state.zoneStars[this.zoneIdx]||0,resources:{...this.state.data.resources},science:this.state.data.science.length,logs:this.state.data.logs.length}}snapCamera(){let e=this.engine.camera;e.up.set(0,1,0),this.cockpit?(this.ship.cockpitPosition(e.position),e.lookAt(this.ship.pos.x,this.ship.pos.y+.6,this.ship.pos.z-90),e.fov=76):(e.position.set(this.ship.pos.x*.8,this.ship.pos.y+7.4,this.ship.pos.z+24.5),e.lookAt(this.ship.pos.x,this.ship.pos.y+1,this.ship.pos.z-60),e.fov=62),e.updateProjectionMatrix()}updateCamera(e){let t=this.engine.camera,n=this.ship,r;if(this.cockpit){let i=new H;n.cockpitPosition(i),t.position.lerp(i,Math.min(1,e*14)),t.up.set(0,1,0),t.lookAt(n.pos.x+n.vx*.12,n.pos.y+.5+n.vy*.1,n.pos.z-90),t.rotateZ(n.bank*.22),r=76}else{let i=this.anomalyIntensity||0,a=new H(n.pos.x*.82+Math.sin(performance.now()*.011)*i*3.1,n.pos.y+7.4+n.vy*.02+Math.cos(performance.now()*.013)*i*2.6,n.pos.z+24.5);t.position.lerp(a,Math.min(1,e*6.5)),t.up.set(0,1,0),t.lookAt(n.pos.x+n.vx*.09,n.pos.y+1+n.vy*.05,n.pos.z-60),r=62+(n.boosting?6:0)+Math.min(3,n.speed/this.state.maxSpeed()*3)}Math.abs(t.fov-r)>.05&&(t.fov+=(r-t.fov)*Math.min(1,e*4),t.updateProjectionMatrix())}cameraDrift(e){let t=this.engine.camera,n=this.ship,r=new H(n.pos.x*.9,n.pos.y+9,n.pos.z+32);t.position.lerp(r,Math.min(1,e*2)),t.lookAt(n.pos.x,n.pos.y,n.pos.z)}get stormActive(){return!!this.hazards.storm}},Xu=[`#2c3d58`,`#364a3f`,`#4a2c36`,`#1c2b45`,`#4e5259`,`#22343a`,`#3b3348`],Zu=[`#5fe7ff`,`#ff9a3c`,`#b27cff`,`#55e6a5`,`#ff5a6e`,`#f2f5ff`],Qu=[`#5fe7ff`,`#ffe0a8`,`#c39bff`,`#7dffc4`,`#ff8a96`,`#ffffff`],$u=class{constructor(e,t){this.state=e,this.onChange=t,this.canvas=document.getElementById(`hangar-canvas`),this.theta=.6,this.phi=.18,this.dist=36,this.autoSpin=!0,this.tab=`systems`,this.context=`menu`,this.ready=!1,this.drag=null,this.bindUI(),this.bindCanvas()}ensureInit(){if(this.ready)return;this.renderer=new Ol({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Ke,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.2,this.scene=new On,this.camera=new Ja(42,1.6,.5,300),this.camera.position.set(20,10,28),this.scene.add(new Ia(9029870,659996,1.15));let e=new $a(0xcfe9ff,3.2);e.position.set(12,16,14),this.scene.add(e);let t=new Xa(6285311,120,80);t.position.set(-14,4,-14),this.scene.add(t);let n=new Xa(0xff9a3c,80,70);n.position.set(14,-5,10),this.scene.add(n),this.model=Il(this.state.data.cosmetics),this.model.rotation.y=.5,this.scene.add(this.model);let r=new ei({color:2788264,transparent:!0,opacity:.28});for(let e=0;e<3;e+=1){let t=new G(new ta(17+e*3.4,.09,4,96),r);t.rotation.x=Math.PI/2,t.position.y=-7+e*.02,this.scene.add(t)}let i=new G(new Gi(16,48),new ei({color:669008,transparent:!0,opacity:.35}));i.rotation.x=-Math.PI/2,i.position.y=-7.1,this.scene.add(i);let a=new Sr,o=new Float32Array(2700);for(let e=0;e<900;e+=1){let t=90+Math.random()*120,n=Math.random()*Math.PI*2,r=Math.acos(2*Math.random()-1);o[e*3]=t*Math.sin(r)*Math.cos(n),o[e*3+1]=t*Math.cos(r),o[e*3+2]=t*Math.sin(r)*Math.sin(n)}a.setAttribute(`position`,new sr(o,3)),this.scene.add(new Ii(a,new ji({color:0x9fdcff,size:.7,transparent:!0,opacity:.75}))),this.ready=!0,this.resize()}bindCanvas(){if(!this.canvas)return;this.canvas.addEventListener(`pointerdown`,e=>{this.drag={x:e.clientX,y:e.clientY,theta:this.theta,phi:this.phi},this.autoSpin=!1,this.canvas.setPointerCapture(e.pointerId),this.canvas.style.cursor=`grabbing`}),this.canvas.addEventListener(`pointermove`,e=>{if(!this.drag)return;let t=e.clientX-this.drag.x,n=e.clientY-this.drag.y;this.theta=this.drag.theta+t*.008,this.phi=Math.max(-.5,Math.min(1.05,this.drag.phi+n*.006))});let e=()=>{this.drag=null,this.autoSpin=!0,this.canvas&&(this.canvas.style.cursor=`grab`)};this.canvas.addEventListener(`pointerup`,e),this.canvas.addEventListener(`pointercancel`,e),this.canvas.addEventListener(`wheel`,e=>{e.preventDefault(),this.dist=Math.max(20,Math.min(58,this.dist+e.deltaY*.02))},{passive:!1})}bindUI(){document.getElementById(`hangar-tabs`)?.addEventListener(`click`,e=>{let t=e.target.closest(`.tab`);t&&(this.tab=t.dataset.tab,document.querySelectorAll(`#hangar-tabs .tab`).forEach(e=>e.classList.toggle(`active`,e===t)),[`systems`,`armaments`,`livery`].forEach(e=>{document.getElementById(`pane-${e}`)?.classList.toggle(`hidden`,e!==this.tab)}))}),document.querySelector(`.hangar-side`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-upg]`);if(t){let e=t.dataset.upg;this.state.buyUpgrade(e)&&(this.onChange?.(`purchase`,e),this.refresh());return}let n=e.target.closest(`[data-color]`);if(n){let e=n.dataset.group;this.state.data.cosmetics[e]=n.dataset.color,this.state.save(),this.model?.userData.applyCosmetics?.(this.state.data.cosmetics),this.onChange?.(`livery`,e),this.refresh()}}),document.getElementById(`pane-livery`)?.addEventListener(`click`,()=>{})}open(e=`menu`){this.context=e,this.ensureInit(),this.model.userData.applyCosmetics?.(this.state.data.cosmetics),this.autoSpin=!0,this.tab=`systems`,document.querySelectorAll(`#hangar-tabs .tab`).forEach(e=>e.classList.toggle(`active`,e.dataset.tab===`systems`)),[`systems`,`armaments`,`livery`].forEach(e=>{document.getElementById(`pane-${e}`)?.classList.toggle(`hidden`,e!==`systems`)}),this.refresh(),requestAnimationFrame(()=>this.resize())}close(){this.drag=null}resize(){if(!this.ready||!this.canvas)return;let e=this.canvas.clientWidth||560,t=this.canvas.clientHeight||360;e!==0&&t!==0&&(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}render(e){if(!this.ready||!this.state)return;let t=this.canvas.clientWidth||560,n=this.canvas.clientHeight||360;(t!==this._rw||n!==this._rh)&&(this._rw=t,this._rh=n,this.resize()),this.autoSpin&&(this.theta+=e*.22),this.phi=Math.max(-.5,Math.min(1.05,this.phi));let r=this.dist;this.camera.position.set(Math.cos(this.theta)*Math.cos(this.phi)*r,Math.sin(this.phi)*r+3,Math.sin(this.theta)*Math.cos(this.phi)*r),this.camera.lookAt(0,1.2,0),this.model&&(this.model.rotation.z=Math.sin(performance.now()*6e-4)*.02,(this.model.userData.flames||[]).forEach((e,t)=>{e.scale.set(1,.9+Math.sin(performance.now()*.006+t)*.1,1)})),this.renderer.render(this.scene,this.camera)}refresh(){let e=this.state;this.renderStats(),this.renderUpgrades(),this.renderLivery();let t=e.data.resources,n=document.getElementById(`hangar-res`);n&&(n.innerHTML=`<span>CRISTALLI <b>${t.crystals}</b></span><span>MATERIALI <b>${t.materials}</b></span><span>DATI <b>${t.data}</b></span><span>CAMPIONI <b>${t.samples}</b></span>`),this.model?.userData.applyCosmetics?.(e.data.cosmetics)}renderStats(){let e=this.state,t=document.getElementById(`hangar-stats`);t&&(t.innerHTML=`
      <div>VELOCITÀ MAX <b>${(e.maxSpeed()*10).toFixed(0)} M/S</b></div>
      <div>SCUDO <b>${e.shieldMax().toFixed(0)}</b></div>
      <div>MANOVRA <b>${e.strafeMax().toFixed(0)}</b></div>
      <div>RADAR <b>${(e.radarRange()/100).toFixed(1)} KM</b></div>
      <div>IONICO <b>${e.ionDamage().toFixed(0)} DPS</b></div>
      <div>NUCLEARE <b>${e.nukeMax()} CARICHE</b></div>`)}renderUpgrades(){let e=(e,t)=>{let n=document.getElementById(t);n&&(n.innerHTML=e.map(e=>{let t=xu[e],n=this.state.level(e),r=this.state.nextCost(e),i=Array.from({length:t.max},(e,t)=>`<i class="${t<n?`on`:``}"></i>`).join(``),a=`MASSIMO`,o=!0;if(r){let e=this.state.canAfford(r);a=Object.entries(r).map(([e,t])=>`${e===`crystals`?`◈`:e===`materials`?`▰`:`⌬`} ${t}`).join(`  `),o=!e.ok}return`<div class="upg">
          <div class="upg-name">${t.name}</div>
          <div class="upg-level">LV ${n} / ${t.max}</div>
          <div class="upg-desc">${t.desc}</div>
          <div class="upg-track">${i}</div>
          <button data-upg="${e}" ${o?`disabled`:``}>${r?`POTENZIA · ${a}`:`LIVELLO MASSIMO`}</button>
        </div>`}).join(``))};e(Cu,`pane-systems`),e(Su,`pane-armaments`)}renderLivery(){let e=(e,t,n)=>{let r=document.getElementById(e);r&&(r.innerHTML=n.map(e=>`<button class="swatch ${this.state.data.cosmetics[t]===e?`active`:``}" data-group="${t}" data-color="${e}" style="background:${e}"></button>`).join(``))};e(`swatch-hull`,`hull`,Xu),e(`swatch-accent`,`accent`,Zu),e(`swatch-light`,`light`,Qu)}},ed=class{constructor(){this.canvas=document.getElementById(`map-canvas`),this.ctx=this.canvas?.getContext(`2d`)||null,this.payload=null,this.time=0}open(e){this.payload=e,this.time=0,requestAnimationFrame(()=>{this.resize(),this.draw()})}resize(){if(!this.canvas)return;let e=Math.min(window.devicePixelRatio||1,2),t=this.canvas.clientWidth||640,n=this.canvas.clientHeight||340;this.canvas.width=t*e,this.canvas.height=n*e,this.w=t,this.h=n,this.ctx?.setTransform(e,0,0,e,0,0)}draw(e=0){let t=this.ctx;if(!t||!this.payload)return;this.time+=e;let n=this.w||640,r=this.h||340,i=this.payload,a=Math.max(46,n*.08),o=r*.52,s=(n-a*2)/J.length;t.clearRect(0,0,n,r),t.strokeStyle=`rgba(95,231,255,0.06)`,t.lineWidth=1;for(let e=0;e<n;e+=32)t.beginPath(),t.moveTo(e,0),t.lineTo(e,r),t.stroke();for(let e=0;e<r;e+=32)t.beginPath(),t.moveTo(0,e),t.lineTo(n,e),t.stroke();for(let e=0;e<70;e+=1){let i=e*137.5%n,a=e*89.7%r;t.fillStyle=`rgba(190,225,255,${.12+e*7%10/40})`,t.fillRect(i,a,1.2,1.2)}let c=e=>({x:a+e*s,y:o+Math.sin(e*1.15-.4)*r*.15});t.strokeStyle=`rgba(95,231,255,0.18)`,t.lineWidth=14,t.lineCap=`round`,t.beginPath();for(let e=0;e<=J.length;e+=1){let n=c(e);e===0?t.moveTo(n.x,n.y):t.lineTo(n.x,n.y)}t.stroke(),J.forEach((e,n)=>{let r=c(n),a=c(n+1),o=n<i.checkpoint,l=n===i.zoneIdx;t.strokeStyle=o?`rgba(85,230,165,0.75)`:l?`rgba(74,140,255,0.85)`:`rgba(255,154,60,0.35)`,t.lineWidth=l?4:3,t.beginPath(),t.moveTo(r.x,r.y),t.lineTo(a.x,a.y),t.stroke(),t.save(),t.translate((r.x+a.x)/2,r.y-30),t.textAlign=`center`,t.font=`8px Consolas, monospace`,t.fillStyle=l?`rgba(215,236,255,0.95)`:`rgba(124,154,181,0.65)`;let u=e.name.length>18?`${e.name.slice(0,17)}…`:e.name;t.fillText(u,0,0),t.fillStyle=o?`rgba(85,230,165,0.8)`:l?`rgba(74,140,255,0.9)`:`rgba(255,154,60,0.55)`,t.fillText(`${n+1}`,0,12),t.restore(),n>=2&&n<=4&&(t.fillStyle=`rgba(255,77,94,0.09)`,t.beginPath(),t.ellipse((r.x+a.x)/2,r.y+6,s*.36,18,0,0,Math.PI*2),t.fill())});for(let e=0;e<=J.length;e+=1){let n=c(e),r=e<=i.checkpoint&&(e<i.zoneIdx||e<=i.checkpoint-1)&&e<=J.length,a=e===i.checkpoint;if(t.beginPath(),t.arc(n.x,n.y,e===0?8:10,0,Math.PI*2),t.fillStyle=e===0||r?`#55e6a5`:`rgba(255,154,60,0.25)`,t.fill(),t.strokeStyle=r?`#9dffd1`:`#ff9a3c`,t.lineWidth=2,t.stroke(),a&&(t.beginPath(),t.arc(n.x,n.y,15+Math.sin(this.time*3)*2,0,Math.PI*2),t.strokeStyle=`rgba(74,140,255,0.9)`,t.lineWidth=1.4,t.stroke()),e>0&&e<=J.length){t.fillStyle=`rgba(124,154,181,0.85)`,t.textAlign=`center`,t.font=`7px Consolas, monospace`;let r=J[e-1].checkpoint.name.split(`·`)[0].trim();t.fillText(r,n.x,n.y+26)}}let l=c(0);t.fillStyle=`rgba(255,140,90,0.85)`,t.beginPath(),t.arc(l.x-18,l.y-6,6,0,Math.PI*2),t.fill(),t.fillStyle=`rgba(255,154,60,0.9)`,t.font=`8px Consolas, monospace`,t.textAlign=`left`,t.fillText(`MARTE`,l.x-34,l.y+22);let u=c(J.length);if(t.strokeStyle=`rgba(178,124,255,0.9)`,t.lineWidth=2,t.beginPath(),t.arc(u.x,u.y,14,0,Math.PI*2),t.stroke(),t.fillStyle=`rgba(178,124,255,0.95)`,t.textAlign=`right`,t.fillText(`ORIGINE`,u.x+8,u.y+30),i.world&&i.world.pois){let e=c(i.zoneIdx),n=c(i.zoneIdx+1);i.world.pois.forEach(r=>{if(r.type===`checkpoint`||r.destroyed)return;let a=Math.min(.96,Math.max(.04,Math.abs(r.z)/i.world.length)),o=e.x+(n.x-e.x)*a,s=e.y+(n.y-e.y)*a,c=`#d8e8f5`,l=`POI`;r.type===`science`&&(c=`#55e6a5`,l=`SCIENZA`),r.type===`wreck`&&(c=`#d8e8f5`,l=`RELITTO`),r.type===`anomaly`&&(c=`#b27cff`,l=`ANOMALIA`),t.fillStyle=c,t.globalAlpha=r.discovered?1:.32,t.save(),t.translate(o,s-16),t.rotate(Math.PI/4),t.fillRect(-3,-3,6,6),t.restore(),t.globalAlpha=1,r.discovered&&(t.fillStyle=c,t.font=`7px Consolas, monospace`,t.textAlign=`center`,t.fillText(l,o,s-4))});let r=c(i.zoneIdx),a=c(i.zoneIdx+1);(i.world.obstacles||[]).filter(e=>e.alive&&e.big&&e.type!==`drone`).slice(0,12).forEach(e=>{let n=Math.min(.98,Math.max(.02,Math.abs(e.mesh.position.z)/i.world.length)),o=r.x+(a.x-r.x)*n,s=r.y+(a.y-r.y)*n;t.fillStyle=`rgba(255,154,60,0.85)`,t.beginPath(),t.arc(o,s-10,2.2,0,Math.PI*2),t.fill()}),i.hazards?.anomalies&&i.hazards.anomalies.forEach(e=>{let n=Math.min(.98,Math.max(.02,Math.abs(e.pos.z)/i.world.length)),o=r.x+(a.x-r.x)*n,s=r.y+(a.y-r.y)*n;t.strokeStyle=`rgba(178,124,255,0.8)`,t.lineWidth=1.2,t.beginPath(),t.arc(o,s-24,6,0,Math.PI*2),t.stroke()});let o=Math.min(1,Math.max(0,i.zoneProgress||0)),s=r.x+(a.x-r.x)*o,l=r.y+(a.y-r.y)*o;t.strokeStyle=`rgba(95,231,255,0.45)`,t.setLineDash([4,4]),t.beginPath(),t.moveTo(s,l),t.lineTo(a.x,a.y),t.stroke(),t.setLineDash([])}let d=Math.min(J.length-1,i.zoneIdx),f=c(d),p=c(d+1),m=Math.min(1,Math.max(0,i.zoneProgress)),h=f.x+(p.x-f.x)*m,g=f.y+(p.y-f.y)*m;t.save(),t.translate(h,g),t.shadowColor=`#5fe7ff`,t.shadowBlur=18,t.fillStyle=`#bfefff`,t.beginPath(),t.moveTo(0,-9),t.lineTo(7,7),t.lineTo(0,3),t.lineTo(-7,7),t.closePath(),t.fill(),t.restore(),t.strokeStyle=`rgba(95,231,255,0.65)`,t.lineWidth=1,t.beginPath(),t.arc(h,g,16+Math.sin(this.time*3)*2.5,0,Math.PI*2),t.stroke(),t.textAlign=`left`,t.font=`800 30px Consolas, monospace`,t.fillStyle=`rgba(95,231,255,0.9)`,t.fillText(`${Math.round(i.missionProgress*100)}%`,14,r-14),t.font=`8px Consolas, monospace`,t.fillStyle=`rgba(124,154,181,0.85)`,t.fillText(`ATTRAVERSAMENTO FASCIA`,14,r-30),Number.isFinite(i.distanceTraveled)&&(t.textAlign=`right`,t.fillStyle=`rgba(85,230,165,0.85)`,t.fillText(`PERCORSA ${(i.distanceTraveled/100).toFixed(0)} KM`,n-14,r-30),t.fillStyle=`rgba(255,154,60,0.85)`,t.fillText(`RIMANENTE ${(i.distanceRemaining/100).toFixed(0)} KM`,n-14,r-14),t.textAlign=`left`)}tick(e){this.payload&&this.draw(e)}},td=class{constructor(e){this.engine=e,this.renderer=e.renderer,this.scene=new On,this.scene.background=new W(132620),this.scene.fog=new Dn(264724,35e-5),this.camera=new Ja(55,16/9,1,14e3),this.dom={root:document.getElementById(`cinematic`),caption:document.getElementById(`cine-caption`),speaker:document.getElementById(`cine-speaker`),title:document.getElementById(`cine-title`),hint:document.getElementById(`cine-hint`),skip:document.getElementById(`cine-skip`)},this.active=!1,this.mode=null,this.beats=[],this.index=0,this.beatTime=0,this.t=0,this.waiting=!1,this.waitTimer=0,this.finished=!1,this.onDone=null,this.beatsElapsed=0,this.buildScene(),window.addEventListener(`resize`,()=>this.resize()),this.dom.root?.addEventListener(`click`,()=>{this.waiting&&this.finish()})}buildScene(){let e=(e=>{let t=e;return()=>(t=(t*1664525+0x3c6ef35f)%4294967296,t/4294967296)})(2167),t=new Sr,n=1500,r=new Float32Array(n*3);for(let t=0;t<n;t+=1){let n=3e3+e()*3e3,i=e()*Math.PI*2,a=Math.acos(2*e()-1);r[t*3]=n*Math.sin(a)*Math.cos(i),r[t*3+1]=n*Math.cos(a)*.7,r[t*3+2]=n*Math.sin(a)*Math.sin(i)}t.setAttribute(`position`,new sr(r,3)),this.scene.add(new Ii(t,new ji({color:0xcfe4ff,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:.9,depthWrite:!1}))),this.scene.add(new Ia(6262704,527378,1.1));let i=new $a(0xffe6c8,2.2);i.position.set(1200,900,600),this.scene.add(i);let a=new Xa(6285311,4e3,1400);a.position.set(0,100,-380),this.scene.add(a);let o=new Xa(0xb27cff,2600,1200);o.position.set(-200,-80,-520),this.scene.add(o),this.jupiter=new yn;let s=new G(new $i(1,48,32),this.engine.jupiterMesh.material);this.jupiter.add(s);let c=new qr(new Nr({map:this.engine.glowTex,color:0xffd9a8,transparent:!0,opacity:.4,depthWrite:!1,blending:2}));c.scale.set(3.2,3.2,1),this.jupiter.add(c),this.jupiter.scale.setScalar(760),this.jupiter.position.set(-1500,550,-3400),this.scene.add(this.jupiter),this.mars=new yn;let l=new G(new $i(1,40,28),this.engine.mars.children[0].material);this.mars.add(l);let u=new qr(new Nr({map:this.engine.glowTex,color:0xff9a6a,transparent:!0,opacity:.25,depthWrite:!1,blending:2}));u.scale.set(3,3,1),this.mars.add(u),this.mars.scale.setScalar(230),this.mars.position.set(320,-80,-1350),this.scene.add(this.mars),this.structure=new yn,this.structure.position.set(0,40,-520);let d=new fa({color:1717574,metalness:.92,roughness:.3,emissive:867410,emissiveIntensity:.9}),f=new ei({color:9433855,transparent:!0,opacity:.85,blending:2,depthWrite:!1}),p=new G(new ta(255,11,16,96),d);p.rotation.x=.22,p.rotation.y=.1,this.structure.add(p);let m=new G(new ta(255,1.6,8,96),f);m.rotation.copy(p.rotation),this.structure.add(m);let h=new G(new ta(180,5,12,80),d);h.rotation.set(.9,.2,.2),this.structure.add(h);let g=new G(new ta(180,1.1,8,80),f.clone());g.material.color.setHex(0xb27cff),g.rotation.copy(h.rotation),this.structure.add(g);for(let e=0;e<8;e+=1){let t=e/8*Math.PI*2,n=new G(new Ui(230,3,3),d);n.position.set(Math.cos(t)*125,Math.sin(t)*125,0),n.rotation.z=t,this.structure.add(n)}let _=new G(new Ui(34,300,34),new fa({color:726562,metalness:.9,roughness:.2,emissive:4926074,emissiveIntensity:.55}));this.structure.add(_);for(let e=0;e<7;e+=1){let t=new G(new Ui(36,2,36),f.clone());t.material.color.setHex(8382975),t.position.y=-120+e*40,this.structure.add(t)}this.core=new G(new $i(24,24,18),new ei({color:0xd8feff,transparent:!0,opacity:.95,blending:2,depthWrite:!1})),this.structure.add(this.core);let v=new qr(new Nr({map:this.engine.glowTex,color:0x9fefff,transparent:!0,opacity:.75,depthWrite:!1,blending:2}));v.scale.set(340,340,1),this.structure.add(v),this.coreGlow=v;for(let t=0;t<26;t+=1){let t=e()*Math.PI*2,n=300+e()*400,r=new G(new Xi(6+e()*16,1),new fa({color:6975096,roughness:.95,flatShading:!0}));r.position.set(Math.cos(t)*n,(e()-.5)*260,Math.sin(t)*n),r.rotation.set(e()*6,e()*6,e()*6),r.userData.spin=new H(e()*.2,e()*.2,e()*.2),this.structure.add(r)}this.scene.add(this.structure),this.ship=Il(Y.data.cosmetics),this.ship.scale.setScalar(1.6),this.ship.position.set(0,20,700),this.scene.add(this.ship),this.camPos=new H(60,60,900),this.camLook=new H(0,60,-520),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}resize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}startIntro(e,t){this.nickname=e,this.mode=`intro`,this.onDone=t,this.active=!0,this.finished=!1,this.waiting=!1,this.t=0,this.index=0,this.beatTime=0,this.beatsElapsed=0,this.structure.visible=!1,this.mars.visible=!0,this.jupiter.position.set(-1500,600,-3400),this.jupiter.scale.setScalar(700),this.ship.position.set(0,0,0),this.ship.rotation.set(0,0,0),this.ship.scale.setScalar(1.3),this.ship.userData.applyCosmetics?.(Y.data.cosmetics),this.beats=[{text:`A.D. 2167 · Stazione orbitale Ares, Marte.`,dur:4,cam:`introWide`},{text:`La Commissione Scientifica Interplanetaria ha autorizzato la missione A.F.-01.`,dur:4.4,cam:`introShip`},{speaker:`BASE DI CONTROLLO`,text:`Torre Ares a {name}: decollo autorizzato. Il segnale proviene dalla fascia degli asteroidi, oltre la portata dei nostri sensori.`,dur:5.6,cam:`introShip`},{text:`Una sorgente sconosciuta. Un solo pilota. Nessuna possibilità di soccorso.`,dur:4.6,cam:`introMars`},{speaker:`ORION · A.I. DI BORDO`,text:`Comandante {name}, sistemi nominali. La rotta è tracciata. La missione ha inizio.`,dur:4.8,cam:`introShip`}],this.showDom(),this.enterBeat(0)}startEnding(e,t,n={}){this.nickname=e,this.deepTruth=!!n.deep,this.extraBeats=Array.isArray(n.extraBeats)?n.extraBeats:[],this.mode=`ending`,this.onDone=t,this.active=!0,this.finished=!1,this.waiting=!1,this.t=0,this.index=0,this.beatTime=0,this.beatsElapsed=0,this.structure.visible=!0,this.mars.visible=!1,this.jupiter.position.set(-1700,620,-3600),this.jupiter.scale.setScalar(900),this.ship.position.set(0,20,760),this.ship.rotation.set(0,0,0),this.ship.scale.setScalar(1.7),this.ship.userData.applyCosmetics?.(Y.data.cosmetics),this.camera.position.set(60,80,960),this.camPos.set(60,80,960),this.camLook.set(0,60,-520);let r=(e,t,n=4.8)=>({text:e,cam:t,dur:n}),i=(e,t,n,r=5)=>({speaker:e,text:t,cam:n,dur:r});this.beats=this.deepTruth?[r(`Aveva ascoltato ogni registrazione. Ogni risposta portava a una domanda più grande.`,`orbit`,4.8),i(`ORION`,`Comandante {name}, lei ha visto ciò che gli altri non hanno voluto vedere. Il Faro non era una fine.`,`close`,5.2)]:[],this.beats.push(r(Nl.approach[0],`approach`,5.2),r(Nl.approach[1],`approach`,4.8),r(Nl.approach[2],`wide`,4.8),i(`BASE DI CONTROLLO`,`{name}... la struttura... risponda... vi prego...`,`structure`,5),r(Nl.discovery[0],`structure`,5.4),r(Nl.discovery[1],`orbit`,5.2),i(`ORION`,`Comandante {name}, non siamo soli. E il faro lo sapeva da molto tempo.`,`close`,5),r(Nl.story[0],`wide`,4.8),r(Nl.story[1],`orbit`,4.6),i(`ORION`,`"Non siamo i primi. Ma potremmo essere i primi a scegliere."`,`close`,5.2),r(Nl.story[3],`jupiter`,5.2),...this.extraBeats.map(e=>i(e.speaker||`ORION`,e.text,`close`,6.2)),r(Nl.finale[0],`structure`,4.6),r(Nl.finale[1],`last`,4.4)),this.showDom(),this.enterBeat(0)}showDom(){this.dom.root?.classList.remove(`hidden`),this.dom.title?.classList.add(`hidden`),this.dom.hint?.classList.add(`hidden`),this.dom.caption?.classList.remove(`show`),this.dom.speaker?.classList.remove(`show`),this.dom.skip&&(this.dom.skip.style.display=``),this.resize()}enterBeat(e){this.index=e,this.beatTime=0;let t=this.beats[e];if(!t)return this.showTitle();let n=!!t.speaker;this.dom.caption&&(this.dom.caption.textContent=n?``:kl(t.text,this.nickname),this.dom.caption.classList.toggle(`show`,!n)),this.dom.speaker&&(this.dom.speaker.textContent=n?kl(t.text,this.nickname):``,this.dom.speaker.classList.toggle(`show`,n))}nextBeat(){this.index+1>=this.beats.length?this.mode===`intro`?this.finish():this.showTitle():this.enterBeat(this.index+1)}showTitle(){this.waiting=!0,this.waitTimer=9,this.dom.caption?.classList.remove(`show`),this.dom.speaker?.classList.remove(`show`),this.dom.title?.classList.remove(`hidden`),this.dom.hint?.classList.remove(`hidden`),this.dom.skip&&(this.dom.skip.style.display=`none`),this.camera.position.set(180,120,420),this.camPos.set(180,120,420),this.camLook.set(0,40,-520)}finish(){if(this.finished)return;this.finished=!0,this.active=!1,this.waiting=!1,this.dom.root?.classList.add(`hidden`);let e=this.onDone;this.onDone=null,e?.()}skip(){this.active&&(this.mode===`intro`?this.finish():(this.beats=this.beats.slice(0,this.index+1),this.showTitle(),this.waitTimer=1.2))}update(e){if(!this.active)return;if(this.t+=e,this.beatsElapsed+=e,this.waiting){this.waitTimer-=e,this.updateScene(e,null),this.idleCamera(e),this.waitTimer<=0&&this.finish();return}let t=this.beats[this.index];t&&(this.beatTime+=e,this.beatTime>=t.dur&&this.nextBeat(),this.updateScene(e,t),this.updateCamera(e,t))}updateScene(e,t){if(this.mode===`intro`)this.ship.position.y=Math.sin(this.t*.6)*.7,this.ship.rotation.z=Math.sin(this.t*.35)*.05,this.ship.rotation.y=Math.sin(this.t*.2)*.1,this.mars.rotation.y+=e*.01;else{let t=Math.max(-140,760-this.t*48);this.ship.position.set(Math.sin(this.t*.25)*6,20+Math.sin(this.t*.4)*2,t),this.ship.rotation.y=Math.PI*.02*Math.sin(this.t*.3),this.ship.rotation.z=Math.sin(this.t*.35)*.04,this.structure.rotation.y+=e*.008,this.structure.rotation.z=Math.sin(this.t*.07)*.03,this.structure.children.forEach(t=>{t.userData.spin&&(t.rotation.x+=t.userData.spin.x*e,t.rotation.y+=t.userData.spin.y*e)}),this.core.scale.setScalar(1+Math.sin(this.t*1.4)*.06),this.coreGlow.material.opacity=.6+Math.sin(this.t*.9)*.15}(this.ship.userData.flames||[]).forEach((e,t)=>e.scale.set(1,.8+Math.sin(this.t*7+t)*.15,1))}updateCamera(e,t){let n=Math.min(1,this.beatTime/t.dur),r=this.ship.position,i,a;switch(t.cam){case`introWide`:i=new H(70,32,92),a=new H(0,4,-40);break;case`introShip`:i=new H(Math.cos(this.t*.25)*26,7+Math.sin(this.t*.4)*2,Math.sin(this.t*.25)*26),a=new H(0,2,0);break;case`introMars`:i=new H(-30,24,80),a=new H(150,10,-600);break;case`approach`:i=new H(r.x+90,r.y+42,r.z+210),a=new H(0,70,-520);break;case`structure`:i=new H(420-n*100,150+n*40,380),a=new H(0,60,-520);break;case`orbit`:{let e=.3+this.t*.07;i=new H(Math.cos(e)*620,180+Math.sin(this.t*.2)*40,-520+Math.sin(e)*620),a=new H(0,50,-520);break}case`wide`:i=new H(1e3,500,1100),a=new H(-200,140,-600);break;case`close`:i=new H(r.x-55,r.y+18,r.z+78),a=new H(0,60,-520);break;case`jupiter`:i=new H(500,260,200),a=new H(-1600,580,-3500);break;case`last`:i=new H(120,45,180),a=new H(0,60,-520);break;default:i=new H(180,120,420),a=new H(0,40,-520)}this.camPos.lerp(i,Math.min(1,e*1.5)),this.camLook.lerp(a,Math.min(1,e*1.6)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}idleCamera(e){let t=this.t*.04,n=new H(Math.cos(t)*560,170,-520+Math.sin(t)*560);this.camPos.lerp(n,Math.min(1,e*.4)),this.camLook.lerp(new H(0,50,-520),Math.min(1,e*.4)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}idle(e){this.t+=e,this.structure.visible&&(this.structure.rotation.y+=e*.008,this.core.scale.setScalar(1+Math.sin(this.t*1.4)*.06),(this.ship.userData.flames||[]).forEach((e,t)=>e.scale.set(1,.8+Math.sin(this.t*7+t)*.15,1)));let t=this.t*.035,n=new H(Math.cos(t)*520,190,-520+Math.sin(t)*520);this.camPos.lerp(n,Math.min(1,e*.5)),this.camLook.lerp(new H(0,60,-520),Math.min(1,e*.5)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}hold(){this.active=!1,this.waiting=!1,this.dom.root?.classList.add(`hidden`),this.structure.visible||(this.structure.visible=!0,this.mars.visible=!1,this.ship.position.set(0,20,120))}render(){this.renderer.setClearColor(132620,1),this.renderer.render(this.scene,this.camera)}},nd=(e,t,n)=>Math.max(t,Math.min(n,e)),rd=(e,t,n)=>e+(t-e)*n,id=jl.find(e=>e.id===`olivine`)||jl[0],ad=[{id:`flight`,title:`VOLO E ASSETTO`,objective:`Prova manovra laterale e quota, emergenza, manovra, impulso, scudo e stabilizzatore.`,hint:`A/D · W/S · SHIFT · Z · SPAZIO · X · Q`},{id:`collect`,title:`RACCOLTA RISORSE`,objective:`Raccogli 3 risorse pilotando tra i cristalli con i propulsori laterali.`,hint:`A/D e W/S per centrare i detriti utili`},{id:`contact`,title:`CONTATTO SCIENTIFICO`,objective:`Il corpo scientifico ha priorità di puntamento: premi R per avvicinarti e entrare in orbita.`,hint:`T seleziona · R avvicinamento e orbita`},{id:`scan`,title:`ORBITA E SCANSIONE`,objective:`Mantieni l'orbita e tieni premuto E: raggio verde e barra fino al 100%.`,hint:`E · raggio di scansione scientifica`},{id:`repair`,title:`RIPARAZIONE MANUALE`,objective:`Energia al 100%, poi H: 6,5 secondi vulnerabile, 6 cristalli + 10 materiali.`,hint:`H · nessuna cura automatica`},{id:`dock`,title:`ATTRAZZO ALLA STAZIONE`,objective:`Premi R e completa l'attracco assistito alla stazione di fine percorso.`,hint:`R · attracco assistito`}],od=class e{constructor(e,{getBindings:t,getProgress:n,onProgress:r,getRepairDuration:i}={}){this.canvas=e,this.ctx=e?e.getContext(`2d`):null,this.getBindings=t||(()=>({})),this.getProgress=n||(()=>[]),this.onProgress=r||(()=>{}),this.getRepairDuration=i||(()=>6.5),this.bindings=this.getBindings(),this.dom={checklist:document.getElementById(`sim-checklist`),gate:document.getElementById(`sim-gate`),gateTitle:document.getElementById(`sim-gate-title`),gateText:document.getElementById(`sim-gate-text`),gateBtn:document.getElementById(`sim-gate-btn`),mode:document.getElementById(`sim-mode`),speed:document.getElementById(`sim-speed`),attitude:document.getElementById(`sim-attitude`),last:document.getElementById(`sim-last`),progress:document.getElementById(`sim-progress`),fill:document.getElementById(`sim-progress-fill`),complete:document.getElementById(`sim-complete`),hull:document.getElementById(`sim-hull`),energy:document.getElementById(`sim-energy`),scan:document.getElementById(`sim-scan`),objective:document.getElementById(`sim-objective`),stageCount:document.getElementById(`sim-stage-count`),stageTitle:document.getElementById(`sim-stage-title`),stageObjective:document.getElementById(`sim-stage-objective`),stageDots:document.getElementById(`sim-stage-dots`)},this.visible=!1,this.running=!1,this.paused=!1,this.keys=new Set,this.tried=new Set(this.getProgress()),this.raf=0,this.last=0,this.time=0,this.width=0,this.height=0,this.chip={id:``,t:0},this.lastReadout={},this._onKeyDown=this.handleKeyDown.bind(this),this._onKeyUp=e=>this.keys.delete(e.code),this._onBlur=()=>this.keys.clear(),this._tick=this.tick.bind(this),this.resetState(),this.buildChecklist(),this.syncProgress(),this.syncStage(),this.renderGate()}buildChecklist(){let e=this.dom.checklist;e&&(e.innerHTML=Kl.map(e=>`
      <button class="sim-chip ${this.tried.has(e.id)?`tried`:``}" data-sim-action="${e.id}" title="Prova ${e.label.toLowerCase()}">
        <span class="sc-label">${e.label}</span>
        <span class="sc-touch">${e.touch}</span>
        <span class="sc-keys"><kbd data-sim-key="${e.id}"></kbd></span>
      </button>`).join(``),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-sim-action]`);t&&(this.start(),this.tryAction(t.dataset.simAction))}),this.syncKeys())}syncKeys(){this.dom.checklist&&Kl.forEach(e=>{let t=this.dom.checklist.querySelector(`[data-sim-key="${e.id}"]`);t&&(t.textContent=this.codesFor(e.id).map(Yl).join(`/`)||`—`)})}syncProgress(){let e=Kl.length,t=this.tried.size;this.dom.progress&&(this.dom.progress.textContent=`${t} / ${e}`),this.dom.fill&&(this.dom.fill.style.width=`${t/e*100}%`);let n=t===e||this.courseComplete;this.dom.complete?.classList.toggle(`on`,n),n&&this.dom.complete&&(this.dom.complete.textContent=t===e?`TUTTI I COMANDI PROVATI · ADDESTRAMENTO COMPLETATO`:`PERCORSO COMPLETATO · CONTINUA A PROVARE I COMANDI`)}syncChips(){this.dom.checklist&&Kl.forEach(e=>{let t=this.dom.checklist.querySelector(`[data-sim-action="${e.id}"]`);t&&t.classList.toggle(`active`,this.act(e.id))})}syncStage(){let e=ad[Math.min(this.stageIndex,ad.length-1)];e&&(this.dom.stageCount&&(this.dom.stageCount.textContent=this.courseComplete?`PERCORSO COMPLETATO`:`TAPPA ${this.stageIndex+1} / ${ad.length}`),this.dom.stageTitle&&(this.dom.stageTitle.textContent=this.courseComplete?`TUTTE LE TAPPE COMPLETATE`:e.title),this.dom.stageObjective&&(this.dom.stageObjective.textContent=this.courseComplete?`Hai provato volo, raccolta, orbita, scansione, riparazione e attracco.`:e.objective),this.dom.objective&&(this.dom.objective.textContent=this.courseComplete?`PERCORSO COMPLETATO`:e.objective),this.dom.stageDots&&(this.dom.stageDots.innerHTML=ad.map((e,t)=>`<i class="${this.courseComplete||t<this.stageIndex?`done`:t===this.stageIndex?`active`:``}" title="${e.title}"></i>`).join(``)))}renderGate(){let e=this.dom.gate;e&&(e.classList.toggle(`hidden`,this.running&&!this.paused),this.running&&this.paused?(this.dom.gateTitle&&(this.dom.gateTitle.textContent=`ADDESTRAMENTO IN PAUSA`),this.dom.gateText&&(this.dom.gateText.textContent=`Premi ${this.codesFor(`pause`).map(Yl).join(` o `)} per riprendere. Il tasto CHIUDI in alto esce dal manuale.`),this.dom.gateBtn&&(this.dom.gateBtn.textContent=`RIPRENDI IL PERCORSO`)):this.running||(this.dom.gateTitle&&(this.dom.gateTitle.textContent=`PERCORSO IN ATTESA`),this.dom.gateText&&(this.dom.gateText.textContent=`Sei tappe senza rischio per lo scafo: volo, raccolta, contatto scientifico, orbita e scansione, riparazione, attracco. Le meccaniche sono le stesse delle missioni.`),this.dom.gateBtn&&(this.dom.gateBtn.textContent=`AVVIA IL PERCORSO`)))}say(e){this.message=e,this.messageTime=2.8,this.dom.last&&(this.dom.last.textContent=e)}setBindings(e){this.bindings=e||this.getBindings(),this.syncKeys(),this.paused&&this.renderGate()}open(){this.visible=!0,this.keys.clear(),window.addEventListener(`keydown`,this._onKeyDown,!0),window.addEventListener(`keyup`,this._onKeyUp),window.addEventListener(`blur`,this._onBlur),this.resize(),this.renderGate(),this.syncStage(),this.last=performance.now(),this.raf||(this.raf=window.requestAnimationFrame(this._tick))}close(){this.visible=!1,this.running=!1,this.paused=!1,this.keys.clear(),this.chip={id:``,t:0},this.scanning=!1,window.removeEventListener(`keydown`,this._onKeyDown,!0),window.removeEventListener(`keyup`,this._onKeyUp),window.removeEventListener(`blur`,this._onBlur),this.raf&&window.cancelAnimationFrame(this.raf),this.raf=0,this.renderGate()}resize(){if(!this.canvas)return;let e=this.canvas.getBoundingClientRect();if(!e.width||!e.height)return;let t=Math.min(2,window.devicePixelRatio||1);this.width=Math.max(1,Math.round(e.width)),this.height=Math.max(1,Math.round(e.height)),this.canvas.width=Math.round(this.width*t),this.canvas.height=Math.round(this.height*t),this.ctx?.setTransform(t,0,0,t,0,0)}start(){this.visible||this.open(),(!this.courseStarted||this.courseComplete)&&this.resetState(),this.courseStarted=!0,this.running=!0,this.paused=!1,this.last=performance.now(),this.renderGate(),this.syncStage(),this.raf||(this.raf=window.requestAnimationFrame(this._tick))}togglePause(){this.running&&(this.paused=!this.paused,this.keys.clear(),this.paused?this.say(`ADDESTRAMENTO IN PAUSA`):this.say(`ADDESTRAMENTO RIPRESO`),this.renderGate())}reset(){this.tried.clear(),this.dom.checklist?.querySelectorAll(`.sim-chip`).forEach(e=>e.classList.remove(`tried`,`active`)),this.onProgress([]);let e=this.running;this.resetState(),this.running=e,this.paused=!1,this.courseStarted=e,this.syncProgress(),this.syncStage(),this.renderGate(),this.say(`PERCORSO AZZERATO · TAPPA 1`)}resetState(){this.speed=42,this.lateral=0,this.vertical=0,this.shipX=0,this.shipY=0,this.wobble=.5,this.shield=0,this.boost=0,this.hull=100,this.energy=100,this.crystals=20,this.materials=20,this.data=0,this.samples=0,this.scanning=!1,this.scanProgress=0,this.scanDone=0,this.repairTime=0,this.repairDuration=this.getRepairDuration(),this.repairActive=!1,this.assist=0,this.bolts=[],this.rings=[],this.ionCooldown=0,this.ringCooldown=0,this.flash=0,this.shake=0,this.cockpit=!1,this.mapOverlay=!1,this.helpOverlay=!1,this.message=``,this.messageTime=0,this.stageIndex=0,this.stageTime=0,this.stageDone=!1,this.stageHold=0,this.stageBanner=0,this.courseComplete=!1,this.courseStarted=!1,this.approachProgress=0,this.orbiting=!1,this.orbitAngle=0,this.selectedScience=!1,this.scanned=!1,this.stationApproach=0,this.docked=!1,this.pickups=[],this.collected=0,this.scanFx=0,this.lastReadout={},this.dom.complete?.classList.remove(`on`),this.stars=Array.from({length:110},()=>e.newStar(!0)),this.rocks=Array.from({length:7},()=>({x:Math.random()*2-1,y:(Math.random()*2-1)*.7,z:.35+Math.random()*.9,s:.4+Math.random()*1.1,rot:Math.random()*6.28,spin:(Math.random()-.5)*.6})),this.initStage(0)}initStage(e){this.stageIndex=Math.max(0,Math.min(ad.length-1,e)),this.stageTime=0,this.stageDone=!1,this.stageHold=0,this.stageBanner=2.6,this.scanning=!1;let t=ad[this.stageIndex];t.id===`flight`?(this.orbiting=!1,this.pickups=[],this.hull=100,this.energy=100):t.id===`collect`?(this.orbiting=!1,this.pickups=[{nx:-.62,ny:.55,type:`crystals`,phase:0,collected:!1},{nx:.55,ny:.35,type:`materials`,phase:1.2,collected:!1},{nx:-.15,ny:.72,type:`crystals`,phase:2.1,collected:!1},{nx:.25,ny:-.2,type:`data`,phase:3.3,collected:!1}],this.collected=0):t.id===`contact`?(this.approachProgress=0,this.orbiting=!1,this.orbitAngle=0,this.selectedScience=!1,this.scanned=!1,this.scanProgress=0):t.id===`scan`?(this.approachProgress=1,this.orbiting=!0,this.selectedScience=!0,this.orbitAngle=Math.PI*.5,this.scanned=!1,this.scanProgress=0,this.scanFx=0):t.id===`repair`?(this.orbiting=!1,this.hull=58,this.energy=100,this.repairActive=!1,this.repairTime=0,this.repairDuration=this.getRepairDuration()):t.id===`dock`&&(this.orbiting=!1,this.stationApproach=0,this.docked=!1),this.say(`TAPPA ${this.stageIndex+1} · ${t.title}`),this.syncStage(),this.syncProgress()}completeStage(e){this.stageDone||this.courseComplete||(this.stageDone=!0,this.stageHold=1.6,this.say(e||`TAPPA COMPLETATA`))}finishCourse(){this.courseComplete||(this.courseComplete=!0,this.stageDone=!1,this.stageHold=0,this.orbiting=!1,this.docked=!0,this.stageBanner=0,this.say(`PERCORSO COMPLETATO · TUTTE LE PROCEDURE DELLE MISSIONI PROVATE`),this.syncStage(),this.syncProgress())}static newStar(e){return{x:Math.random()*2-1,y:Math.random()*2-1,z:e?.15+Math.random()*.85:1}}codesFor(e){return this.bindings?.[e]||[]}act(e){return this.chip.id===e&&this.chip.t>0?!0:!this.running||this.paused?!1:this.codesFor(e).some(e=>this.keys.has(e))}mark(e){e&&!this.tried.has(e)&&(this.tried.add(e),this.dom.checklist?.querySelector(`[data-sim-action="${e}"]`)?.classList.add(`tried`),this.syncProgress(),this.onProgress([...this.tried]),this.tried.size===Kl.length&&this.say(`TUTTI I COMANDI PROVATI · ADDESTRAMENTO COMPLETATO`))}tryAction(e){this.chip={id:e,t:.6},this.mark(e),e===`pause`?this.togglePause():this.press(e)}handleKeyDown(e){if(!this.visible||!this.running)return;let t=e.target&&e.target.tagName;if(t===`INPUT`||t===`TEXTAREA`||t===`SELECT`)return;let n=Zl(this.bindings,e.code);n&&(e.preventDefault(),e.stopImmediatePropagation(),this.keys.has(e.code)||(this.keys.add(e.code),this.repairActive&&[`left`,`right`,`up`,`down`,`accelerate`,`brake`,`boost`,`shield`,`ion`,`stabilize`,`scan`,`approach`].includes(n)?this.say(`RIPARAZIONE IN CORSO · COMANDI DI VOLO BLOCCATI`):(this.mark(n),this.press(n))))}press(e){let t=ad[this.stageIndex]||ad[0];switch(e){case`boost`:this.boost=.6,this.say(`IMPULSO EVASIVO`);break;case`nuke`:this.flash=1,this.shake=1,this.say(`CARICA NUCLEARE · AREA LIBERA`);break;case`shield`:this.say(`SCUDO ATTIVO`);break;case`repair`:this.tryRepair();break;case`stabilize`:this.say(`STABILIZZATORE IN AZIONE`);break;case`approach`:t.id===`contact`?(this.selectedScience=!0,this.approachProgress=Math.max(.04,this.approachProgress),this.say(`AVVICINAMENTO ASSISTITO · BERSAGLIO SCIENTIFICO PRIORITARIO`)):t.id===`scan`?this.orbiting?(this.orbiting=!1,this.scanning=!1,this.say(`ORBITA ANNULLATA · R PER RIPRISTINARLA`)):(this.orbiting=!0,this.orbitAngle=Math.PI*.5,this.say(`ORBITA RIPRISTINATA · RAGGIO DI SICUREZZA`)):t.id===`dock`?this.docked||(this.stationApproach=Math.max(.04,this.stationApproach),this.say(`ATTRAZZO ASSISTITO · ALLINEAMENTO IN CORSO`)):(this.assist=2.2,this.say(`AVVICINAMENTO ASSISTITO · NESSUN BERSAGLIO IN ORBITA`));break;case`target`:t.id===`contact`||t.id===`scan`?(this.selectedScience=!0,this.say(`BERSAGLIO · ${id.title.toUpperCase()} SELEZIONATO`)):t.id===`dock`?this.say(`BERSAGLIO · STAZIONE SELEZIONATA`):this.say(`CONTATTO SELEZIONATO · NESSUN BERSAGLIO UTILE`);break;case`scan`:t.id===`scan`&&this.orbiting?this.say(`RAGGIO VERDE ATTIVO · TIENI PREMUTO E`):t.id===`scan`?this.say(`ORBITA ASSENTE · R PER RIPRISTINARE`):t.id===`contact`?this.say(`PRIMA ENTRA IN ORBITA CON R`):this.say(`NESSUN CORPO SCIENTIFICO IN ORBITA`);break;case`cockpit`:this.cockpit=!this.cockpit,this.say(this.cockpit?`VISUALE COCKPIT`:`VISUALE ESTERNA`);break;case`map`:this.mapOverlay=!this.mapOverlay,this.say(this.mapOverlay?`MAPPA DEL PERCORSO APERTA`:`MAPPA CHIUSA`);break;case`pause`:this.togglePause();break;case`help`:this.helpOverlay=!this.helpOverlay,this.say(this.helpOverlay?`RIFERIMENTO COMANDI`:`RIFERIMENTO CHIUSO`)}}tryRepair(){this.repairActive?this.say(`RIPARAZIONE GIÀ IN CORSO`):this.hull>=99.5?this.say(`SCAFO INTEGRO · NESSUNA RIPARAZIONE NECESSARIA`):this.energy<99.5?this.say(`ENERGIA AL ${Math.round(this.energy)}% · SERVE IL 100% PER RIPARARE`):this.crystals<6||this.materials<10?this.say(`RISORSE INSUFFICIENTI · SERVONO 6 CRISTALLI + 10 MATERIALI`):(this.crystals-=6,this.materials-=10,this.repairDuration=this.getRepairDuration(),this.repairTime=this.repairDuration,this.repairActive=!0,this.orbiting=!1,this.scanning=!1,this.say(`RIPARAZIONE AVVIATA · ${this.repairDuration.toFixed(1).replace(`.`,`,`)} S · NAVE VULNERABILE`))}tick(e){let t=Math.min(.05,(e-this.last)/1e3||.016);this.last=e,this.raf=0,this.visible&&(this.time+=t,this.running&&!this.paused?this.update(t):this.updateIdle(t),this.draw(),this.syncChips(),this.syncReadout(),this.raf=window.requestAnimationFrame(this._tick))}updateIdle(e){this.speed=rd(this.speed,24,e*1.5),this.shipX=Math.sin(this.time*.8)*.08,this.shipY=Math.sin(this.time*.55)*.06,this.wobble=rd(this.wobble,.18,e*.6),this.stageBanner=Math.max(0,this.stageBanner-e),this.messageTime>0&&(this.messageTime-=e),this.advanceScene(e,this.speed),this.advanceEffects(e)}update(e){this.chip.t>0&&(this.chip.t-=e),this.stageTime+=e,this.stageBanner=Math.max(0,this.stageBanner-e),this.messageTime>0&&(this.messageTime-=e);let t=this.repairActive,n=!t&&this.act(`left`),r=!t&&this.act(`right`),i=!t&&this.act(`up`),a=!t&&this.act(`down`);n&&this.mark(`left`),r&&this.mark(`right`),i&&this.mark(`up`),a&&this.mark(`down`),this.lateral=rd(this.lateral,!!r-+!!n,Math.min(1,e*5)),this.vertical=rd(this.vertical,!!i-+!!a,Math.min(1,e*5));let o=!t&&this.act(`accelerate`),s=!t&&this.act(`brake`);o&&this.mark(`accelerate`),s&&this.mark(`brake`),this.act(`boost`)&&this.mark(`boost`),this.boost=Math.max(0,this.boost-e);let c=o?68:s?20:42;this.repairActive&&(c=12),this.orbiting?c=0:this.approachProgress>0&&this.approachProgress<1?c=24:this.stationApproach>0&&!this.docked&&(c=22),this.speed=rd(this.speed,this.orbiting?0:c+this.boost*120,Math.min(1,e*2.4));let l=!t&&this.act(`shield`);l&&this.mark(`shield`),this.shield=rd(this.shield,+!!l,Math.min(1,e*6)),!t&&this.act(`stabilize`)?(this.mark(`stabilize`),this.wobble=Math.max(0,this.wobble-e*1.5)):this.wobble=Math.min(.6,this.wobble+e*.035),this.energy=Math.min(100,this.energy+(this.repairActive?0:5.5)*e),this.ionCooldown-=e,!t&&this.act(`ion`)&&this.ionCooldown<=0&&(this.mark(`ion`),this.bolts.push({x:0,y:-30,life:1.1}),this.ionCooldown=.16),this.act(`scan`)&&this.mark(`scan`),this.updateStage(e),this.orbiting&&!this.repairActive&&(this.orbitAngle+=e*.55),this.shipX=rd(this.shipX,this.lateral*.9,Math.min(1,e*4)),this.shipY=rd(this.shipY,this.vertical*.9,Math.min(1,e*4)),this.advanceScene(e,this.speed),this.advanceEffects(e),this.assist>0&&(this.assist=Math.max(0,this.assist-e))}updateStage(e){let t=ad[this.stageIndex];if(t){if(this.stageDone)this.stageHold-=e,this.stageHold<=0&&(this.stageIndex>=ad.length-1?this.finishCourse():this.initStage(this.stageIndex+1));else if(!this.courseComplete){if(t.id===`flight`)[`left`,`right`,`up`,`down`,`accelerate`,`brake`,`boost`,`shield`,`stabilize`].every(e=>this.tried.has(e))&&this.completeStage(`TAPPA 1 COMPLETATA · ASSETTO E SISTEMI IN LINEA`);else if(t.id===`collect`)for(let t of this.pickups){if(t.collected)continue;t.phase+=e*1.4;let n=t.nx-this.shipX,r=t.ny-this.shipY,i=Math.hypot(n,r);if(i<.38&&(t.nx+=(this.shipX-t.nx)*Math.min(1,e*2.2),t.ny+=(this.shipY-t.ny)*Math.min(1,e*2.2)),i<.2){t.collected=!0,this.collected+=1,t.type===`crystals`?this.crystals+=3:t.type===`materials`?this.materials+=3:t.type===`data`?this.data+=1:this.samples+=1,this.flash=Math.max(this.flash,.18);let e=t.type===`crystals`?`CRISTALLI`:t.type===`materials`?`MATERIALI`:t.type===`data`?`DATI`:`CAMPIONI`;this.say(`RACCOLTA · +3 ${e} · ${this.collected}/3`),this.collected>=3&&this.completeStage(`RACCOLTA COMPLETATA · RISORSE A BORDO`)}}else t.id===`contact`?this.approachProgress>0&&!this.orbiting&&(this.approachProgress=Math.min(1,this.approachProgress+e/1.6),this.approachProgress>=1&&(this.orbiting=!0,this.orbitAngle=Math.PI*.5,this.completeStage(`ORBITA STABILE · RAGGIO DI SICUREZZA MANTENUTO`))):t.id===`scan`?this.act(`scan`)&&this.orbiting?(this.scanning=!0,this.scanProgress=Math.min(1,this.scanProgress+e/8),this.scanFx=Math.max(0,this.scanFx-e),this.scanFx<=0&&(this.scanFx=.22,this.rings.push({r:24,a:.8,at:`body`})),this.scanProgress>=1&&(this.scanned=!0,this.scanning=!1,this.completeStage(`ANALISI COMPLETATA · DATI ARCHIVIATI`))):(this.scanning=!1,this.scanProgress=Math.max(0,this.scanProgress-e*.8)):t.id===`repair`?this.repairActive&&(this.repairTime=Math.max(0,this.repairTime-e),this.hull=Math.min(100,this.hull+46*(e/Math.max(.1,this.repairDuration))),this.repairTime<=0&&(this.repairActive=!1,this.hull=100,this.completeStage(`RIPARAZIONE COMPLETATA · SCAFO 100%`))):t.id===`dock`&&this.stationApproach>0&&!this.docked&&(this.stationApproach=Math.min(1,this.stationApproach+e/2.8),this.stationApproach>=1&&(this.docked=!0,this.completeStage(`ATTRAZZO COMPLETATO · PERCORSO TERMINATO`)))}}}advanceScene(t,n){for(let r of this.stars)r.z-=t*n*.006,r.z<=.05&&Object.assign(r,e.newStar(!1));for(let e of this.rocks)e.z-=t*n*.0038,e.rot+=e.spin*t,e.z<=.16&&(e.z=1.15,e.x=Math.random()*2-1,e.y=(Math.random()*2-1)*.7,e.s=.4+Math.random()*1.1)}advanceEffects(e){this.bolts.forEach(t=>{t.y-=e*420,t.life-=e}),this.bolts=this.bolts.filter(e=>e.life>0),this.rings.forEach(t=>{t.r+=e*90,t.a-=e*1.1}),this.rings=this.rings.filter(e=>e.a>0),this.flash=Math.max(0,this.flash-e*1.5),this.shake=Math.max(0,this.shake-e*2.4),this.messageTime>0&&(this.messageTime-=e)}syncReadout(){let e=this.repairActive?`RIPARAZIONE`:this.docked?`ATTRAZZO`:this.orbiting?`ORBITA`:this.approachProgress>0&&this.approachProgress<1?`AVVICINAMENTO`:this.act(`accelerate`)?`EMERGENZA`:this.act(`brake`)?`MANOVRA`:`CROCIERA`,t=`${Math.round(this.speed)} U/S`,n=this.wobble>.3?`INSTABILE · ANOMALIA`:this.wobble>.08?`CORREZIONE`:`STABILE`;this.lastReadout.mode!==e&&this.dom.mode&&(this.dom.mode.textContent=e,this.lastReadout.mode=e),this.lastReadout.speed!==t&&this.dom.speed&&(this.dom.speed.textContent=t,this.lastReadout.speed=t),this.lastReadout.attitude!==n&&this.dom.attitude&&(this.dom.attitude.textContent=n,this.lastReadout.attitude=n);let r=`${Math.round(this.hull)}%`,i=`${Math.round(this.energy)}%`,a=this.scanProgress>.01||this.stageIndex===3?`${Math.round(this.scanProgress*100)}%`:`—`;this.lastReadout.hull!==r&&this.dom.hull&&(this.dom.hull.textContent=r,this.lastReadout.hull=r),this.lastReadout.energy!==i&&this.dom.energy&&(this.dom.energy.textContent=i,this.lastReadout.energy=i),this.lastReadout.scan!==a&&this.dom.scan&&(this.dom.scan.textContent=a,this.lastReadout.scan=a)}orbitLayout(e,t){let n=nd(Math.min(e,t)*.16,24,50);return{cx:e/2,cy:t*.47,bodyR:n,rw:n*2.05,rh:n*1.04}}shipScreen(e,t){if(this.orbiting){let{cx:n,cy:r,rw:i,rh:a}=this.orbitLayout(e,t);return{x:n+Math.cos(this.orbitAngle)*i,y:r+Math.sin(this.orbitAngle)*a,tilt:.18,scale:nd(e/700,.45,.9),orbit:!0}}return{x:e/2+this.shipX*e*.14,y:t*.76-this.shipY*t*.12,tilt:this.lateral*.3+Math.sin(this.time*9)*this.wobble*.22,scale:nd(e/640,.55,1.15),orbit:!1}}draw(){let e=this.ctx,t=this.width,n=this.height;if(!e||!t||!n)return;e.save(),e.clearRect(0,0,t,n);let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#040a16`),r.addColorStop(.6,`#061222`),r.addColorStop(1,`#02060e`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=e.createRadialGradient(t*.78,n*.22,0,t*.78,n*.22,t*.5);i.addColorStop(0,`rgba(120, 70, 190, 0.2)`),i.addColorStop(1,`rgba(120, 70, 190, 0)`),e.fillStyle=i,e.fillRect(0,0,t,n);let a=e.createRadialGradient(t*.2,n*.85,0,t*.2,n*.85,t*.4);a.addColorStop(0,`rgba(30, 130, 170, 0.16)`),a.addColorStop(1,`rgba(30, 130, 170, 0)`),e.fillStyle=a,e.fillRect(0,0,t,n);let o=this.shake;if(e.translate((Math.random()-.5)*o*18,(Math.random()-.5)*o*18),this.drawStars(e,t,n),this.drawRocks(e,t,n),this.orbiting?this.drawOrbitScene(e,t,n):(this.stageIndex===1&&this.drawPickups(e,t,n),(this.stageIndex===2||this.stageIndex===3)&&this.drawScienceBody(e,t,n),(this.stageIndex===5||this.docked)&&this.drawStation(e,t,n),this.drawShip(e,t,n)),this.shield>.02){let r=this.shipScreen(t,n);e.save(),e.strokeStyle=`rgba(95, 231, 255, ${.45*this.shield})`,e.lineWidth=1.5,e.beginPath(),e.arc(r.x,r.y,52+Math.sin(this.time*8)*2,0,Math.PI*2),e.stroke(),e.strokeStyle=`rgba(95, 231, 255, ${.16*this.shield})`,e.beginPath(),e.arc(r.x,r.y,62,0,Math.PI*2),e.stroke(),e.restore()}this.drawEffects(e,t,n),this.cockpit&&this.drawCockpit(e,t,n),this.drawScanBar(e,t,n),this.drawRepairBar(e,t,n),this.mapOverlay&&this.drawMap(e,t,n),this.helpOverlay&&this.drawHelp(e,t,n),this.drawStageBanner(e,t,n),this.courseComplete&&this.drawCourseComplete(e,t,n),this.flash>0&&(e.fillStyle=`rgba(230, 250, 255, ${this.flash*.55})`,e.fillRect(0,0,t,n)),this.messageTime>0&&this.message&&(e.font=`9px monospace`,e.textAlign=`center`,e.fillStyle=`rgba(95, 231, 255, ${nd(this.messageTime,0,1)})`,e.fillText(this.message,t/2,n-10)),e.restore()}drawStars(e,t,n){e.save(),e.lineCap=`round`;for(let r of this.stars){let i=t/2+r.x/r.z*t*.42+Math.sin(this.time*1.3+r.y*6)*this.wobble*14,a=n*.46+r.y/r.z*n*.44+Math.cos(this.time*1.1+r.x*6)*this.wobble*12,o=r.z+.035+this.speed*7e-4,s=t/2+r.x/o*t*.42,c=n*.46+r.y/o*n*.44;i<-30||i>t+30||a<-30||a>n+30||(e.strokeStyle=`rgba(180, 232, 255, ${nd(1-r.z,.1,.9)*.8})`,e.lineWidth=nd(1.7*(1-r.z),.4,1.7),e.beginPath(),e.moveTo(i,a),e.lineTo(s,c),e.stroke())}e.restore()}drawRocks(e,t,n){for(let r of this.rocks){let i=t/2+r.x/r.z*t*.5,a=n*.46+r.y/r.z*n*.5,o=nd(r.s*24/r.z,3,110);if(i<-140||i>t+140||a<-140||a>n+140)continue;let s=nd(.65-r.z*.4,.12,.65);e.save(),e.translate(i,a),e.rotate(r.rot),e.beginPath();for(let t=0;t<8;t+=1){let n=t/8*Math.PI*2,i=o*(.72+(Math.sin(t*2.7+r.s*9)+1)/2*.42),a=Math.cos(n)*i,s=Math.sin(n)*i;t===0?e.moveTo(a,s):e.lineTo(a,s)}e.closePath(),e.fillStyle=`rgba(22, 32, 42, ${s})`,e.strokeStyle=`rgba(120, 150, 170, ${s})`,e.lineWidth=1,e.fill(),e.stroke(),e.restore()}}drawAsteroidBody(e,t,n,r,i=!1){e.save(),e.translate(t,n),e.rotate(this.time*.1);let a=e.createRadialGradient(0,0,r*.2,0,0,r*2.1);a.addColorStop(0,i?`rgba(85, 230, 165, 0.3)`:`rgba(120, 180, 210, 0.18)`),a.addColorStop(1,`rgba(85, 230, 165, 0)`),e.fillStyle=a,e.beginPath(),e.arc(0,0,r*2.1,0,Math.PI*2),e.fill(),e.beginPath();for(let t=0;t<11;t+=1){let n=t/11*Math.PI*2,i=r*(.8+(Math.sin(t*2.9+1.4)+1)/2*.28),a=Math.cos(n)*i,o=Math.sin(n)*i;t===0?e.moveTo(a,o):e.lineTo(a,o)}e.closePath();let o=e.createRadialGradient(-r*.3,-r*.3,r*.1,0,0,r);o.addColorStop(0,i?`#20443c`:`#263645`),o.addColorStop(1,i?`#0a1c1a`:`#0d1620`),e.fillStyle=o,e.strokeStyle=i?`rgba(125, 255, 200, 0.85)`:`rgba(140, 190, 210, 0.6)`,e.lineWidth=1.4,e.fill(),e.stroke(),e.strokeStyle=i?`rgba(85, 230, 165, 0.35)`:`rgba(150, 180, 195, 0.22)`,e.lineWidth=.8;for(let t=0;t<4;t+=1){let n=t*1.7+.4;e.beginPath(),e.arc(Math.cos(n)*r*.35,Math.sin(n)*r*.35,r*(.1+t*.035),0,Math.PI*2),e.stroke()}e.restore()}drawScienceBody(e,t,n){let r=this.approachProgress,i=t/2+(1-r)*t*.22,a=n*.38+(1-r)*n*.04,o=18+r*15;this.drawAsteroidBody(e,i,a,o,!0),e.save(),e.font=`7px monospace`,e.textAlign=`center`,e.fillStyle=`rgba(125, 255, 200, 0.9)`,e.fillText(`CORPO SCIENTIFICO`,i,a-o-22),e.fillStyle=`rgba(190, 225, 215, 0.85)`;let s=Math.round(rd(340,78,r));e.fillText(`${s} U · PRIORITÀ DI PUNTAMENTO`,i,a-o-11),e.strokeStyle=`rgba(85, 230, 165, 0.5)`,e.lineWidth=1,e.beginPath(),e.arc(i,a,o+7+Math.sin(this.time*3)*2,0,Math.PI*2),e.stroke(),e.restore()}drawOrbitScene(e,t,n){let{cx:r,cy:i,bodyR:a,rw:o,rh:s}=this.orbitLayout(t,n);this.drawAsteroidBody(e,r,i,a,!0),e.save(),e.strokeStyle=`rgba(85, 230, 165, 0.32)`,e.setLineDash([4,5]),e.lineWidth=1,e.beginPath(),e.ellipse(r,i,o,s,0,0,Math.PI*2),e.stroke(),e.setLineDash([]);let c=this.shipScreen(t,n);if(this.scanning){let t=e.createLinearGradient(c.x,c.y,r,i);t.addColorStop(0,`rgba(125, 255, 200, 0.95)`),t.addColorStop(1,`rgba(85, 230, 165, 0.25)`),e.strokeStyle=t,e.lineWidth=3.2,e.shadowColor=`rgba(85, 230, 165, 0.9)`,e.shadowBlur=18,e.beginPath(),e.moveTo(c.x,c.y),e.lineTo(r,i),e.stroke(),e.strokeStyle=`rgba(225, 255, 240, 0.85)`,e.lineWidth=1,e.beginPath(),e.moveTo(c.x,c.y),e.lineTo(r,i),e.stroke(),e.shadowBlur=0;for(let t=0;t<3;t+=1){let n=a+6+(this.time*26+t*12)%34;e.strokeStyle=`rgba(85, 230, 165, ${.5-t*.12})`,e.beginPath(),e.arc(r,i,n,0,Math.PI*2),e.stroke()}}e.font=`7px monospace`,e.textAlign=`center`,e.fillStyle=`rgba(125, 255, 200, 0.95)`,e.fillText(`CORPO SCIENTIFICO`,r,i-a-24),e.fillStyle=`rgba(215, 245, 235, 0.9)`,e.fillText(id.title.toUpperCase(),r,i-a-14),e.fillStyle=`rgba(140, 190, 180, 0.8)`,e.fillText(`ORBITA STABILE · RAGGIO DI SICUREZZA`,r,i+a+30),(this.scanProgress>.01||this.scanning)&&(e.font=`13px monospace`,e.fillStyle=`rgba(85, 230, 165, 0.95)`,e.fillText(`${Math.round(this.scanProgress*100)}%`,r,i+a+46)),e.restore(),this.drawShipShape(e,c.x,c.y,c.scale*.82,c.tilt)}drawPickups(e,t,n){for(let r of this.pickups){if(r.collected)continue;let i=t/2+r.nx*t*.14,a=n*.76-r.ny*n*.12+Math.sin(this.time*2+r.phase)*2,o=r.type===`crystals`?`#5fe7ff`:r.type===`materials`?`#ff9a3c`:r.type===`data`?`#b27cff`:`#55e6a5`;e.save(),e.translate(i,a),e.rotate(this.time*.9+r.phase),e.shadowColor=o,e.shadowBlur=12,e.strokeStyle=o,e.fillStyle=`rgba(6, 26, 36, 0.85)`,e.lineWidth=1.2,e.beginPath(),e.moveTo(0,-7),e.lineTo(6,0),e.lineTo(0,7),e.lineTo(-6,0),e.closePath(),e.fill(),e.stroke(),e.restore(),e.fillStyle=o,e.font=`6.5px monospace`,e.textAlign=`center`,e.fillText(r.type===`crystals`?`CRISTALLI`:r.type===`materials`?`MATERIALI`:r.type===`data`?`DATI`:`CAMPIONI`,i,a+18)}}drawStation(e,t,n){let r=this.stationApproach,i=.3+r*.7,a=t/2+(1-r)*t*.24,o=n*.34+r*n*.12,s=26*i;e.save(),e.translate(a,o),e.strokeStyle=`rgba(95, 231, 255, 0.75)`,e.lineWidth=2,e.beginPath(),e.arc(0,0,s,0,Math.PI*2),e.stroke(),e.strokeStyle=`rgba(95, 231, 255, 0.3)`,e.lineWidth=1,e.beginPath(),e.arc(0,0,s*.66,0,Math.PI*2),e.stroke();for(let t=0;t<4;t+=1){let n=t/4*Math.PI*2+this.time*.12;e.beginPath(),e.moveTo(Math.cos(n)*s*.25,Math.sin(n)*s*.25),e.lineTo(Math.cos(n)*s,Math.sin(n)*s),e.stroke(),e.fillStyle=`rgba(255, 154, 60, 0.9)`,e.beginPath(),e.arc(Math.cos(n)*s,Math.sin(n)*s,2.2,0,Math.PI*2),e.fill()}e.fillStyle=`rgba(12, 34, 52, 0.95)`,e.strokeStyle=`rgba(150, 236, 255, 0.9)`,e.beginPath(),e.arc(0,0,s*.28,0,Math.PI*2),e.fill(),e.stroke(),this.docked&&(e.strokeStyle=`rgba(85, 230, 165, 0.9)`,e.lineWidth=1.6,e.beginPath(),e.arc(0,0,s+8,0,Math.PI*2),e.stroke()),e.restore(),e.save(),e.font=`7px monospace`,e.textAlign=`center`,e.fillStyle=`rgba(150, 220, 245, 0.9)`,e.fillText(`STAZIONE ORBITALE ARES`,a,o-s-14),e.fillStyle=`rgba(190, 220, 235, 0.75)`,e.fillText(this.docked?`ATTRAZZO COMPLETATO`:`R · ATTRAZZO ASSISTITO`,a,o-s-4),e.restore()}drawShip(e,t,n){let r=this.shipScreen(t,n);this.drawShipShape(e,r.x,r.y,r.scale,r.tilt)}drawShipShape(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(i),e.scale(r,r);let a=8+this.speed*.22+this.boost*26,o=e.createLinearGradient(0,16,0,16+a);if(o.addColorStop(0,`rgba(255, 190, 90, 0.9)`),o.addColorStop(.5,`rgba(255, 120, 60, 0.45)`),o.addColorStop(1,`rgba(95, 231, 255, 0)`),e.fillStyle=o,e.beginPath(),e.moveTo(-7,15),e.lineTo(0,15+a),e.lineTo(7,15),e.closePath(),e.fill(),e.shadowColor=`rgba(95, 231, 255, 0.55)`,e.shadowBlur=14,e.beginPath(),e.moveTo(0,-24),e.lineTo(-7,-6),e.lineTo(-18,6),e.lineTo(-16,15),e.lineTo(-6,11),e.lineTo(0,16),e.lineTo(6,11),e.lineTo(16,15),e.lineTo(18,6),e.lineTo(7,-6),e.closePath(),e.fillStyle=`rgba(14, 32, 46, 0.95)`,e.strokeStyle=`rgba(150, 236, 255, 0.9)`,e.lineWidth=1.2,e.fill(),e.stroke(),e.shadowBlur=0,e.fillStyle=`rgba(95, 231, 255, 0.8)`,e.beginPath(),e.moveTo(0,-14),e.lineTo(-3,-3),e.lineTo(3,-3),e.closePath(),e.fill(),e.strokeStyle=`rgba(255, 154, 60, 0.75)`,e.beginPath(),e.moveTo(-13,8),e.lineTo(-7,10),e.moveTo(13,8),e.lineTo(7,10),e.stroke(),this.repairActive?(e.strokeStyle=`rgba(255, 120, 90, ${.5+Math.sin(this.time*8)*.25})`,e.beginPath(),e.arc(0,0,28,0,Math.PI*2),e.stroke()):this.wobble>.25&&(e.strokeStyle=`rgba(178, 124, 255, ${this.wobble*.5})`,e.beginPath(),e.arc(0,0,30+Math.sin(this.time*6)*4,.4,2.2),e.stroke()),e.restore(),this.repairActive){e.save(),e.strokeStyle=`rgba(255, 170, 110, 0.8)`,e.lineWidth=1;for(let r=0;r<5;r+=1){let i=this.time*4+r*1.3,a=14+r%2*4;e.beginPath(),e.moveTo(t+Math.cos(i)*a,n+Math.sin(i)*a),e.lineTo(t+Math.cos(i)*(a+9),n+Math.sin(i)*(a+9)),e.stroke()}e.restore()}}drawEffects(e,t,n){let r=this.shipScreen(t,n),{cx:i,cy:a}=this.orbitLayout(t,n);e.save();for(let t of this.bolts)e.strokeStyle=`rgba(120, 240, 255, ${nd(t.life,0,1)})`,e.lineWidth=2,e.beginPath(),e.moveTo(r.x+t.x,r.y+t.y),e.lineTo(r.x+t.x,r.y+t.y+16),e.stroke();for(let t of this.rings){let n=t.at===`body`?i:r.x,o=t.at===`body`?a:r.y;e.strokeStyle=`rgba(85, 230, 165, ${nd(t.a,0,1)*.7})`,e.lineWidth=1.2,e.beginPath(),e.arc(n,o,t.r,0,Math.PI*2),e.stroke()}e.restore()}drawRepairBar(e,t,n){if(!this.repairActive)return;let r=Math.min(220,t*.38),i=n-82,a=1-this.repairTime/Math.max(.1,this.repairDuration);e.save(),e.font=`7px monospace`,e.textAlign=`left`,e.fillStyle=`rgba(255, 154, 60, 0.9)`,e.fillText(`RIPARAZIONE SCAFO · ${Math.round(a*100)}% · COMANDI BLOCCATI`,14,i-6),e.strokeStyle=`rgba(255, 154, 60, 0.35)`,e.strokeRect(14,i,r,5),e.fillStyle=`rgba(255, 154, 60, 0.9)`,e.fillRect(15,i+1,(r-2)*a,3),e.fillStyle=`rgba(255, 200, 160, 0.8)`,e.fillText(`NAVE VULNERABILE · NESSUNA CURA AUTOMATICA`,14,i+15),e.restore()}drawScanBar(e,t,n){if(!(this.scanProgress>.01||this.stageIndex===2||this.stageIndex===3)||this.repairActive)return;let r=Math.min(230,t*.4),i=n-52,a=Math.round(this.scanProgress*100);e.save(),e.font=`7px monospace`,e.textAlign=`left`,e.fillStyle=`rgba(85, 230, 165, 0.85)`,e.fillText(`SCANSIONE SCIENTIFICA · ${a}%`,14,i-6),e.strokeStyle=`rgba(85, 230, 165, 0.35)`,e.strokeRect(14,i,r,5),e.fillStyle=this.scanning?`rgba(125, 255, 200, 0.95)`:`rgba(85, 230, 165, 0.75)`,e.fillRect(15,i+1,(r-2)*this.scanProgress,3),e.fillStyle=`rgba(180, 220, 210, 0.85)`;let o=this.orbiting?this.scanning?`RAGGIO VERDE ATTIVO`:`ORBITA STABILE · TIENI PREMUTO E`:`FUORI ORBITA · R PER AVVICINARTI`;e.fillText(`${id.title.toUpperCase()} · ${o}`,14,i+17),e.restore()}drawStageBanner(e,t,n){if(this.stageBanner<=0||this.courseComplete)return;let r=ad[this.stageIndex];if(!r)return;let i=nd(this.stageBanner,0,1),a=Math.min(330,t*.74),o=(t-a)/2;e.save(),e.globalAlpha=i,e.fillStyle=`rgba(4, 14, 24, 0.82)`,e.strokeStyle=`rgba(85, 230, 165, 0.45)`,e.fillRect(o,10,a,46),e.strokeRect(o,10,a,46),e.font=`8px monospace`,e.textAlign=`center`,e.fillStyle=`rgba(85, 230, 165, 0.95)`,e.fillText(`TAPPA ${this.stageIndex+1} / ${ad.length} · ${r.title}`,t/2,26),e.fillStyle=`rgba(205, 225, 220, 0.85)`,e.font=`7px monospace`;let s=r.objective.length>70?`${r.objective.slice(0,69)}…`:r.objective;e.fillText(s,t/2,39),e.fillStyle=`rgba(95, 231, 255, 0.75)`,e.fillText(r.hint,t/2,49),e.restore()}drawCourseComplete(e,t,n){let r=Math.min(360,t*.82),i=(t-r)/2,a=n/2-53;e.save(),e.fillStyle=`rgba(3, 14, 20, 0.92)`,e.strokeStyle=`rgba(85, 230, 165, 0.65)`,e.fillRect(i,a,r,106),e.strokeRect(i,a,r,106),e.textAlign=`center`,e.font=`12px monospace`,e.fillStyle=`rgba(125, 255, 200, 0.95)`,e.fillText(`PERCORSO COMPLETATO`,t/2,a+30),e.font=`8px monospace`,e.fillStyle=`rgba(215, 240, 235, 0.9)`,e.fillText(`6 / 6 TAPPE · MECCANICHE DELLE MISSIONI PROVATE`,t/2,a+50),e.fillStyle=`rgba(95, 231, 255, 0.8)`,e.fillText(`VOLO · RACCOLTA · ORBITA · SCANSIONE · RIPARAZIONE · ATTRAZZO`,t/2,a+68),e.fillStyle=`rgba(160, 190, 185, 0.75)`,e.fillText(`AZZERA IL PERCORSO PER RIPROVARE LE TAPPE`,t/2,a+86),e.restore()}drawCockpit(e,t,n){e.save(),e.strokeStyle=`rgba(95, 231, 255, 0.32)`,e.lineWidth=1.4,e.beginPath(),e.moveTo(0,n*.28),e.quadraticCurveTo(t*.18,n*.2,t*.28,0),e.moveTo(t,n*.28),e.quadraticCurveTo(t*.82,n*.2,t*.72,0),e.stroke(),e.strokeStyle=`rgba(95, 231, 255, 0.18)`,e.beginPath(),e.moveTo(0,n-26),e.quadraticCurveTo(t/2,n-58,t,n-26),e.stroke(),e.fillStyle=`rgba(95, 231, 255, 0.55)`,e.font=`7px monospace`,e.fillText(`A.F.-01 · COCKPIT`,14,n*.24),e.strokeStyle=`rgba(255, 154, 60, 0.4)`,e.beginPath(),e.arc(t/2,n*.46,Math.min(t,n)*.13,0,Math.PI*2),e.moveTo(t/2-16,n*.46),e.lineTo(t/2+16,n*.46),e.moveTo(t/2,n*.46-16),e.lineTo(t/2,n*.46+16),e.stroke(),e.restore()}drawMap(e,t,n){let r=Math.min(380,t*.86),i=Math.min(170,n-30),a=(t-r)/2,o=(n-i)/2;e.save(),e.fillStyle=`rgba(4, 14, 24, 0.94)`,e.strokeStyle=`rgba(95, 231, 255, 0.45)`,e.fillRect(a,o,r,i),e.strokeRect(a,o,r,i),e.font=`8px monospace`,e.textAlign=`left`,e.fillStyle=`rgba(95, 231, 255, 0.85)`,e.fillText(`PERCORSO DI ADDESTRAMENTO · SEI TAPPE`,a+10,o+15);let s=a+26,c=(r-52)/(ad.length-1),l=o+i*.52;e.strokeStyle=`rgba(95, 231, 255, 0.2)`,e.lineWidth=1,e.beginPath();for(let t=0;t<ad.length;t+=1){let n=s+c*t,r=l+Math.sin(t*1.1)*12;t===0?e.moveTo(n,r):e.lineTo(n,r)}e.stroke(),ad.forEach((t,n)=>{let r=s+c*n,i=l+Math.sin(n*1.1)*12,a=this.courseComplete||n<this.stageIndex,o=!this.courseComplete&&n===this.stageIndex;e.fillStyle=a?`rgba(85, 230, 165, 0.95)`:o?`rgba(95, 231, 255, 0.95)`:`rgba(120, 150, 170, 0.45)`,e.beginPath(),e.arc(r,i,o?5:3.6,0,Math.PI*2),e.fill(),o&&(e.strokeStyle=`rgba(95, 231, 255, 0.7)`,e.beginPath(),e.arc(r,i,9+Math.sin(this.time*3)*1.5,0,Math.PI*2),e.stroke()),e.font=`6px monospace`,e.textAlign=`center`,e.fillStyle=a?`rgba(150, 240, 205, 0.9)`:o?`rgba(190, 240, 255, 0.95)`:`rgba(140, 160, 175, 0.6)`;let u=t.title.length>11?t.title.slice(0,10):t.title;e.fillText(u,r,i+20)}),e.textAlign=`left`,e.fillStyle=`rgba(160, 190, 185, 0.8)`,e.fillText(`TAPPA ${Math.min(this.stageIndex+1,ad.length)} · ${ad[this.stageIndex].hint}`,a+10,o+i-10),e.restore()}drawHelp(e,t,n){let r=Math.min(390,t*.84),i=Math.min(n-22,264),a=(t-r)/2,o=(n-i)/2;e.save(),e.fillStyle=`rgba(3, 10, 18, 0.94)`,e.strokeStyle=`rgba(95, 231, 255, 0.5)`,e.fillRect(a,o,r,i),e.strokeRect(a,o,r,i),e.fillStyle=`rgba(95, 231, 255, 0.9)`,e.font=`8px monospace`,e.fillText(`RIFERIMENTO COMANDI · F1 PER CHIUDERE`,a+10,o+14);let s=(r-26)/2,c=Math.ceil(Kl.length/2),l=Math.min(12,(i-30)/Math.max(1,c));e.font=`7px monospace`,Kl.forEach((t,n)=>{let r=n<c?0:1,i=n%c,u=a+10+r*s,d=o+28+i*l,f=this.codesFor(t.id).map(Yl).join(`/`);e.fillStyle=`rgba(95, 231, 255, 0.85)`,e.fillText(f.slice(0,13),u,d),e.fillStyle=`rgba(150, 175, 190, 0.8)`;let p=t.label.length>24?`${t.label.slice(0,23)}…`:t.label;e.fillText(p,u+54,d)}),e.restore()}},sd=class{constructor(e){this.canvas=e,this.ctx=e?.getContext(`2d`)||null,this.w=0,this.h=0,this.dpr=1,this.resize()}resize(){if(!this.canvas)return;let e=this.canvas.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1),n=Math.max(80,Math.round(e.width||300)),r=Math.max(80,Math.round(e.height||300));(n!==this.w||r!==this.h||t!==this.dpr)&&(this.w=n,this.h=r,this.dpr=t,this.canvas.width=Math.round(n*t),this.canvas.height=Math.round(r*t))}draw(e,t=`professionale`,n=.35,r=0){if(!this.ctx)return;this.resize();let i=this.ctx,{w:a,h:o,dpr:s}=this;i.setTransform(s,0,0,s,0,0),i.clearRect(0,0,a,o);let c=a/2,l=o/2,u=Math.min(a,o)*.34,d=e,f=t===`incerto`,p=t===`enigmatico`,m=.5+Math.sin(d*1.6)*.5,h=f&&Math.sin(d*9.7)>.965?.45:1;f&&Math.random()<.012&&(r=Math.max(r,.7));let g=i.createRadialGradient(c,l,u*.4,c,l,u*2.1);g.addColorStop(0,`rgba(70, 200, 255, ${.3*h})`),g.addColorStop(.45,`rgba(40, 120, 255, ${.13*h})`),g.addColorStop(1,`rgba(10, 30, 70, 0)`),i.fillStyle=g,i.fillRect(0,0,a,o),i.save(),i.translate(c,l);for(let e=0;e<3;e+=1){let t=u*(1.16+e*.13),n=d*(.12+e*.05)+e*1.7;i.beginPath(),i.arc(0,0,t,n,n+Math.PI*(1.25-e*.15)),i.strokeStyle=`rgba(95, 231, 255, ${.34-e*.08})`,i.lineWidth=e===0?1.6:1,i.stroke();let r=n+Math.PI*(1.25-e*.15);i.beginPath(),i.arc(Math.cos(r)*t,Math.sin(r)*t,1.8+e*.4,0,Math.PI*2),i.fillStyle=`rgba(170, 246, 255, 0.85)`,i.fill()}i.restore(),i.save(),i.translate(c,l+Math.sin(d*.8)*u*.012);let _=i.createRadialGradient(0,0,u*.12,0,0,u);_.addColorStop(0,p?`#0a2a6e`:`#082448`),_.addColorStop(.35,p?`#1b55cf`:`#1257a8`),_.addColorStop(.72,p?`#4fd8ff`:`#2f9ed8`),_.addColorStop(1,`rgba(6, 18, 38, 0.95)`),i.beginPath(),i.ellipse(0,0,u,u*.92,0,0,Math.PI*2),i.fillStyle=_,i.fill(),i.globalAlpha=.55*h;for(let e=0;e<64;e+=1){let t=e/64*Math.PI*2+d*.045,n=u*(.3+e%5*.045),r=u*(.82+e%7*.017);i.beginPath(),i.moveTo(Math.cos(t)*n,Math.sin(t)*n*.92),i.lineTo(Math.cos(t)*r,Math.sin(t)*r*.92),i.strokeStyle=e%3==0?`rgba(150, 245, 255, 0.8)`:`rgba(55, 160, 220, 0.55)`,i.lineWidth=e%4==0?1.2:.6,i.stroke()}i.globalAlpha=1;let v=u*(.3+m*.025+n*.02);i.beginPath(),i.arc(0,0,v,0,Math.PI*2),i.fillStyle=`rgba(2, 8, 18, 0.94)`,i.fill(),i.strokeStyle=`rgba(95, 231, 255, 0.75)`,i.lineWidth=1.6,i.stroke(),i.beginPath(),i.arc(0,0,v*.58,0,Math.PI*2),i.strokeStyle=`rgba(95, 231, 255, 0.34)`,i.lineWidth=1,i.stroke();for(let e=0;e<18;e+=1){let t=e/18*Math.PI*2+d*.35;if(!((e+Math.floor(d*3))%5<2))continue;let n=v*1.12,r=v*(1.22+e*7%9*.014);i.beginPath(),i.moveTo(Math.cos(t)*n,Math.sin(t)*n),i.lineTo(Math.cos(t)*r,Math.sin(t)*r),i.strokeStyle=`rgba(150, 248, 255, ${.55+m*.35})`,i.lineWidth=1.8,i.stroke()}let y=i.createRadialGradient(0,0,0,0,0,v*.55);y.addColorStop(0,`rgba(230, 255, 255, 0.95)`),y.addColorStop(.35,`rgba(95, 231, 255, 0.75)`),y.addColorStop(1,`rgba(20, 80, 160, 0)`),i.beginPath(),i.arc(0,0,v*.55,0,Math.PI*2),i.fillStyle=y,i.fill(),i.beginPath(),i.ellipse(-u*.26,-u*.3,u*.2,u*.09,-.6,0,Math.PI*2),i.fillStyle=`rgba(220, 250, 255, 0.12)`,i.fill();for(let e=0;e<8;e+=1){let t=e/8*Math.PI*2+.3,n=u*1.34,r=Math.cos(t)*n,a=Math.sin(t)*n;i.fillStyle=e%2?`rgba(95, 231, 255, 0.65)`:`rgba(178, 124, 255, 0.55)`,i.fillRect(r-2,a-2,4,4),i.strokeStyle=`rgba(95, 231, 255, 0.22)`,i.lineWidth=.8,i.beginPath(),i.moveTo(r,a),i.lineTo(Math.cos(t)*u*1.18,Math.sin(t)*u*1.18),i.stroke()}if(r>.05){i.save(),i.globalAlpha=Math.min(.8,r);for(let e=0;e<5;e+=1){let t=-u+e/5*u*2+Math.sin(d*17+e)*8,n=(Math.sin(d*23+e*4)*.5+.5)*u*.18*r;i.fillStyle=e%2?`rgba(95, 231, 255, 0.30)`:`rgba(178, 124, 255, 0.24)`,i.fillRect(-u+n,t,u*2,2+e%3)}i.restore()}i.restore()}},cd=8.2,ld=class{constructor(e){this.engine=e,this.scene=new On,this.scene.background=new W(132620),this.scene.fog=new Dn(199188,.028),this.camera=new Ja(64,16/9,.1,220),this.camera.position.set(0,1.62,18),this.dom={root:document.getElementById(`briefing`),eye:document.getElementById(`orion-eye`),eyeWrap:document.getElementById(`brief-eye-wrap`),title:document.getElementById(`brief-title`),kicker:document.getElementById(`brief-kicker`),section:document.getElementById(`brief-section`),speaker:document.getElementById(`brief-speaker`),text:document.getElementById(`brief-text`),caption:document.getElementById(`brief-caption`),dots:document.getElementById(`brief-dots`),pause:document.getElementById(`brief-pause`),next:document.getElementById(`brief-next`),skip:document.getElementById(`brief-skip`),topSkip:document.getElementById(`brief-top-skip`),state:document.getElementById(`brief-state`)},this.eye=new sd(this.dom.eye),this.active=!1,this.phase=`idle`,this.paused=!1,this.chapter=1,this.beats=[],this.index=0,this.typed=0,this.beatTime=0,this.beatLimit=8,this.time=0,this.corridorTime=0,this.roomAngle=0,this.onDone=null,this.replay=!1,this.nickname=`COMANDANTE`,this.snapshot=null,this.buildCorridor(),this.bind(),window.addEventListener(`resize`,()=>this.resize())}buildCorridor(){let e=new fa({color:660511,metalness:.62,roughness:.55}),t=new fa({color:1189430,metalness:.78,roughness:.4}),n=new ei({color:6285311}),r=new ei({color:2788264,transparent:!0,opacity:.35});this.scene.add(new Ia(3107466,198412,.85));let i=new Xa(6285311,34,40,2);i.position.set(0,2.4,-4),this.scene.add(i);let a=new Xa(9433855,26,30,2);a.position.set(0,2.2,-25),this.scene.add(a);let o=new Xa(0xb27cff,20,26,2);o.position.set(0,2.4,-33),this.scene.add(o);let s=new G(new Ui(7,.24,52),e);s.position.set(0,-2.3,-8),this.scene.add(s);let c=new G(new Ui(7,.24,52),e);c.position.set(0,2.3,-8),this.scene.add(c);for(let i of[-1,1]){let a=new G(new Ui(.22,4.6,52),e);a.position.set(i*3.5,0,-8),this.scene.add(a);let o=new G(new Ui(.05,.06,46),n);o.position.set(i*3.38,1.55,-7),this.scene.add(o);let s=new G(new Ui(.05,.04,46),r);s.position.set(i*3.38,-1.7,-7),this.scene.add(s);for(let e=15;e>=-21;e-=3){let n=new G(new Ui(.16,4.3,.28),t);n.position.set(i*3.34,0,e),this.scene.add(n)}}for(let e=15;e>=-21;e-=3){let n=new G(new Ui(6.5,.14,.26),t);n.position.set(0,2.16,e),this.scene.add(n)}this.door=new yn,this.door.position.set(0,0,-24.5);let l=new G(new Ui(5.6,.45,.4),t);l.position.set(0,1.78,0),this.door.add(l);let u=new G(new Ui(5.6,.4,.4),t);u.position.set(0,-2,0),this.door.add(u);for(let e of[-1,1]){let n=new G(new Ui(.5,4.4,.4),t);n.position.set(e*2.55,0,0),this.door.add(n)}let d=new fa({color:1585732,metalness:.72,roughness:.35,emissive:664626,emissiveIntensity:.6});this.doorL=new G(new Ui(2.3,3.5,.16),d),this.doorL.position.set(-1.15,-.2,.18),this.door.add(this.doorL),this.doorR=new G(new Ui(2.3,3.5,.16),d),this.doorR.position.set(1.15,-.2,.18),this.door.add(this.doorR),this.doorSeam=new G(new Ui(.05,3.4,.3),new ei({color:6285311,transparent:!0,opacity:.9})),this.doorSeam.position.set(0,-.2,.26),this.door.add(this.doorSeam),this.scene.add(this.door);let f=new G(new Ui(14,.2,16),e);f.position.set(0,-2.3,-33),this.scene.add(f);let p=new G(new Ui(14,.2,16),e);p.position.set(0,2.6,-33),this.scene.add(p);for(let t of[-1,1]){let n=new G(new Ui(.22,5,16),e);n.position.set(t*7,0,-33),this.scene.add(n)}let m=new G(new Ui(14,5,.22),e);m.position.set(0,0,-41),this.scene.add(m);let h=new G(new Ki(2.4,2.9,1.1,32),t);h.position.set(0,-1.65,-32.5),this.scene.add(h);let g=new G(new Ki(2.5,2.5,.1,32),new ei({color:1194576}));g.position.set(0,-1.08,-32.5),this.scene.add(g),this.holoRing=new G(new ta(2.4,.035,8,64),new ei({color:6285311,transparent:!0,opacity:.72})),this.holoRing.position.set(0,.2,-33.5),this.holoRing.rotation.x=.12,this.scene.add(this.holoRing);let _=new G(new ta(1.8,.02,8,48),new ei({color:0xb27cff,transparent:!0,opacity:.4}));_.position.set(0,.2,-33.5),_.rotation.x=.6,this.holoRing.add(_);for(let e of[-1,1])for(let t=0;t<3;t+=1){let n=new G(new Ui(.08,1.2,2.2),new ei({color:t===1?2060178:863037,transparent:!0,opacity:.9}));n.position.set(e*6.82,.4+t*.1,-28-t*3),this.scene.add(n)}this.camPos=new H(0,1.62,18),this.lookAt=new H(0,1.5,-30)}bind(){this.dom.pause?.addEventListener(`click`,()=>this.togglePause()),this.dom.next?.addEventListener(`click`,()=>this.next()),this.dom.skip?.addEventListener(`click`,()=>this.finish()),this.dom.topSkip?.addEventListener(`click`,()=>this.finish()),this.dom.text?.addEventListener(`click`,()=>this.next())}resize(){this.active&&(this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.eye.resize())}start(e,t={}){this.chapter=Math.max(1,Math.min(6,e)),this.replay=!!t.replay,this.onDone=t.onDone||null,this.nickname=t.nickname||Y.nickname||`COMANDANTE`,this.snapshot=t.snapshot||nu(Y),this.beats=cu(this.chapter,this.snapshot),this.active=!0,this.phase=`corridor`,this.paused=!1,this.index=0,this.typed=0,this.beatTime=0,this.time=0,this.corridorTime=0,this.doorOpen=0,this.roomAngle=0,this.dom.root?.classList.remove(`hidden`),this.dom.root?.classList.remove(`paused`),this.dom.eyeWrap?.classList.add(`hidden`),this.dom.text.textContent=``,this.dom.speaker.textContent=``,this.dom.section.textContent=`RITORNO ALLA NAVE`,this.dom.kicker.textContent=`CAPITOLO ${String(this.chapter).padStart(2,`0`)} · BRIEFING DI FINE SETTORE`,this.dom.title.textContent=tu[this.chapter-1],this.dom.caption.textContent=`RITORNO ALLA NAVE`,this.dom.caption.classList.add(`show`),this.dom.state.textContent=`SEQUENZA IN PRIMA PERSONA · SALA DI COMANDO`,this.dom.dots.innerHTML=this.beats.map(()=>`<i></i>`).join(``),this.dom.pause.textContent=`PAUSA`,this.dom.skip&&(this.dom.skip.style.display=``),this.dom.next&&(this.dom.next.style.display=`none`),this.doorL.position.x=-1.15,this.doorR.position.x=1.15,this.doorSeam&&(this.doorSeam.visible=!0),this.camera.position.set(0,1.62,18),this.camera.lookAt(0,1.5,-30),this.resize()}corridorCaption(e){return e<.26?`RITORNO ALLA NAVE`:e<.52?`CORRIDOIO DI COMANDO`:e<.76?`ACCESSO ALLA SALA DI COMANDO`:`ORION · A.I. DI BORDO`}enterEye(){this.active&&(this.phase=`eye`,this.dom.caption.classList.remove(`show`),this.dom.eyeWrap.classList.remove(`hidden`),this.dom.section.textContent=`BRIEFING`,this.dom.state.textContent=`SOTTOTITOLI · NESSUNA VOCE REGISTRATA · ARCHIVIO DISPONIBILE`,this.dom.next&&(this.dom.next.style.display=``),this.enterBeat(0))}enterBeat(e){this.index=e;let t=this.beats[e];if(!t){this.finish();return}this.typed=0,this.beatTime=0;let n=kl(t.text,this.nickname);this.fullText=n;let r=n.split(/\s+/).filter(Boolean).length;this.beatLimit=Math.min(17,Math.max(5.2,2.8+r*.3)),this.dom.text.textContent=``,this.dom.speaker.textContent=t.speaker||`ORION`,this.dom.section.textContent=t.section||`BRIEFING`,this.dom.dots.querySelectorAll(`i`).forEach((t,n)=>{t.classList.toggle(`done`,n<e),t.classList.toggle(`active`,n===e)}),this.dom.text.classList.toggle(`dynamic`,!!t.dynamic)}next(){this.active&&!this.paused&&(this.phase===`corridor`?this.corridorTime=cd:this.typed<this.fullText.length?(this.typed=this.fullText.length,this.dom.text.textContent=this.fullText):this.index+1>=this.beats.length?this.finish():this.enterBeat(this.index+1))}togglePause(){this.active&&(this.paused=!this.paused,this.dom.root?.classList.toggle(`paused`,this.paused),this.dom.pause&&(this.dom.pause.textContent=this.paused?`RIPRENDI`:`PAUSA`),this.dom.state&&(this.dom.state.textContent=this.paused?`SEQUENZA IN PAUSA · NESSUN DATO PERSO`:`SOTTOTITOLI · NESSUNA VOCE REGISTRATA · ARCHIVIO DISPONIBILE`))}finish(){if(!this.active)return;this.active=!1,this.phase=`idle`,this.paused=!1,this.dom.root?.classList.add(`hidden`),this.dom.eyeWrap?.classList.add(`hidden`),this.dom.caption?.classList.remove(`show`),!this.replay&&this.chapter>=1&&(Y.saveBriefingTranscript(this.chapter,this.beats),Y.markBriefingSeen(this.chapter));let e=this.onDone;this.onDone=null,e?.()}cancel(){this.active=!1,this.phase=`idle`,this.paused=!1,this.onDone=null,this.dom.root?.classList.add(`hidden`),this.dom.eyeWrap?.classList.add(`hidden`),this.dom.caption?.classList.remove(`show`)}update(e){if(!this.active)return;if(this.time+=e,this.paused){this.eye.draw(this.time,$l(this.chapter),.12,.08);return}if(this.phase===`corridor`){this.corridorTime=Math.min(cd,this.corridorTime+e);let t=this.corridorTime/cd;this.updateCorridor(t,e),this.dom.caption.textContent=this.corridorCaption(t),t>=1&&this.enterEye();return}this.updateRoomCamera(e);let t=this.typed;this.typed=Math.min(this.fullText.length,this.typed+e*58),Math.floor(this.typed/3)!==Math.floor(t/3)&&(this.dom.text.textContent=this.fullText.slice(0,Math.floor(this.typed))),this.typed>=this.fullText.length&&(this.dom.text.textContent!==this.fullText&&(this.dom.text.textContent=this.fullText),this.beatTime+=e,this.beatTime>=this.beatLimit&&this.next());let n=$l(this.chapter)===`incerto`?.14:$l(this.chapter)===`enigmatico`?.08:0;this.eye.draw(this.time,$l(this.chapter),this.typed<this.fullText.length?.8:.3,n)}updateCorridor(e,t){let n=18-e*44;this.camera.position.set(Math.sin(e*9)*.05,1.6+Math.sin(e*24)*.018,n),this.camera.lookAt(0,1.45+Math.sin(e*6)*.03,-30);let r=Math.max(0,Math.min(1,(e-.56)/.26)),i=r*r*(3-2*r);this.doorL.position.x=-1.15-i*1.7,this.doorR.position.x=1.15+i*1.7,this.doorSeam&&(this.doorSeam.visible=i<.55),this.holoRing.rotation.z+=t*.35,this.holoRing.scale.setScalar(1+Math.sin(this.time*1.8)*.02)}updateRoomCamera(e){this.roomAngle+=e*.055;let t=this.roomAngle;this.camera.position.set(Math.sin(t)*3.1,1.7+Math.sin(this.time*.4)*.05,-26.5+Math.cos(t)*2.2),this.camera.lookAt(0,.25,-33.5)}render(){this.active&&(this.engine.renderer.setClearColor(132620,1),this.engine.renderer.render(this.scene,this.camera))}};function ud(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function dd(e){try{return new Date(e).toLocaleString(`it-IT`,{day:`2-digit`,month:`2-digit`,hour:`2-digit`,minute:`2-digit`})}catch{return`—`}}var fd=class{constructor({state:e,audio:t,onOpenMap:n,onReplayBriefing:r,onClose:i}){this.state=e,this.audio=t,this.onOpenMap=n||(()=>{}),this.onReplayBriefing=r||(()=>{}),this.onCloseCallback=i||(()=>{}),this.isOpen=!1,this.console=`map`,this.selection=null,this.time=0,this.snapshot=null,this.root=document.getElementById(`screen-command`),this.room=document.getElementById(`cc-room`),this.content=document.getElementById(`cc-content`),this.status=document.getElementById(`cc-status`),this.ghost=document.getElementById(`cc-ghost`),this.eye=new sd(document.getElementById(`cc-eye`)),this.room?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-console]`);t&&(this.select(t.dataset.console),this.audio?.sfx?.(`click`))}),this.content?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-cc-action]`);t&&this.handleAction(t.dataset.ccAction,t.dataset)}),window.addEventListener(`resize`,()=>{this.isOpen&&this.eye.resize()})}chapter(){return Math.max(1,Math.min(6,this.state.ensureNarrative().chapter||eu(this.state.data.checkpoint)))}open(){if(!this.root)return;this.isOpen=!0,this.snapshot=nu(this.state);let e=this.state.ensureNarrative();e.visits===0&&this.state.addDiary({kind:`command`,title:`Prima visita al centro di comando`,text:`Mappa stellare, archivio, terminale scientifico, diario e terminale Orion sono operativi.`,zone:J[Math.min(this.state.data.zone,J.length-1)]?.name}),e.visits=(e.visits||0)+1,this.state.save(),this.renderStatus(),this.renderConsoles(),this.select(this.selection?this.console:`map`),window.setTimeout(()=>this.eye.resize(),30)}close(){this.isOpen=!1,this.selection=null}renderStatus(){let e=this.chapter(),t=this.state.ensureNarrative(),n=e>=6;this.root?.classList.toggle(`cc-uncanny`,n),this.ghost?.classList.toggle(`hidden`,!n),this.status&&(this.status.innerHTML=n?`<span>CAPITOLO 06 · IL FARO</span><b class="cc-warn">UN PANNELLO CHE NON RICORDA DI AVER ATTIVATO È ACCESO</b><em>TERMINALE 02 · ACCESSO 03:47</em>`:`<span>CAPITOLO ${String(e).padStart(2,`0`)} · ${tu[e-1]}</span><b>${this.state.nickname}</b><em>${t.diary.length} voci nel diario · ${t.fragments.length} frammenti</em>`)}renderConsoles(){this.room?.querySelectorAll(`[data-console]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.console===this.console)})}select(e){this.console=e||`map`,this.selection=null,this.renderConsoles(),this.renderContent()}handleAction(e,t){switch(e){case`open-map`:this.onOpenMap();break;case`log`:this.selection={type:`log`,id:t.id},this.renderContent(),this.audio?.sfx?.(`comms`);break;case`science`:this.selection={type:`science`,id:t.id},this.renderContent();break;case`briefing`:this.selection={type:`briefing`,chapter:Number(t.chapter)},this.renderContent();break;case`question`:this.state.askOrion(t.id),this.selection={type:`answer`,id:t.id},this.renderContent(),this.audio?.sfx?.(`comms`);break;case`speak`:{let e=this.findLog(t.id);e&&this.audio?.speak?.(e.text,e.kind);break}case`replay`:this.onReplayBriefing(Number(t.chapter))}}findLog(e){return Ml.find(t=>t.id===e)||(this.state.ensureNarrative().fragments||[]).find(t=>t.id===e)||null}renderContent(){if(this.content)switch(this.snapshot=nu(this.state),this.renderStatus(),this.console){case`archive`:this.content.innerHTML=this.archiveHtml();break;case`science`:this.content.innerHTML=this.scienceHtml();break;case`diary`:this.content.innerHTML=this.diaryHtml();break;case`orion`:this.content.innerHTML=this.orionHtml();break;case`ghost`:this.content.innerHTML=this.ghostHtml();break;default:this.content.innerHTML=this.mapHtml()}}mapHtml(){let e=this.chapter(),t=this.state.data.checkpoint||0;return`
      <div class="cc-section-head"><span>MAPPA STELLARE</span><b>${t} / 6 CHECKPOINT</b></div>
      <p class="cc-note">Posizione, settori completati e destinazioni note. La mappa completa si apre nel visualizzatore di navigazione.</p>
      <div class="cc-sector-list">${J.map((n,r)=>{let i=r<t,a=r===e-1;return`<div class="cc-sector ${i?`done`:``} ${a?`current`:``} ${!i&&!a?`locked`:``}">
        <div class="cc-sector-num">${String(r+1).padStart(2,`0`)}</div>
        <div class="cc-sector-main">
          <b>${ud(n.name)}</b>
          <span>${ud(n.checkpoint.name)}</span>
        </div>
        <div class="cc-sector-state">${i?`COMPLETATO`:a?`IN CORSO`:`NON ESPLORATO`}</div>
      </div>`}).join(``)}</div>
      ${e>=6?`<div class="cc-uncanny-row">TRACCIA NON SPIEGATA · OLTRE GIOVE · FIRMA PIÙ RECENTE DEL FARO</div>`:``}
      <div class="cc-actions"><button class="btn primary" data-cc-action="open-map">APRI MAPPA COMPLETA</button></div>`}archiveHtml(){let e=this.state.data.logs||[],t=this.state.ensureNarrative().fragments||[],n=this.state.ensureNarrative().briefingsSeen||[],r=Ml.map(t=>{let n=e.includes(t.id);return`<button class="cc-row ${n?``:`locked`}" data-cc-action="log" data-id="${t.id}" ${n?``:`disabled`}>
        <span class="cc-row-kind">${n?ud(t.kind):`DATI NON ACQUISITI`}</span>
        <b>${n?ud(t.title):`— — —`}</b>
        <em>${n?`REGISTRAZIONE`:`BLOCCATA`}</em>
      </button>`}).join(``),i=t.length?t.map(e=>`<button class="cc-row" data-cc-action="log" data-id="${ud(e.id)}">
          <span class="cc-row-kind">${ud(e.kind)}</span>
          <b>${ud(e.title)}</b>
          <em>FRAMMENTO</em>
        </button>`).join(``):`<div class="cc-empty">Nessun frammento narrativo recuperato durante l'esplorazione.</div>`,a=tu.map((e,t)=>{let r=t+1,i=n.includes(r);return`<button class="cc-row ${i?``:`locked`}" data-cc-action="briefing" data-chapter="${r}" ${i?``:`disabled`}>
        <span class="cc-row-kind">CAPITOLO ${String(r).padStart(2,`0`)}</span>
        <b>${ud(e)}</b>
        <em>${i?`RIVEDI`:`NON ARCHIVIATO`}</em>
      </button>`}).join(``);return`
      <div class="cc-section-head"><span>ARCHIVIO</span><b>${e.length} / ${Ml.length} REGISTRAZIONI</b></div>
      <p class="cc-note">Registrazioni recuperate, frammenti e trascrizioni dei briefing. Ogni voce resta consultabile. I documenti non hanno un sistema separato: i contenuti testuali sono archiviati come registrazioni e frammenti.</p>
      <div class="cc-subhead">REGISTRAZIONI DI ESPLORATORI PRECEDENTI</div>
      <div class="cc-list">${r}${i}</div>
      <div class="cc-subhead">BRIEFING DI ORION · ARCHIVIO</div>
      <div class="cc-list">${a}</div>
      ${this.detailHtml()}`}scienceHtml(){let e=this.state.data.science||[],t=this.state.ensureNarrative(),n=jl.map(t=>{let n=e.includes(t.id);return`<button class="cc-row ${n?``:`locked`}" data-cc-action="science" data-id="${t.id}" ${n?``:`disabled`}>
        <span class="cc-row-kind">${n?ud(t.kind):`DATI NON ACQUISITI`}</span>
        <b>${n?ud(t.title):`— — —`}</b>
        <em>${n?`ANALISI`:`BLOCCATA`}</em>
      </button>`}).join(``);return`
      <div class="cc-section-head"><span>TERMINALE SCIENTIFICO</span><b>${e.length} / ${jl.length} SCOPERTE</b></div>
      <p class="cc-note">Scansioni, caratteristiche dei corpi e anomalie rilevate. Solo i dati realmente acquisiti sono visibili.</p>
      <div class="cc-science-stats">
        <div><span>ANOMALIE</span><b>${t.anomalies}</b></div>
        <div><span>DRONI</span><b>${t.drones}</b></div>
        <div><span>SCANSIONI</span><b>${this.state.data.stats?.scans||0}</b></div>
        <div><span>ORBITE</span><b>${t.orbits}</b></div>
        <div><span>FRAMMENTI</span><b>${t.fragments.length}</b></div>
      </div>
      <div class="cc-list">${n}</div>
      ${this.detailHtml()}`}diaryHtml(){let e=[...this.state.ensureNarrative().diary].reverse();this.chapter()>=6&&e.unshift({kind:`system`,title:`Modifica non attribuita al comandante`,text:`Registro 06 · accesso 03:47 · terminale 02. Firmatario: —`,zone:`IL FARO`,at:Date.now()});let t=e.length?e.map(e=>`<div class="cc-diary-row">
          <div class="cc-diary-meta"><span>${ud(yu[e.kind]||`EVENTO`)}</span><em>${dd(e.at)}</em></div>
          <b>${ud(e.title)}</b>
          ${e.text?`<p>${ud(e.text)}</p>`:``}
          <div class="cc-diary-zone">${ud(e.zone||`MISSIONE A.F.-01`)} · CAPITOLO ${String(e.chapter||1).padStart(2,`0`)}</div>
        </div>`).join(``):`<div class="cc-empty">Il diario è vuoto. Ogni scoperta, registrazione e checkpoint verrà annotato automaticamente.</div>`;return`
      <div class="cc-section-head"><span>DIARIO DI MISSIONE</span><b>${e.length} VOCI</b></div>
      <p class="cc-note">Cronologia degli eventi realmente vissuti. Gli eventi narrativi già conclusi non si ripetono al caricamento.</p>
      <div class="cc-diary">${t}</div>`}orionHtml(){let e=this.chapter(),t=this.state.ensureNarrative(),n=du(e).map(e=>{let n=t.questionsAsked.includes(e.id);return`<button class="cc-row cc-question ${n?`asked`:``}" data-cc-action="question" data-id="${e.id}">
        <span class="cc-row-kind">${n?`DOMANDA GIÀ POSTA`:`DISPONIBILE`}</span>
        <b>${ud(e.label)}</b>
        <em>${n?`RIVEDI`:`CHIEDI`}</em>
      </button>`}).join(``),r=e>=6?`<div class="cc-uncanny-row">DUE RISPOSTE SONO PIÙ BREVI DEL PREVISTO. I REGISTRI DI ORION NON SONO COMPLETI.</div>`:``;return`
      <div class="cc-section-head"><span>TERMINALE ORION</span><b>CAPITOLO ${String(e).padStart(2,`0`)}</b></div>
      <p class="cc-note">Dialogo a risposte predefinite e ramificate, diverse per capitolo. Non è un modello linguistico conversazionale e non funziona offline come tale.</p>
      <div class="cc-orion-state">
        <span>STATO</span><b>${e<=2?`PROFESSIONALE`:e<=4?`INCERTO`:`ENIGMATICO`}</b>
        <em>${t.questionsAsked.length} domande poste</em>
      </div>
      <div class="cc-list">${n}</div>
      ${r}
      ${this.detailHtml()}`}ghostHtml(){return`
      <div class="cc-section-head cc-warn"><span>TERMINALE 02</span><b>ACCESSO NON REGISTRATO</b></div>
      <p class="cc-note">Il terminale non compare nella planimetria della sala. La schermata mostra dati che il comandante non ricorda di aver richiesto.</p>
      <div class="cc-ghost-log">
        <div><span>03:47:12</span><b>RICHIESTA MAPPA · SETTORE 06</b><em>UTENTE: —</em></div>
        <div><span>03:47:14</span><b>APERTURA REGISTRO HELIOS-9</b><em>UTENTE: —</em></div>
        <div><span>03:47:19</span><b>TRACCIA AGGIUNTA · OLTRE GIOVE</b><em>UTENTE: —</em></div>
        <div><span>03:48:01</span><b>CHIUSURA SESSIONE</b><em>UTENTE: ORION</em></div>
      </div>
      <p class="cc-note">Nessuna azione è disponibile. Il registro non può essere modificato dal comandante.</p>`}detailHtml(){if(!this.selection)return``;let e=this.selection;if(e.type===`answer`){let t=du(this.chapter()).find(t=>t.id===e.id),n=fu(e.id,this.chapter());return!t||!n?`<div class="cc-detail"><div class="cc-empty">Risposta non disponibile per questo capitolo.</div></div>`:`<div class="cc-detail">
        <div class="cc-detail-head"><span>ORION · RISPOSTA CONTESTUALE</span><b>CAPITOLO ${String(n.chapter).padStart(2,`0`)}</b></div>
        <h4>${ud(t.label)}</h4>
        <p>${ud(kl(n.answer,this.state.nickname))}</p>
        <div class="cc-detail-foot">RISPOSTA PREDEFINITA · NESSUNA GENERAZIONE LIBERA</div>
      </div>`}if(e.type===`briefing`){let t=e.chapter,n=this.state.ensureNarrative().briefingsSeen.includes(t),r=this.state.ensureNarrative().transcripts?.[String(t)],i=Array.isArray(r)&&r.length?r:n?lu(t,this.snapshot):[],a=n?i.map(e=>`<p class="cc-line"><span>${ud(e.section)}</span>${ud(kl(e.text,this.state.nickname))}</p>`).join(``):`<div class="cc-empty">Briefing non ancora archiviato.</div>`;return`<div class="cc-detail">
        <div class="cc-detail-head"><span>TRASCRIZIONE · CAPITOLO ${String(t).padStart(2,`0`)}</span><b>${ud(tu[t-1])}</b></div>
        <div class="cc-transcript">${a}</div>
        ${n?`<div class="cc-actions"><button class="btn primary" data-cc-action="replay" data-chapter="${t}">RIVEDI IL BRIEFING</button></div>`:``}
      </div>`}if(e.type===`log`){let t=this.findLog(e.id),n=mu(e.id),r=this.state.data.logs||[],i=(this.state.ensureNarrative().fragments||[]).some(t=>t.id===e.id);if(!t)return``;let a=i?[]:hu(e.id,r);return`<div class="cc-detail">
        <div class="cc-detail-head"><span>${ud(t.kind)}</span><b>${i?`FRAMMENTO`:`REGISTRAZIONE`}</b></div>
        <h4>${ud(t.title)}</h4>
        <div class="cc-meta-grid">
          <div><span>MITTENTE</span><b>${ud(n.sender)}</b></div>
          <div><span>DATA</span><b>${ud(n.date)}</b></div>
          <div><span>PROVENIENZA</span><b>${ud(n.source)}</b></div>
        </div>
        <p>${ud(t.text)}</p>
        ${a.length?`<div class="cc-links"><span>COLLEGAMENTI</span>${a.map(e=>`<b class="${e.unlocked?``:`locked`}">${ud(e.title)}</b>`).join(``)}</div>`:``}
        <div class="cc-actions"><button class="btn" data-cc-action="speak" data-id="${ud(e.id)}">RIASCOLTA</button></div>
      </div>`}if(e.type===`science`){let t=jl.find(t=>t.id===e.id);return t?`<div class="cc-detail">
        <div class="cc-detail-head"><span>${ud(t.kind)}</span><b>DATI ACQUISITI</b></div>
        <h4>${ud(t.title)}</h4>
        <p>${ud(t.text)}</p>
        <p class="cc-meaning">SIGNIFICATO — ${ud(t.meaning)}</p>
      </div>`:``}return``}resize(){this.eye.resize()}update(e){if(!this.isOpen)return;this.time+=e;let t=this.chapter(),n=t>=6?.22:t>=3?.1:0;this.eye.draw(this.time,t<=2?`professionale`:t<=4?`incerto`:`enigmatico`,.35,n)}render(){}},pd=new Wl(document.getElementById(`scene`)),X=new Au(Y.data.settings),md=new ju(X),Z=new Yu({engine:pd,state:Y,input:Ou,audio:X,hud:md,callbacks:{onCheckpoint:e=>lf(e),onDeath:e=>uf(e),onComplete:e=>mf(e)}}),hd=new $u(Y,bf),gd=new ed,_d=new td(pd),vd=new ld(pd),yd=new fd({state:Y,audio:X,onOpenMap:()=>Af(`command`),onReplayBriefing:e=>pf(e),onClose:()=>_f()}),bd=new od(document.getElementById(`sim-canvas`),{getBindings:()=>Id(),getProgress:()=>Y.trainingTried(),onProgress:e=>Y.saveTrainingTried(e),getRepairDuration:()=>Y.repairDuration()}),Q=`boot`,xd=`menu`,Sd=`playing`,Cd=`menu`,wd=`pause`,Td=null,Ed=`menu`,Dd=`menu`,Od=!1,kd=null,$=e=>document.getElementById(e);function Ad(){document.querySelectorAll(`.screen`).forEach(e=>e.classList.remove(`active`))}function jd(e){Ad(),$(e)?.classList.add(`active`)}function Md(e,t=``){let n=[];for(let t=0;t<3;t+=1)n.push(`<span class="${t<e?``:`off`}">★</span>`);return`<span class="stars ${t}">${n.join(``)}</span>`}function Nd(e){let t=Math.max(0,Math.round(e)),n=Math.floor(t/60);return`${String(n).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function Pd(e){if(e!==`auto`)return e;let t=navigator.hardwareConcurrency||4;return window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches?t>=8?`medium`:`low`:t>=6?`high`:`medium`}var Fd=Ou.touchDevice;function Id(){return Xl(Y.data.settings.bindings)}function Ld(e,t,n,r=!1){if(!e)return;let i=new Map;Object.entries(n).forEach(([e,t])=>{t.forEach(t=>{i.has(t)||i.set(t,[]),i.get(t).push(e)})});let a=new Set(i.keys());e.innerHTML=t.map(e=>{let t=e.filter(e=>!r||a.has(e));return t.length?`<div class="mkb-row">${t.map(e=>{let t=i.get(e)||[],n=t.map(e=>Kl.find(t=>t.id===e)?.label||e).join(` · `);return`<kbd data-code="${e}" data-tut-code="${e}" class="${t.length?`bound`:``}" title="${n}">${Yl(e)}</kbd>`}).join(``)}</div>`:``}).join(``)}function Rd(){let e=Id(),t=$(`manual-keyboard`),n=$(`manual-touch`),r=$(`manual-controls`),i=Fd&&Ou.touchDevice;t?.classList.toggle(`hidden`,i),n?.classList.toggle(`hidden`,!i),Ld(t,ql,e),r.innerHTML=[...new Set(Kl.map(e=>e.group))].map(t=>`
    <div class="mc-group">
      <div class="mc-group-title">${t}</div>
      ${Kl.filter(e=>e.group===t).map(t=>`
        <div class="mc-control">
          <span>${t.label}</span>
          <b>${e[t.id].map(Yl).join(` / `)}${i?` · ${t.touch}`:``}</b>
        </div>`).join(``)}
    </div>`).join(``);let a=$(`manual-start`);if(a){let e=Dd===`playing`&&Z.active;a.textContent=Od?`INIZIA LA MISSIONE`:e?`RIPRENDI IL VOLO`:`TORNA AL MENU`,a.dataset.action=Od?`manual-start`:`close-manual`}let o=document.querySelector(`[data-action="manual-touch"]`);o&&(o.classList.toggle(`hidden`,!Ou.touchDevice),o.textContent=i?`VISTA TASTIERA`:`VISTA TOUCH`),bd.setBindings(e),bd.resize()}function zd(e=`playing`,t=!1){Dd=e,Od=t,Z.active&&!t&&Z.setPaused(!0),md.hide(),$(`touch`)?.classList.add(`hidden`),Rd(),jd(`screen-manual`),Q=`manual`,bd.open(),X.sfx(`ui`)}function Bd(){bd.close(),Od?(Od=!1,Zd()):Dd===`pause`?sf():Dd===`checkpoint`?(Q=`checkpoint`,jd(`screen-checkpoint`)):Dd===`playing`&&Z.active?(Ad(),md.show(),Q=`playing`,Z.setPaused(!1)):Zd()}function Vd(){let e=$(`tutorial-keys`);e&&Ld(e,ql,Id(),!0)}function Hd(){let e=$(`keybindings`);if(!e)return;let t=Id();e.innerHTML=Kl.map(e=>`
    <div class="kb-row ${kd===e.id?`capturing`:``}">
      <span>${e.label}</span>
      <div class="kb-keys">${t[e.id].map(e=>`<kbd>${Yl(e)}</kbd>`).join(``)}</div>
      <button class="mini-btn" data-bind="${e.id}">${kd===e.id?`PREMI UN TASTO…`:`MODIFICA`}</button>
    </div>`).join(``)}function Ud(e){kd=e,Ou.enabled=!1,Hd()}function Wd(e){let t=kd;if(kd=null,Ou.enabled=!0,!t)return;if(e===`Escape`){Hd();return}if(e.startsWith(`Control`)){X.sfx(`error`),Hd();return}let n=Id(),r=n[t][0];for(let[i,a]of Object.entries(n)){if(i===t)continue;let n=a.indexOf(e);n>=0&&(r?a[n]=r:a.splice(n,1))}n[t]=[e,...n[t].filter(t=>t!==e)].slice(0,2),Y.data.settings.bindings=Xl(n),Y.save(),Ou.setBindings(n),Hd(),Rd(),Vd(),X.sfx(`click`)}var Gd=null;function Kd(){return window.matchMedia?.(`(display-mode: standalone)`)?.matches||navigator.standalone===!0}function qd(){$(`install-app`)?.classList.toggle(`hidden`,Kd())}function Jd(){if(Gd){let e=Gd;Gd=null,e.prompt(),e.userChoice?.then(e=>{e?.outcome===`accepted`&&qd()})}else Ff(`INSTALLA ASTEROID FRONTIER`,/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1?`Tocca il pulsante Condividi di Safari, poi scegli "Aggiungi a Home" per installare il gioco come app.`:`Apri il menu del browser e scegli "Installa app" (Chrome/Edge) oppure "Aggiungi alla schermata Home" per installare il gioco.`)}window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),Gd=e,qd()}),window.addEventListener(`appinstalled`,()=>{Gd=null,$(`install-app`)?.classList.add(`hidden`)});function Yd(){qd(),`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`,{scope:`./`}).catch(()=>{})})}function Xd(){Yd(),pd.setQuality(Pd(Y.data.settings.quality)),Z.world.setQuality(Pd(Y.data.settings.quality)),X.applyVolumes(Y.data.settings),Ou.setBindings(Y.data.settings.bindings),Vd(),Qd(),af(),window.setTimeout(()=>Zd(),2050),requestAnimationFrame(Bf)}function Zd(){bd.close(),Q=`menu`,kd=null,Ou.enabled=!0,Od=!1,vd.cancel(),yd.close(),Z.active&&Z.stop(),Z.hideWorld(),md.hide(),$(`touch`)?.classList.add(`hidden`),$(`modal`)?.classList.add(`hidden`),$(`cinematic`)?.classList.add(`hidden`),Ad(),pd.showMenuScene(!0),pd.menuActive=!0,pd.scene.fog.color.setHex(264726),pd.scene.fog.density=35e-5,pd.setMenuCosmetics(Y.data.cosmetics),pd.mars.visible=!1,jd(`screen-menu`),Qd(),X.setMusicMode(`menu`),X.setEngine(0,!1,!1)}function Qd(){let e=Y.data,t=Y.hasProgress,n=J[Math.min(e.zone,J.length-1)];$(`menu-nickname`).textContent=Y.nickname,$(`menu-zone`).textContent=t?n.name:`NON INIZIATA`,$(`menu-progress`).textContent=`${Math.round(Math.min(6,e.checkpoint)/6*100)}%`,$(`menu-progress-fill`).style.width=`${Math.min(6,e.checkpoint)/6*100}%`,$(`menu-checkpoint`).textContent=`${e.checkpoint} / 6`,$(`menu-crystals`).textContent=e.resources.crystals,$(`menu-data`).textContent=e.resources.data,$(`menu-continue-info`).textContent=t?`CP ${e.checkpoint} / 6`:`—`,$(`menu-note`).textContent=t?e.chapter1Complete?`Capitolo 1 completato. Il segnale continua oltre Giove.`:`Missione in corso · settore ${n.name} · ${e.science.length} scoperte archiviate.`:`Nessun salvataggio. Avvia una nuova missione per iniziare.`;let r=document.querySelector(`[data-action="continue"]`);r&&(r.disabled=!t),$(`credits-nickname`).textContent=Y.nickname}function $d(){Q=`menu`,jd(`screen-nickname`);let e=$(`nickname-input`);e.value=Y.nickname===`COMANDANTE`?``:Y.nickname,$(`nickname-hint`).classList.remove(`error`),$(`nickname-hint`).textContent=`2–14 caratteri · lettere, numeri, trattino, underscore`,window.setTimeout(()=>e.focus(),120),X.setMusicMode(`menu`)}function ef(){let e=($(`nickname-input`).value||``).trim().toUpperCase();/^[A-Z0-9_-]{2,14}$/.test(e)?(Y.startMission(e),Qd(),Y.data.manualSeen?tf(e):zd(`prelaunch`,!0)):($(`nickname-hint`).classList.add(`error`),$(`nickname-hint`).textContent=`Nominativo non valido: usa 2–14 caratteri tra lettere, numeri, - e _.`,$(`nickname-input`).focus(),X.sfx(`error`))}function tf(e=Y.nickname){bd.close(),Y.data.manualSeen=!0,Y.save(),Z.active&&Z.stop(),Ad(),md.hide(),$(`touch`)?.classList.add(`hidden`),Q=`cinematic`,X.init(),X.applyVolumes(Y.data.settings),X.setMusicMode(`menu`),X.setEngine(0,!1,!1),_d.startIntro(e,()=>of(0))}function nf(){if(!Y.hasProgress){$d();return}let e=Math.min(6,Y.data.checkpoint);e===6&&!Y.hasBriefing(6)?ff(6,()=>Mf(null)):e>0&&!Y.hasBriefing(e)?ff(e,()=>of(Y.resumeZone())):of(Y.resumeZone())}function rf(){Q=`menu`,af(),jd(`screen-chapters`)}function af(){let e=$(`chapters-list`);e&&(e.innerHTML=J.map((e,t)=>{let n=Y.isZoneUnlocked(t),r=Y.data.zoneStars[t]||0;return`<div class="chapter ${n?``:`locked`}" data-zone="${t}">
      <div class="ch-num">SETTORE ${String(t+1).padStart(2,`0`)}</div>
      <div>
        <div class="ch-name">${e.title.toUpperCase()}</div>
        <div class="ch-desc">${e.tagline}</div>
      </div>
      <div class="ch-foot"><span>${(e.length/100).toFixed(0)} KM</span>${Md(r)}</div>
      ${n?``:`<span class="lock">BLOCCATO</span>`}
    </div>`}).join(``))}function of(e){vd.cancel(),yd.close(),Y.ensureNarrative().chapter=Math.max(1,Math.min(6,e+1)),Y.save(),Q=`playing`,Ad(),$(`modal`)?.classList.add(`hidden`),$(`cinematic`)?.classList.add(`hidden`),pd.menuActive=!1,pd.menuGroup.visible=!1,pd.mars.visible=!!J[e]?.mars,Z.start(e);let t=Pd(Y.data.settings.quality);Z.world.setQuality(t),X.init(),X.applyVolumes(Y.data.settings),X.setMusicMode(`ambient`),X.sfx(`checkpoint`)}function sf(){Z.active?(Q=`paused`,Z.setPaused(!0),md.hide(),jd(`screen-pause`),$(`touch`)?.classList.add(`hidden`),$(`pause-info`).innerHTML=`
    PILOTA <b>${Y.nickname}</b><br>
    SETTORE <b>${Z.zone.name}</b><br>
    AVANZAMENTO <b>${Math.round(Z.missionProgress*100)}%</b><br>
    TEMPO <b>${Nd(Z.zoneTime)}</b><br>
    INTEGRITÀ <b>${Math.round(Z.ship.hull)}%</b>`,X.sfx(`ui`)):Zd()}function cf(e){e&&Q===`playing`?sf():!e&&Q===`paused`&&(Ad(),md.show(),Q=`playing`,Z.setPaused(!1),X.sfx(`ui`))}function lf(e){Td=e,Y.ensureNarrative().chapter=Math.min(6,e.zoneIdx+1),Y.save(),Q=`checkpoint`,Z.setPaused(!0),md.hide(),$(`touch`)?.classList.add(`hidden`),$(`cp-kicker`).textContent=`CHECKPOINT ${String(e.zoneIdx+1).padStart(2,`0`)} RAGGIUNTO`,$(`cp-title`).textContent=e.zone.checkpoint.name,$(`cp-text`).textContent=kl(e.zone.checkpoint.text,Y.nickname),$(`cp-stars`).innerHTML=Md(e.stars),$(`cp-stats`).innerHTML=`
    <div><span>INTEGRITÀ SCAFO</span><b>${Math.round(e.integrity*100)}%</b></div>
    <div><span>SCANSIONI</span><b>${e.scans}</b></div>
    <div><span>ASTEROIDI EVITATI</span><b>${e.avoided}</b></div>
    <div><span>TEMPO SETTORE</span><b>${Nd(e.time)}</b></div>
    <div><span>DISTANZA</span><b>${(e.distance/100).toFixed(1)} KM</b></div>
    <div><span>MISSIONE</span><b>${Math.round((e.zoneIdx+1)/6*100)}%</b></div>`;let t=(e.zoneIdx+1)/6*100;$(`cp-progress-fill`).style.width=`${t}%`,$(`cp-progress`).textContent=`${Math.round(t)}%`,$(`cp-sector`).textContent=e.zone.name;let n=J[e.zoneIdx+1];$(`cp-next`).textContent=n?n.checkpoint.name:`ORIGINE`,$(`cp-distance`).textContent=n?`${(n.length/100).toFixed(0)} KM`:`—`,$(`cp-crystals`).textContent=Y.data.resources.crystals,$(`cp-data`).textContent=Y.data.resources.data,jd(`screen-checkpoint`),X.sfx(`checkpoint`)}function uf(e){Q=`dead`,md.hide(),$(`touch`)?.classList.add(`hidden`),$(`gameover-text`).textContent=kl(`Comandante {name}, lo scafo ha ceduto. La scatola nera è stata recuperata dalla base di controllo. È possibile riprendere la missione dall'ultimo checkpoint raggiunto.`,Y.nickname),$(`gameover-stats`).innerHTML=`
    <div><span>SETTORE</span><b>${e.zoneName}</b></div>
    <div><span>AVANZAMENTO</span><b>${e.progress}%</b></div>
    <div><span>ASTEROIDI EVITATI</span><b>${e.avoided}</b></div>
    <div><span>SCANSIONI</span><b>${e.scans}</b></div>
    <div><span>TEMPO</span><b>${Nd(e.time)}</b></div>
    <div><span>INTEGRITÀ</span><b>${e.integrity}%</b></div>`,jd(`screen-gameover`),X.setMusicMode(`menu`),X.sfx(`error`)}function df(){of(Math.min(J.length-1,Z.zoneIdx))}function ff(e,t,n={}){let r=Math.max(1,Math.min(6,e));Z.active&&Z.setPaused(!0),md.hide(),$(`touch`)?.classList.add(`hidden`),Ad(),Q=`briefing`,X.setMusicMode(`menu`),vd.start(r,{nickname:Y.nickname,replay:!!n.replay,snapshot:nu(Y),onDone:()=>{Ad(),t?.()}})}function pf(e){ff(e,()=>gf(wd),{replay:!0})}function mf(e){Td=e,Y.hasBriefing(6)?Mf(e):ff(6,()=>Mf(e))}function hf(){let e=Td,t=e?Math.min(6,e.zoneIdx+1):1;e&&!Y.hasBriefing(t)?ff(t,()=>{Ad(),Z.continueFromCheckpoint(),Q=`playing`,md.show()}):(Ad(),Z.continueFromCheckpoint(),Q=`playing`)}function gf(e=`pause`){wd=e,Z.active&&Z.setPaused(!0),md.hide(),$(`touch`)?.classList.add(`hidden`),Ad(),jd(`screen-command`),Q=`command`,yd.open(),X.sfx(`ui`)}function _f(){yd.close(),wd===`pause`&&Z.active?sf():wd===`checkpoint`?(Q=`checkpoint`,jd(`screen-checkpoint`)):wd===`finale`?Pf():Zd()}function vf(e=`menu`,t=`menu`){Z.active&&Z.setPaused(!0),xd=t,Q=`hangar`,md.hide(),$(`touch`)?.classList.add(`hidden`),jd(`screen-hangar`),hd.open(e),X.sfx(`ui`)}function yf(){hd.close(),xd===`pause`?sf():xd===`checkpoint`?(Q=`checkpoint`,jd(`screen-checkpoint`)):Zd()}function bf(e){pd.setMenuCosmetics(Y.data.cosmetics),Z.active&&Z.ship.applyCosmetics(Y.data.cosmetics),e===`purchase`?X.sfx(`checkpoint`):X.sfx(`click`)}function xf(e=`science`,t=`menu`){Cd=t,t===`pause`&&Z.active&&Z.setPaused(!0),Ad(),jd(`screen-archive`),Q=`archive`,Sf(e),X.sfx(`ui`)}function Sf(e){document.querySelectorAll(`[data-archive]`).forEach(t=>t.classList.toggle(`active`,t.dataset.archive===e));let t=$(`archive-items`),n=$(`archive-detail`);if(!t||!n)return;if(e===`comms`){let e=Y.data.commsLog||[];t.innerHTML=e.length?e.slice().reverse().map((t,n)=>`<div class="arc-item" data-comm-index="${e.length-1-n}">
          <div class="ai-kind">${t.speaker} · ${t.zone||`MISSIONE`}</div>
          <div class="ai-title">${t.text.length>78?`${t.text.slice(0,77)}…`:t.text}</div>
        </div>`).join(``):`<div class="ad-empty">Nessuna comunicazione registrata. La base e Orion parleranno durante la missione.</div>`,n.innerHTML=`<div class="ad-empty">Seleziona una comunicazione per riascoltarla.</div>`;return}if(e===`briefing`){let e=Y.ensureNarrative().briefingsSeen;t.innerHTML=tu.map((t,n)=>{let r=n+1,i=e.includes(r);return`<div class="arc-item ${i?``:`locked`}" data-arc-briefing="${r}">
        <div class="ai-kind">CAPITOLO ${String(r).padStart(2,`0`)} · BRIEFING</div>
        <div class="ai-title">${t}</div>
        <div class="mc-note">${i?`ARCHIVIATO · RIVEDI`:`NON ANCORA VISUALIZZATO`}</div>
      </div>`}).join(``),n.innerHTML=`<div class="ad-empty">Seleziona un briefing per rileggere la trascrizione e rivedere la sequenza.</div>`;return}if(e===`stats`){t.innerHTML=J.map((e,t)=>`
      <div class="arc-item" data-zone-stat="${t}">
        <div class="ai-kind">SETTORE ${String(t+1).padStart(2,`0`)}</div>
        <div class="ai-title">${e.title}</div>
        <div>${Md(Y.data.zoneStars[t]||0)}</div>
      </div>`).join(``);let e=Y.data.stats,r=Y.data.zoneStars.reduce((e,t)=>e+t,0);n.innerHTML=`
      <div class="ad-kind">RAPPORTO FINALE DI MISSIONE</div>
      <h3>Statistiche di ${Y.nickname}</h3>
      <div class="stat-grid">
        <div class="stat-cell"><span>DISTANZA PERCORSA</span><b>${e.distance.toFixed(1)} KM</b></div>
        <div class="stat-cell"><span>TEMPO DI VOLO</span><b>${Nd(e.time)}</b></div>
        <div class="stat-cell"><span>ASTEROIDI EVITATI</span><b>${e.avoided}</b></div>
        <div class="stat-cell"><span>COLLISIONI</span><b>${e.collisions}</b></div>
        <div class="stat-cell"><span>SCANSIONI</span><b>${e.scans}</b></div>
        <div class="stat-cell"><span>REGISTRAZIONI</span><b>${e.logsFound} / ${Ml.length}</b></div>
        <div class="stat-cell"><span>CRISTALLI RACCOLTI</span><b>${e.crystals}</b></div>
        <div class="stat-cell"><span>CARICHE NUCLEARI</span><b>${e.nukesFired}</b></div>
        <div class="stat-cell"><span>MISSIONI AVVIATE</span><b>${e.runs}</b></div>
        <div class="stat-cell"><span>PERDITE DI SEGNALE</span><b>${e.deaths}</b></div>
        <div class="stat-cell"><span>STELLE TOTALI</span><b>${r} / ${J.length*3}</b></div>
        <div class="stat-cell"><span>SCOPERTE</span><b>${Y.data.science.length} / ${jl.length}</b></div>
      </div>`;return}let r=Y.ensureNarrative().fragments||[],i=e===`science`?jl:[...Ml,...r],a=e===`science`?Y.data.science:Y.data.logs;t.innerHTML=i.map(t=>{let n=e===`logs`&&!Ml.some(e=>e.id===t.id)||a.includes(t.id);return`<div class="arc-item ${n?``:`locked`}" data-arc-id="${t.id}" data-arc-kind="${e}">
      <div class="ai-kind">${n?t.kind:`DATI NON ACQUISITI`}</div>
      <div class="ai-title">${n?t.title:`— — —`}</div>
    </div>`}).join(``),n.innerHTML=`<div class="ad-empty">Seleziona una voce per leggerne il contenuto.</div>`}function Cf(e){let t=(Y.data.commsLog||[])[e];if(!t)return;document.querySelectorAll(`#archive-items .arc-item`).forEach(t=>t.classList.toggle(`active`,Number(t.dataset.commIndex)===e));let n=$(`archive-detail`);n.innerHTML=`
    <div class="ad-kind">COMUNICAZIONE · ${t.speaker}</div>
    <h3>${t.zone||`MISSIONE A.F.-01`}</h3>
    <p>${t.text}</p>
    <button class="btn" data-replay-comms="${e}">RIASCOLTA</button>
    <div class="mc-note">ARCHIVIATA · ${new Date(t.at||Date.now()).toLocaleString(`it-IT`)}</div>`,X.sfx(`comms`)}function wf(e,t){if(t===`comms`){Cf(Number(e));return}let n=Y.ensureNarrative().fragments||[],r=t===`logs`?n.find(t=>t.id===e):null,i=t===`science`?jl:Ml,a=t===`science`?Y.data.science:Y.data.logs,o=r||i.find(t=>t.id===e);if(!o)return;document.querySelectorAll(`#archive-items .arc-item`).forEach(t=>t.classList.toggle(`active`,t.dataset.arcId===e));let s=$(`archive-detail`);if(!r&&!a.includes(e)){s.innerHTML=`<div class="ad-kind">ACCESSO NEGATO</div><h3>Dati non acquisiti</h3><p>Questa voce non è ancora presente nel database. Scansiona i corpi celesti e recupera le registrazioni dai relitti.</p>`;return}let c=``,l=``;if(t===`logs`){let t=r?{sender:`ARCHIVIO DI BORDO`,date:`2167`,source:r.zone||`FONTE NON IDENTIFICATA`}:mu(e),n=r?[]:hu(e,Y.data.logs);c=`<div class="cc-meta-grid">
      <div><span>MITTENTE</span><b>${t.sender}</b></div>
      <div><span>DATA</span><b>${t.date}</b></div>
      <div><span>PROVENIENZA</span><b>${t.source}</b></div>
    </div>`,l=n.length?`<div class="cc-links"><span>COLLEGAMENTI</span>${n.map(e=>`<b class="${e.unlocked?``:`locked`}">${e.title}</b>`).join(``)}</div>`:``}s.innerHTML=`
    <div class="ad-kind">${o.kind}</div>
    <h3>${o.title}</h3>
    ${c}
    <p>${o.text}</p>
    ${o.meaning?`<p class="ad-meaning">SIGNIFICATO — ${o.meaning}</p>`:``}
    ${l}
    ${t===`logs`?`<div class="cc-actions"><button class="btn" data-replay-log="${o.id}">RIASCOLTA</button></div>`:``}
    <div class="mc-note">ARCHIVIATO · A.D. 2167 · MISSIONE A.F.-01</div>`,X.sfx(`click`)}function Tf(e){let t=Y.ensureNarrative(),n=t.briefingsSeen.includes(e),r=t.transcripts?.[String(e)],i=n?Array.isArray(r)&&r.length?r:lu(e,nu(Y)):[];document.querySelectorAll(`#archive-items .arc-item`).forEach(t=>t.classList.toggle(`active`,Number(t.dataset.arcBriefing)===e));let a=$(`archive-detail`);n?(a.innerHTML=`
    <div class="ad-kind">TRASCRIZIONE · CAPITOLO ${String(e).padStart(2,`0`)}</div>
    <h3>${tu[e-1]}</h3>
    <div class="cc-transcript">${i.map(e=>`<p class="cc-line"><span>${e.section}</span>${kl(e.text,Y.nickname)}</p>`).join(``)}</div>
    <div class="cc-actions"><button class="btn primary" data-replay-briefing="${e}">RIVEDI IL BRIEFING</button></div>
    <div class="mc-note">ARCHIVIATO · A.D. 2167 · ORION A.I. DI BORDO</div>`,X.sfx(`comms`)):a.innerHTML=`<div class="ad-kind">BRIEFING · CAPITOLO ${String(e).padStart(2,`0`)}</div><h3>Non ancora visualizzato</h3><p>Questo briefing non è presente nell'archivio. Verrà registrato al termine del settore corrispondente.</p>`}function Ef(){Cd===`pause`?Z.active?sf():Zd():Cd===`finale`?Pf():Zd()}function Df(e=`menu`){Ed=e;let t=Y.data.settings;$(`vol-music`).value=Math.round(t.music*100),$(`vol-sfx`).value=Math.round(t.sfx*100),$(`vol-comms`).value=Math.round(t.comms*100),$(`out-music`).textContent=`${Math.round(t.music*100)}%`,$(`out-sfx`).textContent=`${Math.round(t.sfx*100)}%`,$(`out-comms`).textContent=`${Math.round(t.comms*100)}%`,$(`quality`).value=t.quality,$(`invert-y`).checked=!!t.invertY,$(`setting-nickname`).value=Y.nickname,Hd(),e===`pause`&&Z.active&&Z.setPaused(!0),jd(`screen-settings`),Q=`settings`,X.sfx(`ui`)}function Of(){let e=Y.data.settings;e.music=Number($(`vol-music`).value)/100,e.sfx=Number($(`vol-sfx`).value)/100,e.comms=Number($(`vol-comms`).value)/100,e.quality=$(`quality`).value,e.invertY=$(`invert-y`).checked;let t=($(`setting-nickname`).value||``).trim().toUpperCase();/^[A-Z0-9_-]{2,14}$/.test(t)&&(Y.nickname=t),Y.save(),Ou.setBindings(e.bindings),Rd(),Vd(),X.applyVolumes(e),X.setMusicMode(Q===`playing`?`ambient`:`menu`);let n=Pd(e.quality);pd.setQuality(n),Z.world.setQuality(n),Qd(),kf()}function kf(){kd=null,Ou.enabled=!0,X.applyVolumes(Y.data.settings),Ed===`pause`&&Z.active?sf():Zd()}function Af(e=`playing`){Sd=e,Z.active&&Z.setPaused(!0),md.hide(),$(`touch`)?.classList.add(`hidden`);let t=Z.active,n=t?Z.zoneIdx:Math.min(J.length-1,Y.data.checkpoint),r=J[n],i=t?Z.progress:0,a=t?Z.missionProgress:Math.min(1,Y.data.checkpoint/6),o=J.reduce((e,t)=>e+t.length,0),s=t?Z.zoneOffset(Z.zoneIdx)+Z.ship.distance:Math.min(o,Y.data.stats.distance*100),c=Math.max(0,o-s),l=J.slice(0,4).reduce((e,t)=>e+t.length,0),u=s<l?`${((l-s)/100).toFixed(0)} KM`:`SETTORE ATTUALE`,d=`${(s/100).toFixed(0)} KM ALLE SPALLE`;gd.open({zoneIdx:n,zoneProgress:i,missionProgress:a,checkpoint:Y.data.checkpoint,world:t?Z.world:null,hazards:t?Z.hazards:null,distanceTraveled:s,distanceRemaining:c,totalLength:o,nextObjective:r.objective,nextObjectiveDetail:r.objectiveDetail}),$(`map-progress-fill`).style.width=`${Math.round(a*100)}%`,$(`map-progress`).textContent=`${Math.round(a*100)}%`,$(`map-sector`).textContent=r.name,$(`map-position`).textContent=t?`${(i*100).toFixed(0)}% DEL SETTORE`:`ULTIMO SALVATAGGIO`,$(`map-traveled`).textContent=`${(s/100).toFixed(0)} KM`,$(`map-remaining`).textContent=`${(c/100).toFixed(0)} KM`,$(`map-mars`).textContent=d,$(`map-jupiter`).textContent=u,$(`map-next`).textContent=r.checkpoint.name,$(`map-objective`).textContent=r.objective,$(`map-objective-detail`).textContent=r.objectiveDetail||``,$(`map-dest`).textContent=`ORIGINE DEL SEGNALE`,$(`map-note`).textContent=t?`Comandante ${Y.nickname}, la posizione si aggiorna in tempo reale. Prossima stazione: ${r.checkpoint.name}.`:`Mappa del salvataggio. Avvia la missione per visualizzare la posizione in tempo reale.`,jd(`screen-map`),Q=`map`,X.sfx(`ui`)}function jf(){Sd===`playing`&&Z.active?(Ad(),md.show(),Q=`playing`,Z.setPaused(!1)):Sd===`command`?gf(wd):Sd===`pause`?Z.active?sf():Zd():Sd===`finale`?Pf():Zd()}function Mf(e){let t=nu(Y);Z.active&&Z.stop(),md.hide(),Ad(),$(`touch`)?.classList.add(`hidden`),Q=`cinematic`,X.init(),X.setMusicMode(`ending`),_d.startEnding(Y.nickname,()=>Pf(),{deep:Nf(),extraBeats:vu(t)})}function Nf(){return Y.data.science.length>=6&&Y.data.logs.length>=3}function Pf(){Q=`finale`,Ad(),md.hide(),_d.hold();let e=Y.data,t=e.zoneStars.reduce((e,t)=>e+t,0),n=Nf();$(`finale-title`).textContent=`ORIGINE`,$(`finale-kicker`).textContent=n?`CAPITOLO 1 · SCOPERTA COMPLETA`:`CAPITOLO 1 · COMPLETATO`;let r=nu(Y),i=kl(n?`Comandante {name}, ha ascoltato tutte le voci che la fascia conservava. La missione A.F.-01 è conclusa, ma ciò che ha scoperto cambia la storia dell'esplorazione umana: il Faro non era diretto alla Terra. Era un invito. E oltre Giove, qualcuno ha risposto.`:`Comandante {name}, la missione A.F.-01 è conclusa. La struttura resta in silenzio davanti a Giove, e il segnale che vi ha condotto fin qui ha lasciato una sola certezza: non era diretto alla Terra. Era diretto a voi.`,Y.nickname),a=r.logsCount>=5?` Le registrazioni recuperate (${r.logsCount} su ${Ml.length}) ricostruiscono una parte considerevole degli eventi precedenti.`:r.logsCount>0?` Le registrazioni recuperate (${r.logsCount} su ${Ml.length}) aggiungono prospettive, ma la storia resta incompleta.`:` Nessuna registrazione è stata recuperata: alcune informazioni rimangono inaccessibili.`;$(`finale-text`).textContent=i+a,$(`finale-stats`).innerHTML=`
    <div class="stat-cell"><span>DISTANZA PERCORSA</span><b>${e.stats.distance.toFixed(0)} KM</b></div>
    <div class="stat-cell"><span>TEMPO DI MISSIONE</span><b>${Nd(e.stats.time)}</b></div>
    <div class="stat-cell"><span>ASTEROIDI EVITATI</span><b>${e.stats.avoided}</b></div>
    <div class="stat-cell"><span>SCANSIONI</span><b>${e.stats.scans}</b></div>
    <div class="stat-cell"><span>SCOPERTE</span><b>${e.science.length} / ${jl.length}</b></div>
    <div class="stat-cell"><span>REGISTRAZIONI</span><b>${e.logs.length} / ${Ml.length}</b></div>
    <div class="stat-cell"><span>STELLE</span><b>${t} / ${J.length*3}</b></div>
    <div class="stat-cell"><span>CRISTALLI</span><b>${e.resources.crystals}</b></div>`,jd(`screen-finale`),X.setMusicMode(`ending`)}function Ff(e,t){$(`modal-title`).textContent=e,$(`modal-text`).textContent=t,$(`modal-actions`).innerHTML=`<button class="btn primary" id="modal-ok">CHIUDI</button>`,$(`modal`).classList.remove(`hidden`),$(`modal-ok`).onclick=()=>$(`modal`).classList.add(`hidden`)}function If(e,t,n,r){$(`modal-title`).textContent=e,$(`modal-text`).textContent=t;let i=$(`modal-actions`);i.innerHTML=`<button class="btn" id="modal-cancel">ANNULLA</button><button class="btn danger" id="modal-ok">${n}</button>`,$(`modal`).classList.remove(`hidden`),$(`modal-cancel`).onclick=()=>$(`modal`).classList.add(`hidden`),$(`modal-ok`).onclick=()=>{$(`modal`).classList.add(`hidden`),r()}}function Lf(e){switch(e){case`new-game`:$d();break;case`continue`:nf();break;case`chapters`:rf();break;case`menu-manual`:zd(`menu`);break;case`hangar`:vf(`menu`,`menu`);break;case`archive`:xf(`science`,`menu`);break;case`settings`:Df(`menu`);break;case`credits`:jd(`screen-credits`),Q=`menu`;break;case`install-app`:Jd();break;case`hud-manual`:Q===`playing`&&zd(`playing`);break;case`pause-archive`:xf(`comms`,`pause`);break;case`pause-manual`:zd(`pause`);break;case`cp-manual`:zd(`checkpoint`);break;case`close-manual`:Bd();break;case`manual-start`:Od?(Od=!1,Ad(),tf()):Bd();break;case`manual-touch`:Fd=!Fd,Rd();break;case`sim-start`:bd.start();break;case`sim-reset`:bd.reset();break;case`reset-bindings`:kd=null,Ou.enabled=!0,Y.data.settings.bindings=Xl(Gl),Y.save(),Ou.setBindings(Y.data.settings.bindings),Hd(),Rd(),Vd(),X.sfx(`click`);break;case`back-menu`:Zd();break;case`start-mission`:ef();break;case`close-hangar`:yf();break;case`back-from-archive`:Ef();break;case`back-settings`:kf();break;case`save-settings`:Of();break;case`reset-save`:If(`AZZERARE IL SALVATAGGIO?`,`Tutti i progressi, le risorse, i potenziamenti e le scoperte scientifiche andranno persi. L'operazione non può essere annullata.`,`AZZERA TUTTO`,()=>{Y.reset(),Qd(),Zd()});break;case`resume`:cf(!1);break;case`pause-map`:Af(`pause`);break;case`pause-hangar`:vf(`checkpoint`,`pause`);break;case`pause-settings`:Df(`pause`);break;case`abort`:Z.stop(),Zd();break;case`continue-mission`:hf();break;case`pause-command`:gf(`pause`);break;case`cp-command`:gf(`checkpoint`);break;case`finale-command`:gf(`finale`);break;case`close-command`:_f();break;case`cp-hangar`:vf(`checkpoint`,`checkpoint`);break;case`cp-abort`:Z.stop(),Zd();break;case`retry-checkpoint`:df();break;case`gameover-menu`:Z.stop(),Zd();break;case`close-map`:jf();break;case`hud-map`:Af(`playing`);break;case`hud-repair`:Q===`playing`&&Z.startRepair();break;case`hud-view`:Q===`playing`&&Z.toggleCockpit();break;case`hud-pause`:Q===`playing`&&sf();break;case`skip-cinematic`:_d.skip();break;case`replay-ending`:Q=`cinematic`,Ad(),_d.startEnding(Y.nickname,()=>Pf(),{deep:Nf(),extraBeats:vu(nu(Y))});break;case`finale-archive`:case`finale-stats`:xf(`stats`,`finale`);break;case`finale-menu`:Zd()}}document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);t&&(Rf(),X.sfx(`ui`),Lf(t.dataset.action))}),$(`chapters-list`)?.addEventListener(`click`,e=>{let t=e.target.closest(`.chapter`);if(!t||t.classList.contains(`locked`))return;let n=Number(t.dataset.zone);Number.isInteger(n)&&of(n)}),$(`archive-items`)?.addEventListener(`click`,e=>{let t=e.target.closest(`.arc-item`);t&&t.dataset.zoneStat==null&&(t.dataset.commIndex==null?t.dataset.arcBriefing?Tf(Number(t.dataset.arcBriefing)):t.dataset.arcId&&wf(t.dataset.arcId,t.dataset.arcKind):Cf(Number(t.dataset.commIndex)))}),$(`archive-detail`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-replay-log]`);if(t){let e=t.dataset.replayLog,n=Y.ensureNarrative().fragments||[],r=Ml.find(t=>t.id===e)||n.find(t=>t.id===e);r&&X.speak(r.text,r.kind);return}let n=e.target.closest(`[data-replay-briefing]`);if(n){ff(Number(n.dataset.replayBriefing),()=>xf(`briefing`,Cd),{replay:!0});return}let r=e.target.closest(`[data-replay-comms]`);if(!r)return;let i=Y.data.commsLog[Number(r.dataset.replayComms)];i&&X.speak(i.text,i.speaker)}),$(`keybindings`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-bind]`);t&&Ud(t.dataset.bind)}),document.querySelectorAll(`[data-archive]`).forEach(e=>{e.addEventListener(`click`,()=>Sf(e.dataset.archive))}),[`music`,`sfx`,`comms`].forEach(e=>{let t=$(`vol-${e}`);t?.addEventListener(`input`,()=>{$(`out-${e}`).textContent=`${t.value}%`,X.started&&X.applyVolumes({music:Number($(`vol-music`).value)/100,sfx:Number($(`vol-sfx`).value)/100,comms:Number($(`vol-comms`).value)/100})})}),$(`nickname-input`)?.addEventListener(`input`,e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g,``).slice(0,14)}),$(`nickname-input`)?.addEventListener(`keydown`,e=>{e.key===`Enter`&&ef()}),$(`nickname-input`)?.addEventListener(`focus`,()=>{X.init()}),window.addEventListener(`keydown`,e=>{if(kd){e.preventDefault(),e.stopPropagation(),Wd(e.code);return}if(Q===`briefing`){if(e.code===`Escape`){e.preventDefault(),vd.togglePause();return}if(e.code===`Space`||e.code===`Enter`){e.preventDefault(),vd.next();return}return}if(Q===`command`&&e.code===`Escape`){_f();return}Rf();let t=Ou.codesFor(`pause`).includes(e.code),n=Ou.codesFor(`map`).includes(e.code),r=Ou.codesFor(`help`).includes(e.code);Q===`playing`?t||e.code===`Escape`?sf():n?Af(`playing`):r&&zd(`playing`):((t||e.code===`Escape`)&&(Q===`paused`?cf(!1):Q===`map`?jf():Q===`hangar`?yf():Q===`settings`?kf():Q===`archive`?Ef():Q===`manual`?Bd():Q===`cinematic`?_d.skip():Q===`finale`&&Zd()),r&&Q===`paused`&&zd(`pause`))}),window.addEventListener(`resize`,()=>{_d.resize(),vd.resize(),Q===`command`&&yd.resize(),Q===`map`&&gd.resize(),Q===`hangar`&&hd.resize(),Q===`manual`&&bd.resize()});function Rf(){X.started||(X.init(),X.applyVolumes(Y.data.settings),X.setMusicMode(Q===`playing`?`ambient`:`menu`))}var zf=performance.now();function Bf(e){let t=Math.min(.05,(e-zf)/1e3||.016);switch(zf=e,Q){case`menu`:pd.updateMenu(t),pd.updateEnvironment(t),pd.render();break;case`playing`:Z.update(t),pd.render();break;case`paused`:case`checkpoint`:pd.updateEnvironment(t),pd.render();break;case`map`:gd.tick(t),pd.render();break;case`hangar`:hd.render(t);break;case`dead`:pd.render();break;case`cinematic`:_d.update(t),_d.render();break;case`briefing`:vd.update(t),vd.render();break;case`command`:pd.updateEnvironment(t),pd.render(),yd.update(t);break;case`finale`:_d.idle(t),_d.render()}Q!==`playing`&&X.update(t,{danger:0,active:!1}),Ou.endFrame(),requestAnimationFrame(Bf)}Xd(),document.addEventListener(`contextmenu`,e=>{Q===`playing`&&e.preventDefault()});