"use strict";(()=>{var tl=[-3.7,0,3.7],Yo=[-9.14,-12.84],Xe=-6.68,ve=7.28,dt=-15.42,Sa=128,Za=96*Sa,Ut=2*Math.PI,k=(n,a=0,e=1)=>Math.max(a,Math.min(e,n)),de=(n,a,e)=>n+(a-n)*e,Oa=(n,a)=>(n%a+a)%a,aa=(n,a,e)=>{let t=k((e-n)/(a-n));return t*t*(3-2*t)},ga=(n,a,e,t)=>de(n,a,1-Math.exp(-e*t));function ne(n){let a=n|0;return()=>(a=Math.imul(a,1664525)+1013904223|0,(a>>>0)/4294967296)}function We(n){let a=Math.imul((n|0)^960150903,1315565917);return a=Math.imul(a>>>13^a,874818453),((a>>>16^a)>>>0)/4294967296}var vr=Ut/Za,wr=6*vr,Cr=11*vr,Dr=17*vr,zc=4*vr,al=9*vr,el=2*vr;function Ji(n){return 46*Math.sin(wr*n-.72)+13*Math.sin(Cr*n-.35)+6.2*Math.sin(Dr*n+.83)}function _n(n){return 46*wr*Math.cos(wr*n-.72)+13*Cr*Math.cos(Cr*n-.35)+6.2*Dr*Math.cos(Dr*n+.83)}function il(n){return 5.1*Math.sin(zc*n-1.32)+1.64*Math.sin(al*n-.57)+6.6*Math.sin(el*n-.4)}function z1(n){return 5.1*zc*Math.cos(zc*n-1.32)+1.64*al*Math.cos(al*n-.57)+6.6*el*Math.cos(el*n-.4)}function Br(n){let a=_n(n);return(-46*wr*wr*Math.sin(wr*n-.72)-13*Cr*Cr*Math.sin(Cr*n-.35)-6.2*Dr*Dr*Math.sin(Dr*n+.83))/Math.pow(1+a*a,1.5)}function se(n,a=0,e=0){let t=Ji(n),i=_n(n),r=1/Math.sqrt(1+i*i),s=i*r;return{x:t+a*r,y:il(n)+e,z:-n+s*a,cos:r,sin:s,yaw:-Math.atan(i),pitch:Math.atan(z1(n)*r)}}function z(n,a=0,e=0){let t=se(n,a,e);return[t.x,t.y,t.z]}var lt=[{at:0,kind:"city",name:"West Street"},{at:10,kind:"tunnel",name:"Battery Park"},{at:14,kind:"city",name:"South Ferry"},{at:19,kind:"bridge",name:"Hudson Crossing"},{at:28,kind:"forest",name:"Riverside Park"},{at:44,kind:"tunnel",name:"Riverside Cut"},{at:49,kind:"forest",name:"Clinton Cove"},{at:58,kind:"bridge",name:"Midtown Viaduct"},{at:66,kind:"industrial",name:"Chelsea Piers"},{at:79,kind:"tunnel",name:"Canal Street"},{at:84,kind:"city",name:"Tribeca"}];function ke(n){let a=Oa(n,Za)/Sa,e=lt.length-1;for(;e>0&&lt[e].at>a;)e--;let t=lt[e],i=lt[(e+1)%lt.length];return{kind:t.kind,name:t.name,next:i.name,within:(a-t.at)*Sa,left:((i.at||96)-a)*Sa}}function On(n){let a=ke(n);return a.kind==="tunnel"?aa(0,20,Math.min(a.within,a.left)):0}function Lr(n,a){let e=ke(n*36).kind;return e==="tunnel"?a<0?.14:.95:e==="bridge"?.11:k((a<0?.12:.95)+(We(Math.floor(n/8))-.54)*.56)}function Xo(n){return aa(.7,.99,n.wet)*(1-aa(.05,.63,n.snow))*(.78+.22*k(n.storm))}var sd=lt.flatMap((n,a)=>n.kind==="tunnel"?[[n.at,lt[a+1]?.at??Za/Sa]]:[]),a9=Array.from({length:Za/Sa},(n,a)=>{if(sd.some(([o,f])=>a>=o&&a<f))return;let e=(a*13+26)%31,t=(a*17+13)%27-13,i=(a*7+15)%16,r=(a*19+30)%31,s=(a*7+4)%11;return{z:a*Sa+42+1.5*e,x:(s<6?-3.7:s<8?0:3.7)+.073*t,span:11.5+.56*i+.12*e,width:.91+.079*i,depth:.55+.015*r,phase:.21*t,ripple:-.5*e}});function e9(n,a){let e=Oa(n,Za),t=a9[Math.floor(e/Sa)];if(!t)return 0;let i=(e-t.z)/t.span;if(Math.abs(i)>1.04)return 0;let r=t.x+.145*Math.sin(4.5*i+t.phase)+.1*i,s=(a-r)/(t.width*(1+.08*Math.sin(8*i+t.ripple)));return t.depth*(1-aa(.36,1.04,s*s+i*i))}var od=`
float poolDepth(vec2 road) {
  float pos=mod(road.y,${Za.toFixed(1)});
  float i=floor(pos/${Sa.toFixed(1)});
  if(${sd.map(([n,a])=>`(i>=${n.toFixed(1)}&&i<${a.toFixed(1)})`).join("||")})return 0.;
  vec4 q=floor(mod(i*vec4(13.,17.,7.,19.)+vec4(26.25,13.25,15.25,30.25),vec4(31.,27.,16.,31.)));
  q.y-=13.;
  float z=(pos-(i*${Sa.toFixed(1)}+42.+1.5*q.x))/(11.5+.56*q.z+.12*q.x);
  if(abs(z)>1.04)return 0.;
  float k=floor(mod(i*7.+4.25,11.));
  float center=(k<6. ? -3.7 : k<8. ? 0. : 3.7)+.073*q.y+.145*sin(4.5*z+.21*q.y)+.10*z;
  float x=(road.x-center)/((.91+.079*q.z)*(1.+.08*sin(8.*z-.5*q.x)));
  return (.55+.015*q.w)*(1.-smoothstep(.36,1.04,x*x+z*z));
}
`,Zo=class{tires=new Float64Array(4);contact=0;front=0;rear=0;side=0;lift=0;reset(){this.tires.fill(0),this.contact=this.front=this.rear=this.side=this.lift=0}step(a,e,t,i,r,s,o,f){if(f<=.001&&this.lift===0){this.contact=0;return}let h=Math.sin(i),c=Math.cos(i),l=Math.abs(r),d=1/(Math.hypot(1,_n(e))*(1-Br(e)*t)),u=k(s*.019,-.2,.18),m=k(o*.025,-.24,.24);this.contact=0;for(let M=0;M<4;M++){let p=M<2,R=M%2===0?-1:1,y=p?1.503:-1.258,$=R*.77,U=f*e9(e+(y*c-$*h)*d,t+y*h+$*c);this.contact+=U*.25;let N=1+(p?-1:1)*u-R*m,V=l*Math.sqrt(U*(p?1:.87)/N),K=aa(20.5,39,V)*aa(.03,.5,U),b=this.tires[M],J=ga(b,K,K>b?23:8.7,a);this.tires[M]=J<1e-4?0:J}let I=this.tires;this.front=.5*(I[0]+I[1]),this.rear=.5*(I[2]+I[3]),this.side=.5*(I[1]+I[3]-I[0]-I[2]),this.lift=.56*this.front+.44*this.rear}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xd=0,Al=1,jd=2;var Gl=1,Lf=2,wi=3,ut=0,yt=1,_a=2,Ct=0,an=1,Et=2,xl=3,jl=4,qf=5,Qi=100,kd=101,_d=102,Od=103,Yd=104,Zd=200,Af=201,Xd=202,Wd=203,Ef=204,ts=205,zd=206,au=207,eu=208,tu=209,iu=210,nu=211,ru=212,su=213,ou=214,Gf=0,xf=1,jf=2,ar=3,kf=4,_f=5,Of=6,Yf=7,kl=0,fu=1,hu=2,dn=0,cu=1,lu=2,du=3,Zf=4,uu=5,mu=6,pu=7,Fl="attached",Mu="detached",_l=300,ur=301,mr=302,Tn=303,Xf=304,yo=306,ge=1e3,Vi=1001,is=1002,mt=1003,Wf=1004;var pr=1005;var Xa=1006,ps=1007;var Ie=1008;var Ri=1009,Ol=1010,Yl=1011,Ms=1012,zf=1013,Ci=1014,si=1015,He=1016,ah=1017,eh=1018,Is=1020,Zl=35902,Xl=35899,Wl=1021,zl=1022,Fe=1023,ns=1026,ys=1027,Di=1028,th=1029,$o=1030,ih=1031;var nh=1033,Ro=33776,Uo=33777,bo=33778,No=33779,rh=35840,sh=35841,oh=35842,fh=35843,hh=36196,ch=37492,lh=37496,dh=37808,uh=37809,mh=37810,ph=37811,Mh=37812,Ih=37813,yh=37814,$h=37815,Rh=37816,Uh=37817,bh=37818,Nh=37819,Eh=37820,Jh=37821,Ph=36492,Vh=36494,Kh=36495,Qh=36283,Th=36284,Fh=36285,Sh=36286;var er=2300,tr=2301,Nf=2302,Sl=2400,gl=2401,Hl=2402,Iu=2500;var a2=0,Eo=1,$s=2,yu=3200,$u=3201;var e2=0,Ru=1,Ui="",ye="srgb",pt="srgb-linear",eo="linear",Je="srgb";var zn=7680;var wl=519,Uu=512,bu=513,Nu=514,t2=515,Eu=516,Ju=517,Pu=518,Vu=519,Jf=35044,Ve=35048;var i2="300 es",Yt=2e3,to=2001;var en=class{addEventListener(a,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[a]===void 0&&(t[a]=[]),t[a].indexOf(e)===-1&&t[a].push(e)}hasEventListener(a,e){let t=this._listeners;return t===void 0?!1:t[a]!==void 0&&t[a].indexOf(e)!==-1}removeEventListener(a,e){let t=this._listeners;if(t===void 0)return;let i=t[a];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(a){let e=this._listeners;if(e===void 0)return;let t=e[a.type];if(t!==void 0){a.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,a);a.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,zs=Math.PI/180,ir=180/Math.PI;function Ii(){let n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]+"-"+bt[a&255]+bt[a>>8&255]+"-"+bt[a>>16&15|64]+bt[a>>24&255]+"-"+bt[e&63|128]+bt[e>>8&255]+"-"+bt[e>>16&255]+bt[e>>24&255]+bt[t&255]+bt[t>>8&255]+bt[t>>16&255]+bt[t>>24&255]).toLowerCase()}function oe(n,a,e){return Math.max(a,Math.min(e,n))}function n2(n,a){return(n%a+a)%a}function t9(n,a,e,t,i){return t+(n-a)*(i-t)/(e-a)}function i9(n,a,e){return n!==a?(e-n)/(a-n):0}function ao(n,a,e){return(1-e)*n+e*a}function n9(n,a,e,t){return ao(n,a,1-Math.exp(-e*t))}function r9(n,a=1){return a-Math.abs(n2(n,a*2)-a)}function s9(n,a,e){return n<=a?0:n>=e?1:(n=(n-a)/(e-a),n*n*(3-2*n))}function o9(n,a,e){return n<=a?0:n>=e?1:(n=(n-a)/(e-a),n*n*n*(n*(n*6-15)+10))}function f9(n,a){return n+Math.floor(Math.random()*(a-n+1))}function h9(n,a){return n+Math.random()*(a-n)}function c9(n){return n*(.5-Math.random())}function l9(n){n!==void 0&&(fd=n);let a=fd+=1831565813;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}function d9(n){return n*zs}function u9(n){return n*ir}function m9(n){return(n&n-1)===0&&n!==0}function p9(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function M9(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function I9(n,a,e,t,i){let r=Math.cos,s=Math.sin,o=r(e/2),f=s(e/2),h=r((a+t)/2),c=s((a+t)/2),l=r((a-t)/2),d=s((a-t)/2),u=r((t-a)/2),m=s((t-a)/2);switch(i){case"XYX":n.set(o*c,f*l,f*d,o*h);break;case"YZY":n.set(f*d,o*c,f*l,o*h);break;case"ZXZ":n.set(f*l,f*d,o*c,o*h);break;case"XZX":n.set(o*c,f*m,f*u,o*h);break;case"YXY":n.set(f*u,o*c,f*m,o*h);break;case"ZYZ":n.set(f*m,f*u,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mi(n,a){switch(a.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ee(n,a){switch(a.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var r2={DEG2RAD:zs,RAD2DEG:ir,generateUUID:Ii,clamp:oe,euclideanModulo:n2,mapLinear:t9,inverseLerp:i9,lerp:ao,damp:n9,pingpong:r9,smoothstep:s9,smootherstep:o9,randInt:f9,randFloat:h9,randFloatSpread:c9,seededRandom:l9,degToRad:d9,radToDeg:u9,isPowerOfTwo:m9,ceilPowerOfTwo:p9,floorPowerOfTwo:M9,setQuaternionFromProperEuler:I9,normalize:Ee,denormalize:Mi},Da=class n{constructor(a=0,e=0){n.prototype.isVector2=!0,this.x=a,this.y=e}get width(){return this.x}set width(a){this.x=a}get height(){return this.y}set height(a){this.y=a}set(a,e){return this.x=a,this.y=e,this}setScalar(a){return this.x=a,this.y=a,this}setX(a){return this.x=a,this}setY(a){return this.y=a,this}setComponent(a,e){switch(a){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+a)}return this}getComponent(a){switch(a){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+a)}}clone(){return new this.constructor(this.x,this.y)}copy(a){return this.x=a.x,this.y=a.y,this}add(a){return this.x+=a.x,this.y+=a.y,this}addScalar(a){return this.x+=a,this.y+=a,this}addVectors(a,e){return this.x=a.x+e.x,this.y=a.y+e.y,this}addScaledVector(a,e){return this.x+=a.x*e,this.y+=a.y*e,this}sub(a){return this.x-=a.x,this.y-=a.y,this}subScalar(a){return this.x-=a,this.y-=a,this}subVectors(a,e){return this.x=a.x-e.x,this.y=a.y-e.y,this}multiply(a){return this.x*=a.x,this.y*=a.y,this}multiplyScalar(a){return this.x*=a,this.y*=a,this}divide(a){return this.x/=a.x,this.y/=a.y,this}divideScalar(a){return this.multiplyScalar(1/a)}applyMatrix3(a){let e=this.x,t=this.y,i=a.elements;return this.x=i[0]*e+i[3]*t+i[6],this.y=i[1]*e+i[4]*t+i[7],this}min(a){return this.x=Math.min(this.x,a.x),this.y=Math.min(this.y,a.y),this}max(a){return this.x=Math.max(this.x,a.x),this.y=Math.max(this.y,a.y),this}clamp(a,e){return this.x=oe(this.x,a.x,e.x),this.y=oe(this.y,a.y,e.y),this}clampScalar(a,e){return this.x=oe(this.x,a,e),this.y=oe(this.y,a,e),this}clampLength(a,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(oe(t,a,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(a){return this.x*a.x+this.y*a.y}cross(a){return this.x*a.y-this.y*a.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(a){let e=Math.sqrt(this.lengthSq()*a.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(a)/e;return Math.acos(oe(t,-1,1))}distanceTo(a){return Math.sqrt(this.distanceToSquared(a))}distanceToSquared(a){let e=this.x-a.x,t=this.y-a.y;return e*e+t*t}manhattanDistanceTo(a){return Math.abs(this.x-a.x)+Math.abs(this.y-a.y)}setLength(a){return this.normalize().multiplyScalar(a)}lerp(a,e){return this.x+=(a.x-this.x)*e,this.y+=(a.y-this.y)*e,this}lerpVectors(a,e,t){return this.x=a.x+(e.x-a.x)*t,this.y=a.y+(e.y-a.y)*t,this}equals(a){return a.x===this.x&&a.y===this.y}fromArray(a,e=0){return this.x=a[e],this.y=a[e+1],this}toArray(a=[],e=0){return a[e]=this.x,a[e+1]=this.y,a}fromBufferAttribute(a,e){return this.x=a.getX(e),this.y=a.getY(e),this}rotateAround(a,e){let t=Math.cos(e),i=Math.sin(e),r=this.x-a.x,s=this.y-a.y;return this.x=r*t-s*i+a.x,this.y=r*i+s*t+a.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(a=0,e=0,t=0,i=1){this.isQuaternion=!0,this._x=a,this._y=e,this._z=t,this._w=i}static slerpFlat(a,e,t,i,r,s,o){let f=t[i+0],h=t[i+1],c=t[i+2],l=t[i+3],d=r[s+0],u=r[s+1],m=r[s+2],I=r[s+3];if(o===0){a[e+0]=f,a[e+1]=h,a[e+2]=c,a[e+3]=l;return}if(o===1){a[e+0]=d,a[e+1]=u,a[e+2]=m,a[e+3]=I;return}if(l!==I||f!==d||h!==u||c!==m){let M=1-o,p=f*d+h*u+c*m+l*I,R=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let U=Math.sqrt(y),N=Math.atan2(U,p*R);M=Math.sin(M*N)/U,o=Math.sin(o*N)/U}let $=o*R;if(f=f*M+d*$,h=h*M+u*$,c=c*M+m*$,l=l*M+I*$,M===1-o){let U=1/Math.sqrt(f*f+h*h+c*c+l*l);f*=U,h*=U,c*=U,l*=U}}a[e]=f,a[e+1]=h,a[e+2]=c,a[e+3]=l}static multiplyQuaternionsFlat(a,e,t,i,r,s){let o=t[i],f=t[i+1],h=t[i+2],c=t[i+3],l=r[s],d=r[s+1],u=r[s+2],m=r[s+3];return a[e]=o*m+c*l+f*u-h*d,a[e+1]=f*m+c*d+h*l-o*u,a[e+2]=h*m+c*u+o*d-f*l,a[e+3]=c*m-o*l-f*d-h*u,a}get x(){return this._x}set x(a){this._x=a,this._onChangeCallback()}get y(){return this._y}set y(a){this._y=a,this._onChangeCallback()}get z(){return this._z}set z(a){this._z=a,this._onChangeCallback()}get w(){return this._w}set w(a){this._w=a,this._onChangeCallback()}set(a,e,t,i){return this._x=a,this._y=e,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(a){return this._x=a.x,this._y=a.y,this._z=a.z,this._w=a.w,this._onChangeCallback(),this}setFromEuler(a,e=!0){let t=a._x,i=a._y,r=a._z,s=a._order,o=Math.cos,f=Math.sin,h=o(t/2),c=o(i/2),l=o(r/2),d=f(t/2),u=f(i/2),m=f(r/2);switch(s){case"XYZ":this._x=d*c*l+h*u*m,this._y=h*u*l-d*c*m,this._z=h*c*m+d*u*l,this._w=h*c*l-d*u*m;break;case"YXZ":this._x=d*c*l+h*u*m,this._y=h*u*l-d*c*m,this._z=h*c*m-d*u*l,this._w=h*c*l+d*u*m;break;case"ZXY":this._x=d*c*l-h*u*m,this._y=h*u*l+d*c*m,this._z=h*c*m+d*u*l,this._w=h*c*l-d*u*m;break;case"ZYX":this._x=d*c*l-h*u*m,this._y=h*u*l+d*c*m,this._z=h*c*m-d*u*l,this._w=h*c*l+d*u*m;break;case"YZX":this._x=d*c*l+h*u*m,this._y=h*u*l+d*c*m,this._z=h*c*m-d*u*l,this._w=h*c*l-d*u*m;break;case"XZY":this._x=d*c*l-h*u*m,this._y=h*u*l-d*c*m,this._z=h*c*m+d*u*l,this._w=h*c*l+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(a,e){let t=e/2,i=Math.sin(t);return this._x=a.x*i,this._y=a.y*i,this._z=a.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(a){let e=a.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],f=e[9],h=e[2],c=e[6],l=e[10],d=t+o+l;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-f)*u,this._y=(r-h)*u,this._z=(s-i)*u}else if(t>o&&t>l){let u=2*Math.sqrt(1+t-o-l);this._w=(c-f)/u,this._x=.25*u,this._y=(i+s)/u,this._z=(r+h)/u}else if(o>l){let u=2*Math.sqrt(1+o-t-l);this._w=(r-h)/u,this._x=(i+s)/u,this._y=.25*u,this._z=(f+c)/u}else{let u=2*Math.sqrt(1+l-t-o);this._w=(s-i)/u,this._x=(r+h)/u,this._y=(f+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(a,e){let t=a.dot(e)+1;return t<1e-8?(t=0,Math.abs(a.x)>Math.abs(a.z)?(this._x=-a.y,this._y=a.x,this._z=0,this._w=t):(this._x=0,this._y=-a.z,this._z=a.y,this._w=t)):(this._x=a.y*e.z-a.z*e.y,this._y=a.z*e.x-a.x*e.z,this._z=a.x*e.y-a.y*e.x,this._w=t),this.normalize()}angleTo(a){return 2*Math.acos(Math.abs(oe(this.dot(a),-1,1)))}rotateTowards(a,e){let t=this.angleTo(a);if(t===0)return this;let i=Math.min(1,e/t);return this.slerp(a,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(a){return this._x*a._x+this._y*a._y+this._z*a._z+this._w*a._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let a=this.length();return a===0?(this._x=0,this._y=0,this._z=0,this._w=1):(a=1/a,this._x=this._x*a,this._y=this._y*a,this._z=this._z*a,this._w=this._w*a),this._onChangeCallback(),this}multiply(a){return this.multiplyQuaternions(this,a)}premultiply(a){return this.multiplyQuaternions(a,this)}multiplyQuaternions(a,e){let t=a._x,i=a._y,r=a._z,s=a._w,o=e._x,f=e._y,h=e._z,c=e._w;return this._x=t*c+s*o+i*h-r*f,this._y=i*c+s*f+r*o-t*h,this._z=r*c+s*h+t*f-i*o,this._w=s*c-t*o-i*f-r*h,this._onChangeCallback(),this}slerp(a,e){if(e===0)return this;if(e===1)return this.copy(a);let t=this._x,i=this._y,r=this._z,s=this._w,o=s*a._w+t*a._x+i*a._y+r*a._z;if(o<0?(this._w=-a._w,this._x=-a._x,this._y=-a._y,this._z=-a._z,o=-o):this.copy(a),o>=1)return this._w=s,this._x=t,this._y=i,this._z=r,this;let f=1-o*o;if(f<=Number.EPSILON){let u=1-e;return this._w=u*s+e*this._w,this._x=u*t+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let h=Math.sqrt(f),c=Math.atan2(h,o),l=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=s*l+this._w*d,this._x=t*l+this._x*d,this._y=i*l+this._y*d,this._z=r*l+this._z*d,this._onChangeCallback(),this}slerpQuaternions(a,e,t){return this.copy(a).slerp(e,t)}random(){let a=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),r=Math.sqrt(t);return this.set(i*Math.sin(a),i*Math.cos(a),r*Math.sin(e),r*Math.cos(e))}equals(a){return a._x===this._x&&a._y===this._y&&a._z===this._z&&a._w===this._w}fromArray(a,e=0){return this._x=a[e],this._y=a[e+1],this._z=a[e+2],this._w=a[e+3],this._onChangeCallback(),this}toArray(a=[],e=0){return a[e]=this._x,a[e+1]=this._y,a[e+2]=this._z,a[e+3]=this._w,a}fromBufferAttribute(a,e){return this._x=a.getX(e),this._y=a.getY(e),this._z=a.getZ(e),this._w=a.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(a){return this._onChangeCallback=a,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(a=0,e=0,t=0){n.prototype.isVector3=!0,this.x=a,this.y=e,this.z=t}set(a,e,t){return t===void 0&&(t=this.z),this.x=a,this.y=e,this.z=t,this}setScalar(a){return this.x=a,this.y=a,this.z=a,this}setX(a){return this.x=a,this}setY(a){return this.y=a,this}setZ(a){return this.z=a,this}setComponent(a,e){switch(a){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+a)}return this}getComponent(a){switch(a){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+a)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(a){return this.x=a.x,this.y=a.y,this.z=a.z,this}add(a){return this.x+=a.x,this.y+=a.y,this.z+=a.z,this}addScalar(a){return this.x+=a,this.y+=a,this.z+=a,this}addVectors(a,e){return this.x=a.x+e.x,this.y=a.y+e.y,this.z=a.z+e.z,this}addScaledVector(a,e){return this.x+=a.x*e,this.y+=a.y*e,this.z+=a.z*e,this}sub(a){return this.x-=a.x,this.y-=a.y,this.z-=a.z,this}subScalar(a){return this.x-=a,this.y-=a,this.z-=a,this}subVectors(a,e){return this.x=a.x-e.x,this.y=a.y-e.y,this.z=a.z-e.z,this}multiply(a){return this.x*=a.x,this.y*=a.y,this.z*=a.z,this}multiplyScalar(a){return this.x*=a,this.y*=a,this.z*=a,this}multiplyVectors(a,e){return this.x=a.x*e.x,this.y=a.y*e.y,this.z=a.z*e.z,this}applyEuler(a){return this.applyQuaternion(hd.setFromEuler(a))}applyAxisAngle(a,e){return this.applyQuaternion(hd.setFromAxisAngle(a,e))}applyMatrix3(a){let e=this.x,t=this.y,i=this.z,r=a.elements;return this.x=r[0]*e+r[3]*t+r[6]*i,this.y=r[1]*e+r[4]*t+r[7]*i,this.z=r[2]*e+r[5]*t+r[8]*i,this}applyNormalMatrix(a){return this.applyMatrix3(a).normalize()}applyMatrix4(a){let e=this.x,t=this.y,i=this.z,r=a.elements,s=1/(r[3]*e+r[7]*t+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*t+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*t+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*t+r[10]*i+r[14])*s,this}applyQuaternion(a){let e=this.x,t=this.y,i=this.z,r=a.x,s=a.y,o=a.z,f=a.w,h=2*(s*i-o*t),c=2*(o*e-r*i),l=2*(r*t-s*e);return this.x=e+f*h+s*l-o*c,this.y=t+f*c+o*h-r*l,this.z=i+f*l+r*c-s*h,this}project(a){return this.applyMatrix4(a.matrixWorldInverse).applyMatrix4(a.projectionMatrix)}unproject(a){return this.applyMatrix4(a.projectionMatrixInverse).applyMatrix4(a.matrixWorld)}transformDirection(a){let e=this.x,t=this.y,i=this.z,r=a.elements;return this.x=r[0]*e+r[4]*t+r[8]*i,this.y=r[1]*e+r[5]*t+r[9]*i,this.z=r[2]*e+r[6]*t+r[10]*i,this.normalize()}divide(a){return this.x/=a.x,this.y/=a.y,this.z/=a.z,this}divideScalar(a){return this.multiplyScalar(1/a)}min(a){return this.x=Math.min(this.x,a.x),this.y=Math.min(this.y,a.y),this.z=Math.min(this.z,a.z),this}max(a){return this.x=Math.max(this.x,a.x),this.y=Math.max(this.y,a.y),this.z=Math.max(this.z,a.z),this}clamp(a,e){return this.x=oe(this.x,a.x,e.x),this.y=oe(this.y,a.y,e.y),this.z=oe(this.z,a.z,e.z),this}clampScalar(a,e){return this.x=oe(this.x,a,e),this.y=oe(this.y,a,e),this.z=oe(this.z,a,e),this}clampLength(a,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(oe(t,a,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(a){return this.x*a.x+this.y*a.y+this.z*a.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(a){return this.normalize().multiplyScalar(a)}lerp(a,e){return this.x+=(a.x-this.x)*e,this.y+=(a.y-this.y)*e,this.z+=(a.z-this.z)*e,this}lerpVectors(a,e,t){return this.x=a.x+(e.x-a.x)*t,this.y=a.y+(e.y-a.y)*t,this.z=a.z+(e.z-a.z)*t,this}cross(a){return this.crossVectors(this,a)}crossVectors(a,e){let t=a.x,i=a.y,r=a.z,s=e.x,o=e.y,f=e.z;return this.x=i*f-r*o,this.y=r*s-t*f,this.z=t*o-i*s,this}projectOnVector(a){let e=a.lengthSq();if(e===0)return this.set(0,0,0);let t=a.dot(this)/e;return this.copy(a).multiplyScalar(t)}projectOnPlane(a){return nl.copy(this).projectOnVector(a),this.sub(nl)}reflect(a){return this.sub(nl.copy(a).multiplyScalar(2*this.dot(a)))}angleTo(a){let e=Math.sqrt(this.lengthSq()*a.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(a)/e;return Math.acos(oe(t,-1,1))}distanceTo(a){return Math.sqrt(this.distanceToSquared(a))}distanceToSquared(a){let e=this.x-a.x,t=this.y-a.y,i=this.z-a.z;return e*e+t*t+i*i}manhattanDistanceTo(a){return Math.abs(this.x-a.x)+Math.abs(this.y-a.y)+Math.abs(this.z-a.z)}setFromSpherical(a){return this.setFromSphericalCoords(a.radius,a.phi,a.theta)}setFromSphericalCoords(a,e,t){let i=Math.sin(e)*a;return this.x=i*Math.sin(t),this.y=Math.cos(e)*a,this.z=i*Math.cos(t),this}setFromCylindrical(a){return this.setFromCylindricalCoords(a.radius,a.theta,a.y)}setFromCylindricalCoords(a,e,t){return this.x=a*Math.sin(e),this.y=t,this.z=a*Math.cos(e),this}setFromMatrixPosition(a){let e=a.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(a){let e=this.setFromMatrixColumn(a,0).length(),t=this.setFromMatrixColumn(a,1).length(),i=this.setFromMatrixColumn(a,2).length();return this.x=e,this.y=t,this.z=i,this}setFromMatrixColumn(a,e){return this.fromArray(a.elements,e*4)}setFromMatrix3Column(a,e){return this.fromArray(a.elements,e*3)}setFromEuler(a){return this.x=a._x,this.y=a._y,this.z=a._z,this}setFromColor(a){return this.x=a.r,this.y=a.g,this.z=a.b,this}equals(a){return a.x===this.x&&a.y===this.y&&a.z===this.z}fromArray(a,e=0){return this.x=a[e],this.y=a[e+1],this.z=a[e+2],this}toArray(a=[],e=0){return a[e]=this.x,a[e+1]=this.y,a[e+2]=this.z,a}fromBufferAttribute(a,e){return this.x=a.getX(e),this.y=a.getY(e),this.z=a.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let a=Math.random()*Math.PI*2,e=Math.random()*2-1,t=Math.sqrt(1-e*e);return this.x=t*Math.cos(a),this.y=e,this.z=t*Math.sin(a),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new F,hd=new Mt,Wa=class n{constructor(a,e,t,i,r,s,o,f,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],a!==void 0&&this.set(a,e,t,i,r,s,o,f,h)}set(a,e,t,i,r,s,o,f,h){let c=this.elements;return c[0]=a,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=f,c[6]=t,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(a){let e=this.elements,t=a.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],this}extractBasis(a,e,t){return a.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(a){let e=a.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(a){return this.multiplyMatrices(this,a)}premultiply(a){return this.multiplyMatrices(a,this)}multiplyMatrices(a,e){let t=a.elements,i=e.elements,r=this.elements,s=t[0],o=t[3],f=t[6],h=t[1],c=t[4],l=t[7],d=t[2],u=t[5],m=t[8],I=i[0],M=i[3],p=i[6],R=i[1],y=i[4],$=i[7],U=i[2],N=i[5],V=i[8];return r[0]=s*I+o*R+f*U,r[3]=s*M+o*y+f*N,r[6]=s*p+o*$+f*V,r[1]=h*I+c*R+l*U,r[4]=h*M+c*y+l*N,r[7]=h*p+c*$+l*V,r[2]=d*I+u*R+m*U,r[5]=d*M+u*y+m*N,r[8]=d*p+u*$+m*V,this}multiplyScalar(a){let e=this.elements;return e[0]*=a,e[3]*=a,e[6]*=a,e[1]*=a,e[4]*=a,e[7]*=a,e[2]*=a,e[5]*=a,e[8]*=a,this}determinant(){let a=this.elements,e=a[0],t=a[1],i=a[2],r=a[3],s=a[4],o=a[5],f=a[6],h=a[7],c=a[8];return e*s*c-e*o*h-t*r*c+t*o*f+i*r*h-i*s*f}invert(){let a=this.elements,e=a[0],t=a[1],i=a[2],r=a[3],s=a[4],o=a[5],f=a[6],h=a[7],c=a[8],l=c*s-o*h,d=o*f-c*r,u=h*r-s*f,m=e*l+t*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/m;return a[0]=l*I,a[1]=(i*h-c*t)*I,a[2]=(o*t-i*s)*I,a[3]=d*I,a[4]=(c*e-i*f)*I,a[5]=(i*r-o*e)*I,a[6]=u*I,a[7]=(t*f-h*e)*I,a[8]=(s*e-t*r)*I,this}transpose(){let a,e=this.elements;return a=e[1],e[1]=e[3],e[3]=a,a=e[2],e[2]=e[6],e[6]=a,a=e[5],e[5]=e[7],e[7]=a,this}getNormalMatrix(a){return this.setFromMatrix4(a).invert().transpose()}transposeIntoArray(a){let e=this.elements;return a[0]=e[0],a[1]=e[3],a[2]=e[6],a[3]=e[1],a[4]=e[4],a[5]=e[7],a[6]=e[2],a[7]=e[5],a[8]=e[8],this}setUvTransform(a,e,t,i,r,s,o){let f=Math.cos(r),h=Math.sin(r);return this.set(t*f,t*h,-t*(f*s+h*o)+s+a,-i*h,i*f,-i*(-h*s+f*o)+o+e,0,0,1),this}scale(a,e){return this.premultiply(rl.makeScale(a,e)),this}rotate(a){return this.premultiply(rl.makeRotation(-a)),this}translate(a,e){return this.premultiply(rl.makeTranslation(a,e)),this}makeTranslation(a,e){return a.isVector2?this.set(1,0,a.x,0,1,a.y,0,0,1):this.set(1,0,a,0,1,e,0,0,1),this}makeRotation(a){let e=Math.cos(a),t=Math.sin(a);return this.set(e,-t,0,t,e,0,0,0,1),this}makeScale(a,e){return this.set(a,0,0,0,e,0,0,0,1),this}equals(a){let e=this.elements,t=a.elements;for(let i=0;i<9;i++)if(e[i]!==t[i])return!1;return!0}fromArray(a,e=0){for(let t=0;t<9;t++)this.elements[t]=a[t+e];return this}toArray(a=[],e=0){let t=this.elements;return a[e]=t[0],a[e+1]=t[1],a[e+2]=t[2],a[e+3]=t[3],a[e+4]=t[4],a[e+5]=t[5],a[e+6]=t[6],a[e+7]=t[7],a[e+8]=t[8],a}clone(){return new this.constructor().fromArray(this.elements)}},rl=new Wa;function s2(n){for(let a=n.length-1;a>=0;--a)if(n[a]>=65535)return!0;return!1}function rs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ku(){let n=rs("canvas");return n.style.display="block",n}var cd={};function ss(n){n in cd||(cd[n]=!0,console.warn(n))}function Qu(n,a,e){return new Promise(function(t,i){function r(){switch(n.clientWaitSync(a,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:t()}}setTimeout(r,e)})}var ld=new Wa().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new Wa().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y9(){let n={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===Je&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Je&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?eo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,r)}},a=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],t=[.3127,.329];return n.define({[pt]:{primaries:a,whitePoint:t,transfer:eo,toXYZ:ld,fromXYZ:dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:a,whitePoint:t,transfer:Je,toXYZ:ld,fromXYZ:dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),n}var ce=y9();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qr,Pf=class{static getDataURL(a,e="image/png"){if(/^data:/i.test(a.src)||typeof HTMLCanvasElement>"u")return a.src;let t;if(a instanceof HTMLCanvasElement)t=a;else{qr===void 0&&(qr=rs("canvas")),qr.width=a.width,qr.height=a.height;let i=qr.getContext("2d");a instanceof ImageData?i.putImageData(a,0,0):i.drawImage(a,0,0,a.width,a.height),t=qr}return t.toDataURL(e)}static sRGBToLinear(a){if(typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap){let e=rs("canvas");e.width=a.width,e.height=a.height;let t=e.getContext("2d");t.drawImage(a,0,0,a.width,a.height);let i=t.getImageData(0,0,a.width,a.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=zi(r[s]/255)*255;return t.putImageData(i,0,0),e}else if(a.data){let e=a.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(zi(e[t]/255)*255):e[t]=zi(e[t]);return{data:e,width:a.width,height:a.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),a}},$9=0,os=class{constructor(a=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$9++}),this.uuid=Ii(),this.data=a,this.dataReady=!0,this.version=0}getSize(a){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?a.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?a.set(e.displayHeight,e.displayWidth,0):e!==null?a.set(e.width,e.height,e.depth||0):a.set(0,0,0),a}set needsUpdate(a){a===!0&&this.version++}toJSON(a){let e=a===void 0||typeof a=="string";if(!e&&a.images[this.uuid]!==void 0)return a.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(sl(i[s].image)):r.push(sl(i[s]))}else r=sl(i);t.url=r}return e||(a.images[this.uuid]=t),t}};function sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var R9=0,ol=new F,et=class n extends en{constructor(a=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,t=Vi,i=Vi,r=Xa,s=Ie,o=Fe,f=Ri,h=n.DEFAULT_ANISOTROPY,c=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R9++}),this.uuid=Ii(),this.name="",this.source=new os(a),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=f,this.offset=new Da(0,0),this.repeat=new Da(1,1),this.center=new Da(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wa,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(a&&a.depth&&a.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(a=null){this.source.data=a}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(a,e){this.updateRanges.push({start:a,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(a){return this.name=a.name,this.source=a.source,this.mipmaps=a.mipmaps.slice(0),this.mapping=a.mapping,this.channel=a.channel,this.wrapS=a.wrapS,this.wrapT=a.wrapT,this.magFilter=a.magFilter,this.minFilter=a.minFilter,this.anisotropy=a.anisotropy,this.format=a.format,this.internalFormat=a.internalFormat,this.type=a.type,this.offset.copy(a.offset),this.repeat.copy(a.repeat),this.center.copy(a.center),this.rotation=a.rotation,this.matrixAutoUpdate=a.matrixAutoUpdate,this.matrix.copy(a.matrix),this.generateMipmaps=a.generateMipmaps,this.premultiplyAlpha=a.premultiplyAlpha,this.flipY=a.flipY,this.unpackAlignment=a.unpackAlignment,this.colorSpace=a.colorSpace,this.renderTarget=a.renderTarget,this.isRenderTargetTexture=a.isRenderTargetTexture,this.isArrayTexture=a.isArrayTexture,this.userData=JSON.parse(JSON.stringify(a.userData)),this.needsUpdate=!0,this}setValues(a){for(let e in a){let t=a[e];if(t===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&t&&i.isVector2&&t.isVector2||i&&t&&i.isVector3&&t.isVector3||i&&t&&i.isMatrix3&&t.isMatrix3?i.copy(t):this[e]=t}}toJSON(a){let e=a===void 0||typeof a=="string";if(!e&&a.textures[this.uuid]!==void 0)return a.textures[this.uuid];let t={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(a).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),e||(a.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(a){if(this.mapping!==_l)return a;if(a.applyMatrix3(this.matrix),a.x<0||a.x>1)switch(this.wrapS){case ge:a.x=a.x-Math.floor(a.x);break;case Vi:a.x=a.x<0?0:1;break;case is:Math.abs(Math.floor(a.x)%2)===1?a.x=Math.ceil(a.x)-a.x:a.x=a.x-Math.floor(a.x);break}if(a.y<0||a.y>1)switch(this.wrapT){case ge:a.y=a.y-Math.floor(a.y);break;case Vi:a.y=a.y<0?0:1;break;case is:Math.abs(Math.floor(a.y)%2)===1?a.y=Math.ceil(a.y)-a.y:a.y=a.y-Math.floor(a.y);break}return this.flipY&&(a.y=1-a.y),a}set needsUpdate(a){a===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(a){a===!0&&this.pmremVersion++}};et.DEFAULT_IMAGE=null;et.DEFAULT_MAPPING=_l;et.DEFAULT_ANISOTROPY=1;var Pa=class n{constructor(a=0,e=0,t=0,i=1){n.prototype.isVector4=!0,this.x=a,this.y=e,this.z=t,this.w=i}get width(){return this.z}set width(a){this.z=a}get height(){return this.w}set height(a){this.w=a}set(a,e,t,i){return this.x=a,this.y=e,this.z=t,this.w=i,this}setScalar(a){return this.x=a,this.y=a,this.z=a,this.w=a,this}setX(a){return this.x=a,this}setY(a){return this.y=a,this}setZ(a){return this.z=a,this}setW(a){return this.w=a,this}setComponent(a,e){switch(a){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+a)}return this}getComponent(a){switch(a){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+a)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(a){return this.x=a.x,this.y=a.y,this.z=a.z,this.w=a.w!==void 0?a.w:1,this}add(a){return this.x+=a.x,this.y+=a.y,this.z+=a.z,this.w+=a.w,this}addScalar(a){return this.x+=a,this.y+=a,this.z+=a,this.w+=a,this}addVectors(a,e){return this.x=a.x+e.x,this.y=a.y+e.y,this.z=a.z+e.z,this.w=a.w+e.w,this}addScaledVector(a,e){return this.x+=a.x*e,this.y+=a.y*e,this.z+=a.z*e,this.w+=a.w*e,this}sub(a){return this.x-=a.x,this.y-=a.y,this.z-=a.z,this.w-=a.w,this}subScalar(a){return this.x-=a,this.y-=a,this.z-=a,this.w-=a,this}subVectors(a,e){return this.x=a.x-e.x,this.y=a.y-e.y,this.z=a.z-e.z,this.w=a.w-e.w,this}multiply(a){return this.x*=a.x,this.y*=a.y,this.z*=a.z,this.w*=a.w,this}multiplyScalar(a){return this.x*=a,this.y*=a,this.z*=a,this.w*=a,this}applyMatrix4(a){let e=this.x,t=this.y,i=this.z,r=this.w,s=a.elements;return this.x=s[0]*e+s[4]*t+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*t+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*t+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*t+s[11]*i+s[15]*r,this}divide(a){return this.x/=a.x,this.y/=a.y,this.z/=a.z,this.w/=a.w,this}divideScalar(a){return this.multiplyScalar(1/a)}setAxisAngleFromQuaternion(a){this.w=2*Math.acos(a.w);let e=Math.sqrt(1-a.w*a.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=a.x/e,this.y=a.y/e,this.z=a.z/e),this}setAxisAngleFromRotationMatrix(a){let e,t,i,r,f=a.elements,h=f[0],c=f[4],l=f[8],d=f[1],u=f[5],m=f[9],I=f[2],M=f[6],p=f[10];if(Math.abs(c-d)<.01&&Math.abs(l-I)<.01&&Math.abs(m-M)<.01){if(Math.abs(c+d)<.1&&Math.abs(l+I)<.1&&Math.abs(m+M)<.1&&Math.abs(h+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,$=(u+1)/2,U=(p+1)/2,N=(c+d)/4,V=(l+I)/4,K=(m+M)/4;return y>$&&y>U?y<.01?(t=0,i=.707106781,r=.707106781):(t=Math.sqrt(y),i=N/t,r=V/t):$>U?$<.01?(t=.707106781,i=0,r=.707106781):(i=Math.sqrt($),t=N/i,r=K/i):U<.01?(t=.707106781,i=.707106781,r=0):(r=Math.sqrt(U),t=V/r,i=K/r),this.set(t,i,r,e),this}let R=Math.sqrt((M-m)*(M-m)+(l-I)*(l-I)+(d-c)*(d-c));return Math.abs(R)<.001&&(R=1),this.x=(M-m)/R,this.y=(l-I)/R,this.z=(d-c)/R,this.w=Math.acos((h+u+p-1)/2),this}setFromMatrixPosition(a){let e=a.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(a){return this.x=Math.min(this.x,a.x),this.y=Math.min(this.y,a.y),this.z=Math.min(this.z,a.z),this.w=Math.min(this.w,a.w),this}max(a){return this.x=Math.max(this.x,a.x),this.y=Math.max(this.y,a.y),this.z=Math.max(this.z,a.z),this.w=Math.max(this.w,a.w),this}clamp(a,e){return this.x=oe(this.x,a.x,e.x),this.y=oe(this.y,a.y,e.y),this.z=oe(this.z,a.z,e.z),this.w=oe(this.w,a.w,e.w),this}clampScalar(a,e){return this.x=oe(this.x,a,e),this.y=oe(this.y,a,e),this.z=oe(this.z,a,e),this.w=oe(this.w,a,e),this}clampLength(a,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(oe(t,a,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(a){return this.x*a.x+this.y*a.y+this.z*a.z+this.w*a.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(a){return this.normalize().multiplyScalar(a)}lerp(a,e){return this.x+=(a.x-this.x)*e,this.y+=(a.y-this.y)*e,this.z+=(a.z-this.z)*e,this.w+=(a.w-this.w)*e,this}lerpVectors(a,e,t){return this.x=a.x+(e.x-a.x)*t,this.y=a.y+(e.y-a.y)*t,this.z=a.z+(e.z-a.z)*t,this.w=a.w+(e.w-a.w)*t,this}equals(a){return a.x===this.x&&a.y===this.y&&a.z===this.z&&a.w===this.w}fromArray(a,e=0){return this.x=a[e],this.y=a[e+1],this.z=a[e+2],this.w=a[e+3],this}toArray(a=[],e=0){return a[e]=this.x,a[e+1]=this.y,a[e+2]=this.z,a[e+3]=this.w,a}fromBufferAttribute(a,e){return this.x=a.getX(e),this.y=a.getY(e),this.z=a.getZ(e),this.w=a.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vf=class extends en{constructor(a=1,e=1,t={}){super(),t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xa,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},t),this.isRenderTarget=!0,this.width=a,this.height=e,this.depth=t.depth,this.scissor=new Pa(0,0,a,e),this.scissorTest=!1,this.viewport=new Pa(0,0,a,e);let i={width:a,height:e,depth:t.depth},r=new et(i);this.textures=[];let s=t.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(t),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview}_setTextureOptions(a={}){let e={minFilter:Xa,generateMipmaps:!1,flipY:!1,internalFormat:null};a.mapping!==void 0&&(e.mapping=a.mapping),a.wrapS!==void 0&&(e.wrapS=a.wrapS),a.wrapT!==void 0&&(e.wrapT=a.wrapT),a.wrapR!==void 0&&(e.wrapR=a.wrapR),a.magFilter!==void 0&&(e.magFilter=a.magFilter),a.minFilter!==void 0&&(e.minFilter=a.minFilter),a.format!==void 0&&(e.format=a.format),a.type!==void 0&&(e.type=a.type),a.anisotropy!==void 0&&(e.anisotropy=a.anisotropy),a.colorSpace!==void 0&&(e.colorSpace=a.colorSpace),a.flipY!==void 0&&(e.flipY=a.flipY),a.generateMipmaps!==void 0&&(e.generateMipmaps=a.generateMipmaps),a.internalFormat!==void 0&&(e.internalFormat=a.internalFormat);for(let t=0;t<this.textures.length;t++)this.textures[t].setValues(e)}get texture(){return this.textures[0]}set texture(a){this.textures[0]=a}set depthTexture(a){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),a!==null&&(a.renderTarget=this),this._depthTexture=a}get depthTexture(){return this._depthTexture}setSize(a,e,t=1){if(this.width!==a||this.height!==e||this.depth!==t){this.width=a,this.height=e,this.depth=t;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=a,this.textures[i].image.height=e,this.textures[i].image.depth=t,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,a,e),this.scissor.set(0,0,a,e)}clone(){return new this.constructor().copy(this)}copy(a){this.width=a.width,this.height=a.height,this.depth=a.depth,this.scissor.copy(a.scissor),this.scissorTest=a.scissorTest,this.viewport.copy(a.viewport),this.textures.length=0;for(let e=0,t=a.textures.length;e<t;e++){this.textures[e]=a.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},a.textures[e].image);this.textures[e].source=new os(i)}return this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,a.depthTexture!==null&&(this.depthTexture=a.depthTexture.clone()),this.samples=a.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends Vf{constructor(a=1,e=1,t={}){super(a,e,t),this.isWebGLRenderTarget=!0}},io=class extends et{constructor(a=null,e=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:a,width:e,height:t,depth:i},this.magFilter=mt,this.minFilter=mt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(a){this.layerUpdates.add(a)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kf=class extends et{constructor(a=null,e=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:a,width:e,height:t,depth:i},this.magFilter=mt,this.minFilter=mt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(a=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=a,this.max=e}set(a,e){return this.min.copy(a),this.max.copy(e),this}setFromArray(a){this.makeEmpty();for(let e=0,t=a.length;e<t;e+=3)this.expandByPoint(ui.fromArray(a,e));return this}setFromBufferAttribute(a){this.makeEmpty();for(let e=0,t=a.count;e<t;e++)this.expandByPoint(ui.fromBufferAttribute(a,e));return this}setFromPoints(a){this.makeEmpty();for(let e=0,t=a.length;e<t;e++)this.expandByPoint(a[e]);return this}setFromCenterAndSize(a,e){let t=ui.copy(e).multiplyScalar(.5);return this.min.copy(a).sub(t),this.max.copy(a).add(t),this}setFromObject(a,e=!1){return this.makeEmpty(),this.expandByObject(a,e)}clone(){return new this.constructor().copy(this)}copy(a){return this.min.copy(a.min),this.max.copy(a.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(a){return this.isEmpty()?a.set(0,0,0):a.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(a){return this.isEmpty()?a.set(0,0,0):a.subVectors(this.max,this.min)}expandByPoint(a){return this.min.min(a),this.max.max(a),this}expandByVector(a){return this.min.sub(a),this.max.add(a),this}expandByScalar(a){return this.min.addScalar(-a),this.max.addScalar(a),this}expandByObject(a,e=!1){a.updateWorldMatrix(!1,!1);let t=a.geometry;if(t!==void 0){let r=t.getAttribute("position");if(e===!0&&r!==void 0&&a.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)a.isMesh===!0?a.getVertexPosition(s,ui):ui.fromBufferAttribute(r,s),ui.applyMatrix4(a.matrixWorld),this.expandByPoint(ui);else a.boundingBox!==void 0?(a.boundingBox===null&&a.computeBoundingBox(),Wo.copy(a.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)),Wo.applyMatrix4(a.matrixWorld),this.union(Wo)}let i=a.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],e);return this}containsPoint(a){return a.x>=this.min.x&&a.x<=this.max.x&&a.y>=this.min.y&&a.y<=this.max.y&&a.z>=this.min.z&&a.z<=this.max.z}containsBox(a){return this.min.x<=a.min.x&&a.max.x<=this.max.x&&this.min.y<=a.min.y&&a.max.y<=this.max.y&&this.min.z<=a.min.z&&a.max.z<=this.max.z}getParameter(a,e){return e.set((a.x-this.min.x)/(this.max.x-this.min.x),(a.y-this.min.y)/(this.max.y-this.min.y),(a.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(a){return a.max.x>=this.min.x&&a.min.x<=this.max.x&&a.max.y>=this.min.y&&a.min.y<=this.max.y&&a.max.z>=this.min.z&&a.min.z<=this.max.z}intersectsSphere(a){return this.clampPoint(a.center,ui),ui.distanceToSquared(a.center)<=a.radius*a.radius}intersectsPlane(a){let e,t;return a.normal.x>0?(e=a.normal.x*this.min.x,t=a.normal.x*this.max.x):(e=a.normal.x*this.max.x,t=a.normal.x*this.min.x),a.normal.y>0?(e+=a.normal.y*this.min.y,t+=a.normal.y*this.max.y):(e+=a.normal.y*this.max.y,t+=a.normal.y*this.min.y),a.normal.z>0?(e+=a.normal.z*this.min.z,t+=a.normal.z*this.max.z):(e+=a.normal.z*this.max.z,t+=a.normal.z*this.min.z),e<=-a.constant&&t>=-a.constant}intersectsTriangle(a){if(this.isEmpty())return!1;this.getCenter(js),zo.subVectors(this.max,js),Ar.subVectors(a.a,js),Gr.subVectors(a.b,js),xr.subVectors(a.c,js),Rn.subVectors(Gr,Ar),Un.subVectors(xr,Gr),Yn.subVectors(Ar,xr);let e=[0,-Rn.z,Rn.y,0,-Un.z,Un.y,0,-Yn.z,Yn.y,Rn.z,0,-Rn.x,Un.z,0,-Un.x,Yn.z,0,-Yn.x,-Rn.y,Rn.x,0,-Un.y,Un.x,0,-Yn.y,Yn.x,0];return!fl(e,Ar,Gr,xr,zo)||(e=[1,0,0,0,1,0,0,0,1],!fl(e,Ar,Gr,xr,zo))?!1:(af.crossVectors(Rn,Un),e=[af.x,af.y,af.z],fl(e,Ar,Gr,xr,zo))}clampPoint(a,e){return e.copy(a).clamp(this.min,this.max)}distanceToPoint(a){return this.clampPoint(a,ui).distanceTo(a)}getBoundingSphere(a){return this.isEmpty()?a.makeEmpty():(this.getCenter(a.center),a.radius=this.getSize(ui).length()*.5),a}intersect(a){return this.min.max(a.min),this.max.min(a.max),this.isEmpty()&&this.makeEmpty(),this}union(a){return this.min.min(a.min),this.max.max(a.max),this}applyMatrix4(a){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(a),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(a),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(a),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(a),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(a),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(a),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(a),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(a),this.setFromPoints(ki),this)}translate(a){return this.min.add(a),this.max.add(a),this}equals(a){return a.min.equals(this.min)&&a.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(a){return this.min.fromArray(a.min),this.max.fromArray(a.max),this}},ki=[new F,new F,new F,new F,new F,new F,new F,new F],ui=new F,Wo=new Zt,Ar=new F,Gr=new F,xr=new F,Rn=new F,Un=new F,Yn=new F,js=new F,zo=new F,af=new F,Zn=new F;function fl(n,a,e,t,i){for(let r=0,s=n.length-3;r<=s;r+=3){Zn.fromArray(n,r);let o=i.x*Math.abs(Zn.x)+i.y*Math.abs(Zn.y)+i.z*Math.abs(Zn.z),f=a.dot(Zn),h=e.dot(Zn),c=t.dot(Zn);if(Math.max(-Math.max(f,h,c),Math.min(f,h,c))>o)return!1}return!0}var U9=new Zt,ks=new F,hl=new F,at=class{constructor(a=new F,e=-1){this.isSphere=!0,this.center=a,this.radius=e}set(a,e){return this.center.copy(a),this.radius=e,this}setFromPoints(a,e){let t=this.center;e!==void 0?t.copy(e):U9.setFromPoints(a).getCenter(t);let i=0;for(let r=0,s=a.length;r<s;r++)i=Math.max(i,t.distanceToSquared(a[r]));return this.radius=Math.sqrt(i),this}copy(a){return this.center.copy(a.center),this.radius=a.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(a){return a.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(a){return a.distanceTo(this.center)-this.radius}intersectsSphere(a){let e=this.radius+a.radius;return a.center.distanceToSquared(this.center)<=e*e}intersectsBox(a){return a.intersectsSphere(this)}intersectsPlane(a){return Math.abs(a.distanceToPoint(this.center))<=this.radius}clampPoint(a,e){let t=this.center.distanceToSquared(a);return e.copy(a),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(a){return this.isEmpty()?(a.makeEmpty(),a):(a.set(this.center,this.center),a.expandByScalar(this.radius),a)}applyMatrix4(a){return this.center.applyMatrix4(a),this.radius=this.radius*a.getMaxScaleOnAxis(),this}translate(a){return this.center.add(a),this}expandByPoint(a){if(this.isEmpty())return this.center.copy(a),this.radius=0,this;ks.subVectors(a,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),i=(t-this.radius)*.5;this.center.addScaledVector(ks,i/t),this.radius+=i}return this}union(a){return a.isEmpty()?this:this.isEmpty()?(this.copy(a),this):(this.center.equals(a.center)===!0?this.radius=Math.max(this.radius,a.radius):(hl.subVectors(a.center,this.center).setLength(a.radius),this.expandByPoint(ks.copy(a.center).add(hl)),this.expandByPoint(ks.copy(a.center).sub(hl))),this)}equals(a){return a.center.equals(this.center)&&a.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(a){return this.radius=a.radius,this.center.fromArray(a.center),this}},_i=new F,cl=new F,ef=new F,bn=new F,ll=new F,tf=new F,dl=new F,nr=class{constructor(a=new F,e=new F(0,0,-1)){this.origin=a,this.direction=e}set(a,e){return this.origin.copy(a),this.direction.copy(e),this}copy(a){return this.origin.copy(a.origin),this.direction.copy(a.direction),this}at(a,e){return e.copy(this.origin).addScaledVector(this.direction,a)}lookAt(a){return this.direction.copy(a).sub(this.origin).normalize(),this}recast(a){return this.origin.copy(this.at(a,_i)),this}closestPointToPoint(a,e){e.subVectors(a,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(a){return Math.sqrt(this.distanceSqToPoint(a))}distanceSqToPoint(a){let e=_i.subVectors(a,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(a):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(a))}distanceSqToSegment(a,e,t,i){cl.copy(a).add(e).multiplyScalar(.5),ef.copy(e).sub(a).normalize(),bn.copy(this.origin).sub(cl);let r=a.distanceTo(e)*.5,s=-this.direction.dot(ef),o=bn.dot(this.direction),f=-bn.dot(ef),h=bn.lengthSq(),c=Math.abs(1-s*s),l,d,u,m;if(c>0)if(l=s*f-o,d=s*o-f,m=r*c,l>=0)if(d>=-m)if(d<=m){let I=1/c;l*=I,d*=I,u=l*(l+s*d+2*o)+d*(s*l+d+2*f)+h}else d=r,l=Math.max(0,-(s*d+o)),u=-l*l+d*(d+2*f)+h;else d=-r,l=Math.max(0,-(s*d+o)),u=-l*l+d*(d+2*f)+h;else d<=-m?(l=Math.max(0,-(-s*r+o)),d=l>0?-r:Math.min(Math.max(-r,-f),r),u=-l*l+d*(d+2*f)+h):d<=m?(l=0,d=Math.min(Math.max(-r,-f),r),u=d*(d+2*f)+h):(l=Math.max(0,-(s*r+o)),d=l>0?r:Math.min(Math.max(-r,-f),r),u=-l*l+d*(d+2*f)+h);else d=s>0?-r:r,l=Math.max(0,-(s*d+o)),u=-l*l+d*(d+2*f)+h;return t&&t.copy(this.origin).addScaledVector(this.direction,l),i&&i.copy(cl).addScaledVector(ef,d),u}intersectSphere(a,e){_i.subVectors(a.center,this.origin);let t=_i.dot(this.direction),i=_i.dot(_i)-t*t,r=a.radius*a.radius;if(i>r)return null;let s=Math.sqrt(r-i),o=t-s,f=t+s;return f<0?null:o<0?this.at(f,e):this.at(o,e)}intersectsSphere(a){return a.radius<0?!1:this.distanceSqToPoint(a.center)<=a.radius*a.radius}distanceToPlane(a){let e=a.normal.dot(this.direction);if(e===0)return a.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(a.normal)+a.constant)/e;return t>=0?t:null}intersectPlane(a,e){let t=this.distanceToPlane(a);return t===null?null:this.at(t,e)}intersectsPlane(a){let e=a.distanceToPoint(this.origin);return e===0||a.normal.dot(this.direction)*e<0}intersectBox(a,e){let t,i,r,s,o,f,h=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,d=this.origin;return h>=0?(t=(a.min.x-d.x)*h,i=(a.max.x-d.x)*h):(t=(a.max.x-d.x)*h,i=(a.min.x-d.x)*h),c>=0?(r=(a.min.y-d.y)*c,s=(a.max.y-d.y)*c):(r=(a.max.y-d.y)*c,s=(a.min.y-d.y)*c),t>s||r>i||((r>t||isNaN(t))&&(t=r),(s<i||isNaN(i))&&(i=s),l>=0?(o=(a.min.z-d.z)*l,f=(a.max.z-d.z)*l):(o=(a.max.z-d.z)*l,f=(a.min.z-d.z)*l),t>f||o>i)||((o>t||t!==t)&&(t=o),(f<i||i!==i)&&(i=f),i<0)?null:this.at(t>=0?t:i,e)}intersectsBox(a){return this.intersectBox(a,_i)!==null}intersectTriangle(a,e,t,i,r){ll.subVectors(e,a),tf.subVectors(t,a),dl.crossVectors(ll,tf);let s=this.direction.dot(dl),o;if(s>0){if(i)return null;o=1}else if(s<0)o=-1,s=-s;else return null;bn.subVectors(this.origin,a);let f=o*this.direction.dot(tf.crossVectors(bn,tf));if(f<0)return null;let h=o*this.direction.dot(ll.cross(bn));if(h<0||f+h>s)return null;let c=-o*bn.dot(dl);return c<0?null:this.at(c/s,r)}applyMatrix4(a){return this.origin.applyMatrix4(a),this.direction.transformDirection(a),this}equals(a){return a.origin.equals(this.origin)&&a.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ia=class n{constructor(a,e,t,i,r,s,o,f,h,c,l,d,u,m,I,M){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],a!==void 0&&this.set(a,e,t,i,r,s,o,f,h,c,l,d,u,m,I,M)}set(a,e,t,i,r,s,o,f,h,c,l,d,u,m,I,M){let p=this.elements;return p[0]=a,p[4]=e,p[8]=t,p[12]=i,p[1]=r,p[5]=s,p[9]=o,p[13]=f,p[2]=h,p[6]=c,p[10]=l,p[14]=d,p[3]=u,p[7]=m,p[11]=I,p[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(a){let e=this.elements,t=a.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],this}copyPosition(a){let e=this.elements,t=a.elements;return e[12]=t[12],e[13]=t[13],e[14]=t[14],this}setFromMatrix3(a){let e=a.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(a,e,t){return a.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(a,e,t){return this.set(a.x,e.x,t.x,0,a.y,e.y,t.y,0,a.z,e.z,t.z,0,0,0,0,1),this}extractRotation(a){let e=this.elements,t=a.elements,i=1/jr.setFromMatrixColumn(a,0).length(),r=1/jr.setFromMatrixColumn(a,1).length(),s=1/jr.setFromMatrixColumn(a,2).length();return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=0,e[4]=t[4]*r,e[5]=t[5]*r,e[6]=t[6]*r,e[7]=0,e[8]=t[8]*s,e[9]=t[9]*s,e[10]=t[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(a){let e=this.elements,t=a.x,i=a.y,r=a.z,s=Math.cos(t),o=Math.sin(t),f=Math.cos(i),h=Math.sin(i),c=Math.cos(r),l=Math.sin(r);if(a.order==="XYZ"){let d=s*c,u=s*l,m=o*c,I=o*l;e[0]=f*c,e[4]=-f*l,e[8]=h,e[1]=u+m*h,e[5]=d-I*h,e[9]=-o*f,e[2]=I-d*h,e[6]=m+u*h,e[10]=s*f}else if(a.order==="YXZ"){let d=f*c,u=f*l,m=h*c,I=h*l;e[0]=d+I*o,e[4]=m*o-u,e[8]=s*h,e[1]=s*l,e[5]=s*c,e[9]=-o,e[2]=u*o-m,e[6]=I+d*o,e[10]=s*f}else if(a.order==="ZXY"){let d=f*c,u=f*l,m=h*c,I=h*l;e[0]=d-I*o,e[4]=-s*l,e[8]=m+u*o,e[1]=u+m*o,e[5]=s*c,e[9]=I-d*o,e[2]=-s*h,e[6]=o,e[10]=s*f}else if(a.order==="ZYX"){let d=s*c,u=s*l,m=o*c,I=o*l;e[0]=f*c,e[4]=m*h-u,e[8]=d*h+I,e[1]=f*l,e[5]=I*h+d,e[9]=u*h-m,e[2]=-h,e[6]=o*f,e[10]=s*f}else if(a.order==="YZX"){let d=s*f,u=s*h,m=o*f,I=o*h;e[0]=f*c,e[4]=I-d*l,e[8]=m*l+u,e[1]=l,e[5]=s*c,e[9]=-o*c,e[2]=-h*c,e[6]=u*l+m,e[10]=d-I*l}else if(a.order==="XZY"){let d=s*f,u=s*h,m=o*f,I=o*h;e[0]=f*c,e[4]=-l,e[8]=h*c,e[1]=d*l+I,e[5]=s*c,e[9]=u*l-m,e[2]=m*l-u,e[6]=o*c,e[10]=I*l+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(a){return this.compose(b9,a,N9)}lookAt(a,e,t){let i=this.elements;return _t.subVectors(a,e),_t.lengthSq()===0&&(_t.z=1),_t.normalize(),Nn.crossVectors(t,_t),Nn.lengthSq()===0&&(Math.abs(t.z)===1?_t.x+=1e-4:_t.z+=1e-4,_t.normalize(),Nn.crossVectors(t,_t)),Nn.normalize(),nf.crossVectors(_t,Nn),i[0]=Nn.x,i[4]=nf.x,i[8]=_t.x,i[1]=Nn.y,i[5]=nf.y,i[9]=_t.y,i[2]=Nn.z,i[6]=nf.z,i[10]=_t.z,this}multiply(a){return this.multiplyMatrices(this,a)}premultiply(a){return this.multiplyMatrices(a,this)}multiplyMatrices(a,e){let t=a.elements,i=e.elements,r=this.elements,s=t[0],o=t[4],f=t[8],h=t[12],c=t[1],l=t[5],d=t[9],u=t[13],m=t[2],I=t[6],M=t[10],p=t[14],R=t[3],y=t[7],$=t[11],U=t[15],N=i[0],V=i[4],K=i[8],b=i[12],J=i[1],T=i[5],w=i[9],C=i[13],L=i[2],A=i[6],q=i[10],j=i[14],v=i[3],X=i[7],ia=i[11],la=i[15];return r[0]=s*N+o*J+f*L+h*v,r[4]=s*V+o*T+f*A+h*X,r[8]=s*K+o*w+f*q+h*ia,r[12]=s*b+o*C+f*j+h*la,r[1]=c*N+l*J+d*L+u*v,r[5]=c*V+l*T+d*A+u*X,r[9]=c*K+l*w+d*q+u*ia,r[13]=c*b+l*C+d*j+u*la,r[2]=m*N+I*J+M*L+p*v,r[6]=m*V+I*T+M*A+p*X,r[10]=m*K+I*w+M*q+p*ia,r[14]=m*b+I*C+M*j+p*la,r[3]=R*N+y*J+$*L+U*v,r[7]=R*V+y*T+$*A+U*X,r[11]=R*K+y*w+$*q+U*ia,r[15]=R*b+y*C+$*j+U*la,this}multiplyScalar(a){let e=this.elements;return e[0]*=a,e[4]*=a,e[8]*=a,e[12]*=a,e[1]*=a,e[5]*=a,e[9]*=a,e[13]*=a,e[2]*=a,e[6]*=a,e[10]*=a,e[14]*=a,e[3]*=a,e[7]*=a,e[11]*=a,e[15]*=a,this}determinant(){let a=this.elements,e=a[0],t=a[4],i=a[8],r=a[12],s=a[1],o=a[5],f=a[9],h=a[13],c=a[2],l=a[6],d=a[10],u=a[14],m=a[3],I=a[7],M=a[11],p=a[15];return m*(+r*f*l-i*h*l-r*o*d+t*h*d+i*o*u-t*f*u)+I*(+e*f*u-e*h*d+r*s*d-i*s*u+i*h*c-r*f*c)+M*(+e*h*l-e*o*u-r*s*l+t*s*u+r*o*c-t*h*c)+p*(-i*o*c-e*f*l+e*o*d+i*s*l-t*s*d+t*f*c)}transpose(){let a=this.elements,e;return e=a[1],a[1]=a[4],a[4]=e,e=a[2],a[2]=a[8],a[8]=e,e=a[6],a[6]=a[9],a[9]=e,e=a[3],a[3]=a[12],a[12]=e,e=a[7],a[7]=a[13],a[13]=e,e=a[11],a[11]=a[14],a[14]=e,this}setPosition(a,e,t){let i=this.elements;return a.isVector3?(i[12]=a.x,i[13]=a.y,i[14]=a.z):(i[12]=a,i[13]=e,i[14]=t),this}invert(){let a=this.elements,e=a[0],t=a[1],i=a[2],r=a[3],s=a[4],o=a[5],f=a[6],h=a[7],c=a[8],l=a[9],d=a[10],u=a[11],m=a[12],I=a[13],M=a[14],p=a[15],R=l*M*h-I*d*h+I*f*u-o*M*u-l*f*p+o*d*p,y=m*d*h-c*M*h-m*f*u+s*M*u+c*f*p-s*d*p,$=c*I*h-m*l*h+m*o*u-s*I*u-c*o*p+s*l*p,U=m*l*f-c*I*f-m*o*d+s*I*d+c*o*M-s*l*M,N=e*R+t*y+i*$+r*U;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/N;return a[0]=R*V,a[1]=(I*d*r-l*M*r-I*i*u+t*M*u+l*i*p-t*d*p)*V,a[2]=(o*M*r-I*f*r+I*i*h-t*M*h-o*i*p+t*f*p)*V,a[3]=(l*f*r-o*d*r-l*i*h+t*d*h+o*i*u-t*f*u)*V,a[4]=y*V,a[5]=(c*M*r-m*d*r+m*i*u-e*M*u-c*i*p+e*d*p)*V,a[6]=(m*f*r-s*M*r-m*i*h+e*M*h+s*i*p-e*f*p)*V,a[7]=(s*d*r-c*f*r+c*i*h-e*d*h-s*i*u+e*f*u)*V,a[8]=$*V,a[9]=(m*l*r-c*I*r-m*t*u+e*I*u+c*t*p-e*l*p)*V,a[10]=(s*I*r-m*o*r+m*t*h-e*I*h-s*t*p+e*o*p)*V,a[11]=(c*o*r-s*l*r-c*t*h+e*l*h+s*t*u-e*o*u)*V,a[12]=U*V,a[13]=(c*I*i-m*l*i+m*t*d-e*I*d-c*t*M+e*l*M)*V,a[14]=(m*o*i-s*I*i-m*t*f+e*I*f+s*t*M-e*o*M)*V,a[15]=(s*l*i-c*o*i+c*t*f-e*l*f-s*t*d+e*o*d)*V,this}scale(a){let e=this.elements,t=a.x,i=a.y,r=a.z;return e[0]*=t,e[4]*=i,e[8]*=r,e[1]*=t,e[5]*=i,e[9]*=r,e[2]*=t,e[6]*=i,e[10]*=r,e[3]*=t,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let a=this.elements,e=a[0]*a[0]+a[1]*a[1]+a[2]*a[2],t=a[4]*a[4]+a[5]*a[5]+a[6]*a[6],i=a[8]*a[8]+a[9]*a[9]+a[10]*a[10];return Math.sqrt(Math.max(e,t,i))}makeTranslation(a,e,t){return a.isVector3?this.set(1,0,0,a.x,0,1,0,a.y,0,0,1,a.z,0,0,0,1):this.set(1,0,0,a,0,1,0,e,0,0,1,t,0,0,0,1),this}makeRotationX(a){let e=Math.cos(a),t=Math.sin(a);return this.set(1,0,0,0,0,e,-t,0,0,t,e,0,0,0,0,1),this}makeRotationY(a){let e=Math.cos(a),t=Math.sin(a);return this.set(e,0,t,0,0,1,0,0,-t,0,e,0,0,0,0,1),this}makeRotationZ(a){let e=Math.cos(a),t=Math.sin(a);return this.set(e,-t,0,0,t,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(a,e){let t=Math.cos(e),i=Math.sin(e),r=1-t,s=a.x,o=a.y,f=a.z,h=r*s,c=r*o;return this.set(h*s+t,h*o-i*f,h*f+i*o,0,h*o+i*f,c*o+t,c*f-i*s,0,h*f-i*o,c*f+i*s,r*f*f+t,0,0,0,0,1),this}makeScale(a,e,t){return this.set(a,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1),this}makeShear(a,e,t,i,r,s){return this.set(1,t,r,0,a,1,s,0,e,i,1,0,0,0,0,1),this}compose(a,e,t){let i=this.elements,r=e._x,s=e._y,o=e._z,f=e._w,h=r+r,c=s+s,l=o+o,d=r*h,u=r*c,m=r*l,I=s*c,M=s*l,p=o*l,R=f*h,y=f*c,$=f*l,U=t.x,N=t.y,V=t.z;return i[0]=(1-(I+p))*U,i[1]=(u+$)*U,i[2]=(m-y)*U,i[3]=0,i[4]=(u-$)*N,i[5]=(1-(d+p))*N,i[6]=(M+R)*N,i[7]=0,i[8]=(m+y)*V,i[9]=(M-R)*V,i[10]=(1-(d+I))*V,i[11]=0,i[12]=a.x,i[13]=a.y,i[14]=a.z,i[15]=1,this}decompose(a,e,t){let i=this.elements,r=jr.set(i[0],i[1],i[2]).length(),s=jr.set(i[4],i[5],i[6]).length(),o=jr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),a.x=i[12],a.y=i[13],a.z=i[14],mi.copy(this);let h=1/r,c=1/s,l=1/o;return mi.elements[0]*=h,mi.elements[1]*=h,mi.elements[2]*=h,mi.elements[4]*=c,mi.elements[5]*=c,mi.elements[6]*=c,mi.elements[8]*=l,mi.elements[9]*=l,mi.elements[10]*=l,e.setFromRotationMatrix(mi),t.x=r,t.y=s,t.z=o,this}makePerspective(a,e,t,i,r,s,o=Yt,f=!1){let h=this.elements,c=2*r/(e-a),l=2*r/(t-i),d=(e+a)/(e-a),u=(t+i)/(t-i),m,I;if(f)m=r/(s-r),I=s*r/(s-r);else if(o===Yt)m=-(s+r)/(s-r),I=-2*s*r/(s-r);else if(o===to)m=-s/(s-r),I=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=l,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=I,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(a,e,t,i,r,s,o=Yt,f=!1){let h=this.elements,c=2/(e-a),l=2/(t-i),d=-(e+a)/(e-a),u=-(t+i)/(t-i),m,I;if(f)m=1/(s-r),I=s/(s-r);else if(o===Yt)m=-2/(s-r),I=-(s+r)/(s-r);else if(o===to)m=-1/(s-r),I=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=l,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=m,h[14]=I,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(a){let e=this.elements,t=a.elements;for(let i=0;i<16;i++)if(e[i]!==t[i])return!1;return!0}fromArray(a,e=0){for(let t=0;t<16;t++)this.elements[t]=a[t+e];return this}toArray(a=[],e=0){let t=this.elements;return a[e]=t[0],a[e+1]=t[1],a[e+2]=t[2],a[e+3]=t[3],a[e+4]=t[4],a[e+5]=t[5],a[e+6]=t[6],a[e+7]=t[7],a[e+8]=t[8],a[e+9]=t[9],a[e+10]=t[10],a[e+11]=t[11],a[e+12]=t[12],a[e+13]=t[13],a[e+14]=t[14],a[e+15]=t[15],a}},jr=new F,mi=new Ia,b9=new F(0,0,0),N9=new F(1,1,1),Nn=new F,nf=new F,_t=new F,ud=new Ia,md=new Mt,Xt=class n{constructor(a=0,e=0,t=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=a,this._y=e,this._z=t,this._order=i}get x(){return this._x}set x(a){this._x=a,this._onChangeCallback()}get y(){return this._y}set y(a){this._y=a,this._onChangeCallback()}get z(){return this._z}set z(a){this._z=a,this._onChangeCallback()}get order(){return this._order}set order(a){this._order=a,this._onChangeCallback()}set(a,e,t,i=this._order){return this._x=a,this._y=e,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(a){return this._x=a._x,this._y=a._y,this._z=a._z,this._order=a._order,this._onChangeCallback(),this}setFromRotationMatrix(a,e=this._order,t=!0){let i=a.elements,r=i[0],s=i[4],o=i[8],f=i[1],h=i[5],c=i[9],l=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-oe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,t===!0&&this._onChangeCallback(),this}setFromQuaternion(a,e,t){return ud.makeRotationFromQuaternion(a),this.setFromRotationMatrix(ud,e,t)}setFromVector3(a,e=this._order){return this.set(a.x,a.y,a.z,e)}reorder(a){return md.setFromEuler(this),this.setFromQuaternion(md,a)}equals(a){return a._x===this._x&&a._y===this._y&&a._z===this._z&&a._order===this._order}fromArray(a){return this._x=a[0],this._y=a[1],this._z=a[2],a[3]!==void 0&&(this._order=a[3]),this._onChangeCallback(),this}toArray(a=[],e=0){return a[e]=this._x,a[e+1]=this._y,a[e+2]=this._z,a[e+3]=this._order,a}_onChange(a){return this._onChangeCallback=a,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(a){this.mask=(1<<a|0)>>>0}enable(a){this.mask|=1<<a|0}enableAll(){this.mask=-1}toggle(a){this.mask^=1<<a|0}disable(a){this.mask&=~(1<<a|0)}disableAll(){this.mask=0}test(a){return(this.mask&a.mask)!==0}isEnabled(a){return(this.mask&(1<<a|0))!==0}},E9=0,pd=new F,kr=new Mt,Oi=new Ia,rf=new F,_s=new F,J9=new F,P9=new Mt,Md=new F(1,0,0),Id=new F(0,1,0),yd=new F(0,0,1),$d={type:"added"},V9={type:"removed"},_r={type:"childadded",child:null},ul={type:"childremoved",child:null},Ae=class n extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E9++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let a=new F,e=new Xt,t=new Mt,i=new F(1,1,1);function r(){t.setFromEuler(e,!1)}function s(){e.setFromQuaternion(t,void 0,!1)}e._onChange(r),t._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:a},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ia},normalMatrix:{value:new Wa}}),this.matrix=new Ia,this.matrixWorld=new Ia,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(a){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(a),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(a){return this.quaternion.premultiply(a),this}setRotationFromAxisAngle(a,e){this.quaternion.setFromAxisAngle(a,e)}setRotationFromEuler(a){this.quaternion.setFromEuler(a,!0)}setRotationFromMatrix(a){this.quaternion.setFromRotationMatrix(a)}setRotationFromQuaternion(a){this.quaternion.copy(a)}rotateOnAxis(a,e){return kr.setFromAxisAngle(a,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(a,e){return kr.setFromAxisAngle(a,e),this.quaternion.premultiply(kr),this}rotateX(a){return this.rotateOnAxis(Md,a)}rotateY(a){return this.rotateOnAxis(Id,a)}rotateZ(a){return this.rotateOnAxis(yd,a)}translateOnAxis(a,e){return pd.copy(a).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(e)),this}translateX(a){return this.translateOnAxis(Md,a)}translateY(a){return this.translateOnAxis(Id,a)}translateZ(a){return this.translateOnAxis(yd,a)}localToWorld(a){return this.updateWorldMatrix(!0,!1),a.applyMatrix4(this.matrixWorld)}worldToLocal(a){return this.updateWorldMatrix(!0,!1),a.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(a,e,t){a.isVector3?rf.copy(a):rf.set(a,e,t);let i=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(_s,rf,this.up):Oi.lookAt(rf,_s,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),kr.setFromRotationMatrix(Oi),this.quaternion.premultiply(kr.invert()))}add(a){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return a===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",a),this):(a&&a.isObject3D?(a.removeFromParent(),a.parent=this,this.children.push(a),a.dispatchEvent($d),_r.child=a,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",a),this)}remove(a){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let e=this.children.indexOf(a);return e!==-1&&(a.parent=null,this.children.splice(e,1),a.dispatchEvent(V9),ul.child=a,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let a=this.parent;return a!==null&&a.remove(this),this}clear(){return this.remove(...this.children)}attach(a){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),a.parent!==null&&(a.parent.updateWorldMatrix(!0,!1),Oi.multiply(a.parent.matrixWorld)),a.applyMatrix4(Oi),a.removeFromParent(),a.parent=this,this.children.push(a),a.updateWorldMatrix(!1,!0),a.dispatchEvent($d),_r.child=a,this.dispatchEvent(_r),_r.child=null,this}getObjectById(a){return this.getObjectByProperty("id",a)}getObjectByName(a){return this.getObjectByProperty("name",a)}getObjectByProperty(a,e){if(this[a]===e)return this;for(let t=0,i=this.children.length;t<i;t++){let s=this.children[t].getObjectByProperty(a,e);if(s!==void 0)return s}}getObjectsByProperty(a,e,t=[]){this[a]===e&&t.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(a,e,t);return t}getWorldPosition(a){return this.updateWorldMatrix(!0,!1),a.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(a){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,a,J9),a}getWorldScale(a){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,P9,a),a}getWorldDirection(a){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return a.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(a){a(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverse(a)}traverseVisible(a){if(this.visible===!1)return;a(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverseVisible(a)}traverseAncestors(a){let e=this.parent;e!==null&&(a(e),e.traverseAncestors(a))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(a){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].updateMatrixWorld(a)}updateWorldMatrix(a,e){let t=this.parent;if(a===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(a){let e=a===void 0||typeof a=="string",t={};e&&(a={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(a),i.indirectTexture=this._indirectTexture.toJSON(a),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(a)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(a)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(a).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(a).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(a.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let h=0,c=f.length;h<c;h++){let l=f[h];r(a.shapes,l)}else r(a.shapes,f)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(a.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,h=this.material.length;f<h;f++)o.push(r(a.materials,this.material[f]));i.material=o}else i.material=r(a.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(a).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];i.animations.push(r(a.animations,f))}}if(e){let o=s(a.geometries),f=s(a.materials),h=s(a.textures),c=s(a.images),l=s(a.shapes),d=s(a.skeletons),u=s(a.animations),m=s(a.nodes);o.length>0&&(t.geometries=o),f.length>0&&(t.materials=f),h.length>0&&(t.textures=h),c.length>0&&(t.images=c),l.length>0&&(t.shapes=l),d.length>0&&(t.skeletons=d),u.length>0&&(t.animations=u),m.length>0&&(t.nodes=m)}return t.object=i,t;function s(o){let f=[];for(let h in o){let c=o[h];delete c.metadata,f.push(c)}return f}}clone(a){return new this.constructor().copy(this,a)}copy(a,e=!0){if(this.name=a.name,this.up.copy(a.up),this.position.copy(a.position),this.rotation.order=a.rotation.order,this.quaternion.copy(a.quaternion),this.scale.copy(a.scale),this.matrix.copy(a.matrix),this.matrixWorld.copy(a.matrixWorld),this.matrixAutoUpdate=a.matrixAutoUpdate,this.matrixWorldAutoUpdate=a.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=a.matrixWorldNeedsUpdate,this.layers.mask=a.layers.mask,this.visible=a.visible,this.castShadow=a.castShadow,this.receiveShadow=a.receiveShadow,this.frustumCulled=a.frustumCulled,this.renderOrder=a.renderOrder,this.animations=a.animations.slice(),this.userData=JSON.parse(JSON.stringify(a.userData)),e===!0)for(let t=0;t<a.children.length;t++){let i=a.children[t];this.add(i.clone())}return this}};Ae.DEFAULT_UP=new F(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new F,Yi=new F,ml=new F,Zi=new F,Or=new F,Yr=new F,Rd=new F,pl=new F,Ml=new F,Il=new F,yl=new Pa,$l=new Pa,Rl=new Pa,Pn=class n{constructor(a=new F,e=new F,t=new F){this.a=a,this.b=e,this.c=t}static getNormal(a,e,t,i){i.subVectors(t,e),pi.subVectors(a,e),i.cross(pi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(a,e,t,i,r){pi.subVectors(i,e),Yi.subVectors(t,e),ml.subVectors(a,e);let s=pi.dot(pi),o=pi.dot(Yi),f=pi.dot(ml),h=Yi.dot(Yi),c=Yi.dot(ml),l=s*h-o*o;if(l===0)return r.set(0,0,0),null;let d=1/l,u=(h*f-o*c)*d,m=(s*c-o*f)*d;return r.set(1-u-m,m,u)}static containsPoint(a,e,t,i){return this.getBarycoord(a,e,t,i,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(a,e,t,i,r,s,o,f){return this.getBarycoord(a,e,t,i,Zi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,Zi.x),f.addScaledVector(s,Zi.y),f.addScaledVector(o,Zi.z),f)}static getInterpolatedAttribute(a,e,t,i,r,s){return yl.setScalar(0),$l.setScalar(0),Rl.setScalar(0),yl.fromBufferAttribute(a,e),$l.fromBufferAttribute(a,t),Rl.fromBufferAttribute(a,i),s.setScalar(0),s.addScaledVector(yl,r.x),s.addScaledVector($l,r.y),s.addScaledVector(Rl,r.z),s}static isFrontFacing(a,e,t,i){return pi.subVectors(t,e),Yi.subVectors(a,e),pi.cross(Yi).dot(i)<0}set(a,e,t){return this.a.copy(a),this.b.copy(e),this.c.copy(t),this}setFromPointsAndIndices(a,e,t,i){return this.a.copy(a[e]),this.b.copy(a[t]),this.c.copy(a[i]),this}setFromAttributeAndIndices(a,e,t,i){return this.a.fromBufferAttribute(a,e),this.b.fromBufferAttribute(a,t),this.c.fromBufferAttribute(a,i),this}clone(){return new this.constructor().copy(this)}copy(a){return this.a.copy(a.a),this.b.copy(a.b),this.c.copy(a.c),this}getArea(){return pi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),pi.cross(Yi).length()*.5}getMidpoint(a){return a.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(a){return n.getNormal(this.a,this.b,this.c,a)}getPlane(a){return a.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(a,e){return n.getBarycoord(a,this.a,this.b,this.c,e)}getInterpolation(a,e,t,i,r){return n.getInterpolation(a,this.a,this.b,this.c,e,t,i,r)}containsPoint(a){return n.containsPoint(a,this.a,this.b,this.c)}isFrontFacing(a){return n.isFrontFacing(this.a,this.b,this.c,a)}intersectsBox(a){return a.intersectsTriangle(this)}closestPointToPoint(a,e){let t=this.a,i=this.b,r=this.c,s,o;Or.subVectors(i,t),Yr.subVectors(r,t),pl.subVectors(a,t);let f=Or.dot(pl),h=Yr.dot(pl);if(f<=0&&h<=0)return e.copy(t);Ml.subVectors(a,i);let c=Or.dot(Ml),l=Yr.dot(Ml);if(c>=0&&l<=c)return e.copy(i);let d=f*l-c*h;if(d<=0&&f>=0&&c<=0)return s=f/(f-c),e.copy(t).addScaledVector(Or,s);Il.subVectors(a,r);let u=Or.dot(Il),m=Yr.dot(Il);if(m>=0&&u<=m)return e.copy(r);let I=u*h-f*m;if(I<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(t).addScaledVector(Yr,o);let M=c*m-u*l;if(M<=0&&l-c>=0&&u-m>=0)return Rd.subVectors(r,i),o=(l-c)/(l-c+(u-m)),e.copy(i).addScaledVector(Rd,o);let p=1/(M+I+d);return s=I*p,o=d*p,e.copy(t).addScaledVector(Or,s).addScaledVector(Yr,o)}equals(a){return a.a.equals(this.a)&&a.b.equals(this.b)&&a.c.equals(this.c)}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},sf={h:0,s:0,l:0};function Ul(n,a,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(a-n)*6*e:e<1/2?a:e<2/3?n+(a-n)*6*(2/3-e):n}var ca=class{constructor(a,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(a,e,t)}set(a,e,t){if(e===void 0&&t===void 0){let i=a;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(a,e,t);return this}setScalar(a){return this.r=a,this.g=a,this.b=a,this}setHex(a,e=ye){return a=Math.floor(a),this.r=(a>>16&255)/255,this.g=(a>>8&255)/255,this.b=(a&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(a,e,t,i=ce.workingColorSpace){return this.r=a,this.g=e,this.b=t,ce.colorSpaceToWorking(this,i),this}setHSL(a,e,t,i=ce.workingColorSpace){if(a=n2(a,1),e=oe(e,0,1),t=oe(t,0,1),e===0)this.r=this.g=this.b=t;else{let r=t<=.5?t*(1+e):t+e-t*e,s=2*t-r;this.r=Ul(s,r,a+1/3),this.g=Ul(s,r,a),this.b=Ul(s,r,a-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(a,e=ye){function t(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+a+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(a)){let r,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+a)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(a)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+a)}else if(a&&a.length>0)return this.setColorName(a,e);return this}setColorName(a,e=ye){let t=Tu[a.toLowerCase()];return t!==void 0?this.setHex(t,e):console.warn("THREE.Color: Unknown color "+a),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(a){return this.r=a.r,this.g=a.g,this.b=a.b,this}copySRGBToLinear(a){return this.r=zi(a.r),this.g=zi(a.g),this.b=zi(a.b),this}copyLinearToSRGB(a){return this.r=es(a.r),this.g=es(a.g),this.b=es(a.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(a=ye){return ce.workingToColorSpace(Nt.copy(this),a),Math.round(oe(Nt.r*255,0,255))*65536+Math.round(oe(Nt.g*255,0,255))*256+Math.round(oe(Nt.b*255,0,255))}getHexString(a=ye){return("000000"+this.getHex(a).toString(16)).slice(-6)}getHSL(a,e=ce.workingColorSpace){ce.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,i=Nt.g,r=Nt.b,s=Math.max(t,i,r),o=Math.min(t,i,r),f,h,c=(o+s)/2;if(o===s)f=0,h=0;else{let l=s-o;switch(h=c<=.5?l/(s+o):l/(2-s-o),s){case t:f=(i-r)/l+(i<r?6:0);break;case i:f=(r-t)/l+2;break;case r:f=(t-i)/l+4;break}f/=6}return a.h=f,a.s=h,a.l=c,a}getRGB(a,e=ce.workingColorSpace){return ce.workingToColorSpace(Nt.copy(this),e),a.r=Nt.r,a.g=Nt.g,a.b=Nt.b,a}getStyle(a=ye){ce.workingToColorSpace(Nt.copy(this),a);let e=Nt.r,t=Nt.g,i=Nt.b;return a!==ye?`color(${a} ${e.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(a,e,t){return this.getHSL(En),this.setHSL(En.h+a,En.s+e,En.l+t)}add(a){return this.r+=a.r,this.g+=a.g,this.b+=a.b,this}addColors(a,e){return this.r=a.r+e.r,this.g=a.g+e.g,this.b=a.b+e.b,this}addScalar(a){return this.r+=a,this.g+=a,this.b+=a,this}sub(a){return this.r=Math.max(0,this.r-a.r),this.g=Math.max(0,this.g-a.g),this.b=Math.max(0,this.b-a.b),this}multiply(a){return this.r*=a.r,this.g*=a.g,this.b*=a.b,this}multiplyScalar(a){return this.r*=a,this.g*=a,this.b*=a,this}lerp(a,e){return this.r+=(a.r-this.r)*e,this.g+=(a.g-this.g)*e,this.b+=(a.b-this.b)*e,this}lerpColors(a,e,t){return this.r=a.r+(e.r-a.r)*t,this.g=a.g+(e.g-a.g)*t,this.b=a.b+(e.b-a.b)*t,this}lerpHSL(a,e){this.getHSL(En),a.getHSL(sf);let t=ao(En.h,sf.h,e),i=ao(En.s,sf.s,e),r=ao(En.l,sf.l,e);return this.setHSL(t,i,r),this}setFromVector3(a){return this.r=a.x,this.g=a.y,this.b=a.z,this}applyMatrix3(a){let e=this.r,t=this.g,i=this.b,r=a.elements;return this.r=r[0]*e+r[3]*t+r[6]*i,this.g=r[1]*e+r[4]*t+r[7]*i,this.b=r[2]*e+r[5]*t+r[8]*i,this}equals(a){return a.r===this.r&&a.g===this.g&&a.b===this.b}fromArray(a,e=0){return this.r=a[e],this.g=a[e+1],this.b=a[e+2],this}toArray(a=[],e=0){return a[e]=this.r,a[e+1]=this.g,a[e+2]=this.b,a}fromBufferAttribute(a,e){return this.r=a.getX(e),this.g=a.getY(e),this.b=a.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new ca;ca.NAMES=Tu;var K9=0,Ht=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K9++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=an,this.side=ut,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ef,this.blendDst=ts,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ca(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zn,this.stencilZFail=zn,this.stencilZPass=zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(a){this._alphaTest>0!=a>0&&this.version++,this._alphaTest=a}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(a){if(a!==void 0)for(let e in a){let t=a[e];if(t===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[e]=t}}toJSON(a){let e=a===void 0||typeof a=="string";e&&(a={textures:{},images:{}});let t={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(a).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(a).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(a).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(t.sheenColorMap=this.sheenColorMap.toJSON(a).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(t.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(a).uuid),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(a).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(a).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(a).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(a).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(a).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(a).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(a).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(a).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(a).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(a).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(a).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(a).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(a).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(a).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(a).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(a).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(a).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(a).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(a).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(a).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(a).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==an&&(t.blending=this.blending),this.side!==ut&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==Ef&&(t.blendSrc=this.blendSrc),this.blendDst!==ts&&(t.blendDst=this.blendDst),this.blendEquation!==Qi&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zn&&(t.stencilFail=this.stencilFail),this.stencilZFail!==zn&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==zn&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(r){let s=[];for(let o in r){let f=r[o];delete f.metadata,s.push(f)}return s}if(e){let r=i(a.textures),s=i(a.images);r.length>0&&(t.textures=r),s.length>0&&(t.images=s)}return t}clone(){return new this.constructor().copy(this)}copy(a){this.name=a.name,this.blending=a.blending,this.side=a.side,this.vertexColors=a.vertexColors,this.opacity=a.opacity,this.transparent=a.transparent,this.blendSrc=a.blendSrc,this.blendDst=a.blendDst,this.blendEquation=a.blendEquation,this.blendSrcAlpha=a.blendSrcAlpha,this.blendDstAlpha=a.blendDstAlpha,this.blendEquationAlpha=a.blendEquationAlpha,this.blendColor.copy(a.blendColor),this.blendAlpha=a.blendAlpha,this.depthFunc=a.depthFunc,this.depthTest=a.depthTest,this.depthWrite=a.depthWrite,this.stencilWriteMask=a.stencilWriteMask,this.stencilFunc=a.stencilFunc,this.stencilRef=a.stencilRef,this.stencilFuncMask=a.stencilFuncMask,this.stencilFail=a.stencilFail,this.stencilZFail=a.stencilZFail,this.stencilZPass=a.stencilZPass,this.stencilWrite=a.stencilWrite;let e=a.clippingPlanes,t=null;if(e!==null){let i=e.length;t=new Array(i);for(let r=0;r!==i;++r)t[r]=e[r].clone()}return this.clippingPlanes=t,this.clipIntersection=a.clipIntersection,this.clipShadows=a.clipShadows,this.shadowSide=a.shadowSide,this.colorWrite=a.colorWrite,this.precision=a.precision,this.polygonOffset=a.polygonOffset,this.polygonOffsetFactor=a.polygonOffsetFactor,this.polygonOffsetUnits=a.polygonOffsetUnits,this.dithering=a.dithering,this.alphaTest=a.alphaTest,this.alphaHash=a.alphaHash,this.alphaToCoverage=a.alphaToCoverage,this.premultipliedAlpha=a.premultipliedAlpha,this.forceSinglePass=a.forceSinglePass,this.visible=a.visible,this.toneMapped=a.toneMapped,this.userData=JSON.parse(JSON.stringify(a.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(a){a===!0&&this.version++}},It=class extends Ht{constructor(a){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ca(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(a)}copy(a){return super.copy(a),this.color.copy(a.color),this.map=a.map,this.lightMap=a.lightMap,this.lightMapIntensity=a.lightMapIntensity,this.aoMap=a.aoMap,this.aoMapIntensity=a.aoMapIntensity,this.specularMap=a.specularMap,this.alphaMap=a.alphaMap,this.envMap=a.envMap,this.envMapRotation.copy(a.envMapRotation),this.combine=a.combine,this.reflectivity=a.reflectivity,this.refractionRatio=a.refractionRatio,this.wireframe=a.wireframe,this.wireframeLinewidth=a.wireframeLinewidth,this.wireframeLinecap=a.wireframeLinecap,this.wireframeLinejoin=a.wireframeLinejoin,this.fog=a.fog,this}},Wi=Q9();function Q9(){let n=new ArrayBuffer(4),a=new Float32Array(n),e=new Uint32Array(n),t=new Uint32Array(512),i=new Uint32Array(512);for(let f=0;f<256;++f){let h=f-127;h<-27?(t[f]=0,t[f|256]=32768,i[f]=24,i[f|256]=24):h<-14?(t[f]=1024>>-h-14,t[f|256]=1024>>-h-14|32768,i[f]=-h-1,i[f|256]=-h-1):h<=15?(t[f]=h+15<<10,t[f|256]=h+15<<10|32768,i[f]=13,i[f|256]=13):h<128?(t[f]=31744,t[f|256]=64512,i[f]=24,i[f|256]=24):(t[f]=31744,t[f|256]=64512,i[f]=13,i[f|256]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let f=1;f<1024;++f){let h=f<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[f]=h|c}for(let f=1024;f<2048;++f)r[f]=939524096+(f-1024<<13);for(let f=1;f<31;++f)s[f]=f<<23;s[31]=1199570944,s[32]=2147483648;for(let f=33;f<63;++f)s[f]=2147483648+(f-32<<23);s[63]=3347054592;for(let f=1;f<64;++f)f!==32&&(o[f]=1024);return{floatView:a,uint32View:e,baseTable:t,shiftTable:i,mantissaTable:r,exponentTable:s,offsetTable:o}}function T9(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=oe(n,-65504,65504),Wi.floatView[0]=n;let a=Wi.uint32View[0],e=a>>23&511;return Wi.baseTable[e]+((a&8388607)>>Wi.shiftTable[e])}function F9(n){let a=n>>10;return Wi.uint32View[0]=Wi.mantissaTable[Wi.offsetTable[a]+(n&1023)]+Wi.exponentTable[a],Wi.floatView[0]}var Wt=class{static toHalfFloat(a){return T9(a)}static fromHalfFloat(a){return F9(a)}},ze=new F,of=new Da,S9=0,re=class{constructor(a,e,t=!1){if(Array.isArray(a))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S9++}),this.name="",this.array=a,this.itemSize=e,this.count=a!==void 0?a.length/e:0,this.normalized=t,this.usage=Jf,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(a){a===!0&&this.version++}setUsage(a){return this.usage=a,this}addUpdateRange(a,e){this.updateRanges.push({start:a,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(a){return this.name=a.name,this.array=new a.array.constructor(a.array),this.itemSize=a.itemSize,this.count=a.count,this.normalized=a.normalized,this.usage=a.usage,this.gpuType=a.gpuType,this}copyAt(a,e,t){a*=this.itemSize,t*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[a+i]=e.array[t+i];return this}copyArray(a){return this.array.set(a),this}applyMatrix3(a){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)of.fromBufferAttribute(this,e),of.applyMatrix3(a),this.setXY(e,of.x,of.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(a),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(a){for(let e=0,t=this.count;e<t;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(a),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(a){for(let e=0,t=this.count;e<t;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(a),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(a){for(let e=0,t=this.count;e<t;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(a),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(a,e=0){return this.array.set(a,e),this}getComponent(a,e){let t=this.array[a*this.itemSize+e];return this.normalized&&(t=Mi(t,this.array)),t}setComponent(a,e,t){return this.normalized&&(t=Ee(t,this.array)),this.array[a*this.itemSize+e]=t,this}getX(a){let e=this.array[a*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(a,e){return this.normalized&&(e=Ee(e,this.array)),this.array[a*this.itemSize]=e,this}getY(a){let e=this.array[a*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(a,e){return this.normalized&&(e=Ee(e,this.array)),this.array[a*this.itemSize+1]=e,this}getZ(a){let e=this.array[a*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(a,e){return this.normalized&&(e=Ee(e,this.array)),this.array[a*this.itemSize+2]=e,this}getW(a){let e=this.array[a*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(a,e){return this.normalized&&(e=Ee(e,this.array)),this.array[a*this.itemSize+3]=e,this}setXY(a,e,t){return a*=this.itemSize,this.normalized&&(e=Ee(e,this.array),t=Ee(t,this.array)),this.array[a+0]=e,this.array[a+1]=t,this}setXYZ(a,e,t,i){return a*=this.itemSize,this.normalized&&(e=Ee(e,this.array),t=Ee(t,this.array),i=Ee(i,this.array)),this.array[a+0]=e,this.array[a+1]=t,this.array[a+2]=i,this}setXYZW(a,e,t,i,r){return a*=this.itemSize,this.normalized&&(e=Ee(e,this.array),t=Ee(t,this.array),i=Ee(i,this.array),r=Ee(r,this.array)),this.array[a+0]=e,this.array[a+1]=t,this.array[a+2]=i,this.array[a+3]=r,this}onUpload(a){return this.onUploadCallback=a,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let a={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(a.name=this.name),this.usage!==Jf&&(a.usage=this.usage),a}};var rr=class extends re{constructor(a,e,t){super(new Uint16Array(a),e,t)}};var ro=class extends re{constructor(a,e,t){super(new Uint32Array(a),e,t)}};var Aa=class extends re{constructor(a,e,t){super(new Float32Array(a),e,t)}},g9=0,ni=new Ia,bl=new Ae,Zr=new F,Ot=new Zt,Os=new Zt,st=new F,ee=class n extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g9++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(a){return Array.isArray(a)?this.index=new(s2(a)?ro:rr)(a,1):this.index=a,this}setIndirect(a){return this.indirect=a,this}getIndirect(){return this.indirect}getAttribute(a){return this.attributes[a]}setAttribute(a,e){return this.attributes[a]=e,this}deleteAttribute(a){return delete this.attributes[a],this}hasAttribute(a){return this.attributes[a]!==void 0}addGroup(a,e,t=0){this.groups.push({start:a,count:e,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(a,e){this.drawRange.start=a,this.drawRange.count=e}applyMatrix4(a){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(a),e.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let r=new Wa().getNormalMatrix(a);t.applyNormalMatrix(r),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(a),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(a){return ni.makeRotationFromQuaternion(a),this.applyMatrix4(ni),this}rotateX(a){return ni.makeRotationX(a),this.applyMatrix4(ni),this}rotateY(a){return ni.makeRotationY(a),this.applyMatrix4(ni),this}rotateZ(a){return ni.makeRotationZ(a),this.applyMatrix4(ni),this}translate(a,e,t){return ni.makeTranslation(a,e,t),this.applyMatrix4(ni),this}scale(a,e,t){return ni.makeScale(a,e,t),this.applyMatrix4(ni),this}lookAt(a){return bl.lookAt(a),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(a){let e=this.getAttribute("position");if(e===void 0){let t=[];for(let i=0,r=a.length;i<r;i++){let s=a[i];t.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Aa(t,3))}else{let t=Math.min(a.length,e.count);for(let i=0;i<t;i++){let r=a[i];e.setXYZ(i,r.x,r.y,r.z||0)}a.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let a=this.attributes.position,e=this.morphAttributes.position;if(a&&a.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(a!==void 0){if(this.boundingBox.setFromBufferAttribute(a),e)for(let t=0,i=e.length;t<i;t++){let r=e[t];Ot.setFromBufferAttribute(r),this.morphTargetsRelative?(st.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(st),st.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(st)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new at);let a=this.attributes.position,e=this.morphAttributes.position;if(a&&a.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(a){let t=this.boundingSphere.center;if(Ot.setFromBufferAttribute(a),e)for(let r=0,s=e.length;r<s;r++){let o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(st.addVectors(Ot.min,Os.min),Ot.expandByPoint(st),st.addVectors(Ot.max,Os.max),Ot.expandByPoint(st)):(Ot.expandByPoint(Os.min),Ot.expandByPoint(Os.max))}Ot.getCenter(t);let i=0;for(let r=0,s=a.count;r<s;r++)st.fromBufferAttribute(a,r),i=Math.max(i,t.distanceToSquared(st));if(e)for(let r=0,s=e.length;r<s;r++){let o=e[r],f=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)st.fromBufferAttribute(o,h),f&&(Zr.fromBufferAttribute(a,h),st.add(Zr)),i=Math.max(i,t.distanceToSquared(st))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let a=this.index,e=this.attributes;if(a===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*t.count),4));let s=this.getAttribute("tangent"),o=[],f=[];for(let K=0;K<t.count;K++)o[K]=new F,f[K]=new F;let h=new F,c=new F,l=new F,d=new Da,u=new Da,m=new Da,I=new F,M=new F;function p(K,b,J){h.fromBufferAttribute(t,K),c.fromBufferAttribute(t,b),l.fromBufferAttribute(t,J),d.fromBufferAttribute(r,K),u.fromBufferAttribute(r,b),m.fromBufferAttribute(r,J),c.sub(h),l.sub(h),u.sub(d),m.sub(d);let T=1/(u.x*m.y-m.x*u.y);isFinite(T)&&(I.copy(c).multiplyScalar(m.y).addScaledVector(l,-u.y).multiplyScalar(T),M.copy(l).multiplyScalar(u.x).addScaledVector(c,-m.x).multiplyScalar(T),o[K].add(I),o[b].add(I),o[J].add(I),f[K].add(M),f[b].add(M),f[J].add(M))}let R=this.groups;R.length===0&&(R=[{start:0,count:a.count}]);for(let K=0,b=R.length;K<b;++K){let J=R[K],T=J.start,w=J.count;for(let C=T,L=T+w;C<L;C+=3)p(a.getX(C+0),a.getX(C+1),a.getX(C+2))}let y=new F,$=new F,U=new F,N=new F;function V(K){U.fromBufferAttribute(i,K),N.copy(U);let b=o[K];y.copy(b),y.sub(U.multiplyScalar(U.dot(b))).normalize(),$.crossVectors(N,b);let T=$.dot(f[K])<0?-1:1;s.setXYZW(K,y.x,y.y,y.z,T)}for(let K=0,b=R.length;K<b;++K){let J=R[K],T=J.start,w=J.count;for(let C=T,L=T+w;C<L;C+=3)V(a.getX(C+0)),V(a.getX(C+1)),V(a.getX(C+2))}}computeVertexNormals(){let a=this.index,e=this.getAttribute("position");if(e!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",t);else for(let d=0,u=t.count;d<u;d++)t.setXYZ(d,0,0,0);let i=new F,r=new F,s=new F,o=new F,f=new F,h=new F,c=new F,l=new F;if(a)for(let d=0,u=a.count;d<u;d+=3){let m=a.getX(d+0),I=a.getX(d+1),M=a.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,I),s.fromBufferAttribute(e,M),c.subVectors(s,r),l.subVectors(i,r),c.cross(l),o.fromBufferAttribute(t,m),f.fromBufferAttribute(t,I),h.fromBufferAttribute(t,M),o.add(c),f.add(c),h.add(c),t.setXYZ(m,o.x,o.y,o.z),t.setXYZ(I,f.x,f.y,f.z),t.setXYZ(M,h.x,h.y,h.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),s.fromBufferAttribute(e,d+2),c.subVectors(s,r),l.subVectors(i,r),c.cross(l),t.setXYZ(d+0,c.x,c.y,c.z),t.setXYZ(d+1,c.x,c.y,c.z),t.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let a=this.attributes.normal;for(let e=0,t=a.count;e<t;e++)st.fromBufferAttribute(a,e),st.normalize(),a.setXYZ(e,st.x,st.y,st.z)}toNonIndexed(){function a(o,f){let h=o.array,c=o.itemSize,l=o.normalized,d=new h.constructor(f.length*c),u=0,m=0;for(let I=0,M=f.length;I<M;I++){o.isInterleavedBufferAttribute?u=f[I]*o.data.stride+o.offset:u=f[I]*c;for(let p=0;p<c;p++)d[m++]=h[u++]}return new re(d,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,t=this.index.array,i=this.attributes;for(let o in i){let f=i[o],h=a(f,t);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let f=[],h=r[o];for(let c=0,l=h.length;c<l;c++){let d=h[c],u=a(d,t);f.push(u)}e.morphAttributes[o]=f}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,f=s.length;o<f;o++){let h=s[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let a={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),Object.keys(this.userData).length>0&&(a.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let h in f)f[h]!==void 0&&(a[h]=f[h]);return a}a.data={attributes:{}};let e=this.index;e!==null&&(a.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let t=this.attributes;for(let f in t){let h=t[f];a.data.attributes[f]=h.toJSON(a.data)}let i={},r=!1;for(let f in this.morphAttributes){let h=this.morphAttributes[f],c=[];for(let l=0,d=h.length;l<d;l++){let u=h[l];c.push(u.toJSON(a.data))}c.length>0&&(i[f]=c,r=!0)}r&&(a.data.morphAttributes=i,a.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(a.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(a.data.boundingSphere=o.toJSON()),a}clone(){return new this.constructor().copy(this)}copy(a){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=a.name;let t=a.index;t!==null&&this.setIndex(t.clone());let i=a.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let r=a.morphAttributes;for(let h in r){let c=[],l=r[h];for(let d=0,u=l.length;d<u;d++)c.push(l[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=a.morphTargetsRelative;let s=a.groups;for(let h=0,c=s.length;h<c;h++){let l=s[h];this.addGroup(l.start,l.count,l.materialIndex)}let o=a.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=a.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=a.drawRange.start,this.drawRange.count=a.drawRange.count,this.userData=a.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ud=new Ia,Xn=new nr,ff=new at,bd=new F,hf=new F,cf=new F,lf=new F,Nl=new F,df=new F,Nd=new F,uf=new F,Ua=class extends Ae{constructor(a=new ee,e=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=a,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(a,e){return super.copy(a,e),a.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=a.morphTargetInfluences.slice()),a.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},a.morphTargetDictionary)),this.material=Array.isArray(a.material)?a.material.slice():a.material,this.geometry=a.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(a,e){let t=this.geometry,i=t.attributes.position,r=t.morphAttributes.position,s=t.morphTargetsRelative;e.fromBufferAttribute(i,a);let o=this.morphTargetInfluences;if(r&&o){df.set(0,0,0);for(let f=0,h=r.length;f<h;f++){let c=o[f],l=r[f];c!==0&&(Nl.fromBufferAttribute(l,a),s?df.addScaledVector(Nl,c):df.addScaledVector(Nl.sub(e),c))}e.add(df)}return e}raycast(a,e){let t=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),ff.copy(t.boundingSphere),ff.applyMatrix4(r),Xn.copy(a.ray).recast(a.near),!(ff.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(ff,bd)===null||Xn.origin.distanceToSquared(bd)>(a.far-a.near)**2))&&(Ud.copy(r).invert(),Xn.copy(a.ray).applyMatrix4(Ud),!(t.boundingBox!==null&&Xn.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(a,e,Xn)))}_computeIntersections(a,e,t){let i,r=this.geometry,s=this.material,o=r.index,f=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,l=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,I=d.length;m<I;m++){let M=d[m],p=s[M.materialIndex],R=Math.max(M.start,u.start),y=Math.min(o.count,Math.min(M.start+M.count,u.start+u.count));for(let $=R,U=y;$<U;$+=3){let N=o.getX($),V=o.getX($+1),K=o.getX($+2);i=mf(this,p,a,t,h,c,l,N,V,K),i&&(i.faceIndex=Math.floor($/3),i.face.materialIndex=M.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),I=Math.min(o.count,u.start+u.count);for(let M=m,p=I;M<p;M+=3){let R=o.getX(M),y=o.getX(M+1),$=o.getX(M+2);i=mf(this,s,a,t,h,c,l,R,y,$),i&&(i.faceIndex=Math.floor(M/3),e.push(i))}}else if(f!==void 0)if(Array.isArray(s))for(let m=0,I=d.length;m<I;m++){let M=d[m],p=s[M.materialIndex],R=Math.max(M.start,u.start),y=Math.min(f.count,Math.min(M.start+M.count,u.start+u.count));for(let $=R,U=y;$<U;$+=3){let N=$,V=$+1,K=$+2;i=mf(this,p,a,t,h,c,l,N,V,K),i&&(i.faceIndex=Math.floor($/3),i.face.materialIndex=M.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),I=Math.min(f.count,u.start+u.count);for(let M=m,p=I;M<p;M+=3){let R=M,y=M+1,$=M+2;i=mf(this,s,a,t,h,c,l,R,y,$),i&&(i.faceIndex=Math.floor(M/3),e.push(i))}}}};function H9(n,a,e,t,i,r,s,o){let f;if(a.side===yt?f=t.intersectTriangle(s,r,i,!0,o):f=t.intersectTriangle(i,r,s,a.side===ut,o),f===null)return null;uf.copy(o),uf.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(uf);return h<e.near||h>e.far?null:{distance:h,point:uf.clone(),object:n}}function mf(n,a,e,t,i,r,s,o,f,h){n.getVertexPosition(o,hf),n.getVertexPosition(f,cf),n.getVertexPosition(h,lf);let c=H9(n,a,e,t,hf,cf,lf,Nd);if(c){let l=new F;Pn.getBarycoord(Nd,hf,cf,lf,l),i&&(c.uv=Pn.getInterpolatedAttribute(i,o,f,h,l,new Da)),r&&(c.uv1=Pn.getInterpolatedAttribute(r,o,f,h,l,new Da)),s&&(c.normal=Pn.getInterpolatedAttribute(s,o,f,h,l,new F),c.normal.dot(t.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:f,c:h,normal:new F,materialIndex:0};Pn.getNormal(hf,cf,lf,d.normal),c.face=d,c.barycoord=l}return c}var fs=class n extends ee{constructor(a=1,e=1,t=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:a,height:e,depth:t,widthSegments:i,heightSegments:r,depthSegments:s};let o=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let f=[],h=[],c=[],l=[],d=0,u=0;m("z","y","x",-1,-1,t,e,a,s,r,0),m("z","y","x",1,-1,t,e,-a,s,r,1),m("x","z","y",1,1,a,t,e,i,s,2),m("x","z","y",1,-1,a,t,-e,i,s,3),m("x","y","z",1,-1,a,e,t,i,r,4),m("x","y","z",-1,-1,a,e,-t,i,r,5),this.setIndex(f),this.setAttribute("position",new Aa(h,3)),this.setAttribute("normal",new Aa(c,3)),this.setAttribute("uv",new Aa(l,2));function m(I,M,p,R,y,$,U,N,V,K,b){let J=$/V,T=U/K,w=$/2,C=U/2,L=N/2,A=V+1,q=K+1,j=0,v=0,X=new F;for(let ia=0;ia<q;ia++){let la=ia*T-C;for(let Va=0;Va<A;Va++){let Ya=Va*J-w;X[I]=Ya*R,X[M]=la*y,X[p]=L,h.push(X.x,X.y,X.z),X[I]=0,X[M]=0,X[p]=N>0?1:-1,c.push(X.x,X.y,X.z),l.push(Va/V),l.push(1-ia/K),j+=1}}for(let ia=0;ia<K;ia++)for(let la=0;la<V;la++){let Va=d+la+A*ia,Ya=d+la+A*(ia+1),ie=d+(la+1)+A*(ia+1),za=d+(la+1)+A*ia;f.push(Va,Ya,za),f.push(Ya,ie,za),v+=6}o.addGroup(u,v,b),u+=v,d+=j}}copy(a){return super.copy(a),this.parameters=Object.assign({},a.parameters),this}static fromJSON(a){return new n(a.width,a.height,a.depth,a.widthSegments,a.heightSegments,a.depthSegments)}};function Mr(n){let a={};for(let e in n){a[e]={};for(let t in n[e]){let i=n[e][t];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),a[e][t]=null):a[e][t]=i.clone():Array.isArray(i)?a[e][t]=i.slice():a[e][t]=i}}return a}function Jt(n){let a={};for(let e=0;e<n.length;e++){let t=Mr(n[e]);for(let i in t)a[i]=t[i]}return a}function w9(n){let a=[];for(let e=0;e<n.length;e++)a.push(n[e].clone());return a}function o2(n){let a=n.getRenderTarget();return a===null?n.outputColorSpace:a.isXRRenderTarget===!0?a.texture.colorSpace:ce.workingColorSpace}var Fu={clone:Mr,merge:Jt},C9=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D9=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ba=class extends Ht{constructor(a){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C9,this.fragmentShader=D9,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,a!==void 0&&this.setValues(a)}copy(a){return super.copy(a),this.fragmentShader=a.fragmentShader,this.vertexShader=a.vertexShader,this.uniforms=Mr(a.uniforms),this.uniformsGroups=w9(a.uniformsGroups),this.defines=Object.assign({},a.defines),this.wireframe=a.wireframe,this.wireframeLinewidth=a.wireframeLinewidth,this.fog=a.fog,this.lights=a.lights,this.clipping=a.clipping,this.extensions=Object.assign({},a.extensions),this.glslVersion=a.glslVersion,this}toJSON(a){let e=super.toJSON(a);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(a).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}},yi=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ia,this.projectionMatrix=new Ia,this.projectionMatrixInverse=new Ia,this.coordinateSystem=Yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(a,e){return super.copy(a,e),this.matrixWorldInverse.copy(a.matrixWorldInverse),this.projectionMatrix.copy(a.projectionMatrix),this.projectionMatrixInverse.copy(a.projectionMatrixInverse),this.coordinateSystem=a.coordinateSystem,this}getWorldDirection(a){return super.getWorldDirection(a).negate()}updateMatrixWorld(a){super.updateMatrixWorld(a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(a,e){super.updateWorldMatrix(a,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new F,Ed=new Da,Jd=new Da,Se=class extends yi{constructor(a=50,e=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=a,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(a,e){return super.copy(a,e),this.fov=a.fov,this.zoom=a.zoom,this.near=a.near,this.far=a.far,this.focus=a.focus,this.aspect=a.aspect,this.view=a.view===null?null:Object.assign({},a.view),this.filmGauge=a.filmGauge,this.filmOffset=a.filmOffset,this}setFocalLength(a){let e=.5*this.getFilmHeight()/a;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let a=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/a}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(a,e,t){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-a/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-a/Jn.z)}getViewSize(a,e){return this.getViewBounds(a,Ed,Jd),e.subVectors(Jd,Ed)}setViewOffset(a,e,t,i,r,s){this.aspect=a/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=a,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let a=this.near,e=a*Math.tan(zs*.5*this.fov)/this.zoom,t=2*e,i=this.aspect*t,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let f=s.fullWidth,h=s.fullHeight;r+=s.offsetX*i/f,e-=s.offsetY*t/h,i*=s.width/f,t*=s.height/h}let o=this.filmOffset;o!==0&&(r+=a*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-t,a,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(a){let e=super.toJSON(a);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xr=-90,Wr=1,hs=class extends Ae{constructor(a,e,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Se(Xr,Wr,a,e);i.layers=this.layers,this.add(i);let r=new Se(Xr,Wr,a,e);r.layers=this.layers,this.add(r);let s=new Se(Xr,Wr,a,e);s.layers=this.layers,this.add(s);let o=new Se(Xr,Wr,a,e);o.layers=this.layers,this.add(o);let f=new Se(Xr,Wr,a,e);f.layers=this.layers,this.add(f);let h=new Se(Xr,Wr,a,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let a=this.coordinateSystem,e=this.children.concat(),[t,i,r,s,o,f]=e;for(let h of e)this.remove(h);if(a===Yt)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(a===to)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+a);for(let h of e)this.add(h),h.updateMatrixWorld()}update(a,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==a.coordinateSystem&&(this.coordinateSystem=a.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,f,h,c]=this.children,l=a.getRenderTarget(),d=a.getActiveCubeFace(),u=a.getActiveMipmapLevel(),m=a.xr.enabled;a.xr.enabled=!1;let I=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,a.setRenderTarget(t,0,i),a.render(e,r),a.setRenderTarget(t,1,i),a.render(e,s),a.setRenderTarget(t,2,i),a.render(e,o),a.setRenderTarget(t,3,i),a.render(e,f),a.setRenderTarget(t,4,i),a.render(e,h),t.texture.generateMipmaps=I,a.setRenderTarget(t,5,i),a.render(e,c),a.setRenderTarget(l,d,u),a.xr.enabled=m,t.texture.needsPMREMUpdate=!0}},so=class extends et{constructor(a=[],e=ur,t,i,r,s,o,f,h,c){super(a,e,t,i,r,s,o,f,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(a){this.image=a}},Vn=class extends Be{constructor(a=1,e={}){super(a,a,e),this.isWebGLCubeRenderTarget=!0;let t={width:a,height:a,depth:1},i=[t,t,t,t,t,t];this.texture=new so(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(a,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fs(5,5,5),r=new Ba({name:"CubemapFromEquirect",uniforms:Mr(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:yt,blending:Ct});r.uniforms.tEquirect.value=e;let s=new Ua(i,r),o=e.minFilter;return e.minFilter===Ie&&(e.minFilter=Xa),new hs(1,10,this).update(a,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(a,e=!0,t=!0,i=!0){let r=a.getRenderTarget();for(let s=0;s<6;s++)a.setRenderTarget(this,s),a.clear(e,t,i);a.setRenderTarget(r)}},ue=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},v9={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(a){return this._targetRay!==null&&this._targetRay.dispatchEvent(a),this._grip!==null&&this._grip.dispatchEvent(a),this._hand!==null&&this._hand.dispatchEvent(a),this}connect(a){if(a&&a.hand){let e=this._hand;if(e)for(let t of a.hand.values())this._getHandJoint(e,t)}return this.dispatchEvent({type:"connected",data:a}),this}disconnect(a){return this.dispatchEvent({type:"disconnected",data:a}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(a,e,t){let i=null,r=null,s=null,o=this._targetRay,f=this._grip,h=this._hand;if(a&&e.session.visibilityState!=="visible-blurred"){if(h&&a.hand){s=!0;for(let I of a.hand.values()){let M=e.getJointPose(I,t),p=this._getHandJoint(h,I);M!==null&&(p.matrix.fromArray(M.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=M.radius),p.visible=M!==null}let c=h.joints["index-finger-tip"],l=h.joints["thumb-tip"],d=c.position.distanceTo(l.position),u=.02,m=.005;h.inputState.pinching&&d>u+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:a.handedness,target:this})):!h.inputState.pinching&&d<=u-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:a.handedness,target:this}))}else f!==null&&a.gripSpace&&(r=e.getPose(a.gripSpace,t),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(i=e.getPose(a.targetRaySpace,t),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v9)))}return o!==null&&(o.visible=i!==null),f!==null&&(f.visible=r!==null),h!==null&&(h.visible=s!==null),this}_getHandJoint(a,e){if(a.joints[e.jointName]===void 0){let t=new ue;t.matrixAutoUpdate=!1,t.visible=!1,a.joints[e.jointName]=t,a.add(t)}return a.joints[e.jointName]}},oo=class n{constructor(a,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ca(a),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $i=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xt,this.environmentIntensity=1,this.environmentRotation=new Xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(a,e){return super.copy(a,e),a.background!==null&&(this.background=a.background.clone()),a.environment!==null&&(this.environment=a.environment.clone()),a.fog!==null&&(this.fog=a.fog.clone()),this.backgroundBlurriness=a.backgroundBlurriness,this.backgroundIntensity=a.backgroundIntensity,this.backgroundRotation.copy(a.backgroundRotation),this.environmentIntensity=a.environmentIntensity,this.environmentRotation.copy(a.environmentRotation),a.overrideMaterial!==null&&(this.overrideMaterial=a.overrideMaterial.clone()),this.matrixAutoUpdate=a.matrixAutoUpdate,this}toJSON(a){let e=super.toJSON(a);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},tn=class{constructor(a,e){this.isInterleavedBuffer=!0,this.array=a,this.stride=e,this.count=a!==void 0?a.length/e:0,this.usage=Jf,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(a){a===!0&&this.version++}setUsage(a){return this.usage=a,this}addUpdateRange(a,e){this.updateRanges.push({start:a,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(a){return this.array=new a.array.constructor(a.array),this.count=a.count,this.stride=a.stride,this.usage=a.usage,this}copyAt(a,e,t){a*=this.stride,t*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[a+i]=e.array[t+i];return this}set(a,e=0){return this.array.set(a,e),this}clone(a){a.arrayBuffers===void 0&&(a.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),a.arrayBuffers[this.array.buffer._uuid]===void 0&&(a.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(a.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(e,this.stride);return t.setUsage(this.usage),t}onUpload(a){return this.onUploadCallback=a,this}toJSON(a){return a.arrayBuffers===void 0&&(a.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),a.arrayBuffers[this.array.buffer._uuid]===void 0&&(a.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tt=new F,Ft=class n{constructor(a,e,t,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=a,this.itemSize=e,this.offset=t,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(a){this.data.needsUpdate=a}applyMatrix4(a){for(let e=0,t=this.data.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.applyMatrix4(a),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(a){for(let e=0,t=this.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.applyNormalMatrix(a),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}transformDirection(a){for(let e=0,t=this.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.transformDirection(a),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}getComponent(a,e){let t=this.array[a*this.data.stride+this.offset+e];return this.normalized&&(t=Mi(t,this.array)),t}setComponent(a,e,t){return this.normalized&&(t=Ee(t,this.array)),this.data.array[a*this.data.stride+this.offset+e]=t,this}setX(a,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[a*this.data.stride+this.offset]=e,this}setY(a,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[a*this.data.stride+this.offset+1]=e,this}setZ(a,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[a*this.data.stride+this.offset+2]=e,this}setW(a,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[a*this.data.stride+this.offset+3]=e,this}getX(a){let e=this.data.array[a*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(a){let e=this.data.array[a*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(a){let e=this.data.array[a*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(a){let e=this.data.array[a*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(a,e,t){return a=a*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),t=Ee(t,this.array)),this.data.array[a+0]=e,this.data.array[a+1]=t,this}setXYZ(a,e,t,i){return a=a*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),t=Ee(t,this.array),i=Ee(i,this.array)),this.data.array[a+0]=e,this.data.array[a+1]=t,this.data.array[a+2]=i,this}setXYZW(a,e,t,i,r){return a=a*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),t=Ee(t,this.array),i=Ee(i,this.array),r=Ee(r,this.array)),this.data.array[a+0]=e,this.data.array[a+1]=t,this.data.array[a+2]=i,this.data.array[a+3]=r,this}clone(a){if(a===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return a.interleavedBuffers===void 0&&(a.interleavedBuffers={}),a.interleavedBuffers[this.data.uuid]===void 0&&(a.interleavedBuffers[this.data.uuid]=this.data.clone(a)),new n(a.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(a){if(a===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return a.interleavedBuffers===void 0&&(a.interleavedBuffers={}),a.interleavedBuffers[this.data.uuid]===void 0&&(a.interleavedBuffers[this.data.uuid]=this.data.toJSON(a)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Pd=new F,Vd=new Pa,Kd=new Pa,B9=new F,Qd=new Ia,pf=new F,El=new at,Td=new Ia,Jl=new nr,sr=class extends Ua{constructor(a,e){super(a,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fl,this.bindMatrix=new Ia,this.bindMatrixInverse=new Ia,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let a=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let e=a.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,pf),this.boundingBox.expandByPoint(pf)}computeBoundingSphere(){let a=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new at),this.boundingSphere.makeEmpty();let e=a.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,pf),this.boundingSphere.expandByPoint(pf)}copy(a,e){return super.copy(a,e),this.bindMode=a.bindMode,this.bindMatrix.copy(a.bindMatrix),this.bindMatrixInverse.copy(a.bindMatrixInverse),this.skeleton=a.skeleton,a.boundingBox!==null&&(this.boundingBox=a.boundingBox.clone()),a.boundingSphere!==null&&(this.boundingSphere=a.boundingSphere.clone()),this}raycast(a,e){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(i),a.ray.intersectsSphere(El)!==!1&&(Td.copy(i).invert(),Jl.copy(a.ray).applyMatrix4(Td),!(this.boundingBox!==null&&Jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(a,e,Jl)))}getVertexPosition(a,e){return super.getVertexPosition(a,e),this.applyBoneTransform(a,e),e}bind(a,e){this.skeleton=a,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let a=new Pa,e=this.geometry.attributes.skinWeight;for(let t=0,i=e.count;t<i;t++){a.fromBufferAttribute(e,t);let r=1/a.manhattanLength();r!==1/0?a.multiplyScalar(r):a.set(1,0,0,0),e.setXYZW(t,a.x,a.y,a.z,a.w)}}updateMatrixWorld(a){super.updateMatrixWorld(a),this.bindMode===Fl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(a,e){let t=this.skeleton,i=this.geometry;Vd.fromBufferAttribute(i.attributes.skinIndex,a),Kd.fromBufferAttribute(i.attributes.skinWeight,a),Pd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let s=Kd.getComponent(r);if(s!==0){let o=Vd.getComponent(r);Qd.multiplyMatrices(t.bones[o].matrixWorld,t.boneInverses[o]),e.addScaledVector(B9.copy(Pd).applyMatrix4(Qd),s)}}return e.applyMatrix4(this.bindMatrixInverse)}},Kn=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},me=class extends et{constructor(a=null,e=1,t=1,i,r,s,o,f,h=mt,c=mt,l,d){super(null,s,o,f,h,c,i,r,l,d),this.isDataTexture=!0,this.image={data:a,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fd=new Ia,L9=new Ia,fo=class n{constructor(a=[],e=[]){this.uuid=Ii(),this.bones=a.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let a=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(a.length*16),e.length===0)this.calculateInverses();else if(a.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new Ia)}}calculateInverses(){this.boneInverses.length=0;for(let a=0,e=this.bones.length;a<e;a++){let t=new Ia;this.bones[a]&&t.copy(this.bones[a].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let a=0,e=this.bones.length;a<e;a++){let t=this.bones[a];t&&t.matrixWorld.copy(this.boneInverses[a]).invert()}for(let a=0,e=this.bones.length;a<e;a++){let t=this.bones[a];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let a=this.bones,e=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let r=0,s=a.length;r<s;r++){let o=a[r]?a[r].matrixWorld:L9;Fd.multiplyMatrices(o,e[r]),Fd.toArray(t,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let a=Math.sqrt(this.bones.length*4);a=Math.ceil(a/4)*4,a=Math.max(a,4);let e=new Float32Array(a*a*4);e.set(this.boneMatrices);let t=new me(e,a,a,Fe,si);return t.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=t,this}getBoneByName(a){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];if(i.name===a)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(a,e){this.uuid=a.uuid;for(let t=0,i=a.bones.length;t<i;t++){let r=a.bones[t],s=e[r];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),s=new Kn),this.bones.push(s),this.boneInverses.push(new Ia().fromArray(a.boneInverses[t]))}return this.init(),this}toJSON(){let a={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};a.uuid=this.uuid;let e=this.bones,t=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let s=e[i];a.bones.push(s.uuid);let o=t[i];a.boneInverses.push(o.toArray())}return a}},tt=class extends re{constructor(a,e,t,i=1){super(a,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(a){return super.copy(a),this.meshPerAttribute=a.meshPerAttribute,this}toJSON(){let a=super.toJSON();return a.meshPerAttribute=this.meshPerAttribute,a.isInstancedBufferAttribute=!0,a}},zr=new Ia,Sd=new Ia,Mf=[],gd=new Zt,q9=new Ia,Ys=new Ua,Zs=new at,Ti=class extends Ua{constructor(a,e,t){super(a,e),this.isInstancedMesh=!0,this.instanceMatrix=new tt(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,q9)}computeBoundingBox(){let a=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),a.boundingBox===null&&a.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,zr),gd.copy(a.boundingBox).applyMatrix4(zr),this.boundingBox.union(gd)}computeBoundingSphere(){let a=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new at),a.boundingSphere===null&&a.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,zr),Zs.copy(a.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Zs)}copy(a,e){return super.copy(a,e),this.instanceMatrix.copy(a.instanceMatrix),a.morphTexture!==null&&(this.morphTexture=a.morphTexture.clone()),a.instanceColor!==null&&(this.instanceColor=a.instanceColor.clone()),this.count=a.count,a.boundingBox!==null&&(this.boundingBox=a.boundingBox.clone()),a.boundingSphere!==null&&(this.boundingSphere=a.boundingSphere.clone()),this}getColorAt(a,e){e.fromArray(this.instanceColor.array,a*3)}getMatrixAt(a,e){e.fromArray(this.instanceMatrix.array,a*16)}getMorphAt(a,e){let t=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=t.length+1,s=a*r+1;for(let o=0;o<t.length;o++)t[o]=i[s+o]}raycast(a,e){let t=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(t),a.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zr),Sd.multiplyMatrices(t,zr),Ys.matrixWorld=Sd,Ys.raycast(a,Mf);for(let s=0,o=Mf.length;s<o;s++){let f=Mf[s];f.instanceId=r,f.object=this,e.push(f)}Mf.length=0}}setColorAt(a,e){this.instanceColor===null&&(this.instanceColor=new tt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,a*3)}setMatrixAt(a,e){e.toArray(this.instanceMatrix.array,a*16)}setMorphAt(a,e){let t=e.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new me(new Float32Array(i*this.count),i,this.count,Di,si));let r=this.morphTexture.source.data.data,s=0;for(let h=0;h<t.length;h++)s+=t[h];let o=this.geometry.morphTargetsRelative?1:1-s,f=i*a;r[f]=o,r.set(t,f+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pl=new F,A9=new F,G9=new Wa,Pi=class{constructor(a=new F(1,0,0),e=0){this.isPlane=!0,this.normal=a,this.constant=e}set(a,e){return this.normal.copy(a),this.constant=e,this}setComponents(a,e,t,i){return this.normal.set(a,e,t),this.constant=i,this}setFromNormalAndCoplanarPoint(a,e){return this.normal.copy(a),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(a,e,t){let i=Pl.subVectors(t,e).cross(A9.subVectors(a,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,a),this}copy(a){return this.normal.copy(a.normal),this.constant=a.constant,this}normalize(){let a=1/this.normal.length();return this.normal.multiplyScalar(a),this.constant*=a,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(a){return this.normal.dot(a)+this.constant}distanceToSphere(a){return this.distanceToPoint(a.center)-a.radius}projectPoint(a,e){return e.copy(a).addScaledVector(this.normal,-this.distanceToPoint(a))}intersectLine(a,e){let t=a.delta(Pl),i=this.normal.dot(t);if(i===0)return this.distanceToPoint(a.start)===0?e.copy(a.start):null;let r=-(a.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(a.start).addScaledVector(t,r)}intersectsLine(a){let e=this.distanceToPoint(a.start),t=this.distanceToPoint(a.end);return e<0&&t>0||t<0&&e>0}intersectsBox(a){return a.intersectsPlane(this)}intersectsSphere(a){return a.intersectsPlane(this)}coplanarPoint(a){return a.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(a,e){let t=e||G9.getNormalMatrix(a),i=this.coplanarPoint(Pl).applyMatrix4(a),r=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(r),this}translate(a){return this.constant-=a.dot(this.normal),this}equals(a){return a.normal.equals(this.normal)&&a.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wn=new at,x9=new Da(.5,.5),If=new F,ls=class{constructor(a=new Pi,e=new Pi,t=new Pi,i=new Pi,r=new Pi,s=new Pi){this.planes=[a,e,t,i,r,s]}set(a,e,t,i,r,s){let o=this.planes;return o[0].copy(a),o[1].copy(e),o[2].copy(t),o[3].copy(i),o[4].copy(r),o[5].copy(s),this}copy(a){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(a.planes[t]);return this}setFromProjectionMatrix(a,e=Yt,t=!1){let i=this.planes,r=a.elements,s=r[0],o=r[1],f=r[2],h=r[3],c=r[4],l=r[5],d=r[6],u=r[7],m=r[8],I=r[9],M=r[10],p=r[11],R=r[12],y=r[13],$=r[14],U=r[15];if(i[0].setComponents(h-s,u-c,p-m,U-R).normalize(),i[1].setComponents(h+s,u+c,p+m,U+R).normalize(),i[2].setComponents(h+o,u+l,p+I,U+y).normalize(),i[3].setComponents(h-o,u-l,p-I,U-y).normalize(),t)i[4].setComponents(f,d,M,$).normalize(),i[5].setComponents(h-f,u-d,p-M,U-$).normalize();else if(i[4].setComponents(h-f,u-d,p-M,U-$).normalize(),e===Yt)i[5].setComponents(h+f,u+d,p+M,U+$).normalize();else if(e===to)i[5].setComponents(f,d,M,$).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(a){if(a.boundingSphere!==void 0)a.boundingSphere===null&&a.computeBoundingSphere(),Wn.copy(a.boundingSphere).applyMatrix4(a.matrixWorld);else{let e=a.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(a.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(a){Wn.center.set(0,0,0);let e=x9.distanceTo(a.center);return Wn.radius=.7071067811865476+e,Wn.applyMatrix4(a.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(a){let e=this.planes,t=a.center,i=-a.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<i)return!1;return!0}intersectsBox(a){let e=this.planes;for(let t=0;t<6;t++){let i=e[t];if(If.x=i.normal.x>0?a.max.x:a.min.x,If.y=i.normal.y>0?a.max.y:a.min.y,If.z=i.normal.z>0?a.max.z:a.min.z,i.distanceToPoint(If)<0)return!1}return!0}containsPoint(a){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(a)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ds=class extends Ht{constructor(a){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ca(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(a)}copy(a){return super.copy(a),this.color.copy(a.color),this.map=a.map,this.linewidth=a.linewidth,this.linecap=a.linecap,this.linejoin=a.linejoin,this.fog=a.fog,this}},Qf=new F,Tf=new F,Hd=new Ia,Xs=new nr,yf=new at,Vl=new F,wd=new F,or=class extends Ae{constructor(a=new ee,e=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=a,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(a,e){return super.copy(a,e),this.material=Array.isArray(a.material)?a.material.slice():a.material,this.geometry=a.geometry,this}computeLineDistances(){let a=this.geometry;if(a.index===null){let e=a.attributes.position,t=[0];for(let i=1,r=e.count;i<r;i++)Qf.fromBufferAttribute(e,i-1),Tf.fromBufferAttribute(e,i),t[i]=t[i-1],t[i]+=Qf.distanceTo(Tf);a.setAttribute("lineDistance",new Aa(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(a,e){let t=this.geometry,i=this.matrixWorld,r=a.params.Line.threshold,s=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),yf.copy(t.boundingSphere),yf.applyMatrix4(i),yf.radius+=r,a.ray.intersectsSphere(yf)===!1)return;Hd.copy(i).invert(),Xs.copy(a.ray).applyMatrix4(Hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=o*o,h=this.isLineSegments?2:1,c=t.index,d=t.attributes.position;if(c!==null){let u=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);for(let I=u,M=m-1;I<M;I+=h){let p=c.getX(I),R=c.getX(I+1),y=$f(this,a,Xs,f,p,R,I);y&&e.push(y)}if(this.isLineLoop){let I=c.getX(m-1),M=c.getX(u),p=$f(this,a,Xs,f,I,M,m-1);p&&e.push(p)}}else{let u=Math.max(0,s.start),m=Math.min(d.count,s.start+s.count);for(let I=u,M=m-1;I<M;I+=h){let p=$f(this,a,Xs,f,I,I+1,I);p&&e.push(p)}if(this.isLineLoop){let I=$f(this,a,Xs,f,m-1,u,m-1);I&&e.push(I)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $f(n,a,e,t,i,r,s){let o=n.geometry.attributes.position;if(Qf.fromBufferAttribute(o,i),Tf.fromBufferAttribute(o,r),e.distanceSqToSegment(Qf,Tf,Vl,wd)>t)return;Vl.applyMatrix4(n.matrixWorld);let h=a.ray.origin.distanceTo(Vl);if(!(h<a.near||h>a.far))return{distance:h,point:wd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Cd=new F,Dd=new F,ho=class extends or{constructor(a,e){super(a,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let a=this.geometry;if(a.index===null){let e=a.attributes.position,t=[];for(let i=0,r=e.count;i<r;i+=2)Cd.fromBufferAttribute(e,i),Dd.fromBufferAttribute(e,i+1),t[i]=i===0?0:t[i-1],t[i+1]=t[i]+Cd.distanceTo(Dd);a.setAttribute("lineDistance",new Aa(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},co=class extends or{constructor(a,e){super(a,e),this.isLineLoop=!0,this.type="LineLoop"}},us=class extends Ht{constructor(a){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ca(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(a)}copy(a){return super.copy(a),this.color.copy(a.color),this.map=a.map,this.alphaMap=a.alphaMap,this.size=a.size,this.sizeAttenuation=a.sizeAttenuation,this.fog=a.fog,this}},vd=new Ia,Cl=new nr,Rf=new at,Uf=new F,nn=class extends Ae{constructor(a=new ee,e=new us){super(),this.isPoints=!0,this.type="Points",this.geometry=a,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(a,e){return super.copy(a,e),this.material=Array.isArray(a.material)?a.material.slice():a.material,this.geometry=a.geometry,this}raycast(a,e){let t=this.geometry,i=this.matrixWorld,r=a.params.Points.threshold,s=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),Rf.copy(t.boundingSphere),Rf.applyMatrix4(i),Rf.radius+=r,a.ray.intersectsSphere(Rf)===!1)return;vd.copy(i).invert(),Cl.copy(a.ray).applyMatrix4(vd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=o*o,h=t.index,l=t.attributes.position;if(h!==null){let d=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);for(let m=d,I=u;m<I;m++){let M=h.getX(m);Uf.fromBufferAttribute(l,M),Bd(Uf,M,f,i,a,e,this)}}else{let d=Math.max(0,s.start),u=Math.min(l.count,s.start+s.count);for(let m=d,I=u;m<I;m++)Uf.fromBufferAttribute(l,m),Bd(Uf,m,f,i,a,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bd(n,a,e,t,i,r,s){let o=Cl.distanceSqToPoint(n);if(o<e){let f=new F;Cl.closestPointToPoint(n,f),f.applyMatrix4(t);let h=i.ray.origin.distanceTo(f);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:f,index:a,face:null,faceIndex:null,barycoord:null,object:s})}}var zt=class extends et{constructor(a,e,t,i,r,s,o,f,h){super(a,e,t,i,r,s,o,f,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},fr=class extends et{constructor(a,e,t=Ci,i,r,s,o=mt,f=mt,h,c=ns,l=1){if(c!==ns&&c!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:a,height:e,depth:l};super(d,i,r,s,o,f,c,t,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(a){return super.copy(a),this.source=new os(Object.assign({},a.image)),this.compareFunction=a.compareFunction,this}toJSON(a){let e=super.toJSON(a);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lo=class extends et{constructor(a=null){super(),this.sourceTexture=a,this.isExternalTexture=!0}copy(a){return super.copy(a),this.sourceTexture=a.sourceTexture,this}};var rn=class n extends ee{constructor(a=1,e=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:a,height:e,widthSegments:t,heightSegments:i};let r=a/2,s=e/2,o=Math.floor(t),f=Math.floor(i),h=o+1,c=f+1,l=a/o,d=e/f,u=[],m=[],I=[],M=[];for(let p=0;p<c;p++){let R=p*d-s;for(let y=0;y<h;y++){let $=y*l-r;m.push($,-R,0),I.push(0,0,1),M.push(y/o),M.push(1-p/f)}}for(let p=0;p<f;p++)for(let R=0;R<o;R++){let y=R+h*p,$=R+h*(p+1),U=R+1+h*(p+1),N=R+1+h*p;u.push(y,$,N),u.push($,U,N)}this.setIndex(u),this.setAttribute("position",new Aa(m,3)),this.setAttribute("normal",new Aa(I,3)),this.setAttribute("uv",new Aa(M,2))}copy(a){return super.copy(a),this.parameters=Object.assign({},a.parameters),this}static fromJSON(a){return new n(a.width,a.height,a.widthSegments,a.heightSegments)}};var uo=class n extends ee{constructor(a=1,e=32,t=16,i=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:a,widthSegments:e,heightSegments:t,phiStart:i,phiLength:r,thetaStart:s,thetaLength:o},e=Math.max(3,Math.floor(e)),t=Math.max(2,Math.floor(t));let f=Math.min(s+o,Math.PI),h=0,c=[],l=new F,d=new F,u=[],m=[],I=[],M=[];for(let p=0;p<=t;p++){let R=[],y=p/t,$=0;p===0&&s===0?$=.5/e:p===t&&f===Math.PI&&($=-.5/e);for(let U=0;U<=e;U++){let N=U/e;l.x=-a*Math.cos(i+N*r)*Math.sin(s+y*o),l.y=a*Math.cos(s+y*o),l.z=a*Math.sin(i+N*r)*Math.sin(s+y*o),m.push(l.x,l.y,l.z),d.copy(l).normalize(),I.push(d.x,d.y,d.z),M.push(N+$,1-y),R.push(h++)}c.push(R)}for(let p=0;p<t;p++)for(let R=0;R<e;R++){let y=c[p][R+1],$=c[p][R],U=c[p+1][R],N=c[p+1][R+1];(p!==0||s>0)&&u.push(y,$,N),(p!==t-1||f<Math.PI)&&u.push($,U,N)}this.setIndex(u),this.setAttribute("position",new Aa(m,3)),this.setAttribute("normal",new Aa(I,3)),this.setAttribute("uv",new Aa(M,2))}copy(a){return super.copy(a),this.parameters=Object.assign({},a.parameters),this}static fromJSON(a){return new n(a.radius,a.widthSegments,a.heightSegments,a.phiStart,a.phiLength,a.thetaStart,a.thetaLength)}};var Le=class extends Ht{constructor(a){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ca(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ca(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=e2,this.normalScale=new Da(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(a)}copy(a){return super.copy(a),this.defines={STANDARD:""},this.color.copy(a.color),this.roughness=a.roughness,this.metalness=a.metalness,this.map=a.map,this.lightMap=a.lightMap,this.lightMapIntensity=a.lightMapIntensity,this.aoMap=a.aoMap,this.aoMapIntensity=a.aoMapIntensity,this.emissive.copy(a.emissive),this.emissiveMap=a.emissiveMap,this.emissiveIntensity=a.emissiveIntensity,this.bumpMap=a.bumpMap,this.bumpScale=a.bumpScale,this.normalMap=a.normalMap,this.normalMapType=a.normalMapType,this.normalScale.copy(a.normalScale),this.displacementMap=a.displacementMap,this.displacementScale=a.displacementScale,this.displacementBias=a.displacementBias,this.roughnessMap=a.roughnessMap,this.metalnessMap=a.metalnessMap,this.alphaMap=a.alphaMap,this.envMap=a.envMap,this.envMapRotation.copy(a.envMapRotation),this.envMapIntensity=a.envMapIntensity,this.wireframe=a.wireframe,this.wireframeLinewidth=a.wireframeLinewidth,this.wireframeLinecap=a.wireframeLinecap,this.wireframeLinejoin=a.wireframeLinejoin,this.flatShading=a.flatShading,this.fog=a.fog,this}},ot=class extends Le{constructor(a){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Da(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ca(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ca(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ca(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(a)}get anisotropy(){return this._anisotropy}set anisotropy(a){this._anisotropy>0!=a>0&&this.version++,this._anisotropy=a}get clearcoat(){return this._clearcoat}set clearcoat(a){this._clearcoat>0!=a>0&&this.version++,this._clearcoat=a}get iridescence(){return this._iridescence}set iridescence(a){this._iridescence>0!=a>0&&this.version++,this._iridescence=a}get dispersion(){return this._dispersion}set dispersion(a){this._dispersion>0!=a>0&&this.version++,this._dispersion=a}get sheen(){return this._sheen}set sheen(a){this._sheen>0!=a>0&&this.version++,this._sheen=a}get transmission(){return this._transmission}set transmission(a){this._transmission>0!=a>0&&this.version++,this._transmission=a}copy(a){return super.copy(a),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=a.anisotropy,this.anisotropyRotation=a.anisotropyRotation,this.anisotropyMap=a.anisotropyMap,this.clearcoat=a.clearcoat,this.clearcoatMap=a.clearcoatMap,this.clearcoatRoughness=a.clearcoatRoughness,this.clearcoatRoughnessMap=a.clearcoatRoughnessMap,this.clearcoatNormalMap=a.clearcoatNormalMap,this.clearcoatNormalScale.copy(a.clearcoatNormalScale),this.dispersion=a.dispersion,this.ior=a.ior,this.iridescence=a.iridescence,this.iridescenceMap=a.iridescenceMap,this.iridescenceIOR=a.iridescenceIOR,this.iridescenceThicknessRange=[...a.iridescenceThicknessRange],this.iridescenceThicknessMap=a.iridescenceThicknessMap,this.sheen=a.sheen,this.sheenColor.copy(a.sheenColor),this.sheenColorMap=a.sheenColorMap,this.sheenRoughness=a.sheenRoughness,this.sheenRoughnessMap=a.sheenRoughnessMap,this.transmission=a.transmission,this.transmissionMap=a.transmissionMap,this.thickness=a.thickness,this.thicknessMap=a.thicknessMap,this.attenuationDistance=a.attenuationDistance,this.attenuationColor.copy(a.attenuationColor),this.specularIntensity=a.specularIntensity,this.specularIntensityMap=a.specularIntensityMap,this.specularColor.copy(a.specularColor),this.specularColorMap=a.specularColorMap,this}};var Ff=class extends Ht{constructor(a){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(a)}copy(a){return super.copy(a),this.depthPacking=a.depthPacking,this.map=a.map,this.alphaMap=a.alphaMap,this.displacementMap=a.displacementMap,this.displacementScale=a.displacementScale,this.displacementBias=a.displacementBias,this.wireframe=a.wireframe,this.wireframeLinewidth=a.wireframeLinewidth,this}},Sf=class extends Ht{constructor(a){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(a)}copy(a){return super.copy(a),this.map=a.map,this.alphaMap=a.alphaMap,this.displacementMap=a.displacementMap,this.displacementScale=a.displacementScale,this.displacementBias=a.displacementBias,this}};function bf(n,a){return!n||n.constructor===a?n:typeof a.BYTES_PER_ELEMENT=="number"?new a(n):Array.prototype.slice.call(n)}function j9(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function k9(n){function a(i,r){return n[i]-n[r]}let e=n.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(a),t}function Ld(n,a,e){let t=n.length,i=new n.constructor(t);for(let r=0,s=0;s!==t;++r){let o=e[r]*a;for(let f=0;f!==a;++f)i[s++]=n[o+f]}return i}function Su(n,a,e,t){let i=1,r=n[0];for(;r!==void 0&&r[t]===void 0;)r=n[i++];if(r===void 0)return;let s=r[t];if(s!==void 0)if(Array.isArray(s))do s=r[t],s!==void 0&&(a.push(r.time),e.push(...s)),r=n[i++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[t],s!==void 0&&(a.push(r.time),s.toArray(e,e.length)),r=n[i++];while(r!==void 0);else do s=r[t],s!==void 0&&(a.push(r.time),e.push(s)),r=n[i++];while(r!==void 0)}var sn=class{constructor(a,e,t,i){this.parameterPositions=a,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(a){let e=this.parameterPositions,t=this._cachedIndex,i=e[t],r=e[t-1];t:{a:{let s;e:{i:if(!(a<i)){for(let o=t+2;;){if(i===void 0){if(a<r)break i;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===o)break;if(r=i,i=e[++t],a<i)break a}s=e.length;break e}if(!(a>=r)){let o=e[1];a<o&&(t=2,r=o);for(let f=t-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===f)break;if(i=r,r=e[--t-1],a>=r)break a}s=t,t=0;break e}break t}for(;t<s;){let o=t+s>>>1;a<e[o]?s=o:t=o+1}if(i=e[t],r=e[t-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,r,i)}return this.interpolate_(t,r,a,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(a){let e=this.resultBuffer,t=this.sampleValues,i=this.valueSize,r=a*i;for(let s=0;s!==i;++s)e[s]=t[r+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gf=class extends sn{constructor(a,e,t,i){super(a,e,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(a,e,t){let i=this.parameterPositions,r=a-2,s=a+1,o=i[r],f=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case gl:r=a,o=2*e-t;break;case Hl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=a,o=t}if(f===void 0)switch(this.getSettings_().endingEnd){case gl:s=a,f=2*t-e;break;case Hl:s=1,f=t+i[1]-i[0];break;default:s=a-1,f=e}let h=(t-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(f-t),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(a,e,t,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=a*o,h=f-o,c=this._offsetPrev,l=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(t-e)/(i-e),I=m*m,M=I*m,p=-d*M+2*d*I-d*m,R=(1+d)*M+(-1.5-2*d)*I+(-.5+d)*m+1,y=(-1-u)*M+(1.5+u)*I+.5*m,$=u*M-u*I;for(let U=0;U!==o;++U)r[U]=p*s[c+U]+R*s[h+U]+y*s[f+U]+$*s[l+U];return r}},Hf=class extends sn{constructor(a,e,t,i){super(a,e,t,i)}interpolate_(a,e,t,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=a*o,h=f-o,c=(t-e)/(i-e),l=1-c;for(let d=0;d!==o;++d)r[d]=s[h+d]*l+s[f+d]*c;return r}},wf=class extends sn{constructor(a,e,t,i){super(a,e,t,i)}interpolate_(a){return this.copySampleValue_(a-1)}},wt=class{constructor(a,e,t,i){if(a===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+a);this.name=a,this.times=bf(e,this.TimeBufferType),this.values=bf(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(a){let e=a.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(a);else{t={name:a.name,times:bf(a.times,Array),values:bf(a.values,Array)};let i=a.getInterpolation();i!==a.DefaultInterpolation&&(t.interpolation=i)}return t.type=a.ValueTypeName,t}InterpolantFactoryMethodDiscrete(a){return new wf(this.times,this.values,this.getValueSize(),a)}InterpolantFactoryMethodLinear(a){return new Hf(this.times,this.values,this.getValueSize(),a)}InterpolantFactoryMethodSmooth(a){return new gf(this.times,this.values,this.getValueSize(),a)}setInterpolation(a){let e;switch(a){case er:e=this.InterpolantFactoryMethodDiscrete;break;case tr:e=this.InterpolantFactoryMethodLinear;break;case Nf:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(a!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return Nf}}getValueSize(){return this.values.length/this.times.length}shift(a){if(a!==0){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]+=a}return this}scale(a){if(a!==1){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]*=a}return this}trim(a,e){let t=this.times,i=t.length,r=0,s=i-1;for(;r!==i&&t[r]<a;)++r;for(;s!==-1&&t[s]>e;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=t.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let a=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),a=!1);let t=this.times,i=this.values,r=t.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),a=!1);let s=null;for(let o=0;o!==r;o++){let f=t[o];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,f),a=!1;break}if(s!==null&&s>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,f,s),a=!1;break}s=f}if(i!==void 0&&j9(i))for(let o=0,f=i.length;o!==f;++o){let h=i[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),a=!1;break}}return a}optimize(){let a=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===Nf,r=a.length-1,s=1;for(let o=1;o<r;++o){let f=!1,h=a[o],c=a[o+1];if(h!==c&&(o!==1||h!==a[0]))if(i)f=!0;else{let l=o*t,d=l-t,u=l+t;for(let m=0;m!==t;++m){let I=e[l+m];if(I!==e[d+m]||I!==e[u+m]){f=!0;break}}}if(f){if(o!==s){a[s]=a[o];let l=o*t,d=s*t;for(let u=0;u!==t;++u)e[d+u]=e[l+u]}++s}}if(r>0){a[s]=a[r];for(let o=r*t,f=s*t,h=0;h!==t;++h)e[f+h]=e[o+h];++s}return s!==a.length?(this.times=a.slice(0,s),this.values=e.slice(0,s*t)):(this.times=a,this.values=e),this}clone(){let a=this.times.slice(),e=this.values.slice(),t=this.constructor,i=new t(this.name,a,e);return i.createInterpolant=this.createInterpolant,i}};wt.prototype.ValueTypeName="";wt.prototype.TimeBufferType=Float32Array;wt.prototype.ValueBufferType=Float32Array;wt.prototype.DefaultInterpolation=tr;var on=class extends wt{constructor(a,e,t){super(a,e,t)}};on.prototype.ValueTypeName="bool";on.prototype.ValueBufferType=Array;on.prototype.DefaultInterpolation=er;on.prototype.InterpolantFactoryMethodLinear=void 0;on.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends wt{constructor(a,e,t,i){super(a,e,t,i)}};mo.prototype.ValueTypeName="color";var Fi=class extends wt{constructor(a,e,t,i){super(a,e,t,i)}};Fi.prototype.ValueTypeName="number";var Cf=class extends sn{constructor(a,e,t,i){super(a,e,t,i)}interpolate_(a,e,t,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=(t-e)/(i-e),h=a*o;for(let c=h+o;h!==c;h+=4)Mt.slerpFlat(r,0,s,h-o,s,h,f);return r}},Si=class extends wt{constructor(a,e,t,i){super(a,e,t,i)}InterpolantFactoryMethodLinear(a){return new Cf(this.times,this.values,this.getValueSize(),a)}};Si.prototype.ValueTypeName="quaternion";Si.prototype.InterpolantFactoryMethodSmooth=void 0;var fn=class extends wt{constructor(a,e,t){super(a,e,t)}};fn.prototype.ValueTypeName="string";fn.prototype.ValueBufferType=Array;fn.prototype.DefaultInterpolation=er;fn.prototype.InterpolantFactoryMethodLinear=void 0;fn.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends wt{constructor(a,e,t,i){super(a,e,t,i)}};gi.prototype.ValueTypeName="vector";var po=class{constructor(a="",e=-1,t=[],i=Iu){this.name=a,this.tracks=t,this.duration=e,this.blendMode=i,this.uuid=Ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(a){let e=[],t=a.tracks,i=1/(a.fps||1);for(let s=0,o=t.length;s!==o;++s)e.push(O9(t[s]).scale(i));let r=new this(a.name,a.duration,e,a.blendMode);return r.uuid=a.uuid,r.userData=JSON.parse(a.userData||"{}"),r}static toJSON(a){let e=[],t=a.tracks,i={name:a.name,duration:a.duration,tracks:e,uuid:a.uuid,blendMode:a.blendMode,userData:JSON.stringify(a.userData)};for(let r=0,s=t.length;r!==s;++r)e.push(wt.toJSON(t[r]));return i}static CreateFromMorphTargetSequence(a,e,t,i){let r=e.length,s=[];for(let o=0;o<r;o++){let f=[],h=[];f.push((o+r-1)%r,o,(o+1)%r),h.push(0,1,0);let c=k9(f);f=Ld(f,1,c),h=Ld(h,1,c),!i&&f[0]===0&&(f.push(r),h.push(h[0])),s.push(new Fi(".morphTargetInfluences["+e[o].name+"]",f,h).scale(1/t))}return new this(a,-1,s)}static findByName(a,e){let t=a;if(!Array.isArray(a)){let i=a;t=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<t.length;i++)if(t[i].name===e)return t[i];return null}static CreateClipsFromMorphTargetSequences(a,e,t){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,f=a.length;o<f;o++){let h=a[o],c=h.name.match(r);if(c&&c.length>1){let l=c[1],d=i[l];d||(i[l]=d=[]),d.push(h)}}let s=[];for(let o in i)s.push(this.CreateFromMorphTargetSequence(o,i[o],e,t));return s}static parseAnimation(a,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!a)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(l,d,u,m,I){if(u.length!==0){let M=[],p=[];Su(u,M,p,m),M.length!==0&&I.push(new l(d,M,p))}},i=[],r=a.name||"default",s=a.fps||30,o=a.blendMode,f=a.length||-1,h=a.hierarchy||[];for(let l=0;l<h.length;l++){let d=h[l].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let u={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let I=0;I<d[m].morphTargets.length;I++)u[d[m].morphTargets[I]]=-1;for(let I in u){let M=[],p=[];for(let R=0;R!==d[m].morphTargets.length;++R){let y=d[m];M.push(y.time),p.push(y.morphTarget===I?1:0)}i.push(new Fi(".morphTargetInfluence["+I+"]",M,p))}f=u.length*s}else{let u=".bones["+e[l].name+"]";t(gi,u+".position",d,"pos",i),t(Si,u+".quaternion",d,"rot",i),t(gi,u+".scale",d,"scl",i)}}return i.length===0?null:new this(r,f,i,o)}resetDuration(){let a=this.tracks,e=0;for(let t=0,i=a.length;t!==i;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let a=0;a<this.tracks.length;a++)this.tracks[a].trim(0,this.duration);return this}validate(){let a=!0;for(let e=0;e<this.tracks.length;e++)a=a&&this.tracks[e].validate();return a}optimize(){for(let a=0;a<this.tracks.length;a++)this.tracks[a].optimize();return this}clone(){let a=[];for(let t=0;t<this.tracks.length;t++)a.push(this.tracks[t].clone());let e=new this.constructor(this.name,this.duration,a,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function _9(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return gi;case"color":return mo;case"quaternion":return Si;case"bool":case"boolean":return on;case"string":return fn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function O9(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let a=_9(n.type);if(n.times===void 0){let e=[],t=[];Su(n.keys,e,t,"value"),n.times=e,n.values=t}return a.parse!==void 0?a.parse(n):new a(n.name,n.times,n.values,n.interpolation)}var Ki={enabled:!1,files:{},add:function(n,a){this.enabled!==!1&&(this.files[n]=a)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Df=class{constructor(a,e,t){let i=this,r=!1,s=0,o=0,f,h=[];this.onStart=void 0,this.onLoad=a,this.onProgress=e,this.onError=t,this.abortController=new AbortController,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,s,o),r=!0},this.itemEnd=function(c){s++,i.onProgress!==void 0&&i.onProgress(c,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,l){return h.push(c,l),this},this.removeHandler=function(c){let l=h.indexOf(c);return l!==-1&&h.splice(l,2),this},this.getHandler=function(c){for(let l=0,d=h.length;l<d;l+=2){let u=h[l],m=h[l+1];if(u.global&&(u.lastIndex=0),u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gu=new Df,Hi=class{constructor(a){this.manager=a!==void 0?a:gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(a,e){let t=this;return new Promise(function(i,r){t.load(a,i,e,r)})}parse(){}setCrossOrigin(a){return this.crossOrigin=a,this}setWithCredentials(a){return this.withCredentials=a,this}setPath(a){return this.path=a,this}setResourcePath(a){return this.resourcePath=a,this}setRequestHeader(a){return this.requestHeader=a,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi={},Dl=class extends Error{constructor(a,e){super(a),this.response=e}},ms=class extends Hi{constructor(a){super(a),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(a,e,t,i){a===void 0&&(a=""),this.path!==void 0&&(a=this.path+a),a=this.manager.resolveURL(a);let r=Ki.get(`file:${a}`);if(r!==void 0)return this.manager.itemStart(a),setTimeout(()=>{e&&e(r),this.manager.itemEnd(a)},0),r;if(Xi[a]!==void 0){Xi[a].push({onLoad:e,onProgress:t,onError:i});return}Xi[a]=[],Xi[a].push({onLoad:e,onProgress:t,onError:i});let s=new Request(a,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,f=this.responseType;fetch(s).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let c=Xi[a],l=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),u=d?parseInt(d):0,m=u!==0,I=0,M=new ReadableStream({start(p){R();function R(){l.read().then(({done:y,value:$})=>{if(y)p.close();else{I+=$.byteLength;let U=new ProgressEvent("progress",{lengthComputable:m,loaded:I,total:u});for(let N=0,V=c.length;N<V;N++){let K=c[N];K.onProgress&&K.onProgress(U)}p.enqueue($),R()}},y=>{p.error(y)})}}});return new Response(M)}else throw new Dl(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(f){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o==="")return h.text();{let l=/charset="?([^;"\s]*)"?/i.exec(o),d=l&&l[1]?l[1].toLowerCase():void 0,u=new TextDecoder(d);return h.arrayBuffer().then(m=>u.decode(m))}}}).then(h=>{Ki.add(`file:${a}`,h);let c=Xi[a];delete Xi[a];for(let l=0,d=c.length;l<d;l++){let u=c[l];u.onLoad&&u.onLoad(h)}}).catch(h=>{let c=Xi[a];if(c===void 0)throw this.manager.itemError(a),h;delete Xi[a];for(let l=0,d=c.length;l<d;l++){let u=c[l];u.onError&&u.onError(h)}this.manager.itemError(a)}).finally(()=>{this.manager.itemEnd(a)}),this.manager.itemStart(a)}setResponseType(a){return this.responseType=a,this}setMimeType(a){return this.mimeType=a,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var as=new WeakMap,vf=class extends Hi{constructor(a){super(a)}load(a,e,t,i){this.path!==void 0&&(a=this.path+a),a=this.manager.resolveURL(a);let r=this,s=Ki.get(`image:${a}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(a),setTimeout(function(){e&&e(s),r.manager.itemEnd(a)},0);else{let l=as.get(s);l===void 0&&(l=[],as.set(s,l)),l.push({onLoad:e,onError:i})}return s}let o=rs("img");function f(){c(),e&&e(this);let l=as.get(this)||[];for(let d=0;d<l.length;d++){let u=l[d];u.onLoad&&u.onLoad(this)}as.delete(this),r.manager.itemEnd(a)}function h(l){c(),i&&i(l),Ki.remove(`image:${a}`);let d=as.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onError&&m.onError(l)}as.delete(this),r.manager.itemError(a),r.manager.itemEnd(a)}function c(){o.removeEventListener("load",f,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",f,!1),o.addEventListener("error",h,!1),a.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ki.add(`image:${a}`,o),r.manager.itemStart(a),o.src=a,o}};var hr=class extends Hi{constructor(a){super(a)}load(a,e,t,i){let r=new et,s=new vf(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(a,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},t,i),r}},cr=class extends Ae{constructor(a,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ca(a),this.intensity=e}dispose(){}copy(a,e){return super.copy(a,e),this.color.copy(a.color),this.intensity=a.intensity,this}toJSON(a){let e=super.toJSON(a);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},lr=class extends cr{constructor(a,e,t){super(a,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ca(e)}copy(a,e){return super.copy(a,e),this.groundColor.copy(a.groundColor),this}},Kl=new Ia,qd=new F,Ad=new F,Mo=class{constructor(a){this.camera=a,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Da(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new Ia,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Da(1,1),this._viewportCount=1,this._viewports=[new Pa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(a){let e=this.camera,t=this.matrix;qd.setFromMatrixPosition(a.matrixWorld),e.position.copy(qd),Ad.setFromMatrixPosition(a.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),Kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?t.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(Kl)}getViewport(a){return this._viewports[a]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(a){return this.camera=a.camera.clone(),this.intensity=a.intensity,this.bias=a.bias,this.radius=a.radius,this.autoUpdate=a.autoUpdate,this.needsUpdate=a.needsUpdate,this.normalBias=a.normalBias,this.blurSamples=a.blurSamples,this.mapSize.copy(a.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let a={};return this.intensity!==1&&(a.intensity=this.intensity),this.bias!==0&&(a.bias=this.bias),this.normalBias!==0&&(a.normalBias=this.normalBias),this.radius!==1&&(a.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(a.mapSize=this.mapSize.toArray()),a.camera=this.camera.toJSON(!1).object,delete a.camera.matrix,a}},vl=class extends Mo{constructor(){super(new Se(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(a){let e=this.camera,t=ir*2*a.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=a.distance||e.far;(t!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=t,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(a)}copy(a){return super.copy(a),this.focus=a.focus,this}},hn=class extends cr{constructor(a,e,t=0,i=Math.PI/3,r=0,s=2){super(a,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=t,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new vl}get power(){return this.intensity*Math.PI}set power(a){this.intensity=a/Math.PI}dispose(){this.shadow.dispose()}copy(a,e){return super.copy(a,e),this.distance=a.distance,this.angle=a.angle,this.penumbra=a.penumbra,this.decay=a.decay,this.target=a.target.clone(),this.shadow=a.shadow.clone(),this}},Gd=new Ia,Ws=new F,Ql=new F,Bl=class extends Mo{constructor(){super(new Se(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Da(4,2),this._viewportCount=6,this._viewports=[new Pa(2,1,1,1),new Pa(0,1,1,1),new Pa(3,1,1,1),new Pa(1,1,1,1),new Pa(3,0,1,1),new Pa(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(a,e=0){let t=this.camera,i=this.matrix,r=a.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),Ws.setFromMatrixPosition(a.matrixWorld),t.position.copy(Ws),Ql.copy(t.position),Ql.add(this._cubeDirections[e]),t.up.copy(this._cubeUps[e]),t.lookAt(Ql),t.updateMatrixWorld(),i.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Gd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd,t.coordinateSystem,t.reversedDepth)}},Qn=class extends cr{constructor(a,e,t=0,i=2){super(a,e),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=i,this.shadow=new Bl}get power(){return this.intensity*4*Math.PI}set power(a){this.intensity=a/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(a,e){return super.copy(a,e),this.distance=a.distance,this.decay=a.decay,this.shadow=a.shadow.clone(),this}},dr=class extends yi{constructor(a=-1,e=1,t=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=a,this.right=e,this.top=t,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(a,e){return super.copy(a,e),this.left=a.left,this.right=a.right,this.top=a.top,this.bottom=a.bottom,this.near=a.near,this.far=a.far,this.zoom=a.zoom,this.view=a.view===null?null:Object.assign({},a.view),this}setViewOffset(a,e,t,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=a,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let a=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=t-a,s=t+a,o=i+e,f=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,s=r+h*this.view.width,o-=c*this.view.offsetY,f=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(a){let e=super.toJSON(a);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends Mo{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ri=class extends cr{constructor(a,e){super(a,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Ll}dispose(){this.shadow.dispose()}copy(a){return super.copy(a),this.target=a.target.clone(),this.shadow=a.shadow.clone(),this}};var cn=class{static extractUrlBase(a){let e=a.lastIndexOf("/");return e===-1?"./":a.slice(0,e+1)}static resolveURL(a,e){return typeof a!="string"||a===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(a)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(a)||/^data:.*,.*$/i.test(a)||/^blob:.*$/i.test(a)?a:e+a)}},ai=class extends ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(a){return super.copy(a),this.instanceCount=a.instanceCount,this}toJSON(){let a=super.toJSON();return a.instanceCount=this.instanceCount,a.isInstancedBufferGeometry=!0,a}};var Tl=new WeakMap,Io=class extends Hi{constructor(a){super(a),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(a){return this.options=a,this}load(a,e,t,i){a===void 0&&(a=""),this.path!==void 0&&(a=this.path+a),a=this.manager.resolveURL(a);let r=this,s=Ki.get(`image-bitmap:${a}`);if(s!==void 0){if(r.manager.itemStart(a),s.then){s.then(h=>{if(Tl.has(s)===!0)i&&i(Tl.get(s)),r.manager.itemError(a),r.manager.itemEnd(a);else return e&&e(h),r.manager.itemEnd(a),h});return}return setTimeout(function(){e&&e(s),r.manager.itemEnd(a)},0),s}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let f=fetch(a,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){return Ki.add(`image-bitmap:${a}`,h),e&&e(h),r.manager.itemEnd(a),h}).catch(function(h){i&&i(h),Tl.set(f,h),Ki.remove(`image-bitmap:${a}`),r.manager.itemError(a),r.manager.itemEnd(a)});Ki.add(`image-bitmap:${a}`,f),r.manager.itemStart(a)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Bf=class extends Se{constructor(a=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=a}};var f2="\\[\\]\\.:\\/",Y9=new RegExp("["+f2+"]","g"),h2="[^"+f2+"]",Z9="[^"+f2.replace("\\.","")+"]",X9=/((?:WC+[\/:])*)/.source.replace("WC",h2),W9=/(WCOD+)?/.source.replace("WCOD",Z9),z9=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",h2),a5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",h2),e5=new RegExp("^"+X9+W9+z9+a5+"$"),t5=["material","materials","bones","map"],ql=class{constructor(a,e,t){let i=t||Te.parseTrackName(e);this._targetGroup=a,this._bindings=a.subscribe_(e,i)}getValue(a,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(a,e)}setValue(a,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(a,e)}bind(){let a=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=a.length;e!==t;++e)a[e].bind()}unbind(){let a=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=a.length;e!==t;++e)a[e].unbind()}},Te=class n{constructor(a,e,t){this.path=e,this.parsedPath=t||n.parseTrackName(e),this.node=n.findNode(a,this.parsedPath.nodeName),this.rootNode=a,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(a,e,t){return a&&a.isAnimationObjectGroup?new n.Composite(a,e,t):new n(a,e,t)}static sanitizeNodeName(a){return a.replace(/\s/g,"_").replace(Y9,"")}static parseTrackName(a){let e=e5.exec(a);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+a);let t={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=t.nodeName.substring(i+1);t5.indexOf(r)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=r)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+a);return t}static findNode(a,e){if(e===void 0||e===""||e==="."||e===-1||e===a.name||e===a.uuid)return a;if(a.skeleton){let t=a.skeleton.getBoneByName(e);if(t!==void 0)return t}if(a.children){let t=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===e||o.uuid===e)return o;let f=t(o.children);if(f)return f}return null},i=t(a.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(a,e){a[e]=this.targetObject[this.propertyName]}_getValue_array(a,e){let t=this.resolvedProperty;for(let i=0,r=t.length;i!==r;++i)a[e++]=t[i]}_getValue_arrayElement(a,e){a[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(a,e){this.resolvedProperty.toArray(a,e)}_setValue_direct(a,e){this.targetObject[this.propertyName]=a[e]}_setValue_direct_setNeedsUpdate(a,e){this.targetObject[this.propertyName]=a[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(a,e){this.targetObject[this.propertyName]=a[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(a,e){let t=this.resolvedProperty;for(let i=0,r=t.length;i!==r;++i)t[i]=a[e++]}_setValue_array_setNeedsUpdate(a,e){let t=this.resolvedProperty;for(let i=0,r=t.length;i!==r;++i)t[i]=a[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(a,e){let t=this.resolvedProperty;for(let i=0,r=t.length;i!==r;++i)t[i]=a[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(a,e){this.resolvedProperty[this.propertyIndex]=a[e]}_setValue_arrayElement_setNeedsUpdate(a,e){this.resolvedProperty[this.propertyIndex]=a[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(a,e){this.resolvedProperty[this.propertyIndex]=a[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(a,e){this.resolvedProperty.fromArray(a,e)}_setValue_fromArray_setNeedsUpdate(a,e){this.resolvedProperty.fromArray(a,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(a,e){this.resolvedProperty.fromArray(a,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(a,e){this.bind(),this.getValue(a,e)}_setValue_unbound(a,e){this.bind(),this.setValue(a,e)}bind(){let a=this.node,e=this.parsedPath,t=e.objectName,i=e.propertyName,r=e.propertyIndex;if(a||(a=n.findNode(this.rootNode,e.nodeName),this.node=a),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!a){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let h=e.objectIndex;switch(t){case"materials":if(!a.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!a.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}a=a.material.materials;break;case"bones":if(!a.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}a=a.skeleton.bones;for(let c=0;c<a.length;c++)if(a[c].name===h){h=c;break}break;case"map":if("map"in a){a=a.map;break}if(!a.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!a.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}a=a.material.map;break;default:if(a[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}a=a[t]}if(h!==void 0){if(a[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,a);return}a=a[h]}}let s=a[i];if(s===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",a);return}let o=this.Versioning.None;this.targetObject=a,a.isMaterial===!0?o=this.Versioning.NeedsUpdate:a.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!a.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!a.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}a.morphTargetDictionary[r]!==void 0&&(r=a.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(f=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=ql;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qR=new Float32Array(1);var ln=class extends tn{constructor(a,e,t=1){super(a,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=t}copy(a){return super.copy(a),this.meshPerAttribute=a.meshPerAttribute,this}clone(a){let e=super.clone(a);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(a){let e=super.toJSON(a);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};function c2(n,a,e,t){let i=i5(t);switch(e){case Wl:return n*a;case Di:return n*a/i.components*i.byteLength;case th:return n*a/i.components*i.byteLength;case $o:return n*a*2/i.components*i.byteLength;case ih:return n*a*2/i.components*i.byteLength;case zl:return n*a*3/i.components*i.byteLength;case Fe:return n*a*4/i.components*i.byteLength;case nh:return n*a*4/i.components*i.byteLength;case Ro:case Uo:return Math.floor((n+3)/4)*Math.floor((a+3)/4)*8;case bo:case No:return Math.floor((n+3)/4)*Math.floor((a+3)/4)*16;case sh:case fh:return Math.max(n,16)*Math.max(a,8)/4;case rh:case oh:return Math.max(n,8)*Math.max(a,8)/2;case hh:case ch:return Math.floor((n+3)/4)*Math.floor((a+3)/4)*8;case lh:return Math.floor((n+3)/4)*Math.floor((a+3)/4)*16;case dh:return Math.floor((n+3)/4)*Math.floor((a+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((a+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((a+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((a+4)/5)*16;case Mh:return Math.floor((n+5)/6)*Math.floor((a+5)/6)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((a+4)/5)*16;case yh:return Math.floor((n+7)/8)*Math.floor((a+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((a+7)/8)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((a+4)/5)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((a+5)/6)*16;case bh:return Math.floor((n+9)/10)*Math.floor((a+7)/8)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((a+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((a+9)/10)*16;case Jh:return Math.floor((n+11)/12)*Math.floor((a+11)/12)*16;case Ph:case Vh:case Kh:return Math.ceil(n/4)*Math.ceil(a/4)*16;case Qh:case Th:return Math.ceil(n/4)*Math.ceil(a/4)*8;case Fh:case Sh:return Math.ceil(n/4)*Math.ceil(a/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i5(n){switch(n){case Ri:case Ol:return{byteLength:1,components:1};case Ms:case Yl:case He:return{byteLength:2,components:1};case ah:case eh:return{byteLength:2,components:4};case Ci:case zf:case si:return{byteLength:4,components:1};case Zl:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function i3(){let n=null,a=!1,e=null,t=null;function i(r,s){e(r,s),t=n.requestAnimationFrame(i)}return{start:function(){a!==!0&&e!==null&&(t=n.requestAnimationFrame(i),a=!0)},stop:function(){n.cancelAnimationFrame(t),a=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function r5(n){let a=new WeakMap;function e(o,f){let h=o.array,c=o.usage,l=h.byteLength,d=n.createBuffer();n.bindBuffer(f,d),n.bufferData(f,h,c),o.onUploadCallback();let u;if(h instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=n.SHORT;else if(h instanceof Uint32Array)u=n.UNSIGNED_INT;else if(h instanceof Int32Array)u=n.INT;else if(h instanceof Int8Array)u=n.BYTE;else if(h instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:l}}function t(o,f,h){let c=f.array,l=f.updateRanges;if(n.bindBuffer(h,o),l.length===0)n.bufferSubData(h,0,c);else{l.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<l.length;u++){let m=l[d],I=l[u];I.start<=m.start+m.count+1?m.count=Math.max(m.count,I.start+I.count-m.start):(++d,l[d]=I)}l.length=d+1;for(let u=0,m=l.length;u<m;u++){let I=l[u];n.bufferSubData(h,I.start*c.BYTES_PER_ELEMENT,c,I.start,I.count)}f.clearUpdateRanges()}f.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),a.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=a.get(o);f&&(n.deleteBuffer(f.buffer),a.delete(o))}function s(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=a.get(o);(!c||c.version<o.version)&&a.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=a.get(o);if(h===void 0)a.set(o,e(o,f));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(h.buffer,o,f),h.version=o.version}}return{get:i,remove:r,update:s}}var s5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o5=`#ifdef USE_ALPHAHASH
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
#endif`,f5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d5=`#ifdef USE_AOMAP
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
#endif`,u5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m5=`#ifdef USE_BATCHING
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
#endif`,p5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$5=`#ifdef USE_IRIDESCENCE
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
#endif`,R5=`#ifdef USE_BUMPMAP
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
#endif`,U5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J5=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K5=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q5=`#define PI 3.141592653589793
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
} // validated`,T5=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F5=`vec3 transformedNormal = objectNormal;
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
#endif`,S5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C5="gl_FragColor = linearToOutputTexel( gl_FragColor );",D5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v5=`#ifdef USE_ENVMAP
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
#endif`,B5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L5=`#ifdef USE_ENVMAP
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
#endif`,q5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A5=`#ifdef USE_ENVMAP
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
#endif`,G5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_5=`#ifdef USE_GRADIENTMAP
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
}`,O5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X5=`uniform bool receiveShadow;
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
#endif`,W5=`#ifdef USE_ENVMAP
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
#endif`,z5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,rp=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,a4=`#ifdef USE_TRANSMISSION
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
#endif`,e4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s4=`uniform sampler2D t2D;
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
}`,o4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l4=`#include <common>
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
}`,d4=`#if DEPTH_PACKING == 3200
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
}`,u4=`#define DISTANCE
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
}`,m4=`#define DISTANCE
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
}`,p4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I4=`uniform float scale;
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
}`,y4=`uniform vec3 diffuse;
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
}`,$4=`#include <common>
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
}`,R4=`uniform vec3 diffuse;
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
}`,U4=`#define LAMBERT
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
}`,b4=`#define LAMBERT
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
}`,N4=`#define MATCAP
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
}`,E4=`#define MATCAP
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
}`,J4=`#define NORMAL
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
}`,P4=`#define NORMAL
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
}`,V4=`#define PHONG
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
}`,K4=`#define PHONG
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
}`,Q4=`#define STANDARD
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
}`,T4=`#define STANDARD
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
}`,F4=`#define TOON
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
}`,S4=`#define TOON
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
}`,g4=`uniform float size;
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
}`,H4=`uniform vec3 diffuse;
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
}`,w4=`#include <common>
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
}`,C4=`uniform vec3 color;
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
}`,D4=`uniform float rotation;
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
}`,v4=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:s5,alphahash_pars_fragment:o5,alphamap_fragment:f5,alphamap_pars_fragment:h5,alphatest_fragment:c5,alphatest_pars_fragment:l5,aomap_fragment:d5,aomap_pars_fragment:u5,batching_pars_vertex:m5,batching_vertex:p5,begin_vertex:M5,beginnormal_vertex:I5,bsdfs:y5,iridescence_fragment:$5,bumpmap_pars_fragment:R5,clipping_planes_fragment:U5,clipping_planes_pars_fragment:b5,clipping_planes_pars_vertex:N5,clipping_planes_vertex:E5,color_fragment:J5,color_pars_fragment:P5,color_pars_vertex:V5,color_vertex:K5,common:Q5,cube_uv_reflection_fragment:T5,defaultnormal_vertex:F5,displacementmap_pars_vertex:S5,displacementmap_vertex:g5,emissivemap_fragment:H5,emissivemap_pars_fragment:w5,colorspace_fragment:C5,colorspace_pars_fragment:D5,envmap_fragment:v5,envmap_common_pars_fragment:B5,envmap_pars_fragment:L5,envmap_pars_vertex:q5,envmap_physical_pars_fragment:W5,envmap_vertex:A5,fog_vertex:G5,fog_pars_vertex:x5,fog_fragment:j5,fog_pars_fragment:k5,gradientmap_pars_fragment:_5,lightmap_pars_fragment:O5,lights_lambert_fragment:Y5,lights_lambert_pars_fragment:Z5,lights_pars_begin:X5,lights_toon_fragment:z5,lights_toon_pars_fragment:ap,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:ip,lights_physical_pars_fragment:np,lights_fragment_begin:rp,lights_fragment_maps:sp,lights_fragment_end:op,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:lp,map_fragment:dp,map_pars_fragment:up,map_particle_fragment:mp,map_particle_pars_fragment:pp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:yp,morphcolor_vertex:$p,morphnormal_vertex:Rp,morphtarget_pars_vertex:Up,morphtarget_vertex:bp,normal_fragment_begin:Np,normal_fragment_maps:Ep,normal_pars_fragment:Jp,normal_pars_vertex:Pp,normal_vertex:Vp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Sp,opaque_fragment:gp,packing:Hp,premultiplied_alpha_fragment:wp,project_vertex:Cp,dithering_fragment:Dp,dithering_pars_fragment:vp,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:Ap,shadowmap_vertex:Gp,shadowmask_pars_fragment:xp,skinbase_vertex:jp,skinning_pars_vertex:kp,skinning_vertex:_p,skinnormal_vertex:Op,specularmap_fragment:Yp,specularmap_pars_fragment:Zp,tonemapping_fragment:Xp,tonemapping_pars_fragment:Wp,transmission_fragment:zp,transmission_pars_fragment:a4,uv_pars_fragment:e4,uv_pars_vertex:t4,uv_vertex:i4,worldpos_vertex:n4,background_vert:r4,background_frag:s4,backgroundCube_vert:o4,backgroundCube_frag:f4,cube_vert:h4,cube_frag:c4,depth_vert:l4,depth_frag:d4,distanceRGBA_vert:u4,distanceRGBA_frag:m4,equirect_vert:p4,equirect_frag:M4,linedashed_vert:I4,linedashed_frag:y4,meshbasic_vert:$4,meshbasic_frag:R4,meshlambert_vert:U4,meshlambert_frag:b4,meshmatcap_vert:N4,meshmatcap_frag:E4,meshnormal_vert:J4,meshnormal_frag:P4,meshphong_vert:V4,meshphong_frag:K4,meshphysical_vert:Q4,meshphysical_frag:T4,meshtoon_vert:F4,meshtoon_frag:S4,points_vert:g4,points_frag:H4,shadow_vert:w4,shadow_frag:C4,sprite_vert:D4,sprite_frag:v4},da={common:{diffuse:{value:new ca(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wa},alphaMap:{value:null},alphaMapTransform:{value:new Wa},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wa}},envmap:{envMap:{value:null},envMapRotation:{value:new Wa},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wa}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wa}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wa},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wa},normalScale:{value:new Da(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wa},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wa}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wa}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wa}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ca(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ca(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wa},alphaTest:{value:0},uvTransform:{value:new Wa}},sprite:{diffuse:{value:new ca(16777215)},opacity:{value:1},center:{value:new Da(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wa},alphaMap:{value:null},alphaMapTransform:{value:new Wa},alphaTest:{value:0}}},vi={basic:{uniforms:Jt([da.common,da.specularmap,da.envmap,da.aomap,da.lightmap,da.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Jt([da.common,da.specularmap,da.envmap,da.aomap,da.lightmap,da.emissivemap,da.bumpmap,da.normalmap,da.displacementmap,da.fog,da.lights,{emissive:{value:new ca(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Jt([da.common,da.specularmap,da.envmap,da.aomap,da.lightmap,da.emissivemap,da.bumpmap,da.normalmap,da.displacementmap,da.fog,da.lights,{emissive:{value:new ca(0)},specular:{value:new ca(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Jt([da.common,da.envmap,da.aomap,da.lightmap,da.emissivemap,da.bumpmap,da.normalmap,da.displacementmap,da.roughnessmap,da.metalnessmap,da.fog,da.lights,{emissive:{value:new ca(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Jt([da.common,da.aomap,da.lightmap,da.emissivemap,da.bumpmap,da.normalmap,da.displacementmap,da.gradientmap,da.fog,da.lights,{emissive:{value:new ca(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Jt([da.common,da.bumpmap,da.normalmap,da.displacementmap,da.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Jt([da.points,da.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Jt([da.common,da.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Jt([da.common,da.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Jt([da.common,da.bumpmap,da.normalmap,da.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Jt([da.sprite,da.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Wa},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wa}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Jt([da.common,da.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Jt([da.lights,da.fog,{color:{value:new ca(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};vi.physical={uniforms:Jt([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wa},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wa},clearcoatNormalScale:{value:new Da(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wa},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wa},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wa},sheen:{value:0},sheenColor:{value:new ca(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wa},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wa},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wa},transmissionSamplerSize:{value:new Da},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wa},attenuationDistance:{value:0},attenuationColor:{value:new ca(0)},specularColor:{value:new ca(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wa},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wa},anisotropyVector:{value:new Da},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wa}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var gh={r:0,b:0,g:0},Ir=new Xt,B4=new Ia;function L4(n,a,e,t,i,r,s){let o=new ca(0),f=r===!0?0:1,h,c,l=null,d=0,u=null;function m(y){let $=y.isScene===!0?y.background:null;return $&&$.isTexture&&($=(y.backgroundBlurriness>0?e:a).get($)),$}function I(y){let $=!1,U=m(y);U===null?p(o,f):U&&U.isColor&&(p(U,1),$=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,s):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||$)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(y,$){let U=m($);U&&(U.isCubeTexture||U.mapping===yo)?(c===void 0&&(c=new Ua(new fs(1,1,1),new Ba({name:"BackgroundCubeMaterial",uniforms:Mr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,V,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Ir.copy($.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),c.material.uniforms.envMap.value=U,c.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=$.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=$.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B4.makeRotationFromEuler(Ir)),c.material.toneMapped=ce.getTransfer(U.colorSpace)!==Je,(l!==U||d!==U.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,l=U,d=U.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):U&&U.isTexture&&(h===void 0&&(h=new Ua(new rn(2,2),new Ba({name:"BackgroundMaterial",uniforms:Mr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=U,h.material.uniforms.backgroundIntensity.value=$.backgroundIntensity,h.material.toneMapped=ce.getTransfer(U.colorSpace)!==Je,U.matrixAutoUpdate===!0&&U.updateMatrix(),h.material.uniforms.uvTransform.value.copy(U.matrix),(l!==U||d!==U.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,l=U,d=U.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function p(y,$){y.getRGB(gh,o2(n)),t.buffers.color.setClear(gh.r,gh.g,gh.b,$,s)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,$=1){o.set(y),f=$,p(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(y){f=y,p(o,f)},render:I,addToRenderList:M,dispose:R}}function q4(n,a){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),t={},i=d(null),r=i,s=!1;function o(J,T,w,C,L){let A=!1,q=l(C,w,T);r!==q&&(r=q,h(r.object)),A=u(J,C,w,L),A&&m(J,C,w,L),L!==null&&a.update(L,n.ELEMENT_ARRAY_BUFFER),(A||s)&&(s=!1,$(J,T,w,C),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,a.get(L).buffer))}function f(){return n.createVertexArray()}function h(J){return n.bindVertexArray(J)}function c(J){return n.deleteVertexArray(J)}function l(J,T,w){let C=w.wireframe===!0,L=t[J.id];L===void 0&&(L={},t[J.id]=L);let A=L[T.id];A===void 0&&(A={},L[T.id]=A);let q=A[C];return q===void 0&&(q=d(f()),A[C]=q),q}function d(J){let T=[],w=[],C=[];for(let L=0;L<e;L++)T[L]=0,w[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:w,attributeDivisors:C,object:J,attributes:{},index:null}}function u(J,T,w,C){let L=r.attributes,A=T.attributes,q=0,j=w.getAttributes();for(let v in j)if(j[v].location>=0){let ia=L[v],la=A[v];if(la===void 0&&(v==="instanceMatrix"&&J.instanceMatrix&&(la=J.instanceMatrix),v==="instanceColor"&&J.instanceColor&&(la=J.instanceColor)),ia===void 0||ia.attribute!==la||la&&ia.data!==la.data)return!0;q++}return r.attributesNum!==q||r.index!==C}function m(J,T,w,C){let L={},A=T.attributes,q=0,j=w.getAttributes();for(let v in j)if(j[v].location>=0){let ia=A[v];ia===void 0&&(v==="instanceMatrix"&&J.instanceMatrix&&(ia=J.instanceMatrix),v==="instanceColor"&&J.instanceColor&&(ia=J.instanceColor));let la={};la.attribute=ia,ia&&ia.data&&(la.data=ia.data),L[v]=la,q++}r.attributes=L,r.attributesNum=q,r.index=C}function I(){let J=r.newAttributes;for(let T=0,w=J.length;T<w;T++)J[T]=0}function M(J){p(J,0)}function p(J,T){let w=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;w[J]=1,C[J]===0&&(n.enableVertexAttribArray(J),C[J]=1),L[J]!==T&&(n.vertexAttribDivisor(J,T),L[J]=T)}function R(){let J=r.newAttributes,T=r.enabledAttributes;for(let w=0,C=T.length;w<C;w++)T[w]!==J[w]&&(n.disableVertexAttribArray(w),T[w]=0)}function y(J,T,w,C,L,A,q){q===!0?n.vertexAttribIPointer(J,T,w,L,A):n.vertexAttribPointer(J,T,w,C,L,A)}function $(J,T,w,C){I();let L=C.attributes,A=w.getAttributes(),q=T.defaultAttributeValues;for(let j in A){let v=A[j];if(v.location>=0){let X=L[j];if(X===void 0&&(j==="instanceMatrix"&&J.instanceMatrix&&(X=J.instanceMatrix),j==="instanceColor"&&J.instanceColor&&(X=J.instanceColor)),X!==void 0){let ia=X.normalized,la=X.itemSize,Va=a.get(X);if(Va===void 0)continue;let Ya=Va.buffer,ie=Va.type,za=Va.bytesPerElement,O=ie===n.INT||ie===n.UNSIGNED_INT||X.gpuType===zf;if(X.isInterleavedBufferAttribute){let W=X.data,pa=W.stride,Ja=X.offset;if(W.isInstancedInterleavedBuffer){for(let ba=0;ba<v.locationSize;ba++)p(v.location+ba,W.meshPerAttribute);J.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ba=0;ba<v.locationSize;ba++)M(v.location+ba);n.bindBuffer(n.ARRAY_BUFFER,Ya);for(let ba=0;ba<v.locationSize;ba++)y(v.location+ba,la/v.locationSize,ie,ia,pa*za,(Ja+la/v.locationSize*ba)*za,O)}else{if(X.isInstancedBufferAttribute){for(let W=0;W<v.locationSize;W++)p(v.location+W,X.meshPerAttribute);J.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let W=0;W<v.locationSize;W++)M(v.location+W);n.bindBuffer(n.ARRAY_BUFFER,Ya);for(let W=0;W<v.locationSize;W++)y(v.location+W,la/v.locationSize,ie,ia,la*za,la/v.locationSize*W*za,O)}}else if(q!==void 0){let ia=q[j];if(ia!==void 0)switch(ia.length){case 2:n.vertexAttrib2fv(v.location,ia);break;case 3:n.vertexAttrib3fv(v.location,ia);break;case 4:n.vertexAttrib4fv(v.location,ia);break;default:n.vertexAttrib1fv(v.location,ia)}}}}R()}function U(){K();for(let J in t){let T=t[J];for(let w in T){let C=T[w];for(let L in C)c(C[L].object),delete C[L];delete T[w]}delete t[J]}}function N(J){if(t[J.id]===void 0)return;let T=t[J.id];for(let w in T){let C=T[w];for(let L in C)c(C[L].object),delete C[L];delete T[w]}delete t[J.id]}function V(J){for(let T in t){let w=t[T];if(w[J.id]===void 0)continue;let C=w[J.id];for(let L in C)c(C[L].object),delete C[L];delete w[J.id]}}function K(){b(),s=!0,r!==i&&(r=i,h(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:K,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:N,releaseStatesOfProgram:V,initAttributes:I,enableAttribute:M,disableUnusedAttributes:R}}function A4(n,a,e){let t;function i(h){t=h}function r(h,c){n.drawArrays(t,h,c),e.update(c,t,1)}function s(h,c,l){l!==0&&(n.drawArraysInstanced(t,h,c,l),e.update(c,t,l))}function o(h,c,l){if(l===0)return;a.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,h,0,c,0,l);let u=0;for(let m=0;m<l;m++)u+=c[m];e.update(u,t,1)}function f(h,c,l,d){if(l===0)return;let u=a.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<h.length;m++)s(h[m],c[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(t,h,0,c,0,d,0,l);let m=0;for(let I=0;I<l;I++)m+=c[I]*d[I];e.update(m,t,1)}}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function G4(n,a,e,t){let i;function r(){if(i!==void 0)return i;if(a.has("EXT_texture_filter_anisotropic")===!0){let V=a.get("EXT_texture_filter_anisotropic");i=n.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(V){return!(V!==Fe&&t.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(V){let K=V===He&&(a.has("EXT_color_buffer_half_float")||a.has("EXT_color_buffer_float"));return!(V!==Ri&&t.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==si&&!K)}function f(V){if(V==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=f(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let l=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&a.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=n.getParameter(n.MAX_TEXTURE_SIZE),M=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),$=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,N=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:I,maxCubemapSize:M,maxAttributes:p,maxVertexUniforms:R,maxVaryings:y,maxFragmentUniforms:$,vertexTextures:U,maxSamples:N}}function x4(n){let a=this,e=null,t=0,i=!1,r=!1,s=new Pi,o=new Wa,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){let u=l.length!==0||d||t!==0||i;return i=d,t=l.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,d){e=c(l,d,0)},this.setState=function(l,d,u){let m=l.clippingPlanes,I=l.clipIntersection,M=l.clipShadows,p=n.get(l);if(!i||m===null||m.length===0||r&&!M)r?c(null):h();else{let R=r?0:t,y=R*4,$=p.clippingState||null;f.value=$,$=c(m,d,y,u);for(let U=0;U!==y;++U)$[U]=e[U];p.clippingState=$,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=R}};function h(){f.value!==e&&(f.value=e,f.needsUpdate=t>0),a.numPlanes=t,a.numIntersection=0}function c(l,d,u,m){let I=l!==null?l.length:0,M=null;if(I!==0){if(M=f.value,m!==!0||M===null){let p=u+I*4,R=d.matrixWorldInverse;o.getNormalMatrix(R),(M===null||M.length<p)&&(M=new Float32Array(p));for(let y=0,$=u;y!==I;++y,$+=4)s.copy(l[y]).applyMatrix4(R,o),s.normal.toArray(M,$),M[$+3]=s.constant}f.value=M,f.needsUpdate=!0}return a.numPlanes=I,a.numIntersection=0,M}}function j4(n){let a=new WeakMap;function e(s,o){return o===Tn?s.mapping=ur:o===Xf&&(s.mapping=mr),s}function t(s){if(s&&s.isTexture){let o=s.mapping;if(o===Tn||o===Xf)if(a.has(s)){let f=a.get(s).texture;return e(f,s.mapping)}else{let f=s.image;if(f&&f.height>0){let h=new Vn(f.height);return h.fromEquirectangularTexture(n,s),a.set(s,h),s.addEventListener("dispose",i),e(h.texture,s.mapping)}else return null}}return s}function i(s){let o=s.target;o.removeEventListener("dispose",i);let f=a.get(o);f!==void 0&&(a.delete(o),f.dispose())}function r(){a=new WeakMap}return{get:t,dispose:r}}var Us=4,Hu=[.125,.215,.35,.446,.526,.582],Rr=20,l2=new dr,wu=new ca,d2=null,u2=0,m2=0,p2=!1,$r=(1+Math.sqrt(5))/2,Rs=1/$r,Cu=[new F(-$r,Rs,0),new F($r,Rs,0),new F(-Rs,0,$r),new F(Rs,0,$r),new F(0,$r,-Rs),new F(0,$r,Rs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],k4=new F,Fn=class{constructor(a){this._renderer=a,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(a,e=0,t=.1,i=100,r={}){let{size:s=256,position:o=k4}=r;d2=this._renderer.getRenderTarget(),u2=this._renderer.getActiveCubeFace(),m2=this._renderer.getActiveMipmapLevel(),p2=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(a,t,i,f,o),e>0&&this._blur(f,0,0,e),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(a,e=null){return this._fromTexture(a,e)}fromCubemap(a,e=null){return this._fromTexture(a,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(a){this._lodMax=Math.floor(Math.log2(a)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let a=0;a<this._lodPlanes.length;a++)this._lodPlanes[a].dispose()}_cleanup(a){this._renderer.setRenderTarget(d2,u2,m2),this._renderer.xr.enabled=p2,a.scissorTest=!1,Hh(a,0,0,a.width,a.height)}_fromTexture(a,e){a.mapping===ur||a.mapping===mr?this._setSize(a.image.length===0?16:a.image[0].width||a.image[0].image.width):this._setSize(a.image.width/4),d2=this._renderer.getRenderTarget(),u2=this._renderer.getActiveCubeFace(),m2=this._renderer.getActiveMipmapLevel(),p2=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=e||this._allocateTargets();return this._textureToCubeUV(a,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let a=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,t={magFilter:Xa,minFilter:Xa,generateMipmaps:!1,type:He,format:Fe,colorSpace:pt,depthBuffer:!1},i=Du(a,e,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==a||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(a,e,t);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_4(r)),this._blurMaterial=O4(r,a,e)}return i}_compileMaterial(a){let e=new Ua(this._lodPlanes[0],a);this._renderer.compile(e,l2)}_sceneToCubeUV(a,e,t,i,r){let f=new Se(90,1,e,t),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,u=l.toneMapping;l.getClearColor(wu),l.toneMapping=dn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let I=new It({name:"PMREM.Background",side:yt,depthWrite:!1,depthTest:!1}),M=new Ua(new fs,I),p=!1,R=a.background;R?R.isColor&&(I.color.copy(R),a.background=null,p=!0):(I.color.copy(wu),p=!0);for(let y=0;y<6;y++){let $=y%3;$===0?(f.up.set(0,h[y],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+c[y],r.y,r.z)):$===1?(f.up.set(0,0,h[y]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+c[y],r.z)):(f.up.set(0,h[y],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+c[y]));let U=this._cubeSize;Hh(i,$*U,y>2?U:0,U,U),l.setRenderTarget(i),p&&l.render(M,f),l.render(a,f)}M.geometry.dispose(),M.material.dispose(),l.toneMapping=u,l.autoClear=d,a.background=R}_textureToCubeUV(a,e){let t=this._renderer,i=a.mapping===ur||a.mapping===mr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=a.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let r=i?this._cubemapMaterial:this._equirectMaterial,s=new Ua(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=a;let f=this._cubeSize;Hh(e,0,0,3*f,2*f),t.setRenderTarget(e),t.render(s,l2)}_applyPMREM(a){let e=this._renderer,t=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cu[(i-r-1)%Cu.length];this._blur(a,r-1,r,s,o)}e.autoClear=t}_blur(a,e,t,i,r){let s=this._pingPongRenderTarget;this._halfBlur(a,s,e,t,i,"latitudinal",r),this._halfBlur(s,a,t,t,i,"longitudinal",r)}_halfBlur(a,e,t,i,r,s,o){let f=this._renderer,h=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,l=new Ua(this._lodPlanes[i],h),d=h.uniforms,u=this._sizeLods[t]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Rr-1),I=r/m,M=isFinite(r)?1+Math.floor(c*I):Rr;M>Rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Rr}`);let p=[],R=0;for(let V=0;V<Rr;++V){let K=V/I,b=Math.exp(-K*K/2);p.push(b),V===0?R+=b:V<M&&(R+=2*b)}for(let V=0;V<p.length;V++)p[V]=p[V]/R;d.envMap.value=a.texture,d.samples.value=M,d.weights.value=p,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-t;let $=this._sizeLods[i],U=3*$*(i>y-Us?i-y+Us:0),N=4*(this._cubeSize-$);Hh(e,U,N,3*$,2*$),f.setRenderTarget(e),f.render(l,l2)}};function _4(n){let a=[],e=[],t=[],i=n,r=n-Us+1+Hu.length;for(let s=0;s<r;s++){let o=Math.pow(2,i);e.push(o);let f=1/o;s>n-Us?f=Hu[s-n+Us-1]:s===0&&(f=0),t.push(f);let h=1/(o-2),c=-h,l=1+h,d=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,m=6,I=3,M=2,p=1,R=new Float32Array(I*m*u),y=new Float32Array(M*m*u),$=new Float32Array(p*m*u);for(let N=0;N<u;N++){let V=N%3*2/3-1,K=N>2?0:-1,b=[V,K,0,V+2/3,K,0,V+2/3,K+1,0,V,K,0,V+2/3,K+1,0,V,K+1,0];R.set(b,I*m*N),y.set(d,M*m*N);let J=[N,N,N,N,N,N];$.set(J,p*m*N)}let U=new ee;U.setAttribute("position",new re(R,I)),U.setAttribute("uv",new re(y,M)),U.setAttribute("faceIndex",new re($,p)),a.push(U),i>Us&&i--}return{lodPlanes:a,sizeLods:e,sigmas:t}}function Du(n,a,e){let t=new Be(n,a,e);return t.texture.mapping=yo,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function Hh(n,a,e,t,i){n.viewport.set(a,e,t,i),n.scissor.set(a,e,t,i)}function O4(n,a,e){let t=new Float32Array(Rr),i=new F(0,1,0);return new Ba({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:J2(),fragmentShader:`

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
		`,blending:Ct,depthTest:!1,depthWrite:!1})}function vu(){return new Ba({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:J2(),fragmentShader:`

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
		`,blending:Ct,depthTest:!1,depthWrite:!1})}function Bu(){return new Ba({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:J2(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ct,depthTest:!1,depthWrite:!1})}function J2(){return`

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
	`}function Y4(n){let a=new WeakMap,e=null;function t(o){if(o&&o.isTexture){let f=o.mapping,h=f===Tn||f===Xf,c=f===ur||f===mr;if(h||c){let l=a.get(o),d=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Fn(n)),l=h?e.fromEquirectangular(o,l):e.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,a.set(o,l),l.texture;if(l!==void 0)return l.texture;{let u=o.image;return h&&u&&u.height>0||c&&u&&i(u)?(e===null&&(e=new Fn(n)),l=h?e.fromEquirectangular(o):e.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,a.set(o,l),o.addEventListener("dispose",r),l.texture):null}}}return o}function i(o){let f=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&f++;return f===h}function r(o){let f=o.target;f.removeEventListener("dispose",r);let h=a.get(f);h!==void 0&&(a.delete(f),h.dispose())}function s(){a=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:t,dispose:s}}function Z4(n){let a={};function e(t){if(a[t]!==void 0)return a[t];let i;switch(t){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(t)}return a[t]=i,i}return{has:function(t){return e(t)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(t){let i=e(t);return i===null&&ss("THREE.WebGLRenderer: "+t+" extension not supported."),i}}}function X4(n,a,e,t){let i={},r=new WeakMap;function s(l){let d=l.target;d.index!==null&&a.remove(d.index);for(let m in d.attributes)a.remove(d.attributes[m]);d.removeEventListener("dispose",s),delete i[d.id];let u=r.get(d);u&&(a.remove(u),r.delete(d)),t.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(l,d){return i[d.id]===!0||(d.addEventListener("dispose",s),i[d.id]=!0,e.memory.geometries++),d}function f(l){let d=l.attributes;for(let u in d)a.update(d[u],n.ARRAY_BUFFER)}function h(l){let d=[],u=l.index,m=l.attributes.position,I=0;if(u!==null){let R=u.array;I=u.version;for(let y=0,$=R.length;y<$;y+=3){let U=R[y+0],N=R[y+1],V=R[y+2];d.push(U,N,N,V,V,U)}}else if(m!==void 0){let R=m.array;I=m.version;for(let y=0,$=R.length/3-1;y<$;y+=3){let U=y+0,N=y+1,V=y+2;d.push(U,N,N,V,V,U)}}else return;let M=new(s2(d)?ro:rr)(d,1);M.version=I;let p=r.get(l);p&&a.remove(p),r.set(l,M)}function c(l){let d=r.get(l);if(d){let u=l.index;u!==null&&d.version<u.version&&h(l)}else h(l);return r.get(l)}return{get:o,update:f,getWireframeAttribute:c}}function W4(n,a,e){let t;function i(d){t=d}let r,s;function o(d){r=d.type,s=d.bytesPerElement}function f(d,u){n.drawElements(t,u,r,d*s),e.update(u,t,1)}function h(d,u,m){m!==0&&(n.drawElementsInstanced(t,u,r,d*s,m),e.update(u,t,m))}function c(d,u,m){if(m===0)return;a.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,u,0,r,d,0,m);let M=0;for(let p=0;p<m;p++)M+=u[p];e.update(M,t,1)}function l(d,u,m,I){if(m===0)return;let M=a.get("WEBGL_multi_draw");if(M===null)for(let p=0;p<d.length;p++)h(d[p]/s,u[p],I[p]);else{M.multiDrawElementsInstancedWEBGL(t,u,0,r,d,0,I,0,m);let p=0;for(let R=0;R<m;R++)p+=u[R]*I[R];e.update(p,t,1)}}this.setMode=i,this.setIndex=o,this.render=f,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function z4(n){let a={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function t(r,s,o){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:a,render:e,programs:null,autoReset:!0,reset:i,update:t}}function aM(n,a,e){let t=new WeakMap,i=new Pa;function r(s,o,f){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=c!==void 0?c.length:0,d=t.get(o);if(d===void 0||d.count!==l){let b=function(){V.dispose(),t.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,I=o.morphAttributes.color!==void 0,M=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],y=0;u===!0&&(y=1),m===!0&&(y=2),I===!0&&(y=3);let $=o.attributes.position.count*y,U=1;$>a.maxTextureSize&&(U=Math.ceil($/a.maxTextureSize),$=a.maxTextureSize);let N=new Float32Array($*U*4*l),V=new io(N,$,U,l);V.type=si,V.needsUpdate=!0;let K=y*4;for(let J=0;J<l;J++){let T=M[J],w=p[J],C=R[J],L=$*U*4*J;for(let A=0;A<T.count;A++){let q=A*K;u===!0&&(i.fromBufferAttribute(T,A),N[L+q+0]=i.x,N[L+q+1]=i.y,N[L+q+2]=i.z,N[L+q+3]=0),m===!0&&(i.fromBufferAttribute(w,A),N[L+q+4]=i.x,N[L+q+5]=i.y,N[L+q+6]=i.z,N[L+q+7]=0),I===!0&&(i.fromBufferAttribute(C,A),N[L+q+8]=i.x,N[L+q+9]=i.y,N[L+q+10]=i.z,N[L+q+11]=C.itemSize===4?i.w:1)}}d={count:l,texture:V,size:new Da($,U)},t.set(o,d),o.addEventListener("dispose",b)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",s.morphTexture,e);else{let u=0;for(let I=0;I<h.length;I++)u+=h[I];let m=o.morphTargetsRelative?1:1-u;f.getUniforms().setValue(n,"morphTargetBaseInfluence",m),f.getUniforms().setValue(n,"morphTargetInfluences",h)}f.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function eM(n,a,e,t){let i=new WeakMap;function r(f){let h=t.render.frame,c=f.geometry,l=a.get(f,c);if(i.get(l)!==h&&(a.update(l),i.set(l,h)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),i.get(f)!==h&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),i.set(f,h))),f.isSkinnedMesh){let d=f.skeleton;i.get(d)!==h&&(d.update(),i.set(d,h))}return l}function s(){i=new WeakMap}function o(f){let h=f.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:s}}var n3=new et,Lu=new fr(1,1),r3=new io,s3=new Kf,o3=new so,qu=[],Au=[],Gu=new Float32Array(16),xu=new Float32Array(9),ju=new Float32Array(4);function Ns(n,a,e){let t=n[0];if(t<=0||t>0)return n;let i=a*e,r=qu[i];if(r===void 0&&(r=new Float32Array(i),qu[i]=r),a!==0){t.toArray(r,0);for(let s=1,o=0;s!==a;++s)o+=e,n[s].toArray(r,o)}return r}function it(n,a){if(n.length!==a.length)return!1;for(let e=0,t=n.length;e<t;e++)if(n[e]!==a[e])return!1;return!0}function nt(n,a){for(let e=0,t=a.length;e<t;e++)n[e]=a[e]}function Dh(n,a){let e=Au[a];e===void 0&&(e=new Int32Array(a),Au[a]=e);for(let t=0;t!==a;++t)e[t]=n.allocateTextureUnit();return e}function tM(n,a){let e=this.cache;e[0]!==a&&(n.uniform1f(this.addr,a),e[0]=a)}function iM(n,a){let e=this.cache;if(a.x!==void 0)(e[0]!==a.x||e[1]!==a.y)&&(n.uniform2f(this.addr,a.x,a.y),e[0]=a.x,e[1]=a.y);else{if(it(e,a))return;n.uniform2fv(this.addr,a),nt(e,a)}}function nM(n,a){let e=this.cache;if(a.x!==void 0)(e[0]!==a.x||e[1]!==a.y||e[2]!==a.z)&&(n.uniform3f(this.addr,a.x,a.y,a.z),e[0]=a.x,e[1]=a.y,e[2]=a.z);else if(a.r!==void 0)(e[0]!==a.r||e[1]!==a.g||e[2]!==a.b)&&(n.uniform3f(this.addr,a.r,a.g,a.b),e[0]=a.r,e[1]=a.g,e[2]=a.b);else{if(it(e,a))return;n.uniform3fv(this.addr,a),nt(e,a)}}function rM(n,a){let e=this.cache;if(a.x!==void 0)(e[0]!==a.x||e[1]!==a.y||e[2]!==a.z||e[3]!==a.w)&&(n.uniform4f(this.addr,a.x,a.y,a.z,a.w),e[0]=a.x,e[1]=a.y,e[2]=a.z,e[3]=a.w);else{if(it(e,a))return;n.uniform4fv(this.addr,a),nt(e,a)}}function sM(n,a){let e=this.cache,t=a.elements;if(t===void 0){if(it(e,a))return;n.uniformMatrix2fv(this.addr,!1,a),nt(e,a)}else{if(it(e,t))return;ju.set(t),n.uniformMatrix2fv(this.addr,!1,ju),nt(e,t)}}function oM(n,a){let e=this.cache,t=a.elements;if(t===void 0){if(it(e,a))return;n.uniformMatrix3fv(this.addr,!1,a),nt(e,a)}else{if(it(e,t))return;xu.set(t),n.uniformMatrix3fv(this.addr,!1,xu),nt(e,t)}}function fM(n,a){let e=this.cache,t=a.elements;if(t===void 0){if(it(e,a))return;n.uniformMatrix4fv(this.addr,!1,a),nt(e,a)}else{if(it(e,t))return;Gu.set(t),n.uniformMatrix4fv(this.addr,!1,Gu),nt(e,t)}}function hM(n,a){let e=this.cache;e[0]!==a&&(n.uniform1i(this.addr,a),e[0]=a)}function cM(n,a){let e=this.cache;if(a.x!==void 0)(e[0]!==a.x||e[1]!==a.y)&&(n.uniform2i(this.addr,a.x,a.y),e[0]=a.x,e[1]=a.y);else{if(it(e,a))return;n.uniform2iv(this.addr,a),nt(e,a)}}function lM(n,a){let e=this.cache;if(a.x!==void 0)(e[0]!==a.x||e[1]!==a.y||e[2]!==a.z)&&(n.uniform3i(this.addr,a.x,a.y,a.z),e[0]=a.x,e[1]=a.y,e[2]=a.z);else{if(it(e,a))return;n.uniform3iv(this.addr,a),nt(e,a)}}function dM(n,a){let e=this.cache;if(a.x!==void 0)(e[0]!==a.x||e[1]!==a.y||e[2]!==a.z||e[3]!==a.w)&&(n.uniform4i(this.addr,a.x,a.y,a.z,a.w),e[0]=a.x,e[1]=a.y,e[2]=a.z,e[3]=a.w);else{if(it(e,a))return;n.uniform4iv(this.addr,a),nt(e,a)}}function uM(n,a){let e=this.cache;e[0]!==a&&(n.uniform1ui(this.addr,a),e[0]=a)}function mM(n,a){let e=this.cache;if(a.x!==void 0)(e[0]!==a.x||e[1]!==a.y)&&(n.uniform2ui(this.addr,a.x,a.y),e[0]=a.x,e[1]=a.y);else{if(it(e,a))return;n.uniform2uiv(this.addr,a),nt(e,a)}}function pM(n,a){let e=this.cache;if(a.x!==void 0)(e[0]!==a.x||e[1]!==a.y||e[2]!==a.z)&&(n.uniform3ui(this.addr,a.x,a.y,a.z),e[0]=a.x,e[1]=a.y,e[2]=a.z);else{if(it(e,a))return;n.uniform3uiv(this.addr,a),nt(e,a)}}function MM(n,a){let e=this.cache;if(a.x!==void 0)(e[0]!==a.x||e[1]!==a.y||e[2]!==a.z||e[3]!==a.w)&&(n.uniform4ui(this.addr,a.x,a.y,a.z,a.w),e[0]=a.x,e[1]=a.y,e[2]=a.z,e[3]=a.w);else{if(it(e,a))return;n.uniform4uiv(this.addr,a),nt(e,a)}}function IM(n,a,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i);let r;this.type===n.SAMPLER_2D_SHADOW?(Lu.compareFunction=t2,r=Lu):r=n3,e.setTexture2D(a||r,i)}function yM(n,a,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),e.setTexture3D(a||s3,i)}function $M(n,a,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),e.setTextureCube(a||o3,i)}function RM(n,a,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),e.setTexture2DArray(a||r3,i)}function UM(n){switch(n){case 5126:return tM;case 35664:return iM;case 35665:return nM;case 35666:return rM;case 35674:return sM;case 35675:return oM;case 35676:return fM;case 5124:case 35670:return hM;case 35667:case 35671:return cM;case 35668:case 35672:return lM;case 35669:case 35673:return dM;case 5125:return uM;case 36294:return mM;case 36295:return pM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return RM}}function bM(n,a){n.uniform1fv(this.addr,a)}function NM(n,a){let e=Ns(a,this.size,2);n.uniform2fv(this.addr,e)}function EM(n,a){let e=Ns(a,this.size,3);n.uniform3fv(this.addr,e)}function JM(n,a){let e=Ns(a,this.size,4);n.uniform4fv(this.addr,e)}function PM(n,a){let e=Ns(a,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function VM(n,a){let e=Ns(a,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function KM(n,a){let e=Ns(a,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function QM(n,a){n.uniform1iv(this.addr,a)}function TM(n,a){n.uniform2iv(this.addr,a)}function FM(n,a){n.uniform3iv(this.addr,a)}function SM(n,a){n.uniform4iv(this.addr,a)}function gM(n,a){n.uniform1uiv(this.addr,a)}function HM(n,a){n.uniform2uiv(this.addr,a)}function wM(n,a){n.uniform3uiv(this.addr,a)}function CM(n,a){n.uniform4uiv(this.addr,a)}function DM(n,a,e){let t=this.cache,i=a.length,r=Dh(e,i);it(t,r)||(n.uniform1iv(this.addr,r),nt(t,r));for(let s=0;s!==i;++s)e.setTexture2D(a[s]||n3,r[s])}function vM(n,a,e){let t=this.cache,i=a.length,r=Dh(e,i);it(t,r)||(n.uniform1iv(this.addr,r),nt(t,r));for(let s=0;s!==i;++s)e.setTexture3D(a[s]||s3,r[s])}function BM(n,a,e){let t=this.cache,i=a.length,r=Dh(e,i);it(t,r)||(n.uniform1iv(this.addr,r),nt(t,r));for(let s=0;s!==i;++s)e.setTextureCube(a[s]||o3,r[s])}function LM(n,a,e){let t=this.cache,i=a.length,r=Dh(e,i);it(t,r)||(n.uniform1iv(this.addr,r),nt(t,r));for(let s=0;s!==i;++s)e.setTexture2DArray(a[s]||r3,r[s])}function qM(n){switch(n){case 5126:return bM;case 35664:return NM;case 35665:return EM;case 35666:return JM;case 35674:return PM;case 35675:return VM;case 35676:return KM;case 5124:case 35670:return QM;case 35667:case 35671:return TM;case 35668:case 35672:return FM;case 35669:case 35673:return SM;case 5125:return gM;case 36294:return HM;case 36295:return wM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return DM;case 35679:case 36299:case 36307:return vM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return LM}}var I2=class{constructor(a,e,t){this.id=a,this.addr=t,this.cache=[],this.type=e.type,this.setValue=UM(e.type)}},y2=class{constructor(a,e,t){this.id=a,this.addr=t,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qM(e.type)}},$2=class{constructor(a){this.id=a,this.seq=[],this.map={}}setValue(a,e,t){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let o=i[r];o.setValue(a,e[o.id],t)}}},M2=/(\w+)(\])?(\[|\.)?/g;function ku(n,a){n.seq.push(a),n.map[a.id]=a}function AM(n,a,e){let t=n.name,i=t.length;for(M2.lastIndex=0;;){let r=M2.exec(t),s=M2.lastIndex,o=r[1],f=r[2]==="]",h=r[3];if(f&&(o=o|0),h===void 0||h==="["&&s+2===i){ku(e,h===void 0?new I2(o,n,a):new y2(o,n,a));break}else{let l=e.map[o];l===void 0&&(l=new $2(o),ku(e,l)),e=l}}}var bs=class{constructor(a,e){this.seq=[],this.map={};let t=a.getProgramParameter(e,a.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let r=a.getActiveUniform(e,i),s=a.getUniformLocation(e,r.name);AM(r,s,this)}}setValue(a,e,t,i){let r=this.map[e];r!==void 0&&r.setValue(a,t,i)}setOptional(a,e,t){let i=e[t];i!==void 0&&this.setValue(a,t,i)}static upload(a,e,t,i){for(let r=0,s=e.length;r!==s;++r){let o=e[r],f=t[o.id];f.needsUpdate!==!1&&o.setValue(a,f.value,i)}}static seqWithValue(a,e){let t=[];for(let i=0,r=a.length;i!==r;++i){let s=a[i];s.id in e&&t.push(s)}return t}};function _u(n,a,e){let t=n.createShader(a);return n.shaderSource(t,e),n.compileShader(t),t}var GM=37297,xM=0;function jM(n,a){let e=n.split(`
`),t=[],i=Math.max(a-6,0),r=Math.min(a+6,e.length);for(let s=i;s<r;s++){let o=s+1;t.push(`${o===a?">":" "} ${o}: ${e[s]}`)}return t.join(`
`)}var Ou=new Wa;function kM(n){ce._getMatrix(Ou,ce.workingColorSpace,n);let a=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case eo:return[a,"LinearTransferOETF"];case Je:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[a,"LinearTransferOETF"]}}function Yu(n,a,e){let t=n.getShaderParameter(a,n.COMPILE_STATUS),r=(n.getShaderInfoLog(a)||"").trim();if(t&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+jM(n.getShaderSource(a),o)}else return r}function _M(n,a){let e=kM(a);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function OM(n,a){let e;switch(a){case cu:e="Linear";break;case lu:e="Reinhard";break;case du:e="Cineon";break;case Zf:e="ACESFilmic";break;case mu:e="AgX";break;case pu:e="Neutral";break;case uu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",a),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wh=new F;function YM(){ce.getLuminanceCoefficients(wh);let n=wh.x.toFixed(4),a=wh.y.toFixed(4),e=wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${a}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function XM(n){let a=[];for(let e in n){let t=n[e];t!==!1&&a.push("#define "+e+" "+t)}return a.join(`
`)}function WM(n,a){let e={},t=n.getProgramParameter(a,n.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let r=n.getActiveAttrib(a,i),s=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[s]={type:r.type,location:n.getAttribLocation(a,s),locationSize:o}}return e}function Jo(n){return n!==""}function Zu(n,a){let e=a.numSpotLightShadows+a.numSpotLightMaps-a.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,a.numDirLights).replace(/NUM_SPOT_LIGHTS/g,a.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,a.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,a.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,a.numPointLights).replace(/NUM_HEMI_LIGHTS/g,a.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,a.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,a.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,a.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,a.numPointLightShadows)}function Xu(n,a){return n.replace(/NUM_CLIPPING_PLANES/g,a.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,a.numClippingPlanes-a.numClipIntersection)}var zM=/^[ \t]*#include +<([\w\d./]+)>/gm;function R2(n){return n.replace(zM,eI)}var aI=new Map;function eI(n,a){let e=te[a];if(e===void 0){let t=aI.get(a);if(t!==void 0)e=te[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',a,t);else throw new Error("Can not resolve #include <"+a+">")}return R2(e)}var tI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(n){return n.replace(tI,iI)}function iI(n,a,e,t){let i="";for(let r=parseInt(a);r<parseInt(e);r++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zu(n){let a=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?a+=`
#define HIGH_PRECISION`:n.precision==="mediump"?a+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(a+=`
#define LOW_PRECISION`),a}function nI(n){let a="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gl?a="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lf?a="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(a="SHADOWMAP_TYPE_VSM"),a}function rI(n){let a="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case mr:a="ENVMAP_TYPE_CUBE";break;case yo:a="ENVMAP_TYPE_CUBE_UV";break}return a}function sI(n){let a="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case mr:a="ENVMAP_MODE_REFRACTION";break}return a}function oI(n){let a="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kl:a="ENVMAP_BLENDING_MULTIPLY";break;case fu:a="ENVMAP_BLENDING_MIX";break;case hu:a="ENVMAP_BLENDING_ADD";break}return a}function fI(n){let a=n.envMapCubeUVHeight;if(a===null)return null;let e=Math.log2(a)-2,t=1/a;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:t,maxMip:e}}function hI(n,a,e,t){let i=n.getContext(),r=e.defines,s=e.vertexShader,o=e.fragmentShader,f=nI(e),h=rI(e),c=sI(e),l=oI(e),d=fI(e),u=ZM(e),m=XM(r),I=i.createProgram(),M,p,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Jo).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Jo).join(`
`),p.length>0&&(p+=`
`)):(M=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),p=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==dn?"#define TONE_MAPPING":"",e.toneMapping!==dn?te.tonemapping_pars_fragment:"",e.toneMapping!==dn?OM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,_M("linearToOutputTexel",e.outputColorSpace),YM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jo).join(`
`)),s=R2(s),s=Zu(s,e),s=Xu(s,e),o=R2(o),o=Zu(o,e),o=Xu(o,e),s=Wu(s),o=Wu(o),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===i2?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===i2?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=R+M+s,$=R+p+o,U=_u(i,i.VERTEX_SHADER,y),N=_u(i,i.FRAGMENT_SHADER,$);i.attachShader(I,U),i.attachShader(I,N),e.index0AttributeName!==void 0?i.bindAttribLocation(I,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(I,0,"position"),i.linkProgram(I);function V(T){if(n.debug.checkShaderErrors){let w=i.getProgramInfoLog(I)||"",C=i.getShaderInfoLog(U)||"",L=i.getShaderInfoLog(N)||"",A=w.trim(),q=C.trim(),j=L.trim(),v=!0,X=!0;if(i.getProgramParameter(I,i.LINK_STATUS)===!1)if(v=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,I,U,N);else{let ia=Yu(i,U,"vertex"),la=Yu(i,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(I,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+ia+`
`+la)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(q===""||j==="")&&(X=!1);X&&(T.diagnostics={runnable:v,programLog:A,vertexShader:{log:q,prefix:M},fragmentShader:{log:j,prefix:p}})}i.deleteShader(U),i.deleteShader(N),K=new bs(i,I),b=WM(i,I)}let K;this.getUniforms=function(){return K===void 0&&V(this),K};let b;this.getAttributes=function(){return b===void 0&&V(this),b};let J=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=i.getProgramParameter(I,GM)),J},this.destroy=function(){t.releaseStatesOfProgram(this),i.deleteProgram(I),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xM++,this.cacheKey=a,this.usedTimes=1,this.program=I,this.vertexShader=U,this.fragmentShader=N,this}var cI=0,U2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(a){let e=a.vertexShader,t=a.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(t),s=this._getShaderCacheForMaterial(a);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(a){let e=this.materialCache.get(a);for(let t of e)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(a),this}getVertexShaderID(a){return this._getShaderStage(a.vertexShader).id}getFragmentShaderID(a){return this._getShaderStage(a.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(a){let e=this.materialCache,t=e.get(a);return t===void 0&&(t=new Set,e.set(a,t)),t}_getShaderStage(a){let e=this.shaderCache,t=e.get(a);return t===void 0&&(t=new b2(a),e.set(a,t)),t}},b2=class{constructor(a){this.id=cI++,this.code=a,this.usedTimes=0}};function lI(n,a,e,t,i,r,s){let o=new no,f=new U2,h=new Set,c=[],l=i.logarithmicDepthBuffer,d=i.vertexTextures,u=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function I(b){return h.add(b),b===0?"uv":`uv${b}`}function M(b,J,T,w,C){let L=w.fog,A=C.geometry,q=b.isMeshStandardMaterial?w.environment:null,j=(b.isMeshStandardMaterial?e:a).get(b.envMap||q),v=j&&j.mapping===yo?j.image.height:null,X=m[b.type];b.precision!==null&&(u=i.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let ia=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,la=ia!==void 0?ia.length:0,Va=0;A.morphAttributes.position!==void 0&&(Va=1),A.morphAttributes.normal!==void 0&&(Va=2),A.morphAttributes.color!==void 0&&(Va=3);let Ya,ie,za,O;if(X){let pe=vi[X];Ya=pe.vertexShader,ie=pe.fragmentShader}else Ya=b.vertexShader,ie=b.fragmentShader,f.update(b),za=f.getVertexShaderID(b),O=f.getFragmentShaderID(b);let W=n.getRenderTarget(),pa=n.state.buffers.depth.getReversed(),Ja=C.isInstancedMesh===!0,ba=C.isBatchedMesh===!0,ae=!!b.map,qe=!!b.matcap,S=!!j,Re=!!b.aoMap,ja=!!b.lightMap,Ha=!!b.bumpMap,ya=!!b.normalMap,Ue=!!b.displacementMap,Ma=!!b.emissiveMap,wa=!!b.metalnessMap,be=!!b.roughnessMap,Ke=b.anisotropy>0,Q=b.clearcoat>0,E=b.dispersion>0,B=b.iridescence>0,Y=b.sheen>0,ea=b.transmission>0,_=Ke&&!!b.anisotropyMap,Ka=Q&&!!b.clearcoatMap,oa=Q&&!!b.clearcoatNormalMap,Ta=Q&&!!b.clearcoatRoughnessMap,Fa=B&&!!b.iridescenceMap,ra=B&&!!b.iridescenceThicknessMap,ua=Y&&!!b.sheenColorMap,La=Y&&!!b.sheenRoughnessMap,Na=!!b.specularMap,fa=!!b.specularColorMap,Ga=!!b.specularIntensityMap,g=ea&&!!b.transmissionMap,na=ea&&!!b.thicknessMap,ha=!!b.gradientMap,$a=!!b.alphaMap,ta=b.alphaTest>0,Z=!!b.alphaHash,Ea=!!b.extensions,ka=dn;b.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ka=n.toneMapping);let Ne={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:Ya,fragmentShader:ie,defines:b.defines,customVertexShaderID:za,customFragmentShaderID:O,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:ba,batchingColor:ba&&C._colorsTexture!==null,instancing:Ja,instancingColor:Ja&&C.instanceColor!==null,instancingMorph:Ja&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:pt,alphaToCoverage:!!b.alphaToCoverage,map:ae,matcap:qe,envMap:S,envMapMode:S&&j.mapping,envMapCubeUVHeight:v,aoMap:Re,lightMap:ja,bumpMap:Ha,normalMap:ya,displacementMap:d&&Ue,emissiveMap:Ma,normalMapObjectSpace:ya&&b.normalMapType===Ru,normalMapTangentSpace:ya&&b.normalMapType===e2,metalnessMap:wa,roughnessMap:be,anisotropy:Ke,anisotropyMap:_,clearcoat:Q,clearcoatMap:Ka,clearcoatNormalMap:oa,clearcoatRoughnessMap:Ta,dispersion:E,iridescence:B,iridescenceMap:Fa,iridescenceThicknessMap:ra,sheen:Y,sheenColorMap:ua,sheenRoughnessMap:La,specularMap:Na,specularColorMap:fa,specularIntensityMap:Ga,transmission:ea,transmissionMap:g,thicknessMap:na,gradientMap:ha,opaque:b.transparent===!1&&b.blending===an&&b.alphaToCoverage===!1,alphaMap:$a,alphaTest:ta,alphaHash:Z,combine:b.combine,mapUv:ae&&I(b.map.channel),aoMapUv:Re&&I(b.aoMap.channel),lightMapUv:ja&&I(b.lightMap.channel),bumpMapUv:Ha&&I(b.bumpMap.channel),normalMapUv:ya&&I(b.normalMap.channel),displacementMapUv:Ue&&I(b.displacementMap.channel),emissiveMapUv:Ma&&I(b.emissiveMap.channel),metalnessMapUv:wa&&I(b.metalnessMap.channel),roughnessMapUv:be&&I(b.roughnessMap.channel),anisotropyMapUv:_&&I(b.anisotropyMap.channel),clearcoatMapUv:Ka&&I(b.clearcoatMap.channel),clearcoatNormalMapUv:oa&&I(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ta&&I(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fa&&I(b.iridescenceMap.channel),iridescenceThicknessMapUv:ra&&I(b.iridescenceThicknessMap.channel),sheenColorMapUv:ua&&I(b.sheenColorMap.channel),sheenRoughnessMapUv:La&&I(b.sheenRoughnessMap.channel),specularMapUv:Na&&I(b.specularMap.channel),specularColorMapUv:fa&&I(b.specularColorMap.channel),specularIntensityMapUv:Ga&&I(b.specularIntensityMap.channel),transmissionMapUv:g&&I(b.transmissionMap.channel),thicknessMapUv:na&&I(b.thicknessMap.channel),alphaMapUv:$a&&I(b.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(ya||Ke),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!A.attributes.uv&&(ae||$a),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:pa,skinning:C.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:la,morphTextureStride:Va,numDirLights:J.directional.length,numPointLights:J.point.length,numSpotLights:J.spot.length,numSpotLightMaps:J.spotLightMap.length,numRectAreaLights:J.rectArea.length,numHemiLights:J.hemi.length,numDirLightShadows:J.directionalShadowMap.length,numPointLightShadows:J.pointShadowMap.length,numSpotLightShadows:J.spotShadowMap.length,numSpotLightShadowsWithMaps:J.numSpotLightShadowsWithMaps,numLightProbes:J.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ka,decodeVideoTexture:ae&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===Je,decodeVideoTextureEmissive:Ma&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===Je,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_a,flipSided:b.side===yt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ea&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ea&&b.extensions.multiDraw===!0||ba)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ne.vertexUv1s=h.has(1),Ne.vertexUv2s=h.has(2),Ne.vertexUv3s=h.has(3),h.clear(),Ne}function p(b){let J=[];if(b.shaderID?J.push(b.shaderID):(J.push(b.customVertexShaderID),J.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)J.push(T),J.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(R(J,b),y(J,b),J.push(n.outputColorSpace)),J.push(b.customProgramCacheKey),J.join()}function R(b,J){b.push(J.precision),b.push(J.outputColorSpace),b.push(J.envMapMode),b.push(J.envMapCubeUVHeight),b.push(J.mapUv),b.push(J.alphaMapUv),b.push(J.lightMapUv),b.push(J.aoMapUv),b.push(J.bumpMapUv),b.push(J.normalMapUv),b.push(J.displacementMapUv),b.push(J.emissiveMapUv),b.push(J.metalnessMapUv),b.push(J.roughnessMapUv),b.push(J.anisotropyMapUv),b.push(J.clearcoatMapUv),b.push(J.clearcoatNormalMapUv),b.push(J.clearcoatRoughnessMapUv),b.push(J.iridescenceMapUv),b.push(J.iridescenceThicknessMapUv),b.push(J.sheenColorMapUv),b.push(J.sheenRoughnessMapUv),b.push(J.specularMapUv),b.push(J.specularColorMapUv),b.push(J.specularIntensityMapUv),b.push(J.transmissionMapUv),b.push(J.thicknessMapUv),b.push(J.combine),b.push(J.fogExp2),b.push(J.sizeAttenuation),b.push(J.morphTargetsCount),b.push(J.morphAttributeCount),b.push(J.numDirLights),b.push(J.numPointLights),b.push(J.numSpotLights),b.push(J.numSpotLightMaps),b.push(J.numHemiLights),b.push(J.numRectAreaLights),b.push(J.numDirLightShadows),b.push(J.numPointLightShadows),b.push(J.numSpotLightShadows),b.push(J.numSpotLightShadowsWithMaps),b.push(J.numLightProbes),b.push(J.shadowMapType),b.push(J.toneMapping),b.push(J.numClippingPlanes),b.push(J.numClipIntersection),b.push(J.depthPacking)}function y(b,J){o.disableAll(),J.supportsVertexTextures&&o.enable(0),J.instancing&&o.enable(1),J.instancingColor&&o.enable(2),J.instancingMorph&&o.enable(3),J.matcap&&o.enable(4),J.envMap&&o.enable(5),J.normalMapObjectSpace&&o.enable(6),J.normalMapTangentSpace&&o.enable(7),J.clearcoat&&o.enable(8),J.iridescence&&o.enable(9),J.alphaTest&&o.enable(10),J.vertexColors&&o.enable(11),J.vertexAlphas&&o.enable(12),J.vertexUv1s&&o.enable(13),J.vertexUv2s&&o.enable(14),J.vertexUv3s&&o.enable(15),J.vertexTangents&&o.enable(16),J.anisotropy&&o.enable(17),J.alphaHash&&o.enable(18),J.batching&&o.enable(19),J.dispersion&&o.enable(20),J.batchingColor&&o.enable(21),J.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),J.fog&&o.enable(0),J.useFog&&o.enable(1),J.flatShading&&o.enable(2),J.logarithmicDepthBuffer&&o.enable(3),J.reversedDepthBuffer&&o.enable(4),J.skinning&&o.enable(5),J.morphTargets&&o.enable(6),J.morphNormals&&o.enable(7),J.morphColors&&o.enable(8),J.premultipliedAlpha&&o.enable(9),J.shadowMapEnabled&&o.enable(10),J.doubleSided&&o.enable(11),J.flipSided&&o.enable(12),J.useDepthPacking&&o.enable(13),J.dithering&&o.enable(14),J.transmission&&o.enable(15),J.sheen&&o.enable(16),J.opaque&&o.enable(17),J.pointsUvs&&o.enable(18),J.decodeVideoTexture&&o.enable(19),J.decodeVideoTextureEmissive&&o.enable(20),J.alphaToCoverage&&o.enable(21),b.push(o.mask)}function $(b){let J=m[b.type],T;if(J){let w=vi[J];T=Fu.clone(w.uniforms)}else T=b.uniforms;return T}function U(b,J){let T;for(let w=0,C=c.length;w<C;w++){let L=c[w];if(L.cacheKey===J){T=L,++T.usedTimes;break}}return T===void 0&&(T=new hI(n,J,b,r),c.push(T)),T}function N(b){if(--b.usedTimes===0){let J=c.indexOf(b);c[J]=c[c.length-1],c.pop(),b.destroy()}}function V(b){f.remove(b)}function K(){f.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:$,acquireProgram:U,releaseProgram:N,releaseShaderCache:V,programs:c,dispose:K}}function dI(){let n=new WeakMap;function a(s){return n.has(s)}function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function t(s){n.delete(s)}function i(s,o,f){n.get(s)[o]=f}function r(){n=new WeakMap}return{has:a,get:e,remove:t,update:i,dispose:r}}function uI(n,a){return n.groupOrder!==a.groupOrder?n.groupOrder-a.groupOrder:n.renderOrder!==a.renderOrder?n.renderOrder-a.renderOrder:n.material.id!==a.material.id?n.material.id-a.material.id:n.z!==a.z?n.z-a.z:n.id-a.id}function a3(n,a){return n.groupOrder!==a.groupOrder?n.groupOrder-a.groupOrder:n.renderOrder!==a.renderOrder?n.renderOrder-a.renderOrder:n.z!==a.z?a.z-n.z:n.id-a.id}function e3(){let n=[],a=0,e=[],t=[],i=[];function r(){a=0,e.length=0,t.length=0,i.length=0}function s(l,d,u,m,I,M){let p=n[a];return p===void 0?(p={id:l.id,object:l,geometry:d,material:u,groupOrder:m,renderOrder:l.renderOrder,z:I,group:M},n[a]=p):(p.id=l.id,p.object=l,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=l.renderOrder,p.z=I,p.group=M),a++,p}function o(l,d,u,m,I,M){let p=s(l,d,u,m,I,M);u.transmission>0?t.push(p):u.transparent===!0?i.push(p):e.push(p)}function f(l,d,u,m,I,M){let p=s(l,d,u,m,I,M);u.transmission>0?t.unshift(p):u.transparent===!0?i.unshift(p):e.unshift(p)}function h(l,d){e.length>1&&e.sort(l||uI),t.length>1&&t.sort(d||a3),i.length>1&&i.sort(d||a3)}function c(){for(let l=a,d=n.length;l<d;l++){let u=n[l];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:t,transparent:i,init:r,push:o,unshift:f,finish:c,sort:h}}function mI(){let n=new WeakMap;function a(t,i){let r=n.get(t),s;return r===void 0?(s=new e3,n.set(t,[s])):i>=r.length?(s=new e3,r.push(s)):s=r[i],s}function e(){n=new WeakMap}return{get:a,dispose:e}}function pI(){let n={};return{get:function(a){if(n[a.id]!==void 0)return n[a.id];let e;switch(a.type){case"DirectionalLight":e={direction:new F,color:new ca};break;case"SpotLight":e={position:new F,direction:new F,color:new ca,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ca,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ca,groundColor:new ca};break;case"RectAreaLight":e={color:new ca,position:new F,halfWidth:new F,halfHeight:new F};break}return n[a.id]=e,e}}}function MI(){let n={};return{get:function(a){if(n[a.id]!==void 0)return n[a.id];let e;switch(a.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Da};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Da};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Da,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[a.id]=e,e}}}var II=0;function yI(n,a){return(a.castShadow?2:0)-(n.castShadow?2:0)+(a.map?1:0)-(n.map?1:0)}function $I(n){let a=new pI,e=MI(),t={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)t.probe.push(new F);let i=new F,r=new Ia,s=new Ia;function o(h){let c=0,l=0,d=0;for(let b=0;b<9;b++)t.probe[b].set(0,0,0);let u=0,m=0,I=0,M=0,p=0,R=0,y=0,$=0,U=0,N=0,V=0;h.sort(yI);for(let b=0,J=h.length;b<J;b++){let T=h[b],w=T.color,C=T.intensity,L=T.distance,A=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)c+=w.r*C,l+=w.g*C,d+=w.b*C;else if(T.isLightProbe){for(let q=0;q<9;q++)t.probe[q].addScaledVector(T.sh.coefficients[q],C);V++}else if(T.isDirectionalLight){let q=a.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let j=T.shadow,v=e.get(T);v.shadowIntensity=j.intensity,v.shadowBias=j.bias,v.shadowNormalBias=j.normalBias,v.shadowRadius=j.radius,v.shadowMapSize=j.mapSize,t.directionalShadow[u]=v,t.directionalShadowMap[u]=A,t.directionalShadowMatrix[u]=T.shadow.matrix,R++}t.directional[u]=q,u++}else if(T.isSpotLight){let q=a.get(T);q.position.setFromMatrixPosition(T.matrixWorld),q.color.copy(w).multiplyScalar(C),q.distance=L,q.coneCos=Math.cos(T.angle),q.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),q.decay=T.decay,t.spot[I]=q;let j=T.shadow;if(T.map&&(t.spotLightMap[U]=T.map,U++,j.updateMatrices(T),T.castShadow&&N++),t.spotLightMatrix[I]=j.matrix,T.castShadow){let v=e.get(T);v.shadowIntensity=j.intensity,v.shadowBias=j.bias,v.shadowNormalBias=j.normalBias,v.shadowRadius=j.radius,v.shadowMapSize=j.mapSize,t.spotShadow[I]=v,t.spotShadowMap[I]=A,$++}I++}else if(T.isRectAreaLight){let q=a.get(T);q.color.copy(w).multiplyScalar(C),q.halfWidth.set(T.width*.5,0,0),q.halfHeight.set(0,T.height*.5,0),t.rectArea[M]=q,M++}else if(T.isPointLight){let q=a.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),q.distance=T.distance,q.decay=T.decay,T.castShadow){let j=T.shadow,v=e.get(T);v.shadowIntensity=j.intensity,v.shadowBias=j.bias,v.shadowNormalBias=j.normalBias,v.shadowRadius=j.radius,v.shadowMapSize=j.mapSize,v.shadowCameraNear=j.camera.near,v.shadowCameraFar=j.camera.far,t.pointShadow[m]=v,t.pointShadowMap[m]=A,t.pointShadowMatrix[m]=T.shadow.matrix,y++}t.point[m]=q,m++}else if(T.isHemisphereLight){let q=a.get(T);q.skyColor.copy(T.color).multiplyScalar(C),q.groundColor.copy(T.groundColor).multiplyScalar(C),t.hemi[p]=q,p++}}M>0&&(n.has("OES_texture_float_linear")===!0?(t.rectAreaLTC1=da.LTC_FLOAT_1,t.rectAreaLTC2=da.LTC_FLOAT_2):(t.rectAreaLTC1=da.LTC_HALF_1,t.rectAreaLTC2=da.LTC_HALF_2)),t.ambient[0]=c,t.ambient[1]=l,t.ambient[2]=d;let K=t.hash;(K.directionalLength!==u||K.pointLength!==m||K.spotLength!==I||K.rectAreaLength!==M||K.hemiLength!==p||K.numDirectionalShadows!==R||K.numPointShadows!==y||K.numSpotShadows!==$||K.numSpotMaps!==U||K.numLightProbes!==V)&&(t.directional.length=u,t.spot.length=I,t.rectArea.length=M,t.point.length=m,t.hemi.length=p,t.directionalShadow.length=R,t.directionalShadowMap.length=R,t.pointShadow.length=y,t.pointShadowMap.length=y,t.spotShadow.length=$,t.spotShadowMap.length=$,t.directionalShadowMatrix.length=R,t.pointShadowMatrix.length=y,t.spotLightMatrix.length=$+U-N,t.spotLightMap.length=U,t.numSpotLightShadowsWithMaps=N,t.numLightProbes=V,K.directionalLength=u,K.pointLength=m,K.spotLength=I,K.rectAreaLength=M,K.hemiLength=p,K.numDirectionalShadows=R,K.numPointShadows=y,K.numSpotShadows=$,K.numSpotMaps=U,K.numLightProbes=V,t.version=II++)}function f(h,c){let l=0,d=0,u=0,m=0,I=0,M=c.matrixWorldInverse;for(let p=0,R=h.length;p<R;p++){let y=h[p];if(y.isDirectionalLight){let $=t.directional[l];$.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),$.direction.sub(i),$.direction.transformDirection(M),l++}else if(y.isSpotLight){let $=t.spot[u];$.position.setFromMatrixPosition(y.matrixWorld),$.position.applyMatrix4(M),$.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),$.direction.sub(i),$.direction.transformDirection(M),u++}else if(y.isRectAreaLight){let $=t.rectArea[m];$.position.setFromMatrixPosition(y.matrixWorld),$.position.applyMatrix4(M),s.identity(),r.copy(y.matrixWorld),r.premultiply(M),s.extractRotation(r),$.halfWidth.set(y.width*.5,0,0),$.halfHeight.set(0,y.height*.5,0),$.halfWidth.applyMatrix4(s),$.halfHeight.applyMatrix4(s),m++}else if(y.isPointLight){let $=t.point[d];$.position.setFromMatrixPosition(y.matrixWorld),$.position.applyMatrix4(M),d++}else if(y.isHemisphereLight){let $=t.hemi[I];$.direction.setFromMatrixPosition(y.matrixWorld),$.direction.transformDirection(M),I++}}}return{setup:o,setupView:f,state:t}}function t3(n){let a=new $I(n),e=[],t=[];function i(c){h.camera=c,e.length=0,t.length=0}function r(c){e.push(c)}function s(c){t.push(c)}function o(){a.setup(e)}function f(c){a.setupView(e,c)}let h={lightsArray:e,shadowsArray:t,camera:null,lights:a,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:f,pushLight:r,pushShadow:s}}function RI(n){let a=new WeakMap;function e(i,r=0){let s=a.get(i),o;return s===void 0?(o=new t3(n),a.set(i,[o])):r>=s.length?(o=new t3(n),s.push(o)):o=s[r],o}function t(){a=new WeakMap}return{get:e,dispose:t}}var UI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bI=`uniform sampler2D shadow_pass;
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
}`;function NI(n,a,e){let t=new ls,i=new Da,r=new Da,s=new Pa,o=new Ff({depthPacking:$u}),f=new Sf,h={},c=e.maxTextureSize,l={[ut]:yt,[yt]:ut,[_a]:_a},d=new Ba({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Da},radius:{value:4}},vertexShader:UI,fragmentShader:bI}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new ee;m.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new Ua(m,d),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gl;let p=this.type;this.render=function(N,V,K){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||N.length===0)return;let b=n.getRenderTarget(),J=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),w=n.state;w.setBlending(Ct),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let C=p!==wi&&this.type===wi,L=p===wi&&this.type!==wi;for(let A=0,q=N.length;A<q;A++){let j=N[A],v=j.shadow;if(v===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(v.autoUpdate===!1&&v.needsUpdate===!1)continue;i.copy(v.mapSize);let X=v.getFrameExtents();if(i.multiply(X),r.copy(v.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/X.x),i.x=r.x*X.x,v.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/X.y),i.y=r.y*X.y,v.mapSize.y=r.y)),v.map===null||C===!0||L===!0){let la=this.type!==wi?{minFilter:mt,magFilter:mt}:{};v.map!==null&&v.map.dispose(),v.map=new Be(i.x,i.y,la),v.map.texture.name=j.name+".shadowMap",v.camera.updateProjectionMatrix()}n.setRenderTarget(v.map),n.clear();let ia=v.getViewportCount();for(let la=0;la<ia;la++){let Va=v.getViewport(la);s.set(r.x*Va.x,r.y*Va.y,r.x*Va.z,r.y*Va.w),w.viewport(s),v.updateMatrices(j,la),t=v.getFrustum(),$(V,K,v.camera,j,this.type)}v.isPointLightShadow!==!0&&this.type===wi&&R(v,K),v.needsUpdate=!1}p=this.type,M.needsUpdate=!1,n.setRenderTarget(b,J,T)};function R(N,V){let K=a.update(I);d.defines.VSM_SAMPLES!==N.blurSamples&&(d.defines.VSM_SAMPLES=N.blurSamples,u.defines.VSM_SAMPLES=N.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Be(i.x,i.y)),d.uniforms.shadow_pass.value=N.map.texture,d.uniforms.resolution.value=N.mapSize,d.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(V,null,K,d,I,null),u.uniforms.shadow_pass.value=N.mapPass.texture,u.uniforms.resolution.value=N.mapSize,u.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(V,null,K,u,I,null)}function y(N,V,K,b){let J=null,T=K.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(T!==void 0)J=T;else if(J=K.isPointLight===!0?f:o,n.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){let w=J.uuid,C=V.uuid,L=h[w];L===void 0&&(L={},h[w]=L);let A=L[C];A===void 0&&(A=J.clone(),L[C]=A,V.addEventListener("dispose",U)),J=A}if(J.visible=V.visible,J.wireframe=V.wireframe,b===wi?J.side=V.shadowSide!==null?V.shadowSide:V.side:J.side=V.shadowSide!==null?V.shadowSide:l[V.side],J.alphaMap=V.alphaMap,J.alphaTest=V.alphaToCoverage===!0?.5:V.alphaTest,J.map=V.map,J.clipShadows=V.clipShadows,J.clippingPlanes=V.clippingPlanes,J.clipIntersection=V.clipIntersection,J.displacementMap=V.displacementMap,J.displacementScale=V.displacementScale,J.displacementBias=V.displacementBias,J.wireframeLinewidth=V.wireframeLinewidth,J.linewidth=V.linewidth,K.isPointLight===!0&&J.isMeshDistanceMaterial===!0){let w=n.properties.get(J);w.light=K}return J}function $(N,V,K,b,J){if(N.visible===!1)return;if(N.layers.test(V.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&J===wi)&&(!N.frustumCulled||t.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,N.matrixWorld);let C=a.update(N),L=N.material;if(Array.isArray(L)){let A=C.groups;for(let q=0,j=A.length;q<j;q++){let v=A[q],X=L[v.materialIndex];if(X&&X.visible){let ia=y(N,X,b,J);N.onBeforeShadow(n,N,V,K,C,ia,v),n.renderBufferDirect(K,null,C,ia,N,v),N.onAfterShadow(n,N,V,K,C,ia,v)}}}else if(L.visible){let A=y(N,L,b,J);N.onBeforeShadow(n,N,V,K,C,A,null),n.renderBufferDirect(K,null,C,A,N,null),N.onAfterShadow(n,N,V,K,C,A,null)}}let w=N.children;for(let C=0,L=w.length;C<L;C++)$(w[C],V,K,b,J)}function U(N){N.target.removeEventListener("dispose",U);for(let K in h){let b=h[K],J=N.target.uuid;J in b&&(b[J].dispose(),delete b[J])}}}var EI={[Gf]:xf,[jf]:Of,[kf]:Yf,[ar]:_f,[xf]:Gf,[Of]:jf,[Yf]:kf,[_f]:ar};function JI(n,a){function e(){let g=!1,na=new Pa,ha=null,$a=new Pa(0,0,0,0);return{setMask:function(ta){ha!==ta&&!g&&(n.colorMask(ta,ta,ta,ta),ha=ta)},setLocked:function(ta){g=ta},setClear:function(ta,Z,Ea,ka,Ne){Ne===!0&&(ta*=ka,Z*=ka,Ea*=ka),na.set(ta,Z,Ea,ka),$a.equals(na)===!1&&(n.clearColor(ta,Z,Ea,ka),$a.copy(na))},reset:function(){g=!1,ha=null,$a.set(-1,0,0,0)}}}function t(){let g=!1,na=!1,ha=null,$a=null,ta=null;return{setReversed:function(Z){if(na!==Z){let Ea=a.get("EXT_clip_control");Z?Ea.clipControlEXT(Ea.LOWER_LEFT_EXT,Ea.ZERO_TO_ONE_EXT):Ea.clipControlEXT(Ea.LOWER_LEFT_EXT,Ea.NEGATIVE_ONE_TO_ONE_EXT),na=Z;let ka=ta;ta=null,this.setClear(ka)}},getReversed:function(){return na},setTest:function(Z){Z?W(n.DEPTH_TEST):pa(n.DEPTH_TEST)},setMask:function(Z){ha!==Z&&!g&&(n.depthMask(Z),ha=Z)},setFunc:function(Z){if(na&&(Z=EI[Z]),$a!==Z){switch(Z){case Gf:n.depthFunc(n.NEVER);break;case xf:n.depthFunc(n.ALWAYS);break;case jf:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case kf:n.depthFunc(n.EQUAL);break;case _f:n.depthFunc(n.GEQUAL);break;case Of:n.depthFunc(n.GREATER);break;case Yf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$a=Z}},setLocked:function(Z){g=Z},setClear:function(Z){ta!==Z&&(na&&(Z=1-Z),n.clearDepth(Z),ta=Z)},reset:function(){g=!1,ha=null,$a=null,ta=null,na=!1}}}function i(){let g=!1,na=null,ha=null,$a=null,ta=null,Z=null,Ea=null,ka=null,Ne=null;return{setTest:function(pe){g||(pe?W(n.STENCIL_TEST):pa(n.STENCIL_TEST))},setMask:function(pe){na!==pe&&!g&&(n.stencilMask(pe),na=pe)},setFunc:function(pe,di,xt){(ha!==pe||$a!==di||ta!==xt)&&(n.stencilFunc(pe,di,xt),ha=pe,$a=di,ta=xt)},setOp:function(pe,di,xt){(Z!==pe||Ea!==di||ka!==xt)&&(n.stencilOp(pe,di,xt),Z=pe,Ea=di,ka=xt)},setLocked:function(pe){g=pe},setClear:function(pe){Ne!==pe&&(n.clearStencil(pe),Ne=pe)},reset:function(){g=!1,na=null,ha=null,$a=null,ta=null,Z=null,Ea=null,ka=null,Ne=null}}}let r=new e,s=new t,o=new i,f=new WeakMap,h=new WeakMap,c={},l={},d=new WeakMap,u=[],m=null,I=!1,M=null,p=null,R=null,y=null,$=null,U=null,N=null,V=new ca(0,0,0),K=0,b=!1,J=null,T=null,w=null,C=null,L=null,A=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,v=n.getParameter(n.VERSION);v.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(v)[1]),q=j>=1):v.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(v)[1]),q=j>=2);let X=null,ia={},la=n.getParameter(n.SCISSOR_BOX),Va=n.getParameter(n.VIEWPORT),Ya=new Pa().fromArray(la),ie=new Pa().fromArray(Va);function za(g,na,ha,$a){let ta=new Uint8Array(4),Z=n.createTexture();n.bindTexture(g,Z),n.texParameteri(g,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(g,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ea=0;Ea<ha;Ea++)g===n.TEXTURE_3D||g===n.TEXTURE_2D_ARRAY?n.texImage3D(na,0,n.RGBA,1,1,$a,0,n.RGBA,n.UNSIGNED_BYTE,ta):n.texImage2D(na+Ea,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ta);return Z}let O={};O[n.TEXTURE_2D]=za(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=za(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=za(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=za(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),W(n.DEPTH_TEST),s.setFunc(ar),Ha(!1),ya(Al),W(n.CULL_FACE),Re(Ct);function W(g){c[g]!==!0&&(n.enable(g),c[g]=!0)}function pa(g){c[g]!==!1&&(n.disable(g),c[g]=!1)}function Ja(g,na){return l[g]!==na?(n.bindFramebuffer(g,na),l[g]=na,g===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=na),g===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=na),!0):!1}function ba(g,na){let ha=u,$a=!1;if(g){ha=d.get(na),ha===void 0&&(ha=[],d.set(na,ha));let ta=g.textures;if(ha.length!==ta.length||ha[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,Ea=ta.length;Z<Ea;Z++)ha[Z]=n.COLOR_ATTACHMENT0+Z;ha.length=ta.length,$a=!0}}else ha[0]!==n.BACK&&(ha[0]=n.BACK,$a=!0);$a&&n.drawBuffers(ha)}function ae(g){return m!==g?(n.useProgram(g),m=g,!0):!1}let qe={[Qi]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[_d]:n.FUNC_REVERSE_SUBTRACT};qe[Od]=n.MIN,qe[Yd]=n.MAX;let S={[Zd]:n.ZERO,[Af]:n.ONE,[Xd]:n.SRC_COLOR,[Ef]:n.SRC_ALPHA,[iu]:n.SRC_ALPHA_SATURATE,[eu]:n.DST_COLOR,[zd]:n.DST_ALPHA,[Wd]:n.ONE_MINUS_SRC_COLOR,[ts]:n.ONE_MINUS_SRC_ALPHA,[tu]:n.ONE_MINUS_DST_COLOR,[au]:n.ONE_MINUS_DST_ALPHA,[nu]:n.CONSTANT_COLOR,[ru]:n.ONE_MINUS_CONSTANT_COLOR,[su]:n.CONSTANT_ALPHA,[ou]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(g,na,ha,$a,ta,Z,Ea,ka,Ne,pe){if(g===Ct){I===!0&&(pa(n.BLEND),I=!1);return}if(I===!1&&(W(n.BLEND),I=!0),g!==qf){if(g!==M||pe!==b){if((p!==Qi||$!==Qi)&&(n.blendEquation(n.FUNC_ADD),p=Qi,$=Qi),pe)switch(g){case an:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Et:n.blendFunc(n.ONE,n.ONE);break;case xl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}else switch(g){case an:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Et:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}R=null,y=null,U=null,N=null,V.set(0,0,0),K=0,M=g,b=pe}return}ta=ta||na,Z=Z||ha,Ea=Ea||$a,(na!==p||ta!==$)&&(n.blendEquationSeparate(qe[na],qe[ta]),p=na,$=ta),(ha!==R||$a!==y||Z!==U||Ea!==N)&&(n.blendFuncSeparate(S[ha],S[$a],S[Z],S[Ea]),R=ha,y=$a,U=Z,N=Ea),(ka.equals(V)===!1||Ne!==K)&&(n.blendColor(ka.r,ka.g,ka.b,Ne),V.copy(ka),K=Ne),M=g,b=!1}function ja(g,na){g.side===_a?pa(n.CULL_FACE):W(n.CULL_FACE);let ha=g.side===yt;na&&(ha=!ha),Ha(ha),g.blending===an&&g.transparent===!1?Re(Ct):Re(g.blending,g.blendEquation,g.blendSrc,g.blendDst,g.blendEquationAlpha,g.blendSrcAlpha,g.blendDstAlpha,g.blendColor,g.blendAlpha,g.premultipliedAlpha),s.setFunc(g.depthFunc),s.setTest(g.depthTest),s.setMask(g.depthWrite),r.setMask(g.colorWrite);let $a=g.stencilWrite;o.setTest($a),$a&&(o.setMask(g.stencilWriteMask),o.setFunc(g.stencilFunc,g.stencilRef,g.stencilFuncMask),o.setOp(g.stencilFail,g.stencilZFail,g.stencilZPass)),Ma(g.polygonOffset,g.polygonOffsetFactor,g.polygonOffsetUnits),g.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):pa(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ha(g){J!==g&&(g?n.frontFace(n.CW):n.frontFace(n.CCW),J=g)}function ya(g){g!==xd?(W(n.CULL_FACE),g!==T&&(g===Al?n.cullFace(n.BACK):g===jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pa(n.CULL_FACE),T=g}function Ue(g){g!==w&&(q&&n.lineWidth(g),w=g)}function Ma(g,na,ha){g?(W(n.POLYGON_OFFSET_FILL),(C!==na||L!==ha)&&(n.polygonOffset(na,ha),C=na,L=ha)):pa(n.POLYGON_OFFSET_FILL)}function wa(g){g?W(n.SCISSOR_TEST):pa(n.SCISSOR_TEST)}function be(g){g===void 0&&(g=n.TEXTURE0+A-1),X!==g&&(n.activeTexture(g),X=g)}function Ke(g,na,ha){ha===void 0&&(X===null?ha=n.TEXTURE0+A-1:ha=X);let $a=ia[ha];$a===void 0&&($a={type:void 0,texture:void 0},ia[ha]=$a),($a.type!==g||$a.texture!==na)&&(X!==ha&&(n.activeTexture(ha),X=ha),n.bindTexture(g,na||O[g]),$a.type=g,$a.texture=na)}function Q(){let g=ia[X];g!==void 0&&g.type!==void 0&&(n.bindTexture(g.type,null),g.type=void 0,g.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Y(){try{n.texSubImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function ea(){try{n.texSubImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function _(){try{n.compressedTexSubImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Ka(){try{n.compressedTexSubImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function oa(){try{n.texStorage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Ta(){try{n.texStorage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Fa(){try{n.texImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function ra(){try{n.texImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function ua(g){Ya.equals(g)===!1&&(n.scissor(g.x,g.y,g.z,g.w),Ya.copy(g))}function La(g){ie.equals(g)===!1&&(n.viewport(g.x,g.y,g.z,g.w),ie.copy(g))}function Na(g,na){let ha=h.get(na);ha===void 0&&(ha=new WeakMap,h.set(na,ha));let $a=ha.get(g);$a===void 0&&($a=n.getUniformBlockIndex(na,g.name),ha.set(g,$a))}function fa(g,na){let $a=h.get(na).get(g);f.get(na)!==$a&&(n.uniformBlockBinding(na,$a,g.__bindingPointIndex),f.set(na,$a))}function Ga(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},X=null,ia={},l={},d=new WeakMap,u=[],m=null,I=!1,M=null,p=null,R=null,y=null,$=null,U=null,N=null,V=new ca(0,0,0),K=0,b=!1,J=null,T=null,w=null,C=null,L=null,Ya.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:W,disable:pa,bindFramebuffer:Ja,drawBuffers:ba,useProgram:ae,setBlending:Re,setMaterial:ja,setFlipSided:Ha,setCullFace:ya,setLineWidth:Ue,setPolygonOffset:Ma,setScissorTest:wa,activeTexture:be,bindTexture:Ke,unbindTexture:Q,compressedTexImage2D:E,compressedTexImage3D:B,texImage2D:Fa,texImage3D:ra,updateUBOMapping:Na,uniformBlockBinding:fa,texStorage2D:oa,texStorage3D:Ta,texSubImage2D:Y,texSubImage3D:ea,compressedTexSubImage2D:_,compressedTexSubImage3D:Ka,scissor:ua,viewport:La,reset:Ga}}function PI(n,a,e,t,i,r,s){let o=a.has("WEBGL_multisampled_render_to_texture")?a.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Da,c=new WeakMap,l,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(Q,E){return u?new OffscreenCanvas(Q,E):rs("canvas")}function I(Q,E,B){let Y=1,ea=Ke(Q);if((ea.width>B||ea.height>B)&&(Y=B/Math.max(ea.width,ea.height)),Y<1)if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap||typeof VideoFrame<"u"&&Q instanceof VideoFrame){let _=Math.floor(Y*ea.width),Ka=Math.floor(Y*ea.height);l===void 0&&(l=m(_,Ka));let oa=E?m(_,Ka):l;return oa.width=_,oa.height=Ka,oa.getContext("2d").drawImage(Q,0,0,_,Ka),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ea.width+"x"+ea.height+") to ("+_+"x"+Ka+")."),oa}else return"data"in Q&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ea.width+"x"+ea.height+")."),Q;return Q}function M(Q){return Q.generateMipmaps}function p(Q){n.generateMipmap(Q)}function R(Q){return Q.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:Q.isWebGL3DRenderTarget?n.TEXTURE_3D:Q.isWebGLArrayRenderTarget||Q.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(Q,E,B,Y,ea=!1){if(Q!==null){if(n[Q]!==void 0)return n[Q];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Q+"'")}let _=E;if(E===n.RED&&(B===n.FLOAT&&(_=n.R32F),B===n.HALF_FLOAT&&(_=n.R16F),B===n.UNSIGNED_BYTE&&(_=n.R8)),E===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(_=n.R8UI),B===n.UNSIGNED_SHORT&&(_=n.R16UI),B===n.UNSIGNED_INT&&(_=n.R32UI),B===n.BYTE&&(_=n.R8I),B===n.SHORT&&(_=n.R16I),B===n.INT&&(_=n.R32I)),E===n.RG&&(B===n.FLOAT&&(_=n.RG32F),B===n.HALF_FLOAT&&(_=n.RG16F),B===n.UNSIGNED_BYTE&&(_=n.RG8)),E===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(_=n.RG8UI),B===n.UNSIGNED_SHORT&&(_=n.RG16UI),B===n.UNSIGNED_INT&&(_=n.RG32UI),B===n.BYTE&&(_=n.RG8I),B===n.SHORT&&(_=n.RG16I),B===n.INT&&(_=n.RG32I)),E===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(_=n.RGB8UI),B===n.UNSIGNED_SHORT&&(_=n.RGB16UI),B===n.UNSIGNED_INT&&(_=n.RGB32UI),B===n.BYTE&&(_=n.RGB8I),B===n.SHORT&&(_=n.RGB16I),B===n.INT&&(_=n.RGB32I)),E===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(_=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(_=n.RGBA16UI),B===n.UNSIGNED_INT&&(_=n.RGBA32UI),B===n.BYTE&&(_=n.RGBA8I),B===n.SHORT&&(_=n.RGBA16I),B===n.INT&&(_=n.RGBA32I)),E===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(_=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(_=n.R11F_G11F_B10F)),E===n.RGBA){let Ka=ea?eo:ce.getTransfer(Y);B===n.FLOAT&&(_=n.RGBA32F),B===n.HALF_FLOAT&&(_=n.RGBA16F),B===n.UNSIGNED_BYTE&&(_=Ka===Je?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(_=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(_=n.RGB5_A1)}return(_===n.R16F||_===n.R32F||_===n.RG16F||_===n.RG32F||_===n.RGBA16F||_===n.RGBA32F)&&a.get("EXT_color_buffer_float"),_}function $(Q,E){let B;return Q?E===null||E===Ci||E===Is?B=n.DEPTH24_STENCIL8:E===si?B=n.DEPTH32F_STENCIL8:E===Ms&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ci||E===Is?B=n.DEPTH_COMPONENT24:E===si?B=n.DEPTH_COMPONENT32F:E===Ms&&(B=n.DEPTH_COMPONENT16),B}function U(Q,E){return M(Q)===!0||Q.isFramebufferTexture&&Q.minFilter!==mt&&Q.minFilter!==Xa?Math.log2(Math.max(E.width,E.height))+1:Q.mipmaps!==void 0&&Q.mipmaps.length>0?Q.mipmaps.length:Q.isCompressedTexture&&Array.isArray(Q.image)?E.mipmaps.length:1}function N(Q){let E=Q.target;E.removeEventListener("dispose",N),K(E),E.isVideoTexture&&c.delete(E)}function V(Q){let E=Q.target;E.removeEventListener("dispose",V),J(E)}function K(Q){let E=t.get(Q);if(E.__webglInit===void 0)return;let B=Q.source,Y=d.get(B);if(Y){let ea=Y[E.__cacheKey];ea.usedTimes--,ea.usedTimes===0&&b(Q),Object.keys(Y).length===0&&d.delete(B)}t.remove(Q)}function b(Q){let E=t.get(Q);n.deleteTexture(E.__webglTexture);let B=Q.source,Y=d.get(B);delete Y[E.__cacheKey],s.memory.textures--}function J(Q){let E=t.get(Q);if(Q.depthTexture&&(Q.depthTexture.dispose(),t.remove(Q.depthTexture)),Q.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(E.__webglFramebuffer[Y]))for(let ea=0;ea<E.__webglFramebuffer[Y].length;ea++)n.deleteFramebuffer(E.__webglFramebuffer[Y][ea]);else n.deleteFramebuffer(E.__webglFramebuffer[Y]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Y])}else{if(Array.isArray(E.__webglFramebuffer))for(let Y=0;Y<E.__webglFramebuffer.length;Y++)n.deleteFramebuffer(E.__webglFramebuffer[Y]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Y=0;Y<E.__webglColorRenderbuffer.length;Y++)E.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Y]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let B=Q.textures;for(let Y=0,ea=B.length;Y<ea;Y++){let _=t.get(B[Y]);_.__webglTexture&&(n.deleteTexture(_.__webglTexture),s.memory.textures--),t.remove(B[Y])}t.remove(Q)}let T=0;function w(){T=0}function C(){let Q=T;return Q>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Q+" texture units while this GPU supports only "+i.maxTextures),T+=1,Q}function L(Q){let E=[];return E.push(Q.wrapS),E.push(Q.wrapT),E.push(Q.wrapR||0),E.push(Q.magFilter),E.push(Q.minFilter),E.push(Q.anisotropy),E.push(Q.internalFormat),E.push(Q.format),E.push(Q.type),E.push(Q.generateMipmaps),E.push(Q.premultiplyAlpha),E.push(Q.flipY),E.push(Q.unpackAlignment),E.push(Q.colorSpace),E.join()}function A(Q,E){let B=t.get(Q);if(Q.isVideoTexture&&wa(Q),Q.isRenderTargetTexture===!1&&Q.isExternalTexture!==!0&&Q.version>0&&B.__version!==Q.version){let Y=Q.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(B,Q,E);return}}else Q.isExternalTexture&&(B.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+E)}function q(Q,E){let B=t.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&B.__version!==Q.version){O(B,Q,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+E)}function j(Q,E){let B=t.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&B.__version!==Q.version){O(B,Q,E);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+E)}function v(Q,E){let B=t.get(Q);if(Q.version>0&&B.__version!==Q.version){W(B,Q,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+E)}let X={[ge]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[is]:n.MIRRORED_REPEAT},ia={[mt]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[pr]:n.NEAREST_MIPMAP_LINEAR,[Xa]:n.LINEAR,[ps]:n.LINEAR_MIPMAP_NEAREST,[Ie]:n.LINEAR_MIPMAP_LINEAR},la={[Uu]:n.NEVER,[Vu]:n.ALWAYS,[bu]:n.LESS,[t2]:n.LEQUAL,[Nu]:n.EQUAL,[Pu]:n.GEQUAL,[Eu]:n.GREATER,[Ju]:n.NOTEQUAL};function Va(Q,E){if(E.type===si&&a.has("OES_texture_float_linear")===!1&&(E.magFilter===Xa||E.magFilter===ps||E.magFilter===pr||E.magFilter===Ie||E.minFilter===Xa||E.minFilter===ps||E.minFilter===pr||E.minFilter===Ie)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(Q,n.TEXTURE_WRAP_S,X[E.wrapS]),n.texParameteri(Q,n.TEXTURE_WRAP_T,X[E.wrapT]),(Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY)&&n.texParameteri(Q,n.TEXTURE_WRAP_R,X[E.wrapR]),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,ia[E.magFilter]),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,ia[E.minFilter]),E.compareFunction&&(n.texParameteri(Q,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(Q,n.TEXTURE_COMPARE_FUNC,la[E.compareFunction])),a.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===mt||E.minFilter!==pr&&E.minFilter!==Ie||E.type===si&&a.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||t.get(E).__currentAnisotropy){let B=a.get("EXT_texture_filter_anisotropic");n.texParameterf(Q,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),t.get(E).__currentAnisotropy=E.anisotropy}}}function Ya(Q,E){let B=!1;Q.__webglInit===void 0&&(Q.__webglInit=!0,E.addEventListener("dispose",N));let Y=E.source,ea=d.get(Y);ea===void 0&&(ea={},d.set(Y,ea));let _=L(E);if(_!==Q.__cacheKey){ea[_]===void 0&&(ea[_]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,B=!0),ea[_].usedTimes++;let Ka=ea[Q.__cacheKey];Ka!==void 0&&(ea[Q.__cacheKey].usedTimes--,Ka.usedTimes===0&&b(E)),Q.__cacheKey=_,Q.__webglTexture=ea[_].texture}return B}function ie(Q,E,B){return Math.floor(Math.floor(Q/B)/E)}function za(Q,E,B,Y){let _=Q.updateRanges;if(_.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,B,Y,E.data);else{_.sort((ra,ua)=>ra.start-ua.start);let Ka=0;for(let ra=1;ra<_.length;ra++){let ua=_[Ka],La=_[ra],Na=ua.start+ua.count,fa=ie(La.start,E.width,4),Ga=ie(ua.start,E.width,4);La.start<=Na+1&&fa===Ga&&ie(La.start+La.count-1,E.width,4)===fa?ua.count=Math.max(ua.count,La.start+La.count-ua.start):(++Ka,_[Ka]=La)}_.length=Ka+1;let oa=n.getParameter(n.UNPACK_ROW_LENGTH),Ta=n.getParameter(n.UNPACK_SKIP_PIXELS),Fa=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ra=0,ua=_.length;ra<ua;ra++){let La=_[ra],Na=Math.floor(La.start/4),fa=Math.ceil(La.count/4),Ga=Na%E.width,g=Math.floor(Na/E.width),na=fa,ha=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ga),n.pixelStorei(n.UNPACK_SKIP_ROWS,g),e.texSubImage2D(n.TEXTURE_2D,0,Ga,g,na,ha,B,Y,E.data)}Q.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oa),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ta),n.pixelStorei(n.UNPACK_SKIP_ROWS,Fa)}}function O(Q,E,B){let Y=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Y=n.TEXTURE_3D);let ea=Ya(Q,E),_=E.source;e.bindTexture(Y,Q.__webglTexture,n.TEXTURE0+B);let Ka=t.get(_);if(_.version!==Ka.__version||ea===!0){e.activeTexture(n.TEXTURE0+B);let oa=ce.getPrimaries(ce.workingColorSpace),Ta=E.colorSpace===Ui?null:ce.getPrimaries(E.colorSpace),Fa=E.colorSpace===Ui||oa===Ta?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fa);let ra=I(E.image,!1,i.maxTextureSize);ra=be(E,ra);let ua=r.convert(E.format,E.colorSpace),La=r.convert(E.type),Na=y(E.internalFormat,ua,La,E.colorSpace,E.isVideoTexture);Va(Y,E);let fa,Ga=E.mipmaps,g=E.isVideoTexture!==!0,na=Ka.__version===void 0||ea===!0,ha=_.dataReady,$a=U(E,ra);if(E.isDepthTexture)Na=$(E.format===ys,E.type),na&&(g?e.texStorage2D(n.TEXTURE_2D,1,Na,ra.width,ra.height):e.texImage2D(n.TEXTURE_2D,0,Na,ra.width,ra.height,0,ua,La,null));else if(E.isDataTexture)if(Ga.length>0){g&&na&&e.texStorage2D(n.TEXTURE_2D,$a,Na,Ga[0].width,Ga[0].height);for(let ta=0,Z=Ga.length;ta<Z;ta++)fa=Ga[ta],g?ha&&e.texSubImage2D(n.TEXTURE_2D,ta,0,0,fa.width,fa.height,ua,La,fa.data):e.texImage2D(n.TEXTURE_2D,ta,Na,fa.width,fa.height,0,ua,La,fa.data);E.generateMipmaps=!1}else g?(na&&e.texStorage2D(n.TEXTURE_2D,$a,Na,ra.width,ra.height),ha&&za(E,ra,ua,La)):e.texImage2D(n.TEXTURE_2D,0,Na,ra.width,ra.height,0,ua,La,ra.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){g&&na&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$a,Na,Ga[0].width,Ga[0].height,ra.depth);for(let ta=0,Z=Ga.length;ta<Z;ta++)if(fa=Ga[ta],E.format!==Fe)if(ua!==null)if(g){if(ha)if(E.layerUpdates.size>0){let Ea=c2(fa.width,fa.height,E.format,E.type);for(let ka of E.layerUpdates){let Ne=fa.data.subarray(ka*Ea/fa.data.BYTES_PER_ELEMENT,(ka+1)*Ea/fa.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ta,0,0,ka,fa.width,fa.height,1,ua,Ne)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ta,0,0,0,fa.width,fa.height,ra.depth,ua,fa.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ta,Na,fa.width,fa.height,ra.depth,0,fa.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else g?ha&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ta,0,0,0,fa.width,fa.height,ra.depth,ua,La,fa.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ta,Na,fa.width,fa.height,ra.depth,0,ua,La,fa.data)}else{g&&na&&e.texStorage2D(n.TEXTURE_2D,$a,Na,Ga[0].width,Ga[0].height);for(let ta=0,Z=Ga.length;ta<Z;ta++)fa=Ga[ta],E.format!==Fe?ua!==null?g?ha&&e.compressedTexSubImage2D(n.TEXTURE_2D,ta,0,0,fa.width,fa.height,ua,fa.data):e.compressedTexImage2D(n.TEXTURE_2D,ta,Na,fa.width,fa.height,0,fa.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):g?ha&&e.texSubImage2D(n.TEXTURE_2D,ta,0,0,fa.width,fa.height,ua,La,fa.data):e.texImage2D(n.TEXTURE_2D,ta,Na,fa.width,fa.height,0,ua,La,fa.data)}else if(E.isDataArrayTexture)if(g){if(na&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$a,Na,ra.width,ra.height,ra.depth),ha)if(E.layerUpdates.size>0){let ta=c2(ra.width,ra.height,E.format,E.type);for(let Z of E.layerUpdates){let Ea=ra.data.subarray(Z*ta/ra.data.BYTES_PER_ELEMENT,(Z+1)*ta/ra.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,ra.width,ra.height,1,ua,La,Ea)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ra.width,ra.height,ra.depth,ua,La,ra.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Na,ra.width,ra.height,ra.depth,0,ua,La,ra.data);else if(E.isData3DTexture)g?(na&&e.texStorage3D(n.TEXTURE_3D,$a,Na,ra.width,ra.height,ra.depth),ha&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ra.width,ra.height,ra.depth,ua,La,ra.data)):e.texImage3D(n.TEXTURE_3D,0,Na,ra.width,ra.height,ra.depth,0,ua,La,ra.data);else if(E.isFramebufferTexture){if(na)if(g)e.texStorage2D(n.TEXTURE_2D,$a,Na,ra.width,ra.height);else{let ta=ra.width,Z=ra.height;for(let Ea=0;Ea<$a;Ea++)e.texImage2D(n.TEXTURE_2D,Ea,Na,ta,Z,0,ua,La,null),ta>>=1,Z>>=1}}else if(Ga.length>0){if(g&&na){let ta=Ke(Ga[0]);e.texStorage2D(n.TEXTURE_2D,$a,Na,ta.width,ta.height)}for(let ta=0,Z=Ga.length;ta<Z;ta++)fa=Ga[ta],g?ha&&e.texSubImage2D(n.TEXTURE_2D,ta,0,0,ua,La,fa):e.texImage2D(n.TEXTURE_2D,ta,Na,ua,La,fa);E.generateMipmaps=!1}else if(g){if(na){let ta=Ke(ra);e.texStorage2D(n.TEXTURE_2D,$a,Na,ta.width,ta.height)}ha&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ua,La,ra)}else e.texImage2D(n.TEXTURE_2D,0,Na,ua,La,ra);M(E)&&p(Y),Ka.__version=_.version,E.onUpdate&&E.onUpdate(E)}Q.__version=E.version}function W(Q,E,B){if(E.image.length!==6)return;let Y=Ya(Q,E),ea=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+B);let _=t.get(ea);if(ea.version!==_.__version||Y===!0){e.activeTexture(n.TEXTURE0+B);let Ka=ce.getPrimaries(ce.workingColorSpace),oa=E.colorSpace===Ui?null:ce.getPrimaries(E.colorSpace),Ta=E.colorSpace===Ui||Ka===oa?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ta);let Fa=E.isCompressedTexture||E.image[0].isCompressedTexture,ra=E.image[0]&&E.image[0].isDataTexture,ua=[];for(let Z=0;Z<6;Z++)!Fa&&!ra?ua[Z]=I(E.image[Z],!0,i.maxCubemapSize):ua[Z]=ra?E.image[Z].image:E.image[Z],ua[Z]=be(E,ua[Z]);let La=ua[0],Na=r.convert(E.format,E.colorSpace),fa=r.convert(E.type),Ga=y(E.internalFormat,Na,fa,E.colorSpace),g=E.isVideoTexture!==!0,na=_.__version===void 0||Y===!0,ha=ea.dataReady,$a=U(E,La);Va(n.TEXTURE_CUBE_MAP,E);let ta;if(Fa){g&&na&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$a,Ga,La.width,La.height);for(let Z=0;Z<6;Z++){ta=ua[Z].mipmaps;for(let Ea=0;Ea<ta.length;Ea++){let ka=ta[Ea];E.format!==Fe?Na!==null?g?ha&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ea,0,0,ka.width,ka.height,Na,ka.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ea,Ga,ka.width,ka.height,0,ka.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):g?ha&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ea,0,0,ka.width,ka.height,Na,fa,ka.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ea,Ga,ka.width,ka.height,0,Na,fa,ka.data)}}}else{if(ta=E.mipmaps,g&&na){ta.length>0&&$a++;let Z=Ke(ua[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$a,Ga,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ra){g?ha&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ua[Z].width,ua[Z].height,Na,fa,ua[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ga,ua[Z].width,ua[Z].height,0,Na,fa,ua[Z].data);for(let Ea=0;Ea<ta.length;Ea++){let Ne=ta[Ea].image[Z].image;g?ha&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ea+1,0,0,Ne.width,Ne.height,Na,fa,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ea+1,Ga,Ne.width,Ne.height,0,Na,fa,Ne.data)}}else{g?ha&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Na,fa,ua[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ga,Na,fa,ua[Z]);for(let Ea=0;Ea<ta.length;Ea++){let ka=ta[Ea];g?ha&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ea+1,0,0,Na,fa,ka.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ea+1,Ga,Na,fa,ka.image[Z])}}}M(E)&&p(n.TEXTURE_CUBE_MAP),_.__version=ea.version,E.onUpdate&&E.onUpdate(E)}Q.__version=E.version}function pa(Q,E,B,Y,ea,_){let Ka=r.convert(B.format,B.colorSpace),oa=r.convert(B.type),Ta=y(B.internalFormat,Ka,oa,B.colorSpace),Fa=t.get(E),ra=t.get(B);if(ra.__renderTarget=E,!Fa.__hasExternalTextures){let ua=Math.max(1,E.width>>_),La=Math.max(1,E.height>>_);ea===n.TEXTURE_3D||ea===n.TEXTURE_2D_ARRAY?e.texImage3D(ea,_,Ta,ua,La,E.depth,0,Ka,oa,null):e.texImage2D(ea,_,Ta,ua,La,0,Ka,oa,null)}e.bindFramebuffer(n.FRAMEBUFFER,Q),Ma(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ea,ra.__webglTexture,0,Ue(E)):(ea===n.TEXTURE_2D||ea>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ea<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ea,ra.__webglTexture,_),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ja(Q,E,B){if(n.bindRenderbuffer(n.RENDERBUFFER,Q),E.depthBuffer){let Y=E.depthTexture,ea=Y&&Y.isDepthTexture?Y.type:null,_=$(E.stencilBuffer,ea),Ka=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oa=Ue(E);Ma(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oa,_,E.width,E.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,oa,_,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,_,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ka,n.RENDERBUFFER,Q)}else{let Y=E.textures;for(let ea=0;ea<Y.length;ea++){let _=Y[ea],Ka=r.convert(_.format,_.colorSpace),oa=r.convert(_.type),Ta=y(_.internalFormat,Ka,oa,_.colorSpace),Fa=Ue(E);B&&Ma(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fa,Ta,E.width,E.height):Ma(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fa,Ta,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ta,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ba(Q,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,Q),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=t.get(E.depthTexture);Y.__renderTarget=E,(!Y.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),A(E.depthTexture,0);let ea=Y.__webglTexture,_=Ue(E);if(E.depthTexture.format===ns)Ma(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ea,0,_):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ea,0);else if(E.depthTexture.format===ys)Ma(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ea,0,_):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ea,0);else throw new Error("Unknown depthTexture format")}function ae(Q){let E=t.get(Q),B=Q.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==Q.depthTexture){let Y=Q.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Y){let ea=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Y.removeEventListener("dispose",ea)};Y.addEventListener("dispose",ea),E.__depthDisposeCallback=ea}E.__boundDepthTexture=Y}if(Q.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=Q.texture.mipmaps;Y&&Y.length>0?ba(E.__webglFramebuffer[0],Q):ba(E.__webglFramebuffer,Q)}else if(B){E.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Y]),E.__webglDepthbuffer[Y]===void 0)E.__webglDepthbuffer[Y]=n.createRenderbuffer(),Ja(E.__webglDepthbuffer[Y],Q,!1);else{let ea=Q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_=E.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,_),n.framebufferRenderbuffer(n.FRAMEBUFFER,ea,n.RENDERBUFFER,_)}}else{let Y=Q.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ja(E.__webglDepthbuffer,Q,!1);else{let ea=Q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_),n.framebufferRenderbuffer(n.FRAMEBUFFER,ea,n.RENDERBUFFER,_)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(Q,E,B){let Y=t.get(Q);E!==void 0&&pa(Y.__webglFramebuffer,Q,Q.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ae(Q)}function S(Q){let E=Q.texture,B=t.get(Q),Y=t.get(E);Q.addEventListener("dispose",V);let ea=Q.textures,_=Q.isWebGLCubeRenderTarget===!0,Ka=ea.length>1;if(Ka||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=E.version,s.memory.textures++),_){B.__webglFramebuffer=[];for(let oa=0;oa<6;oa++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[oa]=[];for(let Ta=0;Ta<E.mipmaps.length;Ta++)B.__webglFramebuffer[oa][Ta]=n.createFramebuffer()}else B.__webglFramebuffer[oa]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let oa=0;oa<E.mipmaps.length;oa++)B.__webglFramebuffer[oa]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ka)for(let oa=0,Ta=ea.length;oa<Ta;oa++){let Fa=t.get(ea[oa]);Fa.__webglTexture===void 0&&(Fa.__webglTexture=n.createTexture(),s.memory.textures++)}if(Q.samples>0&&Ma(Q)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oa=0;oa<ea.length;oa++){let Ta=ea[oa];B.__webglColorRenderbuffer[oa]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[oa]);let Fa=r.convert(Ta.format,Ta.colorSpace),ra=r.convert(Ta.type),ua=y(Ta.internalFormat,Fa,ra,Ta.colorSpace,Q.isXRRenderTarget===!0),La=Ue(Q);n.renderbufferStorageMultisample(n.RENDERBUFFER,La,ua,Q.width,Q.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oa,n.RENDERBUFFER,B.__webglColorRenderbuffer[oa])}n.bindRenderbuffer(n.RENDERBUFFER,null),Q.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Ja(B.__webglDepthRenderbuffer,Q,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Va(n.TEXTURE_CUBE_MAP,E);for(let oa=0;oa<6;oa++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ta=0;Ta<E.mipmaps.length;Ta++)pa(B.__webglFramebuffer[oa][Ta],Q,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oa,Ta);else pa(B.__webglFramebuffer[oa],Q,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oa,0);M(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ka){for(let oa=0,Ta=ea.length;oa<Ta;oa++){let Fa=ea[oa],ra=t.get(Fa),ua=n.TEXTURE_2D;(Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(ua=Q.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ua,ra.__webglTexture),Va(ua,Fa),pa(B.__webglFramebuffer,Q,Fa,n.COLOR_ATTACHMENT0+oa,ua,0),M(Fa)&&p(ua)}e.unbindTexture()}else{let oa=n.TEXTURE_2D;if((Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(oa=Q.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(oa,Y.__webglTexture),Va(oa,E),E.mipmaps&&E.mipmaps.length>0)for(let Ta=0;Ta<E.mipmaps.length;Ta++)pa(B.__webglFramebuffer[Ta],Q,E,n.COLOR_ATTACHMENT0,oa,Ta);else pa(B.__webglFramebuffer,Q,E,n.COLOR_ATTACHMENT0,oa,0);M(E)&&p(oa),e.unbindTexture()}Q.depthBuffer&&ae(Q)}function Re(Q){let E=Q.textures;for(let B=0,Y=E.length;B<Y;B++){let ea=E[B];if(M(ea)){let _=R(Q),Ka=t.get(ea).__webglTexture;e.bindTexture(_,Ka),p(_),e.unbindTexture()}}}let ja=[],Ha=[];function ya(Q){if(Q.samples>0){if(Ma(Q)===!1){let E=Q.textures,B=Q.width,Y=Q.height,ea=n.COLOR_BUFFER_BIT,_=Q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ka=t.get(Q),oa=E.length>1;if(oa)for(let Fa=0;Fa<E.length;Fa++)e.bindFramebuffer(n.FRAMEBUFFER,Ka.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fa,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ka.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fa,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ka.__webglMultisampledFramebuffer);let Ta=Q.texture.mipmaps;Ta&&Ta.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let Fa=0;Fa<E.length;Fa++){if(Q.resolveDepthBuffer&&(Q.depthBuffer&&(ea|=n.DEPTH_BUFFER_BIT),Q.stencilBuffer&&Q.resolveStencilBuffer&&(ea|=n.STENCIL_BUFFER_BIT)),oa){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ka.__webglColorRenderbuffer[Fa]);let ra=t.get(E[Fa]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ra,0)}n.blitFramebuffer(0,0,B,Y,0,0,B,Y,ea,n.NEAREST),f===!0&&(ja.length=0,Ha.length=0,ja.push(n.COLOR_ATTACHMENT0+Fa),Q.depthBuffer&&Q.resolveDepthBuffer===!1&&(ja.push(_),Ha.push(_),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ha)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ja))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oa)for(let Fa=0;Fa<E.length;Fa++){e.bindFramebuffer(n.FRAMEBUFFER,Ka.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fa,n.RENDERBUFFER,Ka.__webglColorRenderbuffer[Fa]);let ra=t.get(E[Fa]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ka.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fa,n.TEXTURE_2D,ra,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ka.__webglMultisampledFramebuffer)}else if(Q.depthBuffer&&Q.resolveDepthBuffer===!1&&f){let E=Q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ue(Q){return Math.min(i.maxSamples,Q.samples)}function Ma(Q){let E=t.get(Q);return Q.samples>0&&a.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function wa(Q){let E=s.render.frame;c.get(Q)!==E&&(c.set(Q,E),Q.update())}function be(Q,E){let B=Q.colorSpace,Y=Q.format,ea=Q.type;return Q.isCompressedTexture===!0||Q.isVideoTexture===!0||B!==pt&&B!==Ui&&(ce.getTransfer(B)===Je?(Y!==Fe||ea!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function Ke(Q){return typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement?(h.width=Q.naturalWidth||Q.width,h.height=Q.naturalHeight||Q.height):typeof VideoFrame<"u"&&Q instanceof VideoFrame?(h.width=Q.displayWidth,h.height=Q.displayHeight):(h.width=Q.width,h.height=Q.height),h}this.allocateTextureUnit=C,this.resetTextureUnits=w,this.setTexture2D=A,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=v,this.rebindTextures=qe,this.setupRenderTarget=S,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=ya,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=pa,this.useMultisampledRTT=Ma}function VI(n,a){function e(t,i=Ui){let r,s=ce.getTransfer(i);if(t===Ri)return n.UNSIGNED_BYTE;if(t===ah)return n.UNSIGNED_SHORT_4_4_4_4;if(t===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Zl)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Xl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===Ol)return n.BYTE;if(t===Yl)return n.SHORT;if(t===Ms)return n.UNSIGNED_SHORT;if(t===zf)return n.INT;if(t===Ci)return n.UNSIGNED_INT;if(t===si)return n.FLOAT;if(t===He)return n.HALF_FLOAT;if(t===Wl)return n.ALPHA;if(t===zl)return n.RGB;if(t===Fe)return n.RGBA;if(t===ns)return n.DEPTH_COMPONENT;if(t===ys)return n.DEPTH_STENCIL;if(t===Di)return n.RED;if(t===th)return n.RED_INTEGER;if(t===$o)return n.RG;if(t===ih)return n.RG_INTEGER;if(t===nh)return n.RGBA_INTEGER;if(t===Ro||t===Uo||t===bo||t===No)if(s===Je)if(r=a.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(t===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=a.get("WEBGL_compressed_texture_s3tc"),r!==null){if(t===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(t===rh||t===sh||t===oh||t===fh)if(r=a.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(t===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(t===hh||t===ch||t===lh)if(r=a.get("WEBGL_compressed_texture_etc"),r!==null){if(t===hh||t===ch)return s===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===lh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(t===dh||t===uh||t===mh||t===ph||t===Mh||t===Ih||t===yh||t===$h||t===Rh||t===Uh||t===bh||t===Nh||t===Eh||t===Jh)if(r=a.get("WEBGL_compressed_texture_astc"),r!==null){if(t===dh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===uh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===mh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===ph)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Mh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ih)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===yh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===$h)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Rh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Uh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===bh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Nh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Eh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Jh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(t===Ph||t===Vh||t===Kh)if(r=a.get("EXT_texture_compression_bptc"),r!==null){if(t===Ph)return s===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(t===Qh||t===Th||t===Fh||t===Sh)if(r=a.get("EXT_texture_compression_rgtc"),r!==null){if(t===Qh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Fh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return t===Is?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}return{convert:e}}var KI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QI=`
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

}`,N2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(a,e){if(this.texture===null){let t=new lo(a.texture);(a.depthNear!==e.depthNear||a.depthFar!==e.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=t}}getMesh(a){if(this.texture!==null&&this.mesh===null){let e=a.cameras[0].viewport,t=new Ba({vertexShader:KI,fragmentShader:QI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ua(new rn(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},E2=class extends en{constructor(a,e){super();let t=this,i=null,r=1,s=null,o="local-floor",f=1,h=null,c=null,l=null,d=null,u=null,m=null,I=typeof XRWebGLBinding<"u",M=new N2,p={},R=e.getContextAttributes(),y=null,$=null,U=[],N=[],V=new Da,K=null,b=new Se;b.viewport=new Pa;let J=new Se;J.viewport=new Pa;let T=[b,J],w=new Bf,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let W=U[O];return W===void 0&&(W=new cs,U[O]=W),W.getTargetRaySpace()},this.getControllerGrip=function(O){let W=U[O];return W===void 0&&(W=new cs,U[O]=W),W.getGripSpace()},this.getHand=function(O){let W=U[O];return W===void 0&&(W=new cs,U[O]=W),W.getHandSpace()};function A(O){let W=N.indexOf(O.inputSource);if(W===-1)return;let pa=U[W];pa!==void 0&&(pa.update(O.inputSource,O.frame,h||s),pa.dispatchEvent({type:O.type,data:O.inputSource}))}function q(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",j);for(let O=0;O<U.length;O++){let W=N[O];W!==null&&(N[O]=null,U[O].disconnect(W))}C=null,L=null,M.reset();for(let O in p)delete p[O];a.setRenderTarget(y),u=null,d=null,l=null,i=null,$=null,za.stop(),t.isPresenting=!1,a.setPixelRatio(K),a.setSize(V.width,V.height,!1),t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||s},this.setReferenceSpace=function(O){h=O},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return l===null&&I&&(l=new XRWebGLBinding(i,e)),l},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(y=a.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",q),i.addEventListener("inputsourceschange",j),R.xrCompatible!==!0&&await e.makeXRCompatible(),K=a.getPixelRatio(),a.getSize(V),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let pa=null,Ja=null,ba=null;R.depth&&(ba=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pa=R.stencil?ys:ns,Ja=R.stencil?Is:Ci);let ae={colorFormat:e.RGBA8,depthFormat:ba,scaleFactor:r};l=this.getBinding(),d=l.createProjectionLayer(ae),i.updateRenderState({layers:[d]}),a.setPixelRatio(1),a.setSize(d.textureWidth,d.textureHeight,!1),$=new Be(d.textureWidth,d.textureHeight,{format:Fe,type:Ri,depthTexture:new fr(d.textureWidth,d.textureHeight,Ja,void 0,void 0,void 0,void 0,void 0,void 0,pa),stencilBuffer:R.stencil,colorSpace:a.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pa={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,pa),i.updateRenderState({baseLayer:u}),a.setPixelRatio(1),a.setSize(u.framebufferWidth,u.framebufferHeight,!1),$=new Be(u.framebufferWidth,u.framebufferHeight,{format:Fe,type:Ri,colorSpace:a.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}$.isXRRenderTarget=!0,this.setFoveation(f),h=null,s=await i.requestReferenceSpace(o),za.setContext(i),za.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function j(O){for(let W=0;W<O.removed.length;W++){let pa=O.removed[W],Ja=N.indexOf(pa);Ja>=0&&(N[Ja]=null,U[Ja].disconnect(pa))}for(let W=0;W<O.added.length;W++){let pa=O.added[W],Ja=N.indexOf(pa);if(Ja===-1){for(let ae=0;ae<U.length;ae++)if(ae>=N.length){N.push(pa),Ja=ae;break}else if(N[ae]===null){N[ae]=pa,Ja=ae;break}if(Ja===-1)break}let ba=U[Ja];ba&&ba.connect(pa)}}let v=new F,X=new F;function ia(O,W,pa){v.setFromMatrixPosition(W.matrixWorld),X.setFromMatrixPosition(pa.matrixWorld);let Ja=v.distanceTo(X),ba=W.projectionMatrix.elements,ae=pa.projectionMatrix.elements,qe=ba[14]/(ba[10]-1),S=ba[14]/(ba[10]+1),Re=(ba[9]+1)/ba[5],ja=(ba[9]-1)/ba[5],Ha=(ba[8]-1)/ba[0],ya=(ae[8]+1)/ae[0],Ue=qe*Ha,Ma=qe*ya,wa=Ja/(-Ha+ya),be=wa*-Ha;if(W.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(be),O.translateZ(wa),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ba[10]===-1)O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Ke=qe+wa,Q=S+wa,E=Ue-be,B=Ma+(Ja-be),Y=Re*S/Q*Ke,ea=ja*S/Q*Ke;O.projectionMatrix.makePerspective(E,B,Y,ea,Ke,Q),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function la(O,W){W===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(W.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let W=O.near,pa=O.far;M.texture!==null&&(M.depthNear>0&&(W=M.depthNear),M.depthFar>0&&(pa=M.depthFar)),w.near=J.near=b.near=W,w.far=J.far=b.far=pa,(C!==w.near||L!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,L=w.far),w.layers.mask=O.layers.mask|6,b.layers.mask=w.layers.mask&3,J.layers.mask=w.layers.mask&5;let Ja=O.parent,ba=w.cameras;la(w,Ja);for(let ae=0;ae<ba.length;ae++)la(ba[ae],Ja);ba.length===2?ia(w,b,J):w.projectionMatrix.copy(b.projectionMatrix),Va(O,w,Ja)};function Va(O,W,pa){pa===null?O.matrix.copy(W.matrixWorld):(O.matrix.copy(pa.matrixWorld),O.matrix.invert(),O.matrix.multiply(W.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ir*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&u===null))return f},this.setFoveation=function(O){f=O,d!==null&&(d.fixedFoveation=O),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=O)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(w)},this.getCameraTexture=function(O){return p[O]};let Ya=null;function ie(O,W){if(c=W.getViewerPose(h||s),m=W,c!==null){let pa=c.views;u!==null&&(a.setRenderTargetFramebuffer($,u.framebuffer),a.setRenderTarget($));let Ja=!1;pa.length!==w.cameras.length&&(w.cameras.length=0,Ja=!0);for(let S=0;S<pa.length;S++){let Re=pa[S],ja=null;if(u!==null)ja=u.getViewport(Re);else{let ya=l.getViewSubImage(d,Re);ja=ya.viewport,S===0&&(a.setRenderTargetTextures($,ya.colorTexture,ya.depthStencilTexture),a.setRenderTarget($))}let Ha=T[S];Ha===void 0&&(Ha=new Se,Ha.layers.enable(S),Ha.viewport=new Pa,T[S]=Ha),Ha.matrix.fromArray(Re.transform.matrix),Ha.matrix.decompose(Ha.position,Ha.quaternion,Ha.scale),Ha.projectionMatrix.fromArray(Re.projectionMatrix),Ha.projectionMatrixInverse.copy(Ha.projectionMatrix).invert(),Ha.viewport.set(ja.x,ja.y,ja.width,ja.height),S===0&&(w.matrix.copy(Ha.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ja===!0&&w.cameras.push(Ha)}let ba=i.enabledFeatures;if(ba&&ba.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&I){l=t.getBinding();let S=l.getDepthInformation(pa[0]);S&&S.isValid&&S.texture&&M.init(S,i.renderState)}if(ba&&ba.includes("camera-access")&&I){a.state.unbindTexture(),l=t.getBinding();for(let S=0;S<pa.length;S++){let Re=pa[S].camera;if(Re){let ja=p[Re];ja||(ja=new lo,p[Re]=ja);let Ha=l.getCameraImage(Re);ja.sourceTexture=Ha}}}}for(let pa=0;pa<U.length;pa++){let Ja=N[pa],ba=U[pa];Ja!==null&&ba!==void 0&&ba.update(Ja,W,h||s)}Ya&&Ya(O,W),W.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:W}),m=null}let za=new i3;za.setAnimationLoop(ie),this.setAnimationLoop=function(O){Ya=O},this.dispose=function(){}}},yr=new Xt,TI=new Ia;function FI(n,a){function e(M,p){M.matrixAutoUpdate===!0&&M.updateMatrix(),p.value.copy(M.matrix)}function t(M,p){p.color.getRGB(M.fogColor.value,o2(n)),p.isFog?(M.fogNear.value=p.near,M.fogFar.value=p.far):p.isFogExp2&&(M.fogDensity.value=p.density)}function i(M,p,R,y,$){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(M,p):p.isMeshToonMaterial?(r(M,p),l(M,p)):p.isMeshPhongMaterial?(r(M,p),c(M,p)):p.isMeshStandardMaterial?(r(M,p),d(M,p),p.isMeshPhysicalMaterial&&u(M,p,$)):p.isMeshMatcapMaterial?(r(M,p),m(M,p)):p.isMeshDepthMaterial?r(M,p):p.isMeshDistanceMaterial?(r(M,p),I(M,p)):p.isMeshNormalMaterial?r(M,p):p.isLineBasicMaterial?(s(M,p),p.isLineDashedMaterial&&o(M,p)):p.isPointsMaterial?f(M,p,R,y):p.isSpriteMaterial?h(M,p):p.isShadowMaterial?(M.color.value.copy(p.color),M.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(M,p){M.opacity.value=p.opacity,p.color&&M.diffuse.value.copy(p.color),p.emissive&&M.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(M.map.value=p.map,e(p.map,M.mapTransform)),p.alphaMap&&(M.alphaMap.value=p.alphaMap,e(p.alphaMap,M.alphaMapTransform)),p.bumpMap&&(M.bumpMap.value=p.bumpMap,e(p.bumpMap,M.bumpMapTransform),M.bumpScale.value=p.bumpScale,p.side===yt&&(M.bumpScale.value*=-1)),p.normalMap&&(M.normalMap.value=p.normalMap,e(p.normalMap,M.normalMapTransform),M.normalScale.value.copy(p.normalScale),p.side===yt&&M.normalScale.value.negate()),p.displacementMap&&(M.displacementMap.value=p.displacementMap,e(p.displacementMap,M.displacementMapTransform),M.displacementScale.value=p.displacementScale,M.displacementBias.value=p.displacementBias),p.emissiveMap&&(M.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,M.emissiveMapTransform)),p.specularMap&&(M.specularMap.value=p.specularMap,e(p.specularMap,M.specularMapTransform)),p.alphaTest>0&&(M.alphaTest.value=p.alphaTest);let R=a.get(p),y=R.envMap,$=R.envMapRotation;y&&(M.envMap.value=y,yr.copy($),yr.x*=-1,yr.y*=-1,yr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),M.envMapRotation.value.setFromMatrix4(TI.makeRotationFromEuler(yr)),M.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=p.reflectivity,M.ior.value=p.ior,M.refractionRatio.value=p.refractionRatio),p.lightMap&&(M.lightMap.value=p.lightMap,M.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,M.lightMapTransform)),p.aoMap&&(M.aoMap.value=p.aoMap,M.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,M.aoMapTransform))}function s(M,p){M.diffuse.value.copy(p.color),M.opacity.value=p.opacity,p.map&&(M.map.value=p.map,e(p.map,M.mapTransform))}function o(M,p){M.dashSize.value=p.dashSize,M.totalSize.value=p.dashSize+p.gapSize,M.scale.value=p.scale}function f(M,p,R,y){M.diffuse.value.copy(p.color),M.opacity.value=p.opacity,M.size.value=p.size*R,M.scale.value=y*.5,p.map&&(M.map.value=p.map,e(p.map,M.uvTransform)),p.alphaMap&&(M.alphaMap.value=p.alphaMap,e(p.alphaMap,M.alphaMapTransform)),p.alphaTest>0&&(M.alphaTest.value=p.alphaTest)}function h(M,p){M.diffuse.value.copy(p.color),M.opacity.value=p.opacity,M.rotation.value=p.rotation,p.map&&(M.map.value=p.map,e(p.map,M.mapTransform)),p.alphaMap&&(M.alphaMap.value=p.alphaMap,e(p.alphaMap,M.alphaMapTransform)),p.alphaTest>0&&(M.alphaTest.value=p.alphaTest)}function c(M,p){M.specular.value.copy(p.specular),M.shininess.value=Math.max(p.shininess,1e-4)}function l(M,p){p.gradientMap&&(M.gradientMap.value=p.gradientMap)}function d(M,p){M.metalness.value=p.metalness,p.metalnessMap&&(M.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,M.metalnessMapTransform)),M.roughness.value=p.roughness,p.roughnessMap&&(M.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,M.roughnessMapTransform)),p.envMap&&(M.envMapIntensity.value=p.envMapIntensity)}function u(M,p,R){M.ior.value=p.ior,p.sheen>0&&(M.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),M.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(M.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,M.sheenColorMapTransform)),p.sheenRoughnessMap&&(M.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,M.sheenRoughnessMapTransform))),p.clearcoat>0&&(M.clearcoat.value=p.clearcoat,M.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(M.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,M.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(M.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yt&&M.clearcoatNormalScale.value.negate())),p.dispersion>0&&(M.dispersion.value=p.dispersion),p.iridescence>0&&(M.iridescence.value=p.iridescence,M.iridescenceIOR.value=p.iridescenceIOR,M.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(M.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,M.iridescenceMapTransform)),p.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),p.transmission>0&&(M.transmission.value=p.transmission,M.transmissionSamplerMap.value=R.texture,M.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(M.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,M.transmissionMapTransform)),M.thickness.value=p.thickness,p.thicknessMap&&(M.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=p.attenuationDistance,M.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(M.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(M.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=p.specularIntensity,M.specularColor.value.copy(p.specularColor),p.specularColorMap&&(M.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,M.specularColorMapTransform)),p.specularIntensityMap&&(M.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,M.specularIntensityMapTransform))}function m(M,p){p.matcap&&(M.matcap.value=p.matcap)}function I(M,p){let R=a.get(p).light;M.referencePosition.value.setFromMatrixPosition(R.matrixWorld),M.nearDistance.value=R.shadow.camera.near,M.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:t,refreshMaterialUniforms:i}}function SI(n,a,e,t){let i={},r={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function f(R,y){let $=y.program;t.uniformBlockBinding(R,$)}function h(R,y){let $=i[R.id];$===void 0&&(m(R),$=c(R),i[R.id]=$,R.addEventListener("dispose",M));let U=y.program;t.updateUBOMapping(R,U);let N=a.render.frame;r[R.id]!==N&&(d(R),r[R.id]=N)}function c(R){let y=l();R.__bindingPointIndex=y;let $=n.createBuffer(),U=R.__size,N=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,$),n.bufferData(n.UNIFORM_BUFFER,U,N),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,$),$}function l(){for(let R=0;R<o;R++)if(s.indexOf(R)===-1)return s.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let y=i[R.id],$=R.uniforms,U=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let N=0,V=$.length;N<V;N++){let K=Array.isArray($[N])?$[N]:[$[N]];for(let b=0,J=K.length;b<J;b++){let T=K[b];if(u(T,N,b,U)===!0){let w=T.__offset,C=Array.isArray(T.value)?T.value:[T.value],L=0;for(let A=0;A<C.length;A++){let q=C[A],j=I(q);typeof q=="number"||typeof q=="boolean"?(T.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,w+L,T.__data)):q.isMatrix3?(T.__data[0]=q.elements[0],T.__data[1]=q.elements[1],T.__data[2]=q.elements[2],T.__data[3]=0,T.__data[4]=q.elements[3],T.__data[5]=q.elements[4],T.__data[6]=q.elements[5],T.__data[7]=0,T.__data[8]=q.elements[6],T.__data[9]=q.elements[7],T.__data[10]=q.elements[8],T.__data[11]=0):(q.toArray(T.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,w,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(R,y,$,U){let N=R.value,V=y+"_"+$;if(U[V]===void 0)return typeof N=="number"||typeof N=="boolean"?U[V]=N:U[V]=N.clone(),!0;{let K=U[V];if(typeof N=="number"||typeof N=="boolean"){if(K!==N)return U[V]=N,!0}else if(K.equals(N)===!1)return K.copy(N),!0}return!1}function m(R){let y=R.uniforms,$=0,U=16;for(let V=0,K=y.length;V<K;V++){let b=Array.isArray(y[V])?y[V]:[y[V]];for(let J=0,T=b.length;J<T;J++){let w=b[J],C=Array.isArray(w.value)?w.value:[w.value];for(let L=0,A=C.length;L<A;L++){let q=C[L],j=I(q),v=$%U,X=v%j.boundary,ia=v+X;$+=X,ia!==0&&U-ia<j.storage&&($+=U-ia),w.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=$,$+=j.storage}}}let N=$%U;return N>0&&($+=U-N),R.__size=$,R.__cache={},this}function I(R){let y={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(y.boundary=4,y.storage=4):R.isVector2?(y.boundary=8,y.storage=8):R.isVector3||R.isColor?(y.boundary=16,y.storage=12):R.isVector4?(y.boundary=16,y.storage=16):R.isMatrix3?(y.boundary=48,y.storage=48):R.isMatrix4?(y.boundary=64,y.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),y}function M(R){let y=R.target;y.removeEventListener("dispose",M);let $=s.indexOf(y.__bindingPointIndex);s.splice($,1),n.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let R in i)n.deleteBuffer(i[R]);s=[],i={},r={}}return{bind:f,update:h,dispose:p}}var Ch=class{constructor(a={}){let{canvas:e=Ku(),context:t=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:d=!1}=a;this.isWebGLRenderer=!0;let u;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=t.getContextAttributes().alpha}else u=s;let m=new Uint32Array(4),I=new Int32Array(4),M=null,p=null,R=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let $=this,U=!1;this._outputColorSpace=ye;let N=0,V=0,K=null,b=-1,J=null,T=new Pa,w=new Pa,C=null,L=new ca(0),A=0,q=e.width,j=e.height,v=1,X=null,ia=null,la=new Pa(0,0,q,j),Va=new Pa(0,0,q,j),Ya=!1,ie=new ls,za=!1,O=!1,W=new Ia,pa=new F,Ja=new Pa,ba={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function qe(){return K===null?v:1}let S=t;function Re(P,H){return e.getContext(P,H)}try{let P={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ha,!1),e.addEventListener("webglcontextrestored",$a,!1),e.addEventListener("webglcontextcreationerror",ta,!1),S===null){let H="webgl2";if(S=Re(H,P),S===null)throw Re(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ja,Ha,ya,Ue,Ma,wa,be,Ke,Q,E,B,Y,ea,_,Ka,oa,Ta,Fa,ra,ua,La,Na,fa,Ga;function g(){ja=new Z4(S),ja.init(),Na=new VI(S,ja),Ha=new G4(S,ja,a,Na),ya=new JI(S,ja),Ha.reversedDepthBuffer&&d&&ya.buffers.depth.setReversed(!0),Ue=new z4(S),Ma=new dI,wa=new PI(S,ja,ya,Ma,Ha,Na,Ue),be=new j4($),Ke=new Y4($),Q=new r5(S),fa=new q4(S,Q),E=new X4(S,Q,Ue,fa),B=new eM(S,E,Q,Ue),ra=new aM(S,Ha,wa),oa=new x4(Ma),Y=new lI($,be,Ke,ja,Ha,fa,oa),ea=new FI($,Ma),_=new mI,Ka=new RI(ja),Fa=new L4($,be,Ke,ya,B,u,f),Ta=new NI($,B,Ha),Ga=new SI(S,Ue,Ha,ya),ua=new A4(S,ja,Ue),La=new W4(S,ja,Ue),Ue.programs=Y.programs,$.capabilities=Ha,$.extensions=ja,$.properties=Ma,$.renderLists=_,$.shadowMap=Ta,$.state=ya,$.info=Ue}g();let na=new E2($,S);this.xr=na,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let P=ja.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ja.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return v},this.setPixelRatio=function(P){P!==void 0&&(v=P,this.setSize(q,j,!1))},this.getSize=function(P){return P.set(q,j)},this.setSize=function(P,H,G=!0){if(na.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=P,j=H,e.width=Math.floor(P*v),e.height=Math.floor(H*v),G===!0&&(e.style.width=P+"px",e.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(q*v,j*v).floor()},this.setDrawingBufferSize=function(P,H,G){q=P,j=H,v=G,e.width=Math.floor(P*G),e.height=Math.floor(H*G),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(la)},this.setViewport=function(P,H,G,x){P.isVector4?la.set(P.x,P.y,P.z,P.w):la.set(P,H,G,x),ya.viewport(T.copy(la).multiplyScalar(v).round())},this.getScissor=function(P){return P.copy(Va)},this.setScissor=function(P,H,G,x){P.isVector4?Va.set(P.x,P.y,P.z,P.w):Va.set(P,H,G,x),ya.scissor(w.copy(Va).multiplyScalar(v).round())},this.getScissorTest=function(){return Ya},this.setScissorTest=function(P){ya.setScissorTest(Ya=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){ia=P},this.getClearColor=function(P){return P.copy(Fa.getClearColor())},this.setClearColor=function(){Fa.setClearColor(...arguments)},this.getClearAlpha=function(){return Fa.getClearAlpha()},this.setClearAlpha=function(){Fa.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,G=!0){let x=0;if(P){let D=!1;if(K!==null){let sa=K.texture.format;D=sa===nh||sa===ih||sa===th}if(D){let sa=K.texture.type,ma=sa===Ri||sa===Ci||sa===Ms||sa===Is||sa===ah||sa===eh,Qa=Fa.getClearColor(),Ra=Fa.getClearAlpha(),qa=Qa.r,xa=Qa.g,Ca=Qa.b;ma?(m[0]=qa,m[1]=xa,m[2]=Ca,m[3]=Ra,S.clearBufferuiv(S.COLOR,0,m)):(I[0]=qa,I[1]=xa,I[2]=Ca,I[3]=Ra,S.clearBufferiv(S.COLOR,0,I))}else x|=S.COLOR_BUFFER_BIT}H&&(x|=S.DEPTH_BUFFER_BIT),G&&(x|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(x)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ha,!1),e.removeEventListener("webglcontextrestored",$a,!1),e.removeEventListener("webglcontextcreationerror",ta,!1),Fa.dispose(),_.dispose(),Ka.dispose(),Ma.dispose(),be.dispose(),Ke.dispose(),B.dispose(),fa.dispose(),Ga.dispose(),Y.dispose(),na.dispose(),na.removeEventListener("sessionstart",xt),na.removeEventListener("sessionend",ad),jn.stop()};function ha(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function $a(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let P=Ue.autoReset,H=Ta.enabled,G=Ta.autoUpdate,x=Ta.needsUpdate,D=Ta.type;g(),Ue.autoReset=P,Ta.enabled=H,Ta.autoUpdate=G,Ta.needsUpdate=x,Ta.type=D}function ta(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Z(P){let H=P.target;H.removeEventListener("dispose",Z),Ea(H)}function Ea(P){ka(P),Ma.remove(P)}function ka(P){let H=Ma.get(P).programs;H!==void 0&&(H.forEach(function(G){Y.releaseProgram(G)}),P.isShaderMaterial&&Y.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,G,x,D,sa){H===null&&(H=ba);let ma=D.isMesh&&D.matrixWorld.determinant()<0,Qa=_1(P,H,G,x,D);ya.setMaterial(x,ma);let Ra=G.index,qa=1;if(x.wireframe===!0){if(Ra=E.getWireframeAttribute(G),Ra===void 0)return;qa=2}let xa=G.drawRange,Ca=G.attributes.position,he=xa.start*qa,Pe=(xa.start+xa.count)*qa;sa!==null&&(he=Math.max(he,sa.start*qa),Pe=Math.min(Pe,(sa.start+sa.count)*qa)),Ra!==null?(he=Math.max(he,0),Pe=Math.min(Pe,Ra.count)):Ca!=null&&(he=Math.max(he,0),Pe=Math.min(Pe,Ca.count));let Ye=Pe-he;if(Ye<0||Ye===1/0)return;fa.setup(D,x,Qa,G,Ra);let De,Qe=ua;if(Ra!==null&&(De=Q.get(Ra),Qe=La,Qe.setIndex(De)),D.isMesh)x.wireframe===!0?(ya.setLineWidth(x.wireframeLinewidth*qe()),Qe.setMode(S.LINES)):Qe.setMode(S.TRIANGLES);else if(D.isLine){let va=x.linewidth;va===void 0&&(va=1),ya.setLineWidth(va*qe()),D.isLineSegments?Qe.setMode(S.LINES):D.isLineLoop?Qe.setMode(S.LINE_LOOP):Qe.setMode(S.LINE_STRIP)}else D.isPoints?Qe.setMode(S.POINTS):D.isSprite&&Qe.setMode(S.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(ja.get("WEBGL_multi_draw"))Qe.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let va=D._multiDrawStarts,xe=D._multiDrawCounts,Me=D._multiDrawCount,jt=Ra?Q.get(Ra).bytesPerElement:1,Hr=Ma.get(x).currentProgram.getUniforms();for(let kt=0;kt<Me;kt++)Hr.setValue(S,"_gl_DrawID",kt),Qe.render(va[kt]/jt,xe[kt])}else if(D.isInstancedMesh)Qe.renderInstances(he,Ye,D.count);else if(G.isInstancedBufferGeometry){let va=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,xe=Math.min(G.instanceCount,va);Qe.renderInstances(he,Ye,xe)}else Qe.render(he,Ye)};function Ne(P,H,G){P.transparent===!0&&P.side===_a&&P.forceSinglePass===!1?(P.side=yt,P.needsUpdate=!0,Oo(P,H,G),P.side=ut,P.needsUpdate=!0,Oo(P,H,G),P.side=_a):Oo(P,H,G)}this.compile=function(P,H,G=null){G===null&&(G=P),p=Ka.get(G),p.init(H),y.push(p),G.traverseVisible(function(D){D.isLight&&D.layers.test(H.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),P!==G&&P.traverseVisible(function(D){D.isLight&&D.layers.test(H.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();let x=new Set;return P.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let sa=D.material;if(sa)if(Array.isArray(sa))for(let ma=0;ma<sa.length;ma++){let Qa=sa[ma];Ne(Qa,G,D),x.add(Qa)}else Ne(sa,G,D),x.add(sa)}),p=y.pop(),x},this.compileAsync=function(P,H,G=null){let x=this.compile(P,H,G);return new Promise(D=>{function sa(){if(x.forEach(function(ma){Ma.get(ma).currentProgram.isReady()&&x.delete(ma)}),x.size===0){D(P);return}setTimeout(sa,10)}ja.get("KHR_parallel_shader_compile")!==null?sa():setTimeout(sa,10)})};let pe=null;function di(P){pe&&pe(P)}function xt(){jn.stop()}function ad(){jn.start()}let jn=new i3;jn.setAnimationLoop(di),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(P){pe=P,na.setAnimationLoop(P),P===null?jn.stop():jn.start()},na.addEventListener("sessionstart",xt),na.addEventListener("sessionend",ad),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),na.enabled===!0&&na.isPresenting===!0&&(na.cameraAutoUpdate===!0&&na.updateCamera(H),H=na.getCamera()),P.isScene===!0&&P.onBeforeRender($,P,H,K),p=Ka.get(P,y.length),p.init(H),y.push(p),W.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ie.setFromProjectionMatrix(W,Yt,H.reversedDepth),O=this.localClippingEnabled,za=oa.init(this.clippingPlanes,O),M=_.get(P,R.length),M.init(),R.push(M),na.enabled===!0&&na.isPresenting===!0){let sa=$.xr.getDepthSensingMesh();sa!==null&&Xc(sa,H,-1/0,$.sortObjects)}Xc(P,H,0,$.sortObjects),M.finish(),$.sortObjects===!0&&M.sort(X,ia),ae=na.enabled===!1||na.isPresenting===!1||na.hasDepthSensing()===!1,ae&&Fa.addToRenderList(M,P),this.info.render.frame++,za===!0&&oa.beginShadows();let G=p.state.shadowsArray;Ta.render(G,P,H),za===!0&&oa.endShadows(),this.info.autoReset===!0&&this.info.reset();let x=M.opaque,D=M.transmissive;if(p.setupLights(),H.isArrayCamera){let sa=H.cameras;if(D.length>0)for(let ma=0,Qa=sa.length;ma<Qa;ma++){let Ra=sa[ma];td(x,D,P,Ra)}ae&&Fa.render(P);for(let ma=0,Qa=sa.length;ma<Qa;ma++){let Ra=sa[ma];ed(M,P,Ra,Ra.viewport)}}else D.length>0&&td(x,D,P,H),ae&&Fa.render(P),ed(M,P,H);K!==null&&V===0&&(wa.updateMultisampleRenderTarget(K),wa.updateRenderTargetMipmap(K)),P.isScene===!0&&P.onAfterRender($,P,H),fa.resetDefaultState(),b=-1,J=null,y.pop(),y.length>0?(p=y[y.length-1],za===!0&&oa.setGlobalState($.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?M=R[R.length-1]:M=null};function Xc(P,H,G,x){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)G=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ie.intersectsSprite(P)){x&&Ja.setFromMatrixPosition(P.matrixWorld).applyMatrix4(W);let ma=B.update(P),Qa=P.material;Qa.visible&&M.push(P,ma,Qa,G,Ja.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ie.intersectsObject(P))){let ma=B.update(P),Qa=P.material;if(x&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ja.copy(P.boundingSphere.center)):(ma.boundingSphere===null&&ma.computeBoundingSphere(),Ja.copy(ma.boundingSphere.center)),Ja.applyMatrix4(P.matrixWorld).applyMatrix4(W)),Array.isArray(Qa)){let Ra=ma.groups;for(let qa=0,xa=Ra.length;qa<xa;qa++){let Ca=Ra[qa],he=Qa[Ca.materialIndex];he&&he.visible&&M.push(P,ma,he,G,Ja.z,Ca)}}else Qa.visible&&M.push(P,ma,Qa,G,Ja.z,null)}}let sa=P.children;for(let ma=0,Qa=sa.length;ma<Qa;ma++)Xc(sa[ma],H,G,x)}function ed(P,H,G,x){let D=P.opaque,sa=P.transmissive,ma=P.transparent;p.setupLightsView(G),za===!0&&oa.setGlobalState($.clippingPlanes,G),x&&ya.viewport(T.copy(x)),D.length>0&&_o(D,H,G),sa.length>0&&_o(sa,H,G),ma.length>0&&_o(ma,H,G),ya.buffers.depth.setTest(!0),ya.buffers.depth.setMask(!0),ya.buffers.color.setMask(!0),ya.setPolygonOffset(!1)}function td(P,H,G,x){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[x.id]===void 0&&(p.state.transmissionRenderTarget[x.id]=new Be(1,1,{generateMipmaps:!0,type:ja.has("EXT_color_buffer_half_float")||ja.has("EXT_color_buffer_float")?He:Ri,minFilter:Ie,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let sa=p.state.transmissionRenderTarget[x.id],ma=x.viewport||T;sa.setSize(ma.z*$.transmissionResolutionScale,ma.w*$.transmissionResolutionScale);let Qa=$.getRenderTarget(),Ra=$.getActiveCubeFace(),qa=$.getActiveMipmapLevel();$.setRenderTarget(sa),$.getClearColor(L),A=$.getClearAlpha(),A<1&&$.setClearColor(16777215,.5),$.clear(),ae&&Fa.render(G);let xa=$.toneMapping;$.toneMapping=dn;let Ca=x.viewport;if(x.viewport!==void 0&&(x.viewport=void 0),p.setupLightsView(x),za===!0&&oa.setGlobalState($.clippingPlanes,x),_o(P,G,x),wa.updateMultisampleRenderTarget(sa),wa.updateRenderTargetMipmap(sa),ja.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Pe=0,Ye=H.length;Pe<Ye;Pe++){let De=H[Pe],Qe=De.object,va=De.geometry,xe=De.material,Me=De.group;if(xe.side===_a&&Qe.layers.test(x.layers)){let jt=xe.side;xe.side=yt,xe.needsUpdate=!0,id(Qe,G,x,va,xe,Me),xe.side=jt,xe.needsUpdate=!0,he=!0}}he===!0&&(wa.updateMultisampleRenderTarget(sa),wa.updateRenderTargetMipmap(sa))}$.setRenderTarget(Qa,Ra,qa),$.setClearColor(L,A),Ca!==void 0&&(x.viewport=Ca),$.toneMapping=xa}function _o(P,H,G){let x=H.isScene===!0?H.overrideMaterial:null;for(let D=0,sa=P.length;D<sa;D++){let ma=P[D],Qa=ma.object,Ra=ma.geometry,qa=ma.group,xa=ma.material;xa.allowOverride===!0&&x!==null&&(xa=x),Qa.layers.test(G.layers)&&id(Qa,H,G,Ra,xa,qa)}}function id(P,H,G,x,D,sa){P.onBeforeRender($,H,G,x,D,sa),P.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),D.onBeforeRender($,H,G,x,P,sa),D.transparent===!0&&D.side===_a&&D.forceSinglePass===!1?(D.side=yt,D.needsUpdate=!0,$.renderBufferDirect(G,H,x,D,P,sa),D.side=ut,D.needsUpdate=!0,$.renderBufferDirect(G,H,x,D,P,sa),D.side=_a):$.renderBufferDirect(G,H,x,D,P,sa),P.onAfterRender($,H,G,x,D,sa)}function Oo(P,H,G){H.isScene!==!0&&(H=ba);let x=Ma.get(P),D=p.state.lights,sa=p.state.shadowsArray,ma=D.state.version,Qa=Y.getParameters(P,D.state,sa,H,G),Ra=Y.getProgramCacheKey(Qa),qa=x.programs;x.environment=P.isMeshStandardMaterial?H.environment:null,x.fog=H.fog,x.envMap=(P.isMeshStandardMaterial?Ke:be).get(P.envMap||x.environment),x.envMapRotation=x.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,qa===void 0&&(P.addEventListener("dispose",Z),qa=new Map,x.programs=qa);let xa=qa.get(Ra);if(xa!==void 0){if(x.currentProgram===xa&&x.lightsStateVersion===ma)return rd(P,Qa),xa}else Qa.uniforms=Y.getUniforms(P),P.onBeforeCompile(Qa,$),xa=Y.acquireProgram(Qa,Ra),qa.set(Ra,xa),x.uniforms=Qa.uniforms;let Ca=x.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ca.clippingPlanes=oa.uniform),rd(P,Qa),x.needsLights=Y1(P),x.lightsStateVersion=ma,x.needsLights&&(Ca.ambientLightColor.value=D.state.ambient,Ca.lightProbe.value=D.state.probe,Ca.directionalLights.value=D.state.directional,Ca.directionalLightShadows.value=D.state.directionalShadow,Ca.spotLights.value=D.state.spot,Ca.spotLightShadows.value=D.state.spotShadow,Ca.rectAreaLights.value=D.state.rectArea,Ca.ltc_1.value=D.state.rectAreaLTC1,Ca.ltc_2.value=D.state.rectAreaLTC2,Ca.pointLights.value=D.state.point,Ca.pointLightShadows.value=D.state.pointShadow,Ca.hemisphereLights.value=D.state.hemi,Ca.directionalShadowMap.value=D.state.directionalShadowMap,Ca.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ca.spotShadowMap.value=D.state.spotShadowMap,Ca.spotLightMatrix.value=D.state.spotLightMatrix,Ca.spotLightMap.value=D.state.spotLightMap,Ca.pointShadowMap.value=D.state.pointShadowMap,Ca.pointShadowMatrix.value=D.state.pointShadowMatrix),x.currentProgram=xa,x.uniformsList=null,xa}function nd(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=bs.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function rd(P,H){let G=Ma.get(P);G.outputColorSpace=H.outputColorSpace,G.batching=H.batching,G.batchingColor=H.batchingColor,G.instancing=H.instancing,G.instancingColor=H.instancingColor,G.instancingMorph=H.instancingMorph,G.skinning=H.skinning,G.morphTargets=H.morphTargets,G.morphNormals=H.morphNormals,G.morphColors=H.morphColors,G.morphTargetsCount=H.morphTargetsCount,G.numClippingPlanes=H.numClippingPlanes,G.numIntersection=H.numClipIntersection,G.vertexAlphas=H.vertexAlphas,G.vertexTangents=H.vertexTangents,G.toneMapping=H.toneMapping}function _1(P,H,G,x,D){H.isScene!==!0&&(H=ba),wa.resetTextureUnits();let sa=H.fog,ma=x.isMeshStandardMaterial?H.environment:null,Qa=K===null?$.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:pt,Ra=(x.isMeshStandardMaterial?Ke:be).get(x.envMap||ma),qa=x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,xa=!!G.attributes.tangent&&(!!x.normalMap||x.anisotropy>0),Ca=!!G.morphAttributes.position,he=!!G.morphAttributes.normal,Pe=!!G.morphAttributes.color,Ye=dn;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ye=$.toneMapping);let De=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qe=De!==void 0?De.length:0,va=Ma.get(x),xe=p.state.lights;if(za===!0&&(O===!0||P!==J)){let Qt=P===J&&x.id===b;oa.setState(x,P,Qt)}let Me=!1;x.version===va.__version?(va.needsLights&&va.lightsStateVersion!==xe.state.version||va.outputColorSpace!==Qa||D.isBatchedMesh&&va.batching===!1||!D.isBatchedMesh&&va.batching===!0||D.isBatchedMesh&&va.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&va.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&va.instancing===!1||!D.isInstancedMesh&&va.instancing===!0||D.isSkinnedMesh&&va.skinning===!1||!D.isSkinnedMesh&&va.skinning===!0||D.isInstancedMesh&&va.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&va.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&va.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&va.instancingMorph===!1&&D.morphTexture!==null||va.envMap!==Ra||x.fog===!0&&va.fog!==sa||va.numClippingPlanes!==void 0&&(va.numClippingPlanes!==oa.numPlanes||va.numIntersection!==oa.numIntersection)||va.vertexAlphas!==qa||va.vertexTangents!==xa||va.morphTargets!==Ca||va.morphNormals!==he||va.morphColors!==Pe||va.toneMapping!==Ye||va.morphTargetsCount!==Qe)&&(Me=!0):(Me=!0,va.__version=x.version);let jt=va.currentProgram;Me===!0&&(jt=Oo(x,H,D));let Hr=!1,kt=!1,xs=!1,je=jt.getUniforms(),ti=va.uniforms;if(ya.useProgram(jt.program)&&(Hr=!0,kt=!0,xs=!0),x.id!==b&&(b=x.id,kt=!0),Hr||J!==P){ya.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),je.setValue(S,"projectionMatrix",P.projectionMatrix),je.setValue(S,"viewMatrix",P.matrixWorldInverse);let gt=je.map.cameraPosition;gt!==void 0&&gt.setValue(S,pa.setFromMatrixPosition(P.matrixWorld)),Ha.logarithmicDepthBuffer&&je.setValue(S,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(x.isMeshPhongMaterial||x.isMeshToonMaterial||x.isMeshLambertMaterial||x.isMeshBasicMaterial||x.isMeshStandardMaterial||x.isShaderMaterial)&&je.setValue(S,"isOrthographic",P.isOrthographicCamera===!0),J!==P&&(J=P,kt=!0,xs=!0)}if(D.isSkinnedMesh){je.setOptional(S,D,"bindMatrix"),je.setOptional(S,D,"bindMatrixInverse");let Qt=D.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),je.setValue(S,"boneTexture",Qt.boneTexture,wa))}D.isBatchedMesh&&(je.setOptional(S,D,"batchingTexture"),je.setValue(S,"batchingTexture",D._matricesTexture,wa),je.setOptional(S,D,"batchingIdTexture"),je.setValue(S,"batchingIdTexture",D._indirectTexture,wa),je.setOptional(S,D,"batchingColorTexture"),D._colorsTexture!==null&&je.setValue(S,"batchingColorTexture",D._colorsTexture,wa));let ii=G.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ra.update(D,G,jt),(kt||va.receiveShadow!==D.receiveShadow)&&(va.receiveShadow=D.receiveShadow,je.setValue(S,"receiveShadow",D.receiveShadow)),x.isMeshGouraudMaterial&&x.envMap!==null&&(ti.envMap.value=Ra,ti.flipEnvMap.value=Ra.isCubeTexture&&Ra.isRenderTargetTexture===!1?-1:1),x.isMeshStandardMaterial&&x.envMap===null&&H.environment!==null&&(ti.envMapIntensity.value=H.environmentIntensity),kt&&(je.setValue(S,"toneMappingExposure",$.toneMappingExposure),va.needsLights&&O1(ti,xs),sa&&x.fog===!0&&ea.refreshFogUniforms(ti,sa),ea.refreshMaterialUniforms(ti,x,v,j,p.state.transmissionRenderTarget[P.id]),bs.upload(S,nd(va),ti,wa)),x.isShaderMaterial&&x.uniformsNeedUpdate===!0&&(bs.upload(S,nd(va),ti,wa),x.uniformsNeedUpdate=!1),x.isSpriteMaterial&&je.setValue(S,"center",D.center),je.setValue(S,"modelViewMatrix",D.modelViewMatrix),je.setValue(S,"normalMatrix",D.normalMatrix),je.setValue(S,"modelMatrix",D.matrixWorld),x.isShaderMaterial||x.isRawShaderMaterial){let Qt=x.uniformsGroups;for(let gt=0,Wc=Qt.length;gt<Wc;gt++){let kn=Qt[gt];Ga.update(kn,jt),Ga.bind(kn,jt)}}return jt}function O1(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Y1(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(P,H,G){let x=Ma.get(P);x.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,x.__autoAllocateDepthBuffer===!1&&(x.__useRenderToTexture=!1),Ma.get(P.texture).__webglTexture=H,Ma.get(P.depthTexture).__webglTexture=x.__autoAllocateDepthBuffer?void 0:G,x.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let G=Ma.get(P);G.__webglFramebuffer=H,G.__useDefaultFramebuffer=H===void 0};let Z1=S.createFramebuffer();this.setRenderTarget=function(P,H=0,G=0){K=P,N=H,V=G;let x=!0,D=null,sa=!1,ma=!1;if(P){let Ra=Ma.get(P);if(Ra.__useDefaultFramebuffer!==void 0)ya.bindFramebuffer(S.FRAMEBUFFER,null),x=!1;else if(Ra.__webglFramebuffer===void 0)wa.setupRenderTarget(P);else if(Ra.__hasExternalTextures)wa.rebindTextures(P,Ma.get(P.texture).__webglTexture,Ma.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ca=P.depthTexture;if(Ra.__boundDepthTexture!==Ca){if(Ca!==null&&Ma.has(Ca)&&(P.width!==Ca.image.width||P.height!==Ca.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wa.setupDepthRenderbuffer(P)}}let qa=P.texture;(qa.isData3DTexture||qa.isDataArrayTexture||qa.isCompressedArrayTexture)&&(ma=!0);let xa=Ma.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(xa[H])?D=xa[H][G]:D=xa[H],sa=!0):P.samples>0&&wa.useMultisampledRTT(P)===!1?D=Ma.get(P).__webglMultisampledFramebuffer:Array.isArray(xa)?D=xa[G]:D=xa,T.copy(P.viewport),w.copy(P.scissor),C=P.scissorTest}else T.copy(la).multiplyScalar(v).floor(),w.copy(Va).multiplyScalar(v).floor(),C=Ya;if(G!==0&&(D=Z1),ya.bindFramebuffer(S.FRAMEBUFFER,D)&&x&&ya.drawBuffers(P,D),ya.viewport(T),ya.scissor(w),ya.setScissorTest(C),sa){let Ra=Ma.get(P.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ra.__webglTexture,G)}else if(ma){let Ra=H;for(let qa=0;qa<P.textures.length;qa++){let xa=Ma.get(P.textures[qa]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+qa,xa.__webglTexture,G,Ra)}}else if(P!==null&&G!==0){let Ra=Ma.get(P.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Ra.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(P,H,G,x,D,sa,ma,Qa=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ra=Ma.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ma!==void 0&&(Ra=Ra[ma]),Ra){ya.bindFramebuffer(S.FRAMEBUFFER,Ra);try{let qa=P.textures[Qa],xa=qa.format,Ca=qa.type;if(!Ha.textureFormatReadable(xa)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ha.textureTypeReadable(Ca)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-x&&G>=0&&G<=P.height-D&&(P.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Qa),S.readPixels(H,G,x,D,Na.convert(xa),Na.convert(Ca),sa))}finally{let qa=K!==null?Ma.get(K).__webglFramebuffer:null;ya.bindFramebuffer(S.FRAMEBUFFER,qa)}}},this.readRenderTargetPixelsAsync=async function(P,H,G,x,D,sa,ma,Qa=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ra=Ma.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ma!==void 0&&(Ra=Ra[ma]),Ra)if(H>=0&&H<=P.width-x&&G>=0&&G<=P.height-D){ya.bindFramebuffer(S.FRAMEBUFFER,Ra);let qa=P.textures[Qa],xa=qa.format,Ca=qa.type;if(!Ha.textureFormatReadable(xa))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ha.textureTypeReadable(Ca))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,he),S.bufferData(S.PIXEL_PACK_BUFFER,sa.byteLength,S.STREAM_READ),P.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Qa),S.readPixels(H,G,x,D,Na.convert(xa),Na.convert(Ca),0);let Pe=K!==null?Ma.get(K).__webglFramebuffer:null;ya.bindFramebuffer(S.FRAMEBUFFER,Pe);let Ye=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Qu(S,Ye,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,he),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,sa),S.deleteBuffer(he),S.deleteSync(Ye),sa}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,G=0){let x=Math.pow(2,-G),D=Math.floor(P.image.width*x),sa=Math.floor(P.image.height*x),ma=H!==null?H.x:0,Qa=H!==null?H.y:0;wa.setTexture2D(P,0),S.copyTexSubImage2D(S.TEXTURE_2D,G,0,0,ma,Qa,D,sa),ya.unbindTexture()};let X1=S.createFramebuffer(),W1=S.createFramebuffer();this.copyTextureToTexture=function(P,H,G=null,x=null,D=0,sa=null){sa===null&&(D!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),sa=D,D=0):sa=0);let ma,Qa,Ra,qa,xa,Ca,he,Pe,Ye,De=P.isCompressedTexture?P.mipmaps[sa]:P.image;if(G!==null)ma=G.max.x-G.min.x,Qa=G.max.y-G.min.y,Ra=G.isBox3?G.max.z-G.min.z:1,qa=G.min.x,xa=G.min.y,Ca=G.isBox3?G.min.z:0;else{let ii=Math.pow(2,-D);ma=Math.floor(De.width*ii),Qa=Math.floor(De.height*ii),P.isDataArrayTexture?Ra=De.depth:P.isData3DTexture?Ra=Math.floor(De.depth*ii):Ra=1,qa=0,xa=0,Ca=0}x!==null?(he=x.x,Pe=x.y,Ye=x.z):(he=0,Pe=0,Ye=0);let Qe=Na.convert(H.format),va=Na.convert(H.type),xe;H.isData3DTexture?(wa.setTexture3D(H,0),xe=S.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(wa.setTexture2DArray(H,0),xe=S.TEXTURE_2D_ARRAY):(wa.setTexture2D(H,0),xe=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,H.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,H.unpackAlignment);let Me=S.getParameter(S.UNPACK_ROW_LENGTH),jt=S.getParameter(S.UNPACK_IMAGE_HEIGHT),Hr=S.getParameter(S.UNPACK_SKIP_PIXELS),kt=S.getParameter(S.UNPACK_SKIP_ROWS),xs=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,De.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,De.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,qa),S.pixelStorei(S.UNPACK_SKIP_ROWS,xa),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Ca);let je=P.isDataArrayTexture||P.isData3DTexture,ti=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let ii=Ma.get(P),Qt=Ma.get(H),gt=Ma.get(ii.__renderTarget),Wc=Ma.get(Qt.__renderTarget);ya.bindFramebuffer(S.READ_FRAMEBUFFER,gt.__webglFramebuffer),ya.bindFramebuffer(S.DRAW_FRAMEBUFFER,Wc.__webglFramebuffer);for(let kn=0;kn<Ra;kn++)je&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Ma.get(P).__webglTexture,D,Ca+kn),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Ma.get(H).__webglTexture,sa,Ye+kn)),S.blitFramebuffer(qa,xa,ma,Qa,he,Pe,ma,Qa,S.DEPTH_BUFFER_BIT,S.NEAREST);ya.bindFramebuffer(S.READ_FRAMEBUFFER,null),ya.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(D!==0||P.isRenderTargetTexture||Ma.has(P)){let ii=Ma.get(P),Qt=Ma.get(H);ya.bindFramebuffer(S.READ_FRAMEBUFFER,X1),ya.bindFramebuffer(S.DRAW_FRAMEBUFFER,W1);for(let gt=0;gt<Ra;gt++)je?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ii.__webglTexture,D,Ca+gt):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,ii.__webglTexture,D),ti?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Qt.__webglTexture,sa,Ye+gt):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Qt.__webglTexture,sa),D!==0?S.blitFramebuffer(qa,xa,ma,Qa,he,Pe,ma,Qa,S.COLOR_BUFFER_BIT,S.NEAREST):ti?S.copyTexSubImage3D(xe,sa,he,Pe,Ye+gt,qa,xa,ma,Qa):S.copyTexSubImage2D(xe,sa,he,Pe,qa,xa,ma,Qa);ya.bindFramebuffer(S.READ_FRAMEBUFFER,null),ya.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else ti?P.isDataTexture||P.isData3DTexture?S.texSubImage3D(xe,sa,he,Pe,Ye,ma,Qa,Ra,Qe,va,De.data):H.isCompressedArrayTexture?S.compressedTexSubImage3D(xe,sa,he,Pe,Ye,ma,Qa,Ra,Qe,De.data):S.texSubImage3D(xe,sa,he,Pe,Ye,ma,Qa,Ra,Qe,va,De):P.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,sa,he,Pe,ma,Qa,Qe,va,De.data):P.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,sa,he,Pe,De.width,De.height,Qe,De.data):S.texSubImage2D(S.TEXTURE_2D,sa,he,Pe,ma,Qa,Qe,va,De);S.pixelStorei(S.UNPACK_ROW_LENGTH,Me),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,jt),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Hr),S.pixelStorei(S.UNPACK_SKIP_ROWS,kt),S.pixelStorei(S.UNPACK_SKIP_IMAGES,xs),sa===0&&H.generateMipmaps&&S.generateMipmap(xe),ya.unbindTexture()},this.initRenderTarget=function(P){Ma.get(P).__webglFramebuffer===void 0&&wa.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?wa.setTextureCube(P,0):P.isData3DTexture?wa.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?wa.setTexture2DArray(P,0):wa.setTexture2D(P,0),ya.unbindTexture()},this.resetState=function(){N=0,V=0,K=null,ya.reset(),fa.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(a){this._outputColorSpace=a;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(a),e.unpackColorSpace=ce._getUnpackColorSpace()}};var P2=3*Za,V2=-6400,gI=P2+V2,vh=class{constructor(a){this.drive=a;this.local=Object.create(a),this.local.traffic=[]}origin=0;local;lastFleet=[];capture(){let a=this.drive,e=a.s-this.origin;if((e<V2-64||e>=gI+64)&&(this.origin=P2*Math.floor((a.s-V2)/P2)),!this.origin)return a;let t=this.local;t.s=a.s-this.origin,this.lastFleet!==a.traffic&&(this.lastFleet=a.traffic,t.traffic=a.traffic.map(i=>Object.create(i)));for(let i=0;i<t.traffic.length;i++)t.traffic[i].s=a.traffic[i].s-this.origin;return t}};var T2=.77,K2=1.258,Bh=.22,Sn=224,Es=9.81,HI=`
attribute vec4 pointSize, velocity, tint;
varying vec4 ink;
varying vec2 uv0;
void main(){
  vec4 p=viewMatrix*vec4(pointSize.xyz,1.);
  vec3 vel=mat3(viewMatrix)*velocity.xyz;
  float depth=max(.035,-p.z);
  vec2 along=vel.xy+vel.z*p.xy/depth;
  float len=length(along);
  vec2 axis=len>.001?along/len:vec2(0.,1.);
  float width=pointSize.w;
  float halfLength=width+min(velocity.w*len,depth*.058);
  p.xy+=axis*(position.y*halfLength)+vec2(axis.y,-axis.x)*(position.x*width);
  gl_Position=projectionMatrix*p;
  ink=tint;
  #ifdef SPRAY
    ink.a*=smoothstep(.55,1.85,depth);
    if(depth<.55)gl_Position=vec4(2.,2.,2.,1.);
  #endif
  uv0=position.xy;
}`,wI=`
varying vec4 ink;
varying vec2 uv0;
void main(){
  float radial=dot(uv0,uv0);
  float envelope=max(0.,1.-radial);
  float core=exp(-8.*uv0.x*uv0.x)*(.86+.14*uv0.y);
  gl_FragColor=vec4(ink.rgb*ink.a*envelope*(.15+core),1.);
}`,CI=`
varying vec4 ink;
varying vec2 uv0;
void main(){
  float envelope=max(0.,1.-dot(uv0,uv0));
  gl_FragColor=vec4(ink.rgb,ink.a*envelope*envelope);
}`,Lh=class{mesh;site;motion;color;constructor(a,e){let t=new ai;t.setAttribute("position",new Aa([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let i=r=>{let s=new tt(new Float32Array(a*4),4).setUsage(Ve);return t.setAttribute(r,s),s};this.site=i("pointSize"),this.motion=i("velocity"),this.color=i("tint"),this.mesh=new Ua(t,new Ba({depthWrite:!1,transparent:!0,blending:e?Et:an,defines:e?{}:{SPRAY:1},vertexShader:HI,fragmentShader:e?wI:CI})),this.mesh.name=e?"Metal sparks":"Tyre spray",this.mesh.renderOrder=e?12:8,this.finish(0)}finish(a){this.mesh.visible=a>0,this.mesh.geometry.instanceCount=a,a>0&&(this.site.needsUpdate=this.color.needsUpdate=this.motion.needsUpdate=!0)}},Q2=320,F2=class{batch=new Lh(Q2,!0);pool=Array.from({length:Q2},()=>({born:0,life:0,s:0,x:0,y:0,forward:0,across:0,up:0,radius:0,power:0,exposure:0}));cursor=0;random=ne(493051);reset(){this.random=ne(493051),this.cursor=0;for(let a of this.pool)a.life=0;this.batch.finish(0)}shiftOrigin(a){for(let e of this.pool)e.life>0&&(e.s-=a)}impact(a,e,t){let i=a.hitSide,r=this.random,s=i<0?Xe:ve,o=i!==0&&Math.abs(a.offset-s)<1.04,f=Math.abs(a.speed),h=Math.sign(a.speed||1),c=k(e);if(c<=0)return;let l=Math.floor((o?28:5)+(o?100:28)*c),d=l+(o?Math.round(9+22*c):0);for(let u=0;u<d;u++){let m=this.pool[this.cursor];this.cursor=(this.cursor+1)%Q2;let I=i||Math.sign(r()-.5),M=u>=l,p=!M&&o&&r()<.47,R=o?r()**2*(p?.074:.099):0,y=r()<.48,$=r(),N=o?(M?.95:p?-2.31:1.9)+R*f*.82-r()*.35:2.42;m.born=a.elapsed+R,m.life=(y?.12:.29)+r()*(y?.21:.43),m.s=a.s-t+h*N,m.x=o?s-i*(.045+.024*r()):a.offset+I*(.67+.35*r())+Math.sin(a.yaw)*N,m.y=o?(i<0?.629:.76)+r()*.119:.39+r()*.24,m.forward=h*(p?f*(.11+.48*r())-r()*6.4:f*(.28+.74*r())+r()*3.8),m.across=I*(o?-.05-r()**2*(p?4.3:1.85):1.1+r()*3.8),m.up=M?3.1+$*(1.2+4.85*c):($-.5)*(6.5+5.8*c)+(p?-.9:o?1.73:.25),m.radius=(y?.0027:.0052)*(.74+r()*.88)*(p?1.46:M?.73:1),m.power=(y?3.1:7.18)*(.45+c)*(.46+r()*.85),m.exposure=y?.00165:p?.0051:M?.00193:.00375}}update(a){let e=this.batch,t=se(a.s,a.offset),i=a.yaw-t.yaw,r=Math.sin(i),s=Math.cos(i),o=0;for(let f of this.pool){if(f.life===0)continue;let h=a.elapsed-f.born;if(h<0)continue;if(h>=f.life){f.life=0;continue}let c=Math.sqrt(f.up*f.up+2*Es*f.y),l=(c+f.up)/Es,d=h>l,u=d?h-l:h,m=d?.38*c:f.up,I=(d?0:f.y)+(m-.5*Es*u)*u;if(I<0){f.life=0;continue}let M=d?l+u*.64:h,p=se(f.s+f.forward*M,f.x+f.across*M,I+.006),R=(p.x-t.x)*s+(p.z-t.z)*r,y=(p.x-t.x)*r-(p.z-t.z)*s;if(Math.abs(y)<2.31&&Math.abs(R)<.91)continue;let $=(d?.64:1)*f.forward,U=$*p.sin+f.across*p.cos-a.speed*r,N=-$*p.cos+f.across*p.sin+a.speed*s,V=1-h/f.life,K=V*V*f.power*(d?.63:1);e.site.setXYZW(o,p.x,p.y,p.z,f.radius),e.motion.setXYZW(o,U,m-Es*u,N,f.exposure),e.color.setXYZW(o++,1,.047+.46*V*V,.003+.091*V**4,K)}e.finish(o)}},DI=`
attribute vec4 stamp;
varying vec4 v;
void main(){
  v=stamp;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,vI=`
varying vec4 v;
uniform float daylight;
void main(){
  float a=abs(v.x);
  float grit=sin(v.y*43.+5.*v.x)*sin(v.y*16.+v.x*8.);
  float width=a+.04*grit;
  float edges=smoothstep(.72,.87,width);
  float mask=1.-smoothstep(.83,1.,width);
  // Longitudinal grooves and diagonal shoulder slots. Fade subpixel details.
  float ribs=1.-smoothstep(.015,.059,abs(abs(a-.395)-.202));
  float shoulder=smoothstep(.45,.69,a)*(1.-smoothstep(.09,.24,abs(fract(9.*v.y-.59*a)-.5)));
  float relief=max(ribs,shoulder)*(1.-smoothstep(.01,.062,fwidth(v.y)));
  float alpha=mask*v.z*(1.-.47*relief)*(.94+.06*grit);
  vec3 ridge=vec3(.62,.76,.86)*(.42+1.37*daylight);
  vec3 rubber=vec3(.005,.006,.008)*(.43+daylight);
  vec3 compressed=mix(rubber,ridge,edges*(.13+.87*v.w));
  gl_FragColor=vec4(compressed,alpha);
}`,S2=class{geometry=new ee;points=new re(new Float32Array(Sn*4*3),3).setUsage(Ve);stamp=new re(new Float32Array(Sn*4*4),4).setUsage(Ve);sun={value:0};mesh=new Ua(this.geometry,new Ba({uniforms:{daylight:this.sun},vertexShader:DI,fragmentShader:vI,transparent:!0,depthWrite:!1,side:_a,forceSinglePass:!0}));constructor(){let a=[];for(let e=0;e<Sn-1;e++)for(let t of[4*e,4*e+2])a.push(t,t+1,t+4,t+4,t+1,t+5);this.geometry.setAttribute("position",this.points),this.geometry.setAttribute("stamp",this.stamp),this.geometry.setIndex(a),this.mesh.name="Contact prints",this.mesh.renderOrder=6,this.mesh.visible=!1}write(a,e,t){let i=Math.max(e.snow*.73,e.wet*.51,e.slip*.32),r=1.29+3.1*e.snow+1.95*e.slip,s=1-aa(r*.46,r,t),o=.149+.017*e.snow+.028*e.slip;for(let f=0;f<4;f++){let h=2*(f%2)-1,c=(f<2?-T2:T2)+h*o;this.points.setXYZ(a*4+f,e.x+c*e.cos,e.y+e.camber*c+.005,e.z+c*e.sin),this.stamp.setXYZW(a*4+f,h,e.travel,i*s,e.snow)}return s*i>.005}finish(a,e){this.sun.value=e,this.mesh.visible=a>1,this.geometry.setDrawRange(0,Math.max(0,a-1)*12),a>1&&(this.points.needsUpdate=this.stamp.needsUpdate=!0)}},f3=8,h3=42,qh=class{group=new ue;sparks=new F2;spray=new Lh(h3*2*f3,!1);prints=new S2;route=Array.from({length:Sn},()=>({x:0,y:0,z:0,cos:1,sin:0,camber:0,at:0,travel:0,wet:0,snow:0,speed:0,slip:0,seed:0}));seeds=Float32Array.from({length:8192},ne(89725));head=0;count=0;lastTime=-1;s=0;offset=0;yaw=0;distance=0;gap=0;constructor(){this.group.name="Tyres and collisions",this.group.layers.set(1);for(let a of[this.sparks.batch.mesh,this.spray.mesh,this.prints.mesh])a.layers.set(1),a.frustumCulled=!1,this.group.add(a)}reset(){this.head=this.count=this.distance=this.gap=0,this.lastTime=-1,this.sparks.reset(),this.spray.finish(0),this.prints.finish(0,0)}shiftOrigin(a){this.s-=a;for(let e of this.route)e.z+=a;this.sparks.shiftOrigin(a)}impact(a,e,t=0){a.elapsed<this.lastTime&&this.reset(),this.sparks.impact(a,e,t)}record(a,e,t,i,r){if(!t)this.count=this.gap=0;else{let s=1-i,o=Math.abs(a.speed),f=aa(.17,.89,a.slip),h=this.count===0?r:Bh-this.gap;for(let c=h;c<=r;c+=Bh){let l=r>0?c/r:1,d=se(de(this.s,a.s,l),de(this.offset,a.offset,l)),u=de(this.yaw,a.yaw,l),m=u-d.yaw,I=this.route[this.head];this.head=(this.head+1)%Sn,this.count=Math.min(this.count+1,Sn),I.cos=Math.cos(m),I.sin=Math.sin(m),I.x=d.x-I.sin*K2,I.y=d.y-Math.tan(d.pitch)*K2*Math.cos(u),I.camber=-Math.tan(d.pitch)*Math.sin(u),I.z=d.z+I.cos*K2,I.at=de(this.lastTime,a.elapsed,l),I.travel=this.distance+c,I.seed=Math.round(I.travel/Bh)*97&8191,I.snow=e.snow*s,I.wet=e.wet*s,I.speed=o,I.slip=f}this.gap=r<h?this.gap+r:(r-h)%Bh,this.distance+=r}this.lastTime=a.elapsed,this.s=a.s,this.offset=a.offset,this.yaw=a.yaw}plume(a,e,t,i,r){if(e>.53||t.speed<=1)return r;let s=a.speed,o=a.snow,f=a.slip*(1-a.wet),h=aa(3,29,s)*Math.max(a.wet,o,f*.51);if(h<.012)return r;let c=this.distance-a.travel,l=(1-aa(3.75,7.3,c))*(1-aa(.22,.53,e)),d=h*l*aa(.025,.26,c);if(d<.01)return r;let u=this.spray,m=this.seeds,I=a.seed,M=(.105+t.brake*.41)*(1-aa(1.4,4.4,c));for(let p=-1;p<=1;p+=2)for(let R=0;R<f3;R++){let y=R===0;if(!y&&Math.max(a.wet,o)<.01)continue;let $=m[I++&8191],U=m[I++&8191],N=m[I++&8191],V=m[I++&8191],K=p*((U-.24)*(.28+c*.32)+.06*c),b=p*T2+K,J=.13+N*.24+c*(.12-$*.33),T=y?(.13+c*(.064+$*.091))*(1+.39*o):.032+c*(.071+.31*$)-.5*Es*e*e;if(T<=.009)continue;let w=y?(.25+.13*c)*(.81+.31*N+.17*o):(.0036+.0075*V)*(1+.69*o),C=d*(y?.115+.053*o:.34+.51*V),L=(.19+.88*i+.15*o)*(.73+N*.41)*(y?1:2.6);u.site.setXYZW(r,a.x+b*a.cos-J*a.sin,a.y+a.camber*b+T,a.z+b*a.sin+J*a.cos,w);let A=p*(.6+U*3.51);u.motion.setXYZW(r,-a.sin*s+a.cos*A,$*4.5-Es*e,a.cos*s+a.sin*A,y?.0078:.0029-.0019*o),u.color.setXYZW(r++,.71*L+M,.838*L+M*.17,L+M*.065,C)}return r}update(a,e,t,i,r){let s=this.lastTime<0?0:Math.hypot(e.s-this.s,e.offset-this.offset);(e.elapsed<this.lastTime||s>Math.max(9,a*90))&&(this.reset(),s=0),this.sparks.update(e),this.record(e,t,i,r,s);let o=0,f=0,h=(t.daylight+t.flash)*(1-r)+r*.14;for(let c=0;c<this.count;c++){let l=this.route[(this.head+Sn-1-c)%Sn],d=e.elapsed-l.at;if(d>6.39)break;this.prints.write(c,l,d)&&(f=c+1),c<h3&&(o=this.plume(l,d,e,h,o))}this.prints.finish(f,h),this.spray.finish(o)}dispose(){for(let a of[this.sparks.batch.mesh,this.spray.mesh,this.prints.mesh])a.geometry.dispose(),a.material.dispose();this.group.clear()}};function g2(n,a){if(a===a2)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(a===$s||a===Eo){let e=n.getIndex();if(e===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let f=0;f<o.count;f++)s.push(f);n.setIndex(s),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let t=e.count-2,i=[];if(a===$s)for(let s=1;s<=t;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<t;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));i.length/3!==t&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",a),n}var Hn=class extends Hi{constructor(a){super(a),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new L2(e)}),this.register(function(e){return new q2(e)}),this.register(function(e){return new Z2(e)}),this.register(function(e){return new X2(e)}),this.register(function(e){return new W2(e)}),this.register(function(e){return new G2(e)}),this.register(function(e){return new x2(e)}),this.register(function(e){return new j2(e)}),this.register(function(e){return new k2(e)}),this.register(function(e){return new B2(e)}),this.register(function(e){return new _2(e)}),this.register(function(e){return new A2(e)}),this.register(function(e){return new Y2(e)}),this.register(function(e){return new O2(e)}),this.register(function(e){return new D2(e)}),this.register(function(e){return new z2(e)}),this.register(function(e){return new a0(e)})}load(a,e,t,i){let r=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let h=cn.extractUrlBase(a);s=cn.resolveURL(h,this.path)}else s=cn.extractUrlBase(a);this.manager.itemStart(a);let o=function(h){i?i(h):console.error(h),r.manager.itemError(a),r.manager.itemEnd(a)},f=new ms(this.manager);f.setPath(this.path),f.setResponseType("arraybuffer"),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(a,function(h){try{r.parse(h,s,function(c){e(c),r.manager.itemEnd(a)},o)}catch(c){o(c)}},t,o)}setDRACOLoader(a){return this.dracoLoader=a,this}setKTX2Loader(a){return this.ktx2Loader=a,this}setMeshoptDecoder(a){return this.meshoptDecoder=a,this}register(a){return this.pluginCallbacks.indexOf(a)===-1&&this.pluginCallbacks.push(a),this}unregister(a){return this.pluginCallbacks.indexOf(a)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(a),1),this}parse(a,e,t,i){let r,s={},o={},f=new TextDecoder;if(typeof a=="string")r=JSON.parse(a);else if(a instanceof ArrayBuffer)if(f.decode(new Uint8Array(a,0,4))===m3){try{s[fe.KHR_BINARY_GLTF]=new e0(a)}catch(l){i&&i(l);return}r=JSON.parse(s[fe.KHR_BINARY_GLTF].content)}else r=JSON.parse(f.decode(a));else r=a;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new f0(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let l=this.pluginCallbacks[c](h);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[l.name]=l,s[l.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){let l=r.extensionsUsed[c],d=r.extensionsRequired||[];switch(l){case fe.KHR_MATERIALS_UNLIT:s[l]=new v2;break;case fe.KHR_DRACO_MESH_COMPRESSION:s[l]=new t0(r,this.dracoLoader);break;case fe.KHR_TEXTURE_TRANSFORM:s[l]=new i0;break;case fe.KHR_MESH_QUANTIZATION:s[l]=new n0;break;default:d.indexOf(l)>=0&&o[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}h.setExtensions(s),h.setPlugins(o),h.parse(t,i)}parseAsync(a,e){let t=this;return new Promise(function(i,r){t.parse(a,e,i,r)})}};function BI(){let n={};return{get:function(a){return n[a]},add:function(a,e){n[a]=e},remove:function(a){delete n[a]},removeAll:function(){n={}}}}var fe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},D2=class{constructor(a){this.parser=a,this.name=fe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let a=this.parser,e=this.parser.json.nodes||[];for(let t=0,i=e.length;t<i;t++){let r=e[t];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&a._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(a){let e=this.parser,t="light:"+a,i=e.cache.get(t);if(i)return i;let r=e.json,f=((r.extensions&&r.extensions[this.name]||{}).lights||[])[a],h,c=new ca(16777215);f.color!==void 0&&c.setRGB(f.color[0],f.color[1],f.color[2],pt);let l=f.range!==void 0?f.range:0;switch(f.type){case"directional":h=new ri(c),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Qn(c),h.distance=l;break;case"spot":h=new hn(c),h.distance=l,f.spot=f.spot||{},f.spot.innerConeAngle=f.spot.innerConeAngle!==void 0?f.spot.innerConeAngle:0,f.spot.outerConeAngle=f.spot.outerConeAngle!==void 0?f.spot.outerConeAngle:Math.PI/4,h.angle=f.spot.outerConeAngle,h.penumbra=1-f.spot.innerConeAngle/f.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+f.type)}return h.position.set(0,0,0),Bi(h,f),f.intensity!==void 0&&(h.intensity=f.intensity),h.name=e.createUniqueName(f.name||"light_"+a),i=Promise.resolve(h),e.cache.add(t,i),i}getDependency(a,e){if(a==="light")return this._loadLight(e)}createNodeAttachment(a){let e=this,t=this.parser,r=t.json.nodes[a],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(f){return t._getNodeRef(e.cache,o,f)})}},v2=class{constructor(){this.name=fe.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(a,e,t){let i=[];a.color=new ca(1,1,1),a.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let s=r.baseColorFactor;a.color.setRGB(s[0],s[1],s[2],pt),a.opacity=s[3]}r.baseColorTexture!==void 0&&i.push(t.assignTexture(a,"map",r.baseColorTexture,ye))}return Promise.all(i)}},B2=class{constructor(a){this.parser=a,this.name=fe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(a,e){let i=this.parser.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},L2=class{constructor(a){this.parser=a,this.name=fe.KHR_MATERIALS_CLEARCOAT}getMaterialType(a){let t=this.parser.json.materials[a];return!t.extensions||!t.extensions[this.name]?null:ot}extendMaterialParams(a,e){let t=this.parser,i=t.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];if(s.clearcoatFactor!==void 0&&(e.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&r.push(t.assignTexture(e,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&r.push(t.assignTexture(e,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(r.push(t.assignTexture(e,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Da(o,o)}return Promise.all(r)}},q2=class{constructor(a){this.parser=a,this.name=fe.KHR_MATERIALS_DISPERSION}getMaterialType(a){let t=this.parser.json.materials[a];return!t.extensions||!t.extensions[this.name]?null:ot}extendMaterialParams(a,e){let i=this.parser.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},A2=class{constructor(a){this.parser=a,this.name=fe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(a){let t=this.parser.json.materials[a];return!t.extensions||!t.extensions[this.name]?null:ot}extendMaterialParams(a,e){let t=this.parser,i=t.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];return s.iridescenceFactor!==void 0&&(e.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&r.push(t.assignTexture(e,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(e.iridescenceIOR=s.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&r.push(t.assignTexture(e,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(r)}},G2=class{constructor(a){this.parser=a,this.name=fe.KHR_MATERIALS_SHEEN}getMaterialType(a){let t=this.parser.json.materials[a];return!t.extensions||!t.extensions[this.name]?null:ot}extendMaterialParams(a,e){let t=this.parser,i=t.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new ca(0,0,0),e.sheenRoughness=0,e.sheen=1;let s=i.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],pt)}return s.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&r.push(t.assignTexture(e,"sheenColorMap",s.sheenColorTexture,ye)),s.sheenRoughnessTexture!==void 0&&r.push(t.assignTexture(e,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(r)}},x2=class{constructor(a){this.parser=a,this.name=fe.KHR_MATERIALS_TRANSMISSION}getMaterialType(a){let t=this.parser.json.materials[a];return!t.extensions||!t.extensions[this.name]?null:ot}extendMaterialParams(a,e){let t=this.parser,i=t.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];return s.transmissionFactor!==void 0&&(e.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&r.push(t.assignTexture(e,"transmissionMap",s.transmissionTexture)),Promise.all(r)}},j2=class{constructor(a){this.parser=a,this.name=fe.KHR_MATERIALS_VOLUME}getMaterialType(a){let t=this.parser.json.materials[a];return!t.extensions||!t.extensions[this.name]?null:ot}extendMaterialParams(a,e){let t=this.parser,i=t.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];e.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&r.push(t.assignTexture(e,"thicknessMap",s.thicknessTexture)),e.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return e.attenuationColor=new ca().setRGB(o[0],o[1],o[2],pt),Promise.all(r)}},k2=class{constructor(a){this.parser=a,this.name=fe.KHR_MATERIALS_IOR}getMaterialType(a){let t=this.parser.json.materials[a];return!t.extensions||!t.extensions[this.name]?null:ot}extendMaterialParams(a,e){let i=this.parser.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},_2=class{constructor(a){this.parser=a,this.name=fe.KHR_MATERIALS_SPECULAR}getMaterialType(a){let t=this.parser.json.materials[a];return!t.extensions||!t.extensions[this.name]?null:ot}extendMaterialParams(a,e){let t=this.parser,i=t.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];e.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&r.push(t.assignTexture(e,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return e.specularColor=new ca().setRGB(o[0],o[1],o[2],pt),s.specularColorTexture!==void 0&&r.push(t.assignTexture(e,"specularColorMap",s.specularColorTexture,ye)),Promise.all(r)}},O2=class{constructor(a){this.parser=a,this.name=fe.EXT_MATERIALS_BUMP}getMaterialType(a){let t=this.parser.json.materials[a];return!t.extensions||!t.extensions[this.name]?null:ot}extendMaterialParams(a,e){let t=this.parser,i=t.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];return e.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&r.push(t.assignTexture(e,"bumpMap",s.bumpTexture)),Promise.all(r)}},Y2=class{constructor(a){this.parser=a,this.name=fe.KHR_MATERIALS_ANISOTROPY}getMaterialType(a){let t=this.parser.json.materials[a];return!t.extensions||!t.extensions[this.name]?null:ot}extendMaterialParams(a,e){let t=this.parser,i=t.json.materials[a];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];return s.anisotropyStrength!==void 0&&(e.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(e.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&r.push(t.assignTexture(e,"anisotropyMap",s.anisotropyTexture)),Promise.all(r)}},Z2=class{constructor(a){this.parser=a,this.name=fe.KHR_TEXTURE_BASISU}loadTexture(a){let e=this.parser,t=e.json,i=t.textures[a];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],s=e.options.ktx2Loader;if(!s){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(a,r.source,s)}},X2=class{constructor(a){this.parser=a,this.name=fe.EXT_TEXTURE_WEBP}loadTexture(a){let e=this.name,t=this.parser,i=t.json,r=i.textures[a];if(!r.extensions||!r.extensions[e])return null;let s=r.extensions[e],o=i.images[s.source],f=t.textureLoader;if(o.uri){let h=t.options.manager.getHandler(o.uri);h!==null&&(f=h)}return t.loadTextureImage(a,s.source,f)}},W2=class{constructor(a){this.parser=a,this.name=fe.EXT_TEXTURE_AVIF}loadTexture(a){let e=this.name,t=this.parser,i=t.json,r=i.textures[a];if(!r.extensions||!r.extensions[e])return null;let s=r.extensions[e],o=i.images[s.source],f=t.textureLoader;if(o.uri){let h=t.options.manager.getHandler(o.uri);h!==null&&(f=h)}return t.loadTextureImage(a,s.source,f)}},z2=class{constructor(a){this.name=fe.EXT_MESHOPT_COMPRESSION,this.parser=a}loadBufferView(a){let e=this.parser.json,t=e.bufferViews[a];if(t.extensions&&t.extensions[this.name]){let i=t.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let f=i.byteOffset||0,h=i.byteLength||0,c=i.count,l=i.byteStride,d=new Uint8Array(o,f,h);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(c,l,d,i.mode,i.filter).then(function(u){return u.buffer}):s.ready.then(function(){let u=new ArrayBuffer(c*l);return s.decodeGltfBuffer(new Uint8Array(u),c,l,d,i.mode,i.filter),u})})}else return null}},a0=class{constructor(a){this.name=fe.EXT_MESH_GPU_INSTANCING,this.parser=a}createNodeMesh(a){let e=this.parser.json,t=e.nodes[a];if(!t.extensions||!t.extensions[this.name]||t.mesh===void 0)return null;let i=e.meshes[t.mesh];for(let h of i.primitives)if(h.mode!==oi.TRIANGLES&&h.mode!==oi.TRIANGLE_STRIP&&h.mode!==oi.TRIANGLE_FAN&&h.mode!==void 0)return null;let s=t.extensions[this.name].attributes,o=[],f={};for(let h in s)o.push(this.parser.getDependency("accessor",s[h]).then(c=>(f[h]=c,f[h])));return o.length<1?null:(o.push(this.parser.createNodeMesh(a)),Promise.all(o).then(h=>{let c=h.pop(),l=c.isGroup?c.children:[c],d=h[0].count,u=[];for(let m of l){let I=new Ia,M=new F,p=new Mt,R=new F(1,1,1),y=new Ti(m.geometry,m.material,d);for(let $=0;$<d;$++)f.TRANSLATION&&M.fromBufferAttribute(f.TRANSLATION,$),f.ROTATION&&p.fromBufferAttribute(f.ROTATION,$),f.SCALE&&R.fromBufferAttribute(f.SCALE,$),y.setMatrixAt($,I.compose(M,p,R));for(let $ in f)if($==="_COLOR_0"){let U=f[$];y.instanceColor=new tt(U.array,U.itemSize,U.normalized)}else $!=="TRANSLATION"&&$!=="ROTATION"&&$!=="SCALE"&&m.geometry.setAttribute($,f[$]);Ae.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),u.push(y)}return c.isGroup?(c.clear(),c.add(...u),c):u[0]}))}},m3="glTF",Po=12,c3={JSON:1313821514,BIN:5130562},e0=class{constructor(a){this.name=fe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(a,0,Po),t=new TextDecoder;if(this.header={magic:t.decode(new Uint8Array(a.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==m3)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Po,r=new DataView(a,Po),s=0;for(;s<i;){let o=r.getUint32(s,!0);s+=4;let f=r.getUint32(s,!0);if(s+=4,f===c3.JSON){let h=new Uint8Array(a,Po+s,o);this.content=t.decode(h)}else if(f===c3.BIN){let h=Po+s;this.body=a.slice(h,h+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},t0=class{constructor(a,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=fe.KHR_DRACO_MESH_COMPRESSION,this.json=a,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(a,e){let t=this.json,i=this.dracoLoader,r=a.extensions[this.name].bufferView,s=a.extensions[this.name].attributes,o={},f={},h={};for(let c in s){let l=s0[c]||c.toLowerCase();o[l]=s[c]}for(let c in a.attributes){let l=s0[c]||c.toLowerCase();if(s[c]!==void 0){let d=t.accessors[a.attributes[c]],u=Js[d.componentType];h[l]=u.name,f[l]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(c){return new Promise(function(l,d){i.decodeDracoFile(c,function(u){for(let m in u.attributes){let I=u.attributes[m],M=f[m];M!==void 0&&(I.normalized=M)}l(u)},o,h,pt,d)})})}},i0=class{constructor(){this.name=fe.KHR_TEXTURE_TRANSFORM}extendTexture(a,e){return(e.texCoord===void 0||e.texCoord===a.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(a=a.clone(),e.texCoord!==void 0&&(a.channel=e.texCoord),e.offset!==void 0&&a.offset.fromArray(e.offset),e.rotation!==void 0&&(a.rotation=e.rotation),e.scale!==void 0&&a.repeat.fromArray(e.scale),a.needsUpdate=!0),a}},n0=class{constructor(){this.name=fe.KHR_MESH_QUANTIZATION}},Ah=class extends sn{constructor(a,e,t,i){super(a,e,t,i)}copySampleValue_(a){let e=this.resultBuffer,t=this.sampleValues,i=this.valueSize,r=a*i*3+i;for(let s=0;s!==i;s++)e[s]=t[r+s];return e}interpolate_(a,e,t,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=o*2,h=o*3,c=i-e,l=(t-e)/c,d=l*l,u=d*l,m=a*h,I=m-h,M=-2*u+3*d,p=u-d,R=1-M,y=p-d+l;for(let $=0;$!==o;$++){let U=s[I+$+o],N=s[I+$+f]*c,V=s[m+$+o],K=s[m+$]*c;r[$]=R*U+y*N+M*V+p*K}return r}},LI=new Mt,r0=class extends Ah{interpolate_(a,e,t,i){let r=super.interpolate_(a,e,t,i);return LI.fromArray(r).normalize().toArray(r),r}},oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},l3={9728:mt,9729:Xa,9984:Wf,9985:ps,9986:pr,9987:Ie},d3={33071:Vi,33648:is,10497:ge},H2={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},s0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qI={CUBICSPLINE:void 0,LINEAR:tr,STEP:er},w2={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function AI(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Le({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ut})),n.DefaultMaterial}function Ur(n,a,e){for(let t in e.extensions)n[t]===void 0&&(a.userData.gltfExtensions=a.userData.gltfExtensions||{},a.userData.gltfExtensions[t]=e.extensions[t])}function Bi(n,a){a.extras!==void 0&&(typeof a.extras=="object"?Object.assign(n.userData,a.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+a.extras))}function GI(n,a,e){let t=!1,i=!1,r=!1;for(let h=0,c=a.length;h<c;h++){let l=a[h];if(l.POSITION!==void 0&&(t=!0),l.NORMAL!==void 0&&(i=!0),l.COLOR_0!==void 0&&(r=!0),t&&i&&r)break}if(!t&&!i&&!r)return Promise.resolve(n);let s=[],o=[],f=[];for(let h=0,c=a.length;h<c;h++){let l=a[h];if(t){let d=l.POSITION!==void 0?e.getDependency("accessor",l.POSITION):n.attributes.position;s.push(d)}if(i){let d=l.NORMAL!==void 0?e.getDependency("accessor",l.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=l.COLOR_0!==void 0?e.getDependency("accessor",l.COLOR_0):n.attributes.color;f.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(f)]).then(function(h){let c=h[0],l=h[1],d=h[2];return t&&(n.morphAttributes.position=c),i&&(n.morphAttributes.normal=l),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function xI(n,a){if(n.updateMorphTargets(),a.weights!==void 0)for(let e=0,t=a.weights.length;e<t;e++)n.morphTargetInfluences[e]=a.weights[e];if(a.extras&&Array.isArray(a.extras.targetNames)){let e=a.extras.targetNames;if(n.morphTargetInfluences.length===e.length){n.morphTargetDictionary={};for(let t=0,i=e.length;t<i;t++)n.morphTargetDictionary[e[t]]=t}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jI(n){let a,e=n.extensions&&n.extensions[fe.KHR_DRACO_MESH_COMPRESSION];if(e?a="draco:"+e.bufferView+":"+e.indices+":"+C2(e.attributes):a=n.indices+":"+C2(n.attributes)+":"+n.mode,n.targets!==void 0)for(let t=0,i=n.targets.length;t<i;t++)a+=":"+C2(n.targets[t]);return a}function C2(n){let a="",e=Object.keys(n).sort();for(let t=0,i=e.length;t<i;t++)a+=e[t]+":"+n[e[t]]+";";return a}function o0(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kI(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var _I=new Ia,f0=class{constructor(a={},e={}){this.json=a,this.extensions={},this.plugins={},this.options=e,this.cache=new BI,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let t=!1,i=-1,r=!1,s=-1;if(typeof navigator<"u"){let o=navigator.userAgent;t=/^((?!chrome|android).)*safari/i.test(o)===!0;let f=o.match(/Version\/(\d+)/);i=t&&f?parseInt(f[1],10):-1,r=o.indexOf("Firefox")>-1,s=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||t&&i<17||r&&s<98?this.textureLoader=new hr(this.options.manager):this.textureLoader=new Io(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ms(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(a){this.extensions=a}setPlugins(a){this.plugins=a}parse(a,e){let t=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([t.getDependencies("scene"),t.getDependencies("animation"),t.getDependencies("camera")])}).then(function(s){let o={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:t,userData:{}};return Ur(r,o,i),Bi(o,i),Promise.all(t._invokeAll(function(f){return f.afterRoot&&f.afterRoot(o)})).then(function(){for(let f of o.scenes)f.updateMatrixWorld();a(o)})}).catch(e)}_markDefs(){let a=this.json.nodes||[],e=this.json.skins||[],t=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let s=e[i].joints;for(let o=0,f=s.length;o<f;o++)a[s[o]].isBone=!0}for(let i=0,r=a.length;i<r;i++){let s=a[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(t[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(a,e){e!==void 0&&(a.refs[e]===void 0&&(a.refs[e]=a.uses[e]=0),a.refs[e]++)}_getNodeRef(a,e,t){if(a.refs[e]<=1)return t;let i=t.clone(),r=(s,o)=>{let f=this.associations.get(s);f!=null&&this.associations.set(o,f);for(let[h,c]of s.children.entries())r(c,o.children[h])};return r(t,i),i.name+="_instance_"+a.uses[e]++,i}_invokeOne(a){let e=Object.values(this.plugins);e.push(this);for(let t=0;t<e.length;t++){let i=a(e[t]);if(i)return i}return null}_invokeAll(a){let e=Object.values(this.plugins);e.unshift(this);let t=[];for(let i=0;i<e.length;i++){let r=a(e[i]);r&&t.push(r)}return t}getDependency(a,e){let t=a+":"+e,i=this.cache.get(t);if(!i){switch(a){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(a,e)}),!i)throw new Error("Unknown type: "+a);break}this.cache.add(t,i)}return i}getDependencies(a){let e=this.cache.get(a);if(!e){let t=this,i=this.json[a+(a==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,s){return t.getDependency(a,s)})),this.cache.add(a,e)}return e}loadBuffer(a){let e=this.json.buffers[a],t=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&a===0)return Promise.resolve(this.extensions[fe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,s){t.load(cn.resolveURL(e.uri,i.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(a){let e=this.json.bufferViews[a];return this.getDependency("buffer",e.buffer).then(function(t){let i=e.byteLength||0,r=e.byteOffset||0;return t.slice(r,r+i)})}loadAccessor(a){let e=this,t=this.json,i=this.json.accessors[a];if(i.bufferView===void 0&&i.sparse===void 0){let s=H2[i.type],o=Js[i.componentType],f=i.normalized===!0,h=new o(i.count*s);return Promise.resolve(new re(h,s,f))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(s){let o=s[0],f=H2[i.type],h=Js[i.componentType],c=h.BYTES_PER_ELEMENT,l=c*f,d=i.byteOffset||0,u=i.bufferView!==void 0?t.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,I,M;if(u&&u!==l){let p=Math.floor(d/u),R="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=e.cache.get(R);y||(I=new h(o,p*u,i.count*u/c),y=new tn(I,u/c),e.cache.add(R,y)),M=new Ft(y,f,d%u/c,m)}else o===null?I=new h(i.count*f):I=new h(o,d,i.count*f),M=new re(I,f,m);if(i.sparse!==void 0){let p=H2.SCALAR,R=Js[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,$=i.sparse.values.byteOffset||0,U=new R(s[1],y,i.sparse.count*p),N=new h(s[2],$,i.sparse.count*f);o!==null&&(M=new re(M.array.slice(),M.itemSize,M.normalized)),M.normalized=!1;for(let V=0,K=U.length;V<K;V++){let b=U[V];if(M.setX(b,N[V*f]),f>=2&&M.setY(b,N[V*f+1]),f>=3&&M.setZ(b,N[V*f+2]),f>=4&&M.setW(b,N[V*f+3]),f>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=m}return M})}loadTexture(a){let e=this.json,t=this.options,r=e.textures[a].source,s=e.images[r],o=this.textureLoader;if(s.uri){let f=t.manager.getHandler(s.uri);f!==null&&(o=f)}return this.loadTextureImage(a,r,o)}loadTextureImage(a,e,t){let i=this,r=this.json,s=r.textures[a],o=r.images[e],f=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[f])return this.textureCache[f];let h=this.loadImageSource(e,t).then(function(c){c.flipY=!1,c.name=s.name||o.name||"",c.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(c.name=o.uri);let d=(r.samplers||{})[s.sampler]||{};return c.magFilter=l3[d.magFilter]||Xa,c.minFilter=l3[d.minFilter]||Ie,c.wrapS=d3[d.wrapS]||ge,c.wrapT=d3[d.wrapT]||ge,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==mt&&c.minFilter!==Xa,i.associations.set(c,{textures:a}),c}).catch(function(){return null});return this.textureCache[f]=h,h}loadImageSource(a,e){let t=this,i=this.json,r=this.options;if(this.sourceCache[a]!==void 0)return this.sourceCache[a].then(l=>l.clone());let s=i.images[a],o=self.URL||self.webkitURL,f=s.uri||"",h=!1;if(s.bufferView!==void 0)f=t.getDependency("bufferView",s.bufferView).then(function(l){h=!0;let d=new Blob([l],{type:s.mimeType});return f=o.createObjectURL(d),f});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+a+" is missing URI and bufferView");let c=Promise.resolve(f).then(function(l){return new Promise(function(d,u){let m=d;e.isImageBitmapLoader===!0&&(m=function(I){let M=new et(I);M.needsUpdate=!0,d(M)}),e.load(cn.resolveURL(l,r.path),m,void 0,u)})}).then(function(l){return h===!0&&o.revokeObjectURL(f),Bi(l,s),l.userData.mimeType=s.mimeType||kI(s.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",f),l});return this.sourceCache[a]=c,c}assignTexture(a,e,t,i){let r=this;return this.getDependency("texture",t.index).then(function(s){if(!s)return null;if(t.texCoord!==void 0&&t.texCoord>0&&(s=s.clone(),s.channel=t.texCoord),r.extensions[fe.KHR_TEXTURE_TRANSFORM]){let o=t.extensions!==void 0?t.extensions[fe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let f=r.associations.get(s);s=r.extensions[fe.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),r.associations.set(s,f)}}return i!==void 0&&(s.colorSpace=i),a[e]=s,s})}assignFinalMaterial(a){let e=a.geometry,t=a.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,s=e.attributes.normal===void 0;if(a.isPoints){let o="PointsMaterial:"+t.uuid,f=this.cache.get(o);f||(f=new us,Ht.prototype.copy.call(f,t),f.color.copy(t.color),f.map=t.map,f.sizeAttenuation=!1,this.cache.add(o,f)),t=f}else if(a.isLine){let o="LineBasicMaterial:"+t.uuid,f=this.cache.get(o);f||(f=new ds,Ht.prototype.copy.call(f,t),f.color.copy(t.color),f.map=t.map,this.cache.add(o,f)),t=f}if(i||r||s){let o="ClonedMaterial:"+t.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let f=this.cache.get(o);f||(f=t.clone(),r&&(f.vertexColors=!0),s&&(f.flatShading=!0),i&&(f.normalScale&&(f.normalScale.y*=-1),f.clearcoatNormalScale&&(f.clearcoatNormalScale.y*=-1)),this.cache.add(o,f),this.associations.set(f,this.associations.get(t))),t=f}a.material=t}getMaterialType(){return Le}loadMaterial(a){let e=this,t=this.json,i=this.extensions,r=t.materials[a],s,o={},f=r.extensions||{},h=[];if(f[fe.KHR_MATERIALS_UNLIT]){let l=i[fe.KHR_MATERIALS_UNLIT];s=l.getMaterialType(),h.push(l.extendParams(o,r,e))}else{let l=r.pbrMetallicRoughness||{};if(o.color=new ca(1,1,1),o.opacity=1,Array.isArray(l.baseColorFactor)){let d=l.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],pt),o.opacity=d[3]}l.baseColorTexture!==void 0&&h.push(e.assignTexture(o,"map",l.baseColorTexture,ye)),o.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,o.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(h.push(e.assignTexture(o,"metalnessMap",l.metallicRoughnessTexture)),h.push(e.assignTexture(o,"roughnessMap",l.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(a)}),h.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(a,o)})))}r.doubleSided===!0&&(o.side=_a);let c=r.alphaMode||w2.OPAQUE;if(c===w2.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,c===w2.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==It&&(h.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Da(1,1),r.normalTexture.scale!==void 0)){let l=r.normalTexture.scale;o.normalScale.set(l,l)}if(r.occlusionTexture!==void 0&&s!==It&&(h.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==It){let l=r.emissiveFactor;o.emissive=new ca().setRGB(l[0],l[1],l[2],pt)}return r.emissiveTexture!==void 0&&s!==It&&h.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,ye)),Promise.all(h).then(function(){let l=new s(o);return r.name&&(l.name=r.name),Bi(l,r),e.associations.set(l,{materials:a}),r.extensions&&Ur(i,l,r),l})}createUniqueName(a){let e=Te.sanitizeNodeName(a||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(a){let e=this,t=this.extensions,i=this.primitiveCache;function r(o){return t[fe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(f){return u3(f,o,e)})}let s=[];for(let o=0,f=a.length;o<f;o++){let h=a[o],c=jI(h),l=i[c];if(l)s.push(l.promise);else{let d;h.extensions&&h.extensions[fe.KHR_DRACO_MESH_COMPRESSION]?d=r(h):d=u3(new ee,h,e),i[c]={primitive:h,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(a){let e=this,t=this.json,i=this.extensions,r=t.meshes[a],s=r.primitives,o=[];for(let f=0,h=s.length;f<h;f++){let c=s[f].material===void 0?AI(this.cache):this.getDependency("material",s[f].material);o.push(c)}return o.push(e.loadGeometries(s)),Promise.all(o).then(function(f){let h=f.slice(0,f.length-1),c=f[f.length-1],l=[];for(let u=0,m=c.length;u<m;u++){let I=c[u],M=s[u],p,R=h[u];if(M.mode===oi.TRIANGLES||M.mode===oi.TRIANGLE_STRIP||M.mode===oi.TRIANGLE_FAN||M.mode===void 0)p=r.isSkinnedMesh===!0?new sr(I,R):new Ua(I,R),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),M.mode===oi.TRIANGLE_STRIP?p.geometry=g2(p.geometry,Eo):M.mode===oi.TRIANGLE_FAN&&(p.geometry=g2(p.geometry,$s));else if(M.mode===oi.LINES)p=new ho(I,R);else if(M.mode===oi.LINE_STRIP)p=new or(I,R);else if(M.mode===oi.LINE_LOOP)p=new co(I,R);else if(M.mode===oi.POINTS)p=new nn(I,R);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);Object.keys(p.geometry.morphAttributes).length>0&&xI(p,r),p.name=e.createUniqueName(r.name||"mesh_"+a),Bi(p,r),M.extensions&&Ur(i,p,M),e.assignFinalMaterial(p),l.push(p)}for(let u=0,m=l.length;u<m;u++)e.associations.set(l[u],{meshes:a,primitives:u});if(l.length===1)return r.extensions&&Ur(i,l[0],r),l[0];let d=new ue;r.extensions&&Ur(i,d,r),e.associations.set(d,{meshes:a});for(let u=0,m=l.length;u<m;u++)d.add(l[u]);return d})}loadCamera(a){let e,t=this.json.cameras[a],i=t[t.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return t.type==="perspective"?e=new Se(r2.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):t.type==="orthographic"&&(e=new dr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),t.name&&(e.name=this.createUniqueName(t.name)),Bi(e,t),Promise.resolve(e)}loadSkin(a){let e=this.json.skins[a],t=[];for(let i=0,r=e.joints.length;i<r;i++)t.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?t.push(this.getDependency("accessor",e.inverseBindMatrices)):t.push(null),Promise.all(t).then(function(i){let r=i.pop(),s=i,o=[],f=[];for(let h=0,c=s.length;h<c;h++){let l=s[h];if(l){o.push(l);let d=new Ia;r!==null&&d.fromArray(r.array,h*16),f.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[h])}return new fo(o,f)})}loadAnimation(a){let e=this.json,t=this,i=e.animations[a],r=i.name?i.name:"animation_"+a,s=[],o=[],f=[],h=[],c=[];for(let l=0,d=i.channels.length;l<d;l++){let u=i.channels[l],m=i.samplers[u.sampler],I=u.target,M=I.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,R=i.parameters!==void 0?i.parameters[m.output]:m.output;I.node!==void 0&&(s.push(this.getDependency("node",M)),o.push(this.getDependency("accessor",p)),f.push(this.getDependency("accessor",R)),h.push(m),c.push(I))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(f),Promise.all(h),Promise.all(c)]).then(function(l){let d=l[0],u=l[1],m=l[2],I=l[3],M=l[4],p=[];for(let y=0,$=d.length;y<$;y++){let U=d[y],N=u[y],V=m[y],K=I[y],b=M[y];if(U===void 0)continue;U.updateMatrix&&U.updateMatrix();let J=t._createAnimationTracks(U,N,V,K,b);if(J)for(let T=0;T<J.length;T++)p.push(J[T])}let R=new po(r,void 0,p);return Bi(R,i),R})}createNodeMesh(a){let e=this.json,t=this,i=e.nodes[a];return i.mesh===void 0?null:t.getDependency("mesh",i.mesh).then(function(r){let s=t._getNodeRef(t.meshCache,i.mesh,r);return i.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let f=0,h=i.weights.length;f<h;f++)o.morphTargetInfluences[f]=i.weights[f]}),s})}loadNode(a){let e=this.json,t=this,i=e.nodes[a],r=t._loadNodeShallow(a),s=[],o=i.children||[];for(let h=0,c=o.length;h<c;h++)s.push(t.getDependency("node",o[h]));let f=i.skin===void 0?Promise.resolve(null):t.getDependency("skin",i.skin);return Promise.all([r,Promise.all(s),f]).then(function(h){let c=h[0],l=h[1],d=h[2];d!==null&&c.traverse(function(u){u.isSkinnedMesh&&u.bind(d,_I)});for(let u=0,m=l.length;u<m;u++)c.add(l[u]);return c})}_loadNodeShallow(a){let e=this.json,t=this.extensions,i=this;if(this.nodeCache[a]!==void 0)return this.nodeCache[a];let r=e.nodes[a],s=r.name?i.createUniqueName(r.name):"",o=[],f=i._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(a)});return f&&o.push(f),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(h){return i._getNodeRef(i.cameraCache,r.camera,h)})),i._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(a)}).forEach(function(h){o.push(h)}),this.nodeCache[a]=Promise.all(o).then(function(h){let c;if(r.isBone===!0?c=new Kn:h.length>1?c=new ue:h.length===1?c=h[0]:c=new Ae,c!==h[0])for(let l=0,d=h.length;l<d;l++)c.add(h[l]);if(r.name&&(c.userData.name=r.name,c.name=s),Bi(c,r),r.extensions&&Ur(t,c,r),r.matrix!==void 0){let l=new Ia;l.fromArray(r.matrix),c.applyMatrix4(l)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let l=i.associations.get(c);i.associations.set(c,{...l})}return i.associations.get(c).nodes=a,c}),this.nodeCache[a]}loadScene(a){let e=this.extensions,t=this.json.scenes[a],i=this,r=new ue;t.name&&(r.name=i.createUniqueName(t.name)),Bi(r,t),t.extensions&&Ur(e,r,t);let s=t.nodes||[],o=[];for(let f=0,h=s.length;f<h;f++)o.push(i.getDependency("node",s[f]));return Promise.all(o).then(function(f){for(let c=0,l=f.length;c<l;c++)r.add(f[c]);let h=c=>{let l=new Map;for(let[d,u]of i.associations)(d instanceof Ht||d instanceof et)&&l.set(d,u);return c.traverse(d=>{let u=i.associations.get(d);u!=null&&l.set(d,u)}),l};return i.associations=h(r),r})}_createAnimationTracks(a,e,t,i,r){let s=[],o=a.name?a.name:a.uuid,f=[];gn[r.path]===gn.weights?a.traverse(function(d){d.morphTargetInfluences&&f.push(d.name?d.name:d.uuid)}):f.push(o);let h;switch(gn[r.path]){case gn.weights:h=Fi;break;case gn.rotation:h=Si;break;case gn.translation:case gn.scale:h=gi;break;default:switch(t.itemSize){case 1:h=Fi;break;case 2:case 3:default:h=gi;break}break}let c=i.interpolation!==void 0?qI[i.interpolation]:tr,l=this._getArrayFromAccessor(t);for(let d=0,u=f.length;d<u;d++){let m=new h(f[d]+"."+gn[r.path],e.array,l,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),s.push(m)}return s}_getArrayFromAccessor(a){let e=a.array;if(a.normalized){let t=o0(e.constructor),i=new Float32Array(e.length);for(let r=0,s=e.length;r<s;r++)i[r]=e[r]*t;e=i}return e}_createCubicSplineTrackInterpolant(a){a.createInterpolant=function(t){let i=this instanceof Si?r0:Ah;return new i(this.times,this.values,this.getValueSize()/3,t)},a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function OI(n,a,e){let t=a.attributes,i=new Zt;if(t.POSITION!==void 0){let o=e.json.accessors[t.POSITION],f=o.min,h=o.max;if(f!==void 0&&h!==void 0){if(i.set(new F(f[0],f[1],f[2]),new F(h[0],h[1],h[2])),o.normalized){let c=o0(Js[o.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=a.targets;if(r!==void 0){let o=new F,f=new F;for(let h=0,c=r.length;h<c;h++){let l=r[h];if(l.POSITION!==void 0){let d=e.json.accessors[l.POSITION],u=d.min,m=d.max;if(u!==void 0&&m!==void 0){if(f.setX(Math.max(Math.abs(u[0]),Math.abs(m[0]))),f.setY(Math.max(Math.abs(u[1]),Math.abs(m[1]))),f.setZ(Math.max(Math.abs(u[2]),Math.abs(m[2]))),d.normalized){let I=o0(Js[d.componentType]);f.multiplyScalar(I)}o.max(f)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}n.boundingBox=i;let s=new at;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,n.boundingSphere=s}function u3(n,a,e){let t=a.attributes,i=[];function r(s,o){return e.getDependency("accessor",s).then(function(f){n.setAttribute(o,f)})}for(let s in t){let o=s0[s]||s.toLowerCase();o in n.attributes||i.push(r(t[s],o))}if(a.indices!==void 0&&!n.index){let s=e.getDependency("accessor",a.indices).then(function(o){n.setIndex(o)});i.push(s)}return ce.workingColorSpace!==pt&&"COLOR_0"in t&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ce.workingColorSpace}" not supported.`),Bi(n,a),OI(n,a,e),Promise.all(i).then(function(){return a.targets!==void 0?GI(n,a.targets,e):n})}var p3=globalThis.__nightAssets[0];var M3=`
  float fleck(vec2 p){
    vec3 v=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
    v+=dot(v,v.yzx+19.19);
    return fract((v.x+v.y)*v.z);
  }
  float stipple(vec2 plane){
    vec2 u=plane*4450.;
    float a=1.-smoothstep(1.45,4.,length(fwidth(u)));
    return (fleck(floor(u))-.5)*a;
  }`;function I3(n,a){return new Ba({name:"Curved instrument glass",uniforms:{sun:n,spill:a},side:_a,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Et,vertexShader:`varying vec2 st; varying vec3 v,n;
      void main(){
        vec4 pos=modelMatrix*vec4(position,1.);
        v=pos.xyz-cameraPosition;
        n=mat3(modelMatrix)*normal;
        st=(uv-.5)*vec2(.318,-.145);
        gl_Position=projectionMatrix*viewMatrix*pos;
      }`,fragmentShader:`varying vec2 st; varying vec3 v,n;
      uniform float sun;
      uniform vec3 spill;
      ${M3}
      float band(float x,float w,float s){return 1.-smoothstep(w,w+s,abs(x));}
      void main(){
        vec3 view=normalize(v),normal=normalize(n);
        vec3 refl=reflect(view,normal);
        float fresnel=.038+.962*pow(1.-abs(dot(view,normal)),5.);
        vec2 t=vec2(refl.x,refl.y-.32);
        // The sky in the side glass, shaded by the upper wheel arc.
        float shoulder=abs(t.x+.017)-.31;
        float low=smoothstep(-.24,-.04,t.y+.27*shoulder);
        float visor=(1.-smoothstep(.076,.29,t.y+.43*shoulder));
        float window=low*visor*smoothstep(-.175,.183,shoulder);
        float seam=band(shoulder+.22*t.y,.007,.074)*smoothstep(-.26,.03,t.y);
        float rim=abs(length((st+vec2(.003,.036)-t*.038)*vec2(.84,.93))-.0745);
        float halo=band(rim,.0017,.006)*smoothstep(-.085,.023,t.y);
        float flecks=stipple(st);
        float pin=pow(max(0.,2.*flecks),76.);
        vec3 light=vec3(.75,.858,1.)*(.13+.62*window+.32*seam+.106*halo);
        float bandX=t.x-.53*spill.x-.085*t.y;
        float streak=band(bandX,.002,.028)*band(t.y-.059,.004,.081);
        float hazy=band(bandX,.008,.125)*band(t.y+.006,.04,.162);
        vec3 warm=mix(vec3(.51,.72,1.),vec3(1.,.529,.201),spill.z);
        vec3 glint=warm*(.17*hazy+.24*streak)*spill.y;
        vec3 film=light*(.085+.84*sun)+glint;
        vec2 edge=abs(st/vec2(.159,.073));
        float vignette=(1.-smoothstep(.77,1.002,max(edge.x,edge.y)));
        film*=1.+flecks*.135;
        film+=vec3(1.,.95,.91)*(.5+window)*sun*pin*.58;
        gl_FragColor=vec4(film*fresnel*vignette,1.);
      }`})}var ZI=["Bezel flake","Bezel shadow","Pivot shells","Binnacle soft touch","Gasket velvet","Pointer enamel","Needle","Anthracite recess"];function y3(n,a,e){let t=ZI.indexOf(n.name);t<0||(t===0&&(n.metalness=.76,n.roughness=.31),t===1&&(n.metalness=.57,n.roughness=.33),t===2&&(n.roughness=.396,n.color.setHex(3158067)),t===6&&(n.roughness=.29,n.color.setHex(13636107)),t===5&&(n.roughness=.21,n.color.setHex(7341316)),n.customProgramCacheKey=()=>"instrument-moulding-"+t,n.onBeforeCompile=i=>{Object.assign(i.uniforms,{dialSun:a,dialSpill:e}),i.vertexShader=`varying vec3 dialPoint;
`+i.vertexShader.replace("#include <project_vertex>",`
       dialPoint=(modelMatrix*vec4(transformed,1.)).xyz;
       #include <project_vertex>`),i.fragmentShader=`varying vec3 dialPoint;uniform float dialSun;
      uniform vec3 dialSpill;
      #define TRIM_ROLE ${t}
      ${M3}
    `+i.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      vec3 plane=dialPoint-vec3(-.365,.853,-.522);
      vec2 p=vec2(plane.x,dot(plane.yz,vec2(.94552,-.325568)));
      vec2 ring=vec2(p.x-sign(p.x)*.0841,p.y);
      float grit=stipple(p);
      roughnessFactor+=grit*.067;
      diffuseColor.rgb*=1.+grit*.126;
    `).replace("#include <opaque_fragment>",`
      float r=length(ring);
      vec2 dir=ring/(r+.00001);
      float tint=dialSpill.y;
      vec3 wall=mix(vec3(.61,.83,1.),vec3(1.,.62,.27),dialSpill.z)*tint;
      float slant=dot(dir,vec2(.884,.468));
      float bounce=.32+.68*pow(abs(slant),4.);
      float chrome=.2+.62*pow(abs(dot(dir,vec2(.662,-.749))),2.);
      float side=smoothstep(-.97,.78,dir.x*sign(p.x)-.46*dir.y);
      float spot=pow(abs(dot(dir,normalize(vec2(dialSpill.x-.52,.55)))),12.);
      #if TRIM_ROLE == 0
        // Micro-blasted edge, narrow polish and dark return are distinct
        // radial profiles. The inner and outer lips catch different sources.
        float chamfer=1.-smoothstep(.0031,.0037,abs(r-.05995));
        outgoingLight*=.79+.147*grit;
        outgoingLight+=((.008+.4*dialSun)*vec3(.986,.99,1.)*(.32+.57*bounce+.43*side)
          +wall*(.015+.067*spot))*(1.+.249*grit)*(.38+.62*chamfer);
      #elif TRIM_ROLE == 1
        outgoingLight+=(vec3(.85,.906,.99)*(.002+.096*dialSun)*(.05+.92*chrome)
          +wall*.012*spot)*(.38+.61*smoothstep(.0524,.056,r));
      #elif TRIM_ROLE == 2
        outgoingLight+=vec3(1.,.978,.95)*(.00084+.0105*dialSun)+wall*.006*spot;
      #elif TRIM_ROLE == 3
        float edge=smoothstep(.063,.0715,r);
        float shadowRamp=1.-smoothstep(.018,.074,p.y);
        outgoingLight+=vec3(.96,.951,.95)*(.0012+.030*dialSun)*(.32+.68*edge)*(.78+.22*shadowRamp);
        outgoingLight*=.932+.21*grit;
      #elif TRIM_ROLE == 4
        outgoingLight*=.88;
      #elif TRIM_ROLE == 5
        outgoingLight=min(outgoingLight,vec3(.334,.012,.007))*.42+vec3(.096,.0018,.0007)*(1.-.64*dialSun);
      #elif TRIM_ROLE == 7
        outgoingLight*=mix(.21,.88,smoothstep(-.074,-.05,p.y));
        float shade=1.-smoothstep(.068,.10,p.y);
        float book=1.-smoothstep(.028,.13,abs(p.x));
        float sky=1.-smoothstep(.075,.19,length(vec2(p.x,p.y*1.51)));
        outgoingLight+=(.0013+.016*dialSun)*vec3(.926,.951,1.)*
          (.61+.26*abs(dir.y)+.231*sky-.21*book+.245*shade)*(1.+grit*.33);
      #elif TRIM_ROLE == 6
        outgoingLight=mix(outgoingLight,vec3(.84,.009,.002)+min(outgoingLight,vec3(.49))*.194,dialSun*.57);
      #endif
      #include <opaque_fragment>`)})}var bi=Math.PI/180,XI=[0,20,40,60,80,100,120,150,180,210,240,270,300,330],c0=n=>(130-260*k((n<120?n/20:6+(n-120)/30)/13))*bi,l0=n=>(130-260*k(n/9e3))*bi;function R3(n,a=n){let e=document.createElement("canvas");e.width=n,e.height=a;let t=e.getContext("2d",{alpha:!1});if(!t)throw Error("Dial canvas unavailable");let i=new zt(e);return i.flipY=!1,i.anisotropy=8,i.colorSpace=ye,{a:t,t:i}}function h0(n,a){let e=n.getObjectByName(a);if(!(e instanceof Ua))throw new Error("Missing scale "+a);return e}function jh(n,a,e,t,i){n.fillStyle=i,n.beginPath(),n.arc(a,e,t,0,Math.PI*2),n.fill()}function xh(n,a,e,t,i,r){n.lineWidth=i,n.strokeStyle=r,n.beginPath();let s=Math.cos(a),o=Math.sin(a);n.moveTo(s*e,o*e),n.lineTo(s*t,o*t),n.stroke()}function wn(n,a,e,t,i,r,s=.72,o=660){n.save(),n.translate(e,t),n.scale(s,1),n.font=o+" "+i+'px "Helvetica Neue", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle=r,n.fillText(a,0,i*.045),n.restore()}function WI(n,a){n.save(),n.translate(-86,a-26),n.transform(1,0,-.47,1,18,0);for(let[e,t]of["#32acfa","#345ad7","#f43c35"].entries())n.fillStyle=t,n.fillRect(e*22,0,20,54);n.fillStyle="#e8e5db",n.beginPath(),n.moveTo(68,54),n.lineTo(68,0),n.lineTo(96,0),n.lineTo(109,33),n.lineTo(122,0),n.lineTo(151,0),n.lineTo(151,54),n.lineTo(130,54),n.lineTo(130,23),n.lineTo(119,54),n.lineTo(98,54),n.lineTo(88,23),n.lineTo(88,54),n.closePath(),n.fill(),n.restore()}function zI(n,a,e){n.save(),n.translate(0,207);for(let t=0;t<=4;t++){let i=bi*(130-t*20),r=Math.cos(i),s=Math.sin(i);t%2===0?(xh(n,i,216,265,15,e),wn(n,(a?["50","100","150"]:["0","1/2","1"])[t/2],162*r,172*s,50,e,.8)):jh(n,r*242,s*246,8.6,e)}n.strokeStyle=e,n.lineWidth=5,n.lineJoin="round",n.save(),n.translate(0,98),a?(n.beginPath(),n.moveTo(-48,12),n.lineTo(-24,12),n.lineTo(-8,0),n.lineTo(7,-6),n.lineTo(5,-12),n.lineTo(-21,-6),n.lineTo(-43,-6),n.lineTo(-52,-13),n.lineTo(-62,-13),n.lineTo(-45,11),n.moveTo(-41,-16),n.lineTo(-24,-16),n.moveTo(-33,-16),n.lineTo(-33,-8),n.stroke(),jh(n,9,9,4.4,e),wn(n,"\xB0C",47,1,44,e,.81)):(n.fillStyle=e,n.fillRect(-15,-26,24,51),n.fillStyle="#1a191b",n.fillRect(-11,-21,16,15),n.beginPath(),n.moveTo(-19,25),n.lineTo(14,25),n.moveTo(8,-4),n.bezierCurveTo(23,-2,9,18,19,20),n.lineTo(22,18),n.lineTo(22,-13),n.lineTo(13,-24),n.stroke()),n.restore(),n.restore()}function $3(n,a){let{a:e,t}=R3(1536);e.scale(1.5,1.5);let i=a?"#ff8b33":"#fffffd",r=a?"#ff781d":"#fffffd";e.translate(512,512);let s=e.createRadialGradient(0,140,50,0,66,560);s.addColorStop(0,a?"#201616":"#404042"),s.addColorStop(.68,a?"#140d0d":"#373738"),s.addColorStop(1,a?"#070708":"#222227"),e.fillStyle=s,e.fillRect(-512,-512,1024,1024);let o=e.createLinearGradient(-500,-105,500,105);for(let[f,h]of["#efeff8","#fff","#f5f7ff","#fff","#eaeaf5"].entries())o.addColorStop(f/4,h);if(e.lineWidth=28,e.strokeStyle=a?"#3b3130":o,e.beginPath(),e.arc(0,0,476,-220*bi,40*bi),e.stroke(),n&&(e.strokeStyle="#ff9323",e.beginPath(),e.arc(0,0,476,5*bi,18.3*bi),e.stroke(),e.strokeStyle="#f22611",e.beginPath(),e.arc(0,0,476,18.3*bi,40*bi),e.stroke(),xh(e,-Math.PI/2-l0(8e3),461,492,12,i)),e.lineCap="square",a&&(e.shadowBlur=16,e.shadowColor="#ff440068"),n){for(let f=0;f<=18;f++){let h=-Math.PI/2-l0(f*500);f%2===0?(xh(e,h,417,447,16.5,i),wn(e,String(f/2),357*Math.cos(h),357*Math.sin(h),87,i,.853)):jh(e,437*Math.cos(h),437*Math.sin(h),8.35,i)}wn(e,"1/min x 1000",0,-236,44,i,.75),WI(e,-134)}else{for(let f of XI){let h=-Math.PI/2-c0(f);xh(e,h,420,446,14.6,i);let c=f>=240?342:f===0?355:357;if(wn(e,String(f),c*Math.cos(h),355*Math.sin(h),71,i,.817,610),f===330)continue;let l=f<120?2:3;for(let d=1;d<l;d++){let u=-Math.PI/2-c0(f+d*10);jh(e,438*Math.cos(u),438*Math.sin(u),8.15,i)}}wn(e,"km/h",0,-174,42,r,.81)}return e.shadowBlur=0,zI(e,n,i),t}function Gh(n,a){let e=n.getObjectByName(a);if(!e)throw new Error("Missing instrument "+a);return e}function ay(n,a,e,t){let i=n.createLinearGradient(0,0,0,540);i.addColorStop(0,"#333031"),i.addColorStop(.5,"#3c393a"),i.addColorStop(1,"#3d3a3b"),n.fillStyle=i,n.fillRect(0,0,1040,540),n.save(),n.translate(520,0),n.lineCap="round",n.lineJoin="round",n.lineWidth=6;function r(o,f){n.shadowBlur=o?15:0,n.shadowColor=f,n.strokeStyle=n.fillStyle=o?f:"#433e3d"}let s=(o,f=!1)=>{let h=new Path2D(o);f?n.fill(h):n.stroke(h)};r(!1,"");for(let o of[-1,1])n.save(),n.scale(o,1),n.translate(357,95),s("M-48 -13 H2 V-37 L54 0 2 37 V14 H-48 Z",!0),n.restore();for(let o of[-152,0])n.save(),n.translate(o,112),s("M-40 -30 Q-61 0 -40 30 M40 -30 Q61 0 40 30 M-34 0 A34 34 0 1 0 34 0 A34 34 0 1 0 -34 0"),wn(n,o?"ABS":"!",0,0,o?28:51,"#433e3d",.93,620),n.restore();n.save(),n.translate(147,112),s("M-51 18 V-17 H-29 L-21 -29 H20 L28 -17 H39 V-8 H53 V22 H40 V12 H28 L18 29 H-13 L-25 18 Z M-9 -28 V-39 M-26 -39 H10 M-59 -9 V13"),n.restore(),n.save(),n.translate(-101,230),s("M-43 26 H45 V-21 H-43 Z M-36 -30 H-20 M19 -30 H34 M-33 0 H-16 M12 0 H31 M22 -10 V10"),n.restore(),n.save(),n.translate(91,230),s("M-39 23 H8 L32 -5 H54 L28 -17 H-28 L-45 -29 H-59 L-41 -1 Z M-23 -31 H9 M-7 -32 V-18 M49 17 L56 2 62 17 Q56 29 49 17Z"),n.restore(),r(a,"#459fff"),n.save(),n.translate(-137,380),s("M5 -36 C75 -36 75 36 5 36 Q-8 0 5 -36 Z");for(let o=-2;o<=2;o++)n.beginPath(),n.moveTo(-57,15*o),n.lineTo(-14,15*o),n.stroke();n.restore(),r(e,"#ff8629"),n.save(),n.translate(0,380),s("M-37 28 L-55 -27 Q0 -51 55 -27 L37 28 Q0 18 -37 28 Z");for(let o of[-19,0,19])n.beginPath(),n.moveTo(o,40),n.bezierCurveTo(o+9,20,o-7,-4,o,-20),n.lineTo(o-7,-10),n.moveTo(o,-20),n.lineTo(o+6,-10),n.stroke();n.restore(),r(t,"#ff921e"),n.save(),n.translate(136,380),s("M0 -39 L36 24 H-36 Z M37 34 A50 50 0 1 1 49 12 L57 0 M49 12 L40 2"),wn(n,"!",0,5,41,t?"#ff921e":"#433e3d",.92,760),n.restore(),n.restore()}var kh=class{speed;revs;fuel;oil;status=R3(1040,540);spill={value:new F};angles=[{value:new Da},{value:new Da}];strip;sun={value:1};stage={value:0};flags=-1;needles=new Set;symbols=new Set;constructor(a){this.speed=Gh(a,"Speed"),this.revs=Gh(a,"Revs"),this.fuel=Gh(a,"Fuel"),this.oil=Gh(a,"OilTemp"),h0(a,"GaugeCover").material=I3(this.sun,this.spill);for(let t of[!1,!0]){let i=h0(a,t?"TachFace":"SpeedFace"),r=new Ba({name:t?"Engine speed":"Road speed",uniforms:{sun:this.sun,stage:this.stage,spill:this.spill,angle:this.angles[+t],paper:{value:$3(t,!1)},lamp:{value:$3(t,!0)}},side:_a,vertexShader:"varying vec2 p; void main(){p=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
          uniform sampler2D paper,lamp;
          uniform float sun,stage;
          uniform vec2 angle;
          uniform vec3 spill;
          float occlude(vec2 x,float theta,float size,float reach,float penumbra){
            vec2 axis=vec2(-sin(theta),cos(theta));
            float z=clamp(dot(x,axis),0.,reach);
            float d=length(x-z*axis)-size*(1.-.63*z/reach);
            return 1.-smoothstep(-.002,penumbra,d);
          }
          void main(){
            vec3 diffuse=texture2D(paper,p).rgb;
            vec3 backlit=texture2D(lamp,p).rgb;
            vec2 x=vec2(p.x-.5,.5-p.y);
            float r=length(x);
            float edge=1.-smoothstep(.457,.509,r);
            float white=smoothstep(.19,.74,diffuse.g);
            float directional=clamp(1.-.35*x.y-.16*x.x,.52,1.36);
            vec3 paperColor=diffuse*mix(1.126*directional,1.73,white);
            vec3 color=mix(backlit*1.67,paperColor,sun);
            color*=.69+.31*edge;
            vec2 drift=vec2(spill.x*.018+.012,-.022);
            vec2 minor=x+vec2(0.,.196);
            // 6.6 mm hand standoff, 2.1 mm on the secondary pointer.
            // Two sizes of area-source penumbra contact the pin at the pivot.
            float shade=occlude(x-drift,angle.x,.016,.456,.023);
            float lower=occlude(drift*.33-minor,angle.y,.011,.247,.0102);
            float cap=1.-smoothstep(.064,.113,length(x-drift*.6));
            float foot=1.-smoothstep(.041,.076,length(minor-drift*.37));
            color*=1.-max(max(shade,lower),max(cap,foot))*(.115+.422*sun);
            ${t?`
            // Eight sequential DCT shift lights along the top of the rev counter.
            if(r>.42 && stage>0.){
              float id=atan(x.x,x.y)*6.1+2.5;
              float index=floor(id);
              float d=length(vec2((r-.464)*185.,(fract(id)-.5)*2.7));
              float strength=(1.-smoothstep(.74,1.0,d))+.36/(1.+d*d);
              if(index>=0.&&index<stage)color+=strength*(index<4.?vec3(2.1,1.01,.041):index<6.?vec3(2.45,.41,.02):vec3(3.2,.028,.012));
            }`:""}
            gl_FragColor=vec4(color,1.);
          }`});i.material=r}this.strip=new It({map:this.status.t,side:_a}),this.strip.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec3 glyph=texture2D(map,vMapUv).rgb;
        diffuseColor.rgb=mix(diffuseColor.rgb,glyph*1.44,smoothstep(.095,.39,max(max(glyph.r,glyph.g),glyph.b)));`)},h0(a,"Indicators").material=this.strip;let e=new Set;a.traverse(t=>{if(!(t instanceof Ua)||!(t.material instanceof Le))return;let i=t.material;i.name==="Needle"&&this.needles.add(i),e.has(i)||(e.add(i),y3(i,this.sun,this.spill)),(i.name==="SwitchBacklight"||i.name==="FineIllumination")&&this.symbols.add(i)})}update(a,e,t,i){let r=aa(.05,.58,e.daylight*(1-t));this.sun.value=r,this.stage.value=a.manual?k(Math.floor((a.rpm-6770)/193),0,8):0;for(let f of this.symbols)f.emissive.setRGB(1,.171+.7*r,.009+.79*r),f.emissiveIntensity=1.28-1.1*r,f.color.setRGB(.61,.23+.38*r,.039+.571*r);this.spill.value.copy(i),this.strip.color.setScalar(.108+1.03*r+.061*i.y);for(let f of this.needles)f.emissive.setRGB(1,.017,.003),f.emissiveIntensity=2.02-1.89*r;this.speed.rotation.z=c0(Math.abs(a.speed)*3.6),this.revs.rotation.z=l0(a.rpm),this.fuel.rotation.z=bi*(40-80*k(.23+a.distance/451e3)),this.oil.rotation.z=bi*(-40+80*k(aa(0,700,a.rpm)*(.394+.105*(1-Math.exp(-a.elapsed/235))+.055*aa(4500,8300,a.rpm)))),this.angles[0].value.set(this.speed.rotation.z,this.fuel.rotation.z),this.angles[1].value.set(this.revs.rotation.z,this.oil.rotation.z);let s=(a.hydro>.24||a.wheelSlip>3)&&Math.sin(23*a.elapsed)>-.34,o=Number(s)+Number(e.highBeam)*2+Number(e.defrost)*4;o!==this.flags&&(this.flags=o,ay(this.status.a,e.highBeam,e.defrost,s),this.status.t.needsUpdate=!0)}};var ey=n=>Math.min(1,Math.max(0,n)),_h=class{data=new Uint8Array(23040*2);vents=new Float32Array(23040);swept=Array.from({length:256},()=>[]);height;time=0;pending=0;version=0;active=!1;constructor(a,e){this.height=a;for(let t=0;t<120;t++)for(let i=0;i<192;i++){let r=((i+.5)/192-.5)*1.68,s=(t+.5)/120*a,o=t*192+i;this.vents[o]=1.29-.58*s-1.45*(Math.abs(r)-.34)**2;for(let f of e){let h=r-f.x,c=s-f.y,l=Math.hypot(h,c);if(l<f.inner-.003||l>f.outer+.003)continue;let d=(Math.atan2(c,h)-f.start)/f.travel;d>=0&&d<=1&&this.swept[Math.min(255,Math.floor(d*256))].push(o*2)}}}lodge(a,e,t,i=!1){if(t<.012)return;let r=Math.floor((.5+a/1.68)*192),s=Math.floor(e/this.height*120);if(r<1||r>=191||s<1||s>=119)return;let o=(s*192+r)*2,f=Math.min(255,t*255);for(let h=-1;h<=1;h++)for(let c=-1;c<=1;c++){let l=o+2*(h*192+c),d=h===0&&c===0?1:(i?.52:.24)/(h*h+c*c);this.data[l]=Math.min(255,this.data[l]+f*d)}this.active=!0,this.version++}wipe(a,e){if(!this.active)return;let t=Math.max(0,Math.floor(256*Math.min(a,e))-1),i=Math.min(255,Math.floor(256*Math.max(a,e))+1);for(let r=t;r<=i;r++)for(let s of this.swept[r])this.data[s+1]=Math.min(255,.16*this.data[s]+.18*this.data[s+1]),this.data[s]=0;this.version++}advance(a,e,t,i,r){if(!this.active||a===0||(this.time+=a,this.time<.0625))return;let s=this.time;this.time=0;let o=this.data,f=!1;for(let h=0;h<o.length;h+=2){let c=o[h],l=o[h+1];if(!(c||l))continue;let d=t*this.vents[h>>1],u=s*(.08+1.52*(1-e)+2.68*d+.88*i),m=Math.min(c,Math.ceil(c*u));if(o[h]=c-m,o[h+1]=Math.min(255,Math.max(0,l*(1-s*(1.54+d))+.85*m)),f=f||!!(o[h]||o[h+1]),(d>.04||e<.68)&&(this.pending+=m,this.pending>572)){this.pending-=572;let I=h>>1;r(((I%192+.5)/192-.5)*1.68,(Math.floor(I/192)+.5)/120*this.height,.00194+.00184*ey((l+c)/145))}}this.active=f,f||(this.pending=0),this.version++}};var Vt=[{x:-.562,y:-.029,inner:.26,outer:.86,start:.074,travel:1.618},{x:-.071,y:-.038,inner:.43,outer:.83,start:.096,travel:1.542}],Ce=Math.hypot(.455,.955),Oh=.465,Pt=n=>n<0?0:n>1?1:n;function Ko(n,a,e=new F){let t=a/Ce,i=Math.sin(Math.PI*t),r=.82-.16*t+.011*i,s=n*n/(r*r);return e.set(n,.93+.455*t+.026*i-(.01+.02*t)*s,-1.01+.955*t+(.165-.11*t)*s)}function Xh(n,a,e,t=new F){let i=Vt[a],r=i.start+i.travel*Pt(n),s=i.inner+(i.outer-i.inner)*e;return Ko(i.x+Math.cos(r)*s,i.y+Math.sin(r)*s,t)}var Yh=class{x;y;near2;far2;start;travel;ax=0;ay=0;bx=0;by=0;constructor(a){let e=Vt[a];this.x=e.x,this.y=e.y,this.near2=(e.inner-.003)**2,this.far2=(e.outer+.003)**2,this.start=e.start,this.travel=e.travel}set(a,e){let t=this.start+this.travel*Math.min(a,e),i=this.start+this.travel*Math.max(a,e);this.ax=Math.cos(t),this.ay=Math.sin(t),this.bx=Math.cos(i),this.by=Math.sin(i)}contains(a,e){let t=a-this.x,i=e-this.y,r=t*t+i*i;return r>=this.near2&&r<=this.far2&&this.ax*i-this.ay*t>-.004&&this.bx*i-this.by*t<.004}},ft=12,br=14500,U3=9200,b3=.016,Vo=150,m0=80*Vo,un=[128,86],d0=un[0]+un[1];function u0(n,a,e){return Math.floor((n+.96)/b3)+Vo*Math.floor((a+.045)/b3)+(e+1)*m0}var Nr=256,Zh=class{drops=new Float32Array(ft*br);trails=new Float32Array(ft*(U3+d0));film=new Uint8Array(Nr);crust=new _h(Ce,Vt);condensateAt=(a,e,t)=>this.bead(a,e,t,0,0,.19);count=0;traceCount=0;ribbonCount=0;frost=0;heat=0;wetness=0;hash=new Int32Array(3*m0);next=new Int32Array(br);path=new Int32Array(3*m0);channel=new Float32Array(d0);slush=new Float32Array(d0);driver=new Yh(0);passenger=new Yh(1);filmAge=new Float32Array(Nr).fill(20);previous=0;bladeRate=0;direction=0;stalled=0;wiping=!1;started=!1;incomingRain=0;incomingSnow=0;condensate=0;randomState=4723591;seed(){return this.randomState=Math.imul(1664525,this.randomState)+1013904223>>>0,this.randomState/4294967296}bead(a,e,t,i,r=0,s=0){if(this.count===br)return;let o=this.count++*ft,f=this.drops,h=this.seed();f[o]=a,f[o+1]=e,f[o+2]=t,f[o+3]=i,f[o+4]=0,f[o+5]=0,f[o+6]=r,f[o+7]=h,f[o+8]=s,f[o+9]=(r?6.4:1.6)+this.seed()*4.7,f[o+10]=0,f[o+11]=.0017+h*.0018}impacts(a,e,t,i){for(let r=0;r<a&&this.count<br;r++){let s=this.seed(),o=s<.64?0:s<.86?-1:1,f=0,h=0;if(o===0)h=this.seed()*Ce,f=(2*this.seed()-1)*(.82-.16*h/Ce+.011*Math.sin(Math.PI*h/Ce));else{if(h=this.seed()*Oh,o<0&&h<i*.5)continue;let I=-.88+.845*Pt((h-.03)/.435);f=I+(1.17-I)*this.seed()}let c=this.seed(),l=c*c,d=l*l,u=54e-5+l*.00183+d*d*(.00226+d*84e-5),m=e?95e-5+l*.0034+d*.0029:u*(o?1.13:1);if(e&&!o&&m>.0023){let I=Math.min(h,Ce-h,.82-.16*h/Ce-Math.abs(f)),M=1-Pt(I/.29);this.crust.lodge(f,h,m*m*(1100+9830*M*M)*(1-.87*this.heat))}if(this.bead(f,h,m,o,e?1:0,t?.16+this.seed()*1.15:0),!t&&!e&&m>.0037&&this.seed()>.42){let I=this.seed()*Math.PI*2,M=(this.count-1)*ft,p=1;for(let R=-1;R<=1&&this.count<br;R+=2){let y=I+(this.seed()-.5)*.65,$=R*Math.cos(y),U=R*Math.sin(y),N=f+1.38*m*$,V=h+1.38*m*U;if(V<0||V>(o?Oh:Ce)||(o?N>1.17||N<-.88+.845*Pt((V-.03)/.435)||o<0&&V<i*.5:Math.abs(N)>.82-.16*V/Ce))continue;let K=this.count*ft,b=.154+.116*this.seed();p-=b*b*b,this.bead(N,V,m*b,o);let J=.055+.058*this.seed();this.drops[K+4]=$*J,this.drops[K+5]=U*J,this.drops[K+9]=.64+.95*this.seed()}this.drops[M+2]=m*Math.cbrt(p)}}}stroke(a,e){this.wiping=Math.abs(this.previous-e)>1e-5,this.bladeRate=a>0?Math.min(4,Math.abs(this.previous-e)/a):0,this.stalled=this.wiping?0:this.stalled+a;let t=e>.002&&this.stalled<.18,i=this.wiping?Math.sign(e-this.previous):t?this.direction:0;this.direction&&i!==this.direction&&this.release(),this.direction=i,this.wiping&&(this.driver.set(this.previous,e),this.passenger.set(this.previous,e),this.crust.wipe(this.previous,e));let r=Nr*Math.min(this.previous,e)-1,s=Nr*Math.max(this.previous,e)+1;for(let o=0;o<Nr;o++){let f=this.wiping&&o>r&&o<s?0:this.filmAge[o]+a;this.filmAge[o]=f,this.film[o]=Math.round(255*Math.max(0,1-f*.46))}this.previous=e}collect(a,e,t,i,r){let s=Vt[a],o=un[a],f=e-s.x,h=t-s.y,c=(Math.sqrt(f*f+h*h)-s.inner)/(s.outer-s.inner),l=Math.min(o-1,Math.floor(Pt(c)*o)),d=Math.min(4,i*i*i*37037037),u=a?un[0]+l:l;for(let m=l>0?-1:0;m<=(l<o-1?1:0);m++){let I=u+m,M=d*(m?.19:.62),p=Math.min(M,5-this.channel[I]);this.channel[I]+=p,this.slush[I]+=p*r}}release(){for(let a=0;a<Vt.length;a++){let e=Vt[a],t=un[a],i=e.start+e.travel*this.previous,r=Math.cos(i),s=Math.sin(i);for(let o=0;o<t;o++){let f=a?o+un[0]:o,h=this.channel[f];if(this.slush[f]>.05){let R=e.inner+(o+.5)*(e.outer-e.inner)/t,y=this.direction*(.018+.007*Math.sin(o*.29)),$=this.slush[f]*(.153+.074*Math.sin(o*.49));this.crust.lodge(e.x+R*r-y*s,Math.max(.017,e.y+R*s+y*r),$,!0)}if(h<.16||this.seed()>.48||this.count===br)continue;let c=this.direction*(.0103+.0125*this.seed()),l=e.inner+(o+this.seed())*(e.outer-e.inner)/t,d=e.x+l*r-c*s,u=e.y+l*s+c*r;if(u<0||u>Ce||Math.abs(d)>.82-.16*u/Ce)continue;let m=Pt(this.slush[f]/h),I=.0027*Math.cbrt(h*(.33+.63*this.seed())),M=this.count*ft;this.bead(d,u,I,0,m,.17);let p=this.direction*(.075+this.seed()*.14)*(1-m);this.drops[M+4]=-s*p,this.drops[M+5]=r*p}}this.channel.fill(0),this.slush.fill(0)}ribbon(a){if(this.ribbonCount=0,!this.direction)return;let e=this.trails,t=Math.exp(-a*.68);for(let i=0;i<Vt.length;i++){let r=Vt[i],s=un[i],o=r.start+r.travel*this.previous,f=Math.cos(o),h=Math.sin(o),c=(r.outer-r.inner)/s,l=i?un[0]:0,d=1-Math.exp(-a*this.bladeRate*this.bladeRate*2.75);for(let u=s-2;u>=0&&d>0;u--){let m=l+u;if(this.channel[m]<.016)continue;let I=Pt(this.slush[m]/this.channel[m]),M=Math.min(this.channel[m]*d*(1-.78*I),Math.max(0,5-this.channel[m+1]));this.channel[m]-=M,this.channel[m+1]+=M,this.slush[m]-=M*I,this.slush[m+1]+=M*I}for(let u=0;u<s;u++){let m=i?un[0]+u:u,I=this.channel[m]*=t;if(this.slush[m]*=t,I<.023)continue;let M=.00225*Math.sqrt(I),p=this.direction*(.0082+.72*M),R=r.inner+(u+.5)*c,y=ft*(this.traceCount+this.ribbonCount++);e[y]=r.x+R*f-p*h,e[y+1]=r.y+R*h+p*f,e[y+2]=M,e[y+3]=0,e[y+4]=c*f,e[y+5]=c*h,e[y+6]=Pt(this.slush[m]/I),e[y+7]=m*.61803%1,e[y+8]=0,e[y+9]=1,e[y+10]=1,e[y+11]=0}}}thaw(a,e){this.condensate+=a*1310;let t=Math.floor(this.condensate);this.condensate-=t;for(let i=0;i<t&&this.count<br;i++){let r=this.frost*(.094+.13*this.seed()),s=this.seed()<.5?-1:1,o=this.seed(),f=77e-5+.00335*o*o,h=this.seed();if(h<.22){let c=Oh-r;(s>0||c>e*.5)&&this.bead(this.seed()*1.1,c,f,s,0,.24)}else if(h<.61){let c=this.seed()*Ce;this.bead(s*(.82-.16*c/Ce-r),c,f,0,0,.24)}else this.bead(1.29*(this.seed()-.5),h>.82?Ce-r:r,f,0,0,.24)}}shed(a,e,t,i,r,s){if(this.traceCount>=U3)return;let o=this.traceCount++*ft,f=this.trails,h=this.seed();f[o]=a,f[o+1]=e,f[o+2]=t,f[o+3]=i,f[o+4]=r,f[o+5]=s,f[o+6]=0,f[o+7]=h,f[o+8]=0,f[o+9]=.13+.26*h,f[o+10]=0,f[o+11]=1/(r*r+s*s)}ageWakes(a){let e=this.trails;this.path.fill(0);for(let t=0;t<this.traceCount;t++){let i=t*ft;if((e[i+8]+=a)>e[i+9]||this.wiping&&!e[i+3]&&(this.driver.contains(e[i],e[i+1])||this.passenger.contains(e[i],e[i+1]))){let s=--this.traceCount*ft;for(let o=0;o<ft;o++)e[i+o]=e[s+o];t--}else{let s=u0(e[i],e[i+1],e[i+3]),o=this.path[s]-1;(o<0||e[i+8]<e[o+8])&&(this.path[s]=i+1)}}}collide(a,e){let t=this.drops,i=t[a],r=t[a+1],s=t[a+2];for(let o=e-Vo;o<=e+Vo;o+=Vo)for(let f=o-1;f<=o+1;f++){let h=this.hash[f];for(;h!==-1;){let c=h*ft,l=t[c+2];if(l>0){let d=t[c]-i,u=t[c+1]-r,m=(s+l)*.83;if(d*d+u*u<m*m){let I=s*s*s,M=l*l*l,p=M/(I+M);t[a]=i+p*d,t[a+1]=r+p*u,t[a+2]=Math.min(.0096,Math.cbrt(I+M));for(let R=a+4;R<=a+6;R++)t[R]+=p*(t[R-a+c]-t[R]);t[a+8]=Math.max(.19,Math.min(t[a+8],t[c+8])),t[a+9]=Math.max(t[a+9],t[c+9]),t[c+2]=0;return}}h=this.next[h]}}}advance(a,e){let t=this.drops,i=Math.min(1.8,Math.max(-.3,e.speed/34)),r=i*Math.abs(i),s=1-Math.max(e.rain,e.snow),o=1-Math.exp(-a*13),f=Math.abs(i),h=.16+this.heat*3.3+(1-e.ice)*.48,c=Pt((this.traceCount-6100)/2900),l=.0077+.009*c,d=.00185+35e-5*c;this.hash.fill(-1);for(let u=0;u<this.count;u++){let m=u*ft,I=t[m],M=t[m+1],p=t[m+3],R=t[m+7],y=t[m+2],$=t[m+8]+a*(1+s*1.2);t[m+8]=$;let U=y<31e-5||$>t[m+9],N=this.wiping&&!p?this.driver.contains(I,M)?0:this.passenger.contains(I,M)?1:-1:-1;if(U||N>=0||p<0&&M<e.window*.5){!U&&N>=0&&this.collect(N,I,M,y,t[m+6]);let j=--this.count*ft;for(let v=0;v<ft;v++)t[m+v]=t[j+v];u--;continue}let V=t[m+6];if(V>0){let j=Math.abs(I)-.34,v=p?.18+.22*Pt(-I):1.29-.58*M-1.45*j*j,X=Math.min(V,a*(.064+(.4+R)*h*v));V-=X,y*=1-.51*X,t[m+6]=V}let K=Math.abs(t[m+4])+Math.abs(t[m+5])>.018,b=t[m+11]*(K?.87:1),J=y*(1+.68*f+.018*Math.abs(e.lateral))/b,T=0,w=0,C=0,L=this.traceCount&&V<.65&&y>78e-5?this.path[u0(I,M,p)]-1:-1;if(L>=0){let j=this.trails,v=j[L]-I,X=j[L+1]-M,ia=j[L+4],la=j[L+5],Va=Pt(.5-(ia*v+la*X)*j[L+11])-.5,Ya=v+ia*Va,ie=X+la*Va,za=j[L+2]+.0034;T=(1-j[L+8]/j[L+9])*Pt(1-(Ya*Ya+ie*ie)/(za*za)),w=Ya*T*31,C=ie*T*31}let A=Pt(J-.82+T*.82)*(1-V)**3;if(A>.001||K&&$<.085){let j=Math.sin($*(8+R*8)+87*R+15*M)*(.023+.012*f),v=-.0125*e.lateral,X=p?.62+.61*M+.19*R:.67+.44*M+.29*I*I,ia=A*(w+j+(p?.45*i*X:v+I*.26*r)),la=A*(C+j*.3+(p?-.17+.051*i:-.119+.397*X*r));t[m+4]+=(ia-t[m+4])*o,t[m+5]+=(la-t[m+5])*o;let Va=t[m+4]*a,Ya=t[m+5]*a;t[m]=I+Va,t[m+1]=M+Ya;let ie=Math.sqrt(Va*Va+Ya*Ya),za=t[m],O=t[m+1];if(p?O<0||O>Oh||za>1.18||za<-.89||p<0&&O<e.window*.5:O<0||O>Ce||Math.abs(za)>.822-.16*O/Ce+.011*Math.sin(Math.PI*O/Ce)){t[m+2]=0;continue}if(ie>1e-5){let pa=t[m+10]+ie;if(pa>l&&y>d){let Ja=Va*pa/ie,ba=Ya*pa/ie;this.shed(t[m]-.5*Ja,t[m+1]-.5*ba,.32*y,p,Ja,ba),t[m+10]=0}else y<=d?t[m+10]=0:t[m+10]=pa;y-=Math.min(y*.1,ie*.0032)}}else t[m+4]=t[m+5]=0;t[m+2]=y-a*(37e-6+26e-5*s+this.heat*13e-5);let q=u0(t[m],t[m+1],p);this.collide(m,q),this.next[u]=this.hash[q],this.hash[q]=u}}update(a,e){let t=1-Pt(e.inside),i=Pt(e.rain)*t,r=Pt(e.snow)*t,s=Math.min(.1,Math.max(0,a));if(this.started||(this.previous=e.wiper,this.heat=e.defrost?1:0,this.frost=e.ice*(1-this.heat)*.62,this.wetness=Math.max(i,r),this.impacts(Math.round(8700*i),!1,!0,e.window),this.impacts(Math.round(2600*r),!0,!0,e.window),this.started=!0),!s&&e.wiper===this.previous)return;this.heat+=((e.defrost?1:0)-this.heat)*(1-Math.exp(-s*.9));let o=e.ice*(1-this.heat),f=this.frost;this.frost+=(o-this.frost)*(1-Math.exp(-s*(o>this.frost?.33:.76))),f>this.frost&&f>.04&&this.thaw(f-Math.max(.04,this.frost),e.window),this.wetness+=(Math.max(i,r)-this.wetness)*(1-Math.exp(-s*.95));let h=Math.min(1.5,Math.abs(e.speed)/33);this.incomingRain+=s*i*(2950+h*4250),this.incomingSnow+=s*r*(730+h*1170),this.impacts(Math.floor(this.incomingRain),!1,!1,e.window),this.impacts(Math.floor(this.incomingSnow),!0,!1,e.window),this.incomingRain%=1,this.incomingSnow%=1,this.stroke(s,e.wiper),this.crust.advance(s,e.ice,this.heat,i,this.condensateAt),(s>0||this.wiping)&&(this.traceCount&&this.ageWakes(s),this.count&&this.advance(s,e),this.ribbon(s))}};var Cn=class{o=new F;x=new F;y=new F;z=new F;orient(a,e,t,i){let r=Ko(a+1e-4,e,this.x).sub(this.o),s=Ko(a,e+1e-4,this.z).sub(this.o);this.y.crossVectors(s,r).normalize(),this.x.multiplyScalar(t).addScaledVector(s,i).normalize(),this.z.crossVectors(this.x,this.y)}transverse(a,e){this.o.copy(a.o).addScaledVector(a.y,e),this.x.copy(a.z),this.y.copy(a.y),this.z.copy(a.x).negate()}spindle(a){this.o.copy(a.o),this.x.copy(a.y),this.y.copy(a.z),this.z.copy(a.x)}},N3=0,Ps=1,zh=2,M0=class{geometry=new ee;frames=[];offsets=[];colours=[];faces=[[],[],[]];position=new re(new Float32Array(0),3);sweep(a,e,t,i){let r=new ca(e),s=i.length,o=this.faces[a],f=0;for(let l=0;l<s;l++){let[d,u]=i[l],[m,I]=i[(l+1)%s];f+=d*I-u*m}f<0&&(i=i.slice().reverse());let h=this.frames.length;for(let[l,d=0,u=1,m=0,I=1,M=0]of t){let p=this.frames.length;for(let[R,y,$=0]of i)this.frames.push(l),this.offsets.push(.001*d,.001*(m+I*y),.001*(M+R*u),.001*$),this.colours.push(r.r,r.g,r.b);if(p>h)for(let R=0;R<s;R++){let y=p+R,$=p+(R+1)%s;o.push(y-s,y,$,$,$-s,y-s)}}let c=this.frames.length-s;for(let l=2;l<s;l++)o.push(h,h+l-1,h+l,c,c+l,c+l-1)}axle(a,e,t,i=zh,r=12){this.sweep(i,t,e.map(([s,o])=>[a,s,o,0,o]),Array.from({length:r},(s,o)=>[Math.cos(o*2*Math.PI/r),Math.sin(o*2*Math.PI/r)]))}seal(){this.position=new re(new Float32Array(this.frames.length*3),3).setUsage(Ve);let a=this.geometry;a.setAttribute("position",this.position),a.setAttribute("normal",new re(new Float32Array(this.frames.length*3),3).setUsage(Ve)),a.setAttribute("color",new re(new Float32Array(this.colours),3)),a.setIndex(this.faces.flat());let e=0;this.faces.forEach((t,i)=>{a.addGroup(e,t.length,i),e+=t.length}),a.boundingSphere=new at(new F(0,1.1,-.71),1.05)}place(a){let e=this.position.array,t=this.offsets;for(let f=0;f<this.frames.length;f++){let h=this.frames[f],c=h.o,l=t[f*4],d=t[f*4+1],u=t[f*4+2]+t[f*4+3]*a;e[3*f]=c.x+l*h.x.x+d*h.y.x+u*h.z.x,e[3*f+1]=c.y+l*h.x.y+d*h.y.y+u*h.z.y,e[3*f+2]=c.z+l*h.x.z+d*h.y.z+u*h.z.z}this.position.needsUpdate=!0;let i=this.geometry.getAttribute("normal"),r=this.geometry.getIndex();if(!r)throw new Error("Wiper strip index is missing");let s=i.array,o=r.array;s.fill(0);for(let f=0;f<o.length;f+=3){let h=3*o[f],c=3*o[f+1],l=3*o[f+2],d=e[c]-e[h],u=e[c+1]-e[h+1],m=e[c+2]-e[h+2],I=e[l]-e[h],M=e[l+1]-e[h+1],p=e[l+2]-e[h+2],R=u*p-m*M,y=m*I-d*p,$=d*M-u*I;s[h]+=R,s[h+1]+=y,s[h+2]+=$,s[c]+=R,s[c+1]+=y,s[c+2]+=$,s[l]+=R,s[l+1]+=y,s[l+2]+=$}for(let f=0;f<s.length;f+=3){let h=s[f],c=s[f+1],l=s[f+2],d=1/Math.sqrt(h*h+c*c+l*l+1e-22);s[f]=h*d,s[f+1]=c*d,s[f+2]=l*d}i.needsUpdate=!0}},Wh=[[0,0,40,11,6],[.035,-1,41.2,12,7],[.062,-2,41.6,11,6.6],[.142,-7,42,9.5,6.4],[.161,-8.3,41.9,9.1,6],[.173,-9,41.9,8.7,6.2],[.24,-12.9,40.3,7.5,5.3],[.34,-18,38.8,6.7,4.6],[.57,-26,35.4,6.1,3.3],[.726,-28,32.4,5.5,2.9],[.77,-26,31.4,5.4,2.8],[.88,-11,30.7,5.2,2.8],[.913,-6,30.4,5.1,2.7],[.942,-2.5,30.1,5,2.7],[.968,0,29.5,5,2.7],[1,0,28.7,5,2.7]],p0=[[-1,-.7],[-.83,-1],[.83,-1],[1,-.7],[1,.61],[.8,1],[-.8,1],[-1,.61]],E3=.48;function J3(n){let a=Math.max(0,Math.min(1,(n+.004)/.041)),e=Math.max(0,Math.min(1,(n-.05)/.01));return .0031*(1-e*e*(3-2*e))+.0082*(1-a*a*(3-2*a))}var ac=class{index;beam;shaft=Wh.map(()=>new Cn);centre=new Cn;spindle=new Cn;joint=new Cn;clip=new Cn;constructor(a,e){this.index=e;let t=Math.round((Vt[e].outer-Vt[e].inner)/.025);this.beam=Array.from({length:t+1},()=>new Cn);let i=this.beam.map(f=>[f]),r=this.beam.map((f,h)=>[f,0,1,0,.87+.13*Math.sin(Math.PI*h/t)]);a.sweep(N3,658447,i,[[-.36,.1],[.36,.1],[.52,1.7,.19],[.87,4.1,1.48],[3.23,5.52,1.15],[3.23,7.88],[-3.23,7.88],[-3.23,5.52,1.15],[-.87,4.1,1.48],[-.52,1.7,.19]]),a.sweep(zh,3290941,i,[[-6.98,7.8],[-6.2,6.86],[6.2,6.86],[6.98,7.8],[6.98,9.15],[-6.98,9.15]]),a.sweep(N3,1513757,r,[[-7.31,8.82],[7.02,8.82],[7.1,12.43],[5.52,16.54],[3.83,16.2],[-2.52,13.43],[-7.15,10.54]]);for(let f of[-1,1]){let h=this.beam[f<0?0:t],c=[[h,-1.35*f,.63,8.6,.64],[h,.54*f,.96,8.75,.91],[h,2.82*f,1,9.03,1],[h,10.4*f,1,9.32,1]];f<0&&c.reverse(),a.sweep(Ps,2106151,c,[[-8.6,-4],[-6.4,-5.4],[6.4,-5.4],[8.6,-4],[8.6,3.12],[6.2,7.11],[3,7.1],[-7.22,3.52],[-8.6,1.9]])}let s=Wh.map((f,h)=>[this.shaft[h],0,f[3],0,f[4]]);a.sweep(zh,2303788,s,p0),a.sweep(Ps,1711650,s.slice(0,5).map(([f,,h,,c])=>[f,0,(h??1)+.6,1.9,(c??1)+1]),p0),a.axle(this.spindle,[[15,15],[20,16.3],[36,15.4],[44,14.2],[47,11.7]],1514272,Ps,18),a.axle(this.spindle,[[46,10.7],[48,10.45],[49,9.02]],2961717,Ps,18),a.axle(this.joint,[[-11,3.25],[-10.38,4.33],[10.38,4.33],[11,3.25]],5199195);let o=this.centre;a.sweep(Ps,1382685,[[o,-34,.76,13.4,.64],[o,-28,1,14.1,.94],[o,-20,1,14.5,1],[o,19,1,14.5,1],[o,29,.96,14.1,.94],[o,34,.75,13.4,.64]],[[-10.6,-6.5],[-8,-8.45],[8,-8.45],[10.6,-6.5],[10.6,4],[7.31,9.35],[-7.31,9.35],[-10.6,4]]),a.sweep(Ps,2238251,[[o,-27,.87,24.8,.6],[o,-20,1,25.7,1],[o,9,1,25.7,1],[o,18,.91,23.5,.78],[o,26,.72,20.3,.41]],[[-9,-6.84],[9,-6.84],[9,4],[6.9,6.77],[-6.9,6.77],[-9,4]]),a.sweep(zh,4080714,[[o,-17,4.84,32.53,.86],[o,3,4.84,32.53,.86],[o,5,3.79,32,.48]],p0),a.axle(this.clip,[[-11.68,2.18],[-11.04,3.2],[11.04,3.2],[11.68,2.18]],5593954)}update(a){let e=this.index,t=Vt[e],i=t.start+t.travel*a,r=Math.cos(i),s=Math.sin(i),o=t.inner+(t.outer-t.inner)*E3;Xh(a,e,E3,this.centre.o),this.centre.orient(t.x+r*o,t.y+s*o,r,s);let f=J3(t.y+s*o);this.centre.o.addScaledVector(this.centre.y,f);for(let h=0;h<this.beam.length;h++){let c=this.beam[h],l=h/(this.beam.length-1),d=t.inner+(t.outer-t.inner)*l;Xh(a,e,l,c.o),c.orient(t.x+r*d,t.y+s*d,r,s),c.o.addScaledVector(c.y,J3(t.y+s*d))}for(let h=0;h<Wh.length;h++){let c=this.shaft[h],[l,d,u]=Wh[h],m=t.x+r*o*l,I=t.y+s*o*l;Ko(m,I,c.o),c.orient(m,I,r,s),h===0&&this.spindle.spindle(c),c.o.addScaledVector(c.z,d*.001).addScaledVector(c.y,u*.001+l*l*f)}this.joint.transverse(this.shaft[4],0),this.clip.transverse(this.centre,.017)}},ec=class{mesh;assembly=new M0;links=[new ac(this.assembly,0),new ac(this.assembly,1)];last=-1;rake=-.34;constructor(){this.assembly.seal(),this.mesh=new Ua(this.assembly.geometry,[new Le({vertexColors:!0,roughness:.77}),new Le({vertexColors:!0,roughness:.45,metalness:.14}),new Le({vertexColors:!0,roughness:.32,metalness:.65})]),this.mesh.name="Wiper linkages",this.mesh.renderOrder=2,this.update(0)}update(a){let e=Math.min(1,Math.max(0,a));if(e!==this.last){if(this.last>=0){let t=e-this.last;this.rake+=(Math.sign(t)-this.rake)*(1-Math.exp(-Math.abs(t)*148))}e===0&&(this.rake=-.34),this.last=e;for(let t of this.links)t.update(e);this.assembly.place(this.rake)}}};var P3={0:[14,17,17,17,17,17,17,17,14],1:[4,12,20,4,4,4,4,4,31],2:[14,17,17,1,2,4,8,16,31],3:[30,1,1,2,12,2,1,1,30],4:[2,6,6,10,10,18,31,2,2],5:[31,16,16,30,1,1,1,17,14],6:[6,8,16,30,17,17,17,17,14],7:[31,1,1,2,2,4,4,8,8],8:[14,17,17,17,14,17,17,17,14],9:[14,17,17,17,17,15,1,2,12],".":[0,0,0,0,0,0,0,16,16],":":[0,0,16,16,0,16,16,0,0]," ":[0,0,0,0,0,0,0,0,0],"\xB0":[12,18,18,12,0,0,0,0,0],"+":[0,0,4,4,31,4,4,0,0],"-":[0,0,0,0,31,0,0,0,0],C:[14,17,16,16,16,16,16,17,14],D:[28,18,17,17,17,17,17,18,28],M:[17,27,27,21,21,17,17,17,17],R:[30,17,17,17,30,20,18,17,17],N:[17,17,25,25,21,19,19,17,17],k:[16,16,16,17,18,28,20,18,17],m:[0,0,0,30,21,21,21,21,21]},V3=n=>n===" "||n==="."||n===":"?2.6:n==="\xB0"?5.25:6.4;function tc(n,a,e,t,i,r){let s=-1.4;for(let h of a)s+=V3(h);let o=Math.min(1.09*i,r/s),f=e-s*o/2;n.beginPath();for(let h of a){let c=P3[h]??P3[" "];for(let l=0;l<9;l++)for(let d=0;d<5;d++)(c[l]&16>>d)!==0&&n.roundRect(f+o*(d+.019),t+(l-4.5+.022)*i,o*.96,i*.956,1.28);f+=V3(h)*o}n.fill()}function K3(n,a,e,t,i,r,s){n.save();let o=n.createRadialGradient(247,247,20,288,313,449);o.addColorStop(0,"#511806"),o.addColorStop(.66,"#350b03"),o.addColorStop(1,"#170707"),n.fillStyle=o,n.fillRect(0,0,576,672),n.fillStyle="rgba(0,0,0,.115)";for(let h=0;h<672;h+=6)n.fillRect(0,h,576,1.3);for(let h=0;h<576;h+=6)n.fillRect(h,0,1.3,672);if(n.shadowBlur=8,n.shadowColor="#ff4a0099",n.fillStyle="#ff8323",tc(n,a,288,78,10.2,278),tc(n,(e>0?"+":"")+e+"\xB0C",288,203,9.35,288),r){n.strokeStyle="#ff8a24",n.lineWidth=8,n.lineCap="round",n.beginPath(),n.arc(158,416,38,.22*Math.PI,.78*Math.PI,!0),n.stroke();for(let h=0;h<5;h++){let c=Math.PI*(1+.25*h);n.beginPath(),n.moveTo(158+34*Math.cos(c),416+34*Math.sin(c)),n.lineTo(158+27*Math.cos(c),416+27*Math.sin(c)),n.stroke()}n.beginPath(),n.moveTo(155,419),n.lineTo(175,398),n.stroke()}let f=t<0?"R":t?(s?"M ":"D ")+t:"N";tc(n,f,r?334:288,409,12.8,221),n.fillStyle="#ff731b",n.fillRect(49,500,478,4.4),tc(n,(+i%1e3).toFixed(1)+" km",288,573,9.7,462),n.restore()}function F3(n,a){let e=document.createElement("canvas");e.width=n,e.height=a;let t=e.getContext("2d",{alpha:!1});if(!t)throw new Error("Canvas unavailable");return t}function Q3(n,a,e,t){let i=F3(n,a),r=new zt(i.canvas);r.colorSpace=ye,r.flipY=!1,r.anisotropy=8;let s=t.getObjectByName(e);if(!(s instanceof Ua))throw new Error("Screen missing: "+e);return s.material=new It({map:r,color:new ca().setScalar(e==="Info"?1.42:.84),side:_a}),{ctx:i,t:r}}var T3=n=>String(n).padStart(2,"0");function ty(n,a){let e=(a.sun==="night"?22:a.sun==="dusk"?18:14)*60+37+Math.floor((n.elapsed+1e-6)/60);return T3(Math.floor(e/60)%24)+":"+T3(e%60)}var Vs=n=>"bold "+n+'px "Helvetica Neue", Arial, sans-serif',iy=n=>n>=995?(n/1e3).toFixed(1)+" km":(n<10?Math.max(1,Math.round(n)):10*Math.round(n/10))+" m",mn=960,Qo=.96,Dn=.25,Ks=Za*Dn,ny=372,I0=213,ic=n=>(lt[n]?.at??Za/Sa)*Sa;function ry(n,a,e,t,i){n.fillStyle="#113553",n.strokeStyle="#33556b",n.lineWidth=3,e&&(n.beginPath(),n.moveTo(-500,0),n.bezierCurveTo(-135,a*.35,55,-a*.12,500,a*.26),n.lineTo(500,a),n.bezierCurveTo(180,a*.66,-40,a*1.07,-500,a*.72),n.closePath(),n.fill(),n.stroke());for(let r of[1]){if(n.save(),n.scale(r,1),!e){let s=(t?72:83)+i()*30;n.beginPath(),n.moveTo(510,0),n.lineTo(345,a*.18),n.lineTo(s+24,a*.13),n.lineTo(s,a*.39),n.lineTo(s+33,a*.72),n.lineTo(346,a*.87),n.lineTo(510,a),n.fill(),n.stroke()}n.fillStyle="#24303e";for(let s=0;s<4;s++){let o=182+s*70+i()*18,f=(.17+i()*.28)*a;n.fillRect(o,0,29+i()*18,f),n.beginPath(),n.moveTo(o+14,0),n.lineTo(o+14,f-12),n.stroke()}n.restore()}}function y0(n,a,e){n.beginPath();for(let t=a;t<=e;t+=8)n.lineTo(Ji(t)*Qo,t*Dn)}function sy(){let n=F3(mn,Ks);n.translate(mn/2,Ks),n.scale(1,-1),n.lineJoin="round";for(let[a,e]of lt.entries()){let t=ic(a),i=ic(a+1),r=(i-t)*Dn,s=ne(444+a*79),o=e.kind==="forest"||e.name==="Riverside Cut",f=e.kind==="bridge"||e.kind==="tunnel"&&!o,h=e.kind==="industrial";if(n.save(),n.translate(0,t*Dn),n.beginPath(),n.rect(-mn/2,0,mn,r),n.clip(),n.fillStyle=o?"#172f2c":"#1d2835",n.fillRect(-mn/2,0,mn,r),o){for(let c=-600;c<600;c+=65)n.fillStyle=s()<.5?"#213d32":"#1b372e",n.beginPath(),n.moveTo(c,-10),n.bezierCurveTo(c+180,r*.25,c-130,r*.62,c,r+10),n.lineTo(c+85,r+10),n.bezierCurveTo(c-20,r*.62,c+240,r*.3,c+75,-10),n.fill();n.strokeStyle="#405548",n.lineWidth=3;for(let c=0;c<9;c++){let l=130+310*s(),d=s()*r;n.beginPath(),n.moveTo(c%2?l:-l,d),n.quadraticCurveTo((c%2?1:-1)*(l+120),d-40,c%2?520:-520,s()*r),n.stroke()}n.strokeStyle="#4a5c56",n.lineWidth=4;for(let c of[1])n.beginPath(),n.moveTo(130*c,0),n.bezierCurveTo(470*c,r*.38,26*c,r*.7,340*c,r),n.stroke()}else{n.save(),n.rotate((s()-.5)*.57);let c=h?128:76,l=h?76:49;for(let d=-8*c;d<610;d+=c)for(let u=-4*l;u<r+180;u+=l)n.fillStyle=s()<.11?"#203933":s()<.5?"#232d3a":"#1d2835",n.fillRect(d,u,c,l),n.strokeStyle="#3b4a58",n.lineWidth=2.5,n.strokeRect(d,u,c,l);n.restore()}if(n.strokeStyle=o?"#5c6961":"#637181",n.lineWidth=5,n.beginPath(),n.moveTo(-500,r*.23),n.bezierCurveTo(-120,r,85,-r*.25,500,r*.71),n.stroke(),ry(n,r,f,h,s),n.restore(),e.kind==="bridge"){for(let c=e.at;c*Sa<i;c++)if(c%2===0){let l=c*Sa+85,d=Ji(l)*Qo,u=l*Dn;n.fillStyle="#61839b",n.fillRect(d-22,u-4,44,8)}}}y0(n,-64,Za+64),n.strokeStyle="#081626",n.lineWidth=25,n.stroke(),n.strokeStyle="#f0d3a0",n.lineWidth=16,n.stroke(),n.strokeStyle="#f6a526",n.lineWidth=10,n.stroke(),n.setLineDash([13,9]),n.strokeStyle="#5b657b",n.lineWidth=11;for(let[a,e]of lt.entries())e.kind==="tunnel"&&(y0(n,ic(a),ic(a+1)),n.stroke());return n.canvas}function oy(n,a){let e="";if(n.measureText(a).width<=508)return a;for(let{segment:t}of new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(a)){if(n.measureText(e+t+"\u2026").width>508)break;e+=t}return e+"\u2026"}function fy(n,a,e){let t=Oa(a.s,Za),i=se(t,a.offset),r=ny-mn/2-Ji(t)*Qo,s=I0-Oa(i.z*Dn,Ks);n.drawImage(e,r,s),s>0&&n.drawImage(e,r,s-Ks),s+Ks<296&&n.drawImage(e,r,s+Ks),n.save(),n.translate(r+mn/2,I0-i.z*Dn),n.scale(1,-1),y0(n,t-384,t),n.strokeStyle="#7796c4",n.lineWidth=13,n.stroke(),n.restore(),n.save(),n.translate(r+mn/2+i.x*Qo,I0);let o=a.yaw-i.yaw;n.rotate(Math.atan2(Qo*Math.sin(o),Dn*Math.cos(o))),n.beginPath(),n.moveTo(0,-36),n.lineTo(26,27),n.lineTo(0,16),n.lineTo(-26,27),n.closePath(),n.lineJoin="round",n.lineWidth=15,n.strokeStyle="#081520",n.stroke(),n.fillStyle="#2786ef",n.fill(),n.lineWidth=7,n.strokeStyle="#f6f9ff",n.stroke(),n.fillStyle="#77c5ff",n.beginPath(),n.moveTo(0,-26),n.lineTo(0,12),n.lineTo(-19,20),n.fill(),n.restore()}var nc=class{nav;panel;map=sy();shade;frame=-1;panelValue="";track="";title="";time="";station=1/0;angle=0;offset=0;constructor(a){this.nav=Q3(768,296,"Map",a),this.panel=Q3(576,672,"Info",a),this.shade=this.nav.ctx.createLinearGradient(421,0,768,0),this.shade.addColorStop(0,"#09121e00"),this.shade.addColorStop(.52,"#09121edb"),this.shade.addColorStop(1,"#09121efa")}update(a,e,t){let i=ty(a,e),r=Math.round(e.temperature),s=(a.distance/1e3).toFixed(1),o=[i,r,a.gear,s,a.cruise,a.manual].join("/");o!==this.panelValue&&(this.panelValue=o,K3(this.panel.ctx,i,r,a.gear,s,a.cruise,a.manual),this.panel.t.needsUpdate=!0);let f=Math.floor(a.elapsed*30+1e-6);if(this.track===t&&this.time===i&&(a.s===this.station&&a.yaw===this.angle&&a.offset===this.offset||this.frame===f&&Math.abs(a.s-this.station)<3))return;this.frame=f,this.time=i,this.station=a.s,this.angle=a.yaw,this.offset=a.offset;let h=this.nav.ctx,c=ke(a.s);fy(h,a,this.map),h.fillStyle=this.shade,h.fillRect(421,54,347,242),h.fillStyle="#09111df5",h.fillRect(0,0,768,54),h.fillStyle="#e6953e",h.fillRect(0,52,768,3),h.font=Vs(37),this.track!==t&&(this.track=t,this.title=oy(h,t.trim())),h.textAlign="left",h.fillStyle="#f3f6fb",this.title?(h.font=Vs(43),h.fillText("\u266B",18,42)):(h.fillStyle="#046a4a",h.strokeStyle="#c2d3dd",h.lineWidth=3,h.beginPath(),h.roundRect(17,7,66,38,7),h.fill(),h.stroke(),h.fillStyle="#f3f6fb",h.font=Vs(33),h.fillText("9A",29,38)),h.font=Vs(37),h.fillText(this.title||c.name,this.title?77:101,40),h.textAlign="right",h.fillText(i,745,40),h.fillStyle="#ecd1a6",h.font=Vs(35),h.fillText(c.next,743,216),h.fillStyle="#f5f7ff",h.font=Vs(46),h.fillText(iy(c.left),743,269),this.nav.t.needsUpdate=!0}};var rc=`
  uniform sampler2D surfacePattern;
  uniform vec4 residue;  // powder, liquid, glass ice, open-sky light
  uniform vec3 glassMove; // open fraction, animation phase, cleared sector

  float islands(vec2 st){
    vec4 coarse=texture2D(surfacePattern,st*.385);
    vec4 fine=texture2D(surfacePattern,st*vec2(1.68,1.41));
    return coarse.b*.46+fine.b*.22+fine.a*.32;
  }
  vec3 dusting(vec3 under,vec3 p,vec3 normW){
    float onTop=smoothstep(.37,.92,normW.y)*smoothstep(.32,.66,p.y);
    if(onTop<.003||residue.x<.016)return under;
    vec2 st=p.xz+p.y*vec2(.27,.42);
    float pockets=islands(st);
    float engine=exp(-6.*p.x*p.x-5.1*(p.z+1.4)*(p.z+1.4));
    float shoulder=smoothstep(.48,.84,abs(p.x));
    float amount=onTop*residue.x*(.84+shoulder*.39-.35*engine);
    float coat=smoothstep(.884,1.03,amount+pockets);
    float crystal=texture2D(surfacePattern,st*3.5).a;
    float dull=clamp(dot(under,vec3(.255,.58,.165)),0.,1.8);
    vec3 light=vec3(.094,.128,.18)+vec3(.69,.715,.75)*residue.w;
    vec3 snow=light*(.68+.33*pockets+.22*crystal)+min(under*.24,vec3(.32))+.053*dull;
    return mix(under,snow,coat*(.77+.22*residue.x));
  }
  float arc(vec2 at,vec2 anchor,float r0,float r1,float start,float angle){
    vec2 d=at-anchor;
    float radius=length(d);
    float theta=atan(d.y,d.x);
    float span=smoothstep(start-.02,start+.015,theta)*
      (1.-smoothstep(start+angle*glassMove.z-.017,start+angle*glassMove.z+.019,theta));
    return span*smoothstep(r0-.012,r0+.009,radius)*(1.-smoothstep(r1-.01,r1+.011,radius));
  }
  float sweptFront(vec3 p){
    float v=(p.z+1.01)/.955;
    float u=p.x/(.82-.16*v);
    v=(p.z+1.01-(.165-.11*v)*u*u)/.955;
    vec2 at=vec2(p.x,v*${Ce});
    return max(${Vt.map(n=>`arc(at,vec2(${n.x},${n.y}),${n.inner},${n.outer},${n.start},${n.travel})`).join(",")});
  }
  vec3 paneDeposits(vec3 under,vec3 p,float side,float open,out float density){
    float h=glassMove.x*open;
    vec2 st=side>.5?vec2(p.z,p.y+.5*h):vec2(p.x,p.z-.32*p.y);
    vec4 grit=texture2D(surfacePattern,st*vec2(1.12,1.67));
    float edge=side>.5?smoothstep(.26,.37,abs(p.y-1.14)*1.98):
      max(smoothstep(.47,.7,abs(p.x)),smoothstep(.89,1.0,abs(p.z)*((p.z<0.)?1.:.595)));
    float clearPane=0.;
    if(side<.5&&p.z<0.){
       clearPane=sweptFront(p);
       float corners=length(vec2(p.x*1.23,(p.y-1.159)*2.87));
       edge=max(edge,smoothstep(.62,1.,corners));
    }else if(side<.5){
       edge=max(edge,smoothstep(.68,1.13,length(vec2(p.x*1.41,(p.y-1.16)*2.77))));
    }
    edge*=1.-.91*clearPane;
    float ice=smoothstep(.858,1.066,residue.z*edge*.714+islands(st));
    float cold=residue.z*ice;
    float droplets=smoothstep(.65,.89,grit.a)*residue.y;
    float streaks=texture2D(surfacePattern,st*vec2(1.7,.32)+vec2(0.,glassMove.y)).b;
    float damp=droplets*(.35+.65*streaks)*(1.-.84*clearPane);
    vec3 glint=vec3(.095,.142,.22)+vec3(.27*residue.w);
    vec3 surface=under*(1.-.32*damp)+glint*(damp*(.41+.96*grit.g));
    density=cold*.16;
    return mix(surface,vec3(.12,.17,.24)+residue.w*.62+glint*grit.a,cold*.81);
  }
`;var $0=`
  uniform samplerCube roadside;
  uniform float presentProbe;
  uniform vec3 captureOrigin;
  vec3 localReflection(vec3 eyeToSurface,vec3 normalWorld,vec3 p,float lod){
    vec3 R=reflect(eyeToSurface,normalWorld);
    // Parallax correction on the banks, glass parapets and road. Near the
    // horizon the approximation smoothly yields to a distant environment.
    vec3 ray=p-captureOrigin;
    vec3 wall=sign(R)*vec3(12.,12.,32.);
    if(R.y<0.)wall.y=-1.26;
    vec3 t=(wall-ray)/(R+vec3(.000003));
    float distanceToFace=max(.35,min(min(t.x,t.y),t.z));
    vec3 dir=ray+R*distanceToFace;
    vec3 value=textureLod(roadside,dir,lod).rgb;
    return min(vec3(6.),value)*presentProbe;
  }
`,sc=class{cube=new Vn(192,{type:He,magFilter:Xa,minFilter:Ie,generateMipmaps:!0});rig=new hs(.32,236,this.cube);cursor=0;ready=!1;last=1/0;period=0;lighting={surfacePattern:{value:null},residue:{value:new Pa},glassMove:{value:new F},roadside:{value:this.cube.texture},presentProbe:{value:0},captureOrigin:{value:new F}};constructor(){this.rig.layers.enable(2),this.rig.coordinateSystem=Yt,this.rig.updateCoordinateSystem(),this.cube.texture.name="Passing city"}coat(a,e){a.onBeforeCompile=t=>{Object.assign(t.uniforms,this.lighting);let i=`varying vec3 coatPoint; varying vec3 panel; varying float sideFactor;
`;t.vertexShader=i+t.vertexShader.replace("#include <project_vertex>",`
        coatPoint=(modelMatrix*vec4(transformed,1.)).xyz;
        panel=position;
        sideFactor=abs(objectNormal.x);
        #include <project_vertex>`);let r=e?`
          float onSide=step(.68,sideFactor);
          float movable=onSide*step(panel.x,-.46)*step(panel.z,.68);
          float edge=1.318-.48*max(.0,-panel.z-.012)+.022*panel.z-.5*glassMove.x-panel.y;
          if(movable>.5&&glassMove.x>.0001&&edge<0.)discard;
          float iceOpacity;
          outgoingLight=paneDeposits(outgoingLight,panel,onSide,movable,iceOpacity);
          diffuseColor.a=min(1.,diffuseColor.a+iceOpacity);
          if(movable>.5&&glassMove.x>.01&&edge<.005)outgoingLight+=vec3(.13,.20,.28);
        `:`
          outgoingLight=dusting(outgoingLight,panel,inverseTransformDirection(normal,viewMatrix));
        `;t.fragmentShader=$0+rc+i+t.fragmentShader.replace("#include <opaque_fragment>",`
        if(presentProbe>.001){
          vec3 E=normalize(coatPoint-cameraPosition);
          vec3 W=inverseTransformDirection(normal,viewMatrix);
          float F=pow(1.-clamp(dot(-E,W),0.,1.),4.);
          vec3 sceneLight=localReflection(E,W,coatPoint,${e?"0.82":"1.54"});
          outgoingLight=outgoingLight*(1.-presentProbe*.36)+sceneLight*(${e?".151+.55*F":".085+.37*F"});
        }
        ${r}
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>e?"probe_windows":"probe_carbon"}refresh(a,e,t,i,r){let s=r!=="performance"&&(t.view!=="cockpit"||r==="ultra");if(this.lighting.presentProbe.value=s?1:0,!s){this.ready=!1;return}let o=t.frame.position.z;if(Math.abs(o-this.last)>5.5&&(this.ready=!1),this.ready&&Math.abs(o-this.last)<.035&&++this.period<6)return;this.period=0,this.rig.position.set(0,1.26,-.12).applyMatrix4(t.chassis.matrixWorld),this.lighting.captureOrigin.value.copy(this.rig.position),this.rig.updateMatrixWorld();let f=i.floor.settings.mirrorOn.value;i.floor.settings.mirrorOn.value=0,t.frame.visible=!1;let h=this.ready?r==="ultra"?3:r==="native"?2:1:6,c=[0,1,4,5,2,3];for(let l=0;l<h;l++){let d=c[this.cursor];this.cursor=(this.cursor+1)%6,this.cube.texture.generateMipmaps=l===h-1;let u=this.rig.children[d];u instanceof yi&&(a.setRenderTarget(this.cube,d),a.render(e,u))}this.last=o,this.ready=!0,i.floor.settings.mirrorOn.value=f,t.frame.visible=!0}};function S3(n){let a=new Map,e=new Map,t=n.clone();return g3(n,t,function(i,r){a.set(r,i),e.set(i,r)}),t.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,s=a.get(i),o=s.skeleton.bones;r.skeleton=s.skeleton.clone(),r.bindMatrix.copy(s.bindMatrix),r.skeleton.bones=o.map(function(f){return e.get(f)}),r.bind(r.skeleton,r.bindMatrix)}),t}function g3(n,a,e){e(n,a);for(let t=0;t<n.children.length;t++)g3(n.children[t],a.children[t],e)}var H3=globalThis.__nightAssets[1];var w3=.164,C3=Math.PI*2/3,R0=new F(0,-Math.sin(.73),Math.cos(.73));function pn(n,a){let e=n.getObjectByName(a);if(!(e instanceof Kn))throw new Error("Missing glove joint "+a);return e}var Qs=class{knuckle;middle;distal;constructor(a,e){this.knuckle=pn(a,e),this.middle=pn(a,e+"PIP"),this.distal=pn(a,e+"DIP")}bend(a,e,t,i){this.knuckle.rotation.set(i,a,0),this.middle.rotation.y=e,this.distal.rotation.y=t}},oc=class{palm;wrist;elbow;inverse=new Mt;thumb;fingers;thumbTip;index;middle;ring;little;target=new F;pole=new F;arm=new F;twist=new Mt;root;side;load=0;pull=0;lean=0;approachBlade=0;angle=w3;release=0;previous=0;velocity=0;support=0;constructor(a,e){this.root=a,this.side=e,this.root.name=e>0?"DriverRight":"DriverLeft",this.root.scale.x=e,this.palm=pn(a,"Palm"),this.wrist=pn(a,"Wrist"),this.elbow=pn(a,"Elbow"),this.thumb=pn(a,"Thumb"),this.fingers=pn(a,"Curl"),this.thumbTip=pn(a,"ThumbTip"),this.index=new Qs(a,"Index"),this.middle=new Qs(a,"Middle"),this.ring=new Qs(a,"Ring"),this.little=new Qs(a,"Little")}update(a,e,t,i){let r=a*this.side,s=Math.abs(r),o=w3-this.side*.009,f=o+r,h=0,c=r>0?.576:1.088;for(let Ma=r>0?.828:1.412;Ma<s;Ma+=C3){let wa=aa(Ma,Ma+c,s);f-=Math.sign(r)*wa*C3,h=4*wa*(1-wa)}let l=!this.root.visible;l&&(this.angle=f,this.previous=a,this.release=0,this.velocity=0);let d=f-this.angle;for(let Ma=e;Ma>1e-8;){let wa=Math.min(Ma,.008333333333333333),be=f-this.angle,Ke=k(Math.sqrt(136*Math.abs(be)),4.5,8.35),Q=k(be/wa,-Ke,Ke);this.velocity+=k(Q-this.velocity,-94*wa,94*wa),this.angle=k(this.angle+this.velocity*wa,-1.29,1.22),Ma-=wa}let u=Math.abs(a-this.previous)/Math.max(e,1e-4),m=Math.max(0,Math.abs(d)-4.5*e),I=Math.max(h*(.38+.62*aa(.04,.48,u)),.42*aa(.04,.44,m));this.release=ga(this.release,I,I>this.release?37:17,e),this.previous=a,h=this.release,f=this.angle;let M=Math.cos(f),p=Math.sin(f),R=f-r,y=Math.abs(Math.sin(.5*(R-o)))*2,$=1-aa(.08,.41,y),U=this.side>0?i?.paddleRight:i?.paddleLeft,N=i?.elapsed??0,V=i?.brake??0,K=k((i?.lateral??0)*this.side*.13,-1,1),b=(i?.shake??0)*Math.sin(45*N+this.side),J=k(.58*V-.51*K+.26*Math.abs(b));this.lean=ga(this.lean,K,8.8,e),this.load=ga(this.load,J,15,e),this.pull=ga(this.pull,$*aa(0,.78,U??0),this.pull<(U??0)?78:27,e),this.approachBlade=l?$:ga(this.approachBlade,$,25,e);let T=this.pull,w=this.load,C=this.approachBlade*(1-h),L=.011*h-85e-5*w;this.root.rotation.z=this.side*R,this.root.position.set(this.side*L*Math.cos(R),L*Math.sin(R),.69*L);let A=.37*aa(.18,1.28,-f)-.24*aa(.33,1.2,f),q=-.158+.088*T+A*(1-.95*C)-.018*w+.0036*Math.sin(2.55*N);this.palm.rotation.y=q;let j=R+.21,v=Math.max(1-aa(.38,.655,Math.abs(Math.sin(j)-.05)),Math.sin(j)<0?1-aa(.32,.56,Math.abs(Math.cos(j))):0),X=Math.max(v,.68*aa(5,13,u));this.support=l?X:ga(this.support,X,36,e);let ia=aa(.002,.122,y),la=.316+.776*Math.max(this.support,.12)*(1-C*(1-ia));this.thumb.position.z=.0435+.027*la+.001*T+.011*h-.047*Math.min(0,A)*(1-C),this.thumb.rotation.set(.055+.028*w-.04*T,-.028+.44*la+.32*h+.067*T,-.23+.21*h),this.thumbTip.rotation.y=.04-.025*T+.15*h,this.fingers.rotation.y=-.25*h-.093*la*(1-C),this.index.bend(.012-.05*T,-.048-.16*h-.092*T,-.096-.21*h-.043*T,.009+.023*T),this.middle.bend(.099*C,-.138-.118*C-.245*h+.004*T,-.638*C-.32*h,-.013*T),this.ring.bend(.023*w,-.086-.21*h-.037*T,-.081-.148*h,.009*h),this.little.bend(-.035-.055*h,-.015-.27*h-.021*T,.103-.31*h,-.035*h);let Va=Math.sin(q),Ya=Math.cos(q),ie=.1662+L+.007*Ya+.088*Va,za=ie*M+.043*p,O=ie*p-.043*M,W=.69*L+.088*Ya-.007*Va,pa=.0027*Math.sin(2.55*N-.35),Ja=this.target.set((t?.173:.179)-za+(t?0:.021*this.lean),(t?-.12:-.067)-O+(t?0:pa+.003*b),(t?.59:.605)-W+(t?0:-.023*w+.006*b)),ba=Ja.length(),ae=Math.min(.613,ba);Ja.divideScalar(ba);let qe=.295,S=.335,Re=.5*(ae*ae+qe*qe-S*S)/ae,ja=Math.sqrt(Math.max(0,qe*qe-Re*Re)),Ha=this.pole.set(.385+.135*this.lean+.049*T,-1,.09*w);Ha.addScaledVector(Ja,-Ha.dot(Ja)).normalize();let ya=this.arm.copy(Ja).multiplyScalar(Re).addScaledVector(Ha,ja);Ja.multiplyScalar(ba).sub(ya),this.intoPalm(ya,p,M,Va,Ya),this.wrist.quaternion.setFromUnitVectors(R0,ya.normalize()),this.wrist.quaternion.multiply(this.twist.setFromAxisAngle(R0,.21*f+.083*T+.042*this.lean)),this.intoPalm(Ja,p,M,Va,Ya),Ja.applyQuaternion(this.inverse.copy(this.wrist.quaternion).invert());let Ue=t?Ja.length()/.499:1;this.elbow.scale.set(1,Ue,Ue),this.elbow.quaternion.setFromUnitVectors(R0,Ja.normalize())}intoPalm(a,e,t,i,r){let s=a.x*t+a.y*e;a.set(s*r-a.z*i,a.y*t-a.x*e,s*i+a.z*r)}},fc=class n{steering;hands;pilot;helmet;constructor(a,e){this.steering=a;let t=e.getObjectByName("Pilot"),i=t?.getObjectByName("PilotHelmet");if(!t||!i)throw new Error("Missing driver silhouette");this.pilot=t.removeFromParent(),this.helmet=i,a.parent?.add(t);let r=a.getObjectByName("Steering_Nappa"),s=a.parent?.parent?.getObjectByName("Cabin_Anthracite"),o=s instanceof Ua&&s.material instanceof Le?s.material:null,f=r instanceof Ua&&r.material instanceof Le?r.material:null;e.traverse(h=>{if(!(h instanceof sr))return;h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0;let c=h.material;if(!(c instanceof Le))return;let l=c.name==="Lambskin",d=l?f:o;d&&(c.map=d.map,c.normalMap=d.normalMap,c.normalScale.setScalar(l?.38:.47),c.roughnessMap=d.roughnessMap,c.roughness=l?.91:1,c.side=ut,l&&c.vertexColors&&(c.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>",`
              #include <roughnessmap_fragment>
              float tissue=smoothstep(.17,.39,(vColor.r-vColor.b)/max(.003,vColor.r));
              roughnessFactor=mix(roughnessFactor,clamp(.57+.22*(roughnessFactor-.5),.42,.72),tissue);
            `).replace("#include <normal_fragment_maps>",`
              #include <normal_fragment_maps>
              normal=normalize(mix(normal,nonPerturbedNormal,.76*tissue));
            `)},c.customProgramCacheKey=()=>"driver-fingertips"))}),this.hands=[new oc(S3(e),-1),new oc(e,1)];for(let h of this.hands)a.add(h.root);this.update(0,!1)}static async load(a){let e=await new Hn().loadAsync(H3);return new n(a,e.scene)}update(a,e,t=!1,i){if(this.pilot.visible=e&&t,this.pilot.visible){let r=k(this.steering.rotation.z*.164,-.204,.204);this.helmet.rotation.y=ga(this.helmet.rotation.y,r,5,a),this.helmet.rotation.z=ga(this.helmet.rotation.z,r*.21,3.5,a)}for(let r of this.hands)e&&r.update(this.steering.rotation.z,a,t,i),r.root.visible=e}};function D3(n){let t=new Uint16Array(524288);for(let o=0;o<256;o++){let f=(o/256-.5)*Math.PI,h=Math.tan(f);for(let c=0;c<512;c++){let l=(c/512-.5)*Math.PI*2,d=Math.cos(l+1.36),u=Math.cos(l+3.08),m=Math.abs(u),I=d>.567&&h>-.06&&h<.54-.176*(1-d),M=d<-.887&&h>-.04&&h<.213,p=m>.655&&h>-.17&&h<(u>0?.67:.376),R=m>.455&&d<-.58&&h>-.025&&h<.329,y=I||M||p||R,$=y&&Math.abs(u-.795)<.034&&d>0,U=Math.abs(d+.39)<.066||Math.abs(d-.643)<.028,N=y&&Math.abs(h-.218-.031*Math.cos(14*l))<.024,V=(.5+.5*Math.cos(11*l))**3,K=$||U?.012:y?.66+aa(.018,.19,h)*.86+(N?3.3:.49*V):.018+.031*V+.013*Math.sin(h*2.41),b=u>0&&d<.58,J=(o*512+c)*4;t[J]=Wt.toHalfFloat(K*(b?.95:.685)),t[J+1]=Wt.toHalfFloat(K*(b?.845:.863)),t[J+2]=Wt.toHalfFloat(K*(b?.72:1)),t[J+3]=Wt.toHalfFloat(1)}}let i=new me(t,512,256,Fe,He);i.mapping=Tn,i.needsUpdate=!0;let r=new Fn(n),s=r.fromEquirectangular(i);return i.dispose(),r.dispose(),s.texture}var hc=class{lamp;constructor(a=!1){if(!a){this.lamp=new Qn(16777215,0,3.46,2);return}let e=new hn(16777215,0,3.49,1.049,.47,2);e.target.position.set(-.217,.851,-.279),e.castShadow=!0,e.shadow.mapSize.set(768,768),e.shadow.camera.near=.083,e.shadow.bias=-23e-5,e.shadow.normalBias=.00119,e.shadow.autoUpdate=!1,this.lamp=e}strength=0;z=0;x=0;y=0;warmth=0;reset(){this.strength=this.z=this.x=this.y=this.warmth=0}add(a,e){let t=a.z,i=Math.abs(t),r=Math.abs(a.x),s=(1-aa(e.tunnel?3.1:8.3,e.tunnel?8.7:21,i))/(1+.0034*t*t+.014*r*r),f=.55+.3*aa(.05,.58,r/Math.max(.95,a.y))+.22*aa(.55,5.6,i),h=s*f*e.size,c=e.tunnel?.164:.128;this.strength+=h,this.z+=h*k(t*c,-2.16,2.32),this.x+=h*k(a.x*(c+.047),-1.53,1.72),this.y+=h*k(a.y*.084,.22,.63),this.warmth+=e.warm*h}apply(a,e){let t=this.strength,i=this.lamp;if(t<.001||a<.001){i.intensity=0;return}i.position.set(this.x/t,1.095+this.y/t,this.z/t-.11);let r=k(this.warmth/t);if(i.color.setRGB(de(.58,1,r),de(.795,.476,r),de(1,.177,r)),i.intensity=t*a,i instanceof hn){let s=Math.abs(i.position.z+.3);i.position.set(-.757,.959+.47*this.y/t,k(i.position.z*.59,-1.11,.985)),i.intensity*=.26+.15*aa(.15,1.27,s),i.shadow.intensity=e?.77:0,i.shadow.needsUpdate=e&&i.intensity>.003}}},cc=class{constructor(a){this.scene=a;this.rim.target.position.set(-.29,.81,-.19),this.rim.position.set(.17,1.92,-2.57),this.sun.position.set(-1.64,2.73,-1.36),this.sun.target.position.set(-.23,.885,-.201),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1536,1536),this.sun.shadow.bias=-28e-5,this.sun.shadow.normalBias=.00163,Object.assign(this.sun.shadow.camera,{left:-.94,right:.94,bottom:-.75,top:.75,near:.23,far:6}),this.sun.shadow.camera.updateProjectionMatrix(),this.cluster.position.set(-.36,.927,-.358),this.left.lamp instanceof hn&&a.add(this.left.lamp.target),this.back.target.position.set(-.347,.81,-.31),a.add(this.sun,this.sun.target,this.fill,this.rim,this.rim.target,this.left.lamp,this.right.lamp,this.cluster,this.back,this.back.target)}spill=new F;shadows=!0;left=new hc(!0);right=new hc;matrix=new Ia;pt=new F;back=new ri(14020351,0);fill=new lr(11980538,10191480,.5);rim=new ri(12969215,.42);cluster=new Qn(16736549,.01,.52,1.85);sun=new ri(16767160,1);update(a,e,t,i,r){this.matrix.copy(i).invert(),this.left.reset(),this.right.reset();for(let I of a){let M=I.p;Math.abs(M[2]+e.s)>24||(this.pt.set(M[0],M[1],M[2]).applyMatrix4(this.matrix),this.pt.x<0?this.left.add(this.pt,I):this.right.add(this.pt,I))}let s=t.daylight*(1-r),o=1-s,f=1-.35*t.rain-.4*t.snow,h=t.sunset*(1-r),c=2.94*t.flash*(1-r);this.left.apply(o*1.36*(.91+.4*t.window),this.shadows),this.right.apply(o*1.48,!1);let l=(this.left.strength+this.right.strength)*.5,d=.04+2*l;this.spill.set(k((this.left.z+.58*this.right.z)/d,-1,1),Math.min(1.5,l*o+c*.75),(this.left.warmth+this.right.warmth)/d);let u=0,m=0;if(e.trafficEnabled)for(let I of e.traffic){if(I.rear||I.s>=e.s||I.s<e.s-58)continue;let M=e.s-I.s,p=I.offset-e.offset,R=(1-aa(2,56,M))*(.95-.62*aa(1,8,Math.abs(p)));m+=R*p/(M+1.35),u+=R}this.back.position.set(-1.49+k(m*1.32,-1.62,1.18),1.59,2.58),this.back.intensity=.1+.48*s+o*(.019+.37*k(u,0,1.58)+.21*l),this.back.color.setRGB(.642+.31*h,.806,1-.235*h),this.scene.environmentIntensity=.183+.097*l*o+1.128*s+.071*r+.37*c,this.fill.intensity=.56+1.55*s+c*.32+.22*r,this.rim.intensity=.51+.85*l*o+c+s*.92+.22*r,this.rim.color.setRGB(.55+.45*h,.788,1-.67*h),this.sun.intensity=.24+.34*l*o+c+s*2.52*f+.18*r+h*.88,this.sun.color.setRGB(.73+.27*s+.27*h,.82-.27*h,1-.21*s-.64*h),this.cluster.intensity=.012*o+.002}};var dc={driver:"Driver",focus:"Road",wide:"Wide"},U0=["driver","focus","wide"],Er={driver:{x:-.365,y:1.139,z:.291,pitch:-.103,width:1.09},focus:{x:-.365,y:1.115,z:.212,pitch:-.067,width:.936},wide:{x:-.365,y:1.155,z:.345,pitch:-.171,width:1.236}},fi=class{constructor(a){this.v=a}velocity=0;set(a){this.velocity=0,this.v=a}update(a,e,t){let i=Math.exp(-a*t),r=this.v-e,s=this.velocity+t*r;return this.velocity=i*(this.velocity-s*t*a),this.v=e+i*(r+s*a)}},lc=class{seat="driver";x=new fi(Er.driver.x);y=new fi(Er.driver.y);z=new fi(Er.driver.z);lens=new fi(Er.driver.width);tilt=new fi(Er.driver.pitch);gSide=new fi(0);gFore=new fi(0);aim=new fi(0);blur=new fi(0);surface=new fi(0);gear=0;last=-1;onset=0;push=0;choose(a,e=!1){if(this.seat=a,e){let t=Er[a];this.x.set(t.x),this.y.set(t.y),this.z.set(t.z),this.tilt.set(t.pitch),this.lens.set(t.width)}}next(a=!1){this.choose(U0[(U0.indexOf(this.seat)+1)%U0.length],a)}pose(a,e,t,i,r){let s=Er[this.seat],o=Math.abs(e.speed),f=aa(9,67,o),h=aa(.3,11,o);this.last<0||this.last>e.elapsed?(this.gSide.set(0),this.gFore.set(0),this.aim.set(0),this.surface.set(0),this.blur.set(f),this.onset=this.push=0):e.gear!==this.gear&&h>.2&&(this.onset=e.elapsed,this.push=(e.gear>this.gear?1:-1)*k((Math.abs(e.acceleration)-.4)*.32)),this.gear=e.gear,this.last=e.elapsed;let c=e.s,l=e.elapsed-this.onset,d=this.push*l*Math.exp(-20*l)*49,u=this.gSide.update(a,k(e.lateral,-11,11),17),m=this.gFore.update(a,k(e.acceleration,-11,8),15),I=Br(c+Math.min(o*.47,23))*Math.min(23,o*.45),M=this.aim.update(a,h*k(.54*I+(e.cruise?0:.013*e.steer)+85e-5*e.lateral-.12*e.yaw,-.042,.042),20),p=this.blur.update(a,f,3.95),R=this.surface.update(a,h*(93e-5*Math.sin(c*.51)+7e-4*Math.sin(c*1.29+2)+49e-5*Math.sin(c*2.38+Math.sin(c*.25))),48),y=e.shake,$=e.elapsed,U=this.x.update(a,s.x,13.5),N=this.y.update(a,s.y,13.5),V=this.z.update(a,s.z,13.5),K=this.tilt.update(a,s.pitch,13.5),b=this.lens.update(a,s.width,13.5),J=360/Math.PI*Math.atan(b/k(t,1.31,2.14));return{x:U+r*(-u*.0024+Math.sin(51*$)*y*.013),y:N+i+r*(R+Math.sin(86*$)*y*.0085-.0017*d),z:V+r*(m*.00252+.0043*d),pitch:K+r*(m*76e-5+.0018*d+y*.009*Math.sin($*56)+R*.21),yaw:M*r,roll:r*(u*84e-5+Math.sin(41*$)*y*.012),fov:k(J+r*(3.38*p+Math.max(0,m)*.089),48,89)}}};var uc=class{lift=0;out={x:0,y:0,z:0,widen:0};reset(){this.lift=0}place(a,e,t,i,r){let s=Math.cos(a.yaw),o=Math.sin(a.yaw),f=k(t*Math.sin(e-a.yaw),Xe+.84-a.offset,ve-.81-a.offset),h=t*Math.cos(e-a.yaw),c=Math.hypot(f,h),l=.81+3.85*(1-aa(0,5.68,c)),d=0,u=0;if(a.trafficEnabled)for(let I of a.traffic){let M=a.s-I.s;if(Math.abs(M)>12)continue;let p=I.offset-a.offset;if(Math.abs(p)>9.1)continue;let R=.5*I.length,y=1.16,$=f/y,U=h/R,N=p/y,V=M/R,K=k(($*N+U*V)/Math.max(.001,$*$+U*U),.07,1),b=Math.hypot(K*$-N,K*U-V),J=I.type===3?2.45:I.type===2?2.02:1.81,T=.86+(J-.86)/Math.max(.32,K-.16);d=Math.max(d,(1-aa(.88,1.66,b))*Math.max(0,Math.min(4.58,T)-i)),Math.abs(p-f)<1.22&&Math.abs(M-h)<R+.31&&(u=Math.max(u,J))}this.lift=ga(this.lift,d,d>this.lift?15:4.8,r);let m=Math.min(4.68,Math.max(u,i+this.lift,l));return this.out.x=f*s+h*o,this.out.z=h*s-f*o,this.out.y=m,this.out.widen=17*(1-aa(3.86,6.17,Math.hypot(c,m-.8))),this.out}};function b0(n,a,e,t=!1){let i=new me(n,a,e);return i.wrapS=i.wrapT=ge,i.generateMipmaps=!0,i.anisotropy=8,i.minFilter=Ie,i.magFilter=Xa,t&&(i.colorSpace=ye),i.needsUpdate=!0,i}function To(n){let e=n==="dash"?77:n==="leather"?62:n==="weave"?44:110,t=ne(e+171),i=Float32Array.from({length:e*e*3},()=>t()),r=new Float32Array(512*512),s=new Uint8Array(512*512*4),o=new Uint8Array(512*512*4),f=new Uint8Array(512*512*4);for(let h=0;h<512;h++)for(let c=0;c<512;c++){let l=c+h*512,d=c/512*e,u=h/512*e,m=Math.floor(d),I=Math.floor(u),M=0;if(n==="weave"){let $=d-m-.5,U=u-I-.5,N=(m+I)%4<2,V=N?$:U,K=k(1-Math.abs(V*2.01)**3),b=.12*Math.sin(6*Math.PI*V*2);M=(.08+K*(N?.78:.35)+b)*.88+t()*.11}else{let $=80,U=80;for(let K=I-1;K<=I+1;K++)for(let b=m-1;b<=m+1;b++){let J=3*((K+e)%e*e+(b+e)%e),T=d-b-i[J],w=u-K-i[J+1],C=T*T+w*w+.08*i[J+2];C<$?(U=$,$=C):U=Math.min(U,C)}let N=k((U-$)*4)**.57,V=n==="knit"?.18*Math.sin(Math.PI*2*(u+d)):0;M=k(.15+.47*N+.15*t()-.087*$+V+t()*.14)}r[l]=M;let p=l*4,R=n==="weave"?126+M*129:n==="knit"?176+M*73:183+M*71,y=n==="weave"?.35:n==="leather"?.62:.77;for(let $=0;$<3;$++)o[p+$]=R,f[p+$]=255*k(y+(.5-M)*.266+t()*.053);o[p+3]=f[p+3]=255}for(let h=0;h<512;h++)for(let c=0;c<512;c++){let l=(c+h*512)*4,d=r[(c+1)%512+h*512]-r[(c+512-1)%512+h*512],u=r[c+(h+1)%512*512]-r[c+(h+512-1)%512*512];s[l]=k(.5-.6*d)*255,s[l+1]=k(.5-.6*u)*255,s[l+2]=245,s[l+3]=255}return{base:b0(o,512,512,!0),normal:b0(s,512,512),rough:b0(f,512,512)}}function v3(n,a,e,t,i){let r=n.geometry,s=r.getAttribute("position"),o=r.getAttribute("normal"),f=new Float32Array(s.count*2);for(let h=0;h<s.count;h++){let c=s.getX(h),l=s.getY(h),d=s.getZ(h),u=Math.abs(o.getX(h)),m=Math.abs(o.getY(h)),I=Math.abs(o.getZ(h)),M=u>Math.max(m,I)?d:c,p=m>Math.max(u,I)?-d:l;f[h*2]=(M*.968-p*.25)*t,f[h*2+1]=(M*.25+p*.968)*t}r.setAttribute("uv",new re(f,2)),a.map=e.base,a.normalMap=e.normal,a.normalScale.setScalar(i),a.roughnessMap=e.rough,a.roughness=1,a.needsUpdate=!0}function B3(n){let t=new Uint16Array(2097152),i=ne(1645),r=Array.from({length:128},()=>({h:i()*.083+.505,lit:i()}));for(let h=0;h<512;h++)for(let c=0;c<1024;c++){let l=c/1024,d=h/512,u=(c+h*1024)*4,m=r[Math.floor(l*128)],I=d>m.h,M=!I&&d>.489&&Math.floor(c*.5)%4&&Math.floor(h*.5)%5&&i()>.63&&m.lit>.36,p=0,R=0,y=0;if(I){let $=.1+.62*Math.pow(Math.max(0,1-d),2);p=$*.52,R=$*.72,y=$}else M?(p=1.39,R=.83,y=.47):d>.5?(p=.028,R=.041,y=.068):(p=.025,R=.026,y=.028);for(let $=0;$<9;$++){let U=$*.112+.052,N=Math.abs(d-.607-.074*Math.sin($*2)),V=Math.abs(l-U),K=k(1-Math.max(V/($%3?.022:.061),N/.005))*23+.45*k(1-N/.086-V/.061)**3,b=$%4<=1?.05:.92;p+=K*de(.57,1,b),R+=K*de(.82,.59,b),y+=K*de(1,.21,b)}t[u]=Wt.toHalfFloat(p),t[u+1]=Wt.toHalfFloat(R),t[u+2]=Wt.toHalfFloat(y),t[u+3]=Wt.toHalfFloat(1)}let s=new me(t,1024,512,Fe,He);s.mapping=Tn,s.needsUpdate=!0;let o=new Fn(n),f=o.fromEquirectangular(s);return o.dispose(),s.dispose(),f.texture}var L3=globalThis.__nightAssets[2];var q3=globalThis.__nightAssets[3];async function G3(){let n=new hr,[a,e]=await Promise.all([n.loadAsync(L3),n.loadAsync(q3)]);for(let i of[a,e])i.wrapS=i.wrapT=ge,i.anisotropy=8,i.flipY=!1,i.colorSpace=Ui,i.needsUpdate=!0;let t=To("leather");for(let i of[t.base,t.normal,t.rough])i.repeat.set(1.29,1.71);return{normal:a,arm:e,pad:t}}var A3=`
varying vec3 localSeat;
varying vec3 leatherN;
`,dy=`
vec3 leatherNg=normalize(leatherN);
vec3 axisWeight=abs(leatherNg);
axisWeight*=axisWeight;axisWeight*=axisWeight;
axisWeight/=max(.001,axisWeight.x+axisWeight.y+axisWeight.z);
vec3 texCoord=localSeat*finishParams.x;
vec2 hideA=texture2D(roughnessMap,texCoord.yz).rg;
vec2 hideB=texture2D(roughnessMap,texCoord.zx).rg;
vec2 hideC=texture2D(roughnessMap,texCoord.xy).rg;
vec2 skin=hideA*axisWeight.x+hideB*axisWeight.y+hideC*axisWeight.z;
float useMark=finishParams.w*smoothstep(.084,.155,abs(localSeat.x))*(1.-smoothstep(.065,.126,abs(localSeat.y)));
float roughnessFactor=clamp(finishParams.y+(skin.g-.50)*.82-useMark*.07,.23,.89);
diffuseColor.rgb*=mix(.33,1.13,skin.r)*mix(.8,1.10,skin.g);
`,uy=`
// The projections use the same scalar height convention, so subtracting
// their normal component keeps the relief continuous across the round rim.
vec2 aHide=texture2D(normalMap,texCoord.yz).xy*2.-1.;
vec2 bHide=texture2D(normalMap,texCoord.zx).xy*2.-1.;
vec2 cHide=texture2D(normalMap,texCoord.xy).xy*2.-1.;
vec3 gHide=vec3(0.,aHide)*axisWeight.x+vec3(bHide.y,0.,bHide.x)*axisWeight.y+vec3(cHide,0.)*axisWeight.z;
gHide-=leatherNg*dot(leatherNg,gHide);
normal=normalize(normal+normalMatrix*gHide*finishParams.z*(1.-useMark*.31));
`;function N0(n){let a=`varying vec3 localSeat;
`;n.vertexShader=a+n.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    localSeat=position;`),n.fragmentShader=a+n.fragmentShader}function x3(n,a,e){let t=n.name.startsWith("Steering_"),i=a.name==="Nappa";if(t&&!i&&n.geometry.hasAttribute("uv")){let o=a.clone();o.color.setHex(3882049),o.map=e.pad.base,o.normalMap=e.pad.normal,o.normalScale.set(1.04,1.16),o.roughnessMap=e.pad.rough,o.roughness=.837,o.onBeforeCompile=f=>{N0(f),f.fragmentShader=f.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          float r=length(localSeat.xy-vec2(0.,.004));
          float seal=smoothstep(.021,.025,r)*(1.-smoothstep(.025,.034,r));
          float rolled=(1.-smoothstep(.029,.038,localSeat.z));
          float sheen=1.-smoothstep(.023,.039,r);
          roughnessFactor=clamp(roughnessFactor-.097*sheen,.33,.73);
          diffuseColor.rgb*=1.-.53*seal-.33*rolled;`)},o.customProgramCacheKey=()=>"e92-pebbled-cover",n.material=o;return}let r=a.clone();if(r.side=_a,r.normalMap=e.normal,r.roughnessMap=e.arm,r.color.setHex(t?i?2237224:2961202:i?2303275:3289912),t&&n.geometry.getAttribute("uv")){r.normalScale.setScalar(.38),r.envMapIntensity=1.2,r.roughness=1,r.onBeforeCompile=o=>{N0(o),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
          vec2 hide=texture2D(roughnessMap,vRoughnessMapUv).rg;
          float polish=smoothstep(.104,.163,abs(localSeat.x))*(1.-smoothstep(.083,.142,abs(localSeat.y)));
          float grip=smoothstep(.157,.176,length(localSeat.xy));
          float edge=1.-smoothstep(.141,.157,length(localSeat.xy));
          float roughnessFactor=clamp(.327+(hide.g-.5)*.58-.047*polish-.016*grip+.064*edge,.214,.68);
          diffuseColor.rgb*=mix(.23,1.15,hide.r)*mix(.8,1.11,hide.g)*(1.-.22*edge);`)},r.customProgramCacheKey=()=>"e92-worn-nappa",n.material=r;return}let s=t?i?new Pa(5.69,.327,.36,1):new Pa(4.54,.523,1.24,0):i?new Pa(3.17,.51,.78,0):new Pa(4.56,.671,.98,0);r.onBeforeCompile=o=>{o.uniforms.finishParams={value:s},o.vertexShader=A3+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      localSeat=position;
      leatherN=normal;`),o.fragmentShader=A3+`uniform vec4 finishParams;
uniform mat3 normalMatrix;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",dy).replace("#include <normal_fragment_maps>",uy)},r.customProgramCacheKey=()=>"projected-hide-v2",n.material=r}function j3(n,a){let e=n.name.startsWith("Steering_");if(!(!e&&!n.name.startsWith("Cabin_")&&!n.name.startsWith("Paddle"))){if(e&&a.name==="Satin moulding"){let t=a.clone();t.onBeforeCompile=i=>{N0(i),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        vec2 p=localSeat.xy-vec2(0.,.004);
        float shoulder=smoothstep(-.006,.009,p.y);
        float shape=mix(1.86,2.54,shoulder);
        vec2 f=abs(p)/vec2(.0846,mix(.0833,.0577,shoulder));
        float distanceToLip=pow(pow(f.x,shape)+pow(f.y,shape),1./shape)-1.;
        float cavity=1.-smoothstep(-.013,.105,distanceToLip);
        float valley=1.-smoothstep(.003,.011,abs(localSeat.x));
        valley*=1.-smoothstep(-.106,-.074,localSeat.y);
        diffuseColor.rgb*=(1.-.52*cavity-.076*valley);
        roughnessFactor+=.092*cavity-.044*valley;`)},t.customProgramCacheKey=()=>"e92-switch-surround",n.material=t;return}if(["RoundelBlue","Enamel","PianoBlack","MBlue","MRed","MIndigo"].includes(a.name)){let t=new ot;Le.prototype.copy.call(t,a),Object.assign(t,{defines:{STANDARD:"",PHYSICAL:""}});let i=a.name==="PianoBlack";t.roughness=e?i?.218:.235:i?.195:.27,t.clearcoat=e?i?.42:.77:i?.46:.91,t.clearcoatRoughness=e?i?.173:.121:i?.132:.076,t.envMapIntensity=e?.88:.78,t.metalness=e?i?.17:.21:i?.13:.16,e&&a.name.startsWith("M")&&(t.clearcoat=.33,t.roughness=.32,t.envMapIntensity=.63),n.material=t}else if(a.name==="Keycaps"||a.name==="Gunmetal"||a.name==="SatinAluminum"||a.name==="Instrument bezels"){let t=a.clone();if(a.name==="Keycaps")t.color.setHex(e?3421498:2566445),t.roughness=e?.433:.497;else if(a.name==="Gunmetal")t.color.setHex(e?5329236:4737358),t.roughness=e?.32:.38,t.metalness=.51;else{let i=n.name.startsWith("Paddle");t.metalness=i?.52:.78,t.roughness=i?.367:.247,t.envMapIntensity=i?1.24:1.4}n.material=t}}}var my=lt.flatMap((n,a)=>n.kind==="tunnel"?[[n.at*Sa,(lt[a+1]?.at??96)*Sa]]:[]),Ts=`
float insidePortal(float meters){
  float along=mod(meters,${Za.toFixed(1)});
  float room=-50000.;
  ${my.map(([n,a])=>`room=max(room,min(along-${n.toFixed(1)},${a.toFixed(1)}-along));`).join(`
  `)}
  return room;
}
float shelter(float meters){
  return smoothstep(-.6,18.,insidePortal(meters));
}
const vec3 tunnelAir=vec3(.101,.076,.057);
`;function E0(n,a,e=1){let t=ne(a),i=new Uint8Array(n*n*4),r=new Float32Array(n*n),s=new Float32Array(n*n);for(let f=8;f<=n;f*=2){let h=Float32Array.from({length:f**2},()=>t()-.5);for(let c=0;c<n;c++){let l=c*f/n,d=Math.floor(l),u=(d+1)%f,m=l-d;for(let I=0;I<n;I++){let M=I*f/n,p=Math.floor(M),R=(p+1)%f,y=M-p,$=(h[d*f+p]*(1-y)+h[d*f+R]*y)*(1-m)+(h[u*f+p]*(1-y)+h[u*f+R]*y)*m;r[c*n+I]+=$*(f>=n/4?.4:.15),s[c*n+I]+=$*Math.pow(8/f,.52)}}}for(let f=0;f<n;f++)for(let h=0;h<n;h++){let c=f*n+h,l=c*4,d=r[f*n+(h+1)%n]-r[f*n+(h||n)-1],u=r[(f+1)%n*n+h]-r[((f||n)-1)*n+h];i[l]=255*k(.5+d*.94*e),i[l+1]=255*k(.5+u*.94*e),i[l+2]=255*k(.5+s[c]*.71),i[l+3]=255*k(.5+r[c]*.78)}let o=new me(i,n,n,Fe);return o.wrapS=o.wrapT=ge,o.magFilter=Xa,o.minFilter=Ie,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var py=`
varying vec2 lane;
varying vec3 wp;
varying vec4 reflected;
uniform mat4 mirrored;
void main(){
 vec4 world=modelMatrix*vec4(position,1.);
 lane=uv;
 wp=world.xyz;
 reflected=mirrored*world;
 gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(world.xyz-cameraPosition),1.);
}`,My=`
#include <packing>
uniform sampler2D sunDepth;
uniform mat4 toSun;
uniform float sunStrength,texel;
uniform sampler2D aggregate;
uniform sampler2D landscape;
uniform vec3 skyLight;
uniform vec3 mist;
uniform vec4 player;
uniform vec4 climate;
uniform vec4 rLight;
uniform vec4 carLights[10];
uniform vec4 poles[12];
${Ts}
${od}
uniform float day,beam,mirrorOn,storm;
varying vec2 lane;
varying vec3 wp;
varying vec4 reflected;

float sat(float x){return clamp(x,0.,1.);}
// Match the directional light's packed depth. Bilinear comparisons inside a
// tent filter retain a soft edge while thin gantry shadows move over paint.
float occluder(vec3 v,vec2 xy){
  return step(unpackRGBAToDepth(texture2D(sunDepth,xy)),v.z-.00048);
}
float sunshine(){
  if(sunStrength<.002)return 1.;
  vec4 clip=toSun*vec4(wp,1.);
  vec3 s=clip.xyz/clip.w;
  float edge=max(abs(s.x-.5),abs(s.y-.5));
  if(edge>.498||s.z<0.||s.z>1.)return 1.;
  vec2 pix=s.xy/texel-.5;
  vec2 f=fract(pix);
  vec2 uv=(floor(pix)+.5)*texel;
  float amount=0.;
  for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){
    vec2 q=vec2(float(x),float(y));
    vec2 weight=2.-abs(q-f);
    amount+=weight.x*weight.y*occluder(s,uv+q*texel);
  }
  return 1.-amount*.044*sunStrength*(1.-smoothstep(.36,.497,edge));
}
float line(float x,float w,float grad){return 1.-smoothstep(w-grad*.5,w+grad*.5,abs(x));}
float lightStreak(vec2 ray,vec2 delta,float poleH,float wide,float grain,float viewDist,float height){
  float f=dot(delta,ray);
  if(f<=.05)return 0.;
  // A specular reflection is strongest where the angles to the actual
  // source and the driver's eye coincide. Rough water broadens the lobe.
  float lateral=abs(dot(delta,vec2(-ray.y,ray.x)));
  float range=f+viewDist;
  float shape=abs(poleH*viewDist-f*height)*inversesqrt((f*f+poleH*poleH)*(viewDist*viewDist+height*height));
  float width=(.125+range*wide)*(.51+.56*grain);
  float transverse=1./(1.+pow(lateral/width,2.72));
  float wetCone=(.076+.057*grain)*(poleH<2.?.69:1.);
  float spread=1./(1.+shape*shape/(wetCone*wetCone));
  return transverse*spread*spread/(1.+range*.018+range*range*.00016);
}
void main(){
 vec2 xy=lane;
 vec2 delta=wp.xz-cameraPosition.xz;
 float viewDist=max(.01,length(delta));
 vec2 ray=delta/viewDist;
 float weight=1.-smoothstep(30.,250.,viewDist);
 float x=xy.x;
 float s=xy.y;
 float tube=shelter(s);
 float wet=climate.x*(1.-.93*tube),snow=climate.y*(1.-tube);
 float height=max(.65,cameraPosition.y-wp.y);
 vec4 detail=texture2D(aggregate,xy*vec2(.28,.248));
 vec4 flecks=texture2D(aggregate,xy*vec2(.87,.985));
 vec4 base=texture2D(aggregate,xy*vec2(.061,.055));
 float coarse=texture2D(aggregate,xy*vec2(.085,.009)).b;
 float broken=.64*detail.a+.36*flecks.a;
 float depression=base.b*.56+coarse*.30+broken*.14;
 // Sample the same road-space depression that the four tires encounter.
 float depth=climate.w>.0001?poolDepth(lane)*climate.w:0.;
 float standing=smoothstep(.007,.235,depth+(detail.b-.5)*depth*.36);
 float film=mix(smoothstep(.50,.762,depression+.052*wet),1.,standing);
 float puddle=film*wet;
 float blend=clamp(wet*(.61+film*.39),0.,1.);
 float tracks=abs(abs(mod(x+(x< -6.65?11.0:1.85),3.7)-1.85)-.773);
 float tread=(1.-smoothstep(.04,.42,tracks+broken*.15-.074))*weight;
 // Painted lines are in metres. The fwidth term filters the stripes at their actual pixel size.
 float aa=clamp(fwidth(x),.002,.95);
 float edge=max(line(x+5.60,.083,aa),line(x-5.60,.083,aa));
 if(x< -6.65) edge=max(line(x+7.34,.079,aa),line(x+14.66,.079,aa));
 float mid=x< -6.65?line(x+10.99,.083,aa):line(abs(x)-1.85,.086,aa);
 float along=max(.005,min(5.,fwidth(s)));
 float dash=line(mod(s+4.,12.)-6.,1.52,along);
 float paint=max(mid*dash,edge)*(1.-smoothstep(110.,290.,viewDist));
 float highwayEdge=min(min(abs(x+6.68),abs(x-7.28)),abs(x+15.42));
 float rumble=(1.-smoothstep(.066,.13,abs(mod(s,.45)-.225)))*smoothstep(5.83,6.0,abs(x))*(1.-smoothstep(6.17,6.28,abs(x)));
 float seam=(1.-smoothstep(.012,.04+along*.056,abs(mod(s+1.35,32.)-.07)))*(1.-smoothstep(15.,48.,viewDist));
 float wear=smoothstep(.039,.41,broken*.59+detail.b*.41);
 vec3 asphalt=vec3(.044,.048,.053)*mix(.56,1.45,broken)*(.62+.67*base.b)*(.7+.66*coarse);
 asphalt*=1.-.23*tread-.14*rumble-.75*seam;
 float yellow=max(line(x+5.60,.089,aa),line(x+7.34,.086,aa));
 vec3 marking=mix(vec3(.62,.613,.56),vec3(.93,.56,.054),yellow);
 asphalt=mix(asphalt,marking*mix(.32,.96,broken),paint*wear);
 asphalt*=mix(1.,.38,blend)*(1.-standing*.52);
 float border=1.-smoothstep(.12,1.2,highwayEdge);
 // Powder is compressed into ribbons of grey slush by both wheel paths.
 float drift=texture2D(aggregate,vec2(x*.039,s*.0034)).b;
 float slushPath=tracks+(.5-drift)*.194+(.5-detail.b)*.083;
 float clearing=(1.-smoothstep(.07,.49,slushPath))*weight;
 float slush=.42*depression+.19*coarse+.22*drift+.17*broken;
 float snowpack=snow*(.31+.82*slush+.37*border-.52*clearing);
 float accumulation=smoothstep(.10,.76,snowpack-(1.-snow)*.08);
 vec3 powder=vec3(.415,.486,.56)*(.48+.68*broken+.28*slush);
 powder*=1.-.37*clearing-.065*rumble;
 asphalt=mix(asphalt,powder,accumulation);
 vec3 lit=skyLight*sunshine()*(1.-.96*tube)+vec3(.021,.030,.05)+vec3(storm*(1.-tube));
 vec3 spec=vec3(0.);
 float fres=pow(1.-sat(height/max(.1,length(cameraPosition-wp))),4.);
 vec2 n=(detail.rg-.5)*.7+(base.rg-.5)*.74+(flecks.rg-.5)*.42;
 n*=1.-.81*standing;
 vec2 noisyRay=normalize(ray+n*.016*(1.-.72*puddle));
 float granules=mix(mix(.28,1.60,broken)*(.65+detail.b*.7),.98,standing);
 // A two-layer wet surface, with a grazing reflection over the rough aggregate.
 if(mirrorOn>.5){
  vec2 at=reflected.xy/reflected.w*.5+.5;
  vec2 perturb=n*(.25-.123*puddle)*vec2(.068,.36);
  perturb.y+=(base.b-.5)*.025+(.5-broken)*.073;
  perturb*=1.-.92*standing;
  float span=clamp(.008+.028*abs(n.y),.004,.070)*(1.-.72*standing);
  vec2 smear=vec2(.0009,span);
  vec2 q=clamp(at+perturb,vec2(.003),vec2(.997));
  vec3 env=texture2D(landscape,q).rgb*.36;
  env+=(texture2D(landscape,q+smear).rgb+texture2D(landscape,q-smear).rgb)*.22;
  env+=(texture2D(landscape,q+smear*2.).rgb+texture2D(landscape,q-smear*2.).rgb)*.10;
  // Bright emitters have a dedicated reflection below. Bound the low
  // frequency bounce to avoid lighting every puddle a second time.
  float peak=max(env.r,max(env.g,env.b));
  spec+=env/(1.+peak*.52)*(.051+.29*fres+.46*standing*fres)*(.43+.57*granules)*(.12+.88*film)*wet;
 }
 // Headlamp beam cut-off is relative to the vehicle's true heading.
 vec2 to=wp.xz-player.xy;
 float forward=dot(to,player.zw);
 float side=dot(to,vec2(-player.w,player.z));
 float head=0.;
 if(forward>0.){
  // Pair of dipped projectors. The curb beam has a higher cutoff and is
  // aimed to the right. The main beam adds a narrow central hot spot.
  float farBeam=step(90.,beam);
  float reach=(1.-smoothstep(beam*.37,beam,forward));
  float shoulder=.35+forward*.023;
  float beamWidth=.89+forward*.139;
  float l=(side+.646+forward*.041)/beamWidth;
  float r=(side-.646-shoulder)/beamWidth;
  float left=exp(-l*l*1.14)*(1.-smoothstep(beam*.28,beam*.76,forward));
  float right=exp(-r*r*.95)*reach;
  float farShape=exp(-6.*side*side/(beamWidth*beamWidth));
  float nearFade=smoothstep(2.1,5.32,forward);
  float field=.52*(left+right)+.14*reach*exp(-side*side/(beamWidth*beamWidth*4.7));
  field+=farBeam*.79*farShape*smoothstep(12.,43.,forward)*reach;
  head=nearFade*field;
  vec3 power=vec3(.77,.891,1.)*(2.34+1.05*paint)*mix(1.,.49,accumulation);
  lit+=head*power*mix(1.,.063,day*(1.-tube));
  lit+=head*paint*vec3(.91,.956,1.)*1.55*smoothstep(9.,26.,forward);
 }
 float lampVisibility=1.-.78*day*(1.-tube);
 if(forward< -1.8)lit+=vec3(1.,.018,.002)*rLight.z*lampVisibility*(1.-smoothstep(1.,7.,-forward))*(1.-smoothstep(.2,2.0,abs(side)));
 for(int i=0;i<12;i++){
  vec4 lamp=poles[i];
  vec2 d=lamp.xy-wp.xz;
  float d2=dot(d,d);
  if(d2>25600.)continue;
  vec3 energy=mix(vec3(.44,.78,1.),vec3(1.,.438,.126),lamp.w);
  if(lamp.z>6.)energy*=1.-smoothstep(.30,.93,day);
  float pool=lamp.z*lamp.z/(lamp.z*lamp.z+d2);
  lit+=energy*pool*pool*(lamp.z>6.?2.85:2.14);
  if(wet>.01||tube>.01){
    float lineLight=lightStreak(noisyRay,d,lamp.z,.0111,granules,viewDist,height);
    spec+=energy*lineLight*granules*(.052+1.28*blend)*(.48+.52*fres);
  }
 }
 for(int j=0;j<10;j++){
   vec4 car=carLights[j];
   vec2 d=car.xy-wp.xz;
   float d2=dot(d,d);
   if(d2>12100.||car.w<.01)continue;
   if(car.z<0.&&x> -6.65)continue; // the center divider blocks oncoming beams
   vec3 e=(car.z>0.?vec3(1.,.013,.002):vec3(.64,.842,1.))*lampVisibility;
   float fall=1./(1.+d2*.37);
   lit+=e*2.72*fall*car.w;
   float streak=lightStreak(noisyRay,d+vec2(.637,0.),.69,.0059,granules,viewDist,height)
               +lightStreak(noisyRay,d-vec2(.637,0.),.69,.0059,granules,viewDist,height);
   spec+=e*streak*car.w*granules*(.011+1.07*blend);
 }
 // A broad lobe keeps powder detail visible below a bright lamp.
 vec3 snowLight=lit/(1.+.52*lit)+vec3(.038,.059,.095);
 vec3 col=asphalt*mix(lit,snowLight,accumulation)*(1.-border*.71)+spec*(1.-.91*accumulation);
 float studs=max(edge,mid)*(1.-smoothstep(.033,.108+min(.16,along),abs(mod(s,12.)-4.83)));
 col+=studs*vec3(.84,.74,.55)*(.09+.92*head)*(1.-accumulation);
 // Contact occlusion and twin pools of light underneath the player.
 vec2 box=max(abs(vec2(side,forward))-vec2(.72,1.93),vec2(0.));
 float ao=1.-smoothstep(.0,.72,length(box*vec2(1.5,1.)));
 col*=1.-.987*ao;
 if(forward< -2.18){
   float band=abs(abs(side)-.633);
   float t=clamp((-forward-2.18)*.244,0.,1.);
   float glare=exp(-band*band/(.036+.17*t));
   col+=vec3(1.,.012,.001)*rLight.z*lampVisibility*glare*granules*(.015+.31*wet)*pow(1.-t,2.)*(1.-ao);
 }
 float density=climate.z*viewDist*(1.-.55*tube);
 col=mix(col,mix(mist,tunnelAir,tube),max(1.-exp(-density*density),smoothstep(343.,492.,viewDist)));
 gl_FragColor=vec4(col,1.);
}`,mc=class{mirror=new Be(800,400,{type:He});reflected=new Se;plane=new Ia;flip=new Ia().makeScale(1,-1,1);noise=E0(512,7634);settings={sunDepth:{value:null},toSun:{value:new Ia},sunStrength:{value:0},texel:{value:0},aggregate:{value:this.noise},landscape:{value:this.mirror.texture},mirrored:{value:new Ia},skyLight:{value:new ca},mist:{value:new ca},player:{value:new Pa},climate:{value:new Pa},rLight:{value:new Pa},carLights:{value:Array.from({length:10},()=>new Pa)},poles:{value:Array.from({length:12},()=>new Pa)},day:{value:0},beam:{value:42},mirrorOn:{value:1},storm:{value:0}};material=new Ba({uniforms:this.settings,vertexShader:py,fragmentShader:My,side:ut});bindSun(a){this.material.onBeforeRender=()=>{let e=this.settings;e.sunStrength.value=a.map?a.intensity:0,e.sunDepth.value=a.map?.texture??null,e.toSun.value.copy(a.matrix),e.texel.value=1/a.mapSize.x}}segment(a){let e=[],t=[],i=[];for(let f=0;f<=64;f++){let h=Sa*(a+f/64);for(let c of[dt-.35,Xe-.075,ve+.35])e.push(...z(h,c)),t.push(c,h);if(f<64)for(let c=0;c<2;c++){let l=f*3+c;i.push(l,l+1,l+3,l+1,l+4,l+3)}}let s=new ee;s.setAttribute("position",new Aa(e,3)),s.setAttribute("uv",new Aa(t,2)),s.setIndex(i);let o=new Ua(s,this.material);return o.name="Asphalt",o.layers.set(2),o}update(a,e,t,i){let r=this.settings;r.mist.value.copy(i),r.skyLight.value.setRGB(.032+e.daylight*1.57,.056+e.daylight*1.55,.093+e.daylight*1.56),r.skyLight.value.r+=e.sunset*.3,r.skyLight.value.multiplyScalar(1+.76*e.daylight*e.daylight),r.climate.value.set(e.wet,e.snow,e.fog,Xo(e)),r.day.value=e.daylight,r.storm.value=e.flash,r.beam.value=e.highBeam?134:72;let s=se(a.s,a.offset);r.player.value.set(s.x,s.z,-Math.sin(s.yaw-a.yaw),-Math.cos(s.yaw-a.yaw)),r.rLight.value.set(0,0,1+a.brake*4,0);let o=a.trafficEnabled?a.traffic.filter(f=>f.s>a.s-15&&f.s<a.s+130).sort((f,h)=>f.s-h.s):[];for(let f=0;f<10;f++){let h=o[f];if(h){let c=se(h.s-h.length*.47,h.offset);r.carLights.value[f].set(c.x,c.z,h.rear?-1:1,h.rear?1.65:.95+h.stop*2.5)}else r.carLights.value[f].set(0,0,0,0)}for(let f=0;f<6;f++){let h=Math.floor(a.s/36)+f-1,c=ke(36*h).kind==="tunnel";for(let l of[-1,1]){let d=se(36*h,l*(c?4.75:4.9));r.poles.value[f*2+(l>0?1:0)].set(d.x,d.z,c?5.2:8.45,Lr(h,l))}}}reflect(a,e,t,i){let r=this.reflected,s=se(i);this.plane.makeRotationX(s.pitch),this.plane.setPosition(s.x,s.y,s.z);let o=this.plane.clone().invert();r.matrixWorld.copy(this.plane).multiply(this.flip).multiply(o).multiply(t.matrixWorld).multiply(this.flip),r.matrixWorld.decompose(r.position,r.quaternion,r.scale),r.updateMatrixWorld(),r.projectionMatrix.copy(t.projectionMatrix),r.projectionMatrixInverse.copy(t.projectionMatrixInverse),r.layers.set(0),this.settings.mirrored.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),a.setRenderTarget(this.mirror),a.render(e,r)}};var Iy=Math.PI;function Fo(n,a){let e=n.getObjectByName(a);if(!e)throw new Error("Vehicle rig missing "+a);return e}var yy=(n,a)=>{let e=new Set;return n.traverse(t=>{t instanceof Ua&&t.material instanceof Le&&t.material.name===a&&e.add(t.material)}),[...e]},$y=(n,a)=>new Ba({uniforms:{road:{value:n},shift:{value:a},shade:{value:new ca(.72,.749,.732)}},side:_a,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D road;varying vec2 v;uniform vec3 shade;uniform float shift;
    void main(){
      vec2 p=1.-v-.5;
      float rad=dot(p,p);
      p*=1.-.18*rad;
      if(abs(shift)>.01)p=p*vec2(.53,.97)+vec2(shift*.23,-.008);
      else p*=vec2(.945,.854);
      vec3 c=texture2D(road,p+.5).rgb;
      c+=texture2D(road,p+vec2(.502,.503)).rgb*.07;
      gl_FragColor=vec4((c*shade+vec3(.009,.015,.016))*(1.-rad*.53),1.);
    }`}),pc=class n{probe=new sc;frame=new ue;chassis=new ue;interior=new $i;camera=new Se(66,1,.035,3300);local=new Se(66,1,.019,5);rear=new Se(30,2.99,.16,570);mirror=new Be(622,208,{type:He});listener=new F;direction=new F;cabin;body;dials;steering;paddles;gloves;showHands=!0;freshener;wheels;steerWheels;lights;instruments;wipers=new ec;daylight=new cc(this.interior);lampUniforms={beacons:{value:Array.from({length:6},()=>new Pa)},sunlit:{value:0},rainfall:{value:1}};paint;desired=0;tilt=0;eye=new lc;lastWipe=-1;pendulum=0;pendulumSpeed=0;boom=new uc;follow=0;bob=0;headX=0;headY=0;breathing=0;dynamic=0;mirrorFrame=0;_view="cockpit";aspect=1.68;width=1310;motion=1;lookX=0;lookY=0;inspect=!1;closeUp=0;freeLook=!1;cameraOffset=0;constructor(a,e,t,i){this.cabin=Fo(a,"Cabin"),this.body=Fo(a,"Bodywork"),this.dials=new kh(a),this.steering=Fo(a,"Steering"),this.paddles=["PaddleLeft","PaddleRight"].map(c=>Fo(a,c)),this.freshener=Fo(a,"Pendant"),this.wheels=[],this.steerWheels=[],this.lights=["Headlights","TailLights","BrakeLights","ReverseLights"].map(c=>yy(a,c)),this.instruments=new nc(a);let r=To("knit"),o={Weave:[To("weave"),6.85,.48],Anthracite:[r,4.38,.25]},f=B3(e);t.environment=f,this.interior.environment=D3(e);let h=E0(256,553);this.probe.lighting.surfacePattern.value=h,this.paint=new ot({color:13024946,roughness:.21,metalness:.536,clearcoat:1,clearcoatRoughness:.129,envMapIntensity:1.08,vertexColors:!0,side:_a}),this.paint.name="MineralWhite",this.paint.onBeforeCompile=c=>{Object.assign(c.uniforms,this.lampUniforms,this.probe.lighting),c.vertexShader=`varying vec3 surfacePoint; varying vec3 localP;
`+c.vertexShader.replace("#include <project_vertex>",`
        surfacePoint=(modelMatrix*vec4(transformed,1.)).xyz;
        localP=position;
        #include <project_vertex>`),c.fragmentShader=$0+rc+`
varying vec3 surfacePoint; varying vec3 localP; uniform vec4 beacons[6]; uniform float rainfall;uniform float sunlit;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 vista=normalize(cameraPosition-surfacePoint);
        vec3 nW=inverseTransformDirection(normal,viewMatrix);
        vec2 tile=localP.xz*vec2(1.82,1.13)+localP.y;
        vec4 noiseBits=texture2D(surfacePattern,tile);
        float bead=smoothstep(.73,.90,noiseBits.a)*rainfall;
        vec3 wNorm=normalize(nW+bead*vec3(noiseBits.x-.5,0.,noiseBits.y-.5));
        for(int i=0;i<6;i++){
          vec3 vl=beacons[i].xyz-surfacePoint;
          float atten=clamp(139./(dot(vl,vl)+46.),0.,1.);
          vec3 lighting=mix(vec3(.49,.771,1.),vec3(1.,.51,.147),beacons[i].w);
          vec3 nL=normalize(vl);
          vec3 hs=normalize(nL+vista);
          float h=clamp(dot(wNorm,hs),0.,1.);
          float fall=pow(h,42.)*.175+pow(h,650.)*1.26+pow(h,4363.)*4.;
          outgoingLight+=(1.-smoothstep(.30,.93,sunlit))*atten*lighting*(fall+.14*max(0.,dot(nW,nL)))*(.39+.61*atten);
        }
        outgoingLight+=bead*.09;
        if(presentProbe>.001){
          vec3 dynamicReflection=localReflection(-vista,wNorm,surfacePoint,1.35+.63*bead);
          float f=pow(1.-clamp(dot(wNorm,vista),0.,1.),4.);
          vec3 layer=(vec3(.092)+.29*diffuseColor.rgb)*(.68+.28*rainfall)+f*.54;
          outgoingLight=outgoingLight*(.947-.26*f)+dynamicReflection*layer;
        }
        outgoingLight=dusting(outgoingLight,localP,nW);
        #include <opaque_fragment>`)},a.traverse(c=>{if(!(c instanceof Ua))return;let l=c.material;if(l instanceof Le){if(l.name==="MineralWhite"){c.material=this.paint;return}if(l.name==="RearGlass"||l.name.startsWith("SideMirror")){c.material=$y(this.mirror.texture,l.name==="RearGlass"?0:l.name.endsWith("Left")?1:-1);return}if(l.side=_a,(l.name==="MBlue"||l.name==="MRed"||l.name==="MIndigo")&&(l.emissiveIntensity*=.17),l.name==="Nappa"||l.name==="Grain"?x3(c,l,i):j3(c,l),l.name in o){let[d,u,m]=o[l.name];v3(c,l,d,u,m)}(l.name==="SwitchBacklight"||l.name==="FineIllumination")&&(l.emissiveIntensity=1.49),l.name==="Needle"&&(l.emissiveIntensity=2.66),l.name==="ExteriorGlass"&&(l.transparent=!0,l.opacity=.82,l.color.setHex(1121320),l.metalness=.52,l.roughness=.165,l.depthWrite=!1,this.probe.coat(l,!0)),(l.name==="Enamel"||l.name==="RoundelBlue")&&(l.metalness=.3,l.roughness=.27),(l.name==="Roof"||l.name==="CarbonRoof")&&(l.roughness=.31,this.probe.coat(l,!1))}}),this.body.traverse(c=>{c instanceof Ua&&(c.castShadow=!0,c.receiveShadow=!0)}),this.cabin.traverse(c=>{c instanceof Ua&&(c.receiveShadow=!0,c.castShadow=/Nappa|Grain|ShadowBlack|Gunmetal|RubberTrim/.test(c.name))}),this.frame.add(this.chassis),this.chassis.add(this.body,this.wipers.mesh),t.add(this.frame),this.interior.add(this.cabin),this.camera.layers.enable(2),this.camera.layers.enable(1),this.rear.layers.enable(2),this.view="cockpit"}static async load(a,e){let[t,i]=await Promise.all([new Hn().loadAsync(p3),G3()]),r=new n(t.scene,a,e,i);return r.gloves=await fc.load(r.steering),r}set view(a){if(a==="cockpit"){this._view=a,this.lookX=this.lookY=this.desired=this.tilt=this.headX=this.headY=0,this.freeLook=!1,this.follow=0,this.boom.reset(),a==="chase"?this.chassis.add(this.cabin):this.interior.add(this.cabin);for(let e of this.body.children)e.visible=a==="chase"||e.name==="Hood"||a==="cockpit"&&["Mirrors","MirrorLeft","MirrorRight","GlassSurround"].includes(e.name);this.wipers.mesh.visible=a!=="hood",this.mirrorFrame=0}}get view(){return this._view}changePaint(a){this.paint.color.set(a)}resize(a,e,t=!0){this.daylight.shadows=t,this.aspect=a/e,this.width=a}cycle(a=!1){this.eye.next(a),this.lookX=this.lookY=0,this.freeLook=!1}get headTurn(){return this.headX}update(a,e,t,i,r,s){let o=se(e.s,e.offset),f=Math.abs(e.speed),h=aa(8,64,f);this.frame.position.set(o.x,o.y,o.z),this.frame.rotation.set(o.pitch,o.yaw-e.yaw,0,"YXZ"),this.chassis.rotation.set(e.pitch*.43,0,e.roll*.54),this.spinWheels(e),this.frame.updateMatrixWorld(!0),this.instruments.update(e,t,r);let c=e.elapsed;this.steering.rotation.z=-e.rack*12.5,this.paddles[0].rotation.y=.075*aa(0,.72,e.paddleLeft),this.paddles[1].rotation.y=-.075*aa(0,.72,e.paddleRight),this.gloves?.update(a,this.showHands&&this.view!=="hood",this.view==="chase",e),t.wiper!==this.lastWipe&&(this.wipers.update(t.wiper),this.lastWipe=t.wiper);let l=k(-e.lateral*.062,-.65,.65);this.pendulumSpeed+=(34*(l-this.pendulum)-this.pendulumSpeed*3.5)*a,this.pendulum+=this.pendulumSpeed*a,this.freshener.rotation.z=this.pendulum+Math.sin(c*2.57)*.011,this.freshener.rotation.y=-.28+.18*Math.sin(c*.75)+e.lateral*.025,this.freshener.rotation.x=ga(this.freshener.rotation.x,e.acceleration*.033,7,a);let d=1-.52*t.daylight*(1-s);for(let[N,V]of this.lights.entries())for(let K of V)K.emissiveIntensity=[t.highBeam?21:11*d,4.1*d,.025+e.brake*9,e.gear<0?5:0][N];let u=i.floor.settings.poles.value,m=1-t.daylight*(1-s);for(let N=0;N<6;N++){let V=u[N];this.lampUniforms.beacons.value[N].set(V.x,se(-V.y).y+V.z,V.y,V.w)}this.lampUniforms.rainfall.value=t.damp,this.probe.lighting.residue.value.set(t.powder,t.damp,t.ice,1-m),this.probe.lighting.glassMove.value.set(t.window,e.elapsed*.044%1,t.swept),this.lampUniforms.sunlit.value=1-m,this.daylight.update(i.lamps,e,t,this.chassis.matrixWorld,s),this.dials.update(e,t,s,this.daylight.spill),this.breathing=ga(this.breathing,h,2.2,a),this.dynamic=ga(this.dynamic,e.roll,7,a),this.freeLook||(this.lookX=ga(this.lookX,0,5.6,a),this.lookY=ga(this.lookY,0,5.6,a));let I=this.motion*(.16+.84*h),M=Math.sin(e.s*2.69)*87e-5+Math.sin(e.s*.46)*.0017+Math.sin(e.s*1.92+.5)*65e-5;this.bob=ga(this.bob,M,32,a);let p=e.shake*this.motion,R=this.eye.pose(a,e,this.aspect,this.cameraOffset,this.motion);this.desired=ga(this.desired,this.lookX,33,a),this.tilt=ga(this.tilt,this.lookY,33,a),this.headX=ga(this.headX,this.desired,32,a),this.headY=ga(this.headY,this.tilt,32,a);let y=this.bob*I+Math.sin(92*c)*p*.009,$=this.dynamic*this.motion*.59+Math.sin(41*c)*p*.013,U=this.local;if(U.aspect=this.aspect,this.view==="cockpit"){U.fov=R.fov;let N=this.headX+R.yaw,V=this.headY*.95;if(U.position.set(R.x+.075*Math.sin(N),R.y-.007*(1-Math.cos(V)),R.z+.064*(1-Math.cos(N))+.03*Math.sin(V)),U.rotation.set(R.pitch+V,-N,R.roll,"YXZ"),this.closeUp=k(this.closeUp+(this.inspect?2.68:-3.91)*a),this.closeUp>0){let K=aa(0,1,this.closeUp),b=360/Math.PI*Math.atan(Math.max(.106,.178/this.aspect)/.252);U.position.x+=K*(-.365-U.position.x),U.position.y+=K*(.95-U.position.y),U.position.z+=K*(-.264-U.position.z),U.rotation.x+=K*(-.32-U.rotation.x),U.rotation.y*=1-K,U.rotation.z*=1-K,U.fov+=K*(b-U.fov)}}else if(this.view==="hood")U.position.set(0,1.173+y,-.789),U.rotation.set(-.095+this.headY,-this.headX,$*.3,"YXZ"),U.fov=63+this.breathing*7;else{this.follow=ga(this.follow,e.yaw*.72+this.dynamic*1.3,6,a);let N=this.follow+this.headX,V=6.3+h*.52,K=this.boom.place(e,N,V,2.05+y-this.headY*3.2,a);U.position.set(K.x,K.y,K.z);let b=aa(0,.85,Math.abs(this.headX)),J=1-aa(.42,3.1,Math.hypot(K.x,K.z));U.up.set(-Math.sin(N)*J,1,-Math.cos(N)*J).normalize(),U.lookAt(0,.87-.14*b,-1.72+1.79*b),U.up.set(0,1,0),U.rotateZ($*.59),U.fov=(this.aspect<1.1?74:52)+this.breathing*8*this.motion+K.widen}U.updateProjectionMatrix(),U.updateMatrixWorld(),this.listener.copy(U.position),U.getWorldDirection(this.direction),this.camera.matrixWorld.multiplyMatrices(this.chassis.matrixWorld,U.matrixWorld),this.camera.matrixWorld.decompose(this.camera.position,this.camera.quaternion,this.camera.scale),this.camera.fov=U.fov,this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.rear.position.set(-.21,1.21,2.15).applyMatrix4(this.chassis.matrixWorld),this.rear.rotation.set(-.045,o.yaw-e.yaw+Iy,0,"YXZ"),this.rear.updateMatrixWorld()}spinWheels(a){if(this.view==="chase"){for(let e of this.wheels)e.rotation.x=-a.spin;for(let e of this.steerWheels)e.rotation.y=-a.rack}}renderMirror(a,e,t,i){if(this.view!=="cockpit"||i&&this.mirrorFrame++%2)return;this.frame.visible=!1;let r=t.floor.settings.mirrorOn.value;t.floor.settings.mirrorOn.value=0,a.setRenderTarget(this.mirror),a.render(e,this.rear),t.floor.settings.mirrorOn.value=r,this.frame.visible=!0}};var So=new ca,go=class{xyz=[];uv=[];rgb=[];triangles=[];quad(a,e,t,i,r,s){let o=this.xyz.length/3;this.xyz.push(...a,...e,...t,...i),typeof r=="number"?So.setHex(r):So.copy(r);for(let f=0;f<4;f++)this.rgb.push(So.r,So.g,So.b);this.triangles.push(o,o+1,o+2,o,o+2,o+3),s&&this.uv.push(...s)}bar(a,e,t,i,r=t){let s=new F(...a),o=new F(...e),f=o.clone().sub(s).normalize(),h=new F(0,1,0);Math.abs(f.y)>.95&&h.set(1,0,0),h.cross(f).normalize();let c=h.clone().cross(f).multiplyScalar(r);h.multiplyScalar(t);let l=[],d=[];for(let[u,m]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let I=h.clone().multiplyScalar(u).addScaledVector(c,m);l.push(s.clone().add(I).toArray()),d.push(o.clone().add(I).toArray())}for(let u=0;u<4;u++)this.quad(l[u],d[u],d[(u+1)%4],l[(u+1)%4],i);this.quad(l[0],l[1],l[2],l[3],i),this.quad(d[3],d[2],d[1],d[0],i)}geom(){let a=new ee;return a.setAttribute("position",new Aa(this.xyz,3)),a.setAttribute("color",new Aa(this.rgb,3)),this.uv.length&&a.setAttribute("uv",new Aa(this.uv,2)),a.setIndex(this.triangles),a.computeVertexNormals(),a}},Ni=(n,a,e)=>new ca().setRGB(n,a,e),St=7831429,Mc=11710891,J0=2698289,P0=1382428,k3=[["West St","Battery Park"],["Battery Park","Underpass"],["South Ferry","FDR Drive"],["Hudson River","Crossing"],["Riverside Dr","W 79 St"],["Riverside Dr","W 72 St"],["West Side Hwy","W 57 St"],["Hudson Yards","W 34 St"],["Chelsea Piers","W 23 St"],["Canal St","Holland Tunnel"],["West St","Tribeca"],["West St","Downtown"]];function Ry(){let n=document.createElement("canvas");n.width=2048,n.height=2048;let a=n.getContext("2d");if(!a)throw Error("Canvas 2D is unavailable.");a.lineJoin="round",a.lineCap="round",a.textAlign="center";for(let t=0;t<16;t++){a.save(),a.translate(t%2*1024,Math.floor(t/2)*256),a.fillStyle="#111a22",a.fillRect(0,0,1024,256);let i=a.createLinearGradient(0,0,0,256);i.addColorStop(0,"#006245"),i.addColorStop(.77,"#006746"),i.addColorStop(1,"#165a46");let r=(s,o,f)=>{a.save(),a.translate(s,o),a.rotate(f),a.fillStyle="#fffefa",a.beginPath(),a.moveTo(-11,-39),a.lineTo(11,-39),a.lineTo(11,0),a.lineTo(47,0),a.lineTo(0,35),a.lineTo(-47,0),a.lineTo(-11,0),a.closePath(),a.fill(),a.restore()};if(t<14)if(a.fillStyle=i,a.fillRect(2,2,1020,252),a.lineWidth=6,a.strokeStyle="#e7efe4",a.beginPath(),a.roundRect(11,11,1002,234,14),a.stroke(),a.fillStyle="#f6f8ee",t<12){a.beginPath(),a.moveTo(61,48),a.lineTo(91,44),a.lineTo(116,29),a.lineTo(150,29),a.lineTo(176,44),a.lineTo(205,48),a.lineTo(196,71),a.lineTo(196,134),a.quadraticCurveTo(133,153,69,134),a.lineTo(69,71),a.closePath(),a.fill(),a.fillStyle="#101820",a.font='750 70px "Helvetica Neue",Arial,sans-serif',a.fillText("9A",133,122,107),a.fillStyle="#f6f8ee",a.font="bold 51px Arial",a.fillText("SOUTH",329,105),a.font='600 74px "Helvetica Neue",Arial,sans-serif',a.fillText(k3[t][0],701,86,492),a.font='500 60px "Helvetica Neue",Arial,sans-serif',a.fillText(k3[t][1],701,153,475);for(let s of[270,742])r(s,194,0)}else a.font='600 84px "Helvetica Neue",Arial,sans-serif',a.fillText(t===12?"Brooklyn\u2013Battery":"Lincoln Tunnel",429,111,696),a.font="600 56px Arial",a.fillText(t===12?"Tunnel    \xBD  MILE":"RIGHT LANE",425,191,640),r(907,122,-2.35);else for(let s=0;s<4;s++){let o=128+256*s;a.fillStyle="#f4f2e9",a.beginPath(),a.roundRect(o-92,4,184,248,10),a.fill(),a.strokeStyle="#141618",a.lineWidth=5,a.beginPath(),a.roundRect(o-85,11,170,234,7),a.stroke(),a.fillStyle="#101117",a.font="700 46px Arial",a.fillText("SPEED",o,61,151),a.fillText("LIMIT",o,103,147),a.font="700 127px Arial",a.fillText(["50","45","40","35"][s],o,220,152)}a.restore()}let e=new zt(n);return e.colorSpace=ye,e.anisotropy=8,e}var Uy=`
varying vec3 wp;
varying vec3 tint;
varying vec3 norm;
varying vec2 tuv;
void main(){
  wp=position;
  norm=normal;
  tuv=uv;
  tint=color.rgb;
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(wp-cameraPosition),1.);
}
`,by=`
varying vec3 wp;
varying vec3 tint;
varying vec3 norm;
varying vec2 tuv;
uniform sampler2D atlas;
uniform sampler2D grain;
uniform vec3 fogTint;
${Ts}
uniform float density,daylight,lightning,wet,head;
uniform vec4 vehicle;
uniform vec4 lamps[12];
void main(){
  vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
  float dist=distance(cameraPosition,wp);
  float shade=shelter(-wp.z);
  float sun=daylight*(1.-shade);
  float flash=lightning*(1.-shade);
  vec3 col;
  #ifdef LUMINOUS
    col=mix(tint,min(tint,vec3(.42,.445,.46)),smoothstep(.36,.93,sun));
  #else
    vec2 v=wp.xz-vehicle.xy;
    float f=dot(v,vehicle.zw);
    float across=abs(dot(v,vec2(-vehicle.w,vehicle.z)));
    float beam=(1.-smoothstep(head*.55,head,f))*smoothstep(1.,9.,f)*(1.-smoothstep(2.+.23*f,4.+.43*f,across));
    #ifdef SIGN
     col=texture2D(atlas,tuv).rgb*(.42+sun*.85+beam*.58+flash*.39);
    #else
     vec3 lit=vec3(.032,.055,.089)+sun*(.62+max(0.,dot(n,normalize(vec3(-.61,.42,-.59))))*.97)*vec3(1.,.97,.89);
     vec2 st=vec2(wp.z+wp.x*.9,wp.y+wp.x*.23);
     vec4 grit=texture2D(grain,st*vec2(.17,.7));
     vec2 shine=grit.rg-.5;
     vec3 view=normalize(cameraPosition-wp);
     vec3 spec=vec3(0.);
     vec3 wear=vec3(.87+.29*grit.a)*(.74+.46*grit.b);
     for(int i=0;i<12;i++){
       vec4 l=lamps[i];
       vec3 to=vec3(l.x,l.z,l.y)-wp;
       float sq=dot(to,to);
       if(sq>2600.)continue;
       vec3 dir=normalize(to);
       vec3 light=mix(vec3(.42,.70,1.),vec3(1.,.47,.155),l.w);
       float nl=max(0.,dot(dir,n));
       float att=(1.-smoothstep(.30,.93,sun))/(1.+sq*.023);
       vec3 h=normalize(view+dir);
       float specular=pow(max(.0,dot(normalize(n+vec3(shine.x,shine.y,0.)*.14),h)),29.);
       lit+=light*att*(.106+.62*nl);
       spec+=light*att*specular*(.3+wet*.8);
     }
     lit+=beam*vec3(.56,.68,.78)*(.43-.382*sun);
     float ao=.57+.43*clamp(wp.y-cameraPosition.y+1.26,0.,1.);
     col=tint*wear*(lit+vec3(.5,.6,.9)*flash)*ao+spec;
    #endif
  #endif
  float f2=density*(1.-.48*shade)*dist;
  #ifdef LUMINOUS
    f2*=.68;
  #endif
  col=mix(col,mix(fogTint,tunnelAir,shade),max(1.-exp(-f2*f2),smoothstep(343.,492.,dist)));
  gl_FragColor=vec4(col,1.);
}
`;function Ny(n){let a=n*Sa,e=a+Sa,t=ke(a+1),i=t.kind==="tunnel",r=t.kind==="bridge",s=[],o=ne(n*393+15),f=new go,h=new go,c=new go,l=(u,m,I,M,p,R=f,y=a,$=e,U=16)=>{for(let N=0;N<U;N++){let V=y+($-y)*N/U,K=y+($-y)*(N+1)/U;R.quad(z(V,u,m),z(K,u,m),z(K,I,M),z(V,I,M),p)}};for(let[u,m]of[[Xe,1],[ve,-1],[dt,1]]){let I=u===Xe,M=u===ve&&!i,p=M?.46:I?.78:.92;if(l(u+m*.19,-.013,u+m*.19,.206,7828857),l(u+m*.19,.206,u+m*.031,.411,9342866),l(u+m*.031,.411,u,.43,7632504),l(u,.43,u,p,8751758),l(u,p,u-m*.35,p,11184034),l(u-m*.35,p,u-m*.35,-2.3,5658968),l(u-m*.16,-1.35,u-m*.16,M?-31.2:-7.2,3554367),l(u+m*.01,.34,u+m*.01,.365,2763306),!i){if(M)for(let R of[.68,1.017])l(u+m*.033,R,u+m*.033,R+.06,J0),l(u+m*.033,R+.06,u-m*.077,R+.066,St),l(u-m*.077,R+.066,u-m*.077,R,J0);else if(I)l(u+m*.02,.6,u+m*.02,.696,St);else if(l(u+m*.04,1.05,u+m*.04,1.165,St),l(u+m*.04,1.165,u-m*.056,1.165,Mc),r)for(let R=0;R<4;R++)l(u-m*.082,1.24+.17*R,u-m*.082,1.266+.17*R,St)}for(let R=0;R<16;R++){let y=a+R*8+.03;if(R%2===0){let $=M?.69:I?.6:.78,U=z(y,u+m*.04,$);f.bar(U,z(y,u+m*.13,$),.066,P0,.057),h.quad(z(y-.066,u+m*.058,$-.042),z(y-.066,u+m*.134,$-.042),z(y-.066,u+m*.134,$+.046),z(y-.066,u+m*.058,$+.046),I?Ni(2.4,.37,.045):Ni(1.52,1.36,.91))}if(!I&&!i)for(let $=0;$<2;$++)f.bar(z(y+$*4,u-m*.037,M?.43:.891),z(y+$*4,u-m*.037,M?1.071:r?1.77:1.14),.041,St);l(u+m*.01,.44,u+m*.01,p,3421753,f,y,y+.027,1)}!i&&t.kind==="forest"&&u===dt&&l(u-m*.34,-.92,u-m*15,-1.36,2503974)}if(i){let u=[[-15.78,0],[-15.78,3.96],[-15.4,4.85],[-14,5.68],[-11,5.85],[-8,5.68],[-6.9,4.91],[-6.7,3.96],[-6.44,4.19],[-5.73,5.38],[-4.21,5.956],[-1.4,6.102],[2,6.102],[5.11,5.956],[6.69,5.29],[7.51,4.15],[7.51,0]];for(let m=1;m<u.length;m++)l(...u[m-1],...u[m],m===1||m===u.length-1?13289150:8420984);l(Xe,.78,Xe,4.58,11514285);for(let m of[Xe+.03,ve+.2]){let I=m>0?-1:1;for(let M=0;M<5;M++)l(m,.98+M*.51,m,.995+M*.51,St);l(m,2.76,m,3.04,3564139),l(m,3.075,m,3.122,4353399);for(let M=0;M<16;M++){let p=a+M*8+1.1;f.bar(z(p,m,.12),z(p,m,4.1),.043,7829358),M%8===1&&(f.bar(z(p,m-I*.016,1.12),z(p,m-I*.016,2.6),.22,10368024,.061),h.bar(z(p,m+I*.033,2.8),z(p,m+I*.033,3.1),.2,Ni(.12,1.42,.78),.04));let R=m<0?-4.6:5.25;f.bar(z(p,R,5.48),z(p+4.4,R,5.48),.22,P0,.085),h.bar(z(p,R,5.37),z(p+4.4,R,5.37),.13,m<0?Ni(5.91,6.7,7.38):Ni(9.1,4.82,1.92),.046),s.push({p:z(p+2.2,R,5.34),warm:m<0?.25:.91,size:.61,tunnel:!0})}}for(let m of[-3.6,-3.24,3.3,3.6])l(m,5.69,m+.21,5.93,J0);if(t.within<2||t.left<=Sa){let m=t.within<2?a:e;for(let I=1;I<u.length;I++){let[M,p]=u[I-1],[R,y]=u[I];R-M>.01&&f.quad(z(m,M,p),z(m,R,y),z(m,R,10.8),z(m,M,10.8),7632760)}for(let I of[-15.75,7.52]){let M=I<0?I-22:I+22;f.quad(z(m,I,-1),z(m,M,-1),z(m,M,10.8),z(m,I,10.8),6777196)}f.bar(z(m,-36,10.74),z(m,29,10.74),.184,Mc);for(let I of[-4.2,0,4.2])h.bar(z(m-.16,I-.4,6.7),z(m-.16,I+.4,6.7),.08,Ni(.036,2.1,.78))}}else for(let u=Math.ceil(a/36);u*36<e;u++){let m=u*36;for(let I of[-1,1]){let M=I<0?Xe-.13:ve+.16,p=Lr(u,I),R=I*4.9,y=8.45;f.bar(z(m,M,.15),z(m,M,2.37),.112,St),f.bar(z(m,M,2.37),z(m,M,y-.83),.075,6777712),f.bar(z(m,M,y-.83),z(m,M-I*.48,y-.17),.072,Mc),f.bar(z(m,M-I*.48,y-.17),z(m,R,y+.11),.06,St),f.bar(z(m,R+.49*I,y+.07),z(m,R-.49*I,y+.07),.157,2435121,.092),h.bar(z(m,R+.39*I,y-.049),z(m,R-.39*I,y-.049),.121,Ni(24+32*p,33-12*p,52-48*p),.036),s.push({p:z(m,R,y-.047),warm:p,size:1,tunnel:!1}),I<0&&(f.bar(z(m,M,y-.83),z(m,M-1.75,y-.18),.053,St),h.bar(z(m,M-1.61,y-.26),z(m,M-2.19,y-.26),.11,Ni(12.6,8,3.5),.034))}}let d=(u,m,I,M,p,R,y=!1)=>{let $=z(u,m-M/2,I-p/2),U=z(u,m+M/2,I-p/2),N=z(u,m+M/2,I+p/2),V=z(u,m-M/2,I+p/2),K=y?.125*(R%4):R%2*.5,b=y?0:1-(1+Math.floor(R/2))*.125,J=y?.125:.5;c.quad($,U,N,V,16777215,[K+.001,b+.001,K+J-.001,b+.001,K+J-.001,b+.124,K+.001,b+.124]),f.quad(z(u+.07,m+M/2,I-p/2),z(u+.07,m-M/2,I-p/2),z(u+.07,m-M/2,I+p/2),z(u+.07,m+M/2,I+p/2),St)};if(!i&&Oa(n,4)===0){let u=a+113;for(let m of[-6.93,7.59])f.bar(z(u,m,0),z(u,m,7.87),.13,St);for(let m=0;m<3;m++)f.bar(z(u+.13,-6.97,5.91+m*.71),z(u+.13,7.52,5.91+m*.71),.076,Mc);for(let m=0;m<14;m++)f.bar(z(u+.13,m-6.7,5.92),z(u+.13,m-5.7,7.31),.052,St);d(u-.15,-2.23,6.67,7.85,1.96,lt.findIndex(m=>m.name===t.name)),d(u-.16,4.22,6.48,4.68,1.17,n%8===0?12:13);for(let m of[-4.31,.14,4.16])f.bar(z(u,m,5.7),z(u-.66,m,5.49),.05,P0),h.bar(z(u-.63,m-.3,5.48),z(u-.63,m+.3,5.48),.046,Ni(1.84,1.8,1.63))}else if(!i&&Oa(n,2)===1){let u=a+27;f.bar(z(u,7.55,.1),z(u,7.55,3.16),.054,St),d(u-.09,7.55,3.05,1.28,1.28,Math.floor(o()*3),!0)}if(r&&Oa(n,2)===0){let u=a+85;for(let m of[-1,1]){let I=m<0?-16.54:8.41,M=I-m*3.76;f.bar(z(u,I,-8),z(u,M,43),.813,11512221,.696),f.bar(z(u,M,43),z(u,M,49),.692,11382179);for(let p=0;p<10;p++){for(let R of[-1,1])f.bar(z(u,M,44-p*1.38),z(u+R*(120-p*11.5),I,.08),.064,12764097);h.bar(z(u,M-m*.74,42-p*2),z(u,M-m*.74,41.69-p*2),.06,Ni(.39,.64,2.8))}h.bar(z(u,M,48.99),z(u,M,49.43),.14,Ni(12,.02,0))}f.bar(z(u,-14.81,22.3),z(u,6.72,22.3),.86,9804956),f.bar(z(u,-12.84,43),z(u,4.72,43),.74,12039598)}if(!i&&!r&&Oa(n,5)===2){let u=a+73;f.bar(z(u,-55,7.01),z(u+8,55,7.01),2.57,7633531,.73);for(let m of[-18.2,10.3])f.bar(z(u+4+m*.07,m,-8),z(u+4+m*.07,m,6.66),.78,St);for(let m=0;m<2;m++)f.bar(z(u-2.53,-55,7.91+m*.77),z(u+5.47,55,7.91+m*.77),.069,St)}return{solid:f,glow:h,signs:c,lamps:s}}var Ic=class{group=new ue;floor=new mc;materials;segments=new Map;u={fogTint:{value:new ca},density:{value:0},daylight:{value:0},lightning:{value:0},wet:{value:0},vehicle:this.floor.settings.player,grain:this.floor.settings.aggregate,lamps:{value:Array.from({length:12},()=>new Pa)},atlas:{value:Ry()},head:{value:53}};current=-1e5;lamps=[];constructor(){this.materials=["BASE","LUMINOUS","SIGN"].map(a=>new Ba({uniforms:this.u,defines:{[a]:1},vertexShader:Uy,fragmentShader:by,side:_a,vertexColors:!0})),this.group.name="NY 9A \xB7 West Side"}build(a){let e=new ue,{solid:t,glow:i,signs:r,lamps:s}=Ny(a);for(let[o,f]of[t,i,r].entries()){if(!f.xyz.length)continue;let h=new Ua(f.geom(),this.materials[o]);h.castShadow=o===0,e.add(h)}return e.add(this.floor.segment(a)),{group:e,lamps:s}}update(a,e,t,i){let r=Math.floor(a.s/Sa);if(this.current!==r){this.current=r;for(let[f,h]of this.segments)if(f<r-3||f>r+4){this.group.remove(h.group);for(let c of h.group.children)c instanceof Ua&&c.geometry.dispose();this.segments.delete(f)}for(let f=r-3;f<=r+4;f++)if(!this.segments.has(f)){let h=this.build(f);this.segments.set(f,h),this.group.add(h.group)}this.lamps.length=0;for(let f of this.segments.values())this.lamps.push(...f.lamps)}this.floor.update(a,e,t,i);let s=this.u;s.density.value=e.fog,s.fogTint.value.copy(i),s.daylight.value=e.daylight,s.lightning.value=e.flash,s.wet.value=e.wet,s.head.value=e.highBeam?134:72;let o=this.floor.settings.poles.value;for(let f=0;f<12;f++)s.lamps.value[f].copy(o[f]).setZ(o[f].z+se(-o[f].y).y)}};var _3=`
varying vec2 coord;
uniform sampler2D frame, zBuffer;
uniform mat4 clipToFrame,frameToClip;
uniform vec3 frontAxis,eye;
uniform float rotation;
uniform vec4 axis;
uniform vec2 size;
uniform vec4 nearCar[8];
uniform float travel, seconds;
void main(){
  vec3 rgb=texture2D(frame,coord).rgb;
  float depth=texture2D(zBuffer,coord).x;
  vec4 clip=vec4(coord*2.-1.,depth*2.-1.,1.);
  vec4 pos=clipToFrame*clip;
  vec3 at=pos.xyz/max(.00001,pos.w);
  // Glazing, mirror housings, wheel arches and bodywork move with the car.
  bool fixedPart=abs(at.x)<1.083&&abs(at.z)<2.39&&at.y>-.03&&at.y<1.55;
  if(fixedPart&&rotation>.005&&abs(at.x)>.49&&at.y<.675){
    // Wheel motion is tangential about the local axle. Reproject an actual
    // circular arc through the shutter, so the lettering stays centred and
    // yawed front wheels still turn correctly from a three-quarter view.
    bool front=at.z<0.;
    vec3 centre=vec3(sign(at.x)*.770,.331,front?-1.503:1.258);
    vec3 axle=front?frontAxis:vec3(1.,0.,0.);
    vec3 offset=at-centre;
    float width=dot(offset,axle);
    vec3 ray=at-eye;
    float rate=dot(ray,axle);
    // Project through the spaces between the spokes onto the hub plane.
    // The rotating disc is visible well behind the outer rim in those gaps.
    float rim=sign(centre.x)*(front?.111:.121);
    float t=abs(rate)>.35?(rim-width)/rate:0.;
    vec3 plane=offset+t*ray;
    vec3 radial=plane-axle*dot(plane,axle);
    float radius=length(radial);
    if(radius>.009&&radius<.266&&abs(width)<.278&&abs(t)<.105&&abs(rate)>.35){
      float w0=pos.w/(1.+t);
      vec4 across=frameToClip*vec4(radial,0.)*w0;
      vec4 tangent=frameToClip*vec4(cross(axle,radial),0.)*w0;
      vec3 total=rgb;
      float weight=1.;
      for(int n=-7;n<=7;n++){
        if(n==0)continue;
        float q=float(n)/7.5;
        float angle=q*rotation;
        vec4 samplePoint=clip+tangent*sin(angle)+across*(cos(angle)-1.);
        vec2 uv=.5+.5*samplePoint.xy/samplePoint.w;
        float z=texture2D(zBuffer,uv).r;
        float err=abs(z-(.5+.5*samplePoint.z/samplePoint.w))/max(.00001,1.-depth);
        // Exclude scenery through gaps and paint occluding a turned wheel.
        float w=(1.-smoothstep(.034,.070,err))*(1.-.32*q*q);
        total+=texture2D(frame,uv).rgb*w;
        weight+=w;
      }
      rgb=mix(rgb,total/weight,1.-smoothstep(.231,.266,radius));
    }
  }
  if(fixedPart||pos.w<.007){
    gl_FragColor=vec4(rgb,1.);
    return;
  }
  float distanceTravelled=travel;
  if(at.y>.054&&at.y<2.52&&abs(at.z)<52.){
    for(int i=0;i<8;i++){
      vec4 car=nearCar[i];
      vec3 delta=abs(at-car.xyz);
      if(delta.x<1.23&&delta.z<2.76){
        distanceTravelled-=car.w*seconds;
        break;
      }
    }
  }
  vec4 previous=clip+axis*distanceTravelled*pos.w;
  vec2 delta=(previous.xy/max(.65,previous.w)-clip.xy)*.5;
  float l=length(delta*size);
  if(l<.7){
    gl_FragColor=vec4(rgb,1.);
    return;
  }
  // Limit the shutter at high lateral velocities. A staggered symmetric
  // sample sequence prevents obvious banding on narrow reflective strips.
  delta*=min(1.,.023*size.x/l);
  float offset=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  float count=1.;
  for(int i=1;i<=5;i++){
    float u=(float(i)+offset*.75)/10.;
    vec2 streak=delta*u;
    vec2 farUV=coord+streak;
    vec2 nearUV=coord-streak;
    float d1=texture2D(zBuffer,farUV).r;
    float d2=texture2D(zBuffer,nearUV).r;
    // Do not sample through a foreground silhouette. Both depths are
    // reciprocal so a relative threshold behaves evenly along the highway.
    float gate=max(.000017,(1.-depth)*.36);
    float w1=(1.-smoothstep(gate*.2,gate,depth-d1))*(1.-.66*u);
    float w2=(1.-smoothstep(gate*.2,gate,depth-d2))*(1.-.66*u);
    rgb+=texture2D(frame,farUV).rgb*w1+texture2D(frame,nearUV).rgb*w2;
    count+=w1+w2;
  }
  gl_FragColor=vec4(rgb/count,1.);
}`,yc=class{output=new Be(2,2,{type:He,depthBuffer:!1});uniforms={frame:{value:null},zBuffer:{value:null},size:{value:new Da},clipToFrame:{value:new Ia},travel:{value:0},seconds:{value:0},axis:{value:new Pa},eye:{value:new F},frontAxis:{value:new F},frameToClip:{value:new Ia},rotation:{value:0},nearCar:{value:Array.from({length:8},()=>new Pa)}};fleet=[];local=new F;toCar=new Ia;open(a,e,t,i){let r=this.uniforms,s=i*.0115;r.frame.value=a.texture,r.zBuffer.value=a.depthTexture,this.output.setSize(a.width,a.height),r.size.value.set(a.width,a.height),r.clipToFrame.value.multiplyMatrices(e.local.matrixWorld,e.camera.projectionMatrixInverse),r.travel.value=t.speed*s,r.seconds.value=s,r.rotation.value=e.view==="chase"?Math.min(.44,Math.abs(t.speed)*s/(.331*2)):0,r.rotation.value&&(r.eye.value.copy(e.local.position),r.frontAxis.value.set(Math.cos(t.rack),0,Math.sin(t.rack)),r.frameToClip.value.multiplyMatrices(e.camera.projectionMatrix,e.local.matrixWorldInverse)),r.axis.value.set(0,0,-1,0).applyMatrix4(e.local.matrixWorldInverse).applyMatrix4(e.camera.projectionMatrix);let o=this.fleet;if(o.length=0,t.trafficEnabled)for(let f of t.traffic)Math.abs(f.s-t.s)<56&&o.push(f);o.sort((f,h)=>Math.abs(f.s-t.s)-Math.abs(h.s-t.s)),this.toCar.copy(e.chassis.matrixWorld).invert();for(let f=0;f<8;f++){let h=o[f],c=r.nearCar.value[f];if(!h){c.set(500,0,0,0);continue}let l=se(h.s,h.offset),d=this.local.set(l.x,l.y,l.z).applyMatrix4(this.toCar);c.set(d.x,d.y,d.z,h.speed)}}};var Ho=Array.from({length:8},(n,a)=>{let e=new Da;for(let t of[2,3]){let i=a+1,r=1/t,s=0;for(;i>0;)s+=i%t*r,i=Math.floor(i/t),r/=t;e.setComponent(t-2,s)}return e}),Ey=Ho.reduce((n,a)=>n.add(a),new Da).multiplyScalar(1/Ho.length);for(let n of Ho)n.sub(Ey);var Y3=`
varying vec2 coord;
uniform sampler2D frame,zBuffer,historyImage;
uniform mat4 clipToBody,oldScene,oldBody;
uniform vec2 stepXY,shift;
uniform float historyGain;
float energy(vec3 c){return dot(c,vec3(.24,.64,.12));}
void main(){
  vec2 at=coord+shift;
  float depth=texture2D(zBuffer,at).x;
  vec4 clip=vec4(coord*2.-1.,depth*2.-1.,1.);
  vec4 body=clipToBody*clip;
  float z=min(760.,1./max(.0001,body.w));
  vec3 p=body.xyz*z;
  bool fixedPart=abs(p.x)<1.083&&abs(p.z)<2.39&&p.y>-.03&&p.y<1.55;
  vec4 old=fixedPart?oldBody*clip:oldScene*clip;
  vec2 prev=.5+.5*old.xy/max(.03,old.w);
  vec3 fresh=texture2D(frame,at).rgb;
  if(historyGain==0.||old.w<=0.||any(lessThan(prev,vec2(0.)))||any(greaterThan(prev,vec2(1.)))){
    gl_FragColor=vec4(fresh,z);
    return;
  }
  vec4 saved=texture2D(historyImage,prev);
  float expected=old.w*z;
  float depthError=abs(saved.a-expected)/max(1.,expected);
  float coverage=1.-smoothstep(.012,.052,depthError);
  // A local cross yields a conservative colour bound. Reactive highlights,
  // brake lights, snow and spray lose history as their brightness changes.
  vec2 x=vec2(stepXY.x,0.),y=vec2(0.,stepXY.y);
  vec3 l=texture2D(frame,at-x).rgb, r=texture2D(frame,at+x).rgb;
  vec3 b=texture2D(frame,at-y).rgb, t=texture2D(frame,at+y).rgb;
  vec3 lo=min(fresh,min(min(l,r),min(t,b)));
  vec3 hi=max(fresh,max(max(l,r),max(t,b)));
  // Compensate for linear filtering both at the shifted location and when
  // sampling history. Respect the local extrema at very bright edges.
  vec3 detail=fresh-(l+r+t+b)*.25;
  fresh=clamp(fresh+detail*.49,lo,hi);
  vec3 spread=(hi-lo)*.033+.0007;
  vec3 oldRGB=clamp(saved.rgb,max(vec3(0.),lo-spread),hi+spread);
  float h=energy(saved.rgb),f=energy(fresh);
  float react=smoothstep(.22,.83,abs(h-f)/(.069+f+h));
  float movement=smoothstep(3.,34.,length((prev-coord)/stepXY));
  float blend=historyGain*coverage*(1.-.88*react)*(1.-.54*movement);
  // Keep bright filaments from outliving their source in a dark scene.
  float w1=(1.-blend)/(1.+f);
  float w2=blend/(1.+energy(oldRGB));
  gl_FragColor=vec4((fresh*w1+oldRGB*w2)/max(.0001,w1+w2),z);
}`;function O3(){return new Be(2,2,{type:He,depthBuffer:!1})}var $c=class{uniforms={frame:{value:null},zBuffer:{value:null},historyImage:{value:null},clipToBody:{value:new Ia},oldScene:{value:new Ia},oldBody:{value:new Ia},shift:{value:new Da},stepXY:{value:new Da},historyGain:{value:0}};history=[O3(),O3()];sceneVP=new Ia;bodyVP=new Ia;lastLocation=new F;time=0;step=0;previousView;flip=0;resize(a,e){for(let t of this.history)t.setSize(a,e);this.previousView=void 0,this.step=0}prepare(a,e,t){let{camera:i,local:r,view:s}=a,o=this.uniforms,f=e.elapsed-this.time,h=this.previousView===s&&f>0&&f<.105&&this.lastLocation.distanceToSquared(i.position)<100;h||(this.step=0),o.historyGain.value=h?.69:0,this.previousView=s,this.lastLocation.copy(i.position),this.time=e.elapsed,o.clipToBody.value.multiplyMatrices(r.matrixWorld,i.projectionMatrixInverse),o.oldScene.value.multiplyMatrices(this.sceneVP,i.matrixWorld).multiply(i.projectionMatrixInverse),o.oldBody.value.multiplyMatrices(this.bodyVP,o.clipToBody.value),this.sceneVP.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this.bodyVP.multiplyMatrices(i.projectionMatrix,r.matrixWorldInverse);let c=Ho[this.step];this.step=(this.step+1)%Ho.length;let l=o.stepXY.value.set(1/t.width,1/t.height),d=o.shift.value.copy(c).multiply(l);i.projectionMatrix.elements[8]-=2*d.x,i.projectionMatrix.elements[9]-=2*d.y,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),o.zBuffer.value=t.depthTexture}resolve(a){return this.uniforms.frame.value=a.texture,this.uniforms.historyImage.value=this.history[this.flip].texture,this.flip=1-this.flip,this.history[this.flip]}};var Jy=`
varying vec2 coord;
void main(){ coord=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.); }
`,Py=`
varying vec2 coord;
uniform sampler2D frame;
uniform vec2 stepXY;
uniform float cut;
void main(){
  vec2 d=stepXY;
  vec3 v=texture2D(frame,coord).rgb*4.;
  v+=texture2D(frame,coord+d).rgb+texture2D(frame,coord-d).rgb;
  v+=texture2D(frame,coord+vec2(-d.x,d.y)).rgb+texture2D(frame,coord+vec2(d.x,-d.y)).rgb;
  v*=.125;
  float m=max(v.r,max(v.g,v.b));
  float weight=smoothstep(.38,1.82,m);
  gl_FragColor=vec4(min(v,vec3(24.))*mix(1.,weight,cut),1.);
}`,Vy=`
#include <tonemapping_pars_fragment>
varying vec2 coord;
uniform sampler2D frame,b0,b1,b2,b3,b4;
uniform vec2 inv;
uniform float glow,amount,sharp,clock,day,fringe,boost;
float luma(vec3 x){return dot(x,vec3(.2126,.7152,.0722));}
vec3 bloom(sampler2D src,vec2 st,vec2 radius){
  vec3 s=texture2D(src,st).rgb*4.;
  s+=texture2D(src,st+radius).rgb+texture2D(src,st-radius).rgb;
  s+=texture2D(src,st+radius*vec2(-1,1)).rgb+texture2D(src,st+radius*vec2(1,-1)).rgb;
  return s*.125;
}
vec3 upscale(vec2 at){
  vec3 c=texture2D(frame,at).rgb;
  if(sharp<=.001)return c;
  vec3 l=texture2D(frame,at-vec2(inv.x,0.)).rgb;
  vec3 r=texture2D(frame,at+vec2(inv.x,0.)).rgb;
  vec3 t=texture2D(frame,at+vec2(0.,inv.y)).rgb;
  vec3 b=texture2D(frame,at-vec2(0.,inv.y)).rgb;
  // Contrast-limited, edge-aware spatial reconstruction. Follow the least
  // variable gradient to keep thin road paint from ringing across its edge.
  vec3 mx=max(c,max(max(t,b),max(l,r)));
  vec3 mn=min(c,min(min(t,b),min(l,r)));
  vec2 delta=abs(vec2(luma(l-r),luma(t-b)))+.006;
  float x=delta.y/(delta.x+delta.y);
  float contrast=(luma(mx)-luma(mn))/(.13+luma(mx));
  vec3 soft=mix((t+b)*.5,(l+r)*.5,x*.61+.195);
  vec3 high=c+(c-soft)*sharp*clamp(1.-contrast*.89,.16,.91);
  return clamp(high,max(vec3(0.),mn-(mx-mn)*.092),mx+(mx-mn)*.094);
}
void main(){
  vec2 p=coord-.5;
  float radius=dot(p,p);
  vec3 color=upscale(coord);
  // Minute chromatic separation toward the outer edges of the lens.
  vec2 separation=p*radius*fringe;
  color.r=mix(color.r,texture2D(frame,coord+separation).r,.32);
  color.b=mix(color.b,texture2D(frame,coord-separation).b,.33);
  vec3 light=bloom(b0,coord,inv*1.45)*.21+bloom(b1,coord,inv*3.)*.23+
    bloom(b2,coord,inv*5.5)*.26+bloom(b3,coord,inv*11.)*.31+bloom(b4,coord,inv*23.)*.32;
  vec3 flare=vec3(0.);
  for(int i=1;i<=5;i++){
    vec2 dx=vec2(float(i)*.0052,0.);
    flare+=(texture2D(b2,coord+dx).rgb+texture2D(b2,coord-dx).rgb)*exp(-float(i)*.55);
  }
  color+=glow*(light+flare*vec3(.044,.055,.071));
  // Iron blue shadows and a neutral highlight roll-off.
  color*=mix(vec3(.94,1.002,1.057),vec3(1.018,1.,.976),day);
  color*=1.-.45*smoothstep(.106,.565,radius);
  color=ACESFilmicToneMapping(max(color*boost,vec3(0.)));
  color=mix(vec3(luma(color)),color,1.055);
  color=max(color,vec3(.00039,.00055,.00081));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy+clock,vec2(.06711056,.00583715))))-.5;
  gl_FragColor.rgb+=grain*amount;
}`;function Ky(){let n=new ee;return n.setAttribute("position",new Aa([-1,-1,0,3,-1,0,-1,3,0],3)),n}var Rc=(n,a)=>new Ba({uniforms:a,vertexShader:Jy,fragmentShader:n,depthWrite:!1,depthTest:!1,blending:Ct,toneMapped:!1}),V0=n=>new Be(16,16,{type:He,depthBuffer:n}),Uc=class{scene=V0(!0);combined=V0(!0);shutter=new yc;shutterMat=Rc(_3,this.shutter.uniforms);temporal=new $c;resolveMat=Rc(Y3,this.temporal.uniforms);image=this.scene;motionBlur=.68;pyramid=Array.from({length:5},()=>V0(!1));down=Rc(Py,{frame:{value:null},stepXY:{value:new Da},cut:{value:0}});final=Rc(Vy,{frame:{value:null},b0:{value:this.pyramid[0].texture},b1:{value:this.pyramid[1].texture},b2:{value:this.pyramid[2].texture},b3:{value:this.pyramid[3].texture},b4:{value:this.pyramid[4].texture},inv:{value:new Da},glow:{value:.34},amount:{value:.014},clock:{value:0},day:{value:0},sharp:{value:.17},fringe:{value:.0012},toneMappingExposure:{value:1.05},boost:{value:1}});quad=new Ua(Ky(),this.down);cam=new yi;renderer;glass;refresh=0;fpsWindow=[];scale=1;width=0;height=0;mode="auto";dpr=1;bloom=!0;exposure=1;constructor(a,e){this.renderer=a,this.scene.depthTexture=new fr(16,16,Ci),this.glass=e,this.quad.frustumCulled=!1}resize(a,e,t,i=!0){this.width=a,this.height=e,this.mode=t,this.dpr=k(window.devicePixelRatio||1,1,3);let r=this.renderer.capabilities.maxTextureSize,s=Math.min(1,r/(a*this.dpr),r/(e*this.dpr));this.dpr*=s,this.renderer.setPixelRatio(1),this.renderer.setSize(Math.round(a*this.dpr),Math.round(e*this.dpr),!1);let o=t==="ultra"?Math.min(1.35,Math.sqrt(86e5/(a*e))/this.dpr):1,f=t==="temporal",h=Math.min(1,Math.sqrt(362e4/(a*e))/this.dpr);i&&(this.scale=t==="performance"?Math.min(.8,Math.sqrt(118e4/(a*e))/this.dpr):t==="auto"?Math.min(1,Math.sqrt(215e4/(a*e))/this.dpr):f?Math.min(.84*h,Math.sqrt(219e4/(a*e))/this.dpr):o);let c=(I,M)=>Math.min(r,Math.max(2,Math.round(I*this.dpr*M/2)*2)),l=Math.min(1,Math.sqrt(336e4/(a*e))/this.dpr),d=f?h:t==="auto"?Math.max(this.scale,Math.min(l,this.scale*1.34)):this.scale,u=c(a,d),m=c(e,d);this.temporal.resize(f?u:2,f?m:2);for(let I of[this.scene,this.combined]){let M=t==="performance"||f&&I===this.scene?0:I===this.combined||t==="ultra"||t==="native"?4:2;I.samples!==M&&(I.dispose(),I.samples=M),I===this.combined?I.setSize(u,m):I.setSize(c(a,this.scale),c(e,this.scale))}this.glass.resize(u,m),this.pyramid.forEach((I,M)=>I.setSize(Math.max(1,u>>M+1),Math.max(1,m>>M+1))),this.final.uniforms.inv.value.set(1/u,1/m),this.final.uniforms.sharp.value=k((f?.28:.13)+.87*(1-this.scale),.07,.72),this.refresh=2.8,this.fpsWindow.length=0}budget(a){if(this.mode!=="auto"||a>.1||a<=0)return;if(this.refresh>0){this.refresh-=a;return}if(this.fpsWindow.push(a),this.fpsWindow.length<72)return;let t=60/this.fpsWindow.slice().sort((o,f)=>o-f).slice(5,65).reduce((o,f)=>o+f,0);this.fpsWindow.length=0;let i=Math.min(.68,Math.sqrt(815e3/(this.width*this.height))/this.dpr),r=Math.min(1,Math.sqrt(297e4/(this.width*this.height))/this.dpr),s=k(this.scale*(t<42?.82:t<52?.92:t>=59.25?1.045:1),i,r);Math.abs(s-this.scale)>.018&&(this.scale=s,this.resize(this.width,this.height,this.mode,!1))}prepare(a,e){this.mode==="temporal"&&this.temporal.prepare(a,e,this.scene)}expose(a,e){this.image=this.scene;let t=this.motionBlur;t>.01&&this.mode!=="performance"&&Math.abs(e.speed)>=2.4&&(this.shutter.open(this.scene,a,e,t),this.quad.material=this.shutterMat,this.image=this.shutter.output,this.renderer.setRenderTarget(this.image),this.renderer.render(this.quad,this.cam)),this.mode==="temporal"&&(this.quad.material=this.resolveMat,this.image=this.temporal.resolve(this.image),this.renderer.setRenderTarget(this.image),this.renderer.render(this.quad,this.cam))}cabin(a,e){let t=this.renderer;this.glass.render(this.image.texture,this.combined),t.autoClear=!1,t.clearDepth(),t.render(a,e),t.autoClear=!0}present(a,e,t){let i=this.renderer,r=a?this.combined:this.image,s=r;if(this.quad.material=this.down,this.bloom)for(let f=0;f<this.pyramid.length;f++){let h=this.pyramid[f],c=this.down.uniforms;c.frame.value=s.texture,c.stepXY.value.set(.94/s.width,.94/s.height),c.cut.value=f===0?1:0,i.setRenderTarget(h),i.render(this.quad,this.cam),s=h}this.quad.material=this.final;let o=this.final.uniforms;o.frame.value=r.texture,o.clock.value=t*64%512,o.day.value=e,o.glow.value=this.bloom?.365-.208*e:0,o.boost.value=this.exposure,i.setRenderTarget(null),i.render(this.quad,this.cam)}};var Z3=`
  uniform mat4 carToClip;
  uniform float focalPixels;
  uniform float opening;
  attribute vec4 shape, motion, timing;
  varying vec2 local;
  varying vec4 detail;
  varying float stretch;
  varying float edge;

  vec3 glassAt(vec2 p, float pane) {
    if (pane == 0.) {
      float v = p.y / ${Ce};
      float bow = sin(3.14159265 * v);
      float u = p.x / (.82 - .16 * v + .011 * bow);
      return vec3(p.x, .93 + .455 * v + .026 * bow - (.01 + .02*v)*u*u,
                  -1.01 + .955*v + (.165 - .11*v)*u*u);
    }
    float y = .89 + p.y - (pane < 0. ? opening * .5 : 0.);
    return vec3(pane * (.846 - .4276 * (y-.92)), y, p.x);
  }

  void main() {
    vec2 p = shape.xy;
    float pane = shape.w;
    float r = shape.z;
    float age = timing.x;
    float seed = motion.w;
    float frozen = motion.z;
    vec4 center = carToClip * vec4(glassAt(p, pane), 1.);
    float mpp = max(.00001, center.w / focalPixels);
    // Keep the integrated area of subpixel spray. A hard one-pixel minimum
    // makes thousands of bright raised dots shimmer against street lights.
    float pixelRadius = r / mpp;
    float visibility = smoothstep(.04, 1.17, pixelRadius);
    edge = 1. - smoothstep(.7, 3.2, pixelRadius);
    vec2 velocity = motion.xy;
    vec2 axis = normalize(velocity + vec2(.00001, .00005));
    vec2 trans = vec2(axis.y, -axis.x);
    local = position.xy * 1.52;
    vec2 displacement;
    #ifdef WAKE
      float left = max(0., 1. - age / timing.y);
      float ridge = timing.z;
      float width = max(mpp * .93, r * (1.02 + .27 * seed) * sqrt(left));
      visibility *= mix((.44 + seed*.25) * left, .93, ridge);
      displacement = local.x * width * trans + local.y * (.64 * length(velocity) + width) * axis;
      stretch = ridge;
    #else
      // Flatten on contact and rebound before settling against the pane.
      float kick = exp(-age * 24.) * (.63 + .47*sin(102. * age)) * (1. - frozen);
      visibility *= smoothstep(0., .41, timing.y - age) * (1. - .44*kick);
      float speed = min(1., length(velocity) * 2.24);
      stretch = speed;
      float size = max(1.09 * mpp, r) * (1.08 + kick - .12 * frozen);
      float travel = min(size * .77, length(velocity) * .0043);
      displacement = size * local.x * trans * (1. - speed * .25) +
                     local.y * axis * (size * (1. + speed * (.72 + .54*seed)) + travel);
      if (pane == 0.) displacement.y *= 1.52 - .19 * speed;
    #endif
    detail = vec4(seed, frozen, visibility, age);
    if (center.w < .03 || r <= .00001 || (pane < 0. && p.y < opening * .5)) {
      gl_Position = vec4(-3., -3., 0., 1.);
    } else {
      gl_Position = carToClip * vec4(glassAt(p + displacement, pane), 1.);
    }
  }
`,X3=`
  varying vec2 local;
  varying vec4 detail;
  varying float stretch;
  varying float edge;
  void main() {
    vec2 p = local;
    float seed = detail.x;
    float snow = detail.y;
    #ifdef WAKE
      p.x += .093 * sin(seed * 52. + p.y * 2.8);
      p.x *= 1. - .135 * sin(4. * p.y + seed * 10.);
      p.y *= .84 + .16 * abs(p.y);
    #else
      // Contact angle variation, beaded tails, and soft irregular snow clumps.
      p.x += (.047 + .06 * stretch) * sin(3.7 * p.y + seed * 25.);
      p.y *= .97 + .105 * cos(37. * seed);
      p.x *= 1. - .36 * stretch * p.y;
      p.y += .046 * cos(p.x * 4. - seed * 40.);
      p.x += .039*(1.-edge)*cos(p.y*8.+seed*41.);
      // Wet snow rounds at the rim as the ice fraction falls. Only resolve
      // the fine facets where the projected flake is large enough.
      p += snow * (1. - .86 * edge) * (.094 * sin(7. * p.yx + 19. * seed) +
                   .036 * cos(13. * p - 17. * seed));
    #endif
    float q = dot(p, p);
    vec2 slope = 2. * vec2(dot(p,dFdx(p)), dot(p,dFdy(p)));
    float w = length(slope);
    float aa = clamp(.67 * w, .15, 1.42);
    float coverage = (1. - smoothstep(1. - aa, 1. + aa, q)) * detail.z;
    #ifndef WAKE
      // The expanding rim from a fresh impact breaks apart before the
      // centre rebounds. Its shape and timing stay attached to the pane.
      if (detail.w < .08 && snow < .1 && edge < .7) {
        float wave = detail.w * 12.5;
        float bead = cos(atan(p.y,p.x) * 7. + seed * 63.);
        float ring = abs(length(p) - .89 - wave * .46 - .048 * bead);
        float rim = (1. - smoothstep(.028, .13 + .25 * edge, ring)) * (1. - wave);
        coverage = max(coverage, rim * (.67 + .24 * bead) * detail.z);
      }
    #endif
    // Screen derivatives keep normals pointing away from the bead centre
    // even when the driver's view is oblique to the moving side window.
    vec2 grad = slope * (inversesqrt(w * w + .00001) * min(.987, sqrt(q)));
    #ifdef WAKE
      grad *= mix(.52, .79, stretch);
    #else
      grad *= (1. - .19 * edge) * (.94 + .055 * seed);
      grad += .12*vec2(cos(seed*35.),sin(seed*23.))*max(0.,1.-q);
    #endif
    float powder = snow * (.9 + .10 * sin(p.x*11. + p.y*5. + seed*32.));
    // Reserve a portion of blue for projected size. A 1 px spray droplet
    // integrates considerably more of the environment than a large lens.
    gl_FragColor = coverage * vec4(.5 + .5 * grad, .19 * (1.-edge) + .81 * powder, 1.);
  }
`,K0=`
  varying vec2 coord;
  varying vec3 ray;
  uniform mat4 clipToCar;
  uniform vec3 eye;
  void main() {
    coord = .5 + .5 * position.xy;
    vec4 pointed = clipToCar * vec4(position.xy, 0., 1.);
    ray = pointed.xyz - eye * pointed.w;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,W3=`
  uniform sampler2D outsideColor;
  uniform vec2 sampleStep;
  varying vec2 coord;
  void main(){
    vec3 sum=vec3(0.);
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      vec3 c=texture2D(outsideColor,coord+vec2(float(i),float(j))*sampleStep*.335).rgb;
      sum+=c/(1.+.036*max(c.r,max(c.g,c.b)));
    }
    gl_FragColor=vec4(sum/9.,1.);
  }
`,z3=`
  uniform sampler2D outsideColor;
  uniform sampler2D drops;
  uniform sampler2D lighting,slush;
  uniform sampler2D crystals;
  uniform sampler2D strokes;
  uniform float opening;
  uniform float ice;
  uniform float warmth;
  uniform float wet;
  uniform float aspect;
  uniform bool hasWater;
  uniform bool hasSlush;
  uniform vec3 eye;
  varying vec2 coord;
  varying vec3 ray;

  // Solve a ray against the family of slanted lines on the curved sheet.
  // A couple of bounded refinements suffice at extreme head yaw.
  vec3 panePosition(vec3 d) {
    float u2 = 0.;
    float x = 0., v = 0.;
    for (int k = 0; k < 4; k++) {
      float bow = sin(3.14159265 * clamp(v, 0., 1.));
      vec2 low = vec2(.93 + .026 * bow - .01 * u2, -1.01 + .165 * u2);
      vec2 lean = vec2(.455 - .02 * u2, .955 - .11 * u2);
      vec2 n = vec2(lean.y, -lean.x);
      float t = dot(low - eye.yz, n) / max(.005, dot(d.yz, n));
      x = eye.x + d.x * t;
      v = (eye.z + d.z * t - low.y) / lean.y;
      float u = x / max(.64, .82 - .16*v + .011 * bow);
      u2 = min(1.01, u*u);
    }
    if (u2 <= 1. && v < 1.12 && v > -.04) return vec3(x, v * ${Ce}, 0.);
    float pane = d.x < 0. ? -1. : 1.;
    float t = (.846 - eye.x * pane - .4276 * (eye.y - .92)) /
              max(.005, pane * d.x + .4276 * d.y);
    vec3 hit = eye + d * t;
    return vec3(hit.z, hit.y - .89 + (pane < 0. ? opening * .5 : 0.), pane);
  }

  vec4 wipe(vec2 p, vec2 pivot, vec4 blade) {
    vec2 delta = p - pivot;
    float r = length(delta);
    float footprint = fwidth(r);
    if (r < blade.x || r > blade.y) return vec4(0.);
    float u = (atan(delta.y, delta.x) - blade.z) / blade.w;
    if (u < 0. || u > 1.) return vec4(0.);
    float recent = texture2D(strokes, vec2(u, .5)).r;
    // Small imperfections follow the same arc over many wipes. Fade
    // grooves that become narrower than a pixel on the sloping glass.
    float coarse = sin(173. * r + 1.8 * sin(r * 52.));
    float fine = sin(703. * r + 1.6 * cos(r * 263.)) *
                 (1. - smoothstep(.0015,.0042,footprint));
    float trail = .43 * coarse + .35 * fine + .22 * cos(393. * r);
    return vec4(recent, delta / r, trail);
  }
  vec4 moisture(vec2 p) {
    ${Vt.map((n,a)=>`vec4 w${a} = wipe(p, vec2(${n.x}, ${n.y}), vec4(${n.inner}, ${n.outer}, ${n.start}, ${n.travel}));`).join(`
    `)}
    return w0.x > w1.x ? w0 : w1;
  }

  vec3 thinFilm(vec3 base, vec4 mark) {
    vec2 scale = vec2(1. / aspect, 1.);
    vec2 normal = mark.yz;
    vec2 tangent = vec2(normal.y, -normal.x);
    vec2 bend = .0034 * mark.w * normal;
    vec2 blur = .0058 * tangent;
    vec3 a = texture2D(outsideColor, coord + (bend + blur) * scale).rgb;
    vec3 b = texture2D(outsideColor, coord + (bend - blur) * scale).rgb;
    float line = mark.w * mark.w;
    float strength = wet * mark.x * mark.x;
    vec3 streak=(a+b)*(.54+.20*line);
    if(hasWater){
      vec3 scattered=textureLod(lighting,coord+scale*blur,1.75).rgb;
      streak+=max(scattered-base*.65,vec3(0.))*(.21+.19*line);
    }
    return mix(base,streak,strength*(.11+.27*line));
  }

  vec3 highlights(vec3 rgb) {
    // Limit subpixel fireflies while preserving the hue of the source.
    return rgb / (1. + .071 * max(rgb.r, max(rgb.g,rgb.b)));
  }

  vec3 refractBead(vec3 clearColor, vec4 lens) {
    float alpha = clamp(lens.a, .001, 1.);
    vec2 n = clamp(2. * lens.rg / alpha - 1., -.999, .999);
    float sizeAndSnow=clamp(lens.b / alpha,0.,1.);
    float focus=min(1.,sizeAndSnow/.19);
    float snow=clamp((sizeAndSnow-.19)/.81,0.,1.);
    float radial = min(1., dot(n, n));
    float cosTheta = sqrt(1. - radial);
    float f = 1. - cosTheta;
    float fresnel = .0204 + .9796 * f*f*f*f*f;
    vec2 scale = vec2(1. / aspect, 1.);
    // The convex surface inverts the scene through each bead. The shoulder
    // samples a wider angle of the road and the opposite sky than the apex.
    vec2 bend = -n * scale * (.118 + .135 * f);
    vec2 at = coord + bend;
    // Approximate a pupil footprint in the inverted image. A single
    // point sample would flicker whenever a lamp crossed the droplet.
    float pupil=.04+.87*radial+1.42*(1.-focus);
    vec3 field=textureLod(lighting,at,pupil).rgb;
    vec3 transmitted=highlights(mix(field,texture2D(outsideColor,at).rgb,.48*focus));
    vec3 reflection=highlights(textureLod(lighting,coord+scale*(.24*n+vec2(0.,.081)),pupil).rgb);
    // Amber street lamps, traffic and the blue sky now tint the shoulder
    // of every passing bead. Use the same footprint as the virtual pupil.
    vec3 light=textureLod(lighting,coord+scale*(.029*n+vec2(.0,.032)),2.58).rgb;
    vec3 halo=textureLod(lighting,coord,3.76).rgb;
    float power=max(halo.r,max(halo.g,halo.b));
    float dim=1.-.82*smoothstep(.066,.43,power);
    vec3 radiance=halo/(1.+3.5*power);
    vec3 sky=vec3(.013,.018,.024)+.21*light+(.19+.73*dim)*radiance;
    vec3 color=mix(transmitted,reflection+sky,.058+.86*fresnel);
    color=mix(color,clearColor,.095)*(.94-.79*radial);
    float high = max(0., dot(n, vec2(-.23,.973)));
    float glint = smoothstep(.41,.77,high);
    float lower = max(0., -n.y);
    color += (sky + .36 * reflection) * ((1.45+.72*dim)*glint + .045 + .11 * radial);
    color += (.019 + .42 * light + .21 * halo) * lower * lower;
    color += transmitted * (.113 + .61 * lower);
    float caustic=smoothstep(.31,.64,lower)*(1.-smoothstep(.74,.96,lower));
    color+=(.28*halo+.63*field)*caustic;
    float shoulder=smoothstep(.21,.59,radial)*(1.-smoothstep(.64,.91,radial));
    float litRim=dim*(.31+1.52*lower+.31*max(.0,n.x));
    color+=shoulder*(.6+focus*.4)*litRim*(1.53*radiance+vec3(.014,.019,.024));
    // Melting leaves a translucent, refractive ring around the solid core.
    vec3 flake = (vec3(.168, .213, .25) + .33*light + .35*clearColor)
                 * (.69 + n.y * .27 + .36 * (1. - radial));
    color = mix(color, flake, smoothstep(.08, .91, snow - .24 * radial));
    return mix(clearColor, color, alpha);
  }

  // Coarse thickness comes from actual deposited snow and rubber contact.
  // Smaller relief stays in pane space as the camera and the car move.
  vec3 packedSnow(vec3 base,vec2 p) {
    vec2 sheet=vec2(p.x/1.68+.5,p.y/${Ce});
    vec2 mass=texture2D(slush,sheet).rg;
    float amount=mass.x+.67*mass.y;
    vec2 grad=vec2(dFdx(amount),dFdy(amount));
    if(amount<.012)return base;
    vec4 grain=texture2D(crystals,p*2.1);
    float wetRim=mass.y+.36*mass.x;
    vec2 slope=grad+.32*(grain.ga-.5)*amount;
    vec2 bend=clamp(slope,vec2(-.24),vec2(.24))*vec2(1./aspect,1.)*.128;
    vec3 translucent=highlights(texture2D(outsideColor,coord+bend).rgb);
    float glint=clamp(dot(slope,vec2(.41,-.84))*3.,-.34,.49);
    float deposit=mass.x*(.64+.82*grain.b+.65*grain.r);
    float body=smoothstep(.016,.58,deposit);
    vec3 white=vec3(.186,.234,.278)+.49*translucent;
    vec3 clump=white*(.83+glint+.43*grain.b+.53*grain.r);
    vec3 lens=mix(base,translucent,clamp(wetRim*1.6,0.,.87));
    return mix(lens,clump,body);
  }

  vec3 winter(vec3 base, vec3 p, float swept) {
    float edge;
    float heater;
    float spread;
    if (p.z == 0.) {
      edge = min(.82 - .16*p.y / ${Ce} + .011 * sin(3.14159265 * p.y / ${Ce}) - abs(p.x), min(p.y, ${Ce} - p.y));
      // Two warm plumes rise from the slots under the windscreen. Glass
      // near the pillars and roof stays cold after the lower pane clears.
      float vent = abs(p.x) - .34;
      heater = 1.29 - .58 * p.y - 1.45 * vent * vent;
      spread = .223;
    } else {
      edge = min(.465 - p.y, min(p.y, .53 * (p.x + .88 - 1.94 * (p.y - .03))));
      heater = .18 + .22 * clamp(-p.x,0.,1.);
      spread = .135;
    }
    float chill = ice - warmth * heater * .61;
    float margin = edge / spread;
    if (edge < 0. || margin > 1.74 || chill <= .002) return base;
    // Lamellae and fine frost remain in glass coordinates. Turn the fine
    // layer relative to the coarse one to avoid a doubled crystal pattern.
    vec2 uv = p.xy * 1.48 + vec2(.53, .81) + vec2(.33,.14) * p.z;
    mat2 rot = mat2(.8,.6,-.6,.8);
    vec4 c = texture2D(crystals,uv);
    vec4 micro = texture2D(crystals,rot * uv * 2.87);
    float feather = max(c.r, micro.r * .59);
    float mottling = c.b * .73 + micro.b * .27;
    float wave = texture2D(crystals,rot * uv * .284).b;
    float fingers = .87 + .82 * (wave - .5) + .51 * (mottling - .5) + .63 * feather;
    float depth = (chill * fingers - margin) - .22 * swept;
    if (depth < .001) return base;
    float frost = smoothstep(.02,.75,depth);
    float density = smoothstep(0.,.22,depth);
    float strength = clamp(.65*frost + density * (.22 * mottling + 1.32 * feather), 0., 1.);
    // The bevel of each crystal refracts a different patch of road.
    // Rough scattering blooms as flakes meet, then recedes in wet islands.
    vec2 slope = (c.ga - .5) + .54 * ((micro.ga - .5) * rot);
    vec2 width = vec2(1. / aspect, 1.) * (.008 + .044 * density);
    vec2 normal = slope * width;
    vec2 across = vec2(slope.y,-slope.x) * width * .74;
    vec3 soft = texture2D(outsideColor, coord + normal).rgb;
    soft += texture2D(outsideColor, coord - normal).rgb;
    soft += texture2D(outsideColor, coord + across).rgb;
    soft += texture2D(outsideColor, coord - across).rgb;
    soft = highlights(soft * .25);
    float glint = clamp(dot(slope,vec2(-.53,.84)) * 2.,-.59,1.);
    float relief = .44 + .68 * mottling + .61 * feather + glint * (.18 + .57 * feather);
    vec3 white = vec3(.128,.171,.20) * relief;
    vec3 scatter = white + soft * (vec3(.68,.74,.82) + relief * .19 - frost * .23);
    return mix(base, scatter, strength);
  }

  void main() {
    vec3 base = texture2D(outsideColor, coord).rgb;
    if (hasWater || hasSlush || ice > .001 || wet > .01 || (opening > .001 && opening < .999)) {
      vec3 p = panePosition(normalize(ray));
      // Signed distance from the rolled glass, including the sloping
      // forward edge. The small bevel follows the same plane as the beads.
      float lip = min(.465 - p.y, .458 * (p.x + .88 - 1.94*(p.y-.03)));
      bool onSheet = p.z == 0. || (p.y > 0. && lip >= 0.);
      if (p.z < 0. && opening > .001 && opening < .93 && p.y > opening * .5) {
        float edge = smoothstep(0.,.04,opening) * (1.-smoothstep(.88,.93,opening));
        float bevel = (1.-smoothstep(.0004,.0024,abs(lip - .0013))) * edge;
        float glint = (1.-smoothstep(.00008,.0009,abs(lip))) * edge;
        vec3 bevelView = texture2D(outsideColor, coord + vec2(.001, .008)).rgb;
        base = mix(base, bevelView * vec3(.29, .4, .45), bevel);
        base += glint * (vec3(.041, .069, .078) + .49 * bevelView);
      }
      if (onSheet) {
        vec4 lens = texture2D(drops, coord);
        if (lens.a > .007) base = refractBead(base, lens);
        vec4 mark = p.z == 0. ? moisture(p.xy) : vec4(0.);
        if (mark.x > .025 && wet > .05) base = thinFilm(base, mark);
        if (ice > .001) base = winter(base, p, mark.x);
        if (hasSlush && p.z==0.) base=packedSnow(base,p.xy);
      }
    }
    gl_FragColor = vec4(base, 1.);
    #include <colorspace_fragment>
  }
`;function am(){let a=new Uint8Array(4194304),e=5479832;function t(){return e=Math.imul(e,1103515245)+12345>>>0,e/4294967296}for(let s=0;s<a.length;s+=4)a[s+1]=t()*255,a[s+3]=t()*255;for(let[s,o]of[[64,.53],[16,.29],[4,.18]])for(let f=0;f<1024;f++){let h=f-f%s,c=(h+s)%1024,l=(f-h)/s;for(let d=0;d<1024;d+=s){let u=(d+s)%1024,m=a[(h*1024+d)*4+1]*(1-l)+a[(c*1024+d)*4+1]*l,I=a[(h*1024+u)*4+1]*(1-l)+a[(c*1024+u)*4+1]*l;for(let M=0;M<s;M++)a[(f*1024+d+M)*4+2]+=o*(m+(I-m)*M/s)}}function i(s,o,f,h,c){let l=Math.cos(f),d=Math.sin(f),u=1+t()*3,m=(t()-.5)*(c>1?.011:.019),I=t()<.5?-1:1;for(let M=0;M<h;M++){l-=d*m,d+=l*m,s+=l+.21*(t()-.5),o+=d+.21*(t()-.5);let p=Math.floor(s),R=Math.floor(o),y=(.97+.29*c)*(1-.25*M/h);for(let $=R-1;$<=R+1;$++)for(let U=p-1;U<=p+1;U++){let N=(($&1023)*1024+(U&1023))*4,V=((U-s)**2+($-o)**2)/(y*y);a[N]=Math.max(a[N],(1-V)*(166+c*33)*(1-.34*M/h))}if(c>0&&M>u&&M<h-2){let $=I*(.59+.42*t());i(s,o,f+M*m+$,(h-M)*(.24+.29*t()),c-1),I*=-1,u=M+1.6+3.2*t()}}}for(let s=0;s<154;s++){let o=t()*1024,f=t()*1024,h=t()*Math.PI*2,c=51+104*t();i(o,f,h,c,2);let l=s%9===0?6:3;for(let d=1;d<l;d++)i(o,f,h+d*Math.PI/3,c*(.23+.36*t()),2)}for(let s=0;s<1024;s++){let o=s*1024,f=(s+1&1023)*1024,h=(s-1&1023)*1024;for(let c=0;c<1024;c++){let l=(o+c)*4,d=a[(o+(c+1&1023))*4]-a[(o+(c-1&1023))*4],u=a[(f+c)*4]-a[(h+c)*4];a[l+1]=87+d*.37+a[l+1]*.32,a[l+3]=87+u*.37+a[l+3]*.32}}let r=new me(a,1024,1024);return r.wrapS=r.wrapT=ge,r.minFilter=Ie,r.magFilter=Xa,r.generateMipmaps=!0,r.needsUpdate=!0,r}function em(n,a,e){let t=new ai;t.setAttribute("position",new re(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let i=new ln(n,ft);i.setUsage(Ve);for(let[f,h]of["shape","motion","timing"].entries())t.setAttribute(h,new Ft(i,4,f*4));let r=new Ba({defines:a?{WAKE:1}:{},uniforms:{carToClip:{value:e},focalPixels:{value:900},opening:{value:0}},vertexShader:Z3,fragmentShader:X3,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0,blending:qf,blendSrc:Af,blendDst:ts,blendEquation:Qi,side:_a,forceSinglePass:!0}),s=new Ua(t,r);s.renderOrder=a?0:1,s.frustumCulled=!1;function o(f,h,c){s.visible=f>0,s.visible&&(t.instanceCount=f,r.uniforms.focalPixels.value=h,r.uniforms.opening.value=c,i.clearUpdateRanges(),i.addUpdateRange(0,f*ft),i.needsUpdate=!0)}return{mesh:s,update:o,dispose(){t.dispose(),r.dispose()}}}var bc=class{renderer;sim=new Zh;projection=new Ia;inverse=new Ia;eye=new F;water=em(this.sim.drops,!1,this.projection);wakes=em(this.sim.trails,!0,this.projection);accumulation=new Be(1,1,{depthBuffer:!1});lighting=new Be(1,1,{depthBuffer:!1,type:He,generateMipmaps:!0,minFilter:Ie});film=new me(this.sim.film,Nr,1,Di);crust=new me(this.sim.crust.data,192,120,$o);crustVersion=0;frost=am();pass=new $i;beads=new $i;passCamera=new yi;color=new ca;uniforms={outsideColor:{value:null},drops:{value:this.accumulation.texture},lighting:{value:this.lighting.texture},sampleStep:{value:new Da},slush:{value:this.crust},hasSlush:{value:!1},strokes:{value:this.film},crystals:{value:this.frost},aspect:{value:1},clipToCar:{value:this.inverse},eye:{value:this.eye},warmth:{value:0},opening:{value:0},ice:{value:0},wet:{value:0},hasWater:{value:!1}};lightField=new Ba({vertexShader:K0,fragmentShader:W3,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Ct});composite=new Ba({vertexShader:K0,fragmentShader:z3,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Ct});screen=new ee;triangle=new Ua(this.screen,this.composite);constructor(a){this.renderer=a,this.film.minFilter=this.film.magFilter=Xa,this.film.needsUpdate=!0,this.crust.minFilter=this.crust.magFilter=Xa,this.crust.needsUpdate=!0,this.lighting.texture.name="Windshield \u2022 incident street and sky light",this.accumulation.texture.name="Windshield normals, snow and coverage",this.beads.add(this.wakes.mesh,this.water.mesh),this.screen.setAttribute("position",new re(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.triangle.frustumCulled=!1,this.pass.add(this.triangle)}resize(a,e){this.accumulation.setSize(Math.max(1,Math.round(a)),Math.max(1,Math.round(e))),this.uniforms.aspect.value=this.accumulation.width/this.accumulation.height;let t=Math.min(.2,464/a,290/e);this.lighting.setSize(Math.max(1,Math.round(a*t)),Math.max(1,Math.round(e*t))),this.uniforms.sampleStep.value.set(1/this.lighting.width,1/this.lighting.height)}update(a,e,t=!0){if(this.sim.update(a,e),!t)return;let i=e.camera;this.projection.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this.inverse.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),this.eye.setFromMatrixPosition(i.matrixWorld);let r=.5*this.accumulation.height*i.projectionMatrix.elements[5];this.water.update(this.sim.count,r,e.window),this.wakes.update(this.sim.traceCount+this.sim.ribbonCount,r,e.window),this.film.needsUpdate=!0,this.crustVersion!==this.sim.crust.version&&(this.crust.needsUpdate=!0,this.crustVersion=this.sim.crust.version),this.uniforms.hasSlush.value=this.sim.crust.active,this.uniforms.ice.value=this.sim.frost,this.uniforms.warmth.value=this.sim.heat,this.uniforms.wet.value=this.sim.wetness,this.uniforms.opening.value=e.window,this.uniforms.hasWater.value=this.sim.count+this.sim.traceCount+this.sim.ribbonCount>0}render(a,e){let t=this.renderer;this.uniforms.outsideColor.value=a;let i=t.autoClear,r=t.getClearAlpha();t.getClearColor(this.color),t.autoClear=!1,this.uniforms.hasWater.value&&(this.triangle.material=this.lightField,t.setRenderTarget(this.lighting),t.render(this.pass,this.passCamera),this.triangle.material=this.composite),t.setRenderTarget(this.accumulation),t.setClearColor(0,0),t.clear(!0,!1,!1),this.uniforms.hasWater.value&&t.render(this.beads,this.passCamera),t.setClearColor(this.color,r),t.setRenderTarget(e),t.render(this.pass,this.passCamera),t.autoClear=i}dispose(){this.water.dispose(),this.wakes.dispose(),this.composite.dispose(),this.lightField.dispose(),this.lighting.dispose(),this.crust.dispose(),this.screen.dispose(),this.frost.dispose(),this.film.dispose(),this.accumulation.dispose()}};var Nc=class{projection;mesh;inverse=new Ia;local=new F;constructor(a){let e=new rn(2,2),t=a*6;this.projection=new tt(new Float32Array(4*t),4).setUsage(Ve),e.setAttribute("projectionOffset",this.projection),this.mesh=new Ti(e,new Ba({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:_a,forceSinglePass:!0,vertexShader:`
        attribute vec4 projectionOffset;
        varying vec2 point;
        varying vec4 light;
        void main(){
          light=projectionOffset;
          vec2 extent=vec2(1.62,3.5)+abs(light.xy)*.54;
          point=position.xy*extent+light.xy*.5;
          vec3 p=vec3(point.x,.019,point.y);
          gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(p,1.);
        }`,fragmentShader:`
        varying vec2 point;
        varying vec4 light;
        float roundedBox(vec2 p,vec2 ext,float bevel){
          vec2 d=abs(p)-ext+bevel;
          return length(max(d,vec2(0.)))+min(max(d.x,d.y),0.)-bevel;
        }
        void main(){
          float van=light.w;
          vec2 roof=vec2(.801+van*.18,1.185+.875*van);
          vec2 sill=vec2(.992+van*.064,2.39+van*.32);
          vec2 a=light.xy;
          float t=clamp(dot(a,point)/(dot(a,a)+.001),0.,1.);
          float rw=mix(.62,.375,van);
          vec2 top=point-vec2(0.,.093);
          float skirt=roundedBox(point-a*clamp(t,0.,rw),sill,.298);
          float glass=roundedBox(top-a*clamp(t,rw,1.),roof,.362);
          float base=roundedBox(point-a*rw,sill,.34);
          float soft=.124+.078*length(a)+.052*van;
          float mask=1.-smoothstep(-soft,soft,min(min(skirt,base),glass));
          gl_FragColor=vec4(.00075,.00131,.00247,light.z*mask);
        }`}),t),this.mesh.instanceMatrix.setUsage(Ve),this.mesh.frustumCulled=!1,this.mesh.name="Lamp occlusion on the carriageway",this.mesh.renderOrder=-6}begin(){this.mesh.count=0}add(a,e,t,i,r){if(i>77||r>.985)return;let s=a.elements[14];this.inverse.copy(a).invert();let o=t===3?2.52:t===2?1.71:1.437;for(let f of e){let h=f.p,c=f.tunnel?10.9:19.2;if(Math.abs(s-h[2])>=c)continue;let l=this.local.set(...h).applyMatrix4(this.inverse);if(l.y<o+1)continue;let d=f.size*(1-r)*(1-aa(54,77,i))*(1-aa(c*.39,c,Math.abs(l.z)))/(1+.0095*(l.x*l.x+l.z*l.z));if(d<.038||this.mesh.count>=this.projection.count)continue;let u=k(o/(l.y-o),0,.637),m=this.mesh.count++;this.mesh.setMatrixAt(m,a),this.projection.setXYZW(m,-l.x*u,-l.z*u,.49*d,t===3?1:0)}}finish(){this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.mesh.instanceMatrix.clearUpdateRanges(),this.projection.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,this.mesh.count*16),this.projection.addUpdateRange(0,this.mesh.count*4),this.mesh.instanceMatrix.needsUpdate=this.projection.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var Q0=globalThis.__nightAssets[4];var tm=[{front:[.635,.67,-2.233],rear:[.646,.787,2.235]},{front:[.635,.71,-2.232],rear:[.672,.858,2.231]},{front:[.646,.797,-2.221],rear:[.747,1.022,2.189]},{front:[.657,.797,-2.572],rear:[.835,1.081,2.523]}],im=[[.333,1.328,-1.408,.583,.487],[.319,1.409,-1.418,.617,.472],[.359,1.388,-1.382,.689,.528],[.341,1.578,-1.611,.83,.556]],Sy=[13028046,3752778,1845556,10988723,8922664,15395039,3230824,7108222,3557185,1974307,5662846,13552576].map(n=>new ca(n)),gy=[15460833,14080481,12566980,3688020,15198700,8926778,11902825].map(n=>new ca(n)),Fs=64,Hy={Body:1,Projector:2,Running:3,RearLamp:4,Stop:5,Plate:6,SideMarker:7,Tint:8,Tailcase:9},wy=new Set(["Rotor","Rim","Spindle","Tread"]);function Cy(n,a,e,t,i){let r=Uint32Array.from({length:n.count},(f,h)=>h),s=f=>{for(;r[f]!==f;)r[f]=r[r[f]],f=r[f];return f};for(let f=0;f<(a?.count??n.count);f+=3){let h=s(a?.getX(f)??f);r[s(a?.getX(f+1)??f+1)]=h,r[s(a?.getX(f+2)??f+2)]=h}let o=new Uint8Array(n.count);for(let f=0;f<n.count;f++){let h=n.getY(f),c=n.getZ(f);Math.hypot(h-e,c-(c>0?t:i))>e+2e-4&&(o[s(f)]=1)}for(let f=0;f<n.count;f++)o[f]=o[s(f)];return o}function Dy(){let n=document.createElement("canvas");n.width=2048,n.height=1024;let a=n.getContext("2d");if(!a)throw new Error("Canvas for license plates unavailable");let e="ABCDEFGHJKLMNPRSTUVWXYZ";for(let i=0;i<Fs;i++){a.save(),a.translate(i%8*256,Math.floor(i/8)*128);let r=We(i+612),s=r<.165,o=!s&&r<.412,f=a.createLinearGradient(0,0,0,128);f.addColorStop(0,s?"#f1cf8b":o?"#f2a635":"#e5eaef"),f.addColorStop(.69,s?"#fff9cd":o?"#ffbf42":"#f6f4eb"),f.addColorStop(1,s?"#faf4db":o?"#ffb941":"#c2ced5"),a.fillStyle=f,a.fillRect(0,0,256,128);let h=s?"#211d1a":"#112448";o&&(a.fillStyle=h,a.fillRect(0,0,256,24)),a.textAlign="center",a.textBaseline="middle",a.strokeStyle=h,a.lineWidth=1.7,a.beginPath(),a.roundRect(6,6,244,116,9),a.stroke(),a.fillStyle=o?"#fabb38":h,a.font=s?"italic bold 21px Georgia":"bold 19px Arial",a.fillText(s?"New Jersey":"NEW YORK",128,16,131),a.fillStyle=h,a.font="bold 12px Arial",a.fillText(s?"Garden State":o?"EMPIRE STATE":"EXCELSIOR",128,112);let c=[0,1,2].map(d=>e[Math.floor(We(i+831*d+337)*e.length)]).join(""),l=String(Math.floor(1e3+We(i+1308)*8999));a.save(),a.translate(128,67),a.scale(.74,1),a.font="600 68px Arial,sans-serif",a.fillText(c+"-"+l,0,0,295),a.restore();for(let d of[54,202])for(let u of[14,114])a.beginPath(),a.arc(d,u,3.2,0,2*Math.PI),a.fillStyle="#54616c",a.fill();a.restore()}let t=new zt(n);return t.colorSpace=ye,t.anisotropy=4,t}function vy(n,a){let e=new ee,t=[],i=[],r=[],s=[],o=[],f=[],[h,c,l,d,u]=im[a];n.traverse(m=>{if(!(m instanceof Ua)||!(m.material instanceof Le))return;let I=m.geometry.getAttribute("position"),M=m.geometry.getAttribute("normal"),p=m.geometry.index,R=t.length/3,y=m.material,$=y.name==="Tread"?Cy(I,p,h,c,l):null;for(let U=0;U<I.count;U++){let N=I.getX(U),V=I.getY(U),K=I.getZ(U);t.push(N,V,K),i.push(M.getX(U),M.getY(U),M.getZ(U)),r.push(y.color.r,y.color.g,y.color.b),s.push(y.roughness,y.metalness,Hy[y.name]??0),wy.has(y.name)&&!$?.[U]?o.push(h,K>0?c:l):y.name==="Plate"?o.push(0,K>0?d:u):o.push(0,0)}if(p)for(let U=0;U<p.count;U++)f.push(R+p.getX(U));else for(let U=0;U<I.count;U++)f.push(R+U)}),e.setIndex(f);for(let[m,I,M]of[["position",t,3],["normal",i,3],["bodyColor",r,3],["finish",s,3],["axle",o,2]])e.setAttribute(m,new Aa(I,M));return e}var nm=`
varying vec3 vTrafficRGB;
varying vec3 vFinish;
varying vec4 vCode;
varying vec4 vLamp;
varying vec4 vLaneLights;
varying vec3 vObject;
varying vec3 vObjectNormal;
`,By=`
  attribute vec3 bodyColor,finish;
  attribute vec2 axle;
  attribute vec4 drive;
  attribute vec4 tint;
  attribute vec4 sources;
`+nm,Ly=`
  #include <beginnormal_vertex>
  vec3 local=position;
  if(axle.x>.01){
    mat2 turn=mat2(drive.x,drive.y,-drive.y,drive.x);
    local.yz=turn*(local.yz-axle)+axle;
    objectNormal.yz=turn*objectNormal.yz;
  }
  vObjectNormal=objectNormal;
  vObject=local;
  vTrafficRGB=abs(finish.z-1.)<.25?tint.rgb:bodyColor;
  vFinish=finish;
  float mirror=sign(position.z);
  vec2 plateST=vec2(position.x*mirror/.3048, (position.y-axle.y)/.1524)+.5;
  vCode=vec4((clamp(plateST,vec2(.003),vec2(.997))+vec2(mod(drive.w,8.),7.-floor(drive.w/8.)))/8.,drive.z,tint.a);
  vLamp=vec4(sources.z,sources.w,sources.x,sources.y);
  vec4 centre=instanceMatrix*vec4(0.,0.,0.,1.);
  vLaneLights=vec4(centre.xyz,0.);
`,qy=`
  #include <color_fragment>
  vec3 basePaint=vTrafficRGB;
  float id=vFinish.z;
  bool plate=abs(id-6.)<.1;
  if(plate)basePaint=texture2D(plates,vCode.xy).rgb;
  diffuseColor.rgb*=basePaint;
`,Ay=`
  #include <emissivemap_fragment>
  float daylight=vCode.w;
  float pedaled=vCode.z;
  vec3 e=vec3(0.);
  if(id>1.5&&id<2.5)e=basePaint*mix(18.0,3.2,daylight);
  if(id>2.5&&id<3.5)e=basePaint*mix(7.2,1.6,daylight);
  if(id>3.5&&id<4.5)e=basePaint*(3.85+pedaled*3.8);
  if(id>4.5&&id<5.5)e=basePaint*(.048+pedaled*11.5);
  if(id>6.5&&id<7.5)e=basePaint*.21;
  if(id>8.5)e=basePaint*(.38+pedaled*1.8);
  if(plate)e=basePaint*(vObject.z>0.?.19:.047);
  // The actual car's lamps illuminate only surfaces facing the player in the beam.
  vec3 normalWorld=inverseTransformDirection(normal,viewMatrix);
  vec3 ground=vLaneLights.xyz;
  vec2 delta=ground.xz-driverLamp.xy;
  float f=dot(delta,driverLamp.zw);
  float l=dot(delta,vec2(-driverLamp.w,driverLamp.z));
  float cone=(1.-smoothstep(.62,1.12,abs(l)/(1.55+.21*max(0.,f))))*smoothstep(-1.,3.,f)*(1.-smoothstep(4.,beamRange,f));
  vec3 incidence=normalize(vec3(-delta.x,.63-vObject.y,-delta.y));
  float relative=max(0.,dot(normalWorld,incidence));
  float hit=relative*cone*(1.-smoothstep(.57,1.48,vObject.y));
  e+=vec3(.72,.88,1.)*basePaint*hit*(plate?1.04:.52)*(1.-.88*daylight);
  vec3 lobe=normalize(vObjectNormal);
  vec3 eye=normalize(vViewPosition);
  vec3 worldEye=inverseTransformDirection(eye,viewMatrix);
  vec3 reflection=reflect(-worldEye,normalWorld);
  // Pools follow the same rows of warm and cold luminaires as the guard rails.
  vec3 p=vec3(vLamp.x,vLamp.y,vLamp.z)-vObject;
  float fall=1./(1.+dot(p,p)*.019);
  vec3 pole=mix(vec3(.39,.68,1.),vec3(1.,.43,.11),vLamp.w);
  float key=max(0.,dot(normalize(p),lobe));
  vec3 halfV=normalize(normalize(p)+normalize(vec3(0.,.19,sign(vObject.z))));
  float edge=pow(max(0.,dot(lobe,halfV)),29.);
  float viewGlance=pow(1.-clamp(dot(normalWorld,worldEye),0.,1.),3.);
  vec3 sky=vec3(.049,.083,.12)*smoothstep(-.13,.81,reflection.y);
  float shine=1.-vFinish.x;
  e+=((.29*key*basePaint+edge*shine*shine*.21)*pole*fall+sky*(.24+.55*viewGlance)*shine)*mix(1.,.12,daylight);
  totalEmissiveRadiance+=e;
`;function Gy(n,a,e){let t=new Le({side:_a,roughness:1,metalness:1});return t.onBeforeCompile=i=>{i.uniforms.plates={value:n},i.uniforms.driverLamp={value:a},i.uniforms.beamRange=e,i.vertexShader=By+i.vertexShader.replace("#include <beginnormal_vertex>",Ly).replace("#include <begin_vertex>","vec3 transformed=local;"),i.fragmentShader=nm+`uniform sampler2D plates; uniform vec4 driverLamp; uniform float beamRange;
`+i.fragmentShader.replace("#include <color_fragment>",qy).replace("#include <roughnessmap_fragment>","float roughnessFactor=vFinish.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vFinish.y;").replace("#include <emissivemap_fragment>",Ay)},t.customProgramCacheKey=()=>"traffic-1",t}function xy(n,a,e){let t=new Ti(n,a,Fs);t.name=e,t.frustumCulled=!1,t.castShadow=e.endsWith("Shell"),t.receiveShadow=!0,t.instanceMatrix.setUsage(Ve);let i=["tint","drive","sources"].map(r=>{let s=new tt(new Float32Array(4*Fs),4).setUsage(Ve);return n.setAttribute(r,s),s});return{obj:t,attrs:i}}function jy(){let n=new Uint8Array(65536);for(let r=0;r<128;r++)for(let s=0;s<128;s++){let o=Math.abs((s-63.5)/63.5),f=Math.abs((r-63.5)/63.5),h=(1-aa(.28,.966,o))*(1-aa(.47,.966,f)),c=(1-aa(0,.257,Math.abs(o-.546)))*(1-aa(.03,.19,Math.abs(f-.462)));n[(s+128*r)*4+3]=Math.round(255*k(h*.87+c*.72))}let a=new me(n,128,128,Fe);a.magFilter=a.minFilter=Xa,a.needsUpdate=!0;let e=new rn(3.16,5.89);e.rotateX(-Math.PI/2),e.translate(0,.018,0);let t=new It({map:a,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),i=new Ti(e,t,Fs);return i.frustumCulled=!1,i.name="Traffic contact patches",i.instanceMatrix.setUsage(Ve),i}var Ec=class n{group=new ue;ink=Dy();lamp=new Pa;range={value:53};material=Gy(this.ink,this.lamp,this.range);batches=[];shadow=jy();penumbra=new Nc(Fs);xf=new Ia;spin=new Xt(0,0,0,"YXZ");constructor(a){this.group.name="Local traffic";for(let e=0;e<4;e++)for(let t of["Shell","Detail"]){let i="N"+e+t,r=a.getObjectByName(i);if(!r)throw new Error("Missing traffic mesh "+i);let s=xy(vy(r,e),this.material,i);this.batches.push(s),this.group.add(s.obj)}this.group.add(this.shadow,this.penumbra.mesh)}static async load(){let a=atob(Q0.slice(Q0.indexOf(",")+1)),e=Uint8Array.from(a,i=>i.charCodeAt(0)),t=await new Hn().parseAsync(e.buffer,"");return new n(t.scene)}update(a,e,t){if(this.group.visible=a.trafficEnabled,!a.trafficEnabled)return;let i=se(a.s,a.offset);this.range.value=e.highBeam?99:53,this.lamp.set(i.x,i.z,-Math.sin(i.yaw-a.yaw),-Math.cos(i.yaw-a.yaw));for(let s of this.batches)s.obj.count=0;this.shadow.count=0,this.penumbra.begin();let r=k(2.7/(e.fog*(1-.45*On(a.s))),140,487);for(let s of a.traffic){let o=Math.abs(s.s-a.s);if(o>r)continue;let f=se(s.s,s.offset),h=s.rear?-1:1,c=s.type;this.spin.set(f.pitch*h,f.yaw+(s.rear?Math.PI:0),0,"YXZ"),this.xf.makeRotationFromEuler(this.spin).setPosition(f.x,f.y,f.z);let l=Oa(-s.s*h/im[c][0],2*Math.PI),d=c===3?gy:Sy,u=d[Math.floor(s.color*d.length)],m=.88+.19*We(s.id*862),I=On(s.s),M=Math.round(s.s/36),p=s.offset>0?1:-1,R=Lr(M,p),y=e.daylight*(1-I);for(let $=0;$<=(o<63?1:0);$++){let U=this.batches[c*2+$],N=U.obj.count++;U.obj.setMatrixAt(N,this.xf),U.attrs[0].setXYZW(N,u.r*m,u.g*m,u.b*m,y),U.attrs[1].setXYZW(N,Math.cos(l),Math.sin(l),s.stop,s.id%Fs),U.attrs[2].setXYZW(N,(s.s-36*M)*h,R,(p*4.89-s.offset)*h,8.45-3.24*I)}this.penumbra.add(this.xf,t,c,o,y),o<109&&(c===3&&this.xf.scale(ky),this.shadow.setMatrixAt(this.shadow.count++,this.xf))}for(let s of this.batches)if(s.obj.visible=s.obj.count>0,!!s.obj.visible){s.obj.instanceMatrix.needsUpdate=!0;for(let o of s.attrs)o.needsUpdate=!0}this.shadow.instanceMatrix.needsUpdate=!0,this.penumbra.finish()}dispose(){this.ink.dispose(),this.material.dispose(),this.penumbra.dispose();for(let a of this.batches)a.obj.dispose(),a.obj.geometry.dispose();this.shadow.dispose(),this.shadow.geometry.dispose(),this.shadow.material.map?.dispose(),this.shadow.material.dispose()}},ky=new F(1.06,1,1.122);var _y=`
uniform vec3 horizon;
uniform sampler2D cloud;
uniform float day,evening,flash,foggy,clock;
varying vec3 dir;
float fbm(vec2 uv){
  float a=0.;
  mat2 rot=mat2(.79,-.61,.61,.79);
  float scale=.61;
  for(int i=0;i<5;i++){
    a+=texture2D(cloud,uv).r*scale;
    uv=rot*uv*2.07+vec2(.13,.67);
    scale*=.46;
  }
  return a;
}
void main(){
  vec3 d=normalize(dir);
  vec3 sun=normalize(vec3(-.35,.07+day*.44,-1.));
  float cosSun=max(0.,dot(d,sun));
  float h=max(.001,d.y);
  vec2 plane=d.xz/(h+.096);
  vec2 motion=vec2(clock*.000052,-clock*.00009);
  float v=fbm(plane*.013+motion);
  float shade=smoothstep(.31,.73,v);
  float edge=fbm(plane*.026+vec2(.005,.014)+motion*1.71);
  vec3 high=vec3(.0028,.0063,.017)+vec3(.098,.269,.666)*day+vec3(.036,.031,.103)*evening;
  vec3 color=mix(horizon,high,1.-exp(-4.5*h));
  vec3 clouds=mix(vec3(.011,.017,.029)+day*vec3(.60,.62,.658),high*.51,shade);
  clouds+=vec3(1.,.51,.21)*evening*pow(cosSun,14.)*(1.-shade)*1.19;
  color=mix(color,clouds,smoothstep(.28,.82,v*.65+edge*.44)*smoothstep(.001,.32,h));
  color+=vec3(1.,.59,.33)*(pow(cosSun,5.)*.28+pow(cosSun,80.)*1.8+smoothstep(.99979,.99992,cosSun)*15.)*(evening+day*.31)*(1.-.9*shade);
  color+=flash*vec3(.46,.65,1.)*(.55+edge*edge)*(.5+pow(cosSun,6.));
  color=mix(color,horizon,clamp(foggy+(1.-smoothstep(.0,.14,h)),0.,1.));
  gl_FragColor=vec4(color,1.);
}`,Oy=`
attribute vec4 atPoint;
attribute vec4 tone;
varying vec4 light;
varying vec2 v;
void main(){
  vec4 mv=viewMatrix*vec4(atPoint.xyz,1.);
  float d=length(mv.xyz);
  v=position.xy;
  light=tone;
  float r=atPoint.w*(.9+.007*d);
  mv.xy+=v*r*vec2(tone.w==1.?.79:1.,tone.w==1.?1.55:1.);
  mv.xyz*=1.-min(.21/max(d,.01),.022);
  gl_Position=projectionMatrix*mv;
}`,Yy=`
varying vec2 v;
varying vec4 light;
void main(){
  float s=dot(v,v);
  if(s>1.)discard;
  float r=sqrt(s);
  float val=exp(-r*5.4)*.24+exp(-r*21.)*.89+exp(-r*79.)*5.5;
  if(light.w==1.){
    float spread=.15+.53*(.52-v.y);
    float y=clamp(.64-v.y,0.,1.);
    float shaft=1.-smoothstep(.0,.23+spread,abs(v.x));
    val=.061*shaft*y*(1.-smoothstep(.0,.85,y));
  }
  if(light.w==2.)val=exp(-s*5.)*.18*(1.-s);
  gl_FragColor=vec4(light.rgb*val*(1.-s)*(1.-s),1.);
}`;function rm(){let n=new ai;return n.setAttribute("position",new Aa([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n}var T0=class{geo=rm();at=new tt(new Float32Array(4*580),4).setUsage(Ve);tone=new tt(new Float32Array(4*580),4).setUsage(Ve);mesh=new Ua(this.geo,new Ba({transparent:!0,blending:Et,depthWrite:!1,vertexShader:Oy,fragmentShader:Yy}));count=0;constructor(){this.geo.setAttribute("atPoint",this.at),this.geo.setAttribute("tone",this.tone),this.mesh.name="Aerial scattering",this.mesh.frustumCulled=!1,this.mesh.renderOrder=9}paste(a,e,t,i,r,s,o,f,h=0){this.count>=this.at.count||(this.at.setXYZW(this.count,a,e,t,i),this.tone.setXYZW(this.count++,s*r,o*r,f*r,h))}update(a,e,t,i,r,s){this.count=0;let o=k(e.fog*30+e.rain*.52+e.snow*.55);for(let{p:[h,c,l],warm:d,size:u,tunnel:m}of t){let I=Math.abs(l+a.s);if(I>244)continue;let p=(m?.32:1)*(m?1:1-aa(.3,.93,e.daylight))*Math.exp(-((I*e.fog*.81)**2));if(p<.012)continue;let R=de(.477,1,d),y=de(.731,.475,d),$=de(1,.135,d);this.paste(h,c,l,u*(2.57+o*2.23),p*(.52+o*.79),R,y,$),o>.23&&!m&&this.paste(h,c-3.62,l,5.6,p*o*2.5,R,y,$,1)}let f=(h,c,l,d,u)=>{let m=se(h,c),I=h>a.s,M=d===I,[p,R,y]=tm[l][M?"front":"rear"],$=d?-1:1,U=Math.abs(a.s-h),N=Math.exp(-((U*e.fog*.72)**2)),V=On(h),K=N*(1.15-.8*e.daylight*(1-V));if(K<.009||U>240)return;let b=a.elapsed;for(let J of[-1,1]){let T=J*p,w=(y+(M?-.11:.11))*$,C=m.x+T*m.cos-w*m.sin,L=m.z+T*m.sin+w*m.cos,A=m.y+R-m.pitch*w;if(M?this.paste(C,A,L,1.43+o*1.37,K*1.1,.64,.86,1):this.paste(C,A,L,.94+o*.7,K*(.59+u*1.37),1,.013,.001),U<86&&e.wet>.2&&V<.94)for(let j=0;j<5;j++){let v=(b*2.15+j/5+Math.abs(Math.sin(h*.003)))%1,X=v*5+2.1,ia=J*(.75+.54*v);this.paste(m.x+ia*m.cos-X*m.sin*$,m.y+.14+.39*v,m.z+X*m.cos*$+ia*m.sin,.51+1.09*v,.56*(1-v)*K*e.wet*aa(3,27,24)*(1-V),.54,.636,.724,2)}}};if(a.trafficEnabled)for(let h of a.traffic)f(h.s,h.offset,h.type,h.rear,h.stop);if(i){let h=se(a.s,a.offset),c=h.yaw-a.yaw,l=Math.cos(c),d=Math.sin(c),u=k((s+.12)/.52),m=1-.74*e.daylight*(1-r);for(let I of[-1,1]){let M=I*.628,p=2.258,R=h.y+.762-h.pitch*p;u>.02&&this.paste(h.x+l*M+d*p,R,h.z-d*M+l*p,1.04+.43*o,m*u*(.4+1.56*a.brake),1,.016,.002);let y=k((-s+.08)/.43),$=I*.543,U=-2.235;y>.02&&this.paste(h.x+l*$+d*U,h.y+.628-h.pitch*U,h.z-d*$+l*U,1.47+1.22*o,m*y*(e.highBeam?1.79:.9),.63,.81,1)}}this.geo.instanceCount=this.count,this.at.needsUpdate=this.tone.needsUpdate=!0}},Zy=`
attribute vec4 seed;
attribute vec4 kinematics;
${Ts}
uniform float clock,velocity,snow,rain,day,highBeam,flash;
uniform vec3 origin,travel;
uniform vec4 beacons[6];
varying vec3 tint;
varying vec2 v;
varying float cold;
varying vec3 shape;
void main(){
  v=position.xy;
  float p=seed.w;
  cold=step(rain*.73,p);
  float mode=mix(rain,snow,cold);
  // Sample the terminal speed independently from height. Correlated
  // initial positions and velocities can collapse a whole layer at once.
  float gust=kinematics.z*97.+clock*(1.46+kinematics.x);
  vec3 box=mix(vec3(17.,11.,34.),vec3(27.,14.,63.),step(.35,kinematics.w));
  float fall=mix(7.4+kinematics.x*3.4,.72+kinematics.x*1.56,cold);
  vec3 vel=vec3(.82+.55*kinematics.y,-fall,-.63+.3*kinematics.z);
  vec3 shift=vel*clock+vec3(.16+.35*cold,.078*cold,.16*cold)*sin(gust+vec3(0.,2.18,1.36));
  vel+=(1.46+kinematics.x)*vec3(.16+.35*cold,.078*cold,.16*cold)*cos(gust+vec3(0.,2.18,1.36));
  vec3 p0=origin+mod(seed.xyz*box+shift-origin+.5*box,box)-.5*box;
  float d=distance(cameraPosition,p0);
  float above=p0.y-origin.y;
  vec4 mv=viewMatrix*vec4(p0,1.);
  vec3 localVel=mat3(viewMatrix)*(vel-travel*velocity);
  // Project particle velocity through the same perspective used for the
  // world. Limit only the closest streaks, so the flow remains continuous.
  vec2 axis=localVel.xy-localVel.z*mv.xy/min(-.03,mv.z);
  vec2 vert=normalize(axis+vec2(.001,.001));
  float speed=length(axis);
  float dt=mix(.0075,.0037,cold)*(.86+kinematics.x*.27);
  float extent=min(speed*dt,.85);
  float tumble=.5+.5*sin(kinematics.w*740.+clock*(1.83+kinematics.w*5.1));
  float size=mix(.00295,.0074,cold)*(.66+kinematics.y*kinematics.y*2.4);
  float blur=1.-smoothstep(1.1,4.24,d);
  float w=size+.000384*d+blur*(.003+.0061*cold);
  float compressed=extent/(2.*w+extent);
  mv.xy+=vert*v.y*(w+.5*extent)+vec2(vert.y,-vert.x)*v.x*w;
  float density=mode*(1.-smoothstep(-.7,1.4,insidePortal(-p0.z)))*smoothstep(.84,1.84,d)*(1.-smoothstep(12.,30.,d))*smoothstep(-.06,.2,above);
  gl_Position=projectionMatrix*mv;
  // Headlights stop at a dipped cutoff, leaving the flakes overhead darker.
  vec3 rel=p0-origin;
  float front=max(0.,dot(rel,travel));
  float crossTrack=dot(rel.xz,vec2(-travel.z,travel.x));
  float cone=1.-smoothstep(1.04+.12*front,1.61+.41*front,abs(crossTrack));
  float rise=.96+front*(.011+.033*highBeam);
  float lit=smoothstep(.44,2.6,front)*cone*(1.-smoothstep(rise,rise+.71+highBeam,above));
  lit*=1.-smoothstep(7.,25.,d);
  float mist=1.-smoothstep(9.,27.,d);
  vec3 light=vec3(.115+.57*day)+vec3(.63,.816,1.)*(lit*(1.-.74*day)+flash*.8);
  for(int i=0;i<6;i++){
    vec3 dl=beacons[i].xyz-p0;
    float direct=smoothstep(-.2,1.2,dl.y)*(1.-day*.87);
    light+=mix(vec3(.39,.66,1.),vec3(1.,.489,.198),beacons[i].w)*(direct*48.)/(dot(dl,dl)+1.8);
  }
  // With the shutter open, the incoming light is spread across the
  // streak. Retain a few short, bright returns as drops pass a lamp.
  float response=mix(1.-.51*compressed,.64+.48*tumble,cold);
  float highlight=pow(kinematics.z,13.)*(.68+.48*lit)*mist;
  tint=light*density*(mix(.238,.809,cold)*response*(.44+1.03*kinematics.z)+.33*highlight)*(1.-.51*blur);
  shape=vec3(compressed,tumble,blur);
}`,Xy=`
varying vec3 tint;
varying vec2 v;
varying float cold;
varying vec3 shape;
void main(){
  vec2 local=vec2(v.x,(v.y-clamp(v.y,-shape.x,shape.x))/max(.001,1.-shape.x));
  float w=dot(local,local);
  float soft=1.-smoothstep(.01,1.,w);
  float light=soft*soft*(.72+.28*v.y);
  if(cold>.5){
    // Three varying overlapping lobes read as tumbling powder at short
    // distance. The larger footprint has a soft out-of-focus edge.
    vec2 flake=vec2(v.x,v.y*(1.+.67*shape.x));
    vec2 bearing=vec2(shape.y-.484,.19);
    vec2 perp=vec2(-bearing.y,bearing.x)*.74;
    float a=length(flake-bearing),b=length(flake+perp);
    float c=length(flake+vec2(bearing.x,-perp.y));
    float lump=1.-smoothstep(.096,.66,min(min(a,b),c));
    float body=(.86*lump+.145*soft)*(1.-smoothstep(.72,1.,dot(v,v)));
    light=mix(body+soft*shape.x*.168,soft,.24+.55*shape.z);
  }
  gl_FragColor=vec4(tint*light,1.);
}
`,Jc=class{group=new ue;outside=new ca;enclosedAir=new ca(.101,.076,.057);haze=new oo(1713730,.0069);sun=new ri(16768942,1.3);hemi=new lr(12507903,7692615,.62);rim=new ri(8766207,.41);scatter=new T0;weather={clock:{value:0},velocity:{value:0},snow:{value:0},rain:{value:0},day:{value:0},highBeam:{value:0},flash:{value:0},origin:{value:new F},travel:{value:new F},beacons:{value:Array.from({length:6},()=>new Pa)}};skyParams={horizon:{value:this.outside},day:{value:0},evening:{value:0},flash:{value:0},foggy:{value:0},clock:this.weather.clock,cloud:{value:new me}};rain;constructor(){let a=ne(6735632),e=Uint8Array.from({length:256*256},()=>a()*255),t=new me(e,256,256,Di);t.wrapS=t.wrapT=ge,t.magFilter=Xa,t.minFilter=Xa,t.needsUpdate=!0,this.skyParams.cloud.value=t;let i=new Ua(new uo(575,32,16),new Ba({uniforms:this.skyParams,side:yt,depthWrite:!1,vertexShader:`varying vec3 dir;
        void main(){dir=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w;}`,fragmentShader:_y}));i.frustumCulled=!1,i.renderOrder=-100,this.group.add(i,this.sun,this.sun.target,this.rim,this.hemi,this.scatter.mesh),this.rim.position.set(-6.2,3.4,4.8),this.sun.castShadow=!0,this.sun.shadow.autoUpdate=!1,this.sun.shadow.mapSize.set(1536,1536),Object.assign(this.sun.shadow.camera,{near:1,far:102,left:-20,right:20,top:21,bottom:-21}),this.sun.shadow.normalBias=.018,this.sun.shadow.bias=-5e-4,this.sun.shadow.camera.updateProjectionMatrix();let r=rm(),s=37e3,o=Float32Array.from({length:s*4},a);r.setAttribute("seed",new tt(o,4)),r.setAttribute("kinematics",new tt(Float32Array.from({length:s*4},a),4)),r.instanceCount=s,this.rain=new Ua(r,new Ba({uniforms:this.weather,depthWrite:!1,transparent:!0,blending:Et,side:_a,forceSinglePass:!0,vertexShader:Zy,fragmentShader:Xy})),this.rain.renderOrder=18,this.rain.frustumCulled=!1,this.rain.layers.set(1),this.group.add(this.rain)}update(a,e,t,i,r,s=1){let o=e.daylight*(1-i),f=e.sunset*(1-i),h=aa(.005,.022,e.fog),c=e.flash*(1-i);this.haze.density=e.fog*(1-.45*i);let l=e.snow;this.outside.setRGB(.014+e.daylight*.52+e.sunset*.46+.083*h+.035*l+e.flash*.37,.028+e.daylight*.67+e.sunset*.175+.1*h+.04*l+e.flash*.56,.052+e.daylight*.88+e.sunset*.057+.12*h+.044*l+e.flash*.81),this.haze.color.copy(this.outside).lerp(this.enclosedAir,i),this.hemi.intensity=.53+o*1.17+c*.8,this.sun.intensity=.57+o*2.2+f*.8+c,this.sun.shadow.intensity=0,this.rim.intensity=.59+o*.38+f*.82,this.skyParams.day.value=e.daylight,this.skyParams.evening.value=e.sunset,this.skyParams.flash.value=e.flash,this.skyParams.foggy.value=h,this.scatter.update(a,e,t,r,i,s);let d=se(a.s,a.offset);this.sun.position.set(d.x-19,d.y+28,d.z-16),this.sun.target.position.set(d.x,d.y,d.z-9),this.weather.origin.value.set(d.x,d.y,d.z),this.weather.velocity.value=a.speed,this.weather.travel.value.set(-Math.sin(d.yaw-a.yaw),0,-Math.cos(d.yaw-a.yaw)),this.weather.rain.value=e.rain,this.weather.snow.value=e.snow,this.weather.clock.value=a.elapsed,this.weather.day.value=e.daylight,this.weather.flash.value=c,this.weather.highBeam.value=e.highBeam?1:0;let u=ke(a.s);this.rain.visible=(e.rain>.025||e.snow>.025)&&(i<.995||Math.min(u.left,u.within)<36),this.rain.geometry.instanceCount=Math.floor(37e3*k(.38+e.rain*.6+e.snow*.48));let m=t.filter(I=>Math.abs(I.p[2]+a.s)<65).sort((I,M)=>Math.abs(I.p[2]+a.s)-Math.abs(M.p[2]+a.s));for(let I=0;I<6;I++){let M=m[I];M?this.weather.beacons.value[I].set(...M.p,M.warm):this.weather.beacons.value[I].set(0,-1e3,0,0)}}};var Vc=8,Co=17,Mn=18,F0=19,Pc=21,Wy=22,Kc=20,vn=[.46,.377,.285],Li=[.42,.48,.53],rt=[.049,.062,.067],Ge=[.14,.18,.201],sm=[.2,.28,.32],zy=[.12,.22,.17],wo=[.28,.263,.224],om=[[.35,.123,.058],[.43,.34,.243],[.15,.113,.09],[.244,.07,.041],[.56,.52,.445],[.251,.154,.103]];function a$(n,a,e,t,i){let r=(s,o,f)=>{let h=s*Ut/12;return n.v(a+i*o*Math.cos(h),e+i*f,t+i*o*Math.sin(h))};for(let s=0;s<12;s++){let o=r(0,0,4.55);if(n.face(r(s,.97,1.51),r(s+1,.97,1.51),r(s,1,3.98),[.26,.157,.091],Wy,1,1,r(s+1,1,3.98)),n.face(r(s,1.14,3.92),r(s+1,1.14,3.92),o,Ge,0,1,1,o),s%3!==0)continue;let f=r(s,.96,0),h=r(s,.87,1.55);n.rod(f,h,.099,rt),n.rod(f,r(s+3,.87,1.55),.047,rt),n.rod(h,r(s+3,.96,0),.047,rt)}n.box(a,e+1.5*i,t,1.99*i,.22,2*i,rt,0,!0),n.rod(r(0,0,.02),r(0,0,1.65),.176,Ge);for(let s of[-.21,.21])n.rod(r(s,1.08,.06),r(s,1.08,4.1),.028,rt)}function e$(n,a,e,t){let i=(r,s,o)=>n.v(a+s,r,e+o);for(let r=2;r<t;r++){let s=r*3.4,o=r%2?1:-1;n.box(a+.79,s,e,1.63,.145,5.12,rt,0,!0);let f=1.58;n.rod(i(s+1,f,-2.52),i(s+1,f,2.52),.043,rt);for(let c of[-1,1]){let l=c*2.52;n.rod(i(s+.97,.08,l),i(s+.97,f,l),.036,rt),n.rod(i(s-.06,f,l),i(s-.93,.12,l),.054,rt)}for(let c=-5;c<=5;c++){let l=c*.504;n.rod(i(s,f,l),i(s+1,f,l),.032,rt)}if(r===t-1)continue;let h=1.79*o;n.face(i(s,.49,-h),i(s,1.38,-h),i(s+3.4,.49,h),Ge),n.rod(i(s+.78,1.42,-h),i(s+4.18,1.42,h),.047,rt)}}function t$(n,a,e,t,i){let r=3.12*a,s=21.84,o=om[t],f=n.storeys(0,0,0,s,r,e,Kc,o),h=s/2,c=r/2,l=t%3===0?zy:t===4?vn:Ge;n.box(0,f-.53,0,s+.59,.36,r+.59,l,Mn,!0),n.box(0,f-.17,0,s+1.18,.27,r+1.18,l,Mn,!0),n.box(0,f+.04,0,s+1.32,.12,r+1.32,Li),n.box(0,6.84,0,s+.61,.45,r+.61,vn,Mn,!0),n.box(0,10.21,0,s+.48,.23,r+.48,t===2?Ge:vn,Mn),e>=8&&n.box(0,f-3.41,0,s+.48,.24,r+.48,l,Mn,!0);let d=t===1||t===4,u=d?vn:o;for(let m=0;m<=a;m++){if(!d&&m%3&&m!==a)continue;let I=c-m*3.12+(m===a?.19:m===0?-.19:0);n.box(h+.094,(f+6.8)*.5,I,.42,f-6.8,d?.334:.476,u),d&&n.box(h+.12,f-.84,I,.61,.37,.56,u)}for(let m=-1;m<=1;m+=2)n.box(h-.19,f*.5,m*(c+.075),.493,f,.39,u),n.rod(n.v(h-.69,0,m*(c+.16)),n.v(h-.69,f,m*(c+.16)),.095,Ge);if(n.box(-4,f+1.64,-c*.47,7.92,3.3,7.28,o,Co),n.box(-4,f+3.32,-c*.47,8.26,.21,7.61,Ge),n.box(3,f+.73,-c*.63,3.7,1.46,4.21,Ge,Co),i&1&&a$(n,2.7,f,c*.33,1.85+.21*(e%3)),i&2&&e$(n,h+.18,c-.5*3.12*Math.floor(a*.7),e),i&4){n.box(4,f+2.17,c*.71,1.43,4.32,2.76,o),n.box(4,f+4.34,c*.71,1.68,.26,2.89,vn);for(let m of[-1,1])n.rod(n.v(4,f+4.32,c*.71+m*.63),n.v(4,f+5.09,c*.71+m*.63),.24,rt)}for(let m=1;m<a;m+=3){let I=c-3.12*(m+.5);n.box(h+.22,10.5,I,.34,.52,.22,Ge),n.light(n.v(h+.35,10.72,I),[2.12,.93,.25],.65)}}function i$(n,a,e,t){let r=a*3.55+2.76,s=6.8;n.storeys(0,0,0,2*11.9,2*r,2,1,Ge,2.5);let o=e*6.8,f=s+o,h=(l,d)=>{let u=l/a,m=d/e,I=Math.sin(Math.PI*u),M=I*(1.9+1.91*t+Math.sin(u*7.4+m*3.63)*1.39),p=((l+d)%2?.48:-.48)*(.24+.92*t);return n.v(11.9+M+p+m*.73,s+m*o,(r-2.76)*(1-2*u)+I*m*1.26)};for(let l=0;l<e;l++){let d=s+6.8*l;for(let u=0;u<a;u++){let m=h(u,l),I=h(u+1,l),M=h(u,l+1),p=h(u+1,l+1);n.face(m,I,M,sm,Pc,3,2,p),n.rod(m,M,.074,Li),n.rod(m,I,l===0?.193:.079,Li),l===e-1&&(n.rod(M,p,.18,Li),n.face(M,p,n.v(-11.9,f,0),Ge,0,1,1,n.v(-11.9,f,0)))}n.rod(h(a,l),h(a,l+1),.082,Li);for(let u of[-1,1]){let m=u===1?0:a,I=n.v(11.9-2.71,d,r*u),M=n.v(11.9-2.71,d+6.8,r*u);if(n.face(I,h(m,l),M,Ge,Pc,2,2,h(m,l+1)),n.face(n.v(-11.9,d,r*u),I,n.v(-11.9,d+6.8,r*u),sm,Pc,8,2),n.rod(I,M,.126,Ge),n.rod(I,h(m,l),.089,Li),l===e-1){let p=n.v(-11.9,f,0);n.face(p,h(m,l+1),M,Ge,0,1,1,M),n.face(p,n.v(-11.9,f,r*u),M,Ge,0,1,1,M),n.rod(n.v(-11.9,f,r*u),M,.19,Ge),n.rod(M,h(m,l+1),.17,Li)}}}n.box(-11.9,s+o*.5,0,.34,o,2*r,Ge,Co),n.box(-2.2,f+1.06,-3.11,12.1,2.12,12,Ge,Co),n.box(-2.2,f+2.17,-3.11,12.46,.32,12.4,Li);let c=r*.47;n.box(11.9+2.9,s+.05,0,6.29,.33,c*2,Ge,0,!0),n.box(11.9+6.1,s-.01,0,.13,.107,c*2,[.7,.53,.36],Vc);for(let l=-1;l<=1;l++)n.rod(n.v(11.9+4.84,s,l*c*.84),n.v(11.9+1.26,0,l*c*.97),.19,Li),n.light(n.v(11.9+5.97,s-.17,l*c*.84),[1.17,1.37,1.49],.71)}function n$(n,a,e){let t=e>.5?Li:Ge,i=e>.5?[.137,.26,.274]:[.359,.263,.188],r=n.storeys(0,0,0,23.4,46.8,3,Kc,e>.5?vn:wo);n.box(0,r+.08,0,24.38,.58,47.82,Ge,Mn,!0);let s=r;for(let o=0;o<3;o++){let f=22.7-3*o,h=45.2-o*7.71,c=o===0?a:o===1?3:2,l=o*1.79,d=3.2+.53*o,u=n.storeys(s,0,l,f,h,c,Pc,i,d),m=h-2*d,I=Math.round(m/2.36);for(let M=0;M<=I;M++){let p=l+m*(.5-M/I);n.box(f*.5+.13,(s+u)*.5,p,.43,u-s+.25,M%3===0?.21:.118,t),M%4===0&&n.box(f*.5+.37,s+.14,p,.11,.21,.14,[1.17,.73,.25],Vc)}for(let M=0;M<=c;M++){let p=s+M*3.4,R=M===c,y=R?t:Ge,$=R?.177:.072;n.box(f*.5+.2,p,l,.59,$*2,m+.11,y,Mn);for(let U of[-1,1]){let N=l+U*h*.5;n.box(0,p,N,f-2*d,$*2,.36,y,Mn),n.rod(n.v(f*.5-d,p,N),n.v(f*.5+.19,p,N-U*d),$,y)}}s=u}n.box(-1,s+1.42,3,11.3,2.84,17.1,Ge,Co),n.box(-1,s+2.87,3,11.8,.29,17.5,t),n.rod(n.v(.3,s+2.8,0),n.v(.3,s+7,0),.097,Ge),n.light(n.v(.3,s+7,0),[6.5,.041,.01],1.07,.63)}function fm(n,a,e,t){n.frame(a,e,0,t);let i=4.08,r=(f,h,c)=>n.rod(n.v(0,f,0),n.v(0,h,0),c,rt);r(-.41,i,.071),r(-.19,.84,.15),r(.78,.93,.17),r(i-.48,i-.37,.13),r(i-.13,i,.17);let s=[2.52,1.46,.52],o=(f,h,c)=>n.v(Math.cos(f*Ut/6)*h,i+c,Math.sin(f*Ut/6)*h);for(let f=0;f<6;f++){n.face(o(f,.124,0),o(f+1,.124,0),o(f,.24,.34),s,Vc,1,1,o(f+1,.24,.34)),n.face(o(f,.24,.34),o(f+1,.24,.34),o(f,.184,.51),s,Vc,1,1,o(f+1,.184,.51));let h=o(0,0,.72);n.face(o(f,.241,.52),o(f+1,.241,.52),h,rt,0,1,1,h)}r(i+.67,i+.81,.053),n.light(n.v(0,i+.31,0),[5.12,2.43,.56],1.88)}function hm(n,a){let e=Oa(n.index,96),t=ne(e*89311+290149);for(let i=0;i<2;i++){if(e===2&&!i||e===1&&i||e===8&&!i||e===89&&i||e===93&&!i)continue;let r=a+32+64*i,s=e<10?.46:e<19?.52:.18,o=e===0?i===0:e===1||e===4&&i===1||e===15&&i===0||e===94&&i===1||e!==2&&t()<s,f=e===0?47:e===1?59:e===2?61:e===3?51:42+11*t(),h=(t()-.5)*.091;if(n.frame(r,-f,h,-7.38),o){let c=e===1?4:e===4&&i===1?6:2+Math.floor(t()*4),l=5+Math.floor(t()*3),d=t();e===4&&i===0||e===15&&i===0||e>2&&We(327+e*7+i*9)>.55?n$(n,2+c,d):i$(n,l,c,d)}else{let c=e===0?7:e===2?4:5+Math.floor(t()*5),l=e===0?0:e===2?4:Math.floor(t()*om.length),d=e===0?3:Math.floor(t()*8);if(t$(n,13+Math.floor(5*t()),c,l,d),e===6&&i===0||e===88&&i===1){let u=c*3.4;for(let m of[-5,0,5])n.rod(n.v(9.6,u,m),n.v(9.6,u+2.66,m),.082,rt);n.box(9.6,u+1.58,0,.34,2.04,13,rt,0,!0),n.sign(-1,9.84,u+.71,0,12.6,e===6?1:3,1.75,.71)}}}for(let i=0;i<4;i++)fm(n,a+16+i*32,dt-5.36,-.33)}function S0(n){return n<=28||n>=43&&n<=49||n>=57||We(n*1342)<.24?0:1.43+1.64*We(n*61581)}function cm(n,a){let e=Oa(n.index,96),t=S0(e-1),i=S0(e+1),r=S0(e),s=dt-3.27,o=h=>h===0&&t?(t+r)*.5:h===16&&i?(i+r)*.5:r,f=(h,c,l)=>(n.frame(h,s-c,0,l),n.v(0,0,0));if(r){for(let h=0;h<16;h++){let c=a+8*h,l=c+8,d=o(h),u=o(h+1),m=f(c,0,-.79),I=f(l,0,-.79),M=f(c,.23,d),p=f(l,.23,u);n.face(m,I,M,wo,F0,8,r+.79,p),n.face(M,p,f(c,3.6,d),wo,0,1,1,f(l,3.6,u)),n.face(f(c,3.6,d),f(l,3.6,u),f(c,8.5,.14),[.064,.111,.044],0,1,1,f(l,8.5,.14)),n.rod(f(c,.24,d),f(l,.24,u),.151,vn),n.rod(f(c,.5,d+1.03),f(l,.5,u+1.03),.049,rt),n.rod(f(c,.5,d+.4),f(l,.5,u+.4),.038,rt);for(let R=0;R<4;R++){let y=d+(u-d)*R*.25;n.rod(f(c+R*2,.5,y),f(c+R*2,.5,y+1.03),.05,rt)}if(h===0&&!t||h===15&&!i){let R=h===0?c:l;n.face(f(R,0,-.79),f(R,4,-.79),f(R,.23,r),wo,F0,4,r+.79,f(R,4,r))}}for(let h=0;h<=(i?7:8);h++){let c=a+h*16,l=o(h*2);n.frame(c,s-.38,0,0),n.box(0,l*.5,0,1.19,l+1.04,1.32,wo,F0),n.box(0,l+.59,0,1.39,.21,1.49,vn,Mn)}}for(let h=0;h<4;h++)fm(n,a+16+h*32,r?s-.38:dt-5.76,r?r+.62:.18)}var qi=[.255,.275,.29],Ze=[.43,.465,.49],Dt=[.13,.153,.16],Qc=[.18,.245,.272],lm=[.084,.181,.159],Ss=[.055,.072,.082],Tc=[.4,.306,.207],vt=[.58,.61,.62],g0=[.395,.172,.094],Jr=[.43,.079,.035],Do=[5.8,2.67,.89],H0=[8.2,2.69,.34],vo=[4.8,7.17,9.1],gs=[12,.046,.004],Fc=[[.54,.114,.047],[.072,.23,.34],[.05,.18,.16],[.5,.5,.45],[.47,.14,.064],[.6,.32,.054],[.045,.09,.16]],Rt=(n,a)=>[n[0]+a[0],n[1]+a[1],n[2]+a[2]],Bo=(n,a)=>[n[0]-a[0],n[1]-a[1],n[2]-a[2]],Bt=(n,a)=>[n[0]*a,n[1]*a,n[2]*a],dm=(n,a)=>[n[1]*a[2]-n[2]*a[1],n[2]*a[0]-n[0]*a[2],n[0]*a[1]-n[1]*a[0]],um=n=>Bt(n,1/(Math.hypot(...n)||1));function In(n,a,e){return Rt(n,Bt(Bo(a,n),e))}var $t=0,Hs=1,w0=2,Pr=3,C0=4,mm=5,Sc=6,r$=7,pm=8,s$=10,Mm=11,o$=12,Im=13,f$=14,ym=15,h$=16,D0=17,Vr=18,v0=[0,1,0],B0=class{constructor(a){this.index=a;this.rand=ne(762345+Oa(a,96)*46327),this.fittings=ne(65717+Oa(a,96)*32159);let e=se(a*Sa+Sa*.5);this.anchor=[e.x,e.y,e.z]}faces=[];lights=[];origin=[0,0,0];x=[1,0,0];z=[0,0,1];ocean=-8;fittings;rand;anchor;trim(a){let e=this.rand;this.rand=this.fittings,a(),this.rand=e}frame(a,e,t=0,i=-7){let r=se(a,e,i);this.origin=Bo([r.x,r.y,r.z],this.anchor);let s=Math.cos(r.yaw+t),o=Math.sin(r.yaw+t);this.x=[s,0,-o],this.z=[o,0,s],this.ocean=r.y-this.anchor[1]-8-i}v(a,e,t){let i=this.origin,r=this.x,s=this.z;return[i[0]+r[0]*a+s[0]*t,i[1]+e,i[2]+r[2]*a+s[2]*t]}face(a,e,t,i,r=$t,s=1,o=1,f){let h=this.faces;h.push(a[0],a[1],a[2],s,e[0]-a[0],e[1]-a[1],e[2]-a[2],o,t[0]-a[0],t[1]-a[1],t[2]-a[2],r,i[0],i[1],i[2],this.rand()*127),f?h.push(f[0]-e[0]-t[0]+a[0],f[1]-e[1]-t[1]+a[1],f[2]-e[2]-t[2]+a[2],0):h.push(0,0,0,0)}light(a,e,t,i=0,r=0){let s=this.lights;s.push(...a,t,...e,i),r&&s.push(a[0],this.ocean+.036,a[2],r,...e,-1)}box(a,e,t,i,r,s,o,f=$t,h=!1){let c=a-i/2,l=a+i/2,d=t-s/2,u=t+s/2,m=e-r/2,I=e+r/2,M=this.v(c,m,u),p=this.v(l,m,u),R=this.v(l,m,d),y=this.v(c,m,d),$=this.v(c,I,u),U=this.v(l,I,u),N=this.v(l,I,d),V=this.v(c,I,d);this.face(M,p,$,o,f,i,r),this.face(p,R,U,o,f,s,r),this.face(R,y,N,o,f,i,r),this.face(y,M,V,o,f,s,r),this.face($,U,V,o),h&&this.face(y,R,M,o)}rod(a,e,t,i){let r=um(Bo(e,a)),s=Bt(um(dm(r,Math.abs(r[1])>.96?this.z:v0)),t),o=dm(r,s),f=Rt(s,o),h=Bo(o,s),c=Bt(o,-1.45);this.face(Rt(a,f),Rt(a,h),Rt(e,f),i),this.face(Rt(a,h),Rt(a,c),Rt(e,h),i),this.face(Rt(a,c),Rt(a,f),Rt(e,c),i)}mast(a,e,t,i){this.rod(this.v(a,e,t),this.v(a,e+i,t),.127,Dt),this.rod(this.v(a,e+i*.67,t),this.v(a,e+i*.86,t),.24,vt),this.light(this.v(a,e+i,t),gs,1.03,.7+this.rand()*.28)}sign(a,e,t,i,r,s,o,f=.85){let h=this.v(e,t,i-a*r*.5);this.face(h,this.v(e,t,i+a*r*.5),this.v(e,t+o,i-a*r*.5),[s,f,0],s$)}storeys(a,e,t,i,r,s,o,f,h=0,c=0){let l=i*.5,d=r*.5,u=Math.min(h,l*.58,d*.58),m=u>.1?[[-l+u,d],[l-u,d],[l,d-u],[l,-d+u],[l-u,-d],[-l+u,-d],[-l,-d+u],[-l,d-u]]:[[-l,d],[l,d],[l,-d],[-l,-d]],I=s*(o===C0?5.3:o===Sc?2.82:3.4),M=Math.cos(c),p=Math.sin(c),R=m.map(([U,N])=>this.v(e+U*M-N*p,a,t+N*M+U*p)),y=R.map(U=>Rt(U,[0,I,0])),$=o===w0||o===Kc?3.12:o===Sc?2.34:o===C0?6.4:o===Pr?3.6:2.36;for(let U=0;U<R.length;U++){let N=(U+1)%R.length,V=Math.hypot(m[U][0]-m[N][0],m[U][1]-m[N][1]),K=Math.max(1,Math.round(V/$));this.face(R[U],R[N],y[U],f,o,K,s),U>=1&&U<y.length-1&&this.face(y[0],y[U],y[N],qi,$t,1,1,y[N])}return a+I}turret(a,e,t){this.box(a,e+.956,t,1.61,1.55,1.69,g0,f$);let i=(o,f,h)=>{let c=(o+.5)*Math.PI*.25;return this.v(a+f*Math.cos(c),e+h,t+f*Math.sin(c))},r=i(0,0,3.94),s=o=>this.face(i(o,.84,2.13),i(o+1,.84,2.13),r,lm,ym,.64,2,r);for(let o=0;o<8;o+=2)s(o);this.trim(()=>{this.box(a,e+.22,t,1.82,.19,1.89,Tc,Vr,!0),this.box(a,e+1.72,t,1.82,.2,1.89,Ss,Vr,!0);for(let o=0;o<8;o++)o%2&&s(o),this.face(i(o,1.18,1.8),i(o+1,1.18,1.8),i(o,.84,2.13),lm,ym,.89,.48,i(o+1,.84,2.13));this.rod(i(0,0,3.82),i(0,0,4.34),.042,Ss),this.rod(i(0,0,4.14),i(0,0,4.24),.089,Tc)})}warehouse(a,e,t,i,r){let s=Bt(g0,.58+.71*this.rand()),o=this.storeys(0,0,0,e,t,i,w0,s),f=e*.5,h=t*.5,c=Math.min(5,e*.25),l=o+c;for(let m of[-1,1]){let I=this.v(0,l,m*h);this.face(this.v(-m*f,o,m*h),this.v(m*f,o,m*h),I,s,o$,e,c,I)}for(let m of[-1,1]){let I=f*m;this.face(this.v(I,o,-m*h),this.v(I,o,m*h),this.v(0,l,-m*h),Ss,h$,t,Math.hypot(f,c))}if(!r)return;this.box(0,o,0,e+.48,.31,t+.47,Ss,Vr,!0),this.trim(()=>{this.rod(this.v(0,l,-h-.16),this.v(0,l,h+.16),.135,Ss),this.box(0,o-.21,0,e+.2,.12,t+.18,Tc,Vr,!0);for(let m of[-1,1]){let I=m*(h+.055);for(let p of[-1,1])this.rod(this.v(p*(f+.14),o,I),this.v(0,l,I),.155,Ss);let M=-a*(f+.11);this.rod(this.v(M,0,m*(h-.163)),this.v(M,o,m*(h-.163)),.085,Dt)}});let d=Math.ceil(t/10),u=Math.round(t/3.12);for(let m=0;m<d;m++){let I=Math.round((m+.5)*u/d)*t/u-h,M=-a*f;this.box(M,o*.5,I,.76,o+.16,.61,Bt(s,.94),Im),this.box(M,o+.28,I,.86,.48,.79,s,Im),this.light(this.v(M-a*.58,.53,I),Do,.96),m%2===1?this.turret(M,o,I):this.trim(()=>this.box(M,o+.54,I,.99,.15,.96,Tc,Vr,!0))}}modern(a,e,t,i,r,s){let o=this.rand()>.48?1.6+this.rand()*4.6:0,f=r===Pr?Bt(vt,.58+this.rand()*.4):Bt(Qc,.67+this.rand()*.79),h=0;if(s&&i>=6&&(this.storeys(0,0,0,e+.36,t+.42,1,Hs,Dt,o),this.box(0,3.44,0,e+.62,.31,t+.75,qi,$t,!0),h=3.6,i--),r===Pr&&i>10&&this.rand()>.42){for(let l=0;l<i;l+=2)h=this.storeys(h,Math.sin(l*.69)*1.32,0,e,t,Math.min(2,i-l),r,f,Math.min(e,t)*.2,l*.034-.4);return}let c=i>=7&&this.rand()>.47;if(h=this.storeys(h,0,0,e,t,i-(c?2:0),r,f,o),c&&(this.box(0,h,0,e+.22,.21,t+.31,Ze),e*=.74,t*=.8,h=this.storeys(h+.1,0,0,e,t,2,Hs,f,o)),s||i>10){if(o||this.box(0,h,0,e+.31,.36,t+.32,r===Pr?vt:Dt,Vr,!0),this.box(-2,h+.78,-3,e*.45,1.57,t*.42,qi,D0),this.box(-2,h+1.62,-3,e*.46,.2,t*.43,Dt,Vr),s){for(let l=0;l<3;l++)this.box(e*.18,h+.6,l*2.06-2,2.65,1.21,1.84,Ze,D0);if(this.trim(()=>{if(this.fittings()<.63){let l=2+this.fittings()*.74;for(let d of[0,.89]){let u=-e*.2+d;this.rod(this.v(u,h+1.61,-3),this.v(u,h+l,-3),.211,Qc),this.rod(this.v(u,h+l-.17,-3),this.v(u,h+l,-3),.251,Ze)}}}),!o&&i>=8&&this.rand()>.5){let l=t*.63;this.sign(a,-a*(e/2+.05),h-3.25,0,l,Math.floor(this.rand()*4),l/7.2,.93)}}(i>11||this.rand()>.7)&&this.mast(e*.08,h,-t*.2,4+this.rand()*11)}if(r===Pr&&s&&o<.5){let l=Math.floor(h/3.4);for(let d=1;d<l;d++){let u=(d%3-1)*t*.15;this.box(-a*e*.5,d*3.4,u,2.52,.24,t*.53,Ze,$t,!0),this.box(-a*(e*.5+1.2),d*3.4+.51,u,.081,.96,t*.53,Dt),this.box(-a*(e*.5+1.2),d*3.4+1.03,u,.096,.063,t*.53,Ze)}}if(r===Hs&&s&&!o&&this.rand()>.43)for(let l of[-1,1]){let d=-a*(e*.5+.084),u=l*(t*.5-.53);this.box(d,h*.5,u,.33,h,.4,Ze),this.box(d-.213*a,h*.62,u,.1,h*.74,.11,Bt(Do,.35),pm)}}hall(a){this.storeys(.2,0,0,37,86,7,w0,Bt(g0,.74)),this.box(0,24.07,0,37.5,.41,86.66,Dt),this.storeys(24.1,0,0,35.6,84,1,Hs,vt),this.box(0,27.52,0,38,.28,86.8,Bt(Do,.41),pm,!0);let e=(t,i)=>this.v(18.7*t,65+7*t*Math.cos(i*Math.PI+1)+10*i*i-4*Math.sin(i*8.4),43*i);for(let t of[-1,1]){for(let i=-16;i<16;i++){let r=i/16,s=(i+1)/16,o=e(t,r),f=e(t,s);this.face(this.v(t*18.7,27.55,43*r),this.v(t*18.7,27.55,43*s),o,[.22,.38,.5],Mm,1,11,f),this.rod(o,f,.13,Ze),t!==a&&this.light(f,Bt(vo,.64),.73),t===1&&this.face(o,f,e(-1,r),qi,$t,1,1,e(-1,s))}this.face(this.v(-18.7,27.55,t*43),this.v(18.7,27.55,t*43),e(-1,t),[.23,.32,.4],Mm,15,11,e(1,t)),this.light(e(t,-1),gs,1.31,.21)}}crane(a,e,t=!1){let i=t?.65:1,r=(d,u,m)=>this.v(a*d*i,u*i,m*i),s=(d,u,m,I)=>this.rod(d,u,m*i,I),o=(d,u,m,I,M,p,R)=>this.box(a*d*i,u*i,m*i,I*i,M*i,p*i,R,$t,!0),f=t?[.263,.322,.33]:[.065,.247,.33],h=t?Jr:[.6,.183,.055];for(let d of[-1,1]){let u=r(-12,0,d*10),m=r(12,0,d*10),I=r(-11,35,d*6),M=r(11,35,d*6),p=r(9,63,d*4);o(-12,1,d*10,3.5,2.4,8,f),o(12,1,d*10,3.5,2.4,8,f),s(u,I,1.14,f),s(m,M,1.35,f),s(In(u,I,.21),M,.53,f),s(In(m,M,.21),I,.53,f),s(p,M,.83,f),s(p,I,.59,f);let R=r(-31,36,d*5),y=r(13,36,d*5),$=e?r(41,94,d*5):r(81,36,d*5);s(R,y,1,h),s(p,In(R,y,.09),.135,vt),s(p,In(R,y,.38),.18,Ze),s(p,In(y,$,.51),.17,Ze),s(p,$,.13,Ze);let U=Rt($,Bt(v0,i*1.4)),N=Rt(y,Bt(v0,i*3.1));s(y,$,.82,h),s(N,U,.35,h);for(let V=0;V<12;V++){let K=V/12,b=(V+1)/12;s(In(y,$,K),In(N,U,b),.17,h),V%4===2&&this.light(Rt(In(y,$,K),[0,-.85*i,.056]),vo,1.58)}this.light(p,gs,1.65,.07),this.light($,gs,1.95,.31),this.light(R,H0,1.35),this.light(Rt(In(y,$,.02),[0,-.85*i,0]),vo,2.4,0,d===1?8:0)}s(r(9,63,-4),r(9,63,4),.93,f),s(r(12,16,-8),r(12,16,8),.64,f),o(-17,38.63,0,14,5.1,10.7,vt),o(-17,41.4,0,14.4,.58,11.2,Ze),o(-17,37.46,0,14.33,.8,11.25,Qc),o(11,33,0,3.4,4.8,5.3,vt),o(11,32,0,3.62,1.65,5.55,Dt);for(let d=0;d<5;d++)this.light(r(-24.5+d*3,39,5.36),Do,.71);let c=e?2:29,l=e?24:15;for(let d of[-1,1])s(r(c,36,d*4),r(c,l,d*2.7),.061,Dt),s(r(-31,38,d*5),r(-2,38,d*5),.126,Ze),s(r(10.4,43,d*5.2),r(9.6,53,-d*4.6),.14,f);s(r(9.6,53,4.6),r(9.6,53,-4.6),.18,f);for(let d=-1;d<=1;d+=.5)s(r(9,63,d*4),r(9.6,53,d*4.6),.103,f);for(let d=0;d<=8;d++){let u=d/8,m=13+u*(e?28:68),I=36+u*(e?58:0);s(r(m,I,-5),r(m,I,5),.155,f)}o(c,l,0,2.8,1,6.1,Jr),o(c,35,0,4,1.5,10,Dt)}coaster(a,e,t){let i=e*.5,r=e*.095,s=[.052,.11,.16],o=-i*.93,f=[[-i,.72,5],[-i*.91,.95,5.7],[-i*.7,1,5.8],[i*.63,1,5.8],[i*.8,.84,6.8],[i*.94,.46,8.7],[i,.02,9.7]];for(let h of[-1,1])for(let c=0;c<f.length-1;c++){let[l,d,u]=f[c],[m,I,M]=f[c+1],p=this.v(h*d*r,u,l),R=this.v(h*I*r,M,m),y=this.v(h*d*r*.83,1,l),$=this.v(h*I*r*.83,1,m);this.face(this.v(h*d*r*.75,-2,l),this.v(h*I*r*.75,-2,m),y,Jr,$t,1,1,$),this.face(y,$,p,s,$t,1,1,R),this.rod(p,R,.11,Ze),h===1&&this.face(this.v(-d*r,u,l),p,this.v(-I*r,M,m),qi,$t,1,1,R)}this.box(0,2.48,o,r*1.6,5.1,6,s),this.storeys(5.7,0,o+10,r*1.33,13,3,Sc,vt),this.box(0,14.14,o+10,2*r,.45,14,vt,$t,!0),this.storeys(14.28,0,o+10,r*1.94,11,1,Sc,vt,1.02),this.box(0,17.2,o+10,r*2.05,.47,12,Ze,$t,!0),this.box(0,19,o+5,3.3,4.55,3.3,Jr),this.box(0,21.4,o+5,3.4,.72,3.4,Dt),this.mast(.75,17.46,o+10,7),this.mast(0,7,i*.87,8.3);for(let h=0;h<6;h++){let c=this.v(-a*r,6.1,(h-2.2)*i*.285);this.light(c,vo,1.23,0,7)}this.light(this.v(-a*r,16,o+14),a===1?gs:[.12,8.6,2.5],2.5,0,9),this.light(this.v(0,14.74,i*.87),Do,1.8,0,11);for(let h of[-1,1]){for(let c=0;c<f.length-1;c++){let[l,d,u]=f[c],[m,I,M]=f[c+1],p=this.v(h*d*r,u+1.18,l),R=this.v(h*I*r,M+1.18,m);this.rod(p,R,.05,vt),this.rod(p,Rt(p,[0,-1.27,0]),.061,vt)}this.box(h*r*.61,12.48,o+10,r*.52,.41,13.15,Ze,$t,!0),this.box(h*r*.75,12.87,o+10,r*.35,.55,6,Jr),this.box(h*r*.83,13.24,o+10,.59,.32,5,Ze),this.box(h*1.6,11,i*.91,1.2,1.04,1.9,Dt)}if(this.box(0,20.41,o+5,3.35,.63,3.35,vt),t)for(let h=0;h<Math.floor((i*1.4-10)/12);h++){let c=12.34*h-i*.55;for(let l=-1;l<=1;l++){let d=1+Math.floor(this.rand()*4);for(let u=0;u<d;u++)this.box(l*4.96,7.09+u*2.64,c,4.85,2.58,12.04,Fc[Math.floor(this.rand()*Fc.length)],mm)}}else{this.box(0,6.25,5,r*1.45,1.25,i*1.07,Ze);for(let h of[-1,1])this.rod(this.v(0,6.71,h*24),this.v(h*4,16,h*24),.37,Jr)}}freight(a,e){let t=a*4;this.storeys(0,0,0,29,51,2,C0,Ze),this.box(0,10.6,0,29.5,.47,52,qi,$t,!0),this.box(t,11.6,4,5.2,2.1,19,qi,D0),this.box(-a*16,5.8,0,5,.35,49,Qc,$t,!0),this.sign(a,-a*14.57,6.51,0,18,4+Oa(e,4),2.76,.35);for(let i of[-1,0,1])this.box(0,10.94,i*13,29.8,.44,4.62,Dt),this.box(0,11.28,i*13,29.55,.46,4.03,Ze);for(let i=-2;i<3;i++)this.light(this.v(-a*18.02,5.5,i*10),H0,2.3)}quay(a,e,t,i,r,s,o){let f=Math.round((i-e)/o);for(let h=0;h<f;h++){let c=e+(h+.48)*(i-e)/f;this.frame(c,a*r,0,t),this.rod(this.v(0,0,0),this.v(0,s,0),.093,Dt),this.rod(this.v(0,s,0),this.v(-a*1.23,s+.47,0),.11,Ze),this.light(this.v(-a*1.23,s+.32,0),h%4===3?vo:H0,1.38,0,r>77?9.48:0)}}apron(a,e,t,i,r,s){for(let f=0;f<8;f++){let h=e+(t-e)*f/8,c=e+(t-e)*(f+1)/8,l=(M,p,R)=>{let y=se(M,p*a,R);return Bo([y.x,y.y,y.z],this.anchor)},d=l(h,i,s),u=l(h,r,s),m=l(c,i,s),I=l(c,r,s);if(this.face(d,u,m,qi,r$,r-i,c-h,I),i>=22&&(this.face(l(h,i,-12.2),l(c,i,-12.2),d,qi,$t,1,1,m),this.rod(d,m,.22,Ze)),f===0||f===7){let M=f===0?h:c;this.face(l(M,i,-12.5),l(M,r,-12.5),l(M,i,s),qi,$t,1,1,l(M,r,s))}}}city(a){let e=Oa(this.index,96),t=e>=14&&e<=18||e>=86&&e<=90,i=e<10||e>83?39:24;if(this.apron(-1,a,a+Sa,0,316,-7),this.apron(-1,a,a+Sa,16,24,-.31),hm(this,a),e===2||e===94)this.frame(a+Sa*.53,-(69+i),.06),this.hall(-1);else for(let r=0;r<3;r++){let s=a+(r+.5)*Sa/3;this.frame(s,-(61+i+this.rand()*7),this.rand()*.2-.1,-7.55),t&&this.rand()>.58?this.warehouse(-1,24,35,7,!0):this.modern(-1,22+this.rand()*8,25+this.rand()*11,5+Math.floor(this.rand()*11),this.rand()>.41?Hs:Pr,!1)}for(let r=0;r<3;r++)this.rand()>.89||(this.frame(a+(r+.5)*Sa/3,-(119+i+this.rand()*16),this.rand()*.43-.21,-8.17),this.modern(-1,22+this.rand()*15,19+this.rand()*15,6+Math.floor(this.rand()*15),this.rand()>.36?Hs:Pr,!1))}harbor(a,e,t){let i=Oa(this.index,96),r=e>0?0:8,s=t?114+r:72+r;this.apron(e,a,a+Sa,t?s:0,372,-7),this.quay(e,a,-7,a+Sa,t?s:14+r,t?12:8.7,24);let o=t?Oa(i+e,4)!==0:Oa(i+e,3)===1;if(o){let f=t?-e:e,h=s-f*e*20;this.frame(a+44,e*h),this.crane(f,Oa(i+e,3)!==1),Oa(i+e,3)===2&&(this.frame(a+98,e*h),this.crane(f,!1))}if(t&&Oa(i+2*e,3)===1&&(this.frame(a+64,e*(67+r),-.056*e,-8),this.coaster(e,97,this.rand()>.28)),!t){let f=Oa(i+e,3)===2;for(let h=0;h<2;h++)if(this.frame(a+32+h*64,e*(34+r+(o?4:0))),!f&&!o)this.freight(e,i+h);else for(let c=0;c<4;c++){let l=2+Math.floor(this.rand()*4);for(let d=0;d<l;d++)this.box(0,1.31+2.65*d,c*12.6-19,11,2.59,12.36,Fc[Math.floor(this.rand()*Fc.length)],mm)}}for(let f=0;f<2;f++)this.frame(a+32+f*64,e*(s+68+this.rand()*21)),this.freight(e,i+f);if(this.quay(e,a,-7,a+Sa,s+40,17,42),(i+e)%3!==1){this.frame(a+64,e*(s+111));for(let f=0;f<3;f++){let h=Math.floor(this.rand()*22)+28;for(let c=0;c<7;c++){let l=h*c/7;this.rod(this.v(0,l,10*f),this.v(0,l+h/7,10*f),1.39,c%2?vt:Jr)}this.light(this.v(0,h,10*f),gs,2.12,.12)}}}build(){let a=this.index*Sa,e=ke(a+1);return e.kind==="city"&&this.city(a),e.kind==="forest"&&cm(this,a),(e.kind==="industrial"||e.kind==="bridge")&&this.harbor(a,-1,e.kind==="bridge"),this}};function $m(n){return new B0(n).build()}function L0(n,a){return[a,il(Oa(n,Za))-8.05,-n]}var q0=`
uniform vec3 haze;
uniform float day, dusk, lightning, wetness, flakes, density, seconds;
float sat(float f){return clamp(f,0.,1.);}
float transmission(float dist, float h){
  // Low fog occludes the quays first, leaving upper roofs in thinner air.
  float air=1.-.35*smoothstep(-4.,52.,h);
  float q=dist*max(.00245,density*.68)*air;
  float cloud=smoothstep(.009,.018,density);
  return exp(-q*(q*(.76+.39*cloud)+.29))*(1.-smoothstep(330.,466.,dist));
}
`,Rm=`
attribute vec4 origin,along,upward,finish,skew;
varying vec3 wp,normalW;
varying vec4 features;
varying vec3 diff;
varying vec2 size;
void main(){
  vec2 uv0=position.xy;
  vec3 v=origin.xyz+uv0.x*along.xyz+uv0.y*upward.xyz+(uv0.x*uv0.y)*skew.xyz;
  wp=(modelMatrix*vec4(v,1.)).xyz;
  normalW=normalize(cross(along.xyz,upward.xyz));
  size=vec2(origin.w,along.w);
  features=vec4(uv0*size,upward.w,finish.w);
  diff=finish.xyz;
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(wp-cameraPosition),1.);
}
`,Um=`
uniform sampler2D grain;
uniform sampler2D typeface;
varying vec3 wp,normalW;
varying vec4 features;
varying vec3 diff;
varying vec2 size;
`+q0+`
vec4 noiseAt(vec2 st){return texture2D(grain,st/128.);}
float rect(float a,float halfWidth,float aa){
 return sat(.5+(halfWidth-abs(a))/max(.004,aa));
}
// Stretcher bond and lime mortar. Coordinates are metres, including on the
// triangular gables. Fade to mean coverage before the bricks are sub-pixel.
vec3 brickwork(vec2 q,vec2 fw,float seed){
  vec2 tile=q*vec2(2.95,8.);
  tile.x+=floor(tile.y)*.5;
  vec2 d=fw*vec2(2.95,8.);
  vec2 p=fract(tile)-.5;
  vec3 fired=noiseAt(floor(tile)+floor(seed)+.5).xyz;
  float surface=rect(p.x,.466,d.x)*rect(p.y,.442,d.y);
  surface=mix(surface,.825,smoothstep(.53,1.35,max(d.x,d.y)));
  return (.66+.39*surface)*(vec3(.68)+.46*fired.rrr+.18*fired.rgb);
}
void main(){
  vec3 toEye = cameraPosition-wp;
  float dist=max(.005,length(toEye));
  vec3 v=toEye/dist;
  vec3 n=gl_FrontFacing?normalW:-normalW;
  float view=max(0.,dot(v,n));
  float frost=smoothstep(.62,.88,n.y)*flakes;
  float fog=transmission(dist,wp.y-cameraPosition.y);
  // Preserve the contrast of nearby reveals in clear air.
  fog=mix(fog,sqrt(fog),day*.80*(1.-smoothstep(.0024,.009,density))*(1.-smoothstep(72.,208.,dist)));
  float kind=features.z;
  vec2 st=features.xy;
  float seed=features.w;
  vec2 d=max(fwidth(st),vec2(.002));
  vec2 uv=fract(st);
  vec2 p=uv-.5;
  vec3 sunDir=normalize(vec3(-19.,28.,-7.));
  float catchSun=max(.0,dot(n,normalize(vec3(-.42,.45,.76))));
  float moon=max(.0,dot(n,normalize(vec3(.53,.36,-.72))));
  vec3 bounce=vec3(.036,.061,.1)+vec3(.056,.082,.11)*moon;
  vec3 morning=day*(vec3(.245,.331,.435)*(.89+.44*n.y)+vec3(1.56,1.32,1.02)*max(0.,dot(n,sunDir)));
  vec3 amber=dusk*vec3(1.,.36,.086);
  vec3 incident=bounce+morning+amber*(.18+1.12*catchSun)+vec3(.644,.812,1.)*lightning*1.23;
  float dark=(1.-day);
  float gloss=1.-.26*wetness;
  vec3 color=diff*incident*gloss;
  float ao=.62+.38*sat((wp.y-cameraPosition.y+7.)*.152);
  float phase=seed*.2939;
  if(kind>21.5){
    // Cedar staves with a dark wet bottom edge and steel hoops.
    float plank=floor(st.x*5.);
    vec3 wood=noiseAt(vec2(plank+seed,st.y*4.)).rgb;
    float band=rect(fract(st.y*7.)-.5,.053,d.y*7.);
    color*=mix(vec3(.68)+.72*wood,vec3(.19,.24,.27),band)*(.62+.38*st.y);
  }else if(kind>18.5&&kind<19.5){
    // A rough split-face stone course. Vary the bond and the color of
    // individual blocks without swimming as they pass the driver's side.
    vec2 q=st*vec2(1.18,2.98);
    q.x+=floor(q.y)*.5;
    vec3 stone=noiseAt(floor(q)+.5+floor(seed)).rgb;
    vec3 fleck=noiseAt(st*vec2(17.,29.)+seed).rgb;
    vec2 joint=abs(fract(q)-.5);
    float mortar=rect(joint.x,.479,d.x*1.18)*rect(joint.y,.461,d.y*2.98);
    float bevel=rect(fract(q.y)-.91,.04,d.y*2.98);
    float under=1.-.48*smoothstep(.79,1.,st.y/size.y);
    float grain=.39*dot(stone,vec3(.4,.4,.2))+.51*fleck.x;
    color*=(.55+grain+.085*stone)*(.62+.38*mortar+.22*bevel)*under;
    float pool=abs(mod(wp.z,32.)-16.);
    color+=vec3(.156,.079,.022)*dark*(.48+.52*stone.y)*under/(1.+.057*pool*pool);
  }else if(kind>11.5&&kind<18.5){
    vec2 r=st/size;
    float top=size.y-st.y;
    vec3 patina=noiseAt(st*vec2(5.5,1.24)+seed).rgb;
    if(kind<14.5){
      bool gable=kind<12.5;
      vec2 q=st;
      if(gable)q.x-=.5*r.y*size.x;
      float x=abs(q.x-size.x*.5);
      float edge=gable?top-x*(2.*size.y/size.x):top;
      color*=brickwork(q,fwidth(q),seed)*ao*(.64+.47*patina.y);
      color*=.39+.61*smoothstep(.02,.58,edge);
      color*=.69+.31*smoothstep(0.,.21,st.y);
      if(gable||kind>13.5){
        // Pairs of inset louvres below the steeper pitches.
        float local=gable?abs(x-.78):x;
        float radius=gable?.46:.393;
        float arch=(gable?1.69:1.09)+sqrt(max(0.,radius*radius-local*local));
        float bottom=gable?.57:.27;
        float opening=rect(local,radius,d.x)*sat(.5+(arch-st.y)/d.y)*sat(.5+(st.y-bottom)/d.y);
        float border=rect(local,radius+.14,d.x)*sat(.5+(arch+.14-st.y)/d.y)*sat(.5+(st.y-bottom+.09)/d.y);
        float shutter=rect(fract(st.y*6.)-.5,.18,6.*d.y);
        color*=1.+.45*border;
        color=mix(color,incident*vec3(.05,.058,.061)*(.39+shutter)*(.38+.62*sat((arch-st.y)*4.)),opening);
        if(gable){
          float reveal=rect(edge-.46,.075,d.y)+rect(st.y-.42,.088,d.y);
          color*=1.+reveal*.66;
        }
      }else{
        float band=rect(fract((st.y-.65)/3.4)-.015,.027,d.y/3.4);
        color*=.55+.45*smoothstep(.0,.087,.5*size.x-x);
        color+=incident*vec3(.24,.212,.152)*band;
      }
    }else if(kind<16.5){
      bool copper=kind<15.5;
      float seam=copper?min((1.-r.x),abs(r.x-r.y))*size.x:abs(fract(st.x*1.69)-.5)*.59;
      float lip=rect(seam,.026,d.x);
      float joint=rect(fract(st.y*(copper?2.1:3.8))-.5,.075,d.y*(copper?2.1:3.8));
      color*=.68+.5*patina.g+.17*patina.b-.43*joint;
      color*=.38+.62*smoothstep(.0,.41,st.y);
      color*=1.-.58*lip+.49*rect(seam-.043,.017,d.x);
      vec3 sky=vec3(.28,.425,.54)*day+vec3(.018,.032,.066);
      float glint=pow(max(0.,dot(reflect(-v,n),sunDir)),17.);
      color+=sky*(.024+.24*pow(1.-view,3.))*(.38+.62*patina.b);
      color+=day*vec3(.67,.54,.35)*glint*(.53+.66*patina.x);
    }else if(kind<17.5){
      float bay=fract(r.x*max(1.,floor(size.x*.63)));
      float panel=rect(bay-.5,.453,.62*d.x)*rect(r.y-.5,.393,d.y/size.y);
      float slats=rect(fract(st.y*8.)-.5,.26,8.*d.y);
      color*=.54+.57*patina.y;
      color*=1.-panel*(.93-.37*slats);
      color*=.40+.60*smoothstep(.02,.49,min(top,st.y));
    }else{
      color*=.52+.42*r.y+.19*patina.y-.24*rect(r.y-.36,.094,d.y/size.y);
    }
  }else if(kind<.5){
    color*=ao;
  }else if(kind<4.5||kind>10.5||(kind>5.5&&kind<6.5)){
    bool warehouse=kind>1.5&&kind<2.5;
    bool apartment=kind>2.5&&kind<3.5;
    bool depot=kind>3.5&&kind<4.5;
    bool vessel=kind>5.5&&kind<6.5;
    bool wave=kind>10.5&&kind<11.5;
    bool loft=kind>19.5&&kind<20.5;
    bool prism=kind>20.5;
    vec2 id=floor(st)+vec2(floor(seed),floor(seed*23.));
    vec4 room=noiseAt(id+.5);
    vec4 suite=noiseAt(floor(id/vec2(4.,1.))+.5);
    float lit=smoothstep(.55,.63,mix(room.x,suite.y,apartment?.37:.60));
    float intensity=lit*(.055+room.z*.56+pow(room.z,6.)*.56)*(.50+suite.w*.71);
    float warm=warehouse?.976:apartment?.95:loft?.78+.22*room.y:prism?.43*suite.x:vessel?.56:sat(suite.x*2.-.54);
    vec3 artificial=mix(vec3(.65,.844,1.),vec3(1.,.36,.085),warm);
    artificial=mix(artificial,vec3(1.,.89,.70),.32*room.w);
    float rolloff=1.-smoothstep(.56,1.6,max(d.x,d.y));
    float fresnel=pow(1.-view,3.);
    float rough=room.y*.26+suite.x*.09;
    vec4 variation=noiseAt(st*vec2(3.16,.46)+seed);
    float dirt=.71+.53*variation.w;
    float sideCol=fract(st.x*.25);
    float edgeBand=sat(min(.5, min(min(st.x,size.x-st.x),min(st.y,size.y-st.y)))*8.);
    float verticalDust=sin(phase+st.x*3.2)*.045+.91;
    float wash=sat(1.-abs(st.y-2.8)*.145);
    color*=edgeBand*.37+.67;
    color*=verticalDust;
    // Indirect daylight falls off against deep returns and beneath the
    // coping. The cast shadow shifts with the sun-facing side.
    float underCap=.39+.61*smoothstep(.01,.215,size.y-st.y);
    float sidelight=dot(vec3(n.z,0.,-n.x),sunDir);
    float sunward=sign(sidelight)*p.x;
    float jamb=.58+.42*smoothstep(.017,.145,.5-sunward);
    float shading=underCap*jamb*(.60+.40*smoothstep(.0,2.4,st.y));
    color*=mix(1.,shading,day);
    color+=vec3(.109,.048,.009)*dark*wash*variation.g*.52;
    float glass,bar,shadow;
    if(loft){
      // Old cast-iron and masonry apartment bays. The sash, stone sill
      // and inset transom are independent of the lit interiors.
      float x=abs(p.x);
      glass=rect(x,.318,d.x)*rect(p.y-.013,.349,d.y);
      bar=rect(p.x,.012,d.x)+rect(p.y-.039,.016,d.y)+rect(p.y-.218,.009,d.y);
      bar+=.63*rect(x-.158,.006,d.x);
      float hood=rect(p.y-.392,.024,d.y)*rect(x,.375,d.x);
      float sill=rect(p.y+.365,.026,d.y)*rect(x,.386,d.x);
      float keystone=rect(p.y-.394,.048,d.y)*rect(x,.053,d.x);
      vec3 masonry=brickwork(st*vec2(3.12,3.4),d*vec2(3.12,3.4),seed);
      float reveal=smoothstep(.318,.357,x)+smoothstep(.35,.423,abs(p.y));
      float tucked=.59+.41*sat(reveal);
      color*=masonry*tucked*(.67+.33*smoothstep(.015,.114,uv.y));
      color+=incident*vec3(.38,.319,.238)*sat(hood+sill+.48*keystone);
      float at=abs(mod(st.x,3.)-1.5);
      float beam=pow(sat(1.-at/(.31+.21*max(0.,st.y-3.))),1.71);
      float fall=1./(1.+.54*(st.y-3.)*(st.y-3.));
      color+=dark*vec3(.37,.153,.061)*beam*fall*tucked;
      shadow=.38+.60*smoothstep(.24,.78,uv.y);
      intensity*=.92;
    }else if(prism){
      glass=rect(p.x,.476,d.x)*rect(p.y-.025,.439,d.y);
      float mullion=rect(p.x,.009,d.x)+rect(p.y+.261,.011,d.y);
      bar=.66*mullion;
      float seam=rect(p.y+.48,.026,d.y)+rect(p.x+.476,.022,d.x);
      color*=.33+.67*seam;
      color+=vec3(.106,.164,.219)*(.43+fresnel)*seam;
      intensity*=.67;
      shadow=.21+.76*smoothstep(.04,.83,uv.y);
    }else if(warehouse){
      // Brick piers, voussoirs, stone cornices and the warm cast of
      // upward-facing fixtures on the warehouse walls.
      float x=abs(p.x);
      float arch=pow(x*3.9,2.);
      float archLine=.67+.213*sqrt(max(.0,1.-arch));
      glass=rect(x,.243,d.x)*sat(.5+(archLine-uv.y)/d.y)*sat(.5+(uv.y-.193)/d.y);
      bar=rect(x,.014,d.x)+rect(p.y-.123,.012,d.y)+rect(x-.137,.007,d.x)+rect(p.y+.08,.008,d.y);
      float archivolt=rect(x,.296,d.x)*rect(uv.y-archLine-.024,.026,d.y);
      float stone=rect(uv.y-.156,.015,d.y)+rect(uv.y-.202,.019,d.y);
      float extended=rect(x-.294,.020,d.x)*rect(p.y+.044,.29,d.y);
      float pier=sat((x-.398)*13.);
      float bricks=rect(fract(st.y*26.)-.5,.409,d.y*26.)*rect(fract(st.x*9.+.5*floor(st.y*26.))-.5,.462,d.x*9.);
      float lintel=rect(x,.304,d.x)*rect(uv.y-.171,.026,d.y);
      float wallWash=.13+.86*pow(sat(cos((st.x+.35)*1.94)),3.);
      color*=.46+.43*bricks+.28*lintel-.53*pier+.89*stone+.69*archivolt+.41*extended;
      if(day>.0001){
        vec3 masonry=brickwork(st*vec2(3.12,3.4),d*vec2(3.12,3.4),seed);
        float reveal=.65+.35*smoothstep(.0,.043,abs(x-.261));
        float ledge=.52+.48*smoothstep(.0,.082,abs(uv.y-.118));
        vec3 kiln=color*masonry*reveal*ledge*(.65+.40*variation.b);
        kiln+=incident*vec3(.20,.152,.108)*sat(.55*stone+lintel+.19*archivolt);
        color=mix(color,kiln,day);
      }
      color+=vec3(.36,.164,.054)*wallWash*dark*(.26+.55*sat(1.-.17*st.y))*(.35+.58*bricks)*(1.-.58*pier);
      shadow=.52+.46*smoothstep(.24,.78,uv.y);
      intensity*=.73;
    }else if(depot){
      float corrugation=.75+.22*rect(fract(st.x*23.)-.5,.29,d.x*23.);
      float shutter=rect(p.x,.385,d.x)*sat(.5+(.83-st.y)/d.y);
      float upper=rect(p.y-.178,.10,d.y)*step(1.,st.y);
      color*=corrugation;
      color=mix(color,color*.23+vec3(.018,.009,.001),shutter);
      color+=dark*vec3(.226,.085,.012)*shutter*sat(1.-abs(p.y));
      glass=upper;
      bar=rect(fract(st.x*4.)-.5,.025,4.*d.x);
      shadow=1.;
      intensity=.83;
    }else if(apartment||vessel){
      glass=rect(p.x,.39,d.x)*rect(p.y+.02,vessel?.233:.39,d.y);
      bar=rect(p.x,.013,d.x)+rect(p.y+.21,.019,d.y);
      float balcony=rect(p.y+.391,.033,d.y);
      color*=.63+balcony*.85+.24*(1.-smoothstep(.06,.23,uv.y));
      shadow=.17+.72*smoothstep(.29,.73,uv.y);
      if(vessel)intensity=.4+room.x*.86;
    }else{
      glass=rect(p.x,.473,d.x)*rect(p.y-.042,.377,d.y);
      bar=rect(p.y-.295,.012,d.y)+.6*rect(p.x,.008,d.x);
      shadow=.45+.55*smoothstep(.09,.86,uv.y);
      if(wave){
        float impression=dot(p*vec2(1.,.94),p*vec2(1.,.94));
        glass=mix(glass,1.,.5);
        bar+=rect(impression-.112,.014,d.x)*.35;
        intensity*=1.36;
      }
      color*=.78+.52*rect(p.y+.346,.017,d.y);
    }
    // Blinds and downlights sit behind darker frames and reflected sky.
    float shutter=sat((.36+.66*room.y-uv.y)/d.y+.5);
    // Angle-dependent virtual interior. The frame stays fixed on the pane
    // while the recessed ceiling, blinds and furniture slide behind it.
    vec2 ray=vec2(dot(v,vec3(n.z,0.,-n.x)),v.y)/max(.21,view);
    vec2 roomUV=p-ray*vec2(.089,.19);
    float litEdge=rect(roomUV.x,.387,d.x);
    float ceiling=rect(roomUV.y-.207,.018,d.y)*rect(roomUV.x,.24,d.x)*room.z;
    intensity*=.62+.38*litEdge;
    float blind=rect(fract(uv.y*12.)-.5,.31,d.y*12.)*step(.52,room.w);
    float inset=rect(p.x+.19,.021,d.x)*step(.6,room.z);
    float gap=rect(sideCol-.025,.013,d.x*.25);
    float roomPanel=rect(roomUV.x+.026,.213,d.x)*rect(roomUV.y+.21,.10,d.y)*step(.50,room.w);
    float officeDetail=warehouse?.25:1.;
    float lamella=rect(p.x+.422,.017,d.x)+rect(p.y+.32,.012,d.y);
    intensity*=.75+.49*variation.y;
    float skyLobe=max(.0,1.-abs(dot(n,vec3(-.85,0.,.6))));
    vec3 skyReflect=vec3(.042,.079,.130)+day*vec3(.25,.39,.575)+amber*.49;
    float envShadow=smoothstep(.10,.41,variation.z);
    vec3 reflectRoom=skyReflect*(.052+.14*skyLobe+rough+.66*fresnel);
    reflectRoom*=.51+.49*envShadow;
    float exteriorGlint=pow(variation.g,7.)*dirt;
    reflectRoom+=vec3(1.,.52,.19)*dark*.28*wash*exteriorGlint;
    reflectRoom*=.42+.63*sat(.54+(wp.y-cameraPosition.y)/max(28.,dist*.69));
    vec3 emissive=artificial*intensity*(shadow*(.34+.66*shutter)+4.30*ceiling)*(1.-.76*day);
    emissive*=1.-.16*blind-.37*inset-.58*roomPanel;
    if(day>.0001||prism){
      // Project the reflected view onto a virtual street opposite the facade.
      // The skyline and clouds move continuously across adjacent glass panes.
      vec3 reflected=reflect(-v,n);
      vec3 shell=wp;
      shell.z-=floor(cameraPosition.z/12288.+.5)*12288.;
      vec3 across=shell+reflected*(34./max(.27,view));
      float azimuth=dot(across,vec3(n.z,0.,-n.x));
      vec4 opposite=noiseAt(vec2(floor(azimuth*.06)+.5,34.5));
      float horizon=opposite.r*28.+2.;
      float skyGap=smoothstep(-1.,1.,across.y-horizon);
      float cloud=.41+.37*noiseAt(across.xy*.06+across.z*.03).b;
      float plume=.42+.49*smoothstep(.1,.64,reflected.y);
      float reflectedBay=rect(fract(azimuth*.36)-.5,.34,d.x*2.)*rect(fract(across.y*.3)-.5,.31,d.y*2.);
      vec3 city=vec3(.047,.069,.085)*(.27+1.11*opposite.g+.27*reflectedBay);
      vec3 sky=vec3(.273,.42,.595)*cloud*plume;
      vec3 outdoor=mix(city,sky,skyGap)*(.59+.69*rough+fresnel);
      float interiorShade=(.14+.54*room.w)*(.22+.72*litEdge);
      vec3 curtains=mix(vec3(.19,.161,.124),vec3(.145,.180,.185),room.x)*(.54+.32*blind)*interiorShade*(1.-shutter);
      curtains+=vec3(.013,.021,.026)*(1.+room.y)*litEdge;
      float rim=(.38+.62*smoothstep(.0,.115,(warehouse?.235:.438)-sunward));
      float soffit=(.37+.63*smoothstep(.0,.14,(warehouse?.86:.918)-uv.y));
      vec3 dayPane=(outdoor+curtains)*soffit*rim*underCap;
      reflectRoom=mix(reflectRoom,dayPane,day);
      if(prism){
        // Each facade segment reflects a different portion of the opposite
        // bank. Dark mullions cross both the lit interior and reflected city.
        vec2 bay=vec2(azimuth*.36,across.y*.3);
        vec4 answer=noiseAt(floor(bay)+.5);
        float roomLamp=smoothstep(.69,.81,answer.x)*reflectedBay;
        vec3 skyline=mix(vec3(.018,.031,.049),vec3(.065,.105,.157),skyGap);
        skyline+=mix(vec3(.43,.61,.76),vec3(.75,.41,.18),answer.g)*roomLamp*(1.-skyGap);
        skyline+=skyGap*amber*(.32+.62*cloud);
        vec3 envelope=mix(skyline,outdoor*1.43,day)*mix(vec3(1.),diff*3.76,.63);
        reflectRoom=mix(reflectRoom,envelope*(.63+.82*fresnel+.3*rough),.77);
      }
    }
    vec3 glazing=reflectRoom+emissive;
    glazing+=officeDetail*incident*(lamella*.064+gap*.064);
    glazing*=1.-.77*gap*officeDetail;
    glazing*=1.-.81*sat(bar);
    glazing+=day*incident*vec3(.126,.12,.105)*sat(bar)*(.36+.46*variation.r);
    glazing+=.48*skyReflect*lightning;
    vec3 windowed=mix(color,glazing,glass);
    color=mix(color*.76+.066*artificial*dark,windowed,rolloff)*ao*dirt;
    color+=dark*vec3(.056,.022,.004)*sat(1.-st.y);
  }else if(kind<5.5){
    float grooves=fract(st.x*3.2);
    color*=.68+.45*rect(grooves-.5,.26,d.x*3.2);
    color*=.53+.44*rect(st.y/size.y-.5,.445,d.y/size.y);
    color+=diff*vec3(.17,.07,.023)*dark;
  }else if(kind<7.5){
    vec2 loc=wp.xz;
    vec3 stain=noiseAt(loc*.53).rgb;
    float pool=pow(sat(1.-.8*abs(fract((loc.y+.012*st.x)/25.)-.49)),4.);
    float edgeLine=rect(st.x-10.,.089,d.x)+rect(st.x-18.,.10,d.x);
    color*=.12+.18*stain.x+.30*edgeLine;
    color+=vec3(.128,.053,.008)*pool*dark*(.52+stain.g*.53);
    color+=frost*vec3(.32,.37,.48);
  }else if(kind<8.5){
    color=diff*(1.-.91*day);
  }else if(kind<9.5){
    color=diff*(.22+.78*(1.-day));
  }else{
    vec2 label=vec2(st.x,1.-(diff.x+1.-st.y)/8.);
    float a=texture2D(typeface,label).r;
    vec3 name=diff.x<4.?mix(vec3(2.0,1.51,.96),vec3(.62,1.77,2.33),mod(diff.x,2.)):vec3(.88,.93,.97);
    color=mix(vec3(.010,.014,.016),name*max(diff.y,.69*day),a);
  }
  color=mix(color,incident*vec3(.72,.79,.84),frost*.87);
  gl_FragColor=vec4(mix(haze,color,fog),1.);
}
`,bm=`
attribute vec4 source,emission;
varying vec4 light;
varying vec2 st;
varying float reflection;
`+q0+`
void main(){
  vec3 wp=(modelMatrix*vec4(source.xyz,1.)).xyz;
  vec3 toEye=cameraPosition-wp;
  float dist=length(toEye);
  float a=transmission(dist,wp.y-cameraPosition.y);
  float r=source.w;
  st=position.xy*2.-1.;
  vec4 eye=viewMatrix*vec4(wp,1.);
  reflection=0.;
  if(emission.w<0.){
    vec2 towards=normalize(toEye.xz);
    vec2 across=vec2(-towards.y,towards.x);
    wp.xz+=towards*(.5+st.y*.5)*r*3.5+across*st.x*r*.34;
    eye=viewMatrix*vec4(wp,1.);
    reflection=1.;
    a*=.36;
  }else{
    if(emission.w>0.)a*=.217+.783*smoothstep(.653,.906,sin(seconds*3.28+emission.w*2.));
    eye.xy+=st*(r+dist*.007);
    eye.xyz*=1.-min(2.25,.56+.81*r)/max(4.,dist);
  }
  light=vec4(emission.xyz,a*(1.-.88*day));
  gl_Position=projectionMatrix*eye;
}`,Nm=`
varying vec4 light;
varying vec2 st;
varying float reflection;
uniform float seconds;
uniform sampler2D grain;
void main(){
  float r=dot(st,st);
  float a;
  if(reflection>.1){
    vec2 q=st*vec2(.108,.78)+seconds*vec2(.008,.023);
    float distortion=texture2D(grain,q).r-.5;
    float n=abs(st.x+distortion*.51);
    float t=texture2D(grain,q.yx*vec2(.35,.63)).g;
    a=exp(-7.9*n)*(1.-st.y*st.y)*(.04+t*t);
  }else{
    a=(.86/(1.+1540.*r)+.066/(1.+49.*r))*(1.-smoothstep(.53,1.,r));
  }
  gl_FragColor=vec4(light.rgb*(light.a*a),1.);
}
`,Em=`
varying vec3 wp;
void main(){
  wp=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(wp-cameraPosition),1.);
}
`,Jm=`
varying vec3 wp;
uniform sampler2D grain;
`+q0+`
void main(){
  vec3 toEye=cameraPosition-wp;
  float dist=length(toEye);
  vec2 drift=vec2(seconds*.00268,seconds*.0052);
  float w=texture2D(grain,wp.xz*vec2(.024,.078)+drift).x;
  float n=texture2D(grain,wp.zx*vec2(.022,.012)-drift).z;
  float fresnel=pow(1.-sat(toEye.y/dist),3.);
  vec3 color=vec3(.004,.011,.016)+day*vec3(.012,.039,.055);
  vec3 sky=haze+vec3(.018,.024,.037)+day*vec3(.07,.19,.32);
  color=mix(color,sky*(.18+w*.35+n*.42),fresnel);
  color+=dusk*vec3(.52,.17,.038)*pow(w*n,2.);
  gl_FragColor=vec4(mix(haze,color,transmission(dist,0.)),1.);
}`;var c$=new Aa([0,0,0,1,0,0,1,1,0,0,1,0],3),l$=new rr([0,1,2,0,2,3],1),gc=10;function d$(){let n=ne(130467),a=new Uint8Array(16384*4);for(let t=0;t<a.length;t++)a[t]=Math.floor(n()*256);let e=new me(a,128,128,Fe);return e.wrapS=e.wrapT=ge,e.generateMipmaps=!0,e.minFilter=Ie,e.magFilter=Xa,e.needsUpdate=!0,e}function u$(){let n=document.createElement("canvas");n.width=512,n.height=512;let a=n.getContext("2d");if(!a)throw new Error("Could not draw the dock signs");a.fillStyle="#000",a.fillRect(0,0,512,512),a.textAlign="center",a.textBaseline="middle",a.font="bold 48px Helvetica Neue, Arial, sans-serif",a.fillStyle="#fff",["P I E R   4 0","W E S T  S T","C H E L S E A","H U D S O N","W  2 3  S T","P I E R   5 7","T E R M I N A L   5","P I E R   6 6"].forEach((i,r)=>a.fillText(i,256,r*64+34,482));let t=new zt(n);return t.anisotropy=4,t}function Pm(n,a,e,t){let i=new ai,r=a.length*4,s=new ln(new Float32Array(n),r);i.setIndex(l$),i.setAttribute("position",c$);for(let o=0;o<a.length;o++)i.setAttribute(a[o],new Ft(s,4,o*4));return i.instanceCount=n.length/r,i.boundingSphere=t,new Ua(i,e)}var Hc=class{group=new ue;uniforms={haze:{value:new ca},day:{value:0},dusk:{value:0},lightning:{value:0},wetness:{value:0},flakes:{value:0},density:{value:.0069},seconds:{value:0},grain:{value:d$()},typeface:{value:u$()}};stone=new Ba({uniforms:this.uniforms,vertexShader:Rm,fragmentShader:Um,side:_a});flare=new Ba({uniforms:this.uniforms,vertexShader:bm,fragmentShader:Nm,depthWrite:!1,blending:Et,transparent:!0,side:_a,forceSinglePass:!0});river=new Ba({uniforms:this.uniforms,vertexShader:Em,fragmentShader:Jm,side:ut});water=new Ua(new ee,this.river);slots=new Map;previous=-1/0;constructor(){this.group.name="Lower Manhattan",this.water.name="Water under piers";let a=[],e=gc*8;for(let t=0;t<e;t++){let i=t*2;a.push(i,i+1,i+2,i+2,i+1,i+3)}this.water.geometry.setAttribute("position",new Aa(new Float32Array((e+1)*6),3).setUsage(Ve)),this.water.geometry.setIndex(a),this.water.frustumCulled=!1,this.water.renderOrder=2,this.group.add(this.water)}build(a){let e=$m(a),t=new ue,[i,r,s]=e.anchor,o=ke(a*Sa+1).kind,f=o==="forest"?new at(new F(-20,3,0),74):o==="city"?new at(new F(-154,26,0),239):new at(new F(0,26,0),378);if(t.position.set(i,r,s),t.name="Harbour "+Oa(a,96),e.faces.length){let h=Pm(e.faces,["origin","along","upward","finish","skew"],this.stone,f);h.name="West Side facades",t.add(h)}if(e.lights.length){let h=Pm(e.lights,["source","emission"],this.flare,f);h.name="Pier lamps and beacons",h.renderOrder=2,t.add(h)}this.slots.set(a,t),this.group.add(t)}stream(a){let e=a-Math.floor(gc/2),t=e+gc;for(let[s,o]of this.slots)if(!(s>=e&&s<t)){for(let f of o.children)f instanceof Ua&&f.geometry.dispose();this.group.remove(o),this.slots.delete(s)}let i=!1;for(let s=e;s<t;s++)this.slots.has(s)||this.build(s),(ke(s*Sa+1).kind==="bridge"||[1,2,17,88].includes(Oa(s,96)))&&(i=!0);this.water.visible=i;let r=this.water.geometry.attributes.position;for(let s=0;s<=gc*8;s++){let o=(e+s/8)*Sa;r.setXYZ(2*s,...L0(o,-610)),r.setXYZ(2*s+1,...L0(o,Ji(o)+5.6))}r.needsUpdate=!0,this.previous=a}update(a,e,t){let i=Math.floor(a.s/Sa);i!==this.previous&&this.stream(i);for(let[s,o]of this.slots)o.visible=Math.abs(a.s-(s+.5)*Sa)<608;let r=this.uniforms;r.haze.value.copy(t),r.day.value=e.daylight,r.dusk.value=e.sunset,r.lightning.value=e.flash,r.wetness.value=e.wet,r.flakes.value=e.snow,r.density.value=e.fog,r.seconds.value=a.elapsed}dispose(){this.group.traverse(a=>{a instanceof Ua&&a.geometry.dispose()}),this.slots.clear(),this.group.clear(),this.uniforms.grain.value.dispose(),this.uniforms.typeface.value.dispose(),this.stone.dispose(),this.flare.dispose(),this.river.dispose()}};var _e=5135975,ws=3358019,wc=8486518,Ei=11055798,A0=8997174,Qr=16431722,Lt=16118495,hi=11000575,Cs=16726308,Kr=5014140,Bn=new ca,G0=class{xyz=[];paint=[];indices=[];lamps=[];bulbs=[];pieces=[];x=0;s=0;cos=1;sin=0;item=0;frame(a,e,t=0,i=0){this.pieces.push({s:e,item:i,first:this.indices.length}),this.x=a,this.s=e,this.item=i,this.cos=Math.cos(t),this.sin=Math.sin(t)}put(a,e,t,i){a.push(this.x+e*this.cos-i*this.sin,t,-this.s+e*this.sin+i*this.cos,this.s,this.item)}light(a,e,t,i,r=1){this.put(this.lamps,a,e,t),Bn.setHex(i),this.bulbs.push(Bn.r,Bn.g,Bn.b,r)}face(a,e,t,i,r,s=0){let o=this.xyz.length/5;Bn.setHex(r);for(let f of[a,e,t,i])this.put(this.xyz,...f),this.paint.push(Bn.r,Bn.g,Bn.b,s);this.indices.push(o,o+1,o+2,o,o+2,o+3)}loft(a,e,t,i=0){for(let r=0;r<4;r++)this.face(a[r],a[(r+1)%4],e[(r+1)%4],e[r],t,i);this.face(a[0],a[1],a[2],a[3],t,i),this.face(e[3],e[2],e[1],e[0],t,i)}box(a,e,t,i,r,s,o,f=0){let h=a-i/2,c=a+i/2,l=t-s/2,d=t+s/2,u=m=>[[h,m,l],[c,m,l],[c,m,d],[h,m,d]];this.loft(u(e-r/2),u(e+r/2),o,f)}tie(a,e,t,i,r=0,s=t){let o=new F(...e).sub(new F(...a)).normalize(),f=new F(0,1,0);Math.abs(o.y)>.95&&f.set(1,0,0),f.cross(o).normalize();let h=f.clone().cross(o).multiplyScalar(s);f.multiplyScalar(t);let c=([l,d,u])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,I])=>[l+m*f.x+I*h.x,d+m*f.y+I*h.y,u+m*f.z+I*h.z]);this.loft(c(a),c(e),i,r)}build(){let a=(f,h)=>{let c=new ee,l=new tn(new Float32Array(f),5);return c.setAttribute("position",new Ft(l,3,0)),c.setAttribute("anchor",new Ft(l,2,3)),c.setAttribute("paint",new Aa(h,4)),c},e=a(this.xyz,this.paint),t=new Uint32Array(this.indices),i=this.pieces,r=new re(new Uint32Array(t.length),1).setUsage(Ve);e.setIndex(r);let s=new Uint8Array(i.length),o=f=>{let h=!1;for(let l=0;l<i.length;l++){let d=i[l],u=Math.abs(Oa(f-d.s+Za*.5,Za)-Za*.5),m=+(d.item>0||u<(d.item<0?2720:1570));s[l]!==m&&(h=!0,s[l]=m)}if(!h)return;let c=0;for(let l=0;l<i.length;l++)if(s[l]){let d=i[l].first,u=i[l+1]?.first??t.length;r.array.set(t.subarray(d,u),c),c+=u-d}e.setDrawRange(0,c),r.clearUpdateRanges(),r.addUpdateRange(0,c),r.needsUpdate=!0};return{shore:e,lights:a(this.lamps,this.bulbs),stream:o}}};function x0(n,a,e){n.box(a/2,2.19,0,a,.86,e*2,wc),n.box(a/2,1.56,0,a,.56,e*2-.5,ws);for(let t of[-1,1]){let i=t*e;for(let r=7;r<a+1;r+=9){let s=(r-7)%27===0||r+9>=a;n.box(r,s?1.96:.94,i-t*.52,1.14,s?4.55:2.45,1.21,ws),s&&n.box(r,3.66,i-t*.52,1.2,.5,1.29,14855505)}n.box(a/2,2.29,i,a,.28,.27,Ei);for(let r=16;r<a;r+=36)n.box(r,5.92,i-t*1.57,.22,6.7,.22,_e),n.box(r,9.36,i-t*1.57,.69,.34,.69,ws),n.light(r,9.16,i-t*1.57,Qr,1.45)}for(let t of[-e+1.6,e-1.6])n.box(a,2.74,t,1.8,6,1.8,_e),n.box(a,5.56,t,1.89,.47,1.89,Lt),n.light(a,6.1,t,t>0?Cs:hi)}function m$(n,a,e){let t=se(a,ve-.22);n.frame(t.x,-t.z,-t.yaw),x0(n,e,10);let i=e-11;for(let r of[-1,1]){let s=r*6;n.box((i+8)/2,6.27,s,i-8,.29,.42,Kr);for(let o=9;o+9<i;o+=11)n.box(o,4.54,s,.31,3.84,.31,_e),n.tie([o,2.63,s],[o+11,6.19,s],.091,_e);n.box(i,5.98,s,.81,7.23,.81,Kr),n.tie([i,7.58,s],[i,10.36,0],.21,Kr),n.face([8,6.54,s],[i-7,6.54,s],[i-7,7.81,0],[8,7.81,0],Kr),n.box(i-14,5.42,s-r*1.6,27,.3,.15,hi,.63)}n.box(i-14,4.2,0,26,3.19,8,_e),n.box(i-14,4.78,0,25,1.53,8.1,Qr,-1),n.box(i-14,6,0,27,.35,9,Ei),n.box(i,9.04,0,1,.62,12,_e),n.box(i,10.8,0,4,3.33,4,Lt),n.box(i,11,0,4.11,1.6,4.12,hi,-1),n.box(i,12.58,0,5.38,.39,5.38,Kr),n.box(i,14.82,0,.18,4.4,.18,Ei),n.light(i,17.2,0,Cs,1.22),n.light(i,8.62,1,hi,1.87)}function Vm(n,a,e,t){x0(n,a,e);let i=a-27,r=e-3.4,s=t?Kr:_e,o=i*.5+12;n.box(o,6.27,0,i,7.34,r*2,t?A0:wc);for(let f of[-1,1]){let h=f*r;n.box(o,7.54,h,i-1,3,.17,t?Qr:hi,-1),n.box(o,5.63,h,i,.37,2.4,Ei);for(let c=12;c<a-13;c+=9.6)n.box(c,6.63,h,.74,8.15,.71,t?A0:_e);n.face([10,10,h+f],[a-13,10,h+f],[a-13,13.15,0],[10,13.15,0],s),n.face([a-15,9.93,h],[a-15,10,h+f],[a-15,13.15,0],[a-15,9.93,0],s),n.box(o,10,h+f,i+4,.4,.44,Ei);for(let c=0;c<3;c++){let l=(c+.55)*i/3+11;n.light(l,9.64,h+1.04*f,t?Qr:hi,1.07)}}if(n.box(o,13,0,i-8,2.21,6,hi,-1),n.box(o,14.3,0,i-6,.54,7.37,s),n.box(a-14.9,6.79,0,.31,3.9,r*1.85,hi,-1),t){let f=a-21;n.box(f,14.16,0,10,6.58,10,A0),n.box(f,18.8,0,7.5,3.53,7.5,Qr,-1),n.box(f,17.55,0,10.1,.87,10.1,Lt);let h=(c,l)=>[[f-l,c,-l],[f+l,c,-l],[f+l,c,l],[f-l,c,l]];n.loft(h(20.55,5.18),h(25.65,1.11),Kr),n.box(f,27,0,.21,4,.21,_e),n.light(f,29.2,0,Cs,1.4)}}function p$(n){n.frame(0,4770,0,-1);let a=136,e=433,t=127;for(let i of[-1,1]){let r=i*13;n.box(185,47,r,750,1.24,1.4,_e),n.box(185,41,r,750,1.04,1.4,ws);for(let s=0;s<75;s++){let o=-190+s*10;n.tie([o,41,r],[o+5,47,r],.23,_e),n.tie([o+5,47,r],[o+10,41,r],.23,_e),s%3===0&&(n.box(o,50,r,.24,6,.24,Ei),n.light(o,53,r,Qr,1.07))}for(let s of[a,e]){n.box(s,6,r,14,12.8,11.1,wc),n.box(s,12,r,15,2,12,Ei);for(let o of[-4,4])n.box(s+o,70,r,1.76,116,4.4,_e);for(let o=0;o<13;o++){let f=13+8.7*o;n.tie([s-4,f,r],[s+4,f+8.7,r],.4,_e),n.tie([s+4,f,r],[s-4,f+8.7,r],.4,_e),n.box(s,f,r,8,.68,2.1,_e)}n.box(s,t,r,10,3.18,5.2,Ei),n.light(s,t+2.6,r,Cs,1.77);for(let o of[19,51,84,112])n.light(s,o,r+i*2.3,hi,1.44)}for(let[s,o,f]of[[-67,a,20],[a,e,30],[e,551,12]]){let h=c=>{let l=c/f,d=s===a?2*l-1:o===a?l:1-l;return[s+(o-s)*l,s===a?59+(t-59)*d*d:47+(t-47)*d*(.63+.37*d),r]};for(let c=0;c<f;c++){let l=h(c);n.tie(l,h(c+1),.54,Ei),c>0&&n.box(l[0],(47+l[1])*.5,r,.23,l[1]-47,.23,_e),n.light(l[0],l[1]+.7,r,Lt,1.45)}}}for(let i of[41,47])n.box(185,i,0,750,1.1,26,_e);for(let i of[-123,-57,529])n.box(i,20,0,8,42,25,wc);for(let i of[a,e]){for(let r of[-4,4])for(let s of[12,58,89,119])n.box(i+r,s,0,1.5,1.54,27,_e),n.tie([i+r,s+7,-13],[i+r,s-1,13],.57,Ei),n.tie([i+r,s-1,-13],[i+r,s+7,13],.57,Ei),n.box(i+r,s+7,0,1.5,1.2,27,_e);for(let r of[-13,13])n.box(i-4.91,85,r,.19,78,1.39,hi,.3);n.box(i,39,0,10,3.25,31,_e)}}function M$(n,a){n.frame(0,0,0,a);let e=a%2===1,t=e?15494183:2201544,i=(s,o,f,h)=>[[s-f*.7,-.47,o],[s+f*.7,-.47,o],[s+f,h,o],[s-f,h,o]];for(let s of[-1,1]){let o=s*4.74;n.loft(i(o,-21,1.6,2.34),i(o,15,1.72,2.34),_e),n.loft(i(o,15,1.72,2.34),i(o,24,.25,2.9),t),n.box(o,2.25,-2,3.35,.36,40,t),n.box(s*6.36,2.98,-2,.25,1.3,37,t);for(let f=0;f<6;f++)n.box(s*6.43,2.24,-18+f*6.17,.39,.64,.53,ws),n.box(s*5.49,7.54,-17+f*2,.11,1.17,.11,Lt);n.box(s*5.49,8.11,-12,.11,.14,10.52,Lt),n.box(o,8.12,-5,1.73,2.37,2.31,t),n.box(o,9.44,-5,1.89,.48,2.42,ws),n.light(o,9.58,12,s>0?Cs:3866513,.84),n.light(o,3.48,18,Lt,.67)}n.box(0,2.64,-1,12.96,1.3,40.55,Lt),n.box(0,4.74,-1,10.94,2.99,33.3,e?t:Lt),n.box(0,4.94,-1,11.12,1.62,33.52,Qr,-1),n.box(0,6.46,-1,12.44,.46,36.52,Lt),n.box(0,7.7,3.5,9.5,2.29,20,e?t:Lt),n.box(0,7.9,3.5,9.66,1.34,20.22,hi,-1),n.box(0,9.04,4.5,10.36,.45,19.96,Lt);let r=(s,o,f)=>[[-o,s,6],[o,s,6],[o,s,f],[-o,s,f]];n.loft(r(9.24,3.68,11),r(11.21,4.2,12.31),hi,-1),n.box(0,11.38,9,9.1,.48,7.46,t),n.box(0,12.77,8,.22,4.33,.22,_e),n.box(0,14.11,8,4.17,.25,.22,Lt),n.light(0,15,8,Lt,1.22),n.light(0,7.12,-17,Cs,.73)}function Km(){let n=new G0;for(let[a,e]of[[275,124],[2196,113],[3908,109],[5412,96],[6798,141],[11233,85],[12001,131]])m$(n,a,e);for(let[a,e,t]of[[835,131,17],[8680,139,31],[8810,149,31],[8950,136,26],[9560,168,18],[11630,132,21]]){let i=se(a,ve-.21);n.frame(i.x,-i.z,-i.yaw),Vm(n,e,t,a===835||a===9560)}for(let a of[1320,2080,5340,5986,8840,9720])n.frame(564,a,Math.PI),Vm(n,117,23,a===1320||a===5340||a===9720),n.frame(560,a+78,Math.PI),x0(n,94,9);p$(n);for(let a=1;a<=4;a++)M$(n,a);return n.build()}var Ds=-15.4,Cc=9,j0=`
uniform float day,evening,flash,snow,density,rain,storm,seconds,bounce;
uniform vec3 haze;
uniform vec4 boats[4];
float air(float d){
  float f=.00024+.115*density+.24*max(0.,density-.0045);
  f*=1.-(.42*day+.16*evening)*(1.-smoothstep(.004,.011,density));
  return exp(-f*d);
}
`,Qm=j0+`
attribute vec2 anchor;
attribute vec4 paint;
varying vec4 finish;
varying vec3 wp;
varying float fade;
void main(){
  wp=position;
  if(anchor.y>.5){
    vec4 boat=boats[int(anchor.y)-1];
    wp.xz*=boat.w;
    wp+=boat.xyz;
  }else{
    wp.z+=floor((cameraPosition.z+anchor.x)/${Za}.+.5)*${Za}.;
    wp.y+=${Ds};
  }
  float d=distance(wp,cameraPosition);
  fade=anchor.y<-.5?1.-smoothstep(1910.,2580.,d):1.-smoothstep(1000.,1380.,d);
  vec4 mv=viewMatrix*vec4(wp,1.);
  #ifdef LAMPS
    float scale=bounce>.5?.62:1.;
    float bulb=paint.a*(.95+.7*rain+.37*snow);
    float signal=1.;
    if(paint.g<.09&&paint.r>.7&&wp.y>-.8)
      signal=.22+.78*smoothstep(.51,.93,sin(seconds*3.27+wp.x*.066));
    finish=vec4(paint.rgb*paint.a*signal*(1.-.87*day)*air(d)*fade,1.);
    gl_PointSize=clamp((7.+1377./max(d,1.))*scale*sqrt(bulb),3.,37.);
    mv.xyz*=1.-min(.02,1.32/max(d,1.));
  #else
    finish=paint;
  #endif
  gl_Position=projectionMatrix*mv;
  #ifdef LAMPS
    if(fade<=.0)gl_Position=vec4(2.,0.,0.,1.);
  #endif
}`,I$=j0+`
varying vec4 finish;
varying vec3 wp;
varying float fade;
void main(){
  vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
  vec3 view=cameraPosition-wp;
  float d=length(view);
  float h=wp.y-(${Ds});
  float wetLine=smoothstep(.05,2.1,h);
  vec3 sun=normalize(vec3(-.35,.07+day*.44,-1.));
  float lit=max(0.,dot(n,sun));
  vec3 sky=vec3(.037,.063,.101)+day*vec3(.25,.36,.52)+evening*vec3(.49,.21,.08)+flash*vec3(.51,.67,.87);
  vec3 beam=(day*vec3(1.42,1.21,1.06)+evening*vec3(1.15,.56,.18))*lit;
  vec3 base=finish.rgb;
  float facing=abs(dot(normalize(view),n));
  vec3 snowCap=mix(base,vec3(.79,.84,.90),snow*smoothstep(.55,.86,n.y)*.88);
  vec3 tint=(sky*(.73+.27*n.y)+beam)*snowCap*(.31+.69*wetLine);
  if(finish.a<0.){
    // Mip-filter the repeating cabin windows and the bays in the sheds
    // using the actual footprint of the facade in the camera.
    float x=.46*(wp.x+wp.z);
    float footprint=max(.012,fwidth(x));
    float frame=smoothstep(.11-footprint*.5,.11+footprint*.5,abs(fract(x)-.5));
    frame=mix(frame,.78,smoothstep(.38,.83,footprint));
    vec3 glass=sky*vec3(.21,.36,.46)*(.28+.74*(1.-facing));
    tint=glass+base*frame*(.72-.62*day);
  }else{
    tint+=finish.rgb*finish.a*(1.-day*.84);
    tint+=sky*pow(1.-facing,4.)*(.09+.18*rain);
  }
  if(fade<.999&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=fade)discard;
  gl_FragColor=vec4(mix(haze,tint,air(d)),1.);
}`,y$=`
varying vec4 finish;
void main(){
  vec2 p=gl_PointCoord-.5;
  float r=dot(p,p);
  gl_FragColor=vec4(finish.rgb*(2.67*exp(-122.*r)+.17*exp(-22.*r)),1.);
}`;function $$(){let a=ne(97284),e=new Uint8Array(256*256*4),t=new Float32Array(256*256*3),i=new Float32Array(256),r=new Float32Array(256);for(let f=0;f<256;f++)i[f]=Math.sin(f*Ut/256),r[f]=Math.cos(f*Ut/256);for(let f=0;f<29;f++){let h=Math.floor(5+Math.pow(a(),2)*40),c=.65+1.35*(a()-.5)+(f%4===0?1.44:0),l=Math.round(h*Math.cos(c)),d=Math.round(h*Math.sin(c)),u=Math.floor(a()*256),m=1/Math.sqrt(h);for(let I=0;I<256;I++)for(let M=0;M<256;M++){let p=l*M+d*I+u&255,R=(I*256+M)*3,y=r[p]*m/h;t[R]+=y*l,t[R+1]+=y*d,t[R+2]+=i[p]*m}}let s=f=>Math.min(255,Math.max(0,128+f*53));for(let f=0;f<256*256;f++)e[4*f]=s(t[3*f]),e[4*f+1]=s(t[3*f+1]),e[4*f+2]=s(t[3*f+2]),e[4*f+3]=a()*255;let o=new me(e,256,256);return o.name="Hudson \u2022 wind waves",o.wrapS=o.wrapT=ge,o.magFilter=Xa,o.minFilter=Ie,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var R$=`
uniform mat4 reflected;
varying vec4 mirrorCoord;
varying vec3 wp;
void main(){
  wp=position;
  mirrorCoord=reflected*vec4(wp,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,U$=j0+`
uniform sampler2D waves,panorama;
uniform float live;
varying vec4 mirrorCoord;
varying vec3 wp;
void main(){
  vec3 eye=cameraPosition-wp;
  float d=max(length(eye),.01);
  vec3 v=eye/d;
  // The periods of all three bands divide the route exactly. The current
  // and wind travel independently. Neither restarts on a tile or lap change.
  vec2 p=wp.xz;
  float t=seconds*(1.+.45*storm);
  vec4 swell=texture2D(waves,mat2(3.,1.,-1.,3.)*p/768.+vec2(.003,.007)*t,-.8)-.5;
  vec4 chop=texture2D(waves,p/64.+vec2(-.017,.009)*t,-1.)-.5;
  vec4 fine=texture2D(waves,p.yx/24.+vec2(.013,-.026)*t,-.85)-.5;
  vec2 slope=swell.xy*.70+chop.xy+fine.yx*(.63+.31*rain);
  float turbulence=1.+.15*rain+.37*storm;
  float crest=swell.z*.46+chop.z+fine.z*.47;
  float foam=0.,shadow=0.;
  for(int j=0;j<4;j++){
    vec2 relative=p-boats[j].xz;
    float behind=-relative.y*boats[j].w;
    if(behind< -26.||behind>158.||abs(relative.x)>45.)continue;
    float width=abs(relative.x);
    shadow=max(shadow,(1.-smoothstep(5.,12.,width))*(1.-smoothstep(17.,25.,abs(behind))));
    float stern=max(0.,behind-16.);
    float wave=width-5.1-(behind+17.)*.18-.67*crest;
    float side=exp(-abs(wave)*.77)+.45*exp(-abs(wave+2.1)*.9);
    float trail=exp(-.026*stern)*(1.-smoothstep(4.,12.+stern*.15,width))*smoothstep(13.,22.,behind);
    foam+=smoothstep(-24.,-12.,behind)*(side+trail)*(1.-smoothstep(34.,155.,behind));
  }
  vec3 n=normalize(vec3(slope.x*.176*turbulence,1.,slope.y*.14*turbulence));
  float h=clamp(dot(n,v),0.,1.);
  float fresnel=.023+.977*pow(1.-h,5.);
  vec3 body=vec3(.0016,.005,.009)+vec3(.009,.056,.073)*day+vec3(.07,.025,.018)*evening;
  vec3 reflection=haze*(.58+.39*clamp(.5+crest,.0,1.));
  // Reproject in world space. The shoreline remains fixed to the right
  // buildings even when the mirror is refreshed less often than the view.
  vec2 uv=mirrorCoord.xy/max(.001,mirrorCoord.w)*.5+.5;
  vec2 perp=vec2(-v.z,v.x);
  uv+=vec2(dot(perp,slope)*.012,dot(v.xz,slope)*.145)*turbulence;
  vec2 edge=min(uv,1.-uv);
  float weight=live*smoothstep(.0,.043,min(edge.x,edge.y))*step(.01,mirrorCoord.w);
  if(weight>.001){
    vec3 reflected=texture2D(panorama,uv).rgb;
    reflected=.64*reflected+.18*texture2D(panorama,uv+vec2(0.,.008)).rgb+.18*texture2D(panorama,uv-vec2(0.,.008)).rgb;
    reflection=mix(reflection,reflected,weight);
  }
  vec3 surface=mix(body,reflection*vec3(.60,.69,.75),.16+.68*fresnel);
  surface*=clamp(1.+crest*.36,.7,1.24)*(1.-.68*shadow);
  vec3 sun=normalize(vec3(-.35,.07+day*.44,-1.));
  float spark=max(0.,dot(reflect(-v,n),sun));
  surface+=vec3(1.,.72,.38)*pow(spark,510.)*(day*.75+evening*2.1)*(1.-storm*.93);
  surface+=vec3(.49,.66,.91)*flash*.34;
  vec3 froth=vec3(.058,.094,.132)+day*vec3(.44,.56,.63)+evening*vec3(.34,.16,.09);
  float white=clamp(foam*(.58+crest+.47*fine.w)+storm*smoothstep(.47,.77,crest)*.52,0.,.9);
  surface=mix(surface,froth,white);
  float clarity=air(d);
  gl_FragColor=vec4(mix(haze,surface,clarity),1.);
}`,b$=16,Dc=448,vc=class{group=new ue;mirror=new Se;image=new Be(640,168,{type:He});flip=new Ia().makeScale(1,-1,1);under=new Ia().makeScale(1,-1,1).setPosition(0,Ds*2,0);previous=new F;facing=new Mt;data=Km();position=new re(new Float32Array((Dc+1)*6),3).setUsage(Ve);parameters={haze:{value:new ca},day:{value:0},evening:{value:0},flash:{value:0},snow:{value:0},density:{value:0},rain:{value:0},storm:{value:0},seconds:{value:0},bounce:{value:0},boats:{value:Array.from({length:4},()=>new Pa)},live:{value:0},reflected:{value:new Ia},panorama:{value:this.image.texture},waves:{value:$$()}};registered=!1;station=-1/0;stamp=-1/0;bolt=0;constructor(){this.group.name="Hudson River \u2022 docks, ferries and suspension bridge",this.image.texture.name="Hudson \u2022 planar reflection",this.mirror.matrixAutoUpdate=!1,this.mirror.layers.set(Cc);let a=this.parameters,e=new Ua(this.data.shore,new Ba({uniforms:a,vertexShader:Qm,fragmentShader:I$,side:_a,toneMapped:!1})),t=new nn(this.data.lights,new Ba({uniforms:a,vertexShader:Qm,fragmentShader:y$,defines:{LAMPS:1},transparent:!0,blending:Et,depthWrite:!1,toneMapped:!1})),i=new ee,r=[];for(let o=0;o<2*Dc;o+=2)r.push(o,o+1,o+2,o+2,o+1,o+3);i.setIndex(r),i.setAttribute("position",this.position);let s=new Ua(i,new Ba({uniforms:a,vertexShader:R$,fragmentShader:U$,toneMapped:!1}));e.name="Piers and ferries",t.name="Harbour lights",s.name="Hudson \u2022 ripples and wakes";for(let o of[s,e,t])o.frustumCulled=!1;for(let o of[e,t])o.layers.enable(Cc);s.renderOrder=2,this.group.add(e,t,s)}update(a,e,t){let i=this.parameters,r=ke(a.s);if(this.group.visible=r.kind!=="tunnel"||Math.min(r.within,r.left)<90,!this.group.visible){i.live.value=0;return}i.haze.value.copy(t),i.day.value=e.daylight,i.evening.value=e.sunset,i.flash.value=e.flash,i.snow.value=e.snow,i.density.value=e.fog,i.rain.value=e.rain,i.storm.value=e.storm,i.seconds.value=a.elapsed;let s=Math.round(a.s/128)*128;if(s!==this.station){this.station=s;for(let o=0;o<=Dc;o++){let f=s+(o-.5*Dc)*b$,h=se(f,ve-.7);this.position.setXYZ(2*o,h.x,Ds,h.z),this.position.setXYZ(2*o+1,603,Ds,-f)}this.position.needsUpdate=!0,this.data.stream(s)}for(let[o,f]of i.boats.value.entries()){let h=o<2?1:-1,c=Za/4,l=(o<2?339:1053)+o%2*c*.5-a.elapsed*(o<2?9.6:11.4)*h,d=Oa(l-a.s+c*.5,c)-c*.5+a.s,u=Ds+(.11+.13*e.storm)*Math.sin(a.elapsed*1.41+3.12*o);f.set(o<2?238:354,u,-d,h)}}reflect(a,e,t,i,r,s){let o=this.parameters;if(!this.group.visible||s==="performance"){o.live.value=0;return}if(!this.registered){i.traverse(d=>d.layers.enable(Cc));for(let d of r.children)d instanceof Ua&&d.material instanceof Ba&&d.material.uniforms.horizon&&d.layers.enable(Cc);this.registered=!0}let f=s==="auto"?1/15:s==="ultra"?1/30:1/22,h=o.seconds.value;if(o.live.value&&h>=this.stamp&&h-this.stamp<f&&t.position.distanceToSquared(this.previous)<12&&t.quaternion.angleTo(this.facing)<.09&&Math.abs(this.bolt-o.flash.value)<.23)return;this.previous.copy(t.position),this.facing.copy(t.quaternion),this.stamp=h,this.bolt=o.flash.value;let c=this.mirror;c.matrix.copy(this.under).multiply(t.matrixWorld).multiply(this.flip),c.updateMatrixWorld(!0),c.projectionMatrix.copy(t.projectionMatrix),c.projectionMatrix.elements[0]*=.87,c.projectionMatrix.elements[5]*=2.35,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),o.reflected.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let l=a.getRenderTarget();o.bounce.value=1,a.setRenderTarget(this.image);try{a.render(e,c),o.live.value=1}finally{o.bounce.value=0,a.setRenderTarget(l)}}};var Bs=Math.PI,Oe=-13.6,Tm=0,Gi=1,Ai=2,qo=3,Fm=4,ht=5,Ln=6,ei=7,ct=8,qt=9,k0=10,At=11,N$=12,Sm=13,vs=Za/3,Lo=class{xyz=[];normal=[];uv=[];finish=[];indices=[];points=[];signals=[];face(a,e,t){let i=a[0],r=a[1],s=a[2],o=r[0]-i[0],f=r[1]-i[1],h=r[2]-i[2],c=s[0]-i[0],l=s[1]-i[1],d=s[2]-i[2],u=f*d-h*l,m=h*c-o*d,I=o*l-f*c,M=Math.hypot(u,m,I);if(M<1e-6)return;let p=Math.hypot(u,I),R=p>1e-6?I/p:1,y=p>1e-6?-u/p:0,$=0,U=0,N=i[1],V=i[1],K=this.xyz.length/3;for(let b of a){let J=R*(b[0]-i[0])+y*(b[2]-i[2]);$=Math.min($,J),U=Math.max(U,J),N=Math.min(N,b[1]),V=Math.max(V,b[1])}for(let b of a)this.xyz.push(...b),this.normal.push(u/M,m/M,I/M),this.uv.push(R*(b[0]-i[0])+y*(b[2]-i[2])-$,b[1]-N),this.finish.push(e,t,U-$,V-N);for(let b=1;b<a.length-1;b++)this.indices.push(K,K+b,K+b+1)}light(a,e,t=1){this.points.push(...a),this.signals.push(e,t)}surfaces(){let a=new ee;return a.setAttribute("position",new Aa(this.xyz,3)),a.setAttribute("normal",new Aa(this.normal,3)),a.setAttribute("uv",new Aa(this.uv,2)),a.setAttribute("finish",new Aa(this.finish,4)),a.setIndex(this.indices),a.computeBoundingSphere(),a}lights(){let a=new ee;return a.setAttribute("position",new Aa(this.points,3)),a.setAttribute("signal",new Aa(this.signals,2)),a.computeBoundingSphere(),a}},_0=class{constructor(a,e,t,i,r){this.batch=a;this.x=e;this.s=t;this.id=i;this.sin=Math.sin(r),this.cos=Math.cos(r)}sin;cos;p(a,e,t){return[this.x+a*this.cos+t*this.sin,e,-this.s+t*this.cos-a*this.sin]}rect(a,e,t,i=0,r=0){return[this.p(i-e/2,a,r+t/2),this.p(i+e/2,a,r+t/2),this.p(i+e/2,a,r-t/2),this.p(i-e/2,a,r-t/2)]}ring(a,e,t,i=0,r=0){return Array.from({length:t},(s,o)=>this.p(i+e*Math.sin(o*Ut/t),a,r+e*Math.cos(o*Ut/t)))}shell(a,e,t,i=ei){for(let r=0;r<a.length;r++){let s=(r+1)%a.length;this.batch.face([a[r],a[s],e[s],e[r]],t,this.id)}i>=0&&this.batch.face(e,i,this.id)}box(a,e,t,i,r,s=0,o=0){this.shell(this.rect(a,t,i,s,o),this.rect(e,t,i,s,o),r)}drum(a,e,t,i,r,s=12,o=0,f=0){let h=this.ring(a,t,s,o,f);if(i<1e-5){let c=this.p(o,e,f);for(let l=0;l<s;l++)this.batch.face([h[l],h[(l+1)%s],c],r,this.id)}else this.shell(h,this.ring(e,i,s,o,f),r)}beacon(a,e=0,t=0,i=1){this.batch.light(this.p(e,a+1,t),.05+this.id*5,i)}};function E$(n){n.box(Oe,58,76,76,At),n.box(58,61,76,76,qt);let a=n.rect(61,76,76),e=n.ring(388,38,4);for(let t=0;t<4;t++){let i=(t+1)%4;n.batch.face([a[t],a[i],e[t]],Fm,n.id),n.batch.face([a[i],e[i],e[t]],Fm,n.id)}n.shell(e,n.ring(396,38,4),qt),n.drum(396,401,26,26,ei,20),n.drum(401,403,28,28,k0,20);for(let t=0;t<12;t++)n.box(403,412,1.2,1.2,At,24*Math.cos(t*Bs/6),24*Math.sin(t*Bs/6));n.drum(411,413,26,26,qt,20),n.drum(413,435,5.1,3.9,At),n.drum(435,455,3.9,3.4,qt),n.drum(455,476,3.4,2.3,k0),n.drum(476,489,2.3,1.9,qt),n.drum(489,496,1.9,1.2,At),n.beacon(496,0,0,1.34)}function Bc(n,a,e){let t=e===2?66:58;if(n.box(Oe,a-48,t+14,t+16,qo),n.box(a-48,a-20,t+5,t+8,Gi),n.box(a-20,a-3,t,t,qo),n.box(a-3,a,t+2,t+2,ct),e===0)n.shell(n.rect(a,t,t),n.rect(a+13,33,33),Ln,Ln);else if(e===1)for(let i=0;i<5;i++){let r=i*Bs/10,s=r+Bs/10;n.drum(a+17*Math.sin(r),a+17*Math.sin(s),t*.49*Math.cos(r),t*.49*Math.cos(s),Ln,16)}else if(e===2)n.shell(n.rect(a,t,t),n.rect(a+28,1,1),Ln);else for(let i=0;i<5;i++)n.box(a+i*4,a+i*4+4,t-i*10,t-i*10,Ln);n.beacon(a,0,t*.5,.73)}function J$(n){n.box(Oe,38,132,78,ht),n.box(38,88,106,70,ht),n.box(88,126,92,66,ht),n.box(126,250,77,59,ht);for(let a of[-1,1])n.box(126,225,16,42,ht,a*46),n.box(126,244,52,6,ht,0,a*32),n.box(250,281,10,32,ht,a*36);n.box(250,281,62,50,ht),n.box(281,286,63,51,ct),n.box(286,306,52,42,ht),n.box(306,312,52,42,ct),n.box(312,318,42,33,At),n.box(318,322,45,36,ct),n.drum(322,338,17,13,ct),n.drum(338,365,12,9,ei);for(let a=0;a<8;a++)n.box(334,364,3.4,3.4,ct,11*Math.cos(a*Bs/4),11*Math.sin(a*Bs/4));n.drum(365,370,11,12,ct),n.drum(370,377,12,10,At),n.drum(377,382,10,8,ct),n.drum(382,400,5.1,3.4,ei),n.drum(400,422,3.4,2.4,ct),n.drum(422,443,2.4,1.3,At),n.beacon(444,0,0,1.3)}function P$(n){n.box(Oe,68,94,72,Gi),n.box(68,136,76,67,ht),n.box(136,202,62,57,ht),n.box(202,223,55,55,ht),n.box(223,225,56,56,ct);for(let a=0;a<7;a++){let e=54-7*a,t=225+10*a,i=13-a;for(let r=0;r<4;r++){let s=(f,h)=>{let c=t+h,l=f*e*.5;return r===0?n.p(l,c,e*.5):r===1?n.p(e*.5,c,-l):r===2?n.p(-l,c,-e*.5):n.p(-e*.5,c,l)},o=f=>4+(11-a*.73)*Math.sqrt(Math.max(0,1-f*f));for(let f=0;f<i;f++){let h=f/i*2-1,c=(f+1)/i*2-1,l=(h+c)/2,d=s(h,o(h)-2),u=s(c,o(c)-2),m=s(l,o(l)-9);n.batch.face([s(h,-10),s(c,-10),u,m],ei,n.id),n.batch.face([s(h,-10),m,d],ei,n.id),n.batch.face([m,u,d],f%2?qt:ct,n.id),n.batch.face([d,u,s(c,o(c)),s(h,o(h))],ct,n.id)}}}n.drum(284,297,5,2.7,ei),n.drum(297,319,2.7,.72,qt),n.beacon(319)}function gm(n,a,e){let t=e?84:71,i=n.rect(a,t*.76,t*.78,9,-6);i[0][1]-=37,i[3][1]-=37;let r=i.map(([s,o,f])=>[s,o-5,f]);if(n.shell(n.rect(Oe,t,t),r,Ai,-1),n.shell(r,i,qt),e){let s=[n.p(22,335,25),n.p(57,335,43),n.p(34,335,-4)],o=[n.p(22,325,25),n.p(39.5,325,34),n.p(28,325,10.5)];n.shell(o,s,At),n.shell(s,s.map(([f,h,c])=>[f,h+2,c]),ct),n.batch.face(o.slice().reverse(),ei,n.id)}n.beacon(a,36,20)}function V$(n){n.box(Oe,106,76,84,Gi),n.box(106,116,63,68,ht),n.box(116,180,46,47,ht),n.box(180,189,45,46,Gi),n.box(189,194,45,46,ct),n.box(194,200,39,39,ht);for(let a of[-21,21])for(let e of[-21,21])n.box(116,188,5,5,Gi,a,e),n.box(188,196,5,5,ct,a,e),n.drum(196,208,3.9,0,Ln,4,a,e);n.shell(n.rect(200,38,38),n.rect(228,12,12),Ln),n.box(228,232,13,13,ct),n.drum(232,239,8,0,Ln,4),n.beacon(239)}function K$(n){for(let[a,e,t]of[[1,1,304],[-1,1,326],[-1,-1,351],[1,-1,388]]){let i=n.rect(Oe,48,48,a*24,e*24),r=n.rect(t,24,24,a*12,e*12),s=n.rect(t-14,25,25,a*12.5,e*12.5);n.shell(i,s,Ai,-1),n.shell(s,r,qt)}n.drum(388,425,3.3,1.2,At,6,15,-15),n.beacon(426,15,-15,1.17)}function Q$(n){n.box(Oe,28,87,84,Gi);for(let a=0;a<7;a++){let e=a%2?6:-6,t=a%3===1?5:-5,i=28+27*a;n.box(i,i+25,49,55,qo,e,t),n.box(i+25,i+27,49,55,At,e,t)}n.box(217,222,34,37,ei),n.beacon(222)}function Hm(n,a){a?(n.box(Oe,60,70,82,Gi),n.box(60,198,44,66,ht),n.box(198,227,39,52,ht),n.box(227,258,34,42,ht),n.box(258,264,34,42,ct),n.box(264,271,29,33,ei),n.beacon(272)):(n.box(Oe,45,105,98,Gi),n.box(45,176,75,68,Ai),n.box(176,204,67,62,Ai),n.box(204,214,67,62,At),n.box(214,217,67,62,qt),n.box(217,224,59,56,ei),n.box(224,238,42,30,At),n.box(238,241,42,30,qt),n.beacon(242))}function T$(n,a,e,t,i){let r=i(),s=r<(t>95?.17:.44)?Tm:r<.55?Gi:r<.84?Ai:qo,o=Oe;if(t>57&&i()<.64){let l=t>125&&i()<.74?2:1;for(let d=0;d<l;d++){let u=t*(.53+.16*d+.1*i());n.box(o,u,a,e,s),a*=.74+.17*i(),e*=.72+.22*i(),o=u}}n.box(o,t,a,e,s),t>90&&i()<.19&&n.box(t,t+2.5,a,e,i()<.35?k0:s<2?ct:qt);let h=3+Math.min(t*.12,14)*i(),c=t+h;if(n.box(t,c,a*(.21+.35*i()),e*(.24+.28*i()),ei,a*(i()-.5)*.34,e*(i()-.5)*.34),s===Tm&&i()<.31&&a>28&&(n.drum(t,t+7,3,3,qo,7,a*.31,e*.31),n.drum(t+7,t+9,3.3,.15,ei,7,a*.31,e*.31)),t>85&&i()<.24){let l=c+9+t*i()*.17;n.drum(c,l,1.4,.45,At,5),n.beacon(l,0,0,.7+i()*.18)}else t>107&&i()<.49&&n.beacon(c,0,0,.76)}function wm(n){let a=n*Ut/Za;return 531+13*Math.sin(a*7)+8*Math.cos(a*17)+5*Math.sin(a*36)}function F$(n,a){for(let e=a;e<a+vs;e+=64){let t=wm(e),i=wm(e+64),r=[t,Oe,-e],s=[i,Oe,-e-64];n.face([[i,-19,-e-64],[t,-19,-e],r,s],N$,.5),n.face([r,[1600,Oe,-e],[1600,Oe,-e-64],s],Sm,.5);for(let h=0;h<2;h++){let c=(h+.5)*.5;n.light([de(t,i,c)-1,Oe+1.5,-e-64*c],-1,.96)}let o=Ji(e)-90,f=Ji(e+64)-90;n.face([[-1600,Oe,-e],[o,Oe,-e],[f,Oe,-e-64],[-1600,Oe,-e-64]],Sm,.5)}}function Cm(n,a){return Math.abs(Oa(n-a+Za/2,Za)-Za/2)}function S$(n,a,e){let t=Za;for(let i of a)t=Math.min(t,Cm(n,i));return Math.exp(-((t/e)**2))}function Dm(){let n=[new Lo,new Lo,new Lo],a=ne(7449172),e=(f,h,c=.19)=>new _0(n[Math.floor(h/vs)],f,h,a(),c),t=[];function i(f,h,c,l,d=.19){return t.push({x:f,s:h,w:c,d:l}),e(f,h,d)}for(let f of[1780,11136]){let h=f===1780;E$(i(h?-147:-146,f,98,98,h?.31:-.44)),Bc(i(h?-103:-132,f-310,98,98),107,0),Bc(i(h?-210:-250,f-229,97,96),151,1),Bc(i(h?-290:-336,f-84,101,99),183,2),Bc(i(h?-128:-131,f+252,96,97),128,3);let c=i(-268,f+188,103,105,.03);c.box(Oe,177,79,79,Ai),c.box(177,258,58,79,Ai,-10),c.box(258,261,58,79,qt,-10);let l=i(-399,f+319,100,119,.015);l.box(Oe,91,87,92,Gi),l.box(91,247,69,80,Ai),l.box(247,289,51,71,Ai),l.box(289,294,51,71,At),l.beacon(294)}V$(i(-240,1276,97,103,-.31)),J$(i(-170,6480,155,115,.19)),P$(i(-461,6467,120,114,-.29)),K$(i(-453,6992,125,125,.24)),gm(i(-217,8140,124,123,.34),391,!0),gm(i(-355,7990,112,114,-.32),271,!1);let r=i(-312,8430,110,110,.18);r.drum(Oe,291,52,43,Ai,18),r.drum(291,295,43,43,qt,18);for(let f of[1924,5510,9074])Hm(i(623,f,135,132,.24),!1),Hm(i(758,f+395,105,123,-.15),!0),Q$(i(624,f-355,111,119,.13));let s=[1630,3310,6320,8010,11150],o=[1985,5690,9180];for(let f=0;f<7;f++)for(let h=0;h<128;h++)for(let c of[!1,!0]){let l=h*96+48+(a()-.5)*19,d=S$(l,c?o:s,c?660:575);if(a()>(c?.56:.71)+d*.25)continue;let u=(c?605+f*102:-174-f*102)+(a()-.5)*24,m=35+34*a(),I=33+34*a();if(t.some(y=>Cm(y.s,l)<(y.d+I)/2+10&&Math.abs(u-y.x)<(y.w+m)/2+10))continue;let M=14+34*a(),p=M+(.24+.76*d)*Math.pow(a(),1.6)*(c?170:214);f===0&&(p=M+Math.pow(a(),2)*d*(c?74:49)),f===1&&(p*=.7),!c&&l<1020&&(p=Math.min(p,35+l*(f>1?.124:.062)));let R=(c?-.23:.19)+.12*Math.sin(l*.002)+(a()-.5)*.2;T$(e(u,l,R),m,I,p,a)}return n.map((f,h)=>(F$(f,h*vs),{surfaces:f.surfaces(),lights:f.lights(),station:(h+.5)*vs}))}function g$(){let n=ne(643531),a=1024,e=a/8,t=new Uint8Array(a*a*4);for(let r=0;r<e;r++){let s=n(),o=n(),f=.54+.46*n(),h=0,c=!1,l=0;for(let d=0;d<e;d++){h--<=0&&(h=Math.floor(Math.pow(n(),2)*6),c=n()<.055+.62*s*s,l=n()<o?.76+n()*.24:n()*.16);let m=c&&n()>.12?(.46+.54*n())*f:0,I=n()<.24?2+Math.floor(n()*4):6,M=.36+.59*n();for(let p=0;p<8;p++)for(let R=0;R<8;R++){let y=((r*8+p)*a+d*8+R)*4,$=p===0||p===7?0:R===0?.14:R===4?.48:1,U=$*(p>I?.13:p===1?.56:p===6?.73:1);t[y]=U*m*l*255,t[y+1]=U*m*(1-l)*255,t[y+2]=255*M*(.68+$*.24+p*.01),t[y+3]=255*$}}}let i=new me(t,a,a);return i.name="Manhattan \u2022 offices at night",i.wrapS=i.wrapT=ge,i.minFilter=Ie,i.magFilter=Xa,i.generateMipmaps=!0,i.needsUpdate=!0,i}var vm=`
uniform float day,evening,flash,snow,density;
uniform vec3 haze;
float reach(float d,float y) {
  // The river haze is concentrated near the water. Architectural crowns remain
  // distinct above it, even in a downpour.
  float extinction=.00024+.115*density+.24*max(0.,density-.0045);
  extinction*=1.-(.42*day+.16*evening)*(1.-smoothstep(.004,.011,density));
  return exp(-d*extinction*(1.-.33*smoothstep(-5.,210.,y)));
}
float edge(float d) {return 1.-smoothstep(2480.,3110.,d);}
`,H$=`
attribute vec4 finish;
varying vec3 world,facet;
varying vec2 wall;
varying vec4 material;
void main(){
  world=(modelMatrix*vec4(position,1.)).xyz;
  facet=normal;
  wall=uv;
  material=finish;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,w$=vm+`
uniform sampler2D floors;
varying vec3 world,facet;
varying vec2 wall;
varying vec4 material;
float band(float x,float width,float aa) {
  return clamp((width-abs(x))/max(.015,aa)+.5,0.,1.);
}
void main(){
  vec3 eye=cameraPosition-world;
  float d=max(length(eye),.01);
  vec3 n=normalize(facet),v=eye/d;
  float kind=material.x,seed=material.y;
  float z=world.y,top=material.w-wall.y;
  float high=smoothstep(0.,285.,z);
  float side=clamp(dot(v,n),.0,1.);
  float dark=1.-day;
  float glass=step(1.5,kind)*(1.-step(4.5,kind));
  float deco=step(4.5,kind);
  vec2 pixel=max(fwidth(wall),vec2(.08));
  vec2 sash=vec2(3.2+1.54*seed+glass*.83-deco*.69,3.45+.31*seed+glass*.86);
  vec2 uv=(wall/sash+floor(vec2(349.,571.)*seed))/128.;
  vec4 room=texture2D(floors,uv,-.19);
  // Blend the last few blocks into the real sky, including the sun and clouds
  // behind them. Screen-space coverage avoids a visible opaque clipping wall.
  if(d>2480.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=edge(d)) discard;
  vec3 sun=normalize(vec3(-.35,.07+day*.44,-1.));
  vec3 ref=reflect(-v,n);
  float skyDot=max(.0,dot(sun,ref));
  float moon=max(.0,dot(n,vec3(.68,.36,.63)));
  float light=max(.0,dot(n,sun));
  vec3 amber=vec3(1.,.43,.144)*evening;
  vec3 blue=vec3(.105,.195,.32);
  vec3 lightSky=vec3(.013,.023,.047)+day*vec3(.154,.324,.564);
  vec3 sky=lightSky*(.28+.49*high+.41*moon)+amber*(.11+.12*moon+.25*high);
  vec3 incident=vec3(.042,.065,.099)+vec3(.018,.039,.064)*moon+
    day*(vec3(.29,.36,.52)+light*vec3(1.38,1.21,1.09))+
    amber*(.23+1.27*light)+vec3(.69,.83,1.)*flash;
  vec3 tint=mix(vec3(.334,.187,.109),vec3(.192,.20,.211),seed);
  if(kind>.5) tint=mix(vec3(.61,.53,.427),vec3(.247,.276,.311),seed);
  if(glass>.5) tint=kind>2.5&&kind<3.5?vec3(.19,.133,.097):blue*vec3(.56,.63,.65);
  float facing=pow(1.-side,4.);
  float shine=(.18+.52*glass+.47*facing)*(.51+.49*room.b);
  vec3 reflection=sky*shine;
  reflection+=vec3(1.,.63,.365)*pow(skyDot,26.)*(.32*day+.92*evening)*shine;
  vec3 color=tint*incident;
  if(kind<5.5){
    float pore=mix(room.a,.94,glass*.58);
    color=mix(color,color*.13+reflection,pore);
    float home=(1.-glass)*(.53+.35*seed);
    vec3 bulb=vec3(1.,.568,.24);
    vec3 tubes=mix(vec3(.43,.74,1.),vec3(1.,.833,.563),home);
    vec3 lamp=bulb*room.r+tubes*room.g;
    float occupancy=.6+.74*fract(seed*41.);
    float emission=(1.04-.84*day)*(.72+.43*glass);
    if(kind>3.5&&kind<4.5){
      // Planar glass facets mirror different bands of sky. The mechanical
      // louvers and tapering corners on the crown stay legible at a distance.
      float louver=step(343.,z);
      float slot=band(fract(z/4.)-.5,.14,pixel.y*.25);
      float broad=step(67.,material.z);
      float halfWidth=.5*material.z*mix(wall.y/material.w,1.-wall.y/material.w,broad);
      float seam=band(halfWidth-abs(wall.x-.5*material.z),.96,pixel.x+.12*pixel.y);
      color=mix(color*.54,color+sky*.089,broad)+vec3(.02,.047,.066)*high*dark*mix(.084,.62,broad);
      color=mix(color,sky*(.25+.46*slot)+dark*vec3(.002,.012,.044),louver);
      color+=vec3(.224,.437,.606)*seam*(.67+.33*day);
      emission*=1.35*(1.-louver*.95);
      occupancy=1.;
    }
    if(kind>4.5){
      float pier=band(fract(wall.x/5.35)-.5,.098,pixel.x/5.35);
      color=mix(color,incident*vec3(.48,.42,.34),pier*.88);
      emission*=1.-pier*.89;
    }
    color+=lamp*occupancy*emission;
    color*=.68+.32*smoothstep(-12.,52.,z);
    float cornice=band(top,.82,pixel.y);
    color+=cornice*incident*vec3(.136,.151,.178);
  }else if(kind<7.5){
    if(kind<6.5){
      color=incident*vec3(.10,.36,.289)+vec3(.016,.083,.067)*dark*(.5+.5*moon);
    }else color=incident*vec3(.154,.17,.185)+reflection*.22;
    color+=vec3(.78,.858,.96)*snow*smoothstep(.44,.96,n.y)*(.06+day);
  }else if(kind<10.5){
    // The floodlit upper stories have falloff across stone and brushed metal.
    vec3 lamp=kind<8.5?vec3(1.,.752,.482):kind<9.5?vec3(.52,.785,1.):vec3(.052,.229,1.);
    float falloff=1.-.55*smoothstep(0.,1.,wall.y/max(.05,material.w));
    float flutes=1.-.27*band(fract(wall.x/4.55)-.5,.1,pixel.x/4.55);
    color=lamp*falloff*flutes*(.55+.74*side)*(.9-.46*day)+reflection*.27;
  }else if(kind<11.5){
    color=incident*vec3(.22,.25,.275)+reflection*.37;
  }else {
    color=incident*vec3(.08,.093,.105);
    if(kind<12.5) color+=vec3(.11,.048,.01)*exp(-top)*dark;
  }
  float h=max(.0,-v.y);
  vec3 highSky=vec3(.0028,.0063,.017)+vec3(.098,.269,.666)*day+vec3(.036,.031,.103)*evening;
  vec3 horizon=mix(haze,highSky,(1.-exp(-4.5*h))*smoothstep(.0,.14,h)*.8);
  gl_FragColor=vec4(mix(horizon,color,reach(d,z)),1.);
}`,C$=vm+`
attribute vec2 signal;
uniform float elapsed;
varying vec3 power;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  float d=max(1.,length(mv.xyz));
  bool shore=signal.x<0.;
  float beat=.19+.81*smoothstep(.56,.93,cos(signal.x+elapsed*2.93));
  vec3 lamp=shore?vec3(1.,.516,.172)*.8:vec3(1.,.027,.006)*beat*2.1;
  power=lamp*(1.-.86*day)*reach(d,position.y)*edge(d);
  gl_PointSize=clamp((7.+4300./d)*signal.y,3.,28.);
  gl_Position=projectionMatrix*mv;
}`,D$=`
varying vec3 power;
void main(){
  vec2 v=gl_PointCoord-.5;
  float s=dot(v,v);
  gl_FragColor=vec4(power*(exp(-118.*s)*1.9+.134*exp(-17.*s)),1.);
}`,Lc=class{group=new ue;sectors;params={day:{value:0},evening:{value:0},flash:{value:0},snow:{value:0},density:{value:0},elapsed:{value:0},haze:{value:new ca},floors:{value:g$()}};constructor(){let a=new Ba({uniforms:this.params,vertexShader:H$,fragmentShader:w$,toneMapped:!1}),e=new Ba({uniforms:this.params,vertexShader:C$,fragmentShader:D$,toneMapped:!1,transparent:!0,depthWrite:!1,blending:Et});this.group.name="Hudson \u2022 Manhattan and Jersey City",this.sectors=Dm().map(({station:t,surfaces:i,lights:r})=>{let s=new ue;return s.add(new Ua(i,a),new nn(r,e)),this.group.add(s),{station:t,group:s}})}update(a,e,t){let i=this.params;i.haze.value.copy(t),i.day.value=e.daylight,i.evening.value=e.sunset,i.flash.value=e.flash,i.snow.value=e.snow,i.density.value=e.fog,i.elapsed.value=a.elapsed;for(let{station:r,group:s}of this.sectors)s.position.z=-Math.round((a.s-r)/Za)*Za,s.visible=Math.abs(a.s+s.position.z-r)<vs*.5+3320}};function Bm(){let e=new Uint8ClampedArray(10485760),t=0,i=0,r=0,s=ne(97498);function o(u){t=u%8*256,r=u<8?512:256,i=u<8?0:u<16?512:u<24?768:1024}function f(u,m,I,M,p,R,y=0){let $=Math.max(4,Math.floor(u-I)),U=Math.min(251,Math.ceil(u+I)),N=Math.max(4,Math.floor(m-M)),V=Math.min(r-5,Math.ceil(m+M));for(let K=N;K<V;K++){let b=Math.sqrt(Math.max(0,1-((K+.5-m)/M)**2))*I,J=Math.max($,Math.round(u-b)),T=Math.min(U,Math.round(u+b)),w=k((K-m)/M+.54),C=((K+i)*2048+J+t)*4;for(let L=J;L<T;L++,C+=4)e[C]=p*(.65+.35*w),e[C+1]=R*(.16+.84*w),e[C+2]=y,e[C+3]=255}}function h(u,m,I,M,p,R,y,$=0,U=0){let N=Math.max(1,Math.round(Math.hypot(u-I,m-M)/Math.max(.73,p*.72)));for(let V=0;V<=N;V++){let K=V/N,b=Math.max(.64,p*(1-U*K));f(u+(I-u)*K,m+(M-m)*K,b,b,R,y,$)}}function c(u,m,I,M,p,R){let y=Math.ceil(I*M*.42)+19;for(let $=0;$<y;$++){let U=s()*Math.PI*2,N=Math.sqrt(s()),V=u+I*N*Math.cos(U),K=m+M*N*Math.sin(U),b=(K-m)/M;f(V,K,.66+s()*1.72,.67+s()*1.57,p*(.52+.62*s()+.34*b),235*k((b+.64)*.69+s()*.37)),!R&&$%2===0&&h(V,K,V+(s()-.5)*4,K+2+s()*3,.68,p*1.21,158)}}function l(u){let m=u===2,I=u===1,M=(s()-.5)*(m?32:15),p=y=>128+M*y+Math.sin(y*8)*3.2*y;for(let y=0;y<20;y++){let $=y/20;h(p($),$*478,p($+.05),($+.05)*478,(m?3.1:4.8)*(1-$)+.5,100+68*s(),37,m?255:137)}let R=I?19:m?26:47;for(let y=0;y<R;y++){let $=y/R,U=m?.25+$*.71:I?.43+$*.5:.118+$*.85,N=465*U+(s()-.5)*20,V=p(U),K=y%2===0?1:-1,b=I||m?.21+.79*Math.pow(Math.sin(Math.PI*$),.63):(1-.92*$)**.6,J=K*(78+30*s())*b*(.17+.89*s()**.5),w=N+(m?65:I?36:18)*(.84+.6*s())*(1-$*.7)-(I||m?0:19*(1-$)),C=74+54*U+38*s(),L=V,A=N;for(let q=1;q<=10;q++){let j=q/10,v=V+J*j+2*s(),X=N+(w-N)*j+(I?16:m?-14:-10)*Math.sin(Math.PI*j);if(h(L,A,v,X,1.82-j,97,123,m?243:159),L=v,A=X,!(I&&q<1+6*s()||m&&q<1+5*s()))for(let ia=0;ia<2;ia++){let la=v+(s()-.33)*J*.28,Va=X+(ia?1:-1)*(m?28:I?19:13)*s();h(v,X,la,Va,.89,91,110,m?140:19),m?(h(la,Va,la+K*3,Va-24,.76,112,71,104),c(la,Va-8,6+7*s(),12+10*s(),C*.95,!0)):I?c(la,Va,11+s()*13,8+10*s(),C,!1):c(la,Va-1,5+3*s(),4+4*s(),C,!1)}}}for(let y=0;y<(I?15:m?9:4);y++)c(p(1)+(s()-.5)*(I?99:m?55:17),445+s()*28,I?16:9,12,184,m)}for(let u=0;u<8;u++)o(u),l(u<3?0:u<6?1:2);for(let u=8;u<16;u++){o(u);let m=u>=13,I=u>=11&&u<13,M=$=>134+Math.sin(Math.PI*$)*(s()*5+(I?9:-22))+$*4,p=m?20:I?18:27,R=4,y=130;for(let $=1;$<=p;$++){let U=$/p,N=5+228*U,V=M(U);if(h(R,y,N,V,2.95-2.28*U,90+60*U,172,m?251:169),R=N,y=V,U<(I?.27:.045))continue;let K=(16+75*Math.sin(Math.PI*U)**.58)*(.61+.58*s()),b=m?s()<.74?-1:1:I?s()<.24?-1:1:s()<.73?-1:1,J=N,T=V;for(let w=1;w<=7;w++){let C=w/7,L=N+C*(11+31*s())*(1-U*.64),A=V+b*C*K*(.6+.32*s())-(m?0:8)*Math.sin(Math.PI*C);h(J,T,L,A,1.21-.68*C,106,126,m?143:91),J=L,T=A;let q=92+24*b+34*s()+42*U;if(m||I)c(J,T,3+7*s(),4+s()*7,q,m);else for(let j=0;j<9;j++){let v=J+(s()-.41)*14,X=T+s()*7-4;h(v,X,v+8*s()-3,X+b*(4+10*s()),.53+s()*.44,q*(.46+s()*.76),104+s()*144)}}}c(231,138,7,9,176,m)}for(let u=16;u<24;u++)if(o(u),u<20)for(let m=0;m<53;m++){let I=92+68*s(),M=(s()-.5)*165,p=24+(1-Math.abs(M)/151)*(49+s()*148),R=I,y=4;for(let $=1;$<=9;$++){let U=I+M*($/9)**1.13,N=5+p*($/9)**.73;h(R,y,U,N,2.4-$*.16,100,97,154),R=U,y=N,$>1&&c(U+(s()-.5)*28,N-2,6+s()*13,5+8*s(),70+63*$/9+48*s(),!0)}}else for(let m=0;m<202;m++){let I=65+s()*126,M=(I-128)*s()*.78,p=35+s()*166,R=60+s()*141;h(I,5,I+M*.3,p*.6,.99+s()*1.3,R*.71,42),h(I+M*.3,p*.6,I+M,p,1.17,R,74,0,1),m%6===0&&h(I+M*.8,p*.87,I+M*1.17,p*1.11,2.37,R*1.12,150,0,.7)}for(let u=24;u<32;u++){o(u);let m=[],I=108+42*s();for(let M=0;M<10;M++){let p=2.48*M+s()*.42,R=43+s()*52,y=128+R*Math.cos(p),$=131+R*Math.sin(p),U=(I+y)*.5+24*s()-12;h(I,43,U,74,.98,74,51,242),h(U,74,y,$,.78,102,83,211,.38);for(let N=0;N<6;N++){let V=s()*6.28,K=s()*39,b=y+K*Math.cos(V),J=$+K*Math.sin(V);h(y,$,b,J,.65,87,104,187),m.push([b,J,10+s()*19,11+s()*12,69+J*.29+37*s()])}}m.sort((M,p)=>M[1]-p[1]);for(let[M,p,R,y,$]of m){c(M,p,R*.84,y*.86,$,!0);for(let U=0;U<33;U++){let N=s()*6.28,V=Math.sqrt(s()),K=M+R*V*Math.cos(N),b=p+y*V*Math.sin(N),J=(b-p)/y;f(K,b,.66+s()*2.8,.74+s()*1.84,$*(.72+.87*s()+.2*J),248*k(.51+.43*J+s()*.34))}}for(let M=0;M<256;M++)for(let p=0;p<256;p++){let R=(p-127.5)/124,y=(M-127.5)/124,$=R*R+y*y,U=((M+i)*2048+p+t)*4,N=k((1.02-$)*4+.14*Math.sin(p*.26)*Math.cos(M*.18));for(let V=0;V<4;V++)e[U+V]*=N}}let d=new me(new Uint8Array(e.buffer),2048,1280,Fe);return d.minFilter=Ie,d.magFilter=Xa,d.generateMipmaps=!0,d.needsUpdate=!0,d.name="Pine, birch, spruce, heath and elm",d}var Ls=class{position=[];uv=[];face=[];character=[];point(a,e,t,i,r,s,o,f,h){this.position.push(a,e,t),this.uv.push(i,r),this.character.push(s,o,f,h)}quad(){let a=this.position.length/3-4;this.face.push(a,a+1,a+2,a+2,a+3,a)}},Tr=0,Fr=1,yn=2,ci=3,xi=4,Gt=5;function Lm(n){let a=new Ls,e=ne(8712+n*8),t=n===Fr,i=n===yn,r=t?.0107:i?.008:.011,s=i?.036:t?.017:.006,o=m=>[Math.sin(m*7.2)*m*s*.5+s*m,Math.cos(m*6.4)*m*s*.59],f=6,h=[0,.036,.24,.5,.68,.85,1];for(let m=0;m<h.length;m++){let I=h[m],M=r*(m===0?1.69:1)*(1-I*.96),[p,R]=o(I);for(let y=0;y<=f;y++){let $=Ut*y/f;if(a.point(p+Math.cos($)*M,I,R+Math.sin($)*M,y/f,I,-1,.65+.35*I,$,0),m<h.length-1&&y<f){let U=m*(f+1)+y;a.face.push(U,U+1,U+f+1,U+f+1,U+1,U+f+2)}}}let c=i?36:t?28:47,l=i?.22:t?.41:.095,d=m=>l+m*(1-l),u=-7;for(let m=u;m<=c;m++){let I=m/c,M=m<0?l*(.47+.52*e()):d(I)+(e()-.5)*.035,p=m*2.39+e()*.79,R=Math.cos(p),y=Math.sin(p),[$,U]=o(M),N=m<0?.016+e()*.036:t?(.054+.139*Math.sin(Math.PI*I))*(.56+.56*e()):i?(.067+.151*Math.sin(Math.PI*I))*(.56+.72*e()):(.021+.19*(1-I)**.61)*(.5+.75*e()),V=(m<0?-.4+e():t?-.15+e()*.69:i?-.08+.95*e():-.19+I*.47+e()*.36)*N,K=.6+e()*.43,b=m<0?.0017:i?.0023:.0027,J=m<0?.01:0,T=m<0?1:.85;for(let[A,q]of[[0,-1],[1,-1],[1,1],[0,1]]){let j=(1-.71*A)*b*q;a.point($+A*N*R*T-j*y*.56,M+A*(V*T+J)+j,U+A*N*y*T+j*R*.56,A,q*.5+.5,-2,K,p,A*.17)}if(a.quad(),m<0)continue;let w=(i?1.23:t?1.12:.91)*N,C=.77+e()*.4,L=(i?13:t?11:8)+Math.floor(e()*(t?2:3));for(let A=0;A<2;A++){let q=A===0?-.23+.49*e():Math.PI*.37+e()*.48;for(let[j,v]of[[0,-1],[1,-1],[1,1],[0,1]]){let X=w*v*.5*C,ia=X*Math.sin(q),la=j*1.075;a.point($+R*la*N-ia*y,M+V*la+Math.cos(q)*X,U+y*la*N+ia*R,j,.5+v*.5,L,(.49+j*.52)*K,p,j)}a.quad()}}return a}function qm(n){let a=new Ls;if(n===ci){let e=[1,1,1,.95];for(let t=0;t<3;t++){for(let[i,r]of[[-1,0],[1,0],[1,1],[-1,1]]){let s=(t+r)/3;a.point(i*e[t+r],s,0,i*e[t+r]*.5+.5,s,32,.65+s*.33,i*.8,s*.26)}a.quad()}}else for(let e=0;e<2;e++){let t=e?1:0,i=e?0:1;for(let[r,s]of[[-1,0],[1,0],[1,1],[-1,1]])a.point(r*t,s,r*i,r*.5+.5,s,32,s*.55+.53,r*.8,s);a.quad()}return a}function Am(){let n=new Ls,a=ne(495271),e=([c,l,d],u,m,I)=>[c+Math.cos(u)*m,l+I,d+Math.sin(u)*m];function t(c,l,d,u,m=4){let I=n.position.length/3;for(let M=0;M<=m;M++){let p=Ut*M/m,R=e(c,p,d,0),y=e(l,p,u,0);n.point(...R,M/m,c[1],-1,.58+c[1]*.43,p,c[1]*c[1]*.38),n.point(...y,M/m,l[1],-1,.58+l[1]*.43,p,l[1]*l[1]*.38);let $=I+M*2;M<m&&n.face.push($,$+1,$+2,$+2,$+1,$+3)}}function i(c,l,d){let u=.61+c[1]*.48+a()*.16;for(let m=0;m<2;m++){let I=l+m*1.43+a()*.48,M=Math.cos(I),p=Math.sin(I),R=m?.38+a()*.43:.74+a()*.25,y=a()*1.86-.93,$=Math.cos(y),U=Math.sin(y),N=24+Math.floor(a()*8),V=n.position.length/3;for(let[K,b]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){let J=(K*$-b*U)*d*.469,T=(K*U+b*$)*d*.453,w=K===0?d*.24:0,C=T*Math.sqrt(1-R*R)+w*.56;n.point(c[0]+M*J-p*C,c[1]+T*R+w*.61,c[2]+p*J+M*C,K*.5+.5,b*.5+.5,N,u*(.89+T*.72),I,.58+.4*b)}for(let K=0;K<4;K++)n.face.push(V+4,V+K,V+(K+1)%4)}}let r=[0,0,0],s=[-.003,.052,.004],o=[.011,.242,.003],f=[.006,.47,.024],h=[.031,.846,.012];t(r,s,.034,.021,7),t(s,o,.021,.0176,7),t(o,f,.0176,.012,7),t(f,h,.012,.004,5),i(h,.27,.32);for(let c=0;c<9;c++){let l=c*2.399+a()*.45,d=c>=5,u=d?[.009,.364+a()*.128,.017]:[.009,.176+a()*.139,.004],m=e(u,l,.038+a()*.047,.071+a()*.072),I=e(m,l-.56+a()*1.12,.051+a()*.056,.083+a()*.102);t(u,m,d?.008:.012,.007),t(m,I,.007,.005),i(I,l,.19+a()*.057);for(let M=-1;M<=1;M++){let p=l+M*.87+a()*.29,R=e(I,p,.074+a()*.09,(d?.095:.033)+a()*.086),y=e(R,p+.34,.032+a()*.038,-.035+a()*.061);t(I,R,.0047,.0021,3),i(y,p,.24+a()*.132),M===0&&i(e(R,p,-.084,.087),l+.59,.239+a()*.096)}}return n}var Gm=`
uniform vec3 mist;
uniform vec4 weather;
uniform vec4 lights;
uniform vec4 driver;
uniform float clock;
uniform float beam;
uniform sampler2D noiseMap;
varying vec3 light;
varying float fog;
float saturate1(float a){return clamp(a,0.,1.);}
void shade(vec3 wp,float s,float bank,float height,float face,float occ){
  float day=lights.x;
  float dusk=lights.y;
  float flash=lights.z;
  float across=max(0.,abs(bank));
  float lampDistance=abs(mod(s+18.,36.)-18.);
  float dHeight=height-8.45;
  float dx=across+(bank<0.?10.6:2.4);
  float lambda=1./(1.+.025*(dx*dx+dHeight*dHeight+lampDistance*lampDistance));
  vec3 lightColor=bank<0.?vec3(.75,.91,1.):vec3(1.,.474,.172);
  vec3 base=mix(vec3(.131,.171,.229),vec3(.66,.802,.958),day);
  vec3 sun=vec3(1.,.866,.658)*(day+flash*.42)+vec3(1.,.371,.109)*1.42*dusk;
  light=base+vec3(.74,.82,1.)*flash+sun*face;
  light+=lightColor*(.35+face*.78)*lambda*lambda*5.15*(1.-day*.81);
  if(bank<0.){
    // The pedestrian lamps sit just behind the roadside rail. Use the
    // leaf's position, not the trunk origin, to wrap light round a crown.
    vec3 delta=vec3(across-4.48,height-5.64,mod(s,32.)-16.);
    float pool=1./(1.+.032*dot(delta,delta));
    float backlit=1.-smoothstep(2.3,10.,abs(delta.y));
    light+=vec3(1.,.596,.22)*(1.-day)*(.36+1.12*face+.56*backlit)*pool*pool*1.78;
    light+=vec3(.051,.088,.142)*(.86+face)*(1.-day);
  }
  vec2 to=wp.xz-driver.xy;
  float ahead=dot(to,driver.zw);
  float side=abs(dot(to,vec2(driver.w,-driver.z)));
  float head=smoothstep(4.,12.,ahead)*(1.-smoothstep(beam*.58,beam,ahead))*(1.-smoothstep(ahead*.29,ahead*.55+3.,side));
  head*=1.-smoothstep(1.,5.,height);
  light+=vec3(.34,.46,.57)*head*(1.-day);
  light*=occ*(1.-weather.w*.11);
  float dist=distance(wp,cameraPosition);
  float vol=dist*weather.x;
  fog=min(exp(-vol*vol),1.-smoothstep(286.,420.,dist));
}
`,xm=`
${Gm}
attribute vec4 character;
attribute vec4 root;
attribute vec4 traits;
attribute vec4 site;
varying vec2 atlasUV;
varying vec4 bark;
varying vec4 foliage;
void main(){
  float h=root.w;
  float rot=traits.x, width=traits.y, kind=traits.z;
  vec3 p=position;
  p.xz*=width;
  #ifdef ELM
    p.x+=position.y*position.y*(traits.w-.5)*.19;
    p.z*=.85+.32*traits.w;
    p.y*=.92+.148*traits.w;
  #endif
  mat2 turn=mat2(cos(rot),sin(rot),-sin(rot),cos(rot));
  p.xz=turn*p.xz;
  float a=character.z+rot;
  #ifdef FAR
    vec2 toward=normalize(cameraPosition.xz-root.xz);
    p.xz=vec2(toward.y,-toward.x)*position.x*width;
    a=character.z+atan(toward.y,toward.x);
  #endif
  float f=clamp(position.y,0.,1.1);
  float gust=clock*(1.3+weather.z*.84)+root.z*.27+root.x*.08;
  float wave=sin(gust)+.47*sin(1.72*gust+.73*position.x);
  float sway=f*f*(.005+.014*weather.z)+character.w*(.0018+weather.z*.003);
  #ifdef LOW
    sway*=4.1;
  #endif
  p.x+=sway*wave;
  p.z+=sway*.55*sin(gust*1.26);
  vec3 wp=root.xyz+p*h;
  float face=.45+.40*cos(a+.59);
  #ifdef ELM
    if(character.x>=0.){
      // Leaves on the same part of a crown receive similar light, even
      // where fine branches cross at different angles.
      face=.35+.24*p.x-.32*p.z+.13*f+.058*cos(a+.59);
    }
  #endif
  float ao=clamp( .57+f*.58-site.y*.010,.29,1.);
  float y=site.x+f*h;
  shade(wp,site.z-p.z*h,site.w+p.x*h,y,face,ao);
  float tile=character.x>31.?traits.w:character.x;
  float tall=tile<8.?2.:1.;
  float v=tile<8.?0.:tile<16.?2.:tile<24.?3.:4.;
  atlasUV=(vec2(mod(tile,8.),v)+uv*vec2(1.,tall))/vec2(8.,5.);
  bark=vec4(uv.x*1.76,uv.y*h*.82,character.x,kind);
  float dissolve=0.;
  #ifdef LOW
    dissolve=smoothstep(69.,91.,distance(cameraPosition.xz,root.xz));
  #elif defined(ELM)
    dissolve=smoothstep(152.,218.,distance(cameraPosition.xz,root.xz));
  #elif !defined(FAR)
    dissolve=smoothstep(124.,154.,distance(cameraPosition.xz,root.xz));
  #endif
  foliage=vec4(character.y,.94+.30*cos(rot*32.2),f,dissolve);
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(wp-cameraPosition),1.);
}
`,jm=`
uniform vec3 mist;
uniform vec4 weather;
uniform sampler2D noiseMap;
uniform sampler2D leaves;
varying vec3 light;
varying float fog;
varying vec2 atlasUV;
varying vec4 bark;
varying vec4 foliage;
void main(){
  vec3 albedo;
  float snow=weather.y;
  float amount;
  float branch=bark.z;
  float type=bark.w;
  float high=foliage.z;
  float coverage=1.;
  if(branch<0.){
    if(foliage.w>.45+high*.51)discard;
    vec4 n=texture2D(noiseMap,bark.xy*vec2(type>1.5?.055:.23,.077));
    if(type>4.5){
      float rib=.47+.46*n.r+.58*n.g;
      albedo=mix(vec3(.12,.091,.064),vec3(.215,.184,.158),n.b)*rib;
    }else if(type>1.5){
      float dots=smoothstep(.47,.67,n.r*.26+n.b*.74);
      albedo=mix(vec3(.42,.38,.321),vec3(.091,.074,.069),dots);
    }else{
      float knot=.66+.55*n.r+.42*n.g;
      albedo=mix(vec3(.073,.056,.041),vec3(.163,.088,.047),high*.8*type)*knot;
    }
    amount=snow*(branch<-1.5?.35:.09);
  }else{
    vec4 a=texture2D(leaves,atlasUV);
    float opaque=a.a;
    float cutoff=.318+foliage.w*.7;
    #ifdef ELM
      cutoff+=snow*.186;
    #endif
    float aa=max(.036,.76*fwidth(opaque));
    coverage=smoothstep(cutoff-aa,cutoff+aa,opaque);
    if(opaque<cutoff)discard;
    vec3 sampleValue=min(vec3(1.),a.rgb/max(.28,a.a));
    float wood=sampleValue.b;
    float s=sampleValue.g;
    float energy=sampleValue.r;
    vec3 green=mix(vec3(.051,.093,.063),vec3(.088,.126,.078),min(type,1.));
    if(type>1.5)green=vec3(.149,.185,.082);
    if(type>2.5)green=vec3(.131,.157,.069);
    if(type>3.5)green=vec3(.279,.227,.13);
    if(type>4.5){
      float tone=clamp(foliage.y-.27,.0,1.);
      green=mix(vec3(.204,.129,.044),vec3(.063,.151,.073),tone);
      green+=vec3(.044,.048,.018)*smoothstep(.29,.96,high);
      green=mix(green,vec3(.142,.126,.099),snow*.92);
    }
    green.r*=foliage.y;
    albedo=mix(green,type>1.5&&type<4.5?vec3(.41,.395,.357):vec3(.162,.091,.052),smoothstep(.23,.79,wood));
    albedo*=energy*1.54;
    float transition=type>1.6?.18:.03;
    amount=smoothstep(.91,1.27,s+.86*snow-transition)*snow;
  }
  albedo=mix(albedo,vec3(.747,.786,.84),amount);
  vec3 rgb=albedo*light*foliage.x;
  gl_FragColor=vec4(mix(mist,rgb,fog),coverage);
}
`,km=`
${Gm}
attribute vec4 detail;
varying vec2 xy;
varying vec2 soil;
void main(){
  vec3 wp=(modelMatrix*vec4(position,1.)).xyz;
  xy=position.xz;
  soil=uv;
  float sun=.23+.5*max(0.,dot(normal,vec3(-.6,.54,-.59)));
  shade(wp,detail.y,detail.x,detail.z,sun,detail.w);
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(wp-cameraPosition),1.);
}
`,_m=`
uniform sampler2D contactMap;
uniform sampler2D noiseMap;
uniform vec3 mist;
uniform vec4 weather;
varying vec2 xy;
varying vec2 soil;
varying vec3 light;
varying float fog;
void main(){
  float snow=weather.y;
  vec4 n=texture2D(noiseMap,xy*.13);
  vec4 organic=texture2D(noiseMap,xy*.007);
  float moss=n.r*.18+organic.r*.82;
  float shade=(.66+n.g*.51+organic.b*.28)*(1.-texture2D(contactMap,soil).r);
  vec3 base=mix(vec3(.099,.083,.046),vec3(.038,.108,.04),moss);
  vec2 p=soil*vec2(15.6,366.);
  // Broad dappled canopy shadow and a worn trail along the grass.
  float spread=texture2D(contactMap,soil,2.5).r;
  shade*=1.-.82*spread*(.68+.53*organic.g);
  float worn=1.-smoothstep(.28,.46,abs(p.x-5.89+.17*sin(p.y*.53)+organic.r*.12));
  base=mix(base,vec3(.167,.144,.096),worn*.49);
  float depth=smoothstep(.07,.63,snow*(.48+moss*.55+organic.g*.56));
  vec3 col=mix(base,vec3(.63,.72,.82),depth)*shade*light;
  gl_FragColor=vec4(mix(mist,col,fog),1.);
}
`;var qn=28*Sa,qs=44*Sa,Sr=49*Sa,Go=58*Sa,li=32,Om=[0,1,2.5,4,6,8,11,15,20,26,34,44,56,72,96,135,178,237,314,410],O0=n=>n<0?dt:ve;function Ao(n,a,e){let t=e*.51,i=aa(0,21,a),r=Math.sin(.041*n+t+a*.038)+.53*Math.sin(.092*n-a*.13+t*.4),s=.57*Math.sin(a*.5+n*.19)+.28*Math.cos(n*.55-a*.18),o=aa(3,74,a),f=-.22+i*(4.68+r*1.77+s)+o*(12+5*Math.sin(.017*n+e*4+.075*a)),h=Math.min(n-qs,Sr-n),l=aa(-26,5,h)*10.91*Math.max(aa(.7,15,a),aa(0,4,h))+aa(1,64,h)*11,d=de(-.42+.21*r,-34,aa(3.8,13,a)),u=e===1?de(d,f,aa(-37,-5,h)):f,m=e===1&&h<-42?d:Math.max(u,l+o*7.8-.22);return de(-8.18,m,aa(-23,5,Math.min(n-qn,Go-n)))}var Y0=class{mesh;upload;total=0;nearby=0;forward=0;constructor(a,e,t,i){let r=new ai;r.setAttribute("position",new Aa(a.position,3)),r.setAttribute("uv",new Aa(a.uv,2)),r.setAttribute("character",new Aa(a.character,4)),r.setIndex(a.face);let s=new ln(new Float32Array(i*12),12);s.setUsage(Ve),this.upload=s;for(let[f,h]of["root","traits","site"].entries())r.setAttribute(h,new Ft(s,4,f*4));let o=new Ba({uniforms:e,vertexShader:xm,fragmentShader:jm,defines:t===ci?{FAR:1}:t===xi?{LOW:1}:t===Gt?{ELM:1}:{},side:_a,alphaToCoverage:!0});this.mesh=new Ua(r,o),this.mesh.name=["Norway spruce","Scots pine","Silver birch","Woodland canopy","Heath","American elm"][t],this.mesh.frustumCulled=!1,this.mesh.renderOrder=t===ci?2:1,this.mesh.visible=!1,this.mesh.onBeforeRender=(f,h,c)=>{let l=c.matrixWorld.elements[10]>.9&&c.projectionMatrix.elements[0]>.58;r.instanceCount=f.getRenderTarget()instanceof Vn?this.nearby:l?this.forward:this.total},this.mesh.onAfterRender=()=>{r.instanceCount=this.total}}stream(a,e,t,i,r){let s=0,o=this.upload.array,f=c=>{let l=a.get(Oa(c,Za/li))?.[t];if(!l)return;let d=r+Math.floor(c/(Za/li))*Za;for(let u of l){if(s===o.length)break;o.set(u,s),o[s+2]-=d,s+=12}},h=t===ci?5:2;for(let c=e-h;c<=e+h;c++)f(c);this.nearby=s/12;for(let c=e+h+1;c<=e+i;c++)f(c);this.forward=s/12;for(let c=e-i;c<e-h;c++)f(c);this.mesh.visible=!!s,this.total=this.mesh.geometry.instanceCount=s/12,this.upload.clearUpdateRanges(),this.upload.addUpdateRange(0,s),this.upload.needsUpdate=!0}},qc=Go-qn;function v$(){let n=new Uint8Array(128*qc),a=new me(n,128,qc,Di);return a.magFilter=Xa,a.minFilter=Ie,a.generateMipmaps=!0,a.needsUpdate=!0,{map:a,stamp:(t,i,r)=>{let s=63.5+i*2,o=t-qn-.5,f=.81+.153*r;for(let h=Math.max(0,Math.floor(o-f));h<=Math.min(qc-1,o+f);h++)for(let c=Math.max(0,Math.floor(s-2*f));c<=Math.min(127,s+2*f);c++){let l=((h-o)**2+.25*(c-s)**2)/(f*f);if(l>1)continue;let d=h*128+c;n[d]=Math.min(170,n[d]+153*(1-l)**3)}}}}function B$(){let n=ne(3882),a=Uint8Array.from({length:16384*4},()=>n()*255),e=new me(a,128,128,Fe);return e.wrapS=e.wrapT=ge,e.magFilter=Xa,e.minFilter=Ie,e.generateMipmaps=!0,e.needsUpdate=!0,e}var Ac=class{group=new ue;contacts=v$();uniforms={mist:{value:new ca},weather:{value:new Pa},lights:{value:new Pa},driver:{value:new Pa},clock:{value:0},beam:{value:53},leaves:{value:Bm()},noiseMap:{value:B$()},contactMap:{value:this.contacts.map}};trees=[];cells=new Map;ground=new Ua(new ee,new Ba({vertexShader:km,fragmentShader:_m,side:_a,uniforms:this.uniforms}));last=1/0;links=0;constructor(){this.group.name="Riverside Park and Clinton Cove",this.ground.name="Heath, cuttings and portal banks",this.ground.frustumCulled=!1,this.group.add(this.ground),this.surface();for(let a of[Tr,Fr,yn,ci,xi,Gt]){let e=a===Gt?Am():a<ci?Lm(a):qm(a),t=new Y0(e,this.uniforms,a,a===ci||a===xi?1600:280);this.trees.push(t),this.group.add(t.mesh)}for(let a=0;a<Za/li;a++){let e=a*li;e>=qn&&e<Go?this.grow(a):ke(e).kind==="city"&&this.streetTrees(a)}this.group.visible=!1}surface(){let a=[],e=[],t=[],i=Om.length,r=qn-24,s=Go+24;for(let h=r;h<=s;h+=4){for(let d of[-1,1]){let u=a.length/3;for(let[m,I]of Om.entries()){let M=Ao(h,I,d),p=h>=qs&&h<=Sr&&m===0?.62:0;a.push(...z(h,O0(d)+d*(p+I),M));let R=.87-.46*aa(3,21,I)+.09*Math.sin(h*.56+I);if(e.push(I*d,h,M,R),m===0||h===s)continue;let y=u+m,$=y+i*2;d===1?t.push(y-1,y,$,$,$-1,y-1):t.push(y-1,$,y,y-1,$-1,$)}}if(h===s)break;let c=a.length/3-2*i,l=c+2*i;h>=qs+4&&h<Sr-4?t.push(c,c+i,l+i,c,l+i,l):t.push(c,c,c,c,c,c)}this.links=((i-1)*2+1)*6;let o=this.ground.geometry;o.setAttribute("position",new Aa(a,3)),o.setAttribute("detail",new Aa(e,4));let f=new Float32Array(e.length/2);for(let h=0;h<e.length;h+=4)f[h/2]=.5+e[h]/64,f[h/2+1]=(e[h+1]-qn)/qc;o.setAttribute("uv",new re(f,2)),o.setIndex(t),o.computeVertexNormals()}streetTrees(a){let e=ne(5287+a*74191),t=[[],[],[],[],[],[]];if(this.cells.set(a,t),!(e()<.18||a===4||a===5))for(let i of[5,25]){if(i===25&&e()<.42)continue;let r=a*li+i+5*e(),s=5.7+1.63*e(),o=Oa(r-77-(dt-s)*.071+2.5*Sa,5*Sa);if(Math.abs(o-4.5*Sa)<8.5)continue;let f=6.3+e()*5.72;t[Gt].push([...z(r,dt-s,-.42),f,e()*6.283,.79+e()*.27,Gt,e(),-.42,s,r,-s])}}grow(a){let e=a*li;if(e>=qs+128&&e<Sr-128)return;let t=ne(a*274+9903),i=[[],[],[],[],[],[]];this.cells.set(a,i);for(let s of[-1,1]){let o=(h,c,l,d,u,m,I)=>{let M=e>=4440&&e<5460||e>=6320&&e<7350;if(s>0&&(I!==xi||c>3.6||M))return;if(s<0&&M&&I!==xi){if(c>38)return;let $=Math.sin(.008*h+.13)+Math.sin(.022*h);if($<.62){if(I!==Gt||c>9.3||$<-1.47)return;c+=2.1,l*=.42}else c+=8,l*=.63}let p=Oa(h-77-(O0(s)+s*c)*.071+2.5*Sa,5*Sa);if(c<48&&Math.abs(p-4.5*Sa)<4.5)return;let R=Ao(h,c,s),y=z(h,O0(s)+c*s,R-.062-l*.016);(I<ci||I===Gt||u===3&&I===xi)&&this.contacts.stamp(h,c*s,l),i[I].push([...y,l,t()*6.283,d,u,m,R,c,h,(c+.002)*s])},f=e>Sr-200;for(let h=0;h<8;h++){let c=e+t()*li,l=Math.sin(.016*c+s*1.64),d=6.4+12*t()+Math.max(0,l)*3,u=t(),m=u<(f?.07:.11)?Tr:u<(f?.18:.21)?Fr:u<.37?yn:Gt,I=(m===yn?10:m===Fr?16:12)+(m===yn?7:10)*t(),M=(.8+t()*.37)*Math.min(1,(d-1)/(I*(m===Gt?.42:.23)));o(c,d,I,M,m,t(),m)}for(let h=0;h<25;h++){let c=e+t()*li,l=12+t()**1.48*74,d=t()<(f?.11:.26)?Tr:t()<.34?Fr:yn,u=d===Tr?.169:.249,I=(d===Tr?0:d===Fr?3:6)+Math.floor(t()*(d===yn?2:3));o(c,l,(d===yn?12:15)+t()*15,u*(.95+.45*t()),d,I,ci)}for(let h=0;h<47;h++){let c=e+t()*li,l=.96+10*t()**1.45,d=h>23,u=d?.51+t()*1.18:1.13+t()**2*(l<4?1.26:3.4),m=(.61+t()*.73)*Math.min(1,l/(u*1.14));o(c,l,u,m,d?4:3,(d?20:16)+Math.floor(t()*4),xi)}}if(e>=qs&&e<Sr)for(let s=0;s<28;s++){let o=e+t()*li;if(o<qs+5||o>Sr-5)continue;let f=Ao(o,0,1),h=z(o,de(dt,ve,t()),f-.63);i[ci].push([...h,12+t()*14,t()*6.283,.165+.053*t(),Tr,Math.floor(3*t()),f,26,o,26])}if((e>=4440&&e<5460||e>=6320&&e<7350)&&i[Gt].length<2){let s=ne(3971*a+164711);for(let o=0;o<(a%4?1:2);o++){let f=e+4+s()*12+o*12,h=7.82+s()*4.1,c=Oa(f-77-(dt-h)*.071+2.5*Sa,5*Sa);if(Math.abs(c-4.5*Sa)<7.2)continue;let l=Ao(f,h,-1),d=6.3+s()*4;this.contacts.stamp(f,-h,d),i[Gt].push([...z(f,dt-h,l-.27),d,s()*6.283,.93+s()*.36,Gt,s(),l,h,f,-h]);for(let u=0;u<4;u++){let m=f+s()*7-3.5,I=h+s()*9-1.5,M=2.4+s()*2.46,p=Ao(m,I,-1);i[xi].push([...z(m,dt-I,p-.44),M,s()*6.283,1,3,16+Math.floor(s()*4),p,I,m,-I])}}}}update(a,e,t){let i=Oa(a.s,Za),r=Math.floor(a.s/li);if(r!==this.last){let f=Math.floor(i/li),h=a.s-i;this.ground.visible=i>=qn-460&&i<=Go+460,this.ground.position.z=-h;let c=Math.max(0,Math.floor((i-qn+24-433)/4));this.ground.geometry.setDrawRange(c*this.links,226*this.links);for(let[l,d]of this.trees.entries())d.stream(this.cells,f,l,l===ci?14:l===xi?3:l===Gt?7:5,h);this.group.visible=this.ground.visible||this.trees.some(l=>l.mesh.visible),this.last=r}if(!this.group.visible)return;let s=this.uniforms;s.mist.value.copy(t),s.weather.value.set(e.fog,e.snow,e.storm,e.wet),s.lights.value.set(e.daylight,e.sunset,e.flash,0),s.clock.value=a.elapsed,s.beam.value=e.highBeam?99:53;let o=se(a.s,a.offset);s.driver.value.set(o.x,o.z,-Math.sin(o.yaw-a.yaw),-Math.cos(o.yaw-a.yaw))}dispose(){for(let a of this.trees)a.mesh.geometry.dispose(),a.mesh.material.dispose();this.ground.geometry.dispose(),this.ground.material.dispose(),this.uniforms.leaves.value.dispose(),this.uniforms.noiseMap.value.dispose(),this.contacts.map.dispose(),this.group.clear()}};var X0={rain:{rain:.81,snow:0,ice:0,wet:1,grip:.81,fog:.00335,temperature:7,storm:0},storm:{rain:1,snow:0,ice:0,wet:1,grip:.69,fog:.0053,temperature:9,storm:1},snow:{rain:0,snow:1,ice:.95,wet:.57,grip:.48,fog:.0058,temperature:-7,storm:0},fog:{rain:.1,snow:0,ice:0,wet:.69,grip:.89,fog:.0136,temperature:4,storm:0},clear:{rain:0,snow:0,ice:0,wet:0,grip:1,fog:.00145,temperature:15,storm:0}},jc=class{target="rain";sun="night";daylight=0;sunset=0;rain=.81;snow=0;ice=0;wet=1;grip=.81;fog=.00335;temperature=7;powder=0;damp=.81;storm=0;flash=0;defrost=!1;wipers="auto";wiper=0;swept=0;window=0;opening=!1;highBeam=!1;wipeStart=0;thunder=!1;lastMode="auto";phase=-1;nextWipe=2.8;cycle=1;wait=4.2;rumble=-1;bolt=0;bursts=0;set(a){this.target=a}advance(a,e,t){let i=X0[this.target];this.daylight=ga(this.daylight,this.sun==="day"?1:this.sun==="dusk"?.18:0,1.12,a),this.sunset=ga(this.sunset,this.sun==="dusk"?1:0,1.12,a),this.rain=ga(this.rain,i.rain,1.47,a),this.snow=ga(this.snow,i.snow,1.04,a),this.ice=ga(this.ice,this.defrost?0:i.ice,this.defrost?.61:.35,a),this.fog=ga(this.fog,i.fog,1.2,a),this.wet=ga(this.wet,i.wet,this.wet>i.wet?.25:.78,a),this.temperature=ga(this.temperature,i.temperature,.86,a);let r=aa(4,53,Math.abs(e)),s=this.snow*(1-t)*(1-.63*r),o=aa(-1,8,this.temperature),f=s>this.powder?.32:.053+.18*r+.39*o;this.powder=ga(this.powder,s,f,a);let h=k(this.rain*(1-t)+this.powder*o*.9);this.damp=ga(this.damp,h,h>this.damp?1.83:.15+.18*r,a),this.grip=ga(this.grip,i.grip,.82,a),this.storm=ga(this.storm,i.storm,1.26,a),this.window=k(this.window+(this.opening?1:-1)*a/1.35),this.wipeStart=0;let c=(this.rain+this.snow*.72)*(1-t),l=this.wipers==="slow"||this.wipers==="fast";if(l&&this.lastMode!==this.wipers&&(this.nextWipe=0),this.lastMode=this.wipers,this.nextWipe-=a,this.phase<0&&this.nextWipe<=1e-12&&(l||this.wipers==="auto"&&c>.13)&&(this.phase=0,this.cycle=this.wipers==="fast"?.83:this.wipers==="slow"?1.43:de(1.48,.88,k((c-.56)*1.4+Math.abs(e)*.004)),this.wipeStart=this.cycle),this.phase>=0)if(this.phase+=a/this.cycle,this.phase>=1-1e-12)this.phase=-1,this.nextWipe=this.wipers==="slow"?1.8:this.wipers==="fast"?.018:this.storm>.5?.036:de(5.5,.76,k(c+Math.abs(e)*.004)),this.wiper=0;else{let d=2*Math.PI*this.phase,u=d+.125*(1-Math.cos(d))-.071*Math.sin(2*d);this.wiper=k(.5-.5*Math.cos(u))}this.swept=Math.max(this.wiper,this.swept-a*c*.042,0),this.thunder=!1,this.wait-=this.storm*a,this.flash=ga(this.flash,0,10,a),this.wait<0&&this.storm>.5&&(this.bursts++,this.wait=7+13*We(this.bursts*352),this.flash=.6+.38*We(5+this.bursts),this.rumble=.74+1.62*We(17*this.bursts),this.bolt=.206),this.bolt>0&&(this.bolt-=a,this.bolt<=0&&(this.flash=.52)),this.rumble>0&&(this.rumble-=a,this.thunder=this.rumble<=0)}};var xc=[0,4.78,3.06,2.15,1.68,1.39,1.2,1],Gc=60*3.15/(Math.PI*2*.329),Ym=[308,330,366,378,400,393,382,367,357,343],As=103/3.6,Zm=.29,Xm=.15,An=1024,Wm=n=>n-An*Math.floor(n/An),t1=(n,a)=>{let e=n/1e3,t=Math.floor(e);return de(Ym[t],Ym[t+1],e-t)*(a<0?4.45:xc[a])*3.15*.91/(.329*1600)},i1=n=>.125+259e-6*n*n,n1=n=>.28+.13*n/1e3,zm=(n,a,e)=>{let t=n1(a);return(i1(n)+t)/(t1(a,e)+t)},Z0=2.761,a1=.51,L$=1.54,e1=9.81,q$=10.9,A$=.92,G$=n=>Math.min(.47,Z0*9.45/(n*n+54)+.009*aa(12,43,n)),kc=class{s=48;offset=0;speed=As;film=new Zo;get hydro(){return this.film.lift}get hydroFront(){return this.film.front}get hydroRear(){return this.film.rear}get hydroSide(){return this.film.side}get waterContact(){return this.film.contact}steer=0;responseLevel=.55;get response(){return this.responseLevel}set response(a){Number.isFinite(a)&&(this.responseLevel=k(a))}yaw=0;rack=0;roll=0;pitch=0;lateral=0;acceleration=0;gear=7;manual=!1;paddleLeft=0;paddleRight=0;rpm=As*Gc;spin=0;wheelSlip=0;throttle=0;brake=0;slip=0;hit=0;hitSide=0;shifted=!1;cruise=!0;cruiseSpeed=As;cruiseLine=0;trafficOn=!0;get trafficEnabled(){return this.trafficOn}set trafficEnabled(a){a&&!this.trafficOn&&this.populate(),a||(this.flank=void 0),this.trafficOn=a}traffic=[];passed=0;distance=0;peak=0;near=0;shake=0;elapsed=0;cruiseOverride=!1;pending=0;cut=!1;pedal=0;blip=0;shifting=0;holdGear=0;timer=0;reversing=0;turnVelocity=0;course=0;rollRate=0;pitchRate=0;lead=0;deflection=0;rail=0;get railContact(){let a=this.rail<0?this.offset-Xe-1:ve-1-this.offset;return this.rail*Math.max(0,this.rail*this.steer)*(1-aa(.01,.12,a))}flank;leaders=[];slide=0;crashCooldown=0;nextId=0;choice=0;constructor(){this.reset(!0)}reset(a=!0){this.film.reset(),this.wheelSlip=0,this.s=48,this.offset=0,this.speed=a?As:0,this.steer=this.yaw=this.rack=this.roll=this.pitch=0,this.rollRate=this.pitchRate=0,this.lateral=this.acceleration=0,this.gear=a?7:1,this.spin=0,this.rpm=a?this.speed*Gc*xc[7]:890,this.pedal=this.throttle=a?zm(this.speed,this.rpm,this.gear):0,this.manual=this.cut=!1,this.pending=0,this.paddleLeft=this.paddleRight=this.blip=0,this.rail=this.deflection=0,this.flank=void 0,this.brake=this.slip=this.hit=this.hitSide=0,this.shifted=!1,this.shifting=this.holdGear=this.timer=this.reversing=this.turnVelocity=this.course=this.slide=this.lead=this.crashCooldown=0,this.passed=this.distance=this.near=this.peak=this.shake=this.elapsed=0,this.cruise=a,this.cruiseSpeed=As,this.cruiseLine=0,this.choice=0,this.cruiseOverride=!1,this.populate()}populate(){this.traffic=[],this.nextId=1;for(let a of[...tl,...Yo]){let e=a===0?[-182,-58,87,224,328,461]:a===3.7?[-138,-35,28,152,293,400]:a===-3.7?[-132,-82,54,183,260,368]:[-163,-65,a===Yo[0]?42:76,178,266,329,480];for(let t of e)this.spawn(a,t)}for(let a of[...tl,...Yo])this.spawn(a,-357);this.leaders=this.traffic.map(a=>{let e=a,t=An;for(let i of this.traffic)if(i!==a&&i.lane===a.lane){let r=Wm((i.s-a.s)*(a.rear?-1:1));r<t&&(t=r,e=i)}return e})}spawn(a,e){let t=this.nextId++,i=a<Xe,r=a===3.7&&e===28?0:Math.floor(We(t*43+9)*4),s=i?-22-We(t+5)*11:a===-3.7?29+We(t+7)*6:a===0?23+We(t+3)*4:17+We(t+13)*6,o=e===28?21.6:s,f=k((this.speed-29)*5.7,0,230),h=!i&&e>0?de(f,An*.5,e/(An*.5)):e;this.traffic.push({s:this.s+h,offset:a,lane:a,speed:o,target:o,type:r,color:We(t*107),rear:i,stop:0,indicator:0,length:r===3?5.18:4.57,id:t})}syncedRpm(a){return Math.abs(this.speed)*Gc*(a<0?4.45:xc[a])}axleRpm(a){return(Math.abs(this.speed)+this.wheelSlip)*Gc*(a<0?4.45:xc[a])}canEngage(a){return a<1||a>7?!1:this.axleRpm(a)<=8340&&(a===1||this.syncedRpm(a)>=1350)}paddle(a){return a===0?(this.manual=!1,this.pending=0,this.cut=!1,!0):(a<0?this.paddleLeft=1:this.paddleRight=1,this.gear<1||this.speed<-.1||(this.cruise=this.cruiseOverride=!1,this.manual||(this.timer=Math.max(0,this.timer-Zm+Xm)),this.manual=!0,this.pending||!this.canEngage(this.gear+a))?!1:(this.pending=a,!0))}sequentialGear(){let a=this.gear;for(this.pending&&this.canEngage(a+this.pending)&&(a+=this.pending),this.pending=0;a>1&&this.syncedRpm(a)<1180;)a--;return a}automaticGear(a,e){let t=this.gear,i=this.syncedRpm(t),r=3020+5290*aa(.34,.99,Math.max(a,this.pedal)),s=this.axleRpm(t)>8310&&i>7350;if(t<7&&(s||i>r&&this.holdGear===0&&e<.05)){if(t++,a<.3&&this.pedal<.35)for(;t<7&&this.syncedRpm(t)>r;)t++}else if(t>1&&this.pedal>.71&&a>.71){let o=Math.min(7650,2540+5290*aa(.34,.99,a));for(;t>1&&this.axleRpm(t-1)<o;)t--}else t>1&&i<2220&&this.syncedRpm(t-1)<r-480&&t--;return t}transmit(a,e,t){this.paddleLeft=Math.max(0,this.paddleLeft-a*5.6),this.paddleRight=Math.max(0,this.paddleRight-a*5.6),this.pedal=ga(this.pedal,e,e>this.pedal?11.5:18,a),this.timer=Math.max(0,this.timer-a),this.shifting=Math.max(0,this.shifting-a),this.blip*=Math.exp(-a*16);let i=this.gear<0;if(this.holdGear=this.cruise||i||this.manual?0:this.pedal>.71?1.1:Math.max(0,this.holdGear-a),this.timer===0&&!i){let f=this.manual?this.sequentialGear():this.automaticGear(e,t);f!==this.gear&&(f<this.gear&&(this.blip=k((this.syncedRpm(f)-this.rpm)/1800,.23,.72)),this.gear=f,this.shifted=!0,this.shifting=.087,this.timer=this.manual?Xm:Zm)}let r=this.axleRpm(this.gear);this.cut=(this.manual||this.wheelSlip>.15)&&r>=(this.cut?8300:8380);let s=this.cut?0:this.pedal,o=870+(this.gear===1||i?1800:350)*s;return this.rpm=ga(this.rpm,k(Math.max(o,r),805,8400),this.shifting?25:15,a),this.throttle=Math.max(s,this.blip),s}setCruise(a){a&&this.paddle(0),this.cruise=a,this.cruiseSpeed=this.speed<1?As:k(this.speed,20,48),this.choice=0,this.cruiseLine=k(Math.round(this.offset/3.7),-1,1)*3.7,this.cruiseOverride=a}guide(a,e){let t=l=>{let d=999,u=this.cruiseSpeed;if(this.trafficEnabled)for(let m of this.traffic){let I=m.s-this.s;!m.rear&&Math.abs(m.offset-l)<2&&I>0&&I<d&&(d=I,u=m.speed)}return{dist:d,speed:u}},i=t(this.cruiseLine);if(this.choice-=a,this.trafficEnabled&&this.choice<=0&&Math.abs(this.offset-this.cruiseLine)<.25){let l=m=>this.traffic.every(I=>{if(Math.abs(I.offset-m)>2)return!0;let M=I.s-this.s,p=I.speed-this.speed;return M>0?M>40+Math.max(0,-p)*3.8:-M>22+Math.max(0,p)*4}),d=this.cruiseSpeed-i.speed,u=this.cruiseLine-3.7;d>.6&&i.dist<62+d*3&&u>=-3.7&&l(u)?(this.cruiseLine=u,this.choice=5):this.cruiseLine<0&&l(0)&&t(0).dist>88+Math.max(0,this.speed-t(0).speed)*4&&(this.cruiseLine=0,this.choice=7)}let r=t(this.offset),s=9+this.speed*(.77+.43*(1-e)),f=Math.min(this.cruiseSpeed,r.speed+(r.dist-s)*.38,Math.sqrt(Math.max(0,r.speed**2+13*e*(r.dist-8))))-this.speed,h=zm(this.speed,this.rpm,this.gear),c=(this.cruiseLine-this.offset)*1.96-this.course*this.speed*1.92;return{throttle:k(h+f*.34,0,.67),brake:k((-f-.6)*.24),steer:k(c/(9.45*e),-.64,.64),handbrake:!1}}updateTraffic(a,e){let t=this.flank;t&&(Math.abs(t.s-this.s)>(t.length+4.62)*.5+.12||Math.abs(this.offset-t.offset)>2.03)&&(this.flank=void 0);for(let i=0;i<this.traffic.length;i++){let r=this.traffic[i],s=this.leaders[i],o=r.rear?-1:1,f=r.s-e,h=Wm((s.s-r.s)*o),c=h-(s.length+r.length)*.5,l=s.speed*o;!r.rear&&Math.abs(this.offset-r.offset)<2.18&&f<0&&-f<h&&(c=-f-(4.62+r.length)*.5,l=Math.max(0,this.speed));let d=r.speed*o,u=r.target*o+k((h-143)*.033,-2.4,2.4),m=Math.max(0,Math.min(u,l+.56*(c-3.2-d*.92),Math.sqrt(Math.max(0,l*l+16*(c-2.6)))));r.stop=ga(r.stop,d-m>.9||m<1?1:0,8,a),r.speed=(d+k(m-d,-10.4*a,1.85*a))*o,r.s+=r.speed*a/Math.hypot(_n(r.s),1);let I=r.s-this.s;if(Math.abs(I)>An*.5){r.s-=Math.round(I/An)*An;continue}if(r.rear)continue;let M=this.offset-r.offset;f>0&&I<=0&&this.speed>r.speed+.6&&Math.abs(M)>1.8&&(this.passed++,Math.abs(M)<2.75&&this.near++);let p=(r.length+4.62)*.5;if(Math.abs(I)>p||Math.abs(M)>(this.flank===r?1.805:1.78))continue;let R=Math.sign(M||1);if(Math.abs(I)>p-.5){this.s=r.s-Math.sign(I)*(p+.014);let y=(this.speed-r.speed)*Math.sign(I);if(y<=0)continue;this.speed=Math.max(0,r.speed-Math.sign(I)*Math.min(.62,.11*y)),y>1.35&&this.collide(-Math.sign(M),k(y/20,.18,1))}else{let y=this.flank!==r;this.flank=r,this.offset=r.offset+R*1.81,this.deflect(R,y),y&&(this.crashCooldown||(this.speed*=.95),this.collide(-R,.34))}}}deflect(a,e){this.course=e?a*Math.sign(this.speed)*Math.min(.038,Math.abs(this.course)*.105):0,this.turnVelocity=this.slide=this.lead=0,this.deflection=this.yaw-this.course}collide(a,e){this.crashCooldown>0||(this.hit=e,this.hitSide=a,this.shake=e,this.crashCooldown=.32)}step(a,e,t,i=0){this.film.step(a,this.s,this.offset,this.yaw,this.speed,this.acceleration,this.lateral,k(i)),this.elapsed+=a,this.hit=0,this.shifted=!1,this.shake*=Math.exp(-6*a),this.crashCooldown=Math.max(0,this.crashCooldown-a),(e.throttle||e.brake||Math.abs(e.steer)>.012||e.handbrake)&&(this.cruise=this.cruiseOverride=!1);let r=this.cruise?this.guide(a,t):e,s=this.rail<0?this.offset-Xe-1:ve-1-this.offset;s>.21&&(this.rail=0);let o=this.cruise?0:this.responseLevel-.55,f=this.cruise?0:.06+.89*o,h=r.steer*(1+f*(1-Math.abs(r.steer))),c=G$(this.speed)*(1+o*.25*aa(6,24,Math.abs(this.speed))),l=A$*(1+.15*o)*a,d=h*this.steer<0,u=22+15*o-6*aa(.48,1,Math.abs(h)),m=this.cruise?8:d?39+15*o:Math.abs(h)>.01?u:28+10*o;this.steer+=k(ga(this.steer,h,m,a)-this.steer,-l/c,l/c);let I=r.throttle,M=r.brake;this.speed<.1&&r.brake>.38&&r.throttle<.05&&!this.cruise?this.reversing+=a:this.reversing=0,this.gear!==-1&&(this.reversing>.5||this.speed<-.1)&&(this.paddle(0),this.gear=-1),this.gear===-1&&(r.throttle||this.cruise)&&this.speed>=-.15&&(this.gear=1,this.speed=0),this.gear===-1&&(I=r.brake,M=r.throttle),r.handbrake&&(I=0),this.brake=ga(this.brake,Math.max(M,r.handbrake?.81:0),19,a);let p=Math.abs(this.speed),R=this.gear===-1,y=this.transmit(a,I,M),$=R?-1:1,U=y*t1(this.rpm,this.gear),N=1-aa(.48,.68,t),V=this.acceleration*a1/(e1*Z0),K=k(.505-V,.31,.73),b=k(this.lateral*a1/(e1*L$),-.34,.34),J=this.film.tires,T=1-.985*(this.hydroFront+b*(J[0]-J[1])),w=1-.985*(this.hydroRear+b*(J[2]-J[3])),C=q$*t*(1-.23*b*b),L=C*(1-K)*w,A=C*K*T+L,q=Br(this.s),j=k(Math.abs(this.turnVelocity*this.speed+q*p*p)/Math.max(.1,C)),v=L*Math.sqrt(1-.88*j*j),X=this.shifting>0?.31:1,ia=k((U*X-v)*.48)*y*(1-this.brake),la=(12.2*this.hydroRear+.85*(1-t)+1.41*N)*ia;this.wheelSlip=ga(this.wheelSlip,la,la>this.wheelSlip?8.5:13,a);let Va=Math.min(v,U)*X*(R?1-aa(11,14,p):1-aa(69.22,69.5,p)),Ya=Math.max(0,this.rail*this.steer)*(1-aa(.01,.12,s)),ie=Ya*(.58+.075*p)*aa(0,2,p),za=this.waterContact*(11e-5*p*p+.82*this.hydro)*aa(3,20,p),O=i1(p)+ie+za,W=Math.min(.9,Math.abs(q)*(p*p+21)/Math.max(.1,C)),pa=Math.max(Math.abs(this.steer)*aa(2,13,p),k(Math.abs(this.course)*p*.95)),Ja=Math.max(Math.min(.88,j),W,.66*pa),ba=A*Math.sqrt(1-Ja*Ja),ae=n1(this.rpm)*(1-y)*w,qe=r.handbrake?Math.min(L,this.brake*L+ae):Math.min(this.brake*A+ae,ba),S=qe+O;this.speed+=Va*$*a;let Re=this.speed-Va*$*a;this.speed=Math.sign(this.speed)*Math.max(0,Math.abs(this.speed)-S*a),p<.015&&I<.04&&(this.speed=0),this.acceleration=ga(this.acceleration,(this.speed-Re)/a,9,a);let ja=this.s,Ha=p/(p*p+21),ya=9.45*t*Ha,Ue=this.flank?this.flank.offset-this.offset:0,wa=s<.002&&this.rail*this.steer>0||Math.abs(Ue)<1.811&&Ue*this.steer>0?0:this.steer,be=0;if(this.cruise||r.handbrake){let fa=$*wa*ya;this.turnVelocity=ga(this.turnVelocity,fa,8+t*9,a),be=(this.turnVelocity-this.course*(this.cruise?.89:1.72))*T}else{let fa=$*wa*(4.43+1.86*o)*Math.pow(t,.39)*Ha*(1-.63*this.hydroFront),Ga=(fa-this.course)*this.course<0,g=3.6+t+1.5*o+(Ga?1.37:0),na=Math.max(Math.abs(h),Math.abs(wa)),ha=.56+.4*aa(.75,3.6,Math.abs(this.course)*p)+.31*o,$a=Ga?.84+.16*na:ha*(.28+.72*na),ta=Va-qe,Z=Math.sqrt(Math.max(0,A*A-ta*ta)),Ea=Math.min(C*T,Z)*Ha,ka=1+.82*(K-.505),Ne=Ea*Math.min(1,$a*ka),pe=k((fa-this.course)*g,-Ne,Ne),di=(Ga?35:21)+10*t+11*o,xt=q*this.speed*(1-this.hydro);this.turnVelocity=k(ga(this.turnVelocity,pe,di,a),-Ea-xt,Ea-xt),be=this.turnVelocity}let Ke=this.hydroSide*(.043+.02*y-.13*this.brake);be+=Ke-q*this.speed*this.hydro,this.course=k(this.course+be*a,-.46,.46);let Q=r.handbrake?.19+.1*(1-t):.018*(1-t),E=this.hydroRear*(1-.8*this.hydroFront)*(.046+.08*y),B=.021*ia*(1-this.hydroFront)+.042*Math.max(0,K-.505)*j,Y=(Q+E+B+.052*N*this.slip)*wa*$*aa(2,15,p);this.slide=ga(this.slide,Y+.49*Ke,r.handbrake?4.5:5.2+1.6*t,a);let ea=this.cruise||r.handbrake?0:be*.079*aa(4,24,p);this.lead=ga(this.lead,ea,37,a),this.deflection&&(this.deflection+=k(ga(this.deflection,0,11,a)-this.deflection,-1.9*a,1.9*a),Math.abs(this.deflection)<1e-6&&(this.deflection=0)),this.yaw=k(this.course+this.slide+this.lead+this.deflection,-.55,.55);let _=this.course,Ka=this.speed*a;this.s+=Ka*Math.cos(_)/(Math.hypot(1,_n(this.s))*(1-q*this.offset)),this.offset+=Ka*Math.sin(_),this.distance+=Math.abs(Ka),this.peak=Math.max(this.peak,p),this.spin+=(Ka+$*this.wheelSlip*a)/.331;let oa=k(be*$/Math.max(.01,ya),-1,1),Ta=de(this.steer,oa,(this.cruise?.4:.59)*T*aa(7,21,p)),Fa=k(Z0*q+c*Ta,-.47,.47);this.rack+=k(ga(this.rack,Fa,26+18*o,a)-this.rack,-l,l),this.lateral=ga(this.lateral,k(be*this.speed+q*p*p,-14,14),10,a),this.rollRate+=((this.lateral*.0036-this.roll)*225-23*this.rollRate)*a,this.pitchRate+=((this.acceleration*.00245-this.pitch)*195-22*this.pitchRate)*a,this.roll+=this.rollRate*a,this.pitch+=this.pitchRate*a;let ra=this.wheelSlip*.055+Math.abs(this.slide)*1.3,ua=.19*aa(.72,.97,j)*(1-this.hydro),La=k((U-v)/6+ra)+(r.handbrake?.62:.12)*aa(3,15,p)*Math.abs(this.steer);this.slip=ga(this.slip,Math.max(La,ua),9,a),this.slip=k(this.slip+Ya*.22*aa(1,9,p)*(1-this.slip)*a*9),this.trafficEnabled&&this.updateTraffic(a,ja);let Na=this.offset<Xe+1?-1:this.offset>ve-1?1:0;if(Na){let fa=this.rail!==Na;if(this.rail=Na,this.offset=Na<0?Xe+1:ve-1,this.deflect(-Na,fa),fa){let Ga=Math.min(.85,Math.abs(_)*p*.095+.12);this.crashCooldown<=0&&(this.speed*=1-Ga*.43),p>1&&this.collide(Na,Ga)}}}};var _c=class n{drive=new kc;range=new vh(this.drive);get renderS(){return this.drive.s-this.range.origin}climate=new jc;renderer;world=new $i;optics;glass;highway=new Ic;air=new Jc;skyline=new Hc;manhattan=new Lc;hudson=new vc;forest=new Ac;trails=new qh;traffic;car;interior=0;track="";event=()=>{};remainder=0;constructor(a,e,t,i){this.renderer=a,this.world=e,this.glass=new bc(a),this.optics=new Uc(a,this.glass),this.traffic=i,this.highway.floor.bindSun(this.air.sun.shadow),this.car=t,e.fog=this.air.haze,e.add(this.air.group,this.highway.group,this.traffic.group,this.skyline.group,this.manhattan.group,this.hudson.group,this.forest.group,this.trails.group),this.resize()}static async create(a){let e=new Ch({canvas:a,powerPreference:"high-performance",alpha:!1,antialias:!1,stencil:!1});if(!e.extensions.has("EXT_color_buffer_float")&&!e.extensions.has("EXT_color_buffer_half_float"))throw Error("HDR render targets are unavailable.");e.shadowMap.enabled=!0,e.shadowMap.type=Lf,e.toneMapping=Zf,e.toneMappingExposure=1,e.outputColorSpace=ye,e.info.autoReset=!1;let t=new $i,[i,r]=await Promise.all([pc.load(e,t),Ec.load()]);return new n(e,t,i,r)}resize(a=this.optics.mode){let e=Math.max(16,window.innerWidth),t=Math.max(16,window.innerHeight);this.car.resize(e,t,a!=="performance"),this.optics.resize(e,t,a),this.highway.floor.mirror.setSize(Math.floor(Math.min(1200,this.optics.scene.width*.52)),Math.floor(Math.min(760,this.optics.scene.height*.52)))}advance(a,e){let t=this.drive,i=this.climate;a=k(a,0,.1),this.remainder+=a;let r=1/120,s=Xo(i);for(;this.remainder>=r;)this.remainder-=r,t.step(r,e,i.grip,s),t.hit&&(this.event("impact",t.hit),this.trails.impact(t,t.hit,this.range.origin)),t.shifted&&this.event("shift");this.interior=On(t.s),i.advance(a,t.speed,this.interior),i.wipeStart&&this.event("wipe",i.wipeStart),i.thunder&&this.event("thunder")}render(a){let e=this.range.origin,t=this.range.capture();this.range.origin!==e&&this.trails.shiftOrigin(this.range.origin-e);let{climate:i,interior:r,renderer:s,car:o,highway:f,world:h,air:c,optics:l}=this;s.info.reset();let d=o.view==="cockpit",u=o.view==="chase";f.update(t,i,r,c.outside),c.update(t,i,f.lamps,r,u,Math.cos(o.headTurn)),f.floor.settings.mist.value.copy(c.outside),h.environmentIntensity=.26+i.daylight*.63*(1-r)+.11*r,this.skyline.update(t,i,c.outside),this.manhattan.update(t,i,c.outside),this.hudson.update(t,i,c.outside),this.forest.update(t,i,c.outside),this.traffic.update(t,i,f.lamps),this.trails.update(a,t,i,u,r),o.update(a,t,i,f,this.track,r),this.glass.update(a,{speed:t.speed,lateral:t.lateral,rain:i.rain,snow:i.snow,ice:i.ice,defrost:i.defrost,wiper:i.wiper,window:i.window,inside:r,time:t.elapsed,camera:o.local},d),o.probe.refresh(s,h,o,f,l.mode),d&&o.renderMirror(s,h,f,l.mode==="performance"||l.mode==="auto"),this.hudson.reflect(s,h,o.camera,this.manhattan.group,c.group,l.mode),l.prepare(o,t);let m=(i.wet>.04||r>.12)&&l.mode!=="performance";f.floor.settings.mirrorOn.value=m?1:0,m&&(o.frame.visible=!1,f.floor.reflect(s,h,o.camera,t.s),o.frame.visible=!0);let I=l.mode==="performance"?0:.83*aa(.04,.55,i.daylight)*(1-.5*i.storm-.21*i.snow)*(1-r);c.sun.shadow.intensity=I,c.sun.shadow.needsUpdate=I>.002,s.setRenderTarget(l.scene),s.render(h,o.camera),l.expose(o,t),d&&l.cabin(o.interior,o.local),l.present(d,i.daylight*(1-r),t.elapsed)}};var x$={window:'<path d="M2 18v-4.5L7.5 6H16v12Zm0-4.5h14M20 5v13m-3-3 3 3 3-3"/>',windowUp:'<path d="M2 18v-4.5L7.5 6H16v12Zm2-6.5h12M20 18V5m-3 3 3-3 3 3"/>',wiper:'<path d="M2 6Q12 2 22 6l-4 11c-3.8-1.4-8-1.4-12 0ZM12 20l5-11"/>',snow:'<path d="M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.35 7l17.3 10M3.35 17l17.3-10M3 10l4-1-1-4m12 14-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1"/>',fog:'<path d="M3 11h17a3 3 0 0 0-2-5h-1.5a5.8 5.8 0 0 0-10.7 1A3 3 0 0 0 3 11Zm1 4h14m-11 4h14"/>',rain:'<path d="M5 14a4 4 0 0 1 .6-8 6.2 6.2 0 0 1 11.7.9A3.8 3.8 0 1 1 19 14H5Zm3 3-1 2m6-2-2 4m7-4-1 2"/>',storm:'<path d="M5 15a4.5 4.5 0 0 1 .8-9 6.1 6.1 0 0 1 11.7 1 4 4 0 1 1 .5 8m-5-4-4 6h5l-3 5"/>',clear:'<circle cx="12" cy="12" r="4.3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',night:'<path d="M20 15a9 9 0 0 1-11-12A9.5 9.5 0 1 0 20 15Z"/><path d="M17 3v6m-3-3h6"/>',dusk:'<path d="M2 16h20M5 20h14M7 16a5 5 0 0 1 10 0M12 4v3M4 8l2 2m14-2-2 2"/>',music:'<path d="M9 17V5l12-2v12M9 17.5a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Zm12-2a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Z"/>',controls:'<rect x="1.8" y="5.5" width="20.4" height="13" rx="2.5"/><path d="M6 10h.2m3.7 0h.2m3.8 0h.2m3.7 0h.2M6 14h.2m3.3 0h5m3.3 0h.2"/>',camera:'<path d="M3.5 7H7l2-3h6l2 3h3.5A1.5 1.5 0 0 1 22 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-10A1.5 1.5 0 0 1 3.5 7Z"/><circle cx="12" cy="13" r="4"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',exit:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',pause:'<path stroke-width="2.7" d="M8 5v14m8-14v14"/>',play:'<path stroke="none" fill="currentColor" d="M6 4.6q0-1.8 1.65-.8l12.55 7.15q1.7 1.05 0 2.1L7.65 20.2Q6 21.2 6 19.4Z"/>',next:'<path d="M6 5v14l10-7Zm12 0v14"/>',prev:'<path d="M18 5v14L8 12ZM6 5v14"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',volume:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 0a4 4 0 0 1 0 6m2.5-9a8 8 0 0 1 0 12"/>',muted:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m-5 0 5-5"/>',folder:'<path d="M2 5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5ZM9 13h6m-3-3v6"/>',heats:'<path d="M3 17 1 6q11-4 22 0l-2 11M8 20c3-4-3-6 0-10m4 10c3-4-3-6 0-10m4 10c3-4-3-6 0-10"/>',left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',brake:'<rect x="4" y="7" width="16" height="11" rx="2"/><path d="M8 10v5m4-5v5m4-5v5"/>',gas:'<rect x="7.5" y="3" width="9" height="18" rx="2"/><path d="M10.5 6v12m3-12v12"/>',check:'<path d="m5 12 4 4L19 6"/>',small:'<path d="m5 10 7 7 7-7"/>'},Gn=n=>'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+x$[n]+"</svg>";var r1=globalThis.__nightAssets[5];var s1=globalThis.__nightAssets[6];var o1=globalThis.__nightAssets[7];var f1=globalThis.__nightAssets[8];var h1=globalThis.__nightAssets[9];var c1=globalThis.__nightAssets[10];var l1=globalThis.__nightAssets[11];var d1=globalThis.__nightAssets[12];var u1=globalThis.__nightAssets[13];var m1=globalThis.__nightAssets[14];var p1=globalThis.__nightAssets[15];var M1=globalThis.__nightAssets[16];var I1=globalThis.__nightAssets[17];var y1=globalThis.__nightAssets[18];var $1=globalThis.__nightAssets[19];var R1=globalThis.__nightAssets[20];var U1=globalThis.__nightAssets[21];var b1=globalThis.__nightAssets[22];var N1=globalThis.__nightAssets[23];var E1=globalThis.__nightAssets[24];var J1=globalThis.__nightAssets[25];var P1=globalThis.__nightAssets[26];var V1=globalThis.__nightAssets[27];var K1=globalThis.__nightAssets[28];var Q1=globalThis.__nightAssets[29];var T1=globalThis.__nightAssets[30];var F1=globalThis.__nightAssets[31];var S1=globalThis.__nightAssets[32];var g1=globalThis.__nightAssets[33];var H1=globalThis.__nightAssets[34];var w1=globalThis.__nightAssets[35];var C1=globalThis.__nightAssets[36];var D1=globalThis.__nightAssets[37];var v1={road:s1,wet:o1,wind:f1,rain:c1,roof:h1,powder:l1,scrub:d1,nearby:u1,pass:m1,vent:p1,grind:P1,drag:V1,spray:Q1},B1={storm1:M1,storm2:I1,horn:y1,impact:$1,clunk:R1,chassis:U1,dent:b1,crush:N1,trim:E1,shards:J1,splash:K1,shift1:T1,shift2:F1,click:S1,starter:g1,windowDown:H1,windowUp:w1,sweep:C1,ice:D1},W0=[840,1320,1860,2460,3360,4500,6e3,7800],L1=2,$e=(n,a=0,e=1)=>Math.min(Math.max(n,a),e),xo=(n,a,e)=>{let t=$e((e-n)/(a-n));return t*t*(3-2*t)};function ER(n,a){let e=W0[n];if(a===e)return 1;let t=W0[n+(a>e?1:-1)];if(!t)return 1;let i=1-$e(Math.log(a/e)/Math.log(t/e));return Math.sin(i*Math.PI*.5)/(1+1.17*i*(1-i))}function JR(n){let a=atob(n.slice(n.indexOf(",")+1)),e=new Uint8Array(a.length);for(let t=0;t<a.length;t++)e[t]=a.charCodeAt(t);return e.buffer}function PR(n){let a=n.sampleRate,e=n.createBuffer(2,Math.round(.92*a),a),t=473812;for(let i=0;i<2;i++){let r=e.getChannelData(i),s=0;for(let f=0;f<r.length;f++){t=Math.imul(t,1664525)+1013904223>>>0;let h=t/2147483648-1;s+=.27*(h-s);let c=f/a,l=$e((c-.018)/.065);r[f]=l*(.038*s*Math.exp(-6.8*c)+.013*h*Math.exp(-14*c))}(i?[.019,.041,.071,.109]:[.024,.035,.079,.122]).forEach((f,h)=>{r[Math.round(f*a)]+=[.46,-.31,.22,.15][h]})}return e}var Oc=class{constructor(a,e){this.ctx=a;let t=this.keep(a.createWaveShaper()),i=new Float32Array(4097);for(let o=0;o<i.length;o++){let f=(o/(i.length-1)*2-1)*2,h=Math.abs(f)-.56;i[o]=h<=0?f:Math.sign(f)*(.56+.34*Math.tanh(h/.34))}t.curve=i,t.connect(e),this.mix=this.gain(t,.445),this.wetSend=this.gain(this.mix);let r=this.keep(a.createConvolver());r.normalize=!1,r.buffer=PR(a),r.connect(this.wetSend),this.motion=this.gain(this.mix,1),this.collision=this.gain(this.mix,1),this.collision.connect(r),this.vehicle=this.gain(this.motion,1),this.vehicle.connect(r),this.outside=this.filter(this.vehicle,"lowpass",3100,.65),this.passPan=this.panner(this.outside),this.windPan=this.panner(this.motion),this.railPan=this.panner(this.vehicle),this.sprayPan=this.panner(this.motion),this.motorPan=this.panner(this.vehicle);let s=this.filter(this.motorPan,"peaking",153,.82);s.gain.value=2.2,this.intake=this.filter(s,"lowpass",3e3,.66),this.cut=this.gain(this.intake,1),this.load=this.gain(this.cut),this.overrun=this.gain(this.cut),this.channels=this.keep(a.createChannelSplitter(2)),this.channels.connect(this.overrun,0),this.channels.connect(this.load,1),this.revs=this.keep(a.createConstantSource()),this.revs.offset.value=840,this.revs.start(),this.ready=this.prepare()}ready;unavailable=[];mix;motion;collision;vehicle;intake;outside;motorPan;passPan;windPan;railPan;sprayPan;wetSend;revs;load;overrun;cut;channels;motor=[];loops={};samples={};notes=new Set;targets=new WeakMap;pending=new Map;nodes=[];frame;glassMotor;prepared=!1;stopped=!1;rumbleIndex=0;shiftIndex=0;hitIndex=0;onWater=!1;splashIndex=0;lastSplash=-1;gear=0;blip=0;lastHorn=-1;lastHit=-1;lastShift=-1;lastClick=-1;previousTraffic=0;passing=0;angle=0;keep(a){return this.nodes.push(a),a}gain(a,e=0){let t=this.keep(this.ctx.createGain());return t.gain.value=e,t.connect(a),t}filter(a,e,t,i){let r=this.keep(this.ctx.createBiquadFilter());return r.type=e,r.frequency.value=t,r.Q.value=i,r.connect(a),r}panner(a){let e=this.keep(this.ctx.createStereoPanner());return e.connect(a),e}async prepare(){let a=async(e,t,i)=>{try{let r=await this.ctx.decodeAudioData(JR(t));this.stopped||i(r)}catch{this.stopped||this.unavailable.push(e)}};if(await Promise.all([a("powertrain",r1,e=>this.setupEngine(e)),...Object.keys(v1).map(e=>a(e,v1[e],t=>this.setupBed(e,t))),...Object.keys(B1).map(e=>a(e,B1[e],t=>{this.samples[e]=t}))]),!this.stopped){this.prepared=!0;for(let[e,t]of this.pending)this.ctx.currentTime-t.when<.28&&this.event(e,t.amount,t.side);this.pending.clear()}}setupEngine(a){let e=this.ctx.currentTime+.03;W0.forEach((t,i)=>{let r=this.keep(this.ctx.createBufferSource());r.buffer=a,r.loop=!0,r.loopStart=i*L1,r.loopEnd=(i+1)*L1,r.playbackRate.value=0;let s=this.keep(this.ctx.createGain());s.gain.value=1/t,this.revs.connect(s),s.connect(r.playbackRate);let o=this.gain(this.channels);r.connect(o),r.start(e,r.loopStart),this.motor.push({source:r,gain:o})})}setupBed(a,e){let t=a==="nearby"||a==="pass"?this.passPan:a==="grind"||a==="drag"?this.railPan:a==="spray"?this.sprayPan:a==="wind"?this.windPan:a==="scrub"?this.outside:this.motion,i=this.gain(t),r=this.keep(this.ctx.createBufferSource()),s=Math.round(.047*e.sampleRate),o=Math.round(.036*e.sampleRate),f=e.length-o;for(let h=0;h<e.numberOfChannels;h++){let c=e.getChannelData(h);for(let l=0;l<s;l++){let d=l*Math.PI/(2*(s-1));c[f-s+l]=c[f-s+l]*Math.cos(d)+c[o+l]*Math.sin(d)}}r.buffer=e,r.loop=!0,r.loopStart=(o+s)/e.sampleRate,r.loopEnd=f/e.sampleRate,r.connect(i),r.start(0,r.loopStart),this.loops[a]={source:r,gain:i}}smooth(a,e,t){let i=this.targets.get(a);i!==void 0&&(i===e||e!==0&&Math.abs(e-i)<12e-5)||(a.setTargetAtTime(e,this.ctx.currentTime,t),this.targets.set(a,e))}bed(a,e,t=1,i=.068){let r=this.loops[a];r&&(this.smooth(r.gain.gain,e,i),this.smooth(r.source.playbackRate,t,.105))}update(a,e){if(this.stopped)return;this.frame=e;let t=Math.abs(e.speed),i=$e(t/9),r=$e(t/45),s=$e(e.tunnel),o=$e(e.window+e.exterior*(1-e.window)),f=(1-e.exterior)*e.window,h=$e(e.look??0,-1,1),c=$e(e.wet??e.rain)*(1-s*.93),l=e.snow*(1-s),d=e.rain*(1-s),u=$e(e.defrost??0),m=$e(e.throttle),I=$e(e.rpm,720,8500),M=I/8400,p=$e(e.waterContact??0),R=$e(e.hydro??0),y=$e(e.railContact??0,-1,1),$=$e((e.wheelSlip??0)/11),U=$e((e.slip-.11)*1.18+Math.max(0,e.brake-.89)*.65+.33*$),N=Math.min(.1,Math.max(.001,a));this.angle+=N;let V=Math.sin(this.angle*4.7)*.63+Math.sin(this.angle*8.3)*.37,K=$e((1420-I)/545),b=I+K*(8*V+4*Math.sin(1.6*this.angle)),J=Number(e.engine);this.smooth(this.revs.offset,b,.019);for(let ia=0;ia<this.motor.length;ia++)this.smooth(this.motor[ia].gain.gain,ER(ia,I),.029);this.blip*=Math.exp(-N/.086),e.gear>0&&e.gear<this.gear&&this.ctx.currentTime-this.lastShift<.16&&(this.blip=.63*i),this.gear=e.gear;let T=Math.max(m,this.blip),w=Math.pow(T,.79),C=J*(.75+.17*e.exterior+.11*f)*(e.gear===-1?.86:1);this.smooth(this.load.gain,C*w*(.66+.16*M),.031),this.smooth(this.overrun.gain,C*(1-w)*(.36+.092*M+K*.04),.054),this.smooth(this.intake.frequency,1040+T*2560+M*1450+o*3110,.047),this.smooth(this.motorPan.pan,$e(.054-.23*h-.12*f,-1,1),.05),this.smooth(this.outside.frequency,2050+6800*o+1100*r,.11),this.smooth(this.wetSend.gain,s*(.56+o*.26),.1),this.smooth(this.windPan.pan,-.54*f,.07);let L=i*(.074+.212*Math.pow(r,.7)),A=l*i;this.bed("road",L*(1-.58*A)*(1+s*.18)*(1-.87*R),.64+.53*r),this.bed("wet",L*c*(.76+.27*o)*(1-.52*R),.69+.42*r),this.bed("powder",A*(.135+.073*r),.69+.49*r),this.bed("scrub",U*i*(.46-.18*c-.15*A)*(1-.96*R)*(1-.7*Math.abs(y)),.8+.24*r+V*.041,.032),this.contact(t,y,p,R,e.hydroSide??0,h,o),this.bed("wind",i*Math.pow($e(t/47),1.33)*(.089+.33*o),.73+.44*r),this.bed("rain",d*(.175+r*.094+.113*o),.98+.084*r),this.bed("roof",(d*(.23+d*.064)+l*.039)*(1-.63*e.exterior),.96+.08*r-.25*l),this.bed("vent",u*.104*(1-e.exterior),.85+u*.16,.25);let q=$e(e.traffic),j=(q-this.previousTraffic)/N;this.previousTraffic=q,this.passing+=($e(j,-1,1)-this.passing)*(1-Math.exp(-N*17));let v=q*(.385+.19*o),X=1+.136*this.passing;this.smooth(this.passPan.pan,$e(e.pan*.89-h*.12,-1,1),.033),this.bed("pass",v*(1-.65*c),X,.034),this.bed("nearby",v*c,X,.033)}contact(a,e,t,i,r,s,o){let f=$e(a/46),h=Math.sqrt(Math.abs(e))*xo(.4,5,a),c=.19*s,l=$e(Math.sign(e)*.79-c,-.95,.95);h>.001&&this.smooth(this.railPan.pan,l,.016),this.bed("drag",h*(.276+f*.37),.52+.91*f,h>.001?.015:.041),this.bed("grind",h*(.28+.36*f+.12*o),.69+1.06*f,.019);let d=Math.sqrt(t)*xo(.8,12,a),u=$e(1.02*r-c,-.87,.87);this.smooth(this.sprayPan.pan,u,.023),this.bed("spray",d*(.16+f*.37+i*.21+o*.11),.74+f*.53,d>.05?.016:.063);let m=this.ctx.currentTime;d<.105&&(this.onWater=!1),!this.onWater&&d>.28&&m-this.lastSplash>.28&&(this.onWater=!0,this.lastSplash=m,this.play("splash",this.motion,.115+.282*f,.88+.38*f+.072*Math.sin(this.splashIndex++*2.16),u))}play(a,e,t,i,r=0,s=0){let o=this.samples[a];if(!o||t<=.001)return;let f=this.ctx.createBufferSource();f.buffer=o,f.playbackRate.value=i;let h=this.ctx.createGain();h.gain.value=t;let c=this.ctx.createStereoPanner();c.pan.value=$e(r,-1,1),f.connect(h).connect(c).connect(e);let l={source:f,gain:h,pan:c};return this.notes.add(l),f.onended=()=>{this.notes.delete(l),this.glassMotor===l&&(this.glassMotor=void 0),f.disconnect(),h.disconnect(),c.disconnect()},f.start(this.ctx.currentTime+s),l}event(a,e=1,t=this.frame?.hitSide??0){if(this.stopped)return;let i=this.ctx.currentTime;if(!this.prepared){this.pending.set(a,{amount:e,when:i,side:t});return}let r=this.frame,s=1-.82*(r?.exterior??0),o=$e(e);switch(a){case"start":this.play("starter",this.vehicle,.61*o,.95);break;case"shift":{if(i-this.lastShift<.12)break;this.lastShift=i;let f=r?.throttle??0;this.cut.gain.cancelScheduledValues(i),this.cut.gain.setTargetAtTime(1-.67*f,i,.012),this.cut.gain.setTargetAtTime(1,i+.071,.021);let h=(this.shiftIndex++&1)===1;this.play(h?"shift1":"shift2",this.mix,s*(.117+f*.125)*o,h?1.56:1.71,.25);break}case"impact":{if(i-this.lastHit<.093||o<=.001)break;this.lastHit=i;let f=$e(t*.79-.18*(r?.look??0),-.96,.96),h=this.hitIndex++,c=Math.sin(h*2.4),l=1.11-.22*o+.071*c,d=xo(.12,.56,o),u=xo(.53,.96,o),m=xo(.69,.98,o);this.play("chassis",this.collision,.78*Math.sqrt(o),l,f*.53),this.play("clunk",this.collision,.53*o*(1-.67*u),.811*l,f,.003),this.play(h%2?"dent":"crush",this.collision,.75*d,l,f,.009),this.play("trim",this.mix,s*.34*d,.89+.125*c,f*.37+.24,.046+.027*(1-o)),this.play("impact",this.collision,.43*u,.82*l,f,.024),this.play("shards",this.collision,.31*m,.97-.091*c,f*.71,.088),this.motion.gain.cancelScheduledValues(i),this.motion.gain.setTargetAtTime(1-.29*d-.24*u,i,.007),this.motion.gain.setTargetAtTime(1,i+.074,.115);break}case"thunder":{let f=this.rumbleIndex++,h=o*(.77-.58*(r?.tunnel??0));this.play(f%2?"storm2":"storm1",this.outside,h,.83+.095*Math.sin(f*1.95),.39*Math.sin(f*2.31));break}case"wipe":{let f=$e(e,.67,1.85);this.play("sweep",this.mix,s*.207,1.76/f,.08),this.play("ice",this.mix,s*.153*(r?.snow??0),1.625/f,.04);break}case"switch":i-this.lastClick>.057&&this.play("click",this.mix,.206*o,.95+.07*Math.sin(i*2.6),.2),this.lastClick=i;break;case"window":this.glassMotor&&(this.glassMotor.gain.gain.setTargetAtTime(0,i,.011),this.glassMotor.source.stop(i+.05)),this.glassMotor=this.play(e<0?"windowUp":"windowDown",this.mix,s*.246,1.35/$e(Math.abs(e),.96,1.68),-.65);break;case"horn":i-this.lastHorn>.38&&(this.play("horn",this.outside,.517*o,.982),this.lastHorn=i);break;default:return a}}dispose(){if(!this.stopped){this.stopped=!0,this.pending.clear();for(let a of this.notes)a.source.stop();this.notes.clear();for(let a of this.motor)a.source.stop();for(let a of Object.values(this.loops))a.source.stop();this.revs.stop();for(let a of this.nodes)a.disconnect();this.nodes.length=0}}};var z0=class{points=[];direct;field;reverb;opening;tunnelReturn;low;tone;master;source;ctx;left;right;scope;external=0;constructor(a,e,t){this.ctx=a,this.master=a.createGain(),this.master.gain.value=0,this.source=a.createMediaElementSource(e),this.scope=a.createAnalyser(),this.scope.fftSize=256,this.scope.smoothingTimeConstant=.73,this.low=a.createBiquadFilter(),this.low.type="lowshelf",this.low.frequency.value=116,this.tone=a.createBiquadFilter(),this.tone.type="lowpass",this.tone.frequency.value=20400,this.tone.Q.value=-.9;let i=a.createBiquadFilter();i.type="highshelf",i.frequency.value=5900,i.gain.value=3.7,this.low.connect(this.tone).connect(i).connect(this.master).connect(this.scope).connect(t),this.direct=a.createGain(),this.direct.gain.value=0,this.field=a.createGain(),this.field.gain.value=.8,this.field.connect(this.low);let r=a.createGain();r.channelCountMode="explicit",r.channelCount=2;let s=a.createChannelSplitter(2);this.source.connect(r).connect(s),r.connect(this.direct).connect(this.master),this.left=a.createGain(),this.right=a.createGain(),s.connect(this.left,0),s.connect(this.right,1);for(let l=0;l<4;l++){let d=l%2===0,u=l>1,m=a.createPanner();m.panningModel="HRTF",m.distanceModel="inverse",m.refDistance=.97,m.rolloffFactor=.51,m.maxDistance=34,m.setPosition((d?-1:1)*(u?.627:.755),u?.954:.867,u?.971:-.469);let I=a.createGain();I.gain.value=u?.2:.89;let M=d?this.left:this.right;if(u){let p=a.createDelay(.15);p.delayTime.value=d?.008:.0094,M.connect(p).connect(I)}else M.connect(I);I.connect(m).connect(this.field),this.points.push(m)}this.reverb=a.createGain(),this.reverb.gain.value=.072,this.reverb.connect(this.low);let o=a.createBiquadFilter();o.type="lowpass",o.frequency.value=4100,this.field.connect(o);for(let[l,d,u]of[[.0041,.39,.43],[.0072,-.55,.33],[.0131,.58,.206],[.026,-.16,.124]]){let m=a.createDelay(.1),I=a.createStereoPanner(),M=a.createGain();m.delayTime.value=l,I.pan.value=d,M.gain.value=u,o.connect(m).connect(I).connect(M).connect(this.reverb)}let f=a.createPanner();f.panningModel="HRTF",f.setPosition(-.81,1.067,.13),f.rolloffFactor=.46,f.connect(this.master);let h=a.createBiquadFilter();h.channelCountMode="explicit",h.channelCount=1,h.type="highpass",h.frequency.value=390,h.Q.value=-3,r.connect(h),this.opening=a.createGain(),this.opening.gain.value=0,h.connect(this.opening).connect(f);let c=a.createBiquadFilter();c.type="lowpass",c.frequency.value=3600,h.connect(c),this.tunnelReturn=a.createGain(),this.tunnelReturn.gain.value=0,this.tunnelReturn.connect(f);for(let[l,d]of[[.031,1],[.053,-.58],[.089,.31]]){let u=a.createDelay(.1),m=a.createGain();u.delayTime.value=l,m.gain.value=d,c.connect(u).connect(m).connect(this.tunnelReturn)}}last=new Map;to(a,e,t=.026){let i=this.last.get(a);i===e||i!==void 0&&e!==0&&Math.abs(i-e)<18e-5||(a.setTargetAtTime(e,this.ctx.currentTime,t),this.last.set(a,e))}update(a,e,t,i,r,s){let o=this.ctx.listener,f=e.listener,h=e.direction,c=e.view==="chase"?1:e.view==="hood"?.82:0;this.external=ga(this.external,c,8,a);let l=this.external;o.positionX?(this.to(o.positionX,f.x),this.to(o.positionY,f.y),this.to(o.positionZ,f.z),this.to(o.forwardX,h.x),this.to(o.forwardY,h.y),this.to(o.forwardZ,h.z)):(o.setPosition(f.x,f.y,f.z),o.setOrientation(h.x,h.y,h.z,0,1,0));let d=-f.x/Math.max(.1,Math.hypot(f.x,f.z)),u=t*(.55+.45*d);this.to(this.opening.gain,r?l*u*.86:0,.058),this.to(this.tunnelReturn.gain,r?i*(.012+t*.17+l*.25):0,.083),this.to(this.direct.gain,r?0:1,.065),this.to(this.field.gain,r?.8+.3*l:0,.065),this.to(this.reverb.gain,r?.115*(1-.72*t)+l*.17:0,.095),this.to(this.tone.frequency,de(Math.min(20200,this.ctx.sampleRate*.47),1950+1100*u,l),.06),this.to(this.low.gain,1.65-1.38*t+l*2.33,.05),this.to(this.left.gain,.955+.12*t),this.to(this.master.gain,s*(r?.87:.72),.03)}};function VR(n){return n.type.startsWith("audio/")||/\.(mp3|m4a|aac|wav|webm|flac|ogg|oga|opus|aiff?)$/i.test(n.name)}function KR(n){return n.name.replace(/\.[^.]*$/,"").trim()||n.name}var Yc=class{constructor(a){this.game=a;a.event=this.cue;let e={signal:this.listeners.signal};this.player.preload="metadata",this.player.addEventListener("ended",()=>{this.player.ended&&this.player.currentSrc===this.source&&this.skip(1)},e);for(let t of["play","pause","loadedmetadata"])this.player.addEventListener(t,()=>this.onChange(),e);this.player.addEventListener("error",()=>{!this.source||!this.player.error||this.player.currentSrc!==this.source||(this.bad.add(this.files[this.current]),this.onError("This browser couldn\u2019t decode that track. Try an MP3 or WAV."),this.skip(1,this.wantsPlayback))},e)}player=new Audio;context;sfx;gameBus;master;music;source="";parked=!1;token=0;wantsPlayback=!1;disposed=!1;bad=new WeakSet;listeners=new AbortController;cue=(a,e)=>this.playCue(a,e);fourier=new Uint8Array(128);volume=.72;effects=.76;muted=!1;spatial=!0;files=[];current=-1;onChange=()=>{};onError=()=>{};get title(){return this.files[this.current]?KR(this.files[this.current]):""}get active(){return!this.player.paused&&!this.player.ended&&!this.player.error}get elapsed(){return this.player.currentTime||0}get duration(){return Number.isFinite(this.player.duration)?this.player.duration:0}get ready(){return this.sfx?.ready}wake(){if(!this.disposed){if(!this.context)try{let a=new AudioContext({latencyHint:"interactive"});this.context=a;let e=a.createDynamicsCompressor();e.threshold.value=-7,e.knee.value=7,e.ratio.value=9,e.attack.value=.003,e.release.value=.19,this.master=a.createGain(),this.master.gain.value=this.muted?0:.91;let t=a.createGain(),i=a.createWaveShaper();t.gain.value=.5;let r=new Float32Array(4097);for(let s=0;s<r.length;s++){let o=4*s/(r.length-1)-2,f=Math.abs(o)-.84;r[s]=f<=0?o:Math.sign(o)*(.84+.14*Math.tanh(f/.14))}i.curve=r,this.master.connect(e).connect(t).connect(i).connect(a.destination),this.gameBus=a.createGain(),this.gameBus.gain.value=this.effects*.7,this.gameBus.connect(this.master),this.sfx=new Oc(a,this.gameBus),this.sfx.ready.then(()=>{this.sfx?.unavailable.length&&this.onError("Some driving sounds did not load.")}).catch(()=>{this.disposed||this.onError("Some driving sounds did not load.")}),this.music=new z0(a,this.player,this.master)}catch{this.onError("Audio is unavailable in this browser.")}this.context?.state==="suspended"&&!this.parked&&this.resumeContext()}}resumeContext(){this.context?.resume().catch(()=>{this.disposed||this.onError("Click to enable sound.")})}playCue(a,e){this.sfx?.event(a,e,this.game.drive.hitSide)}async play(){if(this.disposed||!this.source||(this.wantsPlayback=!0,this.parked))return;if(this.wake(),!this.music){this.wantsPlayback=!1;return}let a=this.token;try{await this.player.play(),a===this.token&&this.bad.delete(this.files[this.current])}catch(e){a===this.token&&e instanceof DOMException&&e.name==="NotAllowedError"&&(this.wantsPlayback=!1,this.onError("Press Play to start audio."))}a===this.token&&this.onChange()}pauseGame(a){this.disposed||a===this.parked||(this.parked=a,a?(this.player.pause(),this.context?.suspend()):(this.context?this.resumeContext():this.wake(),this.wantsPlayback&&this.play()))}toggle(){this.disposed||!this.source||((this.parked?this.wantsPlayback:this.active)?(this.wantsPlayback=!1,this.player.pause()):this.play(),this.onChange())}release(){this.token++,this.wantsPlayback=!1;let a=this.source;this.source="",this.player.pause(),this.player.removeAttribute("src"),this.player.load(),a&&URL.revokeObjectURL(a)}load(a,e=!0){this.disposed||!this.files[a]||(this.wake(),this.release(),this.current=a,this.source=URL.createObjectURL(this.files[a]),this.player.src=this.source,e&&this.play(),this.onChange())}skip(a,e=!0){if(this.disposed)return;let t=this.files.length;for(let i=1;i<=t;i++){let r=((this.current+a*i)%t+t)%t;if(!this.bad.has(this.files[r])){this.load(r,e);return}}this.wantsPlayback=!1,this.player.pause(),this.onChange()}add(a){if(this.disposed)return!1;let e=a.filter(VR);if(!e.length)return this.onError("Choose a supported audio file."),!1;let t=this.files.length;return this.files.push(...e),!this.wantsPlayback||t===0?this.load(t):this.onChange(),!0}remove(a){if(this.disposed||!this.files[a])return;let e=this.wantsPlayback;this.files.splice(a,1),this.current===a?this.files.length?this.load(Math.min(a,this.files.length-1),e):(this.release(),this.current=-1):this.current>a&&this.current--,this.onChange()}seek(a){this.duration>0&&(this.player.currentTime=k(a)*this.duration)}spectrum(){return this.music?.scope.getByteFrequencyData(this.fourier),this.fourier}update(a){if(this.disposed)return;let e=this.game,t=e.drive,i=e.climate,r=this.context;if(e.track=this.active?this.title:"",!this.sfx||!r||!this.gameBus||!this.master||this.parked)return;this.music?.update(a,e.car,i.window,e.interior,this.spatial,this.volume);let s=this.muted?0:.93;Math.abs(this.master.gain.value-s)>.001&&this.master.gain.setTargetAtTime(s,r.currentTime,.018);let o=this.effects*de(.89,.53,this.active?k(this.volume/.68):0);Math.abs(this.gameBus.gain.value-o)>.003&&this.gameBus.gain.setTargetAtTime(o,r.currentTime,.1);let f=0,h=0;if(t.trafficEnabled)for(let c of t.traffic){let l=c.offset-t.offset,d=c.s-t.s,u=Math.exp(-(.008*d*d+.017*l*l))*(.36+.64*k(Math.abs(t.speed-c.speed)/21));u>f&&(f=u,h=k(l*.34,-1,1))}this.sfx.update(a,{rpm:t.rpm,speed:t.speed,gear:t.gear,engine:!0,throttle:t.throttle,brake:t.brake,slip:t.slip,pan:h,traffic:f,window:i.window,rain:i.rain*(1-e.interior),snow:i.snow*(1-e.interior),wet:i.wet*(1-e.interior*.88),tunnel:e.interior,exterior:e.car.view==="cockpit"?0:1,look:k(e.car.headTurn,-1,1),defrost:i.defrost?1:0,hitSide:t.hitSide,railContact:t.railContact,waterContact:t.waterContact,hydro:t.hydro,hydroSide:t.hydroSide,wheelSlip:t.wheelSlip})}dispose(){this.disposed||(this.disposed=!0,this.listeners.abort(),this.release(),this.current=-1,this.files.length=0,this.fourier.fill(0),this.game.event===this.cue&&(this.game.event=()=>{},this.game.track=""),this.sfx?.dispose(),this.context&&this.context.state!=="closed"&&this.context.close(),this.context=void 0,this.sfx=void 0,this.music=void 0,this.master=this.gameBus=void 0)}};var q1=`# Sound credits

## Engine

[BMWM3_01.wav by ikbenraar](https://freesound.org/people/ikbenraar/sounds/415276/) \xA9 2018 ikbenraar, licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Recorded on an airstrip in Belgium. The model year is unspecified. For this game the acceleration and overrun were excerpted, filtered, retuned by firing frequency, looped and mixed with the V8 and BMW 320 recordings below. Eight speed ranges follow the simulated tachometer. The recording artist has no affiliation with the game.

## Field recordings and Foley

The following contributors released their recordings under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). Clips were trimmed, levelled, filtered and, where needed, looped or timed to the motion of the car.

- [GranTurismo V8 idle and launch by myeclecticself](https://freesound.org/people/myeclecticself/sounds/585215/) supplies the uneven bank pulses and intake sound.
- [BMW 320 engine start by joanfelipsound](https://freesound.org/people/joanfelipsound/sounds/57939/) supplies the starter and idle detail.
- [Lotus Elise gear changes by conicity](https://freesound.org/people/conicity/sounds/697837/) accompany a torque cut between gears.
- [Car air vent by RutgerMuller](https://freesound.org/people/RutgerMuller/sounds/50901/) supplies the fan and switch.
- [Electric windows by Gutek](https://freesound.org/people/Gutek/sounds/109194/) supply both directions of window travel.
- [S63 AMG horn by marcelweiss](https://freesound.org/people/marcelweiss/sounds/505322/) supplies the horn.
- [Interior highway drive by gecop](https://freesound.org/people/gecop/sounds/521766/) and [wet highway by bmacphail](https://freesound.org/people/bmacphail/sounds/795866/) supply road noise.
- [Car14 by ihaevevaa](https://freesound.org/people/ihaevevaa/sounds/713619/) adds tire noise on snow in Finland.
- [Chrysler LHS tire squeal 04 by audible-edge](https://freesound.org/people/audible-edge/sounds/71739/) follows wheel slip.
- [Wind through a car window by FunWithSound](https://freesound.org/people/FunWithSound/sounds/439242/) responds to speed and window position.
- [Car passing by Framefive](https://freesound.org/people/Framefive/sounds/128124/) and [Toronto street splash by TRP](https://freesound.org/people/TRP/sounds/616807/) follow traffic on either side.
- [Soft rain on a windshield by eRobb4](https://freesound.org/people/eRobb4/sounds/344463/) and [rain inside a car by Nox_Sound](https://freesound.org/people/Nox_Sound/sounds/535870/) supply distinct glass and roof layers.
- [Car windshield wipers by kev_durr](https://freesound.org/people/kev_durr/sounds/349188/), [windshield wipers by gyzhor](https://freesound.org/people/gyzhor/sounds/874304/) and [frozen windshield by Breviceps](https://freesound.org/people/Breviceps/sounds/573586/) follow the sweep of the blades.
- [Thunder crack 2](https://freesound.org/people/cognito%20perceptu/sounds/347854/) and [thunder sharp dry crack](https://freesound.org/people/cognito%20perceptu/sounds/536900/) by cognito perceptu follow lightning.
- [Metal Hit 2 by dslrguide](https://freesound.org/people/dslrguide/sounds/321482/) and [Car Crash with Glass by magnuswaker](https://freesound.org/people/magnuswaker/sounds/592388/) supply the impact layers.

## Contacts and standing water

The following recordings and Foley were released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). The game uses short excerpts, filtered, retimed, layered and mixed for the driver's seat.

- [Car door closing from inside by zoombackcamera](https://freesound.org/people/zoombackcamera/sounds/689225/) gives each hit a low pulse through the cabin.
- [Metal crunching](https://freesound.org/people/craigsmith/sounds/675475/), [metallic bumps](https://freesound.org/people/craigsmith/sounds/675466/) and [side swipes](https://freesound.org/people/craigsmith/sounds/675850/) from the USC sound effects collection digitized by Craig Smith supply the deformation sounds.
- [Plastic impact by simonjsounds](https://freesound.org/people/simonjsounds/sounds/260001/) and [Bucket of Junk Shake by ErikH2000](https://freesound.org/people/ErikH2000/sounds/213067/) provide the loose trim and hardware.
- [Glass Shattering and Falling by 221Beimesche](https://freesound.org/people/221Beimesche/sounds/336425/) adds falling fragments during severe collisions.
- [Metal pipe on concrete by RutgerMuller](https://freesound.org/people/RutgerMuller/sounds/104361/), [Scraping Stone by dslrguide](https://freesound.org/people/dslrguide/sounds/321488/) and [stone sliding on concrete by TRP](https://freesound.org/people/TRP/sounds/715671/) follow the speed and pressure against a barrier.
- [Cars crossing a deep puddle by kyles](https://freesound.org/people/kyles/sounds/452178/) supplies the first splash and sustained spray. The spray follows water depth and the loss of contact beneath the tires.
`;var Kt=(n,a,e,t=e)=>`<button type="button" id="${n}" class="icon" aria-label="${e}" data-label="${t}">${Gn(a)}</button>`,A1=n=>Math.floor(n/60)+":"+String(Math.floor(n)%60).padStart(2,"0"),ko=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),TR={rain:"Rain",storm:"Storm",snow:"Snow",fog:"Fog",clear:"Clear"},G1={auto:"Auto",temporal:"TAA",native:"Native",ultra:"Ultra",performance:"Fast"},jo={auto:"Auto",slow:"Slow",fast:"Fast",off:"Off"},x1={night:"Night",dusk:"Dusk",day:"Day"},j1={km:"km/h",mile:"mph"},FR=[["Accelerate","W","\u2191"],["Brake \xB7 hold to reverse","S","\u2193"],["Steer","A","D","\u2190","\u2192"],["Handbrake","Space"],["Shift down \xB7 up","Q","E"],["Automatic gearbox","X"],["Cruise & lane assist","G"],["Cycle seat views","C"],["Inspect gauges \xB7 hold","Z"],["Look around","Drag"],["Wipers","V"],["Defrost windshield","B"],["Driver window","O"],["High beams","L"],["Horn","J"],["Weather","N"],["Music","M"],["Play or pause track","K"],["Mute all audio","U"],["Show or hide HUD","H"],["Full screen","F"],["Pause or resume","P"],["Reset at standstill","R"]],SR=()=>q1.split(`
`).filter(n=>n.trim()&&!n.startsWith("# ")).map(n=>n.startsWith("## ")?"<h3>"+ko(n.slice(3))+"</h3>":"<p>"+ko(n.replace(/^- /,"")).replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')+"</p>").join("");function le(n){let a=document.getElementById(n);if(!a)throw Error("Missing control "+n);return a}var gR=n=>n==="music"?"Car stereo":n==="weather"?"Conditions":"Drive settings",xn='<div class="line"></div>',ji=(n,a,e)=>`<div class="row"><span>${a}</span><button class="switch" type="button" role="switch" id="${n}" aria-checked="${e}" aria-label="${a}"></button></div>`,gr=(n,a,e)=>`<label class="row"><span>${a}</span><input type="range" id="${n}" aria-label="${a}" min="0" max="100" value="${Math.round(e*100)}" style="--p:${Math.round(e*100)}%"></label>`;function Gs(n,a,e,t=!1){return`<div class="${t?"choices":"seg"}" role="group" aria-label="${n}">${Object.entries(a).map(([i,r])=>`<button type="button" id="choice-${n}-${i}" data-k="${n}" data-v="${i}" class="${i===e?"on":""}" aria-pressed="${i===e}">${t?Gn(i==="day"?"clear":i):""}${r}</button>`).join("")}</div>`}var HR=`<nav id="tools" aria-label="Driving controls">
${Kt("window","window","Open window","Open window \xB7 O")}
${Kt("wipe","wiper","Wipers","Wipers \xB7 Auto \xB7 V")}
${Kt("conditions","rain","Weather","Weather \xB7 N")}
${Kt("tracks","music","Music","Music \xB7 M")}
${Kt("camera","camera","Cycle seat views","Seat view \xB7 C")}
${Kt("keys","controls","Controls and settings","Controls \xB7 ?")}
${Kt("max","full","Enter full screen","Full screen \xB7 F")}
${Kt("stop","pause","Pause","Pause \xB7 P")}</nav>`,wR=`${HR}
<div id="overlay" class="passive"></div>
<div id="readout" class="passive" aria-label="Instrument cluster">
  <div class="speedline"><span id="digits">103</span><span id="unit">KM/H</span>
    <span id="gear">D7</span>
  </div>
  <div id="rev" aria-hidden="true"><div id="needle"></div></div>
  <div id="slip" hidden>Low grip</div>
</div>
<span id="frames" class="passive" hidden></span>
<div id="sheet" role="dialog" aria-labelledby="sheet-title" hidden></div>
<button id="resume" aria-label="Resume driving" hidden>${Gn("play")}</button>
<div id="notice" role="status" class="passive"></div>
<div id="drop" class="passive" hidden>Drop audio to play</div>
<div id="touch" aria-label="Touch driving">
 <div>${Kt("turnLeft","left","Steer left")}${Kt("turnRight","right","Steer right")}</div>
 <div>${Kt("pedalBrake","brake","Brake and reverse")}${Kt("pedalGas","gas","Accelerate")}</div>
</div>
<input id="picker" type="file" accept="audio/*,.mp3,.m4a,.flac,.wav,.aac,.ogg,.opus,.aiff" multiple>`,CR=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"],k1={weather:"conditions",music:"tracks",controls:"keys"},Zc=class{constructor(a,e){this.game=a;this.host=e;e.innerHTML=wR,this.audio=new Yc(a),this.audio.onError=t=>this.toast(t,3200),this.audio.onChange=()=>{this.sheet==="music"&&this.panel()},this.connect(),this.update(0)}keyset=new Set;pad={throttle:0,brake:0,steer:0,handbrake:!1};sheet="";tab="keys";closing=0;prevStamp=0;fps=0;counter=0;seconds=0;units="km";drag=null;pads=[];hapticPad=null;resumeFocus="";fpsEnabled=!1;hasInput=!1;horizon=0;frozen=!1;audio;toast(a,e=1560){if(!a)return;let t=le("notice");t.textContent=a,t.classList.add("shown"),window.clearTimeout(this.closing),this.closing=window.setTimeout(()=>t.classList.remove("shown"),e)}setButton(a,e,t,i){let r=le(a);r.innerHTML=Gn(e),r.dataset.label=t+(i?" \xB7 "+i:""),r.setAttribute("aria-label",t)}open(a,e){this.host.classList.remove("hide"),e&&(this.tab=e);let t=this.resumeFocus,i=le("sheet").contains(document.activeElement);a&&this.restoreView(),this.sheet=a;for(let r of["weather","music","controls"])le(k1[r]).setAttribute("aria-expanded",String(r===a));le("tools").classList.toggle("busy",a!==""),le("resume").hidden=!this.frozen||!!this.sheet,this.resumeFocus=a?k1[a]:"",this.panel(),!a&&i&&t&&le(t).focus({preventScroll:!0})}toggle(a){this.open(this.sheet===a?"":a)}panel(){let a=this.audio,e=this.game,t=e.drive,i=e.climate,r=le("sheet");if(r.hidden=!this.sheet,!this.sheet){r.innerHTML="";return}let s=document.activeElement,o=s instanceof HTMLElement&&r.contains(s)?s.id:"",h=r.dataset.tab===this.sheet?r.scrollTop:0;r.dataset.tab=this.sheet;let c="";if(this.sheet==="weather")c=Gs("Weather",TR,i.target,!0)+xn+Gs("Light",x1,i.sun)+'<h3 class="section">Wipers</h3>'+Gs("Wipers",jo,i.wipers)+xn+ji("defrost","Windshield defroster",i.defrost)+ji("highBeam","High beams",i.highBeam)+ji("window2","Driver window open",i.opening);else if(this.sheet==="music"){let l=a.current>=0;c=l?`<div class="trackline"><strong title="${ko(a.title)}">${ko(a.title)}</strong><canvas width="68" height="46" id="levels"></canvas></div>
        <input type="range" id="seek" min="0" max="1000" value="0" aria-label="Track position">
        <div class="time"><span id="elapsed">0:00</span><span id="length">0:00</span></div>
        <div id="transport">${Kt("previous","prev","Previous track")}${Kt("toggle",a.active?"pause":"play",a.active?"Pause music":"Play music")}${Kt("next","next","Next track")}</div>`:`<button id="droparea">${Gn("folder")}Choose music<small>or drop audio files here</small></button><p class="hint">Files play locally on this device.</p>`,c+=xn+gr("volume","Music volume",a.volume)+ji("spatial","3D cabin sound",a.spatial),l&&(c+=`<div class="queue">${a.files.map((d,u)=>`<div><button id="track-${u}" data-track="${u}" class="${u===a.current?"current":""}"><em>${u+1}</em><span>${ko(d.name.replace(/\.[^.]*$/,""))}</span></button><button id="remove-${u}" class="icon" data-remove="${u}" aria-label="Remove track ${u+1}">${Gn("close")}</button></div>`).join("")}</div>
        <button class="action" id="more">${Gn("folder")}Add tracks</button>`)}else c=`<div class="tabs">${[["keys","Controls"],["drive","Car"],["display","Graphics"],["credits","Audio credits"]].map(([l,d])=>`<button id="tab-${l}" data-tabkey="${l}" class="${l===this.tab?"on":""}" aria-pressed="${l===this.tab}">${d}</button>`).join("")}</div>`,this.tab==="keys"?c+='<p class="hint" style="margin-bottom:12px">The car starts in cruise. Use the pedals or steering to take over.</p>'+FR.map(([l,...d])=>`<div class="bind"><span>${l}</span><div>${d.map(u=>`<kbd>${u}</kbd>`).join("")}</div></div>`).join("")+xn+'<p class="hint">Gamepad \xB7 left stick to steer, triggers for pedals, shoulders to shift, D-pad down for automatic, A for handbrake, Y for seat view and Start to pause.</p>':this.tab==="drive"?c+=ji("cruise","Cruise & lane assist",t.cruise)+ji("traffic","Traffic",t.trafficEnabled)+ji("hands","Driver hands",e.car.showHands)+'<div class="row">Gearbox<div style="width:178px" class="seg gearbox"><button id="downshift" aria-label="Shift down">\u2212</button><button id="automatic" aria-label="Automatic gearbox" aria-pressed="'+!t.manual+'" class="'+(t.manual?"":"on")+'">Auto</button><button id="upshift" aria-label="Shift up">+</button></div></div>'+gr("response","Steering response",e.drive.response)+'<h3 class="section">Seat view</h3>'+Gs("Seat",dc,e.car.eye.seat)+'<div class="row">Units<div style="width:146px">'+Gs("Units",j1,this.units)+"</div></div>"+xn+gr("effects","Driving sounds",a.effects)+ji("mute","Mute all",a.muted)+xn+`<div class="row"><span>${ke(t.s).name}</span><span id="trip">${this.trip()}</span></div>
          <button class="action" id="restart">Restart from standstill</button>`:this.tab==="display"?c+='<h3 class="section">Rendering</h3>'+Gs("Rendering",G1,e.optics.mode)+`<p class="hint" id="resolution">${this.describe()}</p>`+xn+gr("exposure","Brightness",(e.optics.exposure-.55)/1.05)+gr("motion","Camera motion",e.car.motion)+(e.optics.mode==="performance"?"":gr("blur","Motion blur",e.optics.motionBlur))+gr("seat","Seat height",(e.car.cameraOffset+.035)/.07)+xn+ji("bloom","Light bloom",e.optics.bloom)+ji("showFPS","Performance display",this.fpsEnabled):c+='<div id="credit">'+SR()+"</div>";r.innerHTML=`<header><h2 id="sheet-title">${gR(this.sheet)}</h2>${Kt("dismiss","close","Close panel")}</header>`+c,o&&document.getElementById(o)?.focus({preventScroll:!0}),r.scrollTop=h,this.sheet==="music"&&this.progress()}describe(){let a=this.game.optics;return a.mode==="auto"?"Adapts resolution to keep driving smooth.":a.mode==="native"?"Full display resolution and 4\xD7 anti-aliasing.":a.mode==="temporal"?"Uses recent frames and depth to smooth and upscale the road.":a.mode==="ultra"?"Supersampling up to 8.6 megapixels with 4\xD7 anti-aliasing.":"Lower resolution with lighter reflections."}progress(){if(this.sheet!=="music"||this.audio.current<0)return;let a=this.audio,e=le("seek");e.matches(":active")||(e.value=String(a.duration>0?a.elapsed/a.duration*1e3:0),e.style.setProperty("--p",Number(e.value)/10+"%")),le("elapsed").textContent=A1(a.elapsed),le("length").textContent=A1(a.duration);let t=le("levels").getContext("2d");if(!t)return;let i=a.spectrum();t.clearRect(0,0,68,46),t.fillStyle="#e6dfd4";for(let r=0;r<9;r++){let s=a.active?Math.max(3,40*(i[Math.floor(r**2*.75)]/255)**2):3;t.fillRect(2+r*7.5,(46-s)*.5,4,s)}}visualRefresh(){let a=this.game.climate;this.setButton("conditions",a.target,"Weather","N"),this.setButton("window",a.opening?"windowUp":"window",a.opening?"Close window":"Open window","O"),this.setButton("wipe","wiper","Wipers \xB7 "+jo[a.wipers],"V"),le("wipe").dataset.lit=String(a.wipers==="fast"||a.wipers==="slow"),le("conditions").dataset.lit=String(a.defrost),this.frozen&&this.game.render(.001)}option(a,e){let t=this.game,i=t.climate;a==="Weather"&&e in X0&&i.set(e),a==="Wipers"&&e in jo&&(i.wipers=e),a==="Light"&&e in x1&&(i.sun=e),a==="Seat"&&e in dc&&t.car.eye.choose(e,this.frozen),a==="Units"&&e in j1&&(this.units=e,this.readout()),a==="Rendering"&&e in G1&&t.resize(e),this.visualRefresh(),this.panel()}nextWipe(){let a=this.game.climate,e=Object.keys(jo);a.wipers=e[(e.indexOf(a.wipers)+1)%e.length],this.visualRefresh(),this.sheet==="weather"&&this.panel(),this.toast("Wipers \xB7 "+jo[a.wipers])}driverWindow(){let a=this.game.climate;a.opening=!a.opening,this.audio.playCue("window",a.opening?1.35:-1.35),this.visualRefresh(),this.sheet==="weather"&&this.panel()}pause(a){this.frozen!==a&&(this.keyset.clear(),this.restoreView(),this.frozen=a,this.host.classList.toggle("paused",a),this.host.classList.remove("hide"),le("resume").hidden=!a||!!this.sheet,this.setButton("stop",a?"play":"pause",a?"Resume":"Pause","P"),this.audio.pauseGame(a))}async fullscreen(){try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():this.toast("Use your browser\u2019s full screen control.")}catch{let a=/Mac/.test(navigator.platform)?"\u2303\u2318F":"F11";this.toast("Use "+a+" for browser full screen.",3200)}}click(a){let e=this.game,t=this.audio,i=e.climate;switch(["window","window2","previous","toggle","next","horn","mute","stop","resume"].includes(a)||t.playCue("switch",.52),a){case"conditions":this.toggle("weather");break;case"tracks":this.toggle("music");break;case"keys":this.toggle("controls");break;case"dismiss":this.open("");break;case"window":case"window2":this.driverWindow();break;case"wipe":this.nextWipe();break;case"camera":e.car.cycle(this.frozen),this.open(""),this.visualRefresh(),this.toast(dc[e.car.eye.seat]+" view",1050);break;case"max":this.fullscreen();break;case"stop":case"resume":this.pause(!this.frozen);break;case"cruise":this.keyset.clear(),e.drive.setCruise(!e.drive.cruise),this.toast(e.drive.cruise?"Cruise on":"Cruise off"),this.panel();break;case"automatic":case"upshift":case"downshift":{let r=e.drive,s=a==="automatic"?0:a==="upshift"?1:-1,o=r.manual;this.frozen&&this.pause(!1);let f=r.paddle(s);s?f?o||this.toast("Manual \xB7 X for auto",1450):this.toast(r.gear<1?"Select drive first":"Gear held",880):this.toast("Automatic",900),this.tab==="drive"&&this.sheet==="controls"&&this.panel();break}case"traffic":e.drive.trafficEnabled=!e.drive.trafficEnabled,this.panel(),this.visualRefresh();break;case"hands":e.car.showHands=!e.car.showHands,this.panel(),this.visualRefresh();break;case"highBeam":i.highBeam=!i.highBeam,this.panel(),this.toast(i.highBeam?"High beams":"Low beams");break;case"defrost":i.defrost=!i.defrost,this.visualRefresh(),this.panel(),this.toast(i.defrost?"Defroster on":"Defroster off");break;case"bloom":e.optics.bloom=!e.optics.bloom,this.visualRefresh(),this.panel();break;case"showFPS":this.fpsEnabled=!this.fpsEnabled,le("frames").hidden=!this.fpsEnabled,this.panel();break;case"spatial":t.spatial=!t.spatial,this.panel();break;case"mute":t.muted=!t.muted,this.panel(),this.toast(t.muted?"Sound off":"Sound on");break;case"droparea":case"more":le("picker").click();break;case"previous":t.skip(-1);break;case"next":t.skip(1);break;case"toggle":t.files.length?t.toggle():this.open("music");break;case"horn":t.playCue("horn");break;case"restart":this.open(""),this.pause(!1),this.keyset.clear(),e.drive.reset(!1),e.trails.reset(),this.toast(matchMedia("(pointer:coarse)").matches?"Hold the right pedal to drive":"Hold W or \u2191 to drive",2400),t.playCue("start");break;case"hide":{let r=this.host.classList.contains("hide");this.open(""),this.host.classList.toggle("hide",!r);break}}}input(a){let e=Number(a.value)/Number(a.max);switch(a.style.setProperty("--p",e*100+"%"),a.id){case"volume":this.audio.volume=e;break;case"seek":this.audio.seek(e);break;case"effects":this.audio.effects=e;break;case"exposure":this.game.optics.exposure=.55+e*1.05,this.visualRefresh();break;case"motion":this.game.car.motion=e;break;case"response":this.game.drive.response=e;break;case"blur":this.game.optics.motionBlur=e,this.visualRefresh();break;case"seat":this.game.car.cameraOffset=(e-.5)*.07,this.visualRefresh();break}}connect(){let a=this.game.renderer.domElement,e=()=>{this.hasInput=!0,this.audio.wake()};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("keydown",t=>{if(t.metaKey||t.ctrlKey||t.altKey)return;e();let i=document.activeElement;if(t.code==="Escape"){if(t.repeat)return;this.sheet?(t.preventDefault(),this.open(""),a.focus({preventScroll:!0})):document.fullscreenElement||this.pause(!this.frozen);return}if(i instanceof HTMLInputElement&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End"].includes(t.code)||(t.code==="Space"||t.code==="Enter")&&i instanceof HTMLButtonElement&&i.matches(":focus-visible"))return;if(t.code==="KeyZ"&&!t.repeat&&!this.sheet&&!this.frozen){t.preventDefault(),this.game.car.inspect=!0,this.host.classList.add("instruments");return}if(CR.includes(t.code)){if(t.preventDefault(),t.repeat)return;this.frozen&&this.pause(!1),this.sheet&&this.open(""),i!==a&&a.focus({preventScroll:!0}),this.keyset.add(t.code);return}let r={KeyQ:"downshift",KeyE:"upshift",KeyX:"automatic",KeyP:"stop",KeyG:"cruise",KeyN:"conditions",KeyC:"camera",KeyF:"max",KeyM:"tracks",KeyK:"toggle",KeyV:"wipe",KeyL:"highBeam",KeyO:"window",KeyB:"defrost",KeyR:"restart",KeyJ:"horn",KeyH:"hide",KeyU:"mute",Slash:"keys"};r[t.code]&&!t.repeat&&(t.preventDefault(),t.code==="Slash"&&(this.tab="keys"),this.click(r[t.code]),this.sheet&&["Slash","KeyM","KeyN"].includes(t.code)&&le("dismiss").focus({preventScroll:!0}))}),window.addEventListener("keyup",t=>{t.code==="KeyZ"&&this.restoreView(),this.keyset.delete(t.code)}),window.addEventListener("blur",()=>{this.releasePointers()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.releasePointers(),this.hasInput&&this.pause(!0))}),document.addEventListener("fullscreenchange",()=>{let t=!!document.fullscreenElement;this.setButton("max",t?"exit":"full",t?"Exit full screen":"Enter full screen","F")}),le("picker").addEventListener("change",t=>{let i=t.target;i.files?.length&&(this.pause(!1),this.audio.add(Array.from(i.files))),i.value=""}),document.addEventListener("dragover",t=>{t.dataTransfer?.types.includes("Files")&&(t.preventDefault(),t.dataTransfer.dropEffect="copy",le("drop").hidden=!1)}),document.addEventListener("dragleave",t=>{t.relatedTarget||(le("drop").hidden=!0)}),document.addEventListener("drop",t=>{t.preventDefault(),le("drop").hidden=!0,t.dataTransfer&&(e(),this.pause(!1),this.audio.add(Array.from(t.dataTransfer.files))&&this.open("music"))}),this.host.addEventListener("click",t=>{let i=t.target;if(!(i instanceof Element))return;let r=i.closest("button");if(!r)return;let s=r.dataset;s.k&&s.v?this.option(s.k,s.v):s.tabkey?(this.tab=s.tabkey,this.panel()):s.track!==void 0?(this.pause(!1),this.audio.load(Number(s.track))):s.remove!==void 0?this.audio.remove(Number(s.remove)):r.id&&!r.closest("#touch")&&(this.frozen&&r.id==="toggle"?(this.pause(!1),this.audio.active||this.audio.play()):(this.frozen&&["previous","next"].includes(r.id)&&this.pause(!1),this.click(r.id))),t.detail&&r.isConnected?r.blur():!t.detail&&this.sheet&&r.closest("#tools")&&le("dismiss").focus({preventScroll:!0})}),this.host.addEventListener("input",t=>{t.target instanceof HTMLInputElement&&t.target.type==="range"&&this.input(t.target)}),a.addEventListener("pointerdown",t=>{if(this.sheet){this.open("");return}if(this.frozen){this.pause(!1);return}this.host.classList.contains("hide")&&t.pointerType==="touch"&&this.host.classList.remove("hide"),a.setPointerCapture(t.pointerId);let i=this.game.car;this.drag={id:t.pointerId,x:t.clientX,y:t.clientY,dx:i.lookX,dy:i.lookY},i.freeLook=!0}),a.addEventListener("pointermove",t=>{let i=this.drag;if(!i||i.id!==t.pointerId)return;let r=this.game.car;r.lookX=k(i.dx+(t.clientX-i.x)*2.62/innerWidth,-1.19,1.19),r.lookY=k(i.dy-(t.clientY-i.y)/innerHeight*.95,-.5,.34)}),a.addEventListener("lostpointercapture",t=>{t.pointerId===this.drag?.id&&(this.drag=null,this.game.car.freeLook=!1)});for(let[t,i]of Object.entries({turnLeft:"KeyA",turnRight:"KeyD",pedalGas:"KeyW",pedalBrake:"KeyS"})){let r=le(t);r.addEventListener("pointerdown",o=>{o.preventDefault(),this.frozen&&this.pause(!1),r.setPointerCapture(o.pointerId),r.classList.add("down"),this.keyset.add(i)});let s=()=>{this.keyset.delete(i),r.classList.remove("down")};r.addEventListener("lostpointercapture",s),r.addEventListener("pointercancel",s)}}restoreView(){this.host.classList.remove("instruments"),this.game.car.inspect=!1}releasePointers(){this.restoreView(),this.keyset.clear(),this.drag=null,this.game.car.freeLook=!1,document.querySelectorAll("#touch .down").forEach(a=>a.classList.remove("down"))}read(){let a=this.pad;a.steer=a.brake=a.throttle=0,a.handbrake=!1;let e=navigator.getGamepads?.().find(i=>i?.connected&&i.mapping==="standard");if(e){this.hapticPad=e;let i=e.axes[0]||0;a.steer=k((Math.abs(i)-.075)/.905)**1.31*Math.sign(i),a.brake=e.buttons[6]?.value||0,a.throttle=e.buttons[7]?.value||0,a.handbrake=!!e.buttons[0]?.pressed,!this.hasInput&&(Math.abs(a.steer)>.02||a.brake>.01||a.throttle>.01||e.buttons.some(r=>r.pressed)||e.axes.slice(2).some(r=>Math.abs(r)>.16))&&(this.hasInput=!0,this.audio.wake());for(let[r,s]of[[9,"stop"],[3,"camera"],[2,"wipe"],[1,"cruise"],[10,"horn"],[4,"downshift"],[5,"upshift"],[13,"automatic"]]){let o=!!e.buttons[r]?.pressed;o&&!this.pads[r]&&(this.hasInput=!0,this.audio.wake(),this.click(s)),this.pads[r]=o}if(!this.drag){let r=e.axes[2]||0,s=e.axes[3]||0,o=this.game.car;o.freeLook=Math.abs(r)>.13||Math.abs(s)>.13,o.freeLook&&(o.lookX=k((Math.abs(r)-.13)/.87)*Math.sign(r)*1.19,o.lookY=-s*.31)}}else this.hapticPad&&(this.hapticPad=null,this.pads=[],this.game.car.freeLook=!1);let t=this.keyset;return(t.has("KeyW")||t.has("ArrowUp"))&&(a.throttle=1),(t.has("KeyS")||t.has("ArrowDown"))&&(a.brake=1),(t.has("KeyD")||t.has("ArrowRight"))&&(a.steer=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(a.steer=a.steer===1?0:-1),t.has("Space")&&(a.handbrake=!0),a}trip(){let a=this.units==="km";return(this.game.drive.distance/(a?1e3:1609.344)).toFixed(1)+(a?" km":" mi")}readout(){let a=this.game.drive,e=Math.round(Math.abs(a.speed)*(this.units==="km"?3.6:2.23694)),t=le("digits"),i=le("unit"),r=le("gear"),s=this.units==="km"?"KM/H":"MPH",o=a.gear<0?"R":(a.manual?"M":"D")+String(a.gear);t.textContent!==String(e)&&(t.textContent=String(e)),i.textContent!==s&&(i.textContent=s),r.textContent!==o&&(r.textContent=o,r.classList.toggle("manual",a.manual));let f=100*k(a.rpm/8400);le("needle").style.transform="scaleX("+(f/100).toFixed(3)+")",le("gear").classList.toggle("upshift",f>92);let h=le("slip"),c=a.hydro>.22?"Water":a.wheelSlip>4?"Wheelspin":"";c&&h.textContent!==c&&(h.textContent=c),h.hidden===!!c&&(h.hidden=!c)}update(a){let e=this.game.drive;if(this.readout(),this.audio.update(a),e.shake>.1&&this.hapticPad?.vibrationActuator?.playEffect&&this.horizon<=0&&(this.horizon=.28,this.hapticPad.vibrationActuator.playEffect("dual-rumble",{duration:160,strongMagnitude:k(e.shake),weakMagnitude:.38}).catch(()=>{})),this.horizon-=a,this.prevStamp+=a,this.counter++,this.seconds+=a,this.prevStamp>.083&&(this.prevStamp=0,this.progress(),this.sheet==="controls"&&this.tab==="drive")){let t=le("trip");t.textContent=this.trip(),t.previousElementSibling&&(t.previousElementSibling.textContent=ke(e.s).name),le("cruise").setAttribute("aria-checked",String(e.cruise)),le("automatic").setAttribute("aria-pressed",String(!e.manual)),le("automatic").classList.toggle("on",!e.manual)}if(this.seconds>1&&(this.fps=this.counter/this.seconds,this.seconds=0,this.counter=0,this.fpsEnabled)){let t=this.game.optics.scene;le("frames").textContent=Math.round(this.fps)+" FPS   \xB7   "+t.width+" \xD7 "+t.height}}};async function DR(){let n=document.querySelector("canvas"),a=document.getElementById("interface"),e=document.getElementById("start");if(!n||!a||!e)return;function t(r,s){if(!e)return;e.className="error";let o=e.querySelector("span"),f=e.querySelector("small");o&&(o.textContent=r),f&&(f.textContent=s)}n.addEventListener("webglcontextlost",r=>{r.preventDefault(),t("Graphics interrupted","Your browser stopped the 3D renderer. Reload to return to the drive.")}),n.addEventListener("webglcontextrestored",()=>location.reload());try{let c=function(l){if(!f)return;let d=Math.min(Math.max(0,(l-o)*.001),.1);o=l;let u=s.read();!s.frozen&&!document.hidden&&(r.advance(d,u),r.render(d),s.update(d),r.optics.budget(d)),requestAnimationFrame(c)};var i=c;let r=await _c.create(n),s=new Zc(r,a);matchMedia("(prefers-reduced-motion:reduce)").matches&&(r.car.motion=.2,r.optics.motionBlur=0),r.render(1/60);let o=performance.now(),f=!0,h=0;requestAnimationFrame(()=>e.classList.add("done")),window.addEventListener("resize",()=>{cancelAnimationFrame(h),h=requestAnimationFrame(()=>{r.resize(),s.frozen&&r.render(.001)})}),document.addEventListener("visibilitychange",()=>{o=performance.now()}),window.addEventListener("pagehide",l=>{l.persisted||(f=!1,s.audio.dispose())}),requestAnimationFrame(c)}catch(r){console.error(r),t("Unable to start the drive","Open this file in Chrome or Safari with WebGL 2 and hardware acceleration enabled.")}}DR();})();
