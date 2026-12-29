var Qu=0,fc=1,tf=2;var $h=1,Nl=2,Fn=3,ii=0,nn=1,ke=2;var ti=0,hs=1,dc=2,pc=3,mc=4,ef=5,yi=100,nf=101,sf=102,gc=103,_c=104,rf=200,af=201,of=202,lf=203,ko=204,Vo=205,cf=206,hf=207,uf=208,ff=209,df=210,pf=211,mf=212,gf=213,_f=214,vf=0,yf=1,xf=2,ta=3,Mf=4,bf=5,Sf=6,Tf=7,Kh=0,Ef=1,Af=2,ei=0,wf=1,Cf=2,Rf=3,Pf=4,Lf=5,If=6;var jh=300,ds=301,ps=302,Go=303,Ho=304,Pa=306,Ei=1e3,vn=1001,Wo=1002,Qe=1003,vc=1004;var eo=1005;var hn=1006,Uf=1007;var qs=1008;var ni=1009,Df=1010,Nf=1011,Ol=1012,Qh=1013,jn=1014,Qn=1015,Ys=1016,tu=1017,eu=1018,bi=1020,Of=1021,yn=1023,Ff=1024,Bf=1025,Si=1026,ms=1027,zf=1028,nu=1029,kf=1030,iu=1031,su=1033,no=33776,io=33777,so=33778,ro=33779,yc=35840,xc=35841,Mc=35842,bc=35843,ru=36196,Sc=37492,Tc=37496,Ec=37808,Ac=37809,wc=37810,Cc=37811,Rc=37812,Pc=37813,Lc=37814,Ic=37815,Uc=37816,Dc=37817,Nc=37818,Oc=37819,Fc=37820,Bc=37821,ao=36492,zc=36494,kc=36495,Vf=36283,Vc=36284,Gc=36285,Hc=36286;var ea=2300,na=2301,oo=2302,Wc=2400,Xc=2401,qc=2402;var au=3e3,Ti=3001,Gf=3200,Hf=3201,ou=0,Wf=1,un="",Le="srgb",Gn="srgb-linear",Fl="display-p3",La="display-p3-linear",ia="linear",ye="srgb",sa="rec709",ra="p3";var ki=7680;var Yc=519,Xf=512,qf=513,Yf=514,lu=515,Zf=516,Jf=517,$f=518,Kf=519,Xo=35044;var Zc="300 es",qo=1035,kn=2e3,aa=2001,si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lo=Math.PI/180,Yo=180/Math.PI;function Vn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function Ve(n,t,e){return Math.max(t,Math.min(e,n))}function jf(n,t){return(n%t+t)%t}function co(n,t,e){return(1-e)*n+e*t}function Jc(n){return(n&n-1)===0&&n!==0}function Zo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var yt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class n{constructor(t,e,i,s,r,a,o,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,h)}set(t,e,i,s,r,a,o,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],u=i[4],f=i[7],p=i[2],g=i[5],v=i[8],x=s[0],m=s[3],d=s[6],M=s[1],y=s[4],T=s[7],U=s[2],P=s[5],R=s[8];return r[0]=a*x+o*M+c*U,r[3]=a*m+o*y+c*P,r[6]=a*d+o*T+c*R,r[1]=h*x+u*M+f*U,r[4]=h*m+u*y+f*P,r[7]=h*d+u*T+f*R,r[2]=p*x+g*M+v*U,r[5]=p*m+g*y+v*P,r[8]=p*d+g*T+v*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-i*r*u+i*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],f=u*a-o*h,p=o*c-u*r,g=h*r-a*c,v=e*f+i*p+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=f*x,t[1]=(s*h-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=p*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=g*x,t[7]=(i*c-h*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ho.makeScale(t,e)),this}rotate(t){return this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ho=new te;function cu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qf(){let n=oa("canvas");return n.style.display="block",n}var $c={};function Vs(n){n in $c||($c[n]=!0,console.warn(n))}var Kc=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jc=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Sr={[Gn]:{transfer:ia,primaries:sa,toReference:n=>n,fromReference:n=>n},[Le]:{transfer:ye,primaries:sa,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[La]:{transfer:ia,primaries:ra,toReference:n=>n.applyMatrix3(jc),fromReference:n=>n.applyMatrix3(Kc)},[Fl]:{transfer:ye,primaries:ra,toReference:n=>n.convertSRGBToLinear().applyMatrix3(jc),fromReference:n=>n.applyMatrix3(Kc).convertLinearToSRGB()}},td=new Set([Gn,La]),fe={enabled:!0,_workingColorSpace:Gn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!td.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Sr[t].toReference,s=Sr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Sr[n].primaries},getTransfer:function(n){return n===un?ia:Sr[n].transfer}};function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vi,la=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=oa("canvas")),Vi.width=t.width,Vi.height=t.height;let i=Vi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(us(e[i]/255)*255):e[i]=us(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ed=0,ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Vn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fo(s[a].image)):r.push(fo(s[a]))}else r=fo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function fo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?la.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nd=0,fn=class n extends si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=vn,s=vn,r=hn,a=qs,o=yn,c=ni,h=n.DEFAULT_ANISOTROPY,u=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Vn(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Vs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ti?Le:un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Vs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Le?Ti:au}set encoding(t){Vs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ti?Le:un}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=jh;fn.DEFAULT_ANISOTROPY=1;var Me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],u=c[4],f=c[8],p=c[1],g=c[5],v=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(v+m)<.1&&Math.abs(h+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,T=(g+1)/2,U=(d+1)/2,P=(u+p)/4,R=(f+x)/4,F=(v+m)/4;return y>T&&y>U?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=P/i,r=R/i):T>U?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=P/s,r=F/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=R/r,s=F/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-v)*(m-v)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(f-x)/M,this.z=(p-u)/M,this.w=Math.acos((h+g+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends si{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Vs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ti?Le:un),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ha=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $o=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],h=i[s+1],u=i[s+2],f=i[s+3],p=r[a+0],g=r[a+1],v=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=g,t[e+2]=v,t[e+3]=x;return}if(f!==x||c!==p||h!==g||u!==v){let m=1-o,d=c*p+h*g+u*v+f*x,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let U=Math.sqrt(y),P=Math.atan2(U,d*M);m=Math.sin(m*P)/U,o=Math.sin(o*P)/U}let T=o*M;if(c=c*m+p*T,h=h*m+g*T,u=u*m+v*T,f=f*m+x*T,m===1-o){let U=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=U,h*=U,u*=U,f*=U}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a],p=r[a+1],g=r[a+2],v=r[a+3];return t[e]=o*v+u*f+c*g-h*p,t[e+1]=c*v+u*p+h*f-o*g,t[e+2]=h*v+u*g+o*p-c*f,t[e+3]=u*v-o*f-c*p-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(i/2),u=o(s/2),f=o(r/2),p=c(i/2),g=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=p*u*f+h*g*v,this._y=h*g*f-p*u*v,this._z=h*u*v+p*g*f,this._w=h*u*f-p*g*v;break;case"YXZ":this._x=p*u*f+h*g*v,this._y=h*g*f-p*u*v,this._z=h*u*v-p*g*f,this._w=h*u*f+p*g*v;break;case"ZXY":this._x=p*u*f-h*g*v,this._y=h*g*f+p*u*v,this._z=h*u*v+p*g*f,this._w=h*u*f-p*g*v;break;case"ZYX":this._x=p*u*f-h*g*v,this._y=h*g*f+p*u*v,this._z=h*u*v-p*g*f,this._w=h*u*f+p*g*v;break;case"YZX":this._x=p*u*f+h*g*v,this._y=h*g*f+p*u*v,this._z=h*u*v-p*g*f,this._w=h*u*f-p*g*v;break;case"XZY":this._x=p*u*f-h*g*v,this._y=h*g*f-p*u*v,this._z=h*u*v+p*g*f,this._w=h*u*f+p*g*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],u=e[6],f=e[10],p=i+o+f;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(i>o&&i>f){let g=2*Math.sqrt(1+i-o-f);this._w=(u-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(o>f){let g=2*Math.sqrt(1+o-i-f);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+f-i-o);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=i*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-i*h,this._z=r*u+a*h+i*c-s*o,this._w=a*u-i*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let g=1-e;return this._w=g*a+e*this._w,this._x=g*i+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,o),f=Math.sin((1-e)*u)/h,p=Math.sin(e*u)/h;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*h+a*f-o*u,this.y=i+c*u+o*h-r*f,this.z=s+c*f+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new D,Qc=new ri,Wn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),Er.subVectors(this.max,Ls),Gi.subVectors(t.a,Ls),Hi.subVectors(t.b,Ls),Wi.subVectors(t.c,Ls),Yn.subVectors(Hi,Gi),Zn.subVectors(Wi,Hi),pi.subVectors(Gi,Wi);let e=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-pi.z,pi.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,pi.z,0,-pi.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-pi.y,pi.x,0];return!mo(e,Gi,Hi,Wi,Er)||(e=[1,0,0,0,1,0,0,0,1],!mo(e,Gi,Hi,Wi,Er))?!1:(Ar.crossVectors(Yn,Zn),e=[Ar.x,Ar.y,Ar.z],mo(e,Gi,Hi,Wi,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},In=[new D,new D,new D,new D,new D,new D,new D,new D],mn=new D,Tr=new Wn,Gi=new D,Hi=new D,Wi=new D,Yn=new D,Zn=new D,pi=new D,Ls=new D,Er=new D,Ar=new D,mi=new D;function mo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){mi.fromArray(n,r);let o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),c=t.dot(mi),h=e.dot(mi),u=i.dot(mi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var id=new Wn,Is=new D,go=new D,ai=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):id.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let e=Is.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Is,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(go)),this.expandByPoint(Is.copy(t.center).sub(go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new D,_o=new D,wr=new D,Jn=new D,vo=new D,Cr=new D,yo=new D,Zs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_o.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(_o);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wr),o=Jn.dot(this.direction),c=-Jn.dot(wr),h=Jn.lengthSq(),u=Math.abs(1-a*a),f,p,g,v;if(u>0)if(f=a*c-o,p=a*o-c,v=r*u,f>=0)if(p>=-v)if(p<=v){let x=1/u;f*=x,p*=x,g=f*(f+a*p+2*o)+p*(a*f+p+2*c)+h}else p=r,f=Math.max(0,-(a*p+o)),g=-f*f+p*(p+2*c)+h;else p=-r,f=Math.max(0,-(a*p+o)),g=-f*f+p*(p+2*c)+h;else p<=-v?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+p*(p+2*c)+h):p<=v?(f=0,p=Math.min(Math.max(-r,-c),r),g=p*(p+2*c)+h):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+p*(p+2*c)+h);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),g=-f*f+p*(p+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_o).addScaledVector(wr,p),g}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let i=Un.dot(this.direction),s=Un.dot(Un)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return h>=0?(i=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(i=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,i,s,r){vo.subVectors(e,t),Cr.subVectors(i,t),yo.crossVectors(vo,Cr);let a=this.direction.dot(yo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jn.subVectors(this.origin,t);let c=o*this.direction.dot(Cr.crossVectors(Jn,Cr));if(c<0)return null;let h=o*this.direction.dot(vo.cross(Jn));if(h<0||c+h>a)return null;let u=-o*Jn.dot(yo);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,a,o,c,h,u,f,p,g,v,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,h,u,f,p,g,v,x,m)}set(t,e,i,s,r,a,o,c,h,u,f,p,g,v,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=h,d[6]=u,d[10]=f,d[14]=p,d[3]=g,d[7]=v,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),a=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*u,g=a*f,v=o*u,x=o*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=g+v*h,e[5]=p-x*h,e[9]=-o*c,e[2]=x-p*h,e[6]=v+g*h,e[10]=a*c}else if(t.order==="YXZ"){let p=c*u,g=c*f,v=h*u,x=h*f;e[0]=p+x*o,e[4]=v*o-g,e[8]=a*h,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=g*o-v,e[6]=x+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*u,g=c*f,v=h*u,x=h*f;e[0]=p-x*o,e[4]=-a*f,e[8]=v+g*o,e[1]=g+v*o,e[5]=a*u,e[9]=x-p*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*u,g=a*f,v=o*u,x=o*f;e[0]=c*u,e[4]=v*h-g,e[8]=p*h+x,e[1]=c*f,e[5]=x*h+p,e[9]=g*h-v,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,g=a*h,v=o*c,x=o*h;e[0]=c*u,e[4]=x-p*f,e[8]=v*f+g,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=g*f+v,e[10]=p-x*f}else if(t.order==="XZY"){let p=a*c,g=a*h,v=o*c,x=o*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=p*f+x,e[5]=a*u,e[9]=g*f-v,e[2]=v*f-g,e[6]=o*u,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,rd)}lookAt(t,e,i){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),$n.crossVectors(i,rn),$n.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),$n.crossVectors(i,rn)),$n.normalize(),Rr.crossVectors(rn,$n),s[0]=$n.x,s[4]=Rr.x,s[8]=rn.x,s[1]=$n.y,s[5]=Rr.y,s[9]=rn.y,s[2]=$n.z,s[6]=Rr.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],u=i[1],f=i[5],p=i[9],g=i[13],v=i[2],x=i[6],m=i[10],d=i[14],M=i[3],y=i[7],T=i[11],U=i[15],P=s[0],R=s[4],F=s[8],b=s[12],E=s[1],O=s[5],Y=s[9],ot=s[13],L=s[2],H=s[6],W=s[10],j=s[14],Q=s[3],et=s[7],at=s[11],ut=s[15];return r[0]=a*P+o*E+c*L+h*Q,r[4]=a*R+o*O+c*H+h*et,r[8]=a*F+o*Y+c*W+h*at,r[12]=a*b+o*ot+c*j+h*ut,r[1]=u*P+f*E+p*L+g*Q,r[5]=u*R+f*O+p*H+g*et,r[9]=u*F+f*Y+p*W+g*at,r[13]=u*b+f*ot+p*j+g*ut,r[2]=v*P+x*E+m*L+d*Q,r[6]=v*R+x*O+m*H+d*et,r[10]=v*F+x*Y+m*W+d*at,r[14]=v*b+x*ot+m*j+d*ut,r[3]=M*P+y*E+T*L+U*Q,r[7]=M*R+y*O+T*H+U*et,r[11]=M*F+y*Y+T*W+U*at,r[15]=M*b+y*ot+T*j+U*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],u=t[2],f=t[6],p=t[10],g=t[14],v=t[3],x=t[7],m=t[11],d=t[15];return v*(+r*c*f-s*h*f-r*o*p+i*h*p+s*o*g-i*c*g)+x*(+e*c*g-e*h*p+r*a*p-s*a*g+s*h*u-r*c*u)+m*(+e*h*f-e*o*g-r*a*f+i*a*g+r*o*u-i*h*u)+d*(-s*o*u-e*c*f+e*o*p+s*a*f-i*a*p+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],f=t[9],p=t[10],g=t[11],v=t[12],x=t[13],m=t[14],d=t[15],M=f*m*h-x*p*h+x*c*g-o*m*g-f*c*d+o*p*d,y=v*p*h-u*m*h-v*c*g+a*m*g+u*c*d-a*p*d,T=u*x*h-v*f*h+v*o*g-a*x*g-u*o*d+a*f*d,U=v*f*c-u*x*c-v*o*p+a*x*p+u*o*m-a*f*m,P=e*M+i*y+s*T+r*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/P;return t[0]=M*R,t[1]=(x*p*r-f*m*r-x*s*g+i*m*g+f*s*d-i*p*d)*R,t[2]=(o*m*r-x*c*r+x*s*h-i*m*h-o*s*d+i*c*d)*R,t[3]=(f*c*r-o*p*r-f*s*h+i*p*h+o*s*g-i*c*g)*R,t[4]=y*R,t[5]=(u*m*r-v*p*r+v*s*g-e*m*g-u*s*d+e*p*d)*R,t[6]=(v*c*r-a*m*r-v*s*h+e*m*h+a*s*d-e*c*d)*R,t[7]=(a*p*r-u*c*r+u*s*h-e*p*h-a*s*g+e*c*g)*R,t[8]=T*R,t[9]=(v*f*r-u*x*r-v*i*g+e*x*g+u*i*d-e*f*d)*R,t[10]=(a*x*r-v*o*r+v*i*h-e*x*h-a*i*d+e*o*d)*R,t[11]=(u*o*r-a*f*r-u*i*h+e*f*h+a*i*g-e*o*g)*R,t[12]=U*R,t[13]=(u*x*s-v*f*s+v*i*p-e*x*p-u*i*m+e*f*m)*R,t[14]=(v*o*s-a*x*s-v*i*c+e*x*c+a*i*m-e*o*m)*R,t[15]=(a*f*s-u*o*s+u*i*c-e*f*c-a*i*p+e*o*p)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+i,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,u=a+a,f=o+o,p=r*h,g=r*u,v=r*f,x=a*u,m=a*f,d=o*f,M=c*h,y=c*u,T=c*f,U=i.x,P=i.y,R=i.z;return s[0]=(1-(x+d))*U,s[1]=(g+T)*U,s[2]=(v-y)*U,s[3]=0,s[4]=(g-T)*P,s[5]=(1-(p+d))*P,s[6]=(m+M)*P,s[7]=0,s[8]=(v+y)*R,s[9]=(m-M)*R,s[10]=(1-(p+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Xi.set(s[0],s[1],s[2]).length(),a=Xi.set(s[4],s[5],s[6]).length(),o=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],gn.copy(this);let h=1/r,u=1/a,f=1/o;return gn.elements[0]*=h,gn.elements[1]*=h,gn.elements[2]*=h,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=f,gn.elements[9]*=f,gn.elements[10]*=f,e.setFromRotationMatrix(gn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=kn){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),g,v;if(o===kn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===aa)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=kn){let c=this.elements,h=1/(e-t),u=1/(i-s),f=1/(a-r),p=(e+t)*h,g=(i+s)*u,v,x;if(o===kn)v=(a+r)*f,x=-2*f;else if(o===aa)v=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xi=new D,gn=new de,sd=new D(0,0,0),rd=new D(1,1,1),$n=new D,Rr=new D,rn=new D,th=new de,eh=new ri,ua=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],f=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ua.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ad=0,nh=new D,qi=new ri,Dn=new de,Pr=new D,Us=new D,od=new D,ld=new ri,ih=new D(1,0,0),sh=new D(0,1,0),rh=new D(0,0,1),cd={type:"added"},hd={type:"removed"},Ge=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new ua,i=new ri,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new te}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pr.copy(t):Pr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Us,Pr,this.up):Dn.lookAt(Pr,Us,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Dn),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(cd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),f=a(t.shapes),p=a(t.skeletons),g=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new D(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new D,Nn=new D,xo=new D,On=new D,Yi=new D,Zi=new D,ah=new D,Mo=new D,bo=new D,So=new D,Lr=!1,Mi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_n.subVectors(s,e),Nn.subVectors(i,e),xo.subVectors(t,e);let a=_n.dot(_n),o=_n.dot(Nn),c=_n.dot(xo),h=Nn.dot(Nn),u=Nn.dot(xo),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,g=(h*c-o*u)*p,v=(a*u-o*c)*p;return r.set(1-g-v,v,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getUV(t,e,i,s,r,a,o,c){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),this.getInterpolation(t,e,i,s,r,a,o,c)}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(a,On.y),c.addScaledVector(o,On.z),c)}static isFrontFacing(t,e,i,s){return _n.subVectors(i,e),Nn.subVectors(t,e),_n.cross(Nn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),_n.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Yi.subVectors(s,i),Zi.subVectors(r,i),Mo.subVectors(t,i);let c=Yi.dot(Mo),h=Zi.dot(Mo);if(c<=0&&h<=0)return e.copy(i);bo.subVectors(t,s);let u=Yi.dot(bo),f=Zi.dot(bo);if(u>=0&&f<=u)return e.copy(s);let p=c*f-u*h;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(Yi,a);So.subVectors(t,r);let g=Yi.dot(So),v=Zi.dot(So);if(v>=0&&g<=v)return e.copy(r);let x=g*h-c*v;if(x<=0&&h>=0&&v<=0)return o=h/(h-v),e.copy(i).addScaledVector(Zi,o);let m=u*v-g*f;if(m<=0&&f-u>=0&&g-v>=0)return ah.subVectors(r,s),o=(f-u)/(f-u+(g-v)),e.copy(s).addScaledVector(ah,o);let d=1/(m+x+p);return a=x*d,o=p*d,e.copy(i).addScaledVector(Yi,a).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function To(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var oe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=jf(t,1),e=Ve(e,0,1),i=Ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=To(a,r,t+1/3),this.g=To(a,r,t),this.b=To(a,r,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let i=hu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return fe.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Ve(Xe.r*255,0,255))*65536+Math.round(Ve(Xe.g*255,0,255))*256+Math.round(Ve(Xe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Le){fe.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(Ir);let i=co(Kn.h,Ir.h,e),s=co(Kn.s,Ir.s,e),r=co(Kn.l,Ir.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new oe;oe.NAMES=hu;var ud=0,Xn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=hs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Vo,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ko&&(i.blendSrc=this.blendSrc),this.blendDst!==Vo&&(i.blendDst=this.blendDst),this.blendEquation!==yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ta&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ai=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new D,Ur=new yt,qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xo&&(t.usage=this.usage),t}};var fa=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var da=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}};var fd=0,cn=new de,Eo=new Ge,Ji=new D,an=new Wn,Ds=new Wn,ze=new D,be=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cu(t)?da:fa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ie(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(an.min,Ds.min),an.expandByPoint(ze),ze.addVectors(an.max,Ds.max),an.expandByPoint(ze)):(an.expandByPoint(Ds.min),an.expandByPoint(Ds.max))}an.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ze.fromBufferAttribute(o,h),c&&(Ji.fromBufferAttribute(t,h),ze.add(Ji)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],u=[];for(let E=0;E<o;E++)h[E]=new D,u[E]=new D;let f=new D,p=new D,g=new D,v=new yt,x=new yt,m=new yt,d=new D,M=new D;function y(E,O,Y){f.fromArray(s,E*3),p.fromArray(s,O*3),g.fromArray(s,Y*3),v.fromArray(a,E*2),x.fromArray(a,O*2),m.fromArray(a,Y*2),p.sub(f),g.sub(f),x.sub(v),m.sub(v);let ot=1/(x.x*m.y-m.x*x.y);isFinite(ot)&&(d.copy(p).multiplyScalar(m.y).addScaledVector(g,-x.y).multiplyScalar(ot),M.copy(g).multiplyScalar(x.x).addScaledVector(p,-m.x).multiplyScalar(ot),h[E].add(d),h[O].add(d),h[Y].add(d),u[E].add(M),u[O].add(M),u[Y].add(M))}let T=this.groups;T.length===0&&(T=[{start:0,count:i.length}]);for(let E=0,O=T.length;E<O;++E){let Y=T[E],ot=Y.start,L=Y.count;for(let H=ot,W=ot+L;H<W;H+=3)y(i[H+0],i[H+1],i[H+2])}let U=new D,P=new D,R=new D,F=new D;function b(E){R.fromArray(r,E*3),F.copy(R);let O=h[E];U.copy(O),U.sub(R.multiplyScalar(R.dot(O))).normalize(),P.crossVectors(F,O);let ot=P.dot(u[E])<0?-1:1;c[E*4]=U.x,c[E*4+1]=U.y,c[E*4+2]=U.z,c[E*4+3]=ot}for(let E=0,O=T.length;E<O;++E){let Y=T[E],ot=Y.start,L=Y.count;for(let H=ot,W=ot+L;H<W;H+=3)b(i[H+0]),b(i[H+1]),b(i[H+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,g=i.count;p<g;p++)i.setXYZ(p,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,h=new D,u=new D,f=new D;if(t)for(let p=0,g=t.count;p<g;p+=3){let v=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),o.add(u),c.add(u),h.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,f=o.normalized,p=new h.constructor(c.length*u),g=0,v=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?g=c[x]*o.data.stride+o.offset:g=c[x]*u;for(let d=0;d<u;d++)p[v++]=h[g++]}return new qe(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let p=h[u],g=t(p,i);c.push(g)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,p=h.length;f<p;f++){let g=h[f];u.push(g.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let p=0,g=f.length;p<g;p++)u.push(f[p].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oh=new de,gi=new Zs,Dr=new ai,lh=new D,$i=new D,Ki=new D,ji=new D,Ao=new D,Nr=new D,Or=new yt,Fr=new yt,Br=new yt,ch=new D,hh=new D,uh=new D,zr=new D,kr=new D,we=class extends Ge{constructor(t=new be,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Nr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=o[c],f=r[c];u!==0&&(Ao.fromBufferAttribute(f,t),a?Nr.addScaledVector(Ao,u):Nr.addScaledVector(Ao.sub(e),u))}e.add(Nr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(Dr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Dr,lh)===null||gi.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(oh.copy(r).invert(),gi.copy(t.ray).applyMatrix4(oh),!(i.boundingBox!==null&&gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=p.length;v<x;v++){let m=p[v],d=a[m.materialIndex],M=Math.max(m.start,g.start),y=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let T=M,U=y;T<U;T+=3){let P=o.getX(T),R=o.getX(T+1),F=o.getX(T+2);s=Vr(this,d,t,i,h,u,f,P,R,F),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let m=v,d=x;m<d;m+=3){let M=o.getX(m),y=o.getX(m+1),T=o.getX(m+2);s=Vr(this,a,t,i,h,u,f,M,y,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,x=p.length;v<x;v++){let m=p[v],d=a[m.materialIndex],M=Math.max(m.start,g.start),y=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let T=M,U=y;T<U;T+=3){let P=T,R=T+1,F=T+2;s=Vr(this,d,t,i,h,u,f,P,R,F),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let m=v,d=x;m<d;m+=3){let M=m,y=m+1,T=m+2;s=Vr(this,a,t,i,h,u,f,M,y,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function dd(n,t,e,i,s,r,a,o){let c;if(t.side===nn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===ii,o),c===null)return null;kr.copy(o),kr.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(kr);return h<e.near||h>e.far?null:{distance:h,point:kr.clone(),object:n}}function Vr(n,t,e,i,s,r,a,o,c,h){n.getVertexPosition(o,$i),n.getVertexPosition(c,Ki),n.getVertexPosition(h,ji);let u=dd(n,t,e,i,$i,Ki,ji,zr);if(u){s&&(Or.fromBufferAttribute(s,o),Fr.fromBufferAttribute(s,c),Br.fromBufferAttribute(s,h),u.uv=Mi.getInterpolation(zr,$i,Ki,ji,Or,Fr,Br,new yt)),r&&(Or.fromBufferAttribute(r,o),Fr.fromBufferAttribute(r,c),Br.fromBufferAttribute(r,h),u.uv1=Mi.getInterpolation(zr,$i,Ki,ji,Or,Fr,Br,new yt),u.uv2=u.uv1),a&&(ch.fromBufferAttribute(a,o),hh.fromBufferAttribute(a,c),uh.fromBufferAttribute(a,h),u.normal=Mi.getInterpolation(zr,$i,Ki,ji,ch,hh,uh,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:h,normal:new D,materialIndex:0};Mi.getNormal($i,Ki,ji,f.normal),u.face=f}return u}var Cn=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],f=[],p=0,g=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function v(x,m,d,M,y,T,U,P,R,F,b){let E=T/R,O=U/F,Y=T/2,ot=U/2,L=P/2,H=R+1,W=F+1,j=0,Q=0,et=new D;for(let at=0;at<W;at++){let ut=at*O-ot;for(let vt=0;vt<H;vt++){let K=vt*E-Y;et[x]=K*M,et[m]=ut*y,et[d]=L,h.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[d]=P>0?1:-1,u.push(et.x,et.y,et.z),f.push(vt/R),f.push(1-at/F),j+=1}}for(let at=0;at<F;at++)for(let ut=0;ut<R;ut++){let vt=p+ut+H*at,K=p+ut+H*(at+1),dt=p+(ut+1)+H*(at+1),B=p+(ut+1)+H*at;c.push(vt,K,B),c.push(K,dt,B),Q+=6}o.addGroup(g,Q,b),g+=Q,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function je(n){let t={};for(let e=0;e<n.length;e++){let i=gs(n[e]);for(let s in i)t[s]=i[s]}return t}function pd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uu(n){return n.getRenderTarget()===null?n.outputColorSpace:fe.workingColorSpace}var md={clone:gs,merge:je},gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},pa=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ie=class extends pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/h,s*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qi=-90,ts=1,Ko=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(Qi,ts,t,e);s.layers=this.layers,this.add(s);let r=new Ie(Qi,ts,t,e);r.layers=this.layers,this.add(r);let a=new Ie(Qi,ts,t,e);a.layers=this.layers,this.add(a);let o=new Ie(Qi,ts,t,e);o.layers=this.layers,this.add(o);let c=new Ie(Qi,ts,t,e);c.layers=this.layers,this.add(c);let h=new Ie(Qi,ts,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,p,g),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},ma=class extends fn{constructor(t,e,i,s,r,a,o,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,i,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jo=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Vs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ti?Le:un),this.texture=new ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:ti});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===qs&&(e.minFilter=hn),new Ko(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},wo=new D,vd=new D,yd=new te,Bn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=wo.subVectors(i,e).cross(vd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(wo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||yd.getNormalMatrix(t),s=this.coplanarPoint(wo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new ai,Gr=new D,$s=class{constructor(t=new Bn,e=new Bn,i=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=kn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],u=s[5],f=s[6],p=s[7],g=s[8],v=s[9],x=s[10],m=s[11],d=s[12],M=s[13],y=s[14],T=s[15];if(i[0].setComponents(c-r,p-h,m-g,T-d).normalize(),i[1].setComponents(c+r,p+h,m+g,T+d).normalize(),i[2].setComponents(c+a,p+u,m+v,T+M).normalize(),i[3].setComponents(c-a,p-u,m-v,T-M).normalize(),i[4].setComponents(c-o,p-f,m-x,T-y).normalize(),e===kn)i[5].setComponents(c+o,p+f,m+x,T+y).normalize();else if(e===aa)i[5].setComponents(o,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xd(n,t){let e=t.isWebGL2,i=new WeakMap;function s(h,u){let f=h.array,p=h.usage,g=f.byteLength,v=n.createBuffer();n.bindBuffer(u,v),n.bufferData(u,f,p),h.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:g}}function r(h,u,f){let p=u.array,g=u._updateRange,v=u.updateRanges;if(n.bindBuffer(f,h),g.count===-1&&v.length===0&&n.bufferSubData(f,0,p),v.length!==0){for(let x=0,m=v.length;x<m;x++){let d=v[x];e?n.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count):n.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}g.count!==-1&&(e?n.bufferSubData(f,g.offset*p.BYTES_PER_ELEMENT,p,g.offset,g.count):n.bufferSubData(f,g.offset*p.BYTES_PER_ELEMENT,p.subarray(g.offset,g.offset+g.count)),g.count=-1),u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);u&&(n.deleteBuffer(u.buffer),i.delete(h))}function c(h,u){if(h.isGLBufferAttribute){let p=i.get(h);(!p||p.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let f=i.get(h);if(f===void 0)i.set(h,s(h,u));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,h,u),f.version=h.version}}return{get:a,remove:o,update:c}}var xn=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),h=o+1,u=c+1,f=t/o,p=e/c,g=[],v=[],x=[],m=[];for(let d=0;d<u;d++){let M=d*p-a;for(let y=0;y<h;y++){let T=y*f-r;v.push(T,-M,0),x.push(0,0,1),m.push(y/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<o;M++){let y=M+h*d,T=M+h*(d+1),U=M+1+h*(d+1),P=M+1+h*d;g.push(y,T,P),g.push(T,U,P)}this.setIndex(g),this.setAttribute("position",new ie(v,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ed=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,Cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Nd=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Wd=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Xd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qd=`vec3 transformedNormal = objectNormal;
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
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Qd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,pp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,xp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Mp=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Op=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Cm=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Um=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dm=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Om=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,km=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gm=`#define PHONG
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
}`,Hm=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Zm=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$m=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Km=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Qm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qt={alphahash_fragment:Md,alphahash_pars_fragment:bd,alphamap_fragment:Sd,alphamap_pars_fragment:Td,alphatest_fragment:Ed,alphatest_pars_fragment:Ad,aomap_fragment:wd,aomap_pars_fragment:Cd,batching_pars_vertex:Rd,batching_vertex:Pd,begin_vertex:Ld,beginnormal_vertex:Id,bsdfs:Ud,iridescence_fragment:Dd,bumpmap_pars_fragment:Nd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:Fd,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:zd,color_fragment:kd,color_pars_fragment:Vd,color_pars_vertex:Gd,color_vertex:Hd,common:Wd,cube_uv_reflection_fragment:Xd,defaultnormal_vertex:qd,displacementmap_pars_vertex:Yd,displacementmap_vertex:Zd,emissivemap_fragment:Jd,emissivemap_pars_fragment:$d,colorspace_fragment:Kd,colorspace_pars_fragment:jd,envmap_fragment:Qd,envmap_common_pars_fragment:tp,envmap_pars_fragment:ep,envmap_pars_vertex:np,envmap_physical_pars_fragment:pp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:ap,fog_pars_fragment:op,gradientmap_pars_fragment:lp,lightmap_fragment:cp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:fp,lights_pars_begin:dp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:_p,lights_phong_pars_fragment:vp,lights_physical_fragment:yp,lights_physical_pars_fragment:xp,lights_fragment_begin:Mp,lights_fragment_maps:bp,lights_fragment_end:Sp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:wp,map_fragment:Cp,map_pars_fragment:Rp,map_particle_fragment:Pp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Up,morphcolor_vertex:Dp,morphnormal_vertex:Np,morphtarget_pars_vertex:Op,morphtarget_vertex:Fp,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Vp,normal_vertex:Gp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:$p,project_vertex:Kp,dithering_fragment:jp,dithering_pars_fragment:Qp,roughnessmap_fragment:tm,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:am,skinning_pars_vertex:om,skinning_vertex:lm,skinnormal_vertex:cm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:fm,tonemapping_pars_fragment:dm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:_m,uv_vertex:vm,worldpos_vertex:ym,background_vert:xm,background_frag:Mm,backgroundCube_vert:bm,backgroundCube_frag:Sm,cube_vert:Tm,cube_frag:Em,depth_vert:Am,depth_frag:wm,distanceRGBA_vert:Cm,distanceRGBA_frag:Rm,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Im,linedashed_frag:Um,meshbasic_vert:Dm,meshbasic_frag:Nm,meshlambert_vert:Om,meshlambert_frag:Fm,meshmatcap_vert:Bm,meshmatcap_frag:zm,meshnormal_vert:km,meshnormal_frag:Vm,meshphong_vert:Gm,meshphong_frag:Hm,meshphysical_vert:Wm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:Zm,points_frag:Jm,shadow_vert:$m,shadow_frag:Km,sprite_vert:jm,sprite_frag:Qm},bt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},wn={basic:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:je([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:je([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:je([bt.points,bt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:je([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:je([bt.common,bt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:je([bt.sprite,bt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:je([bt.common,bt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:je([bt.lights,bt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};wn.physical={uniforms:je([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Hr={r:0,b:0,g:0};function t0(n,t,e,i,s,r,a){let o=new oe(0),c=r===!0?0:1,h,u,f=null,p=0,g=null;function v(m,d){let M=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?e:t).get(y)),y===null?x(o,c):y&&y.isColor&&(x(y,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Pa)?(u===void 0&&(u=new we(new Cn(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:gs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=fe.getTransfer(y.colorSpace)!==ye,(f!==y||p!==y.version||g!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,p=y.version,g=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new we(new xn(2,2),new qn({name:"BackgroundMaterial",uniforms:gs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=fe.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,p=y.version,g=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function x(m,d){m.getRGB(Hr,uu(n)),i.buffers.color.setClear(Hr.r,Hr.g,Hr.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),c=d,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(o,c)},render:v}}function e0(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=m(null),h=c,u=!1;function f(L,H,W,j,Q){let et=!1;if(a){let at=x(j,W,H);h!==at&&(h=at,g(h.object)),et=d(L,j,W,Q),et&&M(L,j,W,Q)}else{let at=H.wireframe===!0;(h.geometry!==j.id||h.program!==W.id||h.wireframe!==at)&&(h.geometry=j.id,h.program=W.id,h.wireframe=at,et=!0)}Q!==null&&e.update(Q,n.ELEMENT_ARRAY_BUFFER),(et||u)&&(u=!1,F(L,H,W,j),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function p(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function g(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function v(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,H,W){let j=W.wireframe===!0,Q=o[L.id];Q===void 0&&(Q={},o[L.id]=Q);let et=Q[H.id];et===void 0&&(et={},Q[H.id]=et);let at=et[j];return at===void 0&&(at=m(p()),et[j]=at),at}function m(L){let H=[],W=[],j=[];for(let Q=0;Q<s;Q++)H[Q]=0,W[Q]=0,j[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:W,attributeDivisors:j,object:L,attributes:{},index:null}}function d(L,H,W,j){let Q=h.attributes,et=H.attributes,at=0,ut=W.getAttributes();for(let vt in ut)if(ut[vt].location>=0){let dt=Q[vt],B=et[vt];if(B===void 0&&(vt==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),vt==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),dt===void 0||dt.attribute!==B||B&&dt.data!==B.data)return!0;at++}return h.attributesNum!==at||h.index!==j}function M(L,H,W,j){let Q={},et=H.attributes,at=0,ut=W.getAttributes();for(let vt in ut)if(ut[vt].location>=0){let dt=et[vt];dt===void 0&&(vt==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),vt==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor));let B={};B.attribute=dt,dt&&dt.data&&(B.data=dt.data),Q[vt]=B,at++}h.attributes=Q,h.attributesNum=at,h.index=j}function y(){let L=h.newAttributes;for(let H=0,W=L.length;H<W;H++)L[H]=0}function T(L){U(L,0)}function U(L,H){let W=h.newAttributes,j=h.enabledAttributes,Q=h.attributeDivisors;W[L]=1,j[L]===0&&(n.enableVertexAttribArray(L),j[L]=1),Q[L]!==H&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,H),Q[L]=H)}function P(){let L=h.newAttributes,H=h.enabledAttributes;for(let W=0,j=H.length;W<j;W++)H[W]!==L[W]&&(n.disableVertexAttribArray(W),H[W]=0)}function R(L,H,W,j,Q,et,at){at===!0?n.vertexAttribIPointer(L,H,W,Q,et):n.vertexAttribPointer(L,H,W,j,Q,et)}function F(L,H,W,j){if(i.isWebGL2===!1&&(L.isInstancedMesh||j.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let Q=j.attributes,et=W.getAttributes(),at=H.defaultAttributeValues;for(let ut in et){let vt=et[ut];if(vt.location>=0){let K=Q[ut];if(K===void 0&&(ut==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),ut==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let dt=K.normalized,B=K.itemSize,z=e.get(K);if(z===void 0)continue;let w=z.buffer,k=z.type,$=z.bytesPerElement,J=i.isWebGL2===!0&&(k===n.INT||k===n.UNSIGNED_INT||K.gpuType===Qh);if(K.isInterleavedBufferAttribute){let ft=K.data,I=ft.stride,mt=K.offset;if(ft.isInstancedInterleavedBuffer){for(let rt=0;rt<vt.locationSize;rt++)U(vt.location+rt,ft.meshPerAttribute);L.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let rt=0;rt<vt.locationSize;rt++)T(vt.location+rt);n.bindBuffer(n.ARRAY_BUFFER,w);for(let rt=0;rt<vt.locationSize;rt++)R(vt.location+rt,B/vt.locationSize,k,dt,I*$,(mt+B/vt.locationSize*rt)*$,J)}else{if(K.isInstancedBufferAttribute){for(let ft=0;ft<vt.locationSize;ft++)U(vt.location+ft,K.meshPerAttribute);L.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ft=0;ft<vt.locationSize;ft++)T(vt.location+ft);n.bindBuffer(n.ARRAY_BUFFER,w);for(let ft=0;ft<vt.locationSize;ft++)R(vt.location+ft,B/vt.locationSize,k,dt,B*$,B/vt.locationSize*ft*$,J)}}else if(at!==void 0){let dt=at[ut];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(vt.location,dt);break;case 3:n.vertexAttrib3fv(vt.location,dt);break;case 4:n.vertexAttrib4fv(vt.location,dt);break;default:n.vertexAttrib1fv(vt.location,dt)}}}}P()}function b(){Y();for(let L in o){let H=o[L];for(let W in H){let j=H[W];for(let Q in j)v(j[Q].object),delete j[Q];delete H[W]}delete o[L]}}function E(L){if(o[L.id]===void 0)return;let H=o[L.id];for(let W in H){let j=H[W];for(let Q in j)v(j[Q].object),delete j[Q];delete H[W]}delete o[L.id]}function O(L){for(let H in o){let W=o[H];if(W[L.id]===void 0)continue;let j=W[L.id];for(let Q in j)v(j[Q].object),delete j[Q];delete W[L.id]}}function Y(){ot(),u=!0,h!==c&&(h=c,g(h.object))}function ot(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:Y,resetDefaultState:ot,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:O,initAttributes:y,enableAttribute:T,disableUnusedAttributes:P}}function n0(n,t,e,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,f){n.drawArrays(r,u,f),e.update(f,r,1)}function c(u,f,p){if(p===0)return;let g,v;if(s)g=n,v="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[v](r,u,f,p),e.update(f,r,p)}function h(u,f,p){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let v=0;v<p;v++)this.render(u[v],f[v]);else{g.multiDrawArraysWEBGL(r,u,0,f,0,p);let v=0;for(let x=0;x<p;x++)v+=f[x];e.update(v,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function i0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,T=a||t.has("OES_texture_float"),U=y&&T,P=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:M,vertexTextures:y,floatFragmentTextures:T,floatVertexTextures:U,maxSamples:P}}function s0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Bn,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let g=f.length!==0||p||i!==0||s;return s=p,i=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,g){let v=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||v===null||v.length===0||r&&!m)r?u(null):h();else{let M=r?0:i,y=M*4,T=d.clippingState||null;c.value=T,T=u(v,p,y,g);for(let U=0;U!==y;++U)T[U]=e[U];d.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,p,g,v){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,v!==!0||m===null){let d=g+x*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,T=g;y!==x;++y,T+=4)a.copy(f[y]).applyMatrix4(M,o),a.normal.toArray(m,T),m[T+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function r0(n){let t=new WeakMap;function e(a,o){return o===Go?a.mapping=ds:o===Ho&&(a.mapping=ps),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Go||o===Ho)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new jo(c.height/2);return h.fromEquirectangularTexture(n,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ga=class extends pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},os=4,fh=[.125,.215,.35,.446,.526,.582],xi=20,Co=new ga,dh=new oe,Ro=null,Po=0,Lo=0,vi=(1+Math.sqrt(5))/2,es=1/vi,ph=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,vi,es),new D(0,vi,-es),new D(es,0,vi),new D(-es,0,vi),new D(vi,es,0),new D(-vi,es,0)],_a=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ro,Po,Lo),t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Ys,format:yn,colorSpace:Gn,depthBuffer:!1},s=mh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a0(r)),this._blurMaterial=o0(r,t,e)}return s}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,Co)}_sceneToCubeUV(t,e,i,s){let o=new Ie(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(dh),u.toneMapping=ei,u.autoClear=!1;let g=new Ai({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),v=new we(new Cn,g),x=!1,m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,x=!0):(g.color.copy(dh),x=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(o.up.set(0,c[d],0),o.lookAt(h[d],0,0)):M===1?(o.up.set(0,0,c[d]),o.lookAt(0,h[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,h[d]));let y=this._cubeSize;Wr(s,M*y,d>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ds||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Wr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Co)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ph[(s-1)%ph.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new we(this._lodPlanes[s],h),p=h.uniforms,g=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*xi-1),x=r/v,m=isFinite(r)?1+Math.floor(u*x):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);let d=[],M=0;for(let R=0;R<xi;++R){let F=R/x,b=Math.exp(-F*F/2);d.push(b),R===0?M+=b:R<m&&(M+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:y}=this;p.dTheta.value=v,p.mipInt.value=y-i;let T=this._sizeLods[s],U=3*T*(s>y-os?s-y+os:0),P=4*(this._cubeSize-T);Wr(e,U,P,3*T,2*T),c.setRenderTarget(e),c.render(f,Co)}};function a0(n){let t=[],e=[],i=[],s=n,r=n-os+1+fh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-os?c=fh[a-n+os-1]:a===0&&(c=0),i.push(c);let h=1/(o-2),u=-h,f=1+h,p=[u,u,f,u,f,f,u,u,f,f,u,f],g=6,v=6,x=3,m=2,d=1,M=new Float32Array(x*v*g),y=new Float32Array(m*v*g),T=new Float32Array(d*v*g);for(let P=0;P<g;P++){let R=P%3*2/3-1,F=P>2?0:-1,b=[R,F,0,R+2/3,F,0,R+2/3,F+1,0,R,F,0,R+2/3,F+1,0,R,F+1,0];M.set(b,x*v*P),y.set(p,m*v*P);let E=[P,P,P,P,P,P];T.set(E,d*v*P)}let U=new be;U.setAttribute("position",new qe(M,x)),U.setAttribute("uv",new qe(y,m)),U.setAttribute("faceIndex",new qe(T,d)),t.push(U),s>os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function mh(n,t,e){let i=new Hn(n,t,e);return i.texture.mapping=Pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function o0(n,t,e){let i=new Float32Array(xi),s=new D(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function gh(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function _h(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function l0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,h=c===Go||c===Ho,u=c===ds||c===ps;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new _a(n)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(h&&f&&f.height>0||u&&f&&s(f)){e===null&&(e=new _a(n));let p=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function c0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function h0(n,t,e,i){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let v in p.attributes)t.remove(p.attributes[v]);for(let v in p.morphAttributes){let x=p.morphAttributes[v];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}p.removeEventListener("dispose",a),delete s[p.id];let g=r.get(p);g&&(t.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let v in p)t.update(p[v],n.ARRAY_BUFFER);let g=f.morphAttributes;for(let v in g){let x=g[v];for(let m=0,d=x.length;m<d;m++)t.update(x[m],n.ARRAY_BUFFER)}}function h(f){let p=[],g=f.index,v=f.attributes.position,x=0;if(g!==null){let M=g.array;x=g.version;for(let y=0,T=M.length;y<T;y+=3){let U=M[y+0],P=M[y+1],R=M[y+2];p.push(U,P,P,R,R,U)}}else if(v!==void 0){let M=v.array;x=v.version;for(let y=0,T=M.length/3-1;y<T;y+=3){let U=y+0,P=y+1,R=y+2;p.push(U,P,P,R,R,U)}}else return;let m=new(cu(p)?da:fa)(p,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let p=r.get(f);if(p){let g=f.index;g!==null&&p.version<g.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function u0(n,t,e,i){let s=i.isWebGL2,r;function a(g){r=g}let o,c;function h(g){o=g.type,c=g.bytesPerElement}function u(g,v){n.drawElements(r,v,o,g*c),e.update(v,r,1)}function f(g,v,x){if(x===0)return;let m,d;if(s)m=n,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,v,o,g*c,x),e.update(v,r,x)}function p(g,v,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(g[d]/c,v[d]);else{m.multiDrawElementsWEBGL(r,v,0,o,g,0,x);let d=0;for(let M=0;M<x;M++)d+=v[M];e.update(d,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=p}function f0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function d0(n,t){return n[0]-t[0]}function p0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function m0(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new Me,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,u,f){let p=h.morphTargetInfluences;if(t.isWebGL2===!0){let g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=g!==void 0?g.length:0,x=r.get(u);if(x===void 0||x.count!==v){let L=function(){Y.dispose(),r.delete(u),u.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let M=u.morphAttributes.position!==void 0,y=u.morphAttributes.normal!==void 0,T=u.morphAttributes.color!==void 0,U=u.morphAttributes.position||[],P=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],F=0;M===!0&&(F=1),y===!0&&(F=2),T===!0&&(F=3);let b=u.attributes.position.count*F,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let O=new Float32Array(b*E*4*v),Y=new ha(O,b,E,v);Y.type=Qn,Y.needsUpdate=!0;let ot=F*4;for(let H=0;H<v;H++){let W=U[H],j=P[H],Q=R[H],et=b*E*4*H;for(let at=0;at<W.count;at++){let ut=at*ot;M===!0&&(a.fromBufferAttribute(W,at),O[et+ut+0]=a.x,O[et+ut+1]=a.y,O[et+ut+2]=a.z,O[et+ut+3]=0),y===!0&&(a.fromBufferAttribute(j,at),O[et+ut+4]=a.x,O[et+ut+5]=a.y,O[et+ut+6]=a.z,O[et+ut+7]=0),T===!0&&(a.fromBufferAttribute(Q,at),O[et+ut+8]=a.x,O[et+ut+9]=a.y,O[et+ut+10]=a.z,O[et+ut+11]=Q.itemSize===4?a.w:1)}}x={count:v,texture:Y,size:new yt(b,E)},r.set(u,x),u.addEventListener("dispose",L)}let m=0;for(let M=0;M<p.length;M++)m+=p[M];let d=u.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",d),f.getUniforms().setValue(n,"morphTargetInfluences",p),f.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let g=p===void 0?0:p.length,v=i[u.id];if(v===void 0||v.length!==g){v=[];for(let y=0;y<g;y++)v[y]=[y,0];i[u.id]=v}for(let y=0;y<g;y++){let T=v[y];T[0]=y,T[1]=p[y]}v.sort(p0);for(let y=0;y<8;y++)y<g&&v[y][1]?(o[y][0]=v[y][0],o[y][1]=v[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(d0);let x=u.morphAttributes.position,m=u.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let T=o[y],U=T[0],P=T[1];U!==Number.MAX_SAFE_INTEGER&&P?(x&&u.getAttribute("morphTarget"+y)!==x[U]&&u.setAttribute("morphTarget"+y,x[U]),m&&u.getAttribute("morphNormal"+y)!==m[U]&&u.setAttribute("morphNormal"+y,m[U]),s[y]=P,d+=P):(x&&u.hasAttribute("morphTarget"+y)===!0&&u.deleteAttribute("morphTarget"+y),m&&u.hasAttribute("morphNormal"+y)===!0&&u.deleteAttribute("morphNormal"+y),s[y]=0)}let M=u.morphTargetsRelative?1:1-d;f.getUniforms().setValue(n,"morphTargetBaseInfluence",M),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function g0(n,t,e,i){let s=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var va=class extends fn{constructor(t,e,i,s,r,a,o,c,h,u){if(u=u!==void 0?u:Si,u!==Si&&u!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Si&&(i=jn),i===void 0&&u===ms&&(i=bi),super(null,s,r,a,o,c,u,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},du=new fn,pu=new va(1,1);pu.compareFunction=lu;var mu=new ha,gu=new $o,_u=new ma,vh=[],yh=[],xh=new Float32Array(16),Mh=new Float32Array(9),bh=new Float32Array(4);function bs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vh[s];if(r===void 0&&(r=new Float32Array(s),vh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ia(n,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function v0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function x0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function M0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ue(e,i))return;bh.set(i),n.uniformMatrix2fv(this.addr,!1,bh),De(e,i)}}function b0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ue(e,i))return;Mh.set(i),n.uniformMatrix3fv(this.addr,!1,Mh),De(e,i)}}function S0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ue(e,i))return;xh.set(i),n.uniformMatrix4fv(this.addr,!1,xh),De(e,i)}}function T0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function E0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function A0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function w0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function C0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function P0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function L0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function I0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?pu:du;e.setTexture2D(t||r,s)}function U0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||gu,s)}function D0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_u,s)}function N0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||mu,s)}function O0(n){switch(n){case 5126:return _0;case 35664:return v0;case 35665:return y0;case 35666:return x0;case 35674:return M0;case 35675:return b0;case 35676:return S0;case 5124:case 35670:return T0;case 35667:case 35671:return E0;case 35668:case 35672:return A0;case 35669:case 35673:return w0;case 5125:return C0;case 36294:return R0;case 36295:return P0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return N0}}function F0(n,t){n.uniform1fv(this.addr,t)}function B0(n,t){let e=bs(t,this.size,2);n.uniform2fv(this.addr,e)}function z0(n,t){let e=bs(t,this.size,3);n.uniform3fv(this.addr,e)}function k0(n,t){let e=bs(t,this.size,4);n.uniform4fv(this.addr,e)}function V0(n,t){let e=bs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function G0(n,t){let e=bs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function H0(n,t){let e=bs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function W0(n,t){n.uniform1iv(this.addr,t)}function X0(n,t){n.uniform2iv(this.addr,t)}function q0(n,t){n.uniform3iv(this.addr,t)}function Y0(n,t){n.uniform4iv(this.addr,t)}function Z0(n,t){n.uniform1uiv(this.addr,t)}function J0(n,t){n.uniform2uiv(this.addr,t)}function $0(n,t){n.uniform3uiv(this.addr,t)}function K0(n,t){n.uniform4uiv(this.addr,t)}function j0(n,t,e){let i=this.cache,s=t.length,r=Ia(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||du,r[a])}function Q0(n,t,e){let i=this.cache,s=t.length,r=Ia(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gu,r[a])}function tg(n,t,e){let i=this.cache,s=t.length,r=Ia(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_u,r[a])}function eg(n,t,e){let i=this.cache,s=t.length,r=Ia(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mu,r[a])}function ng(n){switch(n){case 5126:return F0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return V0;case 35675:return G0;case 35676:return H0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return $0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}var Qo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=O0(e.type)}},tl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}},el=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Io=/(\w+)(\])?(\[|\.)?/g;function Sh(n,t){n.seq.push(t),n.map[t.id]=t}function ig(n,t,e){let i=n.name,s=i.length;for(Io.lastIndex=0;;){let r=Io.exec(i),a=Io.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Sh(e,h===void 0?new Qo(o,n,t):new tl(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new el(o),Sh(e,f)),e=f}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ig(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Th(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var sg=37297,rg=0;function ag(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function og(n){let t=fe.getPrimaries(fe.workingColorSpace),e=fe.getPrimaries(n),i;switch(t===e?i="":t===ra&&e===sa?i="LinearDisplayP3ToLinearSRGB":t===sa&&e===ra&&(i="LinearSRGBToLinearDisplayP3"),n){case Gn:case La:return[i,"LinearTransferOETF"];case Le:case Fl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Eh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ag(n.getShaderSource(t),a)}else return s}function lg(n,t){let e=og(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function cg(n,t){let e;switch(t){case wf:e="Linear";break;case Cf:e="Reinhard";break;case Rf:e="OptimizedCineon";break;case Pf:e="ACESFilmic";break;case If:e="AgX";break;case Lf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function hg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ls).join(`
`)}function ug(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ls).join(`
`)}function fg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ls(n){return n!==""}function Ah(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(n){return n.replace(pg,gg)}var mg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function gg(n,t){let e=Qt[t];if(e===void 0){let i=mg.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}var _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(n){return n.replace(_g,vg)}function vg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rh(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function xg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ps&&(t="ENVMAP_MODE_REFRACTION"),t}function bg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ef:t="ENVMAP_BLENDING_MIX";break;case Af:t="ENVMAP_BLENDING_ADD";break}return t}function Sg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Tg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=yg(e),h=xg(e),u=Mg(e),f=bg(e),p=Sg(e),g=e.isWebGL2?"":hg(e),v=ug(e),x=fg(r),m=s.createProgram(),d,M,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ls).join(`
`),d.length>0&&(d+=`
`),M=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ls).join(`
`),M.length>0&&(M+=`
`)):(d=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),M=[g,Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ei?cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,lg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),a=nl(a),a=Ah(a,e),a=wh(a,e),o=nl(o),o=Ah(o,e),o=wh(o,e),a=Ch(a),o=Ch(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let T=y+d+a,U=y+M+o,P=Th(s,s.VERTEX_SHADER,T),R=Th(s,s.FRAGMENT_SHADER,U);s.attachShader(m,P),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function F(Y){if(n.debug.checkShaderErrors){let ot=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(P).trim(),H=s.getShaderInfoLog(R).trim(),W=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,P,R);else{let Q=Eh(s,P,"vertex"),et=Eh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+ot+`
`+Q+`
`+et)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(L===""||H==="")&&(j=!1);j&&(Y.diagnostics={runnable:W,programLog:ot,vertexShader:{log:L,prefix:d},fragmentShader:{log:H,prefix:M}})}s.deleteShader(P),s.deleteShader(R),b=new fs(s,m),E=dg(s,m)}let b;this.getUniforms=function(){return b===void 0&&F(this),b};let E;this.getAttributes=function(){return E===void 0&&F(this),E};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,sg)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=R,this}var Eg=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sl(t),e.set(t,i)),i}},sl=class{constructor(t){this.id=Eg++,this.code=t,this.usedTimes=0}};function Ag(n,t,e,i,s,r,a){let o=new Js,c=new il,h=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function m(b,E,O,Y,ot){let L=Y.fog,H=ot.geometry,W=b.isMeshStandardMaterial?Y.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),Q=j&&j.mapping===Pa?j.image.height:null,et=v[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ut=at!==void 0?at.length:0,vt=0;H.morphAttributes.position!==void 0&&(vt=1),H.morphAttributes.normal!==void 0&&(vt=2),H.morphAttributes.color!==void 0&&(vt=3);let K,dt,B,z;if(et){let Je=wn[et];K=Je.vertexShader,dt=Je.fragmentShader}else K=b.vertexShader,dt=b.fragmentShader,c.update(b),B=c.getVertexShaderID(b),z=c.getFragmentShaderID(b);let w=n.getRenderTarget(),k=ot.isInstancedMesh===!0,$=ot.isBatchedMesh===!0,J=!!b.map,ft=!!b.matcap,I=!!j,mt=!!b.aoMap,rt=!!b.lightMap,lt=!!b.bumpMap,ct=!!b.normalMap,Dt=!!b.displacementMap,St=!!b.emissiveMap,A=!!b.metalnessMap,S=!!b.roughnessMap,X=b.anisotropy>0,gt=b.clearcoat>0,ht=b.iridescence>0,pt=b.sheen>0,Lt=b.transmission>0,Tt=X&&!!b.anisotropyMap,It=gt&&!!b.clearcoatMap,Vt=gt&&!!b.clearcoatNormalMap,$t=gt&&!!b.clearcoatRoughnessMap,_t=ht&&!!b.iridescenceMap,he=ht&&!!b.iridescenceThicknessMap,ae=pt&&!!b.sheenColorMap,Zt=pt&&!!b.sheenRoughnessMap,kt=!!b.specularMap,Nt=!!b.specularColorMap,jt=!!b.specularIntensityMap,ue=Lt&&!!b.transmissionMap,Ee=Lt&&!!b.thicknessMap,se=!!b.gradientMap,Mt=!!b.alphaMap,V=b.alphaTest>0,Et=!!b.alphaHash,At=!!b.extensions,Xt=!!H.attributes.uv1,Gt=!!H.attributes.uv2,me=!!H.attributes.uv3,ge=ei;return b.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ge=n.toneMapping),{isWebGL2:u,shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:dt,defines:b.defines,customVertexShaderID:B,customFragmentShaderID:z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:$,instancing:k,instancingColor:k&&ot.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:w===null?n.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Gn,map:J,matcap:ft,envMap:I,envMapMode:I&&j.mapping,envMapCubeUVHeight:Q,aoMap:mt,lightMap:rt,bumpMap:lt,normalMap:ct,displacementMap:p&&Dt,emissiveMap:St,normalMapObjectSpace:ct&&b.normalMapType===Wf,normalMapTangentSpace:ct&&b.normalMapType===ou,metalnessMap:A,roughnessMap:S,anisotropy:X,anisotropyMap:Tt,clearcoat:gt,clearcoatMap:It,clearcoatNormalMap:Vt,clearcoatRoughnessMap:$t,iridescence:ht,iridescenceMap:_t,iridescenceThicknessMap:he,sheen:pt,sheenColorMap:ae,sheenRoughnessMap:Zt,specularMap:kt,specularColorMap:Nt,specularIntensityMap:jt,transmission:Lt,transmissionMap:ue,thicknessMap:Ee,gradientMap:se,opaque:b.transparent===!1&&b.blending===hs,alphaMap:Mt,alphaTest:V,alphaHash:Et,combine:b.combine,mapUv:J&&x(b.map.channel),aoMapUv:mt&&x(b.aoMap.channel),lightMapUv:rt&&x(b.lightMap.channel),bumpMapUv:lt&&x(b.bumpMap.channel),normalMapUv:ct&&x(b.normalMap.channel),displacementMapUv:Dt&&x(b.displacementMap.channel),emissiveMapUv:St&&x(b.emissiveMap.channel),metalnessMapUv:A&&x(b.metalnessMap.channel),roughnessMapUv:S&&x(b.roughnessMap.channel),anisotropyMapUv:Tt&&x(b.anisotropyMap.channel),clearcoatMapUv:It&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&x(b.sheenRoughnessMap.channel),specularMapUv:kt&&x(b.specularMap.channel),specularColorMapUv:Nt&&x(b.specularColorMap.channel),specularIntensityMapUv:jt&&x(b.specularIntensityMap.channel),transmissionMapUv:ue&&x(b.transmissionMap.channel),thicknessMapUv:Ee&&x(b.thicknessMap.channel),alphaMapUv:Mt&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ct||X),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Xt,vertexUv2s:Gt,vertexUv3s:me,pointsUvs:ot.isPoints===!0&&!!H.attributes.uv&&(J||Mt),fog:!!L,useFog:b.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:ot.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:vt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,useLegacyLights:n._useLegacyLights,decodeVideoTexture:J&&b.map.isVideoTexture===!0&&fe.getTransfer(b.map.colorSpace)===ye,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ke,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:At&&b.extensions.derivatives===!0,extensionFragDepth:At&&b.extensions.fragDepth===!0,extensionDrawBuffers:At&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:At&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:At&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function d(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let O in b.defines)E.push(O),E.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(M(E,b),y(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function M(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function y(b,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function T(b){let E=v[b.type],O;if(E){let Y=wn[E];O=md.clone(Y.uniforms)}else O=b.uniforms;return O}function U(b,E){let O;for(let Y=0,ot=h.length;Y<ot;Y++){let L=h[Y];if(L.cacheKey===E){O=L,++O.usedTimes;break}}return O===void 0&&(O=new Tg(n,E,b,r),h.push(O)),O}function P(b){if(--b.usedTimes===0){let E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:T,acquireProgram:U,releaseProgram:P,releaseShaderCache:R,programs:h,dispose:F}}function wg(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Cg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ph(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,p,g,v,x,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:g,groupOrder:v,renderOrder:f.renderOrder,z:x,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=g,d.groupOrder=v,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function o(f,p,g,v,x,m){let d=a(f,p,g,v,x,m);g.transmission>0?i.push(d):g.transparent===!0?s.push(d):e.push(d)}function c(f,p,g,v,x,m){let d=a(f,p,g,v,x,m);g.transmission>0?i.unshift(d):g.transparent===!0?s.unshift(d):e.unshift(d)}function h(f,p){e.length>1&&e.sort(f||Cg),i.length>1&&i.sort(p||Ph),s.length>1&&s.sort(p||Ph)}function u(){for(let f=t,p=n.length;f<p;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function Rg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Lh,n.set(i,[a])):s>=r.length?(a=new Lh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Pg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new oe};break;case"SpotLight":e={position:new D,direction:new D,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Lg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ig=0;function Ug(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Dg(n,t){let e=new Pg,i=Lg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new D);let r=new D,a=new de,o=new de;function c(u,f){let p=0,g=0,v=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let x=0,m=0,d=0,M=0,y=0,T=0,U=0,P=0,R=0,F=0,b=0;u.sort(Ug);let E=f===!0?Math.PI:1;for(let Y=0,ot=u.length;Y<ot;Y++){let L=u[Y],H=L.color,W=L.intensity,j=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)p+=H.r*W*E,g+=H.g*W*E,v+=H.b*W*E;else if(L.isLightProbe){for(let et=0;et<9;et++)s.probe[et].addScaledVector(L.sh.coefficients[et],W);b++}else if(L.isDirectionalLight){let et=e.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let at=L.shadow,ut=i.get(L);ut.shadowBias=at.bias,ut.shadowNormalBias=at.normalBias,ut.shadowRadius=at.radius,ut.shadowMapSize=at.mapSize,s.directionalShadow[x]=ut,s.directionalShadowMap[x]=Q,s.directionalShadowMatrix[x]=L.shadow.matrix,T++}s.directional[x]=et,x++}else if(L.isSpotLight){let et=e.get(L);et.position.setFromMatrixPosition(L.matrixWorld),et.color.copy(H).multiplyScalar(W*E),et.distance=j,et.coneCos=Math.cos(L.angle),et.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),et.decay=L.decay,s.spot[d]=et;let at=L.shadow;if(L.map&&(s.spotLightMap[R]=L.map,R++,at.updateMatrices(L),L.castShadow&&F++),s.spotLightMatrix[d]=at.matrix,L.castShadow){let ut=i.get(L);ut.shadowBias=at.bias,ut.shadowNormalBias=at.normalBias,ut.shadowRadius=at.radius,ut.shadowMapSize=at.mapSize,s.spotShadow[d]=ut,s.spotShadowMap[d]=Q,P++}d++}else if(L.isRectAreaLight){let et=e.get(L);et.color.copy(H).multiplyScalar(W),et.halfWidth.set(L.width*.5,0,0),et.halfHeight.set(0,L.height*.5,0),s.rectArea[M]=et,M++}else if(L.isPointLight){let et=e.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity*E),et.distance=L.distance,et.decay=L.decay,L.castShadow){let at=L.shadow,ut=i.get(L);ut.shadowBias=at.bias,ut.shadowNormalBias=at.normalBias,ut.shadowRadius=at.radius,ut.shadowMapSize=at.mapSize,ut.shadowCameraNear=at.camera.near,ut.shadowCameraFar=at.camera.far,s.pointShadow[m]=ut,s.pointShadowMap[m]=Q,s.pointShadowMatrix[m]=L.shadow.matrix,U++}s.point[m]=et,m++}else if(L.isHemisphereLight){let et=e.get(L);et.skyColor.copy(L.color).multiplyScalar(W*E),et.groundColor.copy(L.groundColor).multiplyScalar(W*E),s.hemi[y]=et,y++}}M>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=bt.LTC_FLOAT_1,s.rectAreaLTC2=bt.LTC_FLOAT_2):(s.rectAreaLTC1=bt.LTC_HALF_1,s.rectAreaLTC2=bt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=bt.LTC_FLOAT_1,s.rectAreaLTC2=bt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=bt.LTC_HALF_1,s.rectAreaLTC2=bt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=g,s.ambient[2]=v;let O=s.hash;(O.directionalLength!==x||O.pointLength!==m||O.spotLength!==d||O.rectAreaLength!==M||O.hemiLength!==y||O.numDirectionalShadows!==T||O.numPointShadows!==U||O.numSpotShadows!==P||O.numSpotMaps!==R||O.numLightProbes!==b)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=M,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=P,s.spotShadowMap.length=P,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=P+R-F,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=b,O.directionalLength=x,O.pointLength=m,O.spotLength=d,O.rectAreaLength=M,O.hemiLength=y,O.numDirectionalShadows=T,O.numPointShadows=U,O.numSpotShadows=P,O.numSpotMaps=R,O.numLightProbes=b,s.version=Ig++)}function h(u,f){let p=0,g=0,v=0,x=0,m=0,d=f.matrixWorldInverse;for(let M=0,y=u.length;M<y;M++){let T=u[M];if(T.isDirectionalLight){let U=s.directional[p];U.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(d),p++}else if(T.isSpotLight){let U=s.spot[v];U.position.setFromMatrixPosition(T.matrixWorld),U.position.applyMatrix4(d),U.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(d),v++}else if(T.isRectAreaLight){let U=s.rectArea[x];U.position.setFromMatrixPosition(T.matrixWorld),U.position.applyMatrix4(d),o.identity(),a.copy(T.matrixWorld),a.premultiply(d),o.extractRotation(a),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),x++}else if(T.isPointLight){let U=s.point[g];U.position.setFromMatrixPosition(T.matrixWorld),U.position.applyMatrix4(d),g++}else if(T.isHemisphereLight){let U=s.hemi[m];U.direction.setFromMatrixPosition(T.matrixWorld),U.direction.transformDirection(d),m++}}}return{setup:c,setupView:h,state:s}}function Ih(n,t){let e=new Dg(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(f){i.push(f)}function o(f){s.push(f)}function c(f){e.setup(i,f)}function h(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Ng(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Ih(n,t),e.set(r,[c])):a>=o.length?(c=new Ih(n,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var rl=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},al=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`;function Bg(n,t,e){let i=new $s,s=new yt,r=new yt,a=new Me,o=new rl({depthPacking:Hf}),c=new al,h={},u=e.maxTextureSize,f={[ii]:nn,[nn]:ii,[ke]:ke},p=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Og,fragmentShader:Fg}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let v=new be;v.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(v,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let d=this.type;this.render=function(P,R,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let b=n.getRenderTarget(),E=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(ti),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ot=d!==Fn&&this.type===Fn,L=d===Fn&&this.type!==Fn;for(let H=0,W=P.length;H<W;H++){let j=P[H],Q=j.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let et=Q.getFrameExtents();if(s.multiply(et),r.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,Q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,Q.mapSize.y=r.y)),Q.map===null||ot===!0||L===!0){let ut=this.type!==Fn?{minFilter:Qe,magFilter:Qe}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Hn(s.x,s.y,ut),Q.map.texture.name=j.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let at=Q.getViewportCount();for(let ut=0;ut<at;ut++){let vt=Q.getViewport(ut);a.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),Y.viewport(a),Q.updateMatrices(j,ut),i=Q.getFrustum(),T(R,F,Q.camera,j,this.type)}Q.isPointLightShadow!==!0&&this.type===Fn&&M(Q,F),Q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,E,O)};function M(P,R){let F=t.update(x);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Hn(s.x,s.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(R,null,F,p,x,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(R,null,F,g,x,null)}function y(P,R,F,b){let E=null,O=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(O!==void 0)E=O;else if(E=F.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let Y=E.uuid,ot=R.uuid,L=h[Y];L===void 0&&(L={},h[Y]=L);let H=L[ot];H===void 0&&(H=E.clone(),L[ot]=H,R.addEventListener("dispose",U)),E=H}if(E.visible=R.visible,E.wireframe=R.wireframe,b===Fn?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:f[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,F.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Y=n.properties.get(E);Y.light=F}return E}function T(P,R,F,b,E){if(P.visible===!1)return;if(P.layers.test(R.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&E===Fn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);let ot=t.update(P),L=P.material;if(Array.isArray(L)){let H=ot.groups;for(let W=0,j=H.length;W<j;W++){let Q=H[W],et=L[Q.materialIndex];if(et&&et.visible){let at=y(P,et,b,E);P.onBeforeShadow(n,P,R,F,ot,at,Q),n.renderBufferDirect(F,null,ot,at,P,Q),P.onAfterShadow(n,P,R,F,ot,at,Q)}}}else if(L.visible){let H=y(P,L,b,E);P.onBeforeShadow(n,P,R,F,ot,H,null),n.renderBufferDirect(F,null,ot,H,P,null),P.onAfterShadow(n,P,R,F,ot,H,null)}}let Y=P.children;for(let ot=0,L=Y.length;ot<L;ot++)T(Y[ot],R,F,b,E)}function U(P){P.target.removeEventListener("dispose",U);for(let F in h){let b=h[F],E=P.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function zg(n,t,e){let i=e.isWebGL2;function s(){let V=!1,Et=new Me,At=null,Xt=new Me(0,0,0,0);return{setMask:function(Gt){At!==Gt&&!V&&(n.colorMask(Gt,Gt,Gt,Gt),At=Gt)},setLocked:function(Gt){V=Gt},setClear:function(Gt,me,ge,Fe,Je){Je===!0&&(Gt*=Fe,me*=Fe,ge*=Fe),Et.set(Gt,me,ge,Fe),Xt.equals(Et)===!1&&(n.clearColor(Gt,me,ge,Fe),Xt.copy(Et))},reset:function(){V=!1,At=null,Xt.set(-1,0,0,0)}}}function r(){let V=!1,Et=null,At=null,Xt=null;return{setTest:function(Gt){Gt?$(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(Gt){Et!==Gt&&!V&&(n.depthMask(Gt),Et=Gt)},setFunc:function(Gt){if(At!==Gt){switch(Gt){case vf:n.depthFunc(n.NEVER);break;case yf:n.depthFunc(n.ALWAYS);break;case xf:n.depthFunc(n.LESS);break;case ta:n.depthFunc(n.LEQUAL);break;case Mf:n.depthFunc(n.EQUAL);break;case bf:n.depthFunc(n.GEQUAL);break;case Sf:n.depthFunc(n.GREATER);break;case Tf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=Gt}},setLocked:function(Gt){V=Gt},setClear:function(Gt){Xt!==Gt&&(n.clearDepth(Gt),Xt=Gt)},reset:function(){V=!1,Et=null,At=null,Xt=null}}}function a(){let V=!1,Et=null,At=null,Xt=null,Gt=null,me=null,ge=null,Fe=null,Je=null;return{setTest:function(_e){V||(_e?$(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(_e){Et!==_e&&!V&&(n.stencilMask(_e),Et=_e)},setFunc:function(_e,$e,An){(At!==_e||Xt!==$e||Gt!==An)&&(n.stencilFunc(_e,$e,An),At=_e,Xt=$e,Gt=An)},setOp:function(_e,$e,An){(me!==_e||ge!==$e||Fe!==An)&&(n.stencilOp(_e,$e,An),me=_e,ge=$e,Fe=An)},setLocked:function(_e){V=_e},setClear:function(_e){Je!==_e&&(n.clearStencil(_e),Je=_e)},reset:function(){V=!1,Et=null,At=null,Xt=null,Gt=null,me=null,ge=null,Fe=null,Je=null}}}let o=new s,c=new r,h=new a,u=new WeakMap,f=new WeakMap,p={},g={},v=new WeakMap,x=[],m=null,d=!1,M=null,y=null,T=null,U=null,P=null,R=null,F=null,b=new oe(0,0,0),E=0,O=!1,Y=null,ot=null,L=null,H=null,W=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,et=0,at=n.getParameter(n.VERSION);at.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(at)[1]),Q=et>=1):at.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),Q=et>=2);let ut=null,vt={},K=n.getParameter(n.SCISSOR_BOX),dt=n.getParameter(n.VIEWPORT),B=new Me().fromArray(K),z=new Me().fromArray(dt);function w(V,Et,At,Xt){let Gt=new Uint8Array(4),me=n.createTexture();n.bindTexture(V,me),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ge=0;ge<At;ge++)i&&(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)?n.texImage3D(Et,0,n.RGBA,1,1,Xt,0,n.RGBA,n.UNSIGNED_BYTE,Gt):n.texImage2D(Et+ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Gt);return me}let k={};k[n.TEXTURE_2D]=w(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=w(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(k[n.TEXTURE_2D_ARRAY]=w(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=w(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),$(n.DEPTH_TEST),c.setFunc(ta),St(!1),A(fc),$(n.CULL_FACE),ct(ti);function $(V){p[V]!==!0&&(n.enable(V),p[V]=!0)}function J(V){p[V]!==!1&&(n.disable(V),p[V]=!1)}function ft(V,Et){return g[V]!==Et?(n.bindFramebuffer(V,Et),g[V]=Et,i&&(V===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=Et),V===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=Et)),!0):!1}function I(V,Et){let At=x,Xt=!1;if(V)if(At=v.get(Et),At===void 0&&(At=[],v.set(Et,At)),V.isWebGLMultipleRenderTargets){let Gt=V.texture;if(At.length!==Gt.length||At[0]!==n.COLOR_ATTACHMENT0){for(let me=0,ge=Gt.length;me<ge;me++)At[me]=n.COLOR_ATTACHMENT0+me;At.length=Gt.length,Xt=!0}}else At[0]!==n.COLOR_ATTACHMENT0&&(At[0]=n.COLOR_ATTACHMENT0,Xt=!0);else At[0]!==n.BACK&&(At[0]=n.BACK,Xt=!0);Xt&&(e.isWebGL2?n.drawBuffers(At):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(At))}function mt(V){return m!==V?(n.useProgram(V),m=V,!0):!1}let rt={[yi]:n.FUNC_ADD,[nf]:n.FUNC_SUBTRACT,[sf]:n.FUNC_REVERSE_SUBTRACT};if(i)rt[gc]=n.MIN,rt[_c]=n.MAX;else{let V=t.get("EXT_blend_minmax");V!==null&&(rt[gc]=V.MIN_EXT,rt[_c]=V.MAX_EXT)}let lt={[rf]:n.ZERO,[af]:n.ONE,[of]:n.SRC_COLOR,[ko]:n.SRC_ALPHA,[df]:n.SRC_ALPHA_SATURATE,[uf]:n.DST_COLOR,[cf]:n.DST_ALPHA,[lf]:n.ONE_MINUS_SRC_COLOR,[Vo]:n.ONE_MINUS_SRC_ALPHA,[ff]:n.ONE_MINUS_DST_COLOR,[hf]:n.ONE_MINUS_DST_ALPHA,[pf]:n.CONSTANT_COLOR,[mf]:n.ONE_MINUS_CONSTANT_COLOR,[gf]:n.CONSTANT_ALPHA,[_f]:n.ONE_MINUS_CONSTANT_ALPHA};function ct(V,Et,At,Xt,Gt,me,ge,Fe,Je,_e){if(V===ti){d===!0&&(J(n.BLEND),d=!1);return}if(d===!1&&($(n.BLEND),d=!0),V!==ef){if(V!==M||_e!==O){if((y!==yi||P!==yi)&&(n.blendEquation(n.FUNC_ADD),y=yi,P=yi),_e)switch(V){case hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dc:n.blendFunc(n.ONE,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}T=null,U=null,R=null,F=null,b.set(0,0,0),E=0,M=V,O=_e}return}Gt=Gt||Et,me=me||At,ge=ge||Xt,(Et!==y||Gt!==P)&&(n.blendEquationSeparate(rt[Et],rt[Gt]),y=Et,P=Gt),(At!==T||Xt!==U||me!==R||ge!==F)&&(n.blendFuncSeparate(lt[At],lt[Xt],lt[me],lt[ge]),T=At,U=Xt,R=me,F=ge),(Fe.equals(b)===!1||Je!==E)&&(n.blendColor(Fe.r,Fe.g,Fe.b,Je),b.copy(Fe),E=Je),M=V,O=!1}function Dt(V,Et){V.side===ke?J(n.CULL_FACE):$(n.CULL_FACE);let At=V.side===nn;Et&&(At=!At),St(At),V.blending===hs&&V.transparent===!1?ct(ti):ct(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),c.setFunc(V.depthFunc),c.setTest(V.depthTest),c.setMask(V.depthWrite),o.setMask(V.colorWrite);let Xt=V.stencilWrite;h.setTest(Xt),Xt&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),X(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(V){Y!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),Y=V)}function A(V){V!==Qu?($(n.CULL_FACE),V!==ot&&(V===fc?n.cullFace(n.BACK):V===tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),ot=V}function S(V){V!==L&&(Q&&n.lineWidth(V),L=V)}function X(V,Et,At){V?($(n.POLYGON_OFFSET_FILL),(H!==Et||W!==At)&&(n.polygonOffset(Et,At),H=Et,W=At)):J(n.POLYGON_OFFSET_FILL)}function gt(V){V?$(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function ht(V){V===void 0&&(V=n.TEXTURE0+j-1),ut!==V&&(n.activeTexture(V),ut=V)}function pt(V,Et,At){At===void 0&&(ut===null?At=n.TEXTURE0+j-1:At=ut);let Xt=vt[At];Xt===void 0&&(Xt={type:void 0,texture:void 0},vt[At]=Xt),(Xt.type!==V||Xt.texture!==Et)&&(ut!==At&&(n.activeTexture(At),ut=At),n.bindTexture(V,Et||k[V]),Xt.type=V,Xt.texture=Et)}function Lt(){let V=vt[ut];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function It(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Vt(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $t(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Zt(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function jt(V){B.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),B.copy(V))}function ue(V){z.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),z.copy(V))}function Ee(V,Et){let At=f.get(Et);At===void 0&&(At=new WeakMap,f.set(Et,At));let Xt=At.get(V);Xt===void 0&&(Xt=n.getUniformBlockIndex(Et,V.name),At.set(V,Xt))}function se(V,Et){let Xt=f.get(Et).get(V);u.get(Et)!==Xt&&(n.uniformBlockBinding(Et,Xt,V.__bindingPointIndex),u.set(Et,Xt))}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},ut=null,vt={},g={},v=new WeakMap,x=[],m=null,d=!1,M=null,y=null,T=null,U=null,P=null,R=null,F=null,b=new oe(0,0,0),E=0,O=!1,Y=null,ot=null,L=null,H=null,W=null,B.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:$,disable:J,bindFramebuffer:ft,drawBuffers:I,useProgram:mt,setBlending:ct,setMaterial:Dt,setFlipSided:St,setCullFace:A,setLineWidth:S,setPolygonOffset:X,setScissorTest:gt,activeTexture:ht,bindTexture:pt,unbindTexture:Lt,compressedTexImage2D:Tt,compressedTexImage3D:It,texImage2D:kt,texImage3D:Nt,updateUBOMapping:Ee,uniformBlockBinding:se,texStorage2D:ae,texStorage3D:Zt,texSubImage2D:Vt,texSubImage3D:$t,compressedTexSubImage2D:_t,compressedTexSubImage3D:he,scissor:jt,viewport:ue,reset:Mt}}function kg(n,t,e,i,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,f,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,S){return g?new OffscreenCanvas(A,S):oa("canvas")}function x(A,S,X,gt){let ht=1;if((A.width>gt||A.height>gt)&&(ht=gt/Math.max(A.width,A.height)),ht<1||S===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let pt=S?Zo:Math.floor,Lt=pt(ht*A.width),Tt=pt(ht*A.height);f===void 0&&(f=v(Lt,Tt));let It=X?v(Lt,Tt):f;return It.width=Lt,It.height=Tt,It.getContext("2d").drawImage(A,0,0,Lt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Lt+"x"+Tt+")."),It}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return Jc(A.width)&&Jc(A.height)}function d(A){return o?!1:A.wrapS!==vn||A.wrapT!==vn||A.minFilter!==Qe&&A.minFilter!==hn}function M(A,S){return A.generateMipmaps&&S&&A.minFilter!==Qe&&A.minFilter!==hn}function y(A){n.generateMipmap(A)}function T(A,S,X,gt,ht=!1){if(o===!1)return S;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pt=S;if(S===n.RED&&(X===n.FLOAT&&(pt=n.R32F),X===n.HALF_FLOAT&&(pt=n.R16F),X===n.UNSIGNED_BYTE&&(pt=n.R8)),S===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(pt=n.R8UI),X===n.UNSIGNED_SHORT&&(pt=n.R16UI),X===n.UNSIGNED_INT&&(pt=n.R32UI),X===n.BYTE&&(pt=n.R8I),X===n.SHORT&&(pt=n.R16I),X===n.INT&&(pt=n.R32I)),S===n.RG&&(X===n.FLOAT&&(pt=n.RG32F),X===n.HALF_FLOAT&&(pt=n.RG16F),X===n.UNSIGNED_BYTE&&(pt=n.RG8)),S===n.RGBA){let Lt=ht?ia:fe.getTransfer(gt);X===n.FLOAT&&(pt=n.RGBA32F),X===n.HALF_FLOAT&&(pt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(pt=Lt===ye?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function U(A,S,X){return M(A,X)===!0||A.isFramebufferTexture&&A.minFilter!==Qe&&A.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){return A===Qe||A===vc||A===eo?n.NEAREST:n.LINEAR}function R(A){let S=A.target;S.removeEventListener("dispose",R),b(S),S.isVideoTexture&&u.delete(S)}function F(A){let S=A.target;S.removeEventListener("dispose",F),O(S)}function b(A){let S=i.get(A);if(S.__webglInit===void 0)return;let X=A.source,gt=p.get(X);if(gt){let ht=gt[S.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&E(A),Object.keys(gt).length===0&&p.delete(X)}i.remove(A)}function E(A){let S=i.get(A);n.deleteTexture(S.__webglTexture);let X=A.source,gt=p.get(X);delete gt[S.__cacheKey],a.memory.textures--}function O(A){let S=A.texture,X=i.get(A),gt=i.get(S);if(gt.__webglTexture!==void 0&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(X.__webglFramebuffer[ht]))for(let pt=0;pt<X.__webglFramebuffer[ht].length;pt++)n.deleteFramebuffer(X.__webglFramebuffer[ht][pt]);else n.deleteFramebuffer(X.__webglFramebuffer[ht]);X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer[ht])}else{if(Array.isArray(X.__webglFramebuffer))for(let ht=0;ht<X.__webglFramebuffer.length;ht++)n.deleteFramebuffer(X.__webglFramebuffer[ht]);else n.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&n.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let ht=0;ht<X.__webglColorRenderbuffer.length;ht++)X.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(X.__webglColorRenderbuffer[ht]);X.__webglDepthRenderbuffer&&n.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ht=0,pt=S.length;ht<pt;ht++){let Lt=i.get(S[ht]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),a.memory.textures--),i.remove(S[ht])}i.remove(S),i.remove(A)}let Y=0;function ot(){Y=0}function L(){let A=Y;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function H(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function W(A,S){let X=i.get(A);if(A.isVideoTexture&&Dt(A),A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){let gt=A.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(X,A,S);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+S)}function j(A,S){let X=i.get(A);if(A.version>0&&X.__version!==A.version){B(X,A,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+S)}function Q(A,S){let X=i.get(A);if(A.version>0&&X.__version!==A.version){B(X,A,S);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+S)}function et(A,S){let X=i.get(A);if(A.version>0&&X.__version!==A.version){z(X,A,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+S)}let at={[Ei]:n.REPEAT,[vn]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},ut={[Qe]:n.NEAREST,[vc]:n.NEAREST_MIPMAP_NEAREST,[eo]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[Uf]:n.LINEAR_MIPMAP_NEAREST,[qs]:n.LINEAR_MIPMAP_LINEAR},vt={[Xf]:n.NEVER,[Kf]:n.ALWAYS,[qf]:n.LESS,[lu]:n.LEQUAL,[Yf]:n.EQUAL,[$f]:n.GEQUAL,[Zf]:n.GREATER,[Jf]:n.NOTEQUAL};function K(A,S,X){if(X?(n.texParameteri(A,n.TEXTURE_WRAP_S,at[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,at[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,at[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ut[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ut[S.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==vn||S.wrapT!==vn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,P(S.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,P(S.minFilter)),S.minFilter!==Qe&&S.minFilter!==hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let gt=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===Qe||S.minFilter!==eo&&S.minFilter!==qs||S.type===Qn&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===Ys&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(A,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function dt(A,S){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R));let gt=S.source,ht=p.get(gt);ht===void 0&&(ht={},p.set(gt,ht));let pt=H(S);if(pt!==A.__cacheKey){ht[pt]===void 0&&(ht[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ht[pt].usedTimes++;let Lt=ht[A.__cacheKey];Lt!==void 0&&(ht[A.__cacheKey].usedTimes--,Lt.usedTimes===0&&E(S)),A.__cacheKey=pt,A.__webglTexture=ht[pt].texture}return X}function B(A,S,X){let gt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(gt=n.TEXTURE_3D);let ht=dt(A,S),pt=S.source;e.bindTexture(gt,A.__webglTexture,n.TEXTURE0+X);let Lt=i.get(pt);if(pt.version!==Lt.__version||ht===!0){e.activeTexture(n.TEXTURE0+X);let Tt=fe.getPrimaries(fe.workingColorSpace),It=S.colorSpace===un?null:fe.getPrimaries(S.colorSpace),Vt=S.colorSpace===un||Tt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let $t=d(S)&&m(S.image)===!1,_t=x(S.image,$t,!1,s.maxTextureSize);_t=St(S,_t);let he=m(_t)||o,ae=r.convert(S.format,S.colorSpace),Zt=r.convert(S.type),kt=T(S.internalFormat,ae,Zt,S.colorSpace,S.isVideoTexture);K(gt,S,he);let Nt,jt=S.mipmaps,ue=o&&S.isVideoTexture!==!0&&kt!==ru,Ee=Lt.__version===void 0||ht===!0,se=U(S,_t,he);if(S.isDepthTexture)kt=n.DEPTH_COMPONENT,o?S.type===Qn?kt=n.DEPTH_COMPONENT32F:S.type===jn?kt=n.DEPTH_COMPONENT24:S.type===bi?kt=n.DEPTH24_STENCIL8:kt=n.DEPTH_COMPONENT16:S.type===Qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Si&&kt===n.DEPTH_COMPONENT&&S.type!==Ol&&S.type!==jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=jn,Zt=r.convert(S.type)),S.format===ms&&kt===n.DEPTH_COMPONENT&&(kt=n.DEPTH_STENCIL,S.type!==bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=bi,Zt=r.convert(S.type))),Ee&&(ue?e.texStorage2D(n.TEXTURE_2D,1,kt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,kt,_t.width,_t.height,0,ae,Zt,null));else if(S.isDataTexture)if(jt.length>0&&he){ue&&Ee&&e.texStorage2D(n.TEXTURE_2D,se,kt,jt[0].width,jt[0].height);for(let Mt=0,V=jt.length;Mt<V;Mt++)Nt=jt[Mt],ue?e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Nt.width,Nt.height,ae,Zt,Nt.data):e.texImage2D(n.TEXTURE_2D,Mt,kt,Nt.width,Nt.height,0,ae,Zt,Nt.data);S.generateMipmaps=!1}else ue?(Ee&&e.texStorage2D(n.TEXTURE_2D,se,kt,_t.width,_t.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t.width,_t.height,ae,Zt,_t.data)):e.texImage2D(n.TEXTURE_2D,0,kt,_t.width,_t.height,0,ae,Zt,_t.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ue&&Ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,kt,jt[0].width,jt[0].height,_t.depth);for(let Mt=0,V=jt.length;Mt<V;Mt++)Nt=jt[Mt],S.format!==yn?ae!==null?ue?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,Nt.width,Nt.height,_t.depth,ae,Nt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,kt,Nt.width,Nt.height,_t.depth,0,Nt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,Nt.width,Nt.height,_t.depth,ae,Zt,Nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,kt,Nt.width,Nt.height,_t.depth,0,ae,Zt,Nt.data)}else{ue&&Ee&&e.texStorage2D(n.TEXTURE_2D,se,kt,jt[0].width,jt[0].height);for(let Mt=0,V=jt.length;Mt<V;Mt++)Nt=jt[Mt],S.format!==yn?ae!==null?ue?e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,Nt.width,Nt.height,ae,Nt.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,kt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Nt.width,Nt.height,ae,Zt,Nt.data):e.texImage2D(n.TEXTURE_2D,Mt,kt,Nt.width,Nt.height,0,ae,Zt,Nt.data)}else if(S.isDataArrayTexture)ue?(Ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,kt,_t.width,_t.height,_t.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,ae,Zt,_t.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,_t.width,_t.height,_t.depth,0,ae,Zt,_t.data);else if(S.isData3DTexture)ue?(Ee&&e.texStorage3D(n.TEXTURE_3D,se,kt,_t.width,_t.height,_t.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,ae,Zt,_t.data)):e.texImage3D(n.TEXTURE_3D,0,kt,_t.width,_t.height,_t.depth,0,ae,Zt,_t.data);else if(S.isFramebufferTexture){if(Ee)if(ue)e.texStorage2D(n.TEXTURE_2D,se,kt,_t.width,_t.height);else{let Mt=_t.width,V=_t.height;for(let Et=0;Et<se;Et++)e.texImage2D(n.TEXTURE_2D,Et,kt,Mt,V,0,ae,Zt,null),Mt>>=1,V>>=1}}else if(jt.length>0&&he){ue&&Ee&&e.texStorage2D(n.TEXTURE_2D,se,kt,jt[0].width,jt[0].height);for(let Mt=0,V=jt.length;Mt<V;Mt++)Nt=jt[Mt],ue?e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,ae,Zt,Nt):e.texImage2D(n.TEXTURE_2D,Mt,kt,ae,Zt,Nt);S.generateMipmaps=!1}else ue?(Ee&&e.texStorage2D(n.TEXTURE_2D,se,kt,_t.width,_t.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,Zt,_t)):e.texImage2D(n.TEXTURE_2D,0,kt,ae,Zt,_t);M(S,he)&&y(gt),Lt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function z(A,S,X){if(S.image.length!==6)return;let gt=dt(A,S),ht=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+X);let pt=i.get(ht);if(ht.version!==pt.__version||gt===!0){e.activeTexture(n.TEXTURE0+X);let Lt=fe.getPrimaries(fe.workingColorSpace),Tt=S.colorSpace===un?null:fe.getPrimaries(S.colorSpace),It=S.colorSpace===un||Lt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Vt=S.isCompressedTexture||S.image[0].isCompressedTexture,$t=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let Mt=0;Mt<6;Mt++)!Vt&&!$t?_t[Mt]=x(S.image[Mt],!1,!0,s.maxCubemapSize):_t[Mt]=$t?S.image[Mt].image:S.image[Mt],_t[Mt]=St(S,_t[Mt]);let he=_t[0],ae=m(he)||o,Zt=r.convert(S.format,S.colorSpace),kt=r.convert(S.type),Nt=T(S.internalFormat,Zt,kt,S.colorSpace),jt=o&&S.isVideoTexture!==!0,ue=pt.__version===void 0||gt===!0,Ee=U(S,he,ae);K(n.TEXTURE_CUBE_MAP,S,ae);let se;if(Vt){jt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Nt,he.width,he.height);for(let Mt=0;Mt<6;Mt++){se=_t[Mt].mipmaps;for(let V=0;V<se.length;V++){let Et=se[V];S.format!==yn?Zt!==null?jt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,V,0,0,Et.width,Et.height,Zt,Et.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,V,Nt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,V,0,0,Et.width,Et.height,Zt,kt,Et.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,V,Nt,Et.width,Et.height,0,Zt,kt,Et.data)}}}else{se=S.mipmaps,jt&&ue&&(se.length>0&&Ee++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Nt,_t[0].width,_t[0].height));for(let Mt=0;Mt<6;Mt++)if($t){jt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,_t[Mt].width,_t[Mt].height,Zt,kt,_t[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Nt,_t[Mt].width,_t[Mt].height,0,Zt,kt,_t[Mt].data);for(let V=0;V<se.length;V++){let At=se[V].image[Mt].image;jt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,V+1,0,0,At.width,At.height,Zt,kt,At.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,V+1,Nt,At.width,At.height,0,Zt,kt,At.data)}}else{jt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Zt,kt,_t[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Nt,Zt,kt,_t[Mt]);for(let V=0;V<se.length;V++){let Et=se[V];jt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,V+1,0,0,Zt,kt,Et.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,V+1,Nt,Zt,kt,Et.image[Mt])}}}M(S,ae)&&y(n.TEXTURE_CUBE_MAP),pt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function w(A,S,X,gt,ht,pt){let Lt=r.convert(X.format,X.colorSpace),Tt=r.convert(X.type),It=T(X.internalFormat,Lt,Tt,X.colorSpace);if(!i.get(S).__hasExternalTextures){let $t=Math.max(1,S.width>>pt),_t=Math.max(1,S.height>>pt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,pt,It,$t,_t,S.depth,0,Lt,Tt,null):e.texImage2D(ht,pt,It,$t,_t,0,Lt,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ct(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,ht,i.get(X).__webglTexture,0,lt(S)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,ht,i.get(X).__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function k(A,S,X){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer&&!S.stencilBuffer){let gt=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(X||ct(S)){let ht=S.depthTexture;ht&&ht.isDepthTexture&&(ht.type===Qn?gt=n.DEPTH_COMPONENT32F:ht.type===jn&&(gt=n.DEPTH_COMPONENT24));let pt=lt(S);ct(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,gt,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,gt,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,gt,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(S.depthBuffer&&S.stencilBuffer){let gt=lt(S);X&&ct(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,n.DEPTH24_STENCIL8,S.width,S.height):ct(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let gt=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ht=0;ht<gt.length;ht++){let pt=gt[ht],Lt=r.convert(pt.format,pt.colorSpace),Tt=r.convert(pt.type),It=T(pt.internalFormat,Lt,Tt,pt.colorSpace),Vt=lt(S);X&&ct(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,It,S.width,S.height):ct(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt,It,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,It,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);let gt=i.get(S.depthTexture).__webglTexture,ht=lt(S);if(S.depthTexture.format===Si)ct(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,gt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,gt,0);else if(S.depthTexture.format===ms)ct(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,gt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function J(A){let S=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");$(S.__webglFramebuffer,A)}else if(X){S.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[gt]),S.__webglDepthbuffer[gt]=n.createRenderbuffer(),k(S.__webglDepthbuffer[gt],A,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),k(S.__webglDepthbuffer,A,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(A,S,X){let gt=i.get(A);S!==void 0&&w(gt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&J(A)}function I(A){let S=A.texture,X=i.get(A),gt=i.get(S);A.addEventListener("dispose",F),A.isWebGLMultipleRenderTargets!==!0&&(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=S.version,a.memory.textures++);let ht=A.isWebGLCubeRenderTarget===!0,pt=A.isWebGLMultipleRenderTargets===!0,Lt=m(A)||o;if(ht){X.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(o&&S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[Tt]=[];for(let It=0;It<S.mipmaps.length;It++)X.__webglFramebuffer[Tt][It]=n.createFramebuffer()}else X.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)X.__webglFramebuffer[Tt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(pt)if(s.drawBuffers){let Tt=A.texture;for(let It=0,Vt=Tt.length;It<Vt;It++){let $t=i.get(Tt[It]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&ct(A)===!1){let Tt=pt?S:[S];X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let It=0;It<Tt.length;It++){let Vt=Tt[It];X.__webglColorRenderbuffer[It]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[It]);let $t=r.convert(Vt.format,Vt.colorSpace),_t=r.convert(Vt.type),he=T(Vt.internalFormat,$t,_t,Vt.colorSpace,A.isXRRenderTarget===!0),ae=lt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,he,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,X.__webglColorRenderbuffer[It])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),k(X.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),K(n.TEXTURE_CUBE_MAP,S,Lt);for(let Tt=0;Tt<6;Tt++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let It=0;It<S.mipmaps.length;It++)w(X.__webglFramebuffer[Tt][It],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It);else w(X.__webglFramebuffer[Tt],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);M(S,Lt)&&y(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){let Tt=A.texture;for(let It=0,Vt=Tt.length;It<Vt;It++){let $t=Tt[It],_t=i.get($t);e.bindTexture(n.TEXTURE_2D,_t.__webglTexture),K(n.TEXTURE_2D,$t,Lt),w(X.__webglFramebuffer,A,$t,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,0),M($t,Lt)&&y(n.TEXTURE_2D)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?Tt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Tt,gt.__webglTexture),K(Tt,S,Lt),o&&S.mipmaps&&S.mipmaps.length>0)for(let It=0;It<S.mipmaps.length;It++)w(X.__webglFramebuffer[It],A,S,n.COLOR_ATTACHMENT0,Tt,It);else w(X.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,Tt,0);M(S,Lt)&&y(Tt),e.unbindTexture()}A.depthBuffer&&J(A)}function mt(A){let S=m(A)||o,X=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let gt=0,ht=X.length;gt<ht;gt++){let pt=X[gt];if(M(pt,S)){let Lt=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Tt=i.get(pt).__webglTexture;e.bindTexture(Lt,Tt),y(Lt),e.unbindTexture()}}}function rt(A){if(o&&A.samples>0&&ct(A)===!1){let S=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],X=A.width,gt=A.height,ht=n.COLOR_BUFFER_BIT,pt=[],Lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(A),It=A.isWebGLMultipleRenderTargets===!0;if(It)for(let Vt=0;Vt<S.length;Vt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Vt=0;Vt<S.length;Vt++){pt.push(n.COLOR_ATTACHMENT0+Vt),A.depthBuffer&&pt.push(Lt);let $t=Tt.__ignoreDepthValues!==void 0?Tt.__ignoreDepthValues:!1;if($t===!1&&(A.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),It&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Vt]),$t===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Lt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Lt])),It){let _t=i.get(S[Vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_t,0)}n.blitFramebuffer(0,0,X,gt,0,0,X,gt,ht,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),It)for(let Vt=0;Vt<S.length;Vt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Vt]);let $t=i.get(S[Vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}}function lt(A){return Math.min(s.maxSamples,A.samples)}function ct(A){let S=i.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Dt(A){let S=a.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function St(A,S){let X=A.colorSpace,gt=A.format,ht=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===qo||X!==Gn&&X!==un&&(fe.getTransfer(X)===ye?o===!1?t.has("EXT_sRGB")===!0&&gt===yn?(A.format=qo,A.minFilter=hn,A.generateMipmaps=!1):S=la.sRGBToLinear(S):(gt!==yn||ht!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}this.allocateTextureUnit=L,this.resetTextureUnits=ot,this.setTexture2D=W,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=et,this.rebindTextures=ft,this.setupRenderTarget=I,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=w,this.useMultisampledRTT=ct}function Vg(n,t,e){let i=e.isWebGL2;function s(r,a=un){let o,c=fe.getTransfer(a);if(r===ni)return n.UNSIGNED_BYTE;if(r===tu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===eu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Df)return n.BYTE;if(r===Nf)return n.SHORT;if(r===Ol)return n.UNSIGNED_SHORT;if(r===Qh)return n.INT;if(r===jn)return n.UNSIGNED_INT;if(r===Qn)return n.FLOAT;if(r===Ys)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Of)return n.ALPHA;if(r===yn)return n.RGBA;if(r===Ff)return n.LUMINANCE;if(r===Bf)return n.LUMINANCE_ALPHA;if(r===Si)return n.DEPTH_COMPONENT;if(r===ms)return n.DEPTH_STENCIL;if(r===qo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===zf)return n.RED;if(r===nu)return n.RED_INTEGER;if(r===kf)return n.RG;if(r===iu)return n.RG_INTEGER;if(r===su)return n.RGBA_INTEGER;if(r===no||r===io||r===so||r===ro)if(c===ye)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===no)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===so)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===no)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===io)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===so)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ro)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===yc||r===xc||r===Mc||r===bc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===yc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===xc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Mc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ru)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Sc||r===Tc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Sc)return c===ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Tc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ec||r===Ac||r===wc||r===Cc||r===Rc||r===Pc||r===Lc||r===Ic||r===Uc||r===Dc||r===Nc||r===Oc||r===Fc||r===Bc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ec)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ac)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Cc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Rc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Pc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ic)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Uc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Nc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Oc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Fc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bc)return c===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ao||r===zc||r===kc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ao)return c===ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===zc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===kc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Vf||r===Vc||r===Gc||r===Hc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ao)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Vc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Gc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bi?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ol=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ce=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gg={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(h,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],p=u.position.distanceTo(f.position),g=.02,v=.005;h.inputState.pinching&&p>g+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=g-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ll=class extends si{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,f=null,p=null,g=null,v=null,x=e.getContextAttributes(),m=null,d=null,M=[],y=[],T=new yt,U=null,P=new Ie;P.layers.enable(1),P.viewport=new Me;let R=new Ie;R.layers.enable(2),R.viewport=new Me;let F=[P,R],b=new ol;b.layers.enable(1),b.layers.enable(2);let E=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let dt=M[K];return dt===void 0&&(dt=new Gs,M[K]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(K){let dt=M[K];return dt===void 0&&(dt=new Gs,M[K]=dt),dt.getGripSpace()},this.getHand=function(K){let dt=M[K];return dt===void 0&&(dt=new Gs,M[K]=dt),dt.getHandSpace()};function Y(K){let dt=y.indexOf(K.inputSource);if(dt===-1)return;let B=M[dt];B!==void 0&&(B.update(K.inputSource,K.frame,h||a),B.dispatchEvent({type:K.type,data:K.inputSource}))}function ot(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",L);for(let K=0;K<M.length;K++){let dt=y[K];dt!==null&&(y[K]=null,M[K].disconnect(dt))}E=null,O=null,t.setRenderTarget(m),g=null,p=null,f=null,s=null,d=null,vt.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let dt={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),d=new Hn(g.framebufferWidth,g.framebufferHeight,{format:yn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let dt=null,B=null,z=null;x.depth&&(z=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=x.stencil?ms:Si,B=x.stencil?bi:jn);let w={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(w),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),d=new Hn(p.textureWidth,p.textureHeight,{format:yn,type:ni,depthTexture:new va(p.textureWidth,p.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let k=t.properties.get(d);k.__ignoreDepthValues=p.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),vt.setContext(s),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(K){for(let dt=0;dt<K.removed.length;dt++){let B=K.removed[dt],z=y.indexOf(B);z>=0&&(y[z]=null,M[z].disconnect(B))}for(let dt=0;dt<K.added.length;dt++){let B=K.added[dt],z=y.indexOf(B);if(z===-1){for(let k=0;k<M.length;k++)if(k>=y.length){y.push(B),z=k;break}else if(y[k]===null){y[k]=B,z=k;break}if(z===-1)break}let w=M[z];w&&w.connect(B)}}let H=new D,W=new D;function j(K,dt,B){H.setFromMatrixPosition(dt.matrixWorld),W.setFromMatrixPosition(B.matrixWorld);let z=H.distanceTo(W),w=dt.projectionMatrix.elements,k=B.projectionMatrix.elements,$=w[14]/(w[10]-1),J=w[14]/(w[10]+1),ft=(w[9]+1)/w[5],I=(w[9]-1)/w[5],mt=(w[8]-1)/w[0],rt=(k[8]+1)/k[0],lt=$*mt,ct=$*rt,Dt=z/(-mt+rt),St=Dt*-mt;dt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(St),K.translateZ(Dt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let A=$+Dt,S=J+Dt,X=lt-St,gt=ct+(z-St),ht=ft*J/S*A,pt=I*J/S*A;K.projectionMatrix.makePerspective(X,gt,ht,pt,A,S),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function Q(K,dt){dt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(dt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;b.near=R.near=P.near=K.near,b.far=R.far=P.far=K.far,(E!==b.near||O!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,O=b.far);let dt=K.parent,B=b.cameras;Q(b,dt);for(let z=0;z<B.length;z++)Q(B[z],dt);B.length===2?j(b,P,R):b.projectionMatrix.copy(P.projectionMatrix),et(K,b,dt)};function et(K,dt,B){B===null?K.matrix.copy(dt.matrixWorld):(K.matrix.copy(B.matrixWorld),K.matrix.invert(),K.matrix.multiply(dt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(dt.projectionMatrix),K.projectionMatrixInverse.copy(dt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Yo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)};let at=null;function ut(K,dt){if(u=dt.getViewerPose(h||a),v=dt,u!==null){let B=u.views;g!==null&&(t.setRenderTargetFramebuffer(d,g.framebuffer),t.setRenderTarget(d));let z=!1;B.length!==b.cameras.length&&(b.cameras.length=0,z=!0);for(let w=0;w<B.length;w++){let k=B[w],$=null;if(g!==null)$=g.getViewport(k);else{let ft=f.getViewSubImage(p,k);$=ft.viewport,w===0&&(t.setRenderTargetTextures(d,ft.colorTexture,p.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(d))}let J=F[w];J===void 0&&(J=new Ie,J.layers.enable(w),J.viewport=new Me,F[w]=J),J.matrix.fromArray(k.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(k.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set($.x,$.y,$.width,$.height),w===0&&(b.matrix.copy(J.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),z===!0&&b.cameras.push(J)}}for(let B=0;B<M.length;B++){let z=y[B],w=M[B];z!==null&&w!==void 0&&w.update(z,dt,h||a)}at&&at(K,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),v=null}let vt=new fu;vt.setAnimationLoop(ut),this.setAnimationLoop=function(K){at=K},this.dispose=function(){}}};function Hg(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,uu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,y,T){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&g(m,d,T)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,M,y):d.isSpriteMaterial?h(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===nn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===nn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d).envMap;if(M&&(m.envMap.value=M,m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*y,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wg(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(M,y){let T=y.program;i.uniformBlockBinding(M,T)}function h(M,y){let T=s[M.id];T===void 0&&(v(M),T=u(M),s[M.id]=T,M.addEventListener("dispose",m));let U=y.program;i.updateUBOMapping(M,U);let P=t.render.frame;r[M.id]!==P&&(p(M),r[M.id]=P)}function u(M){let y=f();M.__bindingPointIndex=y;let T=n.createBuffer(),U=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,U,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,T),T}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let y=s[M.id],T=M.uniforms,U=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let P=0,R=T.length;P<R;P++){let F=Array.isArray(T[P])?T[P]:[T[P]];for(let b=0,E=F.length;b<E;b++){let O=F[b];if(g(O,P,b,U)===!0){let Y=O.__offset,ot=Array.isArray(O.value)?O.value:[O.value],L=0;for(let H=0;H<ot.length;H++){let W=ot[H],j=x(W);typeof W=="number"||typeof W=="boolean"?(O.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,Y+L,O.__data)):W.isMatrix3?(O.__data[0]=W.elements[0],O.__data[1]=W.elements[1],O.__data[2]=W.elements[2],O.__data[3]=0,O.__data[4]=W.elements[3],O.__data[5]=W.elements[4],O.__data[6]=W.elements[5],O.__data[7]=0,O.__data[8]=W.elements[6],O.__data[9]=W.elements[7],O.__data[10]=W.elements[8],O.__data[11]=0):(W.toArray(O.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(M,y,T,U){let P=M.value,R=y+"_"+T;if(U[R]===void 0)return typeof P=="number"||typeof P=="boolean"?U[R]=P:U[R]=P.clone(),!0;{let F=U[R];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return U[R]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function v(M){let y=M.uniforms,T=0,U=16;for(let R=0,F=y.length;R<F;R++){let b=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,O=b.length;E<O;E++){let Y=b[E],ot=Array.isArray(Y.value)?Y.value:[Y.value];for(let L=0,H=ot.length;L<H;L++){let W=ot[L],j=x(W),Q=T%U;Q!==0&&U-Q<j.boundary&&(T+=U-Q),Y.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=T,T+=j.storage}}}let P=T%U;return P>0&&(T+=U-P),M.__size=T,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let T=a.indexOf(y.__bindingPointIndex);a.splice(T,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:h,dispose:d}}var Ks=class{constructor(t={}){let{canvas:e=Qf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let p;i!==null?p=i.getContextAttributes().alpha:p=a;let g=new Uint32Array(4),v=new Int32Array(4),x=null,m=null,d=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this._useLegacyLights=!1,this.toneMapping=ei,this.toneMappingExposure=1;let y=this,T=!1,U=0,P=0,R=null,F=-1,b=null,E=new Me,O=new Me,Y=null,ot=new oe(0),L=0,H=e.width,W=e.height,j=1,Q=null,et=null,at=new Me(0,0,H,W),ut=new Me(0,0,H,W),vt=!1,K=new $s,dt=!1,B=!1,z=null,w=new de,k=new yt,$=new D,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ft(){return R===null?j:1}let I=i;function mt(C,q){for(let nt=0;nt<C.length;nt++){let st=C[nt],tt=e.getContext(st,q);if(tt!==null)return tt}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",V,!1),e.addEventListener("webglcontextcreationerror",Et,!1),I===null){let q=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&q.shift(),I=mt(q,C),I===null)throw mt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let rt,lt,ct,Dt,St,A,S,X,gt,ht,pt,Lt,Tt,It,Vt,$t,_t,he,ae,Zt,kt,Nt,jt,ue;function Ee(){rt=new c0(I),lt=new i0(I,rt,t),rt.init(lt),Nt=new Vg(I,rt,lt),ct=new zg(I,rt,lt),Dt=new f0(I),St=new wg,A=new kg(I,rt,ct,St,lt,Nt,Dt),S=new r0(y),X=new l0(y),gt=new xd(I,lt),jt=new e0(I,rt,gt,lt),ht=new h0(I,gt,Dt,jt),pt=new g0(I,ht,gt,Dt),ae=new m0(I,lt,A),$t=new s0(St),Lt=new Ag(y,S,X,rt,lt,jt,$t),Tt=new Hg(y,St),It=new Rg,Vt=new Ng(rt,lt),he=new t0(y,S,X,ct,pt,p,c),_t=new Bg(y,pt,lt),ue=new Wg(I,Dt,lt,ct),Zt=new n0(I,rt,Dt,lt),kt=new u0(I,rt,Dt,lt),Dt.programs=Lt.programs,y.capabilities=lt,y.extensions=rt,y.properties=St,y.renderLists=It,y.shadowMap=_t,y.state=ct,y.info=Dt}Ee();let se=new ll(y,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=rt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=rt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize(H,W,!1))},this.getSize=function(C){return C.set(H,W)},this.setSize=function(C,q,nt=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,W=q,e.width=Math.floor(C*j),e.height=Math.floor(q*j),nt===!0&&(e.style.width=C+"px",e.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(H*j,W*j).floor()},this.setDrawingBufferSize=function(C,q,nt){H=C,W=q,j=nt,e.width=Math.floor(C*nt),e.height=Math.floor(q*nt),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(at)},this.setViewport=function(C,q,nt,st){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,q,nt,st),ct.viewport(E.copy(at).multiplyScalar(j).floor())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,q,nt,st){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,q,nt,st),ct.scissor(O.copy(ut).multiplyScalar(j).floor())},this.getScissorTest=function(){return vt},this.setScissorTest=function(C){ct.setScissorTest(vt=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){et=C},this.getClearColor=function(C){return C.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(C=!0,q=!0,nt=!0){let st=0;if(C){let tt=!1;if(R!==null){let Pt=R.texture.format;tt=Pt===su||Pt===iu||Pt===nu}if(tt){let Pt=R.texture.type,Bt=Pt===ni||Pt===jn||Pt===Ol||Pt===bi||Pt===tu||Pt===eu,Ht=he.getClearColor(),qt=he.getClearAlpha(),ne=Ht.r,Jt=Ht.g,Kt=Ht.b;Bt?(g[0]=ne,g[1]=Jt,g[2]=Kt,g[3]=qt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=ne,v[1]=Jt,v[2]=Kt,v[3]=qt,I.clearBufferiv(I.COLOR,0,v))}else st|=I.COLOR_BUFFER_BIT}q&&(st|=I.DEPTH_BUFFER_BIT),nt&&(st|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",V,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),It.dispose(),Vt.dispose(),St.dispose(),S.dispose(),X.dispose(),pt.dispose(),jt.dispose(),ue.dispose(),Lt.dispose(),se.dispose(),se.removeEventListener("sessionstart",Je),se.removeEventListener("sessionend",_e),z&&(z.dispose(),z=null),$e.stop()};function Mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=Dt.autoReset,q=_t.enabled,nt=_t.autoUpdate,st=_t.needsUpdate,tt=_t.type;Ee(),Dt.autoReset=C,_t.enabled=q,_t.autoUpdate=nt,_t.needsUpdate=st,_t.type=tt}function Et(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function At(C){let q=C.target;q.removeEventListener("dispose",At),Xt(q)}function Xt(C){Gt(C),St.remove(C)}function Gt(C){let q=St.get(C).programs;q!==void 0&&(q.forEach(function(nt){Lt.releaseProgram(nt)}),C.isShaderMaterial&&Lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,nt,st,tt,Pt){q===null&&(q=J);let Bt=tt.isMesh&&tt.matrixWorld.determinant()<0,Ht=Ju(C,q,nt,st,tt);ct.setMaterial(st,Bt);let qt=nt.index,ne=1;if(st.wireframe===!0){if(qt=ht.getWireframeAttribute(nt),qt===void 0)return;ne=2}let Jt=nt.drawRange,Kt=nt.attributes.position,Re=Jt.start*ne,sn=(Jt.start+Jt.count)*ne;Pt!==null&&(Re=Math.max(Re,Pt.start*ne),sn=Math.min(sn,(Pt.start+Pt.count)*ne)),qt!==null?(Re=Math.max(Re,0),sn=Math.min(sn,qt.count)):Kt!=null&&(Re=Math.max(Re,0),sn=Math.min(sn,Kt.count));let Be=sn-Re;if(Be<0||Be===1/0)return;jt.setup(tt,st,Ht,nt,qt);let Ln,Se=Zt;if(qt!==null&&(Ln=gt.get(qt),Se=kt,Se.setIndex(Ln)),tt.isMesh)st.wireframe===!0?(ct.setLineWidth(st.wireframeLinewidth*ft()),Se.setMode(I.LINES)):Se.setMode(I.TRIANGLES);else if(tt.isLine){let re=st.linewidth;re===void 0&&(re=1),ct.setLineWidth(re*ft()),tt.isLineSegments?Se.setMode(I.LINES):tt.isLineLoop?Se.setMode(I.LINE_LOOP):Se.setMode(I.LINE_STRIP)}else tt.isPoints?Se.setMode(I.POINTS):tt.isSprite&&Se.setMode(I.TRIANGLES);if(tt.isBatchedMesh)Se.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else if(tt.isInstancedMesh)Se.renderInstances(Re,Be,tt.count);else if(nt.isInstancedBufferGeometry){let re=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ka=Math.min(nt.instanceCount,re);Se.renderInstances(Re,Be,Ka)}else Se.render(Re,Be)};function me(C,q,nt){C.transparent===!0&&C.side===ke&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,br(C,q,nt),C.side=ii,C.needsUpdate=!0,br(C,q,nt),C.side=ke):br(C,q,nt)}this.compile=function(C,q,nt=null){nt===null&&(nt=C),m=Vt.get(nt),m.init(),M.push(m),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(q.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),C!==nt&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test(q.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),m.setupLights(y._useLegacyLights);let st=new Set;return C.traverse(function(tt){let Pt=tt.material;if(Pt)if(Array.isArray(Pt))for(let Bt=0;Bt<Pt.length;Bt++){let Ht=Pt[Bt];me(Ht,nt,tt),st.add(Ht)}else me(Pt,nt,tt),st.add(Pt)}),M.pop(),m=null,st},this.compileAsync=function(C,q,nt=null){let st=this.compile(C,q,nt);return new Promise(tt=>{function Pt(){if(st.forEach(function(Bt){St.get(Bt).currentProgram.isReady()&&st.delete(Bt)}),st.size===0){tt(C);return}setTimeout(Pt,10)}rt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let ge=null;function Fe(C){ge&&ge(C)}function Je(){$e.stop()}function _e(){$e.start()}let $e=new fu;$e.setAnimationLoop(Fe),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(C){ge=C,se.setAnimationLoop(C),C===null?$e.stop():$e.start()},se.addEventListener("sessionstart",Je),se.addEventListener("sessionend",_e),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(q),q=se.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,q,R),m=Vt.get(C,M.length),m.init(),M.push(m),w.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),K.setFromProjectionMatrix(w),B=this.localClippingEnabled,dt=$t.init(this.clippingPlanes,B),x=It.get(C,d.length),x.init(),d.push(x),An(C,q,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Q,et),this.info.render.frame++,dt===!0&&$t.beginShadows();let nt=m.state.shadowsArray;if(_t.render(nt,C,q),dt===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset(),he.render(x,C),m.setupLights(y._useLegacyLights),q.isArrayCamera){let st=q.cameras;for(let tt=0,Pt=st.length;tt<Pt;tt++){let Bt=st[tt];ac(x,C,Bt,Bt.viewport)}}else ac(x,C,q);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(y,C,q),jt.resetDefaultState(),F=-1,b=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function An(C,q,nt,st){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){st&&$.setFromMatrixPosition(C.matrixWorld).applyMatrix4(w);let Bt=pt.update(C),Ht=C.material;Ht.visible&&x.push(C,Bt,Ht,nt,$.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let Bt=pt.update(C),Ht=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),$.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),$.copy(Bt.boundingSphere.center)),$.applyMatrix4(C.matrixWorld).applyMatrix4(w)),Array.isArray(Ht)){let qt=Bt.groups;for(let ne=0,Jt=qt.length;ne<Jt;ne++){let Kt=qt[ne],Re=Ht[Kt.materialIndex];Re&&Re.visible&&x.push(C,Bt,Re,nt,$.z,Kt)}}else Ht.visible&&x.push(C,Bt,Ht,nt,$.z,null)}}let Pt=C.children;for(let Bt=0,Ht=Pt.length;Bt<Ht;Bt++)An(Pt[Bt],q,nt,st)}function ac(C,q,nt,st){let tt=C.opaque,Pt=C.transmissive,Bt=C.transparent;m.setupLightsView(nt),dt===!0&&$t.setGlobalState(y.clippingPlanes,nt),Pt.length>0&&Zu(tt,Pt,q,nt),st&&ct.viewport(E.copy(st)),tt.length>0&&Mr(tt,q,nt),Pt.length>0&&Mr(Pt,q,nt),Bt.length>0&&Mr(Bt,q,nt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Zu(C,q,nt,st){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;let Pt=lt.isWebGL2;z===null&&(z=new Hn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")?Ys:ni,minFilter:qs,samples:Pt?4:0})),y.getDrawingBufferSize(k),Pt?z.setSize(k.x,k.y):z.setSize(Zo(k.x),Zo(k.y));let Bt=y.getRenderTarget();y.setRenderTarget(z),y.getClearColor(ot),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let Ht=y.toneMapping;y.toneMapping=ei,Mr(C,nt,st),A.updateMultisampleRenderTarget(z),A.updateRenderTargetMipmap(z);let qt=!1;for(let ne=0,Jt=q.length;ne<Jt;ne++){let Kt=q[ne],Re=Kt.object,sn=Kt.geometry,Be=Kt.material,Ln=Kt.group;if(Be.side===ke&&Re.layers.test(st.layers)){let Se=Be.side;Be.side=nn,Be.needsUpdate=!0,oc(Re,nt,st,sn,Be,Ln),Be.side=Se,Be.needsUpdate=!0,qt=!0}}qt===!0&&(A.updateMultisampleRenderTarget(z),A.updateRenderTargetMipmap(z)),y.setRenderTarget(Bt),y.setClearColor(ot,L),y.toneMapping=Ht}function Mr(C,q,nt){let st=q.isScene===!0?q.overrideMaterial:null;for(let tt=0,Pt=C.length;tt<Pt;tt++){let Bt=C[tt],Ht=Bt.object,qt=Bt.geometry,ne=st===null?Bt.material:st,Jt=Bt.group;Ht.layers.test(nt.layers)&&oc(Ht,q,nt,qt,ne,Jt)}}function oc(C,q,nt,st,tt,Pt){C.onBeforeRender(y,q,nt,st,tt,Pt),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(y,q,nt,st,C,Pt),tt.transparent===!0&&tt.side===ke&&tt.forceSinglePass===!1?(tt.side=nn,tt.needsUpdate=!0,y.renderBufferDirect(nt,q,st,tt,C,Pt),tt.side=ii,tt.needsUpdate=!0,y.renderBufferDirect(nt,q,st,tt,C,Pt),tt.side=ke):y.renderBufferDirect(nt,q,st,tt,C,Pt),C.onAfterRender(y,q,nt,st,tt,Pt)}function br(C,q,nt){q.isScene!==!0&&(q=J);let st=St.get(C),tt=m.state.lights,Pt=m.state.shadowsArray,Bt=tt.state.version,Ht=Lt.getParameters(C,tt.state,Pt,q,nt),qt=Lt.getProgramCacheKey(Ht),ne=st.programs;st.environment=C.isMeshStandardMaterial?q.environment:null,st.fog=q.fog,st.envMap=(C.isMeshStandardMaterial?X:S).get(C.envMap||st.environment),ne===void 0&&(C.addEventListener("dispose",At),ne=new Map,st.programs=ne);let Jt=ne.get(qt);if(Jt!==void 0){if(st.currentProgram===Jt&&st.lightsStateVersion===Bt)return cc(C,Ht),Jt}else Ht.uniforms=Lt.getUniforms(C),C.onBuild(nt,Ht,y),C.onBeforeCompile(Ht,y),Jt=Lt.acquireProgram(Ht,qt),ne.set(qt,Jt),st.uniforms=Ht.uniforms;let Kt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Kt.clippingPlanes=$t.uniform),cc(C,Ht),st.needsLights=Ku(C),st.lightsStateVersion=Bt,st.needsLights&&(Kt.ambientLightColor.value=tt.state.ambient,Kt.lightProbe.value=tt.state.probe,Kt.directionalLights.value=tt.state.directional,Kt.directionalLightShadows.value=tt.state.directionalShadow,Kt.spotLights.value=tt.state.spot,Kt.spotLightShadows.value=tt.state.spotShadow,Kt.rectAreaLights.value=tt.state.rectArea,Kt.ltc_1.value=tt.state.rectAreaLTC1,Kt.ltc_2.value=tt.state.rectAreaLTC2,Kt.pointLights.value=tt.state.point,Kt.pointLightShadows.value=tt.state.pointShadow,Kt.hemisphereLights.value=tt.state.hemi,Kt.directionalShadowMap.value=tt.state.directionalShadowMap,Kt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Kt.spotShadowMap.value=tt.state.spotShadowMap,Kt.spotLightMatrix.value=tt.state.spotLightMatrix,Kt.spotLightMap.value=tt.state.spotLightMap,Kt.pointShadowMap.value=tt.state.pointShadowMap,Kt.pointShadowMatrix.value=tt.state.pointShadowMatrix),st.currentProgram=Jt,st.uniformsList=null,Jt}function lc(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=fs.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function cc(C,q){let nt=St.get(C);nt.outputColorSpace=q.outputColorSpace,nt.batching=q.batching,nt.instancing=q.instancing,nt.instancingColor=q.instancingColor,nt.skinning=q.skinning,nt.morphTargets=q.morphTargets,nt.morphNormals=q.morphNormals,nt.morphColors=q.morphColors,nt.morphTargetsCount=q.morphTargetsCount,nt.numClippingPlanes=q.numClippingPlanes,nt.numIntersection=q.numClipIntersection,nt.vertexAlphas=q.vertexAlphas,nt.vertexTangents=q.vertexTangents,nt.toneMapping=q.toneMapping}function Ju(C,q,nt,st,tt){q.isScene!==!0&&(q=J),A.resetTextureUnits();let Pt=q.fog,Bt=st.isMeshStandardMaterial?q.environment:null,Ht=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gn,qt=(st.isMeshStandardMaterial?X:S).get(st.envMap||Bt),ne=st.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Jt=!!nt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Kt=!!nt.morphAttributes.position,Re=!!nt.morphAttributes.normal,sn=!!nt.morphAttributes.color,Be=ei;st.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Be=y.toneMapping);let Ln=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Se=Ln!==void 0?Ln.length:0,re=St.get(st),Ka=m.state.lights;if(dt===!0&&(B===!0||C!==b)){let ln=C===b&&st.id===F;$t.setState(st,C,ln)}let Ae=!1;st.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Ka.state.version||re.outputColorSpace!==Ht||tt.isBatchedMesh&&re.batching===!1||!tt.isBatchedMesh&&re.batching===!0||tt.isInstancedMesh&&re.instancing===!1||!tt.isInstancedMesh&&re.instancing===!0||tt.isSkinnedMesh&&re.skinning===!1||!tt.isSkinnedMesh&&re.skinning===!0||tt.isInstancedMesh&&re.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&re.instancingColor===!1&&tt.instanceColor!==null||re.envMap!==qt||st.fog===!0&&re.fog!==Pt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==$t.numPlanes||re.numIntersection!==$t.numIntersection)||re.vertexAlphas!==ne||re.vertexTangents!==Jt||re.morphTargets!==Kt||re.morphNormals!==Re||re.morphColors!==sn||re.toneMapping!==Be||lt.isWebGL2===!0&&re.morphTargetsCount!==Se)&&(Ae=!0):(Ae=!0,re.__version=st.version);let fi=re.currentProgram;Ae===!0&&(fi=br(st,q,tt));let hc=!1,Ps=!1,ja=!1,He=fi.getUniforms(),di=re.uniforms;if(ct.useProgram(fi.program)&&(hc=!0,Ps=!0,ja=!0),st.id!==F&&(F=st.id,Ps=!0),hc||b!==C){He.setValue(I,"projectionMatrix",C.projectionMatrix),He.setValue(I,"viewMatrix",C.matrixWorldInverse);let ln=He.map.cameraPosition;ln!==void 0&&ln.setValue(I,$.setFromMatrixPosition(C.matrixWorld)),lt.logarithmicDepthBuffer&&He.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&He.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Ps=!0,ja=!0)}if(tt.isSkinnedMesh){He.setOptional(I,tt,"bindMatrix"),He.setOptional(I,tt,"bindMatrixInverse");let ln=tt.skeleton;ln&&(lt.floatVertexTextures?(ln.boneTexture===null&&ln.computeBoneTexture(),He.setValue(I,"boneTexture",ln.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}tt.isBatchedMesh&&(He.setOptional(I,tt,"batchingTexture"),He.setValue(I,"batchingTexture",tt._matricesTexture,A));let Qa=nt.morphAttributes;if((Qa.position!==void 0||Qa.normal!==void 0||Qa.color!==void 0&&lt.isWebGL2===!0)&&ae.update(tt,nt,fi),(Ps||re.receiveShadow!==tt.receiveShadow)&&(re.receiveShadow=tt.receiveShadow,He.setValue(I,"receiveShadow",tt.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(di.envMap.value=qt,di.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),Ps&&(He.setValue(I,"toneMappingExposure",y.toneMappingExposure),re.needsLights&&$u(di,ja),Pt&&st.fog===!0&&Tt.refreshFogUniforms(di,Pt),Tt.refreshMaterialUniforms(di,st,j,W,z),fs.upload(I,lc(re),di,A)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(fs.upload(I,lc(re),di,A),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&He.setValue(I,"center",tt.center),He.setValue(I,"modelViewMatrix",tt.modelViewMatrix),He.setValue(I,"normalMatrix",tt.normalMatrix),He.setValue(I,"modelMatrix",tt.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let ln=st.uniformsGroups;for(let to=0,ju=ln.length;to<ju;to++)if(lt.isWebGL2){let uc=ln[to];ue.update(uc,fi),ue.bind(uc,fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return fi}function $u(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Ku(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,q,nt){St.get(C.texture).__webglTexture=q,St.get(C.depthTexture).__webglTexture=nt;let st=St.get(C);st.__hasExternalTextures=!0,st.__hasExternalTextures&&(st.__autoAllocateDepthBuffer=nt===void 0,st.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,q){let nt=St.get(C);nt.__webglFramebuffer=q,nt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,nt=0){R=C,U=q,P=nt;let st=!0,tt=null,Pt=!1,Bt=!1;if(C){let qt=St.get(C);qt.__useDefaultFramebuffer!==void 0?(ct.bindFramebuffer(I.FRAMEBUFFER,null),st=!1):qt.__webglFramebuffer===void 0?A.setupRenderTarget(C):qt.__hasExternalTextures&&A.rebindTextures(C,St.get(C.texture).__webglTexture,St.get(C.depthTexture).__webglTexture);let ne=C.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Bt=!0);let Jt=St.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Jt[q])?tt=Jt[q][nt]:tt=Jt[q],Pt=!0):lt.isWebGL2&&C.samples>0&&A.useMultisampledRTT(C)===!1?tt=St.get(C).__webglMultisampledFramebuffer:Array.isArray(Jt)?tt=Jt[nt]:tt=Jt,E.copy(C.viewport),O.copy(C.scissor),Y=C.scissorTest}else E.copy(at).multiplyScalar(j).floor(),O.copy(ut).multiplyScalar(j).floor(),Y=vt;if(ct.bindFramebuffer(I.FRAMEBUFFER,tt)&&lt.drawBuffers&&st&&ct.drawBuffers(C,tt),ct.viewport(E),ct.scissor(O),ct.setScissorTest(Y),Pt){let qt=St.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,qt.__webglTexture,nt)}else if(Bt){let qt=St.get(C.texture),ne=q||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,qt.__webglTexture,nt||0,ne)}F=-1},this.readRenderTargetPixels=function(C,q,nt,st,tt,Pt,Bt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=St.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ht=Ht[Bt]),Ht){ct.bindFramebuffer(I.FRAMEBUFFER,Ht);try{let qt=C.texture,ne=qt.format,Jt=qt.type;if(ne!==yn&&Nt.convert(ne)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Kt=Jt===Ys&&(rt.has("EXT_color_buffer_half_float")||lt.isWebGL2&&rt.has("EXT_color_buffer_float"));if(Jt!==ni&&Nt.convert(Jt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Jt===Qn&&(lt.isWebGL2||rt.has("OES_texture_float")||rt.has("WEBGL_color_buffer_float")))&&!Kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-st&&nt>=0&&nt<=C.height-tt&&I.readPixels(q,nt,st,tt,Nt.convert(ne),Nt.convert(Jt),Pt)}finally{let qt=R!==null?St.get(R).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,qt)}}},this.copyFramebufferToTexture=function(C,q,nt=0){let st=Math.pow(2,-nt),tt=Math.floor(q.image.width*st),Pt=Math.floor(q.image.height*st);A.setTexture2D(q,0),I.copyTexSubImage2D(I.TEXTURE_2D,nt,0,0,C.x,C.y,tt,Pt),ct.unbindTexture()},this.copyTextureToTexture=function(C,q,nt,st=0){let tt=q.image.width,Pt=q.image.height,Bt=Nt.convert(nt.format),Ht=Nt.convert(nt.type);A.setTexture2D(nt,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,nt.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,nt.unpackAlignment),q.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,C.x,C.y,tt,Pt,Bt,Ht,q.image.data):q.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,C.x,C.y,q.mipmaps[0].width,q.mipmaps[0].height,Bt,q.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,st,C.x,C.y,Bt,Ht,q.image),st===0&&nt.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(C,q,nt,st,tt=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Pt=C.max.x-C.min.x+1,Bt=C.max.y-C.min.y+1,Ht=C.max.z-C.min.z+1,qt=Nt.convert(st.format),ne=Nt.convert(st.type),Jt;if(st.isData3DTexture)A.setTexture3D(st,0),Jt=I.TEXTURE_3D;else if(st.isDataArrayTexture||st.isCompressedArrayTexture)A.setTexture2DArray(st,0),Jt=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,st.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,st.unpackAlignment);let Kt=I.getParameter(I.UNPACK_ROW_LENGTH),Re=I.getParameter(I.UNPACK_IMAGE_HEIGHT),sn=I.getParameter(I.UNPACK_SKIP_PIXELS),Be=I.getParameter(I.UNPACK_SKIP_ROWS),Ln=I.getParameter(I.UNPACK_SKIP_IMAGES),Se=nt.isCompressedTexture?nt.mipmaps[tt]:nt.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,Se.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Se.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,C.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,C.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,C.min.z),nt.isDataTexture||nt.isData3DTexture?I.texSubImage3D(Jt,tt,q.x,q.y,q.z,Pt,Bt,Ht,qt,ne,Se.data):nt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(Jt,tt,q.x,q.y,q.z,Pt,Bt,Ht,qt,Se.data)):I.texSubImage3D(Jt,tt,q.x,q.y,q.z,Pt,Bt,Ht,qt,ne,Se),I.pixelStorei(I.UNPACK_ROW_LENGTH,Kt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Re),I.pixelStorei(I.UNPACK_SKIP_PIXELS,sn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Be),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ln),tt===0&&st.generateMipmaps&&I.generateMipmap(Jt),ct.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),ct.unbindTexture()},this.resetState=function(){U=0,P=0,R=null,ct.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Fl?"display-p3":"srgb",e.unpackColorSpace=fe.workingColorSpace===La?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Le?Ti:au}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ti?Le:Gn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},cl=class extends Ks{};cl.prototype.isWebGL1Renderer=!0;var js=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new oe(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wi=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new D,Qs=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_s=class extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ns,Ns=new D,is=new D,ss=new D,rs=new yt,Os=new yt,vu=new de,Xr=new D,Fs=new D,qr=new D,Uh=new yt,Uo=new yt,Dh=new yt,tr=class extends Ge{constructor(t=new _s){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ya(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new Qs(i,3,0,!1)),ns.setAttribute("uv",new Qs(i,2,3,!1))}this.geometry=ns,this.material=t,this.center=new yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),vu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Yr(Xr.set(-.5,-.5,0),ss,a,is,s,r),Yr(Fs.set(.5,-.5,0),ss,a,is,s,r),Yr(qr.set(.5,.5,0),ss,a,is,s,r),Uh.set(0,0),Uo.set(1,0),Dh.set(1,1);let o=t.ray.intersectTriangle(Xr,Fs,qr,!1,Ns);if(o===null&&(Yr(Fs.set(-.5,.5,0),ss,a,is,s,r),Uo.set(0,1),o=t.ray.intersectTriangle(Xr,qr,Fs,!1,Ns),o===null))return;let c=t.ray.origin.distanceTo(Ns);c<t.near||c>t.far||e.push({distance:c,point:Ns.clone(),uv:Mi.getInterpolation(Ns,Xr,Fs,qr,Uh,Uo,Dh,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Yr(n,t,e,i,s,r){rs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Os.x=r*rs.x-s*rs.y,Os.y=s*rs.x+r*rs.y):Os.copy(rs),n.copy(t),n.x+=Os.x,n.y+=Os.y,n.applyMatrix4(vu)}var er=class extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new de,Nh=new de,Zr=[],Oh=new Wn,Xg=new de,Bs=new we,zs=new ai,xa=class extends we{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),Oh.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Oh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),zs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(i),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),Nh.multiplyMatrices(i,as),Bs.matrixWorld=Nh,Bs.raycast(t,Zr);for(let a=0,o=Zr.length;a<o;a++){let c=Zr[a];c.instanceId=r,c.object=this,e.push(c)}Zr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var vs=class extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fh=new D,Bh=new D,zh=new de,Do=new Zs,Jr=new ai,hl=class extends Ge{constructor(t=new be,e=new vs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Fh.fromBufferAttribute(e,s-1),Bh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Fh.distanceTo(Bh);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,t.ray.intersectsSphere(Jr)===!1)return;zh.copy(s).invert(),Do.copy(t.ray).applyMatrix4(zh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=new D,u=new D,f=new D,p=new D,g=this.isLineSegments?2:1,v=i.index,m=i.attributes.position;if(v!==null){let d=Math.max(0,a.start),M=Math.min(v.count,a.start+a.count);for(let y=d,T=M-1;y<T;y+=g){let U=v.getX(y),P=v.getX(y+1);if(h.fromBufferAttribute(m,U),u.fromBufferAttribute(m,P),Do.distanceSqToSegment(h,u,p,f)>c)continue;p.applyMatrix4(this.matrixWorld);let F=t.ray.origin.distanceTo(p);F<t.near||F>t.far||e.push({distance:F,point:f.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),M=Math.min(m.count,a.start+a.count);for(let y=d,T=M-1;y<T;y+=g){if(h.fromBufferAttribute(m,y),u.fromBufferAttribute(m,y+1),Do.distanceSqToSegment(h,u,p,f)>c)continue;p.applyMatrix4(this.matrixWorld);let P=t.ray.origin.distanceTo(p);P<t.near||P>t.far||e.push({distance:P,point:f.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},kh=new D,Vh=new D,nr=class extends hl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)kh.fromBufferAttribute(e,s),Vh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+kh.distanceTo(Vh);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ir=class extends fn{constructor(t,e,i,s,r,a,o,c,h){super(t,e,i,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],p=i[s+1]-u,g=(a-u)/p;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new yt:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],a=[],o=new D,c=new de;for(let g=0;g<=t;g++){let v=g/t;s[g]=this.getTangentAt(v,new D)}r[0]=new D,a[0]=new D;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),p<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ve(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(o,v))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Ve(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],g*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sr=class extends dn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let i=e||new yt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,g=h-this.aY;c=p*u-g*f+this.aX,h=p*f+g*u+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends sr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zl(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,u,f){let p=(a-r)/h-(o-r)/(h+u)+(o-a)/u,g=(o-a)/u-(c-a)/(u+f)+(c-o)/f;p*=u,g*=u,s(a,o,p,g)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var $r=new D,No=new zl,Oo=new zl,Fo=new zl,fl=class extends dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),h=$r);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,v=Math.pow(h.distanceToSquared(f),g),x=Math.pow(f.distanceToSquared(p),g),m=Math.pow(p.distanceToSquared(u),g);x<1e-4&&(x=1),v<1e-4&&(v=x),m<1e-4&&(m=x),No.initNonuniformCatmullRom(h.x,f.x,p.x,u.x,v,x,m),Oo.initNonuniformCatmullRom(h.y,f.y,p.y,u.y,v,x,m),Fo.initNonuniformCatmullRom(h.z,f.z,p.z,u.z,v,x,m)}else this.curveType==="catmullrom"&&(No.initCatmullRom(h.x,f.x,p.x,u.x,this.tension),Oo.initCatmullRom(h.y,f.y,p.y,u.y,this.tension),Fo.initCatmullRom(h.z,f.z,p.z,u.z,this.tension));return i.set(No.calc(c),Oo.calc(c),Fo.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gh(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function qg(n,t){let e=1-n;return e*e*t}function Yg(n,t){return 2*(1-n)*n*t}function Zg(n,t){return n*n*t}function Hs(n,t,e,i){return qg(n,t)+Yg(n,e)+Zg(n,i)}function Jg(n,t){let e=1-n;return e*e*e*t}function $g(n,t){let e=1-n;return 3*e*e*n*t}function Kg(n,t){return 3*(1-n)*n*n*t}function jg(n,t){return n*n*n*t}function Ws(n,t,e,i,s){return Jg(n,t)+$g(n,e)+Kg(n,i)+jg(n,s)}var Ma=class extends dn{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ws(t,s.x,r.x,a.x,o.x),Ws(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends dn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ws(t,s.x,r.x,a.x,o.x),Ws(t,s.y,r.y,a.y,o.y),Ws(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends dn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends dn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends dn{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Hs(t,s.x,r.x,a.x),Hs(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends dn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Hs(t,s.x,r.x,a.x),Hs(t,s.y,r.y,a.y),Hs(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Gh(o,c.x,h.x,u.x,f.x),Gh(o,c.y,h.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:fl,CubicBezierCurve:Ma,CubicBezierCurve3:dl,EllipseCurve:sr,LineCurve:ba,LineCurve3:pl,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:ml,SplineCurve:Ta}),_l=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let u=c[h];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new gl[s.type]().fromJSON(s))}return this}},rr=class extends _l{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ba(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Sa(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ma(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ta(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let h=new sr(t,e,i,s,r,a,o,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vl=class n extends be{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ve(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],h=[],u=1/e,f=new D,p=new yt,g=new D,v=new D,x=new D,m=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,g.x=d*1,g.y=-m,g.z=d*0,x.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,g.x=d*1,g.y=-m,g.z=d*0,v.copy(g),g.x+=x.x,g.y+=x.y,g.z+=x.z,g.normalize(),c.push(g.x,g.y,g.z),x.copy(v)}for(let M=0;M<=e;M++){let y=i+M*u*s,T=Math.sin(y),U=Math.cos(y);for(let P=0;P<=t.length-1;P++){f.x=t[P].x*T,f.y=t[P].y,f.z=t[P].x*U,a.push(f.x,f.y,f.z),p.x=M/e,p.y=P/(t.length-1),o.push(p.x,p.y);let R=c[3*P+0]*T,F=c[3*P+1],b=c[3*P+0]*U;h.push(R,F,b)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){let T=y+M*t.length,U=T,P=T+t.length,R=T+t.length+1,F=T+1;r.push(U,P,F),r.push(R,F,P)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ea=class n extends vl{constructor(t=1,e=1,i=4,s=8){let r=new rr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}};var Ci=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],g=[],v=0,x=[],m=i/2,d=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(p,3)),this.setAttribute("uv",new ie(g,2));function M(){let T=new D,U=new D,P=0,R=(e-t)/i;for(let F=0;F<=r;F++){let b=[],E=F/r,O=E*(e-t)+t;for(let Y=0;Y<=s;Y++){let ot=Y/s,L=ot*c+o,H=Math.sin(L),W=Math.cos(L);U.x=O*H,U.y=-E*i+m,U.z=O*W,f.push(U.x,U.y,U.z),T.set(H,R,W).normalize(),p.push(T.x,T.y,T.z),g.push(ot,1-E),b.push(v++)}x.push(b)}for(let F=0;F<s;F++)for(let b=0;b<r;b++){let E=x[b][F],O=x[b+1][F],Y=x[b+1][F+1],ot=x[b][F+1];u.push(E,O,ot),u.push(O,Y,ot),P+=6}h.addGroup(d,P,0),d+=P}function y(T){let U=v,P=new yt,R=new D,F=0,b=T===!0?t:e,E=T===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,m*E,0),p.push(0,E,0),g.push(.5,.5),v++;let O=v;for(let Y=0;Y<=s;Y++){let L=Y/s*c+o,H=Math.cos(L),W=Math.sin(L);R.x=b*W,R.y=m*E,R.z=b*H,f.push(R.x,R.y,R.z),p.push(0,E,0),P.x=H*.5+.5,P.y=W*.5*E+.5,g.push(P.x,P.y),v++}for(let Y=0;Y<s;Y++){let ot=U+Y,L=O+Y;T===!0?u.push(L,L+1,ot):u.push(L+1,L,ot),F+=3}h.addGroup(d,F,T===!0?1:2),d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ys=class n extends Ci{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yl=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),h(i),u(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let y=new D,T=new D,U=new D;for(let P=0;P<e.length;P+=3)g(e[P+0],y),g(e[P+1],T),g(e[P+2],U),c(y,T,U,M)}function c(M,y,T,U){let P=U+1,R=[];for(let F=0;F<=P;F++){R[F]=[];let b=M.clone().lerp(T,F/P),E=y.clone().lerp(T,F/P),O=P-F;for(let Y=0;Y<=O;Y++)Y===0&&F===P?R[F][Y]=b:R[F][Y]=b.clone().lerp(E,Y/O)}for(let F=0;F<P;F++)for(let b=0;b<2*(P-F)-1;b++){let E=Math.floor(b/2);b%2===0?(p(R[F][E+1]),p(R[F+1][E]),p(R[F][E])):(p(R[F][E+1]),p(R[F+1][E+1]),p(R[F+1][E]))}}function h(M){let y=new D;for(let T=0;T<r.length;T+=3)y.x=r[T+0],y.y=r[T+1],y.z=r[T+2],y.normalize().multiplyScalar(M),r[T+0]=y.x,r[T+1]=y.y,r[T+2]=y.z}function u(){let M=new D;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let T=m(M)/2/Math.PI+.5,U=d(M)/Math.PI+.5;a.push(T,1-U)}v(),f()}function f(){for(let M=0;M<a.length;M+=6){let y=a[M+0],T=a[M+2],U=a[M+4],P=Math.max(y,T,U),R=Math.min(y,T,U);P>.9&&R<.1&&(y<.2&&(a[M+0]+=1),T<.2&&(a[M+2]+=1),U<.2&&(a[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function g(M,y){let T=M*3;y.x=t[T+0],y.y=t[T+1],y.z=t[T+2]}function v(){let M=new D,y=new D,T=new D,U=new D,P=new yt,R=new yt,F=new yt;for(let b=0,E=0;b<r.length;b+=9,E+=6){M.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),T.set(r[b+6],r[b+7],r[b+8]),P.set(a[E+0],a[E+1]),R.set(a[E+2],a[E+3]),F.set(a[E+4],a[E+5]),U.copy(M).add(y).add(T).divideScalar(3);let O=m(U);x(P,E+0,M,O),x(R,E+2,y,O),x(F,E+4,T,O)}}function x(M,y,T,U){U<0&&M.x===1&&(a[y]=M.x-1),T.x===0&&T.z===0&&(a[y]=U/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ar=class extends rr{constructor(t){super(t),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new rr().fromJSON(s))}return this}},Qg={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=yu(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h,u,f,p,g;if(i&&(r=s1(n,t,r,e)),n.length>80*e){o=h=n[0],c=u=n[1];for(let v=e;v<s;v+=e)f=n[v],p=n[v+1],f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p);g=Math.max(h-o,u-c),g=g!==0?32767/g:0}return or(r,a,e,o,c,g,0),a}};function yu(n,t,e,i,s){let r,a;if(s===m1(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Hh(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Hh(r,n[r],n[r+1],a);return a&&Ua(a,a.next)&&(cr(a),a=a.next),a}function Ri(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ua(e,e.next)||Te(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function or(n,t,e,i,s,r,a){if(!n)return;!a&&r&&c1(n,i,s,r);let o=n,c,h;for(;n.prev!==n.next;){if(c=n.prev,h=n.next,r?e1(n,i,s,r):t1(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),cr(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=n1(Ri(n),t,e),or(n,t,e,i,s,r,2)):a===2&&i1(n,t,e,i,s,r):or(Ri(n),t,e,i,s,r,1);break}}}function t1(n){let t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,h=i.y,u=s<r?s<a?s:a:r<a?r:a,f=o<c?o<h?o:h:c<h?c:h,p=s>r?s>a?s:a:r>a?r:a,g=o>c?o>h?o:h:c>h?c:h,v=i.next;for(;v!==t;){if(v.x>=u&&v.x<=p&&v.y>=f&&v.y<=g&&cs(s,o,r,c,a,h,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function e1(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Te(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,u=s.y,f=r.y,p=a.y,g=o<c?o<h?o:h:c<h?c:h,v=u<f?u<p?u:p:f<p?f:p,x=o>c?o>h?o:h:c>h?c:h,m=u>f?u>p?u:p:f>p?f:p,d=xl(g,v,t,e,i),M=xl(x,m,t,e,i),y=n.prevZ,T=n.nextZ;for(;y&&y.z>=d&&T&&T.z<=M;){if(y.x>=g&&y.x<=x&&y.y>=v&&y.y<=m&&y!==s&&y!==a&&cs(o,u,c,f,h,p,y.x,y.y)&&Te(y.prev,y,y.next)>=0||(y=y.prevZ,T.x>=g&&T.x<=x&&T.y>=v&&T.y<=m&&T!==s&&T!==a&&cs(o,u,c,f,h,p,T.x,T.y)&&Te(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;y&&y.z>=d;){if(y.x>=g&&y.x<=x&&y.y>=v&&y.y<=m&&y!==s&&y!==a&&cs(o,u,c,f,h,p,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;T&&T.z<=M;){if(T.x>=g&&T.x<=x&&T.y>=v&&T.y<=m&&T!==s&&T!==a&&cs(o,u,c,f,h,p,T.x,T.y)&&Te(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function n1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ua(s,r)&&xu(s,i,i.next,r)&&lr(s,r)&&lr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),cr(i),cr(i.next),i=n=r),i=i.next}while(i!==n);return Ri(i)}function i1(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&f1(a,o)){let c=Mu(a,o);a=Ri(a,a.next),c=Ri(c,c.next),or(a,t,e,i,s,r,0),or(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function s1(n,t,e,i){let s=[],r,a,o,c,h;for(r=0,a=t.length;r<a;r++)o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,h=yu(n,o,c,i,!1),h===h.next&&(h.steiner=!0),s.push(u1(h));for(s.sort(r1),r=0;r<s.length;r++)e=a1(s[r],e);return e}function r1(n,t){return n.x-t.x}function a1(n,t){let e=o1(n,t);if(!e)return t;let i=Mu(e,n);return Ri(i,i.next),Ri(e,e.next)}function o1(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,h=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&cs(a<h?r:i,a,c,h,a<h?i:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),lr(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&l1(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function l1(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function c1(n,t,e,i){let s=n;do s.z===0&&(s.z=xl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,h1(s)}function h1(n){let t,e,i,s,r,a,o,c,h=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<h&&(o++,i=i.nextZ,!!i);t++);for(c=h;o>0||c>0&&i;)o!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(a>1);return n}function xl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function u1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function cs(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function f1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!d1(n,t)&&(lr(n,t)&&lr(t,n)&&p1(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||Ua(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ua(n,t){return n.x===t.x&&n.y===t.y}function xu(n,t,e,i){let s=jr(Te(n,t,e)),r=jr(Te(n,t,i)),a=jr(Te(e,i,n)),o=jr(Te(e,i,t));return!!(s!==r&&a!==o||s===0&&Kr(n,e,t)||r===0&&Kr(n,i,t)||a===0&&Kr(e,n,i)||o===0&&Kr(e,t,i))}function Kr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jr(n){return n>0?1:n<0?-1:0}function d1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&xu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function lr(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function p1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Mu(n,t){let e=new Ml(n.i,n.x,n.y),i=new Ml(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hh(n,t,e,i){let s=new Ml(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ml(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function m1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Xs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wh(t),Xh(i,t);let a=t.length;e.forEach(Wh);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Xh(i,e[c]);let o=Qg.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Wh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Aa=class n extends be{constructor(t=new ar([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:g-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:g1,y,T=!1,U,P,R,F;d&&(y=d.getSpacedPoints(u),T=!0,p=!1,U=d.computeFrenetFrames(u,!1),P=new D,R=new D,F=new D),p||(m=0,g=0,v=0,x=0);let b=o.extractPoints(h),E=b.shape,O=b.holes;if(!Xs.isClockWise(E)){E=E.reverse();for(let I=0,mt=O.length;I<mt;I++){let rt=O[I];Xs.isClockWise(rt)&&(O[I]=rt.reverse())}}let ot=Xs.triangulateShape(E,O),L=E;for(let I=0,mt=O.length;I<mt;I++){let rt=O[I];E=E.concat(rt)}function H(I,mt,rt){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(mt,rt)}let W=E.length,j=ot.length;function Q(I,mt,rt){let lt,ct,Dt,St=I.x-mt.x,A=I.y-mt.y,S=rt.x-I.x,X=rt.y-I.y,gt=St*St+A*A,ht=St*X-A*S;if(Math.abs(ht)>Number.EPSILON){let pt=Math.sqrt(gt),Lt=Math.sqrt(S*S+X*X),Tt=mt.x-A/pt,It=mt.y+St/pt,Vt=rt.x-X/Lt,$t=rt.y+S/Lt,_t=((Vt-Tt)*X-($t-It)*S)/(St*X-A*S);lt=Tt+St*_t-I.x,ct=It+A*_t-I.y;let he=lt*lt+ct*ct;if(he<=2)return new yt(lt,ct);Dt=Math.sqrt(he/2)}else{let pt=!1;St>Number.EPSILON?S>Number.EPSILON&&(pt=!0):St<-Number.EPSILON?S<-Number.EPSILON&&(pt=!0):Math.sign(A)===Math.sign(X)&&(pt=!0),pt?(lt=-A,ct=St,Dt=Math.sqrt(gt)):(lt=St,ct=A,Dt=Math.sqrt(gt/2))}return new yt(lt/Dt,ct/Dt)}let et=[];for(let I=0,mt=L.length,rt=mt-1,lt=I+1;I<mt;I++,rt++,lt++)rt===mt&&(rt=0),lt===mt&&(lt=0),et[I]=Q(L[I],L[rt],L[lt]);let at=[],ut,vt=et.concat();for(let I=0,mt=O.length;I<mt;I++){let rt=O[I];ut=[];for(let lt=0,ct=rt.length,Dt=ct-1,St=lt+1;lt<ct;lt++,Dt++,St++)Dt===ct&&(Dt=0),St===ct&&(St=0),ut[lt]=Q(rt[lt],rt[Dt],rt[St]);at.push(ut),vt=vt.concat(ut)}for(let I=0;I<m;I++){let mt=I/m,rt=g*Math.cos(mt*Math.PI/2),lt=v*Math.sin(mt*Math.PI/2)+x;for(let ct=0,Dt=L.length;ct<Dt;ct++){let St=H(L[ct],et[ct],lt);w(St.x,St.y,-rt)}for(let ct=0,Dt=O.length;ct<Dt;ct++){let St=O[ct];ut=at[ct];for(let A=0,S=St.length;A<S;A++){let X=H(St[A],ut[A],lt);w(X.x,X.y,-rt)}}}let K=v+x;for(let I=0;I<W;I++){let mt=p?H(E[I],vt[I],K):E[I];T?(R.copy(U.normals[0]).multiplyScalar(mt.x),P.copy(U.binormals[0]).multiplyScalar(mt.y),F.copy(y[0]).add(R).add(P),w(F.x,F.y,F.z)):w(mt.x,mt.y,0)}for(let I=1;I<=u;I++)for(let mt=0;mt<W;mt++){let rt=p?H(E[mt],vt[mt],K):E[mt];T?(R.copy(U.normals[I]).multiplyScalar(rt.x),P.copy(U.binormals[I]).multiplyScalar(rt.y),F.copy(y[I]).add(R).add(P),w(F.x,F.y,F.z)):w(rt.x,rt.y,f/u*I)}for(let I=m-1;I>=0;I--){let mt=I/m,rt=g*Math.cos(mt*Math.PI/2),lt=v*Math.sin(mt*Math.PI/2)+x;for(let ct=0,Dt=L.length;ct<Dt;ct++){let St=H(L[ct],et[ct],lt);w(St.x,St.y,f+rt)}for(let ct=0,Dt=O.length;ct<Dt;ct++){let St=O[ct];ut=at[ct];for(let A=0,S=St.length;A<S;A++){let X=H(St[A],ut[A],lt);T?w(X.x,X.y+y[u-1].y,y[u-1].x+rt):w(X.x,X.y,f+rt)}}}dt(),B();function dt(){let I=s.length/3;if(p){let mt=0,rt=W*mt;for(let lt=0;lt<j;lt++){let ct=ot[lt];k(ct[2]+rt,ct[1]+rt,ct[0]+rt)}mt=u+m*2,rt=W*mt;for(let lt=0;lt<j;lt++){let ct=ot[lt];k(ct[0]+rt,ct[1]+rt,ct[2]+rt)}}else{for(let mt=0;mt<j;mt++){let rt=ot[mt];k(rt[2],rt[1],rt[0])}for(let mt=0;mt<j;mt++){let rt=ot[mt];k(rt[0]+W*u,rt[1]+W*u,rt[2]+W*u)}}i.addGroup(I,s.length/3-I,0)}function B(){let I=s.length/3,mt=0;z(L,mt),mt+=L.length;for(let rt=0,lt=O.length;rt<lt;rt++){let ct=O[rt];z(ct,mt),mt+=ct.length}i.addGroup(I,s.length/3-I,1)}function z(I,mt){let rt=I.length;for(;--rt>=0;){let lt=rt,ct=rt-1;ct<0&&(ct=I.length-1);for(let Dt=0,St=u+m*2;Dt<St;Dt++){let A=W*Dt,S=W*(Dt+1),X=mt+lt+A,gt=mt+ct+A,ht=mt+ct+S,pt=mt+lt+S;$(X,gt,ht,pt)}}}function w(I,mt,rt){c.push(I),c.push(mt),c.push(rt)}function k(I,mt,rt){J(I),J(mt),J(rt);let lt=s.length/3,ct=M.generateTopUV(i,s,lt-3,lt-2,lt-1);ft(ct[0]),ft(ct[1]),ft(ct[2])}function $(I,mt,rt,lt){J(I),J(mt),J(lt),J(mt),J(rt),J(lt);let ct=s.length/3,Dt=M.generateSideWallUV(i,s,ct-6,ct-3,ct-2,ct-1);ft(Dt[0]),ft(Dt[1]),ft(Dt[3]),ft(Dt[1]),ft(Dt[2]),ft(Dt[3])}function J(I){s.push(c[I*3+0]),s.push(c[I*3+1]),s.push(c[I*3+2])}function ft(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return _1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gl[s.type]().fromJSON(s)),new n(i,t.options)}},g1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],h=t[s*3],u=t[s*3+1];return[new yt(r,a),new yt(o,c),new yt(h,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[i*3],u=t[i*3+1],f=t[i*3+2],p=t[s*3],g=t[s*3+1],v=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new yt(a,1-c),new yt(h,1-f),new yt(p,1-v),new yt(x,1-d)]:[new yt(o,1-c),new yt(u,1-f),new yt(g,1-v),new yt(m,1-d)]}};function _1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hr=class n extends yl{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Pi=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),h=0,u=[],f=new D,p=new D,g=[],v=[],x=[],m=[];for(let d=0;d<=i;d++){let M=[],y=d/i,T=0;d===0&&a===0?T=.5/e:d===i&&c===Math.PI&&(T=-.5/e);for(let U=0;U<=e;U++){let P=U/e;f.x=-t*Math.cos(s+P*r)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(s+P*r)*Math.sin(a+y*o),v.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(P+T,1-y),M.push(h++)}u.push(M)}for(let d=0;d<i;d++)for(let M=0;M<e;M++){let y=u[d][M+1],T=u[d][M],U=u[d+1][M],P=u[d+1][M+1];(d!==0||a>0)&&g.push(y,T,P),(d!==i-1||c<Math.PI)&&g.push(T,U,P)}this.setIndex(g),this.setAttribute("position",new ie(v,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ur=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],h=[],u=new D,f=new D,p=new D;for(let g=0;g<=i;g++)for(let v=0;v<=s;v++){let x=v/s*r,m=g/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),c.push(p.x,p.y,p.z),h.push(v/s),h.push(g/i)}for(let g=1;g<=i;g++)for(let v=1;v<=s;v++){let x=(s+1)*g+v-1,m=(s+1)*(g-1)+v-1,d=(s+1)*(g-1)+v,M=(s+1)*g+v;a.push(x,m,M),a.push(m,d,M)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ye=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Qr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function v1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,o=2*e-i;break;case qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xc:a=t,c=2*i-e;break;case qc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,g=this._weightNext,v=(i-e)/(s-e),x=v*v,m=x*v,d=-p*m+2*p*x-p*v,M=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*v+1,y=(-1-g)*m+(1.5+g)*x+.5*v,T=g*m-g*x;for(let U=0;U!==o;++U)r[U]=d*a[u+U]+M*a[h+U]+y*a[c+U]+T*a[f+U];return r}},Sl=class extends xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=(i-e)/(s-e),f=1-u;for(let p=0;p!==o;++p)r[p]=a[h+p]*f+a[c+p]*u;return r}},Tl=class extends xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case na:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&v1(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)c=!0;else{let f=o*i,p=f-i,g=f+i;for(let v=0;v!==i;++v){let x=e[f+v];if(x!==e[p+v]||x!==e[g+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,p=a*i;for(let g=0;g!==i;++g)e[p+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,h=0;h!==i;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=na;var Li=class extends Mn{};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ea;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Mn{};El.prototype.ValueTypeName="color";var Al=class extends Mn{};Al.prototype.ValueTypeName="number";var wl=class extends xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)ri.slerpFlat(r,0,a,h-o,a,h,c);return r}},fr=class extends Mn{InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.DefaultInterpolation=na;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Mn{};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ea;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Mn{};Cl.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=h.length;f<p;f+=2){let g=h[f],v=h[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return v}return null}}},y1=new Rl,Pl=class{constructor(t){this.manager=t!==void 0?t:y1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},wa=class extends dr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Bo=new de,qh=new D,Yh=new D,Ca=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),Bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zh=new de,ks=new D,zo=new D,Ll=class extends Ca{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ks.setFromMatrixPosition(t.matrixWorld),i.position.copy(ks),zo.copy(i.position),zo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(zo),i.updateMatrixWorld(),s.makeTranslation(-ks.x,-ks.y,-ks.z),Zh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}},Ms=class extends dr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Il=class extends Ca{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Il}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kl="\\[\\]\\.:\\/",x1=new RegExp("["+kl+"]","g"),Vl="[^"+kl+"]",M1="[^"+kl.replace("\\.","")+"]",b1=/((?:WC+[\/:])*)/.source.replace("WC",Vl),S1=/(WCOD+)?/.source.replace("WCOD",M1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),E1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),A1=new RegExp("^"+b1+S1+T1+E1+"$"),w1=["material","materials","bones","map"],Ul=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x1,"")}static parseTrackName(t){let e=A1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);w1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Ul;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);var Ra=class{constructor(t,e,i=0,s=1/0){this.ray=new Zs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Dl(t,this,i,e),i.sort(Jh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Dl(t[s],this,i,e);return i.sort(Jh),i}};function Jh(n,t){return n.distance-t.distance}function Dl(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Dl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var mr=new D;function pn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;mr.copy(t),mr[i]=0,mr.normalize();let h=.5*a/(a+o),u=1-mr.angleTo(n)/c;return Math.sign(mr[e])===1?u*h:o/(a+o)+h+h*(1-u)}var Ui=class extends Cn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new D,c=new D,h=new D(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,v=new D,x=.5/s;for(let m=0,d=0;m<u.length;m+=3,d+=2)switch(o.fromArray(u,m),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[m+0]=h.x*Math.sign(o.x)+c.x*r,u[m+1]=h.y*Math.sign(o.y)+c.y*r,u[m+2]=h.z*Math.sign(o.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:v.set(1,0,0),p[d+0]=pn(v,c,"z","y",r,i),p[d+1]=1-pn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),p[d+0]=1-pn(v,c,"z","y",r,i),p[d+1]=1-pn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),p[d+0]=1-pn(v,c,"x","z",r,t),p[d+1]=pn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),p[d+0]=1-pn(v,c,"x","z",r,t),p[d+1]=1-pn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),p[d+0]=1-pn(v,c,"x","y",r,t),p[d+1]=1-pn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),p[d+0]=pn(v,c,"x","y",r,t),p[d+1]=1-pn(v,c,"y","x",r,e);break}}};function Su(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new be,h=0;for(let u=0;u<n.length;++u){let f=n[u],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g])}if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,g,u),h+=g}}if(e){let u=0,f=[];for(let p=0;p<n.length;++p){let g=n[p].index;for(let v=0;v<g.count;++v)f.push(g.getX(v)+u);u+=n[p].attributes.position.count}c.setIndex(f)}for(let u in r){let f=bu(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<f;++p){let g=[];for(let x=0;x<a[u].length;++x)g.push(a[u][x][p]);let v=bu(g);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}function bu(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let a=new t(r),o=0;for(let h=0;h<n.length;++h)a.set(n[h].array,o),o+=n[h].array.length;let c=new qe(a,e,i);return s!==void 0&&(c.gpuType=s),c}var R1={},Uu={},G=Math.PI,ve=(n,t)=>R1[n]??=t(),Ss=null,Jl=()=>{if(Ss)return Ss;let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,256,256);let e=7,i=()=>(e=Math.imul(e,48271)%2147483647,Math.abs(e)/2147483647);for(let s=0;s<70;s++){let r=i()*256,a=i()*256,o=14+i()*30,c=t.createRadialGradient(r,a,0,r,a,o),h=i()<.5?"255,255,255":"0,0,0";c.addColorStop(0,`rgba(${h},.22)`),c.addColorStop(1,`rgba(${h},0)`),t.fillStyle=c,t.fillRect(0,0,256,256)}for(let s=0;s<5;s++){let r=30+i()*196,a=30+i()*196;t.strokeStyle="rgba(0,0,0,.16)",t.lineWidth=1.6;for(let o=4;o<22;o+=4)t.beginPath(),t.ellipse(r,a,o,o*1.35,s,0,7),t.stroke()}return Ss=new ir(n),Ss.wrapS=Ss.wrapT=Ei,Ss},Ut=(n,t={})=>Uu[n+JSON.stringify(t)]??=new Ye({color:n,roughness:.8,metalness:0,bumpMap:Jl(),bumpScale:1.6,...t}),Z=()=>Ut("#eeb02c",{roughness:.62}),Ft=()=>Ut("#bcc6cf",{roughness:.62}),Ct="#1d1519",Rt="#f3e7c8",le="#8a5530",Yt="#4b2c1b",l=(n,t,e=0,i=0,s=0,r=0,a=0,o=0)=>{let c=new we(n,typeof t=="string"?Ut(t):t);return c.position.set(e,i,s),c.rotation.set(r,a,o),c.castShadow=c.receiveShadow=!0,c},_=(n,t,e,i=.09)=>ve(`b${n},${t},${e},${i}`,()=>new Ui(n,t,e,2,Math.min(i,n/2.01,t/2.01,e/2.01))),N=(n,t,e,i=14)=>ve(`c${n},${t},${e},${i}`,()=>new Ci(n,t,e,i)),it=(n,t=12)=>ve(`e${n},${t}`,()=>new Pi(n,t,t*.75|0)),ee=(n,t,e=G*2)=>ve(`a${n},${t},${e}`,()=>new ur(n,t,8,20,e)),xt=(n,t,e=12)=>ve(`o${n},${t},${e}`,()=>new ys(n,t,e)),En=(n,t,e,i=.02)=>ve("f"+n,()=>{let s=new ar;return e(s),new Aa(s,{depth:t,bevelEnabled:i>0,bevelSize:i,bevelThickness:i,bevelSegments:1,curveSegments:8})}),wt=(...n)=>{let t=new Ce;return n.flat().filter(Boolean).forEach(e=>t.add(e)),t},zt=(n,t=0,e=0,i=0,s=0,r=0,a=0,o=1)=>(n.position.set(t,e,i),n.rotation.set(s,r,a),n.scale.setScalar(o),n),oi=new Map,Tn=(n,t,e=256,i=256)=>{if(oi.has(n)){let a=oi.get(n);return oi.delete(n),oi.set(n,a),a}let s=document.createElement("canvas");s.width=e,s.height=i,t(s.getContext("2d"),e,i);let r=new ir(s);if(r.colorSpace=Le,r.anisotropy=4,oi.set(n,r),oi.size>160){let[a,o]=oi.entries().next().value;oi.delete(a),o.dispose()}return r},ws=(n,t,e={})=>new Ye({map:Tn(n,t),roughness:.85,bumpMap:Jl(),bumpScale:1.6,...e}),li={pele:["#fbe0c6","#f3cfa9","#e3ab78","#cf9058","#b57343","#8a5530","#6b4127","#43281b","#8fc7a4","#9db4d8"],cabelo:["#1d1210","#3f2417","#6b3a1c","#a5652b","#d79a3a","#f0d080","#b8411f","#e9e2d3","#2f7f9f","#7a47a3","#d6568c","#3f9a5f"],roupa:["#c5351f","#e2742a","#e8b12e","#3a8a4a","#1f8f84","#2476a0","#2d4394","#663a94","#a02a55","#26222b","#6d6a70","#efe4cb","#6a3f24","#8fc4d8","#ef9db2","#17324a"]},P1={pele:["Clara","Rosada","Bege","Mel","Canela","Castanha","Escura","\xC9bano","Maldi\xE7\xE3o do mar","Alma penada"],cabelo:["Preto","Castanho-escuro","Castanho","Cobre","Mel","Loiro","Ruivo","Branco","Azul","Roxo","Rosa","Verde"],roupa:["Vermelho","Laranja","Amarelo","Verde","Verde-mar","Azul","Azul-marinho","Roxo","Vinho","Preto","Cinza","Creme","Couro","Azul-claro","Rosa","Azul-noite"]},$l=(n,t,e,i,s,r,a)=>{n.fillStyle=i,n.fillRect(0,0,t,e),n.fillStyle=s;for(let o=0;o<r;o++)a?n.fillRect((o+.5)*t/r,0,t/r/2,e):n.fillRect(0,(o+.5)*e/r,t,e/r/2)},Du=(n,t,e,i,s,r)=>{n.save(),n.translate(e,i),n.scale(s,s),n.fillStyle=r,n.beginPath(),t===0?(n.moveTo(0,-1),n.bezierCurveTo(1.6,.1,.9,1,.15,.5),n.lineTo(.35,1),n.lineTo(-.35,1),n.lineTo(-.15,.5),n.bezierCurveTo(-.9,1,-1.6,.1,0,-1)):t===1?(n.moveTo(0,1),n.bezierCurveTo(-1.7,-.2,-.8,-1.2,0,-.45),n.bezierCurveTo(.8,-1.2,1.7,-.2,0,1)):t===2?(n.moveTo(0,-1),n.lineTo(.72,0),n.lineTo(0,1),n.lineTo(-.72,0)):(n.arc(0,-.45,.42,0,7),n.moveTo(-.02,.25),n.arc(-.44,.25,.42,0,7),n.moveTo(.86,.25),n.arc(.44,.25,.42,0,7),n.rect(-.13,0,.26,1)),n.fill(),n.restore()},L1=(n,t,e,i,s,r)=>{n.fillStyle=s;for(let a=0;a<5;a++)n.beginPath(),n.ellipse(t+Math.cos(a*1.257)*i*.6,e+Math.sin(a*1.257)*i*.6,i*.5,i*.5,0,0,7),n.fill();n.fillStyle=r,n.beginPath(),n.arc(t,e,i*.3,0,7),n.fill()},ci={liso:(n,t,e,i)=>{n.fillStyle=i,n.fillRect(0,0,t,e)},lis:(n,t,e,i,s)=>$l(n,t,e,"#fff6df",i,5),naipe:(n,t,e,i,s)=>{n.fillStyle=i,n.fillRect(0,0,t,e);for(let r=0;r<16;r++)Du(n,r*3%4,(r%4+.5+(r>>2)%2*.5)*t/4,((r>>2)+.5)*e/4,17,s)},flor:(n,t,e,i,s)=>{n.fillStyle=i,n.fillRect(0,0,t,e);for(let r=0;r<12;r++)L1(n,(r%3+.5+(r/3|0)%2*.4)*t/3,((r/3|0)+.5)*e/4,30,s,"#ffd766")},xad:(n,t,e,i,s)=>{n.fillStyle=i,n.fillRect(0,0,t,e),n.globalAlpha=.45,n.fillStyle=s;for(let r=0;r<4;r++)n.fillRect(r*t/4+12,0,28,e),n.fillRect(0,r*e/4+12,t,28);n.globalAlpha=1},malha:(n,t,e)=>{n.fillStyle="#8b959e",n.fillRect(0,0,t,e),n.strokeStyle="#5b646c",n.lineWidth=5;for(let i=0;i<9;i++)for(let s=0;s<9;s++)n.beginPath(),n.arc(s*32+i%2*16,i*30,14,0,G),n.stroke()},esc:(n,t,e,i,s)=>{n.fillStyle=i,n.fillRect(0,0,t,e),n.strokeStyle=s,n.lineWidth=6;for(let r=0;r<7;r++)for(let a=0;a<7;a++)n.beginPath(),n.arc(a*44+r%2*22,r*40,21,0,G),n.stroke()}},I1=(n,t,e,i="",s)=>ws(["v",n,t,e,i].join(),(r,a,o)=>{ci[n](r,a,o,t,e),s&&s(r,a,o)}),hi=(n,t=4,e=Z())=>Array.from({length:t},(i,s)=>l(N(.055,.055,.05,10),e,n,.55-s*.32,.5,G/2)),Ne=(n=Yt,t=Z())=>[l(_(1.8,.24,1.05,.05),n,0,-.72,0),l(_(.4,.32,.08,.04),t,0,-.72,.53),l(_(.2,.14,.1,.03),n,0,-.72,.55)],Rn=(n,t,e=1.1,i=.1)=>[-1,1].flatMap(s=>[l(_(.62,e,.12,.05),n,s*.62,-.85-e/2,.5,.06,0,s*i),l(_(.12,e,1,.05),n,s*.9,-.85-e/2,0,0,0,s*i)]).concat(l(_(1.72,e,.12,.05),n,0,-.85-e/2,-.5,-.06),t?[-1,1].map(s=>l(_(.07,e,.14,.03),t,s*.32,-.85-e/2,.51,.06,0,s*i)):[]),Fi=(n,t)=>[-1,1].flatMap(e=>[l(_(.5,1.72,.1,.04),n,e*.61,0,.47),l(_(.09,1.72,.12,.03),t,e*.36,0,.48),l(_(.34,.62,.1,.04),t,e*.5,.5,.52,0,0,e*-.32)]),Ni=(n,t=.32)=>[l(_(1.25,t,.14,.05),n,0,.98,-.42,-.12),...[-1,1].map(e=>l(_(.14,t,.75,.05),n,e*.6,.95,-.1,0,0,e*-.16))],Yl=(n=Z())=>[-1,1].flatMap(t=>[l(_(.74,.14,.82,.06),n,t*1.17,.93,0),...[-.28,0,.28].map(e=>l(_(.07,.24,.1,.03),n,t*1.52,.8,e))]),Nu=n=>[l(_(1.05,.26,.98,.1),n,0,.92,.03),l(xt(.3,.5,4),n,0,.62,.5,G,G/4)],Kl=[["Camisa listrada",(n,t)=>({t:["lis",n,t],mg:["lis",n,t],p:Ne()})],["Camisa de linho",(n,t)=>({t:["liso",n,t],mg:["liso",n],fr:(e,i,s)=>{e.fillStyle="#00000022",e.fillRect(i/2-3,0,6,s),e.strokeStyle=Rt,e.lineWidth=6;for(let r=0;r<3;r++)e.beginPath(),e.moveTo(i/2-22,18+r*30),e.lineTo(i/2+22,42+r*30),e.moveTo(i/2+22,18+r*30),e.lineTo(i/2-22,42+r*30),e.stroke()},p:Ne()})],["Colete aberto",(n,t)=>({t:["lis",t,t],mg:["lis",t,t],p:[...Ne(),...[-1,1].map(e=>l(_(.56,1.5,.1,.04),n,e*.6,.1,.48)),l(_(1.76,1.5,.1,.04),n,0,.1,-.48),...[-1,1].map(e=>l(_(.1,1.5,.95,.04),n,e*.88,.1,0))]})],["Colete com bot\xF5es",(n,t)=>({t:["liso",n,t],mg:["liso",Rt],p:[...Ne(),...hi(-.16),...hi(.16),...Nu(t)]})],["Casaco de capit\xE3o",(n,t)=>({t:["liso",Rt],mg:["liso",n],pu:t,p:[...Fi(n,t),...Rn(n,t),...Ne(),...Yl(),...Ni(n),...hi(-.5,3)]})],["Casaco longo de couro",(n,t)=>({t:["liso",t],mg:["liso",n],pu:Yt,p:[...Fi(n,Yt),...Rn(n,Yt,1.45,.16),...Ne(Yt,Ft()),...Ni(n,.55)]})],["Marinheiro",(n,t)=>({t:["liso",Rt],mg:["liso",Rt],pu:n,p:[l(_(1.85,.12,1.12,.05),n,0,.9,0),l(_(1.5,.75,.08,.04),n,0,.55,-.52),l(xt(.42,.6,4),t,0,.5,.44,G,G/4),l(_(.3,.18,.14,.05),t,0,.24,.54),...Ne(n)]})],["Armadura",(n,t)=>({t:["malha",n],mg:["malha",n],p:[l(_(1.5,1.05,.2,.16),Ft(),0,.3,.46),l(_(1.5,1.05,.16,.1),Ft(),0,.3,-.48),l(_(.14,1.05,.24,.05),Z(),0,.3,.48),...[-1,1].flatMap(e=>[l(it(.52),Ft(),e*1.17,.72,0),l(_(.7,.12,.8,.05),n,e*1.17,.42,0)]),...Ne(n,Ft())]})],["Regata",(n,t)=>({t:["liso",n],mg:"pele",fr:(e,i,s)=>{e.strokeStyle=t,e.lineWidth=12,e.strokeRect(6,-20,i-12,s+40),e.beginPath(),e.arc(i/2,-6,54,0,G),e.stroke()},p:Ne()})],["Camisa de naipes",(n,t)=>({t:["naipe",n,t],mg:["naipe",n,t],p:[...Ne(Ct),...Ni(t,.22)]})],["Traje de gala",(n,t)=>({t:["liso",Rt],mg:["liso",n],pu:Rt,p:[...[-1,1].flatMap(e=>[l(_(.56,1.72,.1,.04),n,e*.6,0,.47),l(_(.2,.95,.1,.03),Ct,e*.4,.36,.52,0,0,e*.2)]),l(_(.24,.2,.14,.06),t,0,.72,.52),...[-1,1].map(e=>l(xt(.16,.3,4),t,e*.22,.72,.54,0,0,e*G/2)),...Rn(n,null,.5,.04),...hi(0,3,Ut(Ct))]})],["T\xFAnica com faixa",(n,t)=>({t:["liso",n],mg:["liso",n],pu:t,p:[...Rn(n,t,.75,.12),l(_(1.8,.42,1.06,.1),t,0,-.62,0),l(_(.34,.95,.1,.05),t,.5,-1.15,.58,.05,0,.08),l(_(.32,1.9,.1,.04),t,-.1,.1,.47,0,0,.62)]})],["Avental da cozinha",(n,t)=>({t:["xad",n,t],mg:["xad",n,t],p:[l(_(1.2,1.2,.08,.05),Rt,0,-.05,.52),l(_(1.3,1,.08,.05),Rt,0,-1.15,.52,.05),l(_(.7,.35,.07,.04),"#e2d2ab",0,-1.05,.58,.05),l(_(1.78,.12,1.04,.04),Rt,0,-.5,0),l(_(.12,.8,.08,.03),"#c9862f",.2,-.8,.62,0,0,.2)]})],["Pele de urso",(n,t)=>({t:["liso",n],mg:["liso",n],p:[...Array.from({length:14},(e,i)=>{let s=i/14*G*2;return l(_(.52,.42,.42,.16),i%2?"#6d4a30":"#805a3b",Math.sin(s)*1,.84+i%3*.05,Math.cos(s)*.52,0,s)}),...Ne(Yt,Ut(Rt)),l(_(.12,1.7,.1,.04),Yt,0,0,.48,0,0,.7)]})],["Escafandrista",(n,t)=>({t:["liso",n],mg:["liso",n],pu:Ut("#b5792f",{metalness:.4,roughness:.4}),p:[l(N(.72,.86,.3,18),Ut("#b5792f",{metalness:.4,roughness:.4}),0,.86,0),...[0,1,2,3,4,5].map(e=>l(it(.07,8),Z(),Math.sin(e*1.047)*.8,.86,Math.cos(e*1.047)*.8*.9)),l(_(.56,.44,.16,.06),Ut("#7c868f",{metalness:.4}),0,.15,.5),l(N(.1,.1,.08),t,-.12,.15,.6,G/2),l(N(.1,.1,.08),Z(),.14,.15,.6,G/2),...Ne(Ct,Ft())]})],["Manto do assassino",(n,t)=>({t:["liso",n],mg:["liso",n],pu:t,p:[...Rn(n,t,1.2,.14),l(_(1.9,.5,1.15,.16),n,0,.78,0),l(_(.22,1.95,.1,.04),t,0,0,.5,0,0,.62),l(_(.22,1.95,.1,.04),t,0,0,.5,0,0,-.62),l(_(1.8,.3,1.05,.06),Yt,0,-.68,0),l(_(.34,.34,.12,.05),Ft(),0,-.68,.53,0,0,G/4),...[-.55,.55].map(e=>l(_(.1,.42,.1,.03),Ft(),e,-.75,.55))]})],["Camisa florida",(n,t)=>({t:["flor",n,t],mg:["flor",n,t],curta:1,p:[...Ni(n,.18),l(_(1.72,.16,.98,.05),n,0,-.8,0),...Array.from({length:9},(e,i)=>{let s=(i/8-.5)*2.6;return l(it(.11,8),i%2?"#ef9db2":"#fff6df",Math.sin(s)*.55,.78-Math.cos(s)*.38,.5)})]})],["Escamas de sereia",(n,t)=>({t:["esc",n,t],mg:"pele",p:[l(_(1.8,.22,1.05,.08),Z(),0,-.72,0),l(it(.14,10),"#8fe0ee",0,-.72,.55),...[-1,1].map(e=>l(xt(.24,.6,4),n,e*1.12,1.02,0,0,0,e*-1)),...Array.from({length:7},(e,i)=>l(it(.08,8),Rt,(i-3)*.17,.72-Math.cos((i-3)*.45)*.16,.51))]})],["Macac\xE3o de estaleiro",(n,t)=>({t:["lis",t,t],mg:["lis",t,t],curta:1,p:[l(_(1.2,.95,.1,.06),n,0,-.1,.49),l(_(1.78,.5,1.04,.08),n,0,-.65,0),...[-1,1].flatMap(e=>[l(_(.2,1,1.06,.04),n,e*.52,.42,0),l(N(.08,.08,.06),Z(),e*.48,.28,.56,G/2)]),l(_(.5,.3,.08,.04),Yt,0,-.05,.55)]})],["Realeza dos mares",(n,t)=>({t:["liso",Rt],mg:["liso",n],pu:Rt,p:[...Fi(n,Z()),...Rn(n,Z(),1.45,.12),...Ne(t),...Array.from({length:12},(e,i)=>{let s=i/12*G*2;return l(_(.52,.36,.36,.16),i%3?Rt:"#2b2027",Math.sin(s)*.98,.9,Math.cos(s)*.5,0,s)}),l(N(.2,.2,.08,16),Z(),0,.42,.55,G/2),l(it(.1,8),"#c5351f",0,.42,.6)]})],["Casaco pirata cl\xE1ssico",(n,t)=>({t:["liso",Rt],ld:n,mg:["liso",n],fr:(e,i,s)=>{e.fillStyle="#00000018",e.beginPath(),e.moveTo(i*.3,0),e.lineTo(i*.7,0),e.lineTo(i*.5,s*.42),e.fill(),e.strokeStyle="#b9a98a",e.lineWidth=5,e.beginPath(),e.moveTo(i*.3,0),e.lineTo(i*.5,s*.42),e.lineTo(i*.7,0),e.moveTo(i*.5,s*.42),e.lineTo(i*.5,s),e.stroke()},p:[...Fi(n,Z()),...Rn(n,Z(),.85,.16),...Ni(n,.26),...[-1,1].flatMap(e=>[0,1,2].map(i=>l(_(.26,.07,.06,.02),Z(),e*.68,.5-i*.36,.54))),l(_(.26,2.05,.1,.04),Yt,-.05,.1,.56,0,0,.72),l(_(.42,.42,.08,.04),Z(),.14,.3,.62,0,0,.72),l(_(.22,.22,.1,.02),Yt,.14,.3,.64,0,0,.72),l(_(1.84,.46,1.08,.12),t,0,-.52,0),...Ne(),l(_(.34,1.05,.1,.05),t,.52,-1.2,.62,.06,0,.1),l(_(.26,.8,.1,.05),t,.78,-1.05,.58,.06,0,.2),...[-.1,0,.1].map(e=>l(_(.06,.22,.08,.02),Z(),.57+e,-1.8,.66))]})],["Casaco do sobrevivente",(n,t)=>({t:["liso",t],ld:n,mg:["liso",n],pu:Z(),p:[...Fi(n,Z()),...Rn(n,Z(),1.2,.18),...Ni(n,.42),...Yl(),...Ne(Yt),...[-1,1].map(e=>l(_(.12,1.5,.1,.04),Ft(),e*.62,.05,.55,0,0,e*.5)),l(N(.24,.24,.1,8),Z(),0,.3,.56,G/2),l(it(.12,8),"#1f8f84",0,.3,.62)]})]],jl=[["Cal\xE7a",{}],["Bermuda rasgada",{curta:1,rasgo:1}],["Cal\xE7a listrada",{lis:1}],["Cal\xE7a com faixa lateral",{lado:1}],["Saia de babados",{saia:1}],["Cal\xE7a remendada",{rem:1}],["Joelheiras de a\xE7o",{joe:1}],["Perna de pau",{pau:1}],["Saiote de guerra",{kilt:1}]],Ql=[["Bota de couro",(n,t)=>[l(_(.86,.62,.92,.1),Yt,0,.36,0),l(_(.86,.34,1.16,.12),Yt,0,.17,.12)]],["Bota alta com fivela",(n,t)=>[l(_(.88,.85,.94,.1),Ct,0,.48,0),l(_(1,.2,1.04,.07),Yt,0,.9,0),l(_(.88,.34,1.2,.12),Ct,0,.17,.13),l(_(.92,.13,.98,.04),Yt,0,.45,0),l(_(.26,.24,.06,.03),Z(),0,.45,.5)]],["Descal\xE7o",(n,t)=>[l(_(.8,.3,1.12,.12),n,0,.15,.13),...[-.26,-.08,.1,.27].map(e=>l(_(.15,.17,.16,.07),n,e,.1,.7))]],["Sapato de fivela",(n,t)=>[l(_(.84,.36,1.18,.14),Ct,0,.18,.13),l(_(.34,.28,.12,.04),Z(),0,.36,.6,-.5)]],["Sand\xE1lia",(n,t)=>[l(_(.8,.24,1.08,.1),n,0,.2,.12),l(_(.86,.1,1.2,.04),"#9c6a3b",0,.05,.13),l(_(.86,.1,.22,.04),Yt,0,.3,.4),l(_(.86,.1,.22,.04),Yt,0,.34,-.1)]],["Bota de ferro",(n,t)=>[l(_(.92,.7,.98,.08),Ft(),0,.42,0),l(_(.92,.36,1.24,.1),Ft(),0,.18,.14),l(_(.96,.1,1.02,.04),Z(),0,.76,0)]],["Bota colorida",(n,t)=>[l(_(.88,.8,.94,.1),t,0,.46,0),l(_(1.02,.24,1.06,.08),Rt,0,.86,0),l(_(.88,.34,1.2,.12),t,0,.17,.13),l(_(.9,.08,1.24,.03),Ct,0,.04,.13)]],["Bota de cano dobrado",(n,t)=>{let e="#6b3a20";return[l(_(.9,1,.96,.1),e,0,.55,0),l(_(1.08,.4,1.12,.1),"#824a2a",0,1.12,0),l(_(1.1,.07,1.14,.03),Yt,0,.94,0),l(_(.92,.38,1.3,.13),e,0,.19,.16),l(_(.94,.1,1.34,.03),Yt,0,.05,.16)]}]],tc=[["Sem cabelo",()=>[]],["Curto",n=>[l(_(1.4,.4,1.32,.14),n,0,.5,-.03),l(_(1.4,.75,.3,.12),n,0,.2,-.54),...[-1,1].map(t=>l(_(.14,.5,.8,.06),n,t*.67,.28,-.2))]],["Longo solto",n=>[l(_(1.42,.42,1.34,.16),n,0,.5,-.03),l(_(1.5,1.7,.42,.18),n,0,-.25,-.58),...[-1,1].map(t=>l(_(.26,1.45,.62,.12),n,t*.7,-.12,-.28))]],["Rabo de cavalo",n=>[l(_(1.4,.42,1.32,.15),n,0,.5,-.03),l(_(1.4,.8,.3,.12),n,0,.18,-.54),l(_(.36,.3,.34,.1),"#c5351f",0,.3,-.82),l(_(.42,1.1,.36,.16),n,0,-.25,-1,.25)]],["Cachos",n=>[...Array.from({length:9},(t,e)=>l(it(.29,8),n,(e%3-1)*.42,.68+(e===4?.08:0),((e/3|0)-1)*.4-.05)),...[.42,.1,-.22].flatMap((t,e)=>Array.from({length:9},(i,s)=>{let r=1.05+(s+e%2*.5)/9*(G*2-2.1);return l(it(.27,8),n,Math.sin(r)*.68,t,Math.cos(r)*.64-.06)})),...[-.42,0,.42].map(t=>l(it(.22,8),n,t,.56,.52))]],["Moicano",n=>[0,1,2,3,4].map(t=>l(_(.26,.62-(t>3)*.15,.34,.08),n,0,.72-(t>2)*(t-2)*.18,.5-t*.3,-.25*t+.35)).concat([l(_(1.36,.5,1.22,.1),Ut(n.color?`#${n.color.getHexString()}`:"#000",{transparent:!0,opacity:.35}),0,.38,-.02)])],["Tran\xE7as duplas",n=>[l(_(1.42,.42,1.34,.16),n,0,.5,-.03),l(_(1.4,.7,.3,.12),n,0,.18,-.54),...[-1,1].flatMap(t=>[0,1,2,3].map(e=>l(_(.34-e*.03,.36,.34-e*.03,.14),n,t*.78,.05-e*.32,-.05+e*.03)).concat(l(_(.24,.12,.24,.05),Z(),t*.78,-1.1,.05)))]],["Dreads",n=>[l(_(1.42,.42,1.34,.16),n,0,.5,-.03),...Array.from({length:15},(t,e)=>{let i=.75+e/14*(G*2-1.5);return l(_(.2,1.15+e%3*.2,.2,.09),e%5===2?Z().clone():n,Math.sin(i)*.72,-.1-e%3*.08,Math.cos(i)*.66,0,0,Math.sin(i)*.1)})]],["Black power",n=>[l(it(1.02,14),n,0,.52,-.3)]],["Franja lateral",n=>[l(_(1.42,.42,1.34,.16),n,0,.52,-.03),l(_(.95,.34,.2,.1),n,-.24,.4,.6,0,0,.28),l(_(1.44,1,.34,.14),n,0,.08,-.54),...[-1,1].map(t=>l(_(.18,.85,.74,.08),n,t*.69,.1,-.2))]],["Coque de samurai",n=>[l(_(1.4,.36,1.3,.14),n,0,.5,-.04),l(_(1.4,.6,.26,.1),n,0,.26,-.54),l(it(.3),n,0,.86,-.35),l(_(.36,.12,.36,.05),"#c5351f",0,.7,-.35)]],["Espetado",n=>Array.from({length:16},(t,e)=>{let i=e*2.4,s=e<5?.28:.56;return l(xt(.26,.62,5),n,Math.sin(i)*s,.72-(e>10?.2:0),Math.cos(i)*s-.12,Math.cos(i)*.75-.15,0,-Math.sin(i)*.75)}).concat(l(_(1.38,.4,1.28,.14),n,0,.44,-.04))],["Cachos longos",n=>[l(_(1.42,.4,1.34,.18),n,0,.5,-.04),...Array.from({length:8},(t,e)=>{let i=e/8*G*2;return l(it(.26,8),n,Math.sin(i)*.44,.72,Math.cos(i)*.4-.05)}),...[.35,.02,-.31,-.64,-.97].flatMap((t,e)=>Array.from({length:9},(i,s)=>{let r=1.12+(s+e%2*.5)/9*(G*2-2.24)+(e%2?0:.06),a=.7+e*.05;return l(it(.27-(e>3)*.04,8),n,Math.sin(r)*a,t,Math.cos(r)*(a-.06)-.08)})),...[-1,1].map(t=>l(it(.2,8),n,t*.56,.5,.5))]]],ec=[["Sem barba",()=>[]],["Cavanhaque",n=>[l(_(.4,.34,.16,.07),n,0,-.55,.6)]],["Bigode",n=>[-1,1].map(t=>l(_(.36,.13,.12,.05),n,t*.18,-.2,.64,0,0,t*-.22))],["Bigode curvado e cavanhaque",n=>[...[-1,1].flatMap(t=>[l(_(.36,.11,.12,.05),n,t*.18,-.2,.64,0,0,t*-.16),l(_(.2,.09,.1,.04),n,t*.42,-.17,.62,0,0,t*.9)]),l(xt(.17,.42,6),n,0,-.62,.6,G)]],["Barba cheia",n=>[l(_(1.36,.55,.5,.16),n,0,-.52,.42),l(_(.9,.42,.4,.16),n,0,-.84,.42),...[-1,1].map(t=>l(_(.36,.13,.14,.05),n,t*.18,-.2,.66,0,0,t*-.2)),...[-1,1].map(t=>l(_(.14,.6,.4,.06),n,t*.66,-.22,.2))]],["Barba tran\xE7ada",n=>[l(_(1.36,.5,.5,.16),n,0,-.54,.42),...[-1,1].map(t=>l(_(.36,.13,.14,.05),n,t*.18,-.2,.66,0,0,t*-.2)),...[-.34,0,.34].flatMap(t=>[l(_(.24,.6,.24,.1),n,t,-1,.52),l(_(.22,.1,.24,.04),Z(),t,-1.24,.54)])]],["Barba de polvo",n=>[l(_(1.36,.46,.5,.16),n,0,-.52,.42),...[-.5,-.25,0,.25,.5].map((t,e)=>zt(wt(l(N(.12,.09,.5,8),n,0,-.2,0),l(N(.09,.03,.45,8),n,0,-.62,.09,-.45)),t,-.7,.5,0,0,t*.5))]],["Por fazer",n=>[l(_(1.33,.5,1,.12),Ut(n.color?`#${n.color.getHexString()}`:"#000",{transparent:!0,opacity:.38}),0,-.38,.13)]],["Barba curta desenhada",n=>[l(_(1.33,.3,.66,.14),n,0,-.52,.3),l(_(.44,.2,.12,.05),n,0,-.44,.6),...[-1,1].flatMap(t=>[l(_(.1,.6,.4,.05),n,t*.63,-.16,.28),l(_(.34,.12,.1,.05),n,t*.17,-.13,.645,0,0,t*-.14),l(_(.08,.3,.08,.03),n,t*.38,-.28,.61)])]]],Tu=(n,t,e)=>{n.fillStyle=n.strokeStyle="#1b0f0c",n.lineCap="round",n.lineWidth=9;let i=(c,h)=>{n.fillStyle="#fffdf8",n.beginPath(),n.ellipse(e,118,c+6,h,0,0,7),n.fill(),n.fillStyle="#6b3f22",n.beginPath(),n.arc(e,119,c-1,0,7),n.fill(),n.fillStyle="#1b0f0c",n.beginPath(),n.arc(e,119,c*.52,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(e+4,113,3.4,0,7),n.fill(),n.fillStyle="#1b0f0c",n.lineWidth=5,n.beginPath(),n.ellipse(e,118,c+6,h,0,G*1.06,G*1.94),n.stroke(),n.lineWidth=7},s=e<128?1:-1,r=(...c)=>{n.beginPath(),n.moveTo(c[0],c[1]);for(let h=2;h<c.length;h+=2)n.lineTo(c[h],c[h+1]);n.stroke()},a=c=>{n.fillStyle="#fffdf8",n.beginPath(),n.ellipse(e,117,19,16,0,0,7),n.fill(),n.fillStyle=c,n.beginPath(),n.arc(e,117,12,0,7),n.fill(),n.fillStyle="#1b0f0c",n.beginPath(),n.arc(e,117,6,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(e+4,112,3.5,0,7),n.fill(),r(e-18,90,e+17,88)},o=c=>{n.fillStyle=c,n.beginPath();for(let h=0;h<10;h++){let u=h*G/5,f=h%2?9:22;n[h?"lineTo":"moveTo"](e+Math.sin(u)*f,116-Math.cos(u)*f)}n.fill()};[()=>{i(12,16),r(e-16,86,e+16,86)},()=>{n.beginPath(),n.arc(e,124,15,G*1.05,G*1.95),n.stroke()},()=>{i(12,14),r(e-20*s,84,e+16*s,98)},()=>{n.fillStyle="#fff",n.beginPath(),n.arc(e,116,22,0,7),n.fill(),n.fillStyle="#1b0f0c",n.beginPath(),n.arc(e,118,11,0,7),n.fill(),r(e-18,76,e+18,76)},()=>{r(e-15,118,e+15,118),r(e-16,92,e+16,92)},()=>{i(13,17),r(e-22*s,104,e-30*s,96),r(e-20*s,110,e-32*s,107),r(e-14,84,e+14,82)},()=>{n.fillStyle="#fff",n.beginPath(),n.ellipse(e,116,19,14,0,0,7),n.fill(),n.fillStyle="#1f8f84",n.beginPath(),n.arc(e,116,11,0,7),n.fill(),n.fillStyle="#1b0f0c",n.beginPath(),n.arc(e,116,5,0,7),n.fill(),r(e-20,92,e+18,90)},()=>{n.fillStyle="#ffcf5c",n.shadowColor="#ffcf5c",n.shadowBlur=18,n.beginPath(),n.ellipse(e,116,16,10,s*.25,0,7),n.fill(),n.shadowBlur=0,r(e-20*s,92,e+18*s,104)},()=>{n.beginPath(),n.ellipse(e,118,13,18,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(e+5,110,5.5,0,7),n.fill(),n.lineWidth=12,n.beginPath(),n.moveTo(e-23*s,84),n.quadraticCurveTo(e+2*s,74,e+21*s,90),n.stroke()},()=>{s>0?(i(12,16),r(e-16,86,e+16,86)):(r(e-15,122,e,114,e+15,122),r(e-16,94,e+16,98))},()=>{i(13,16),n.fillStyle=n.canvas.dataset.p,n.fillRect(e-22,98,44,17),n.lineWidth=7,r(e-19,115,e+19,115)},()=>a("#2476a0"),()=>{n.fillStyle="#d9d04a",n.beginPath(),n.ellipse(e,116,19,15,0,0,7),n.fill(),n.fillStyle="#1b0f0c",n.beginPath(),n.ellipse(e,116,4.5,13,0,0,7),n.fill(),r(e-19,94,e+18,92)},()=>o("#e8a91e"),()=>{n.fillStyle="#d2281c",n.beginPath(),n.moveTo(e,136),n.bezierCurveTo(e-38,112,e-16,92,e,107),n.bezierCurveTo(e+16,92,e+38,112,e,136),n.fill()},()=>{r(e-12,106,e+12,130),r(e+12,106,e-12,130)},()=>a(s>0?"#1f8f84":"#a5652b"),()=>{i(13,17),r(e-18*s,94,e+14*s,82),n.fillStyle="#7fd0ee",n.beginPath(),n.ellipse(e,152,7,12,0,0,7),n.fill()},()=>{i(12,9),r(e-19,104,e+19,104),r(e-16,88+s*4,e+16,88-s*4)}][t]()},Ou=["Atento","Sorridente","Bravo","Espantado","Sereno","C\xEDlios longos","Verde-mar","Amaldi\xE7oado","Confiante"].map(n=>[n]),U1=(n,t)=>{n.strokeStyle="#1b0f0c",n.lineWidth=8,n.lineCap="round";let e=(i,s,r,a,o)=>{n.beginPath(),n.arc(i,s,r,a,o),n.stroke()};[()=>e(128,158,28,.35,G-.35),()=>{n.beginPath(),n.moveTo(106,178),n.lineTo(150,178),n.stroke()},()=>{n.fillStyle="#5a1512",n.beginPath(),n.moveTo(94,166),n.lineTo(162,166),n.quadraticCurveTo(156,206,128,206),n.quadraticCurveTo(100,206,94,166),n.fill(),n.fillStyle="#fff",n.fillRect(102,166,52,11),n.fillStyle="#f2b632",n.fillRect(132,166,12,11)},()=>{n.beginPath(),n.moveTo(104,180),n.quadraticCurveTo(136,190,156,166),n.stroke()},()=>e(128,204,24,G+.4,-.4),()=>{n.fillStyle="#fff",n.strokeRect(98,166,60,20),n.fillRect(98,166,60,20),n.lineWidth=4;for(let i=1;i<5;i++)n.beginPath(),n.moveTo(98+i*12,166),n.lineTo(98+i*12,186),n.stroke()},()=>{n.fillStyle="#5a1512",n.beginPath(),n.ellipse(128,182,13,17,0,0,7),n.fill()},()=>{e(128,152,28,.45,G-.45),n.fillStyle="#d6455a",n.beginPath(),n.ellipse(142,186,10,13,.2,0,7),n.fill()},()=>{n.fillStyle="#fff",n.lineWidth=6,n.beginPath(),n.moveTo(94,164),n.quadraticCurveTo(128,176,162,164),n.quadraticCurveTo(156,200,128,200),n.quadraticCurveTo(100,200,94,164),n.closePath(),n.fill(),n.stroke()},()=>{n.fillStyle="#c5351f",n.beginPath(),n.ellipse(128,172,11,14,0,0,7),n.fill(),n.lineWidth=4,n.beginPath(),n.moveTo(119,172),n.lineTo(137,172),n.stroke()},()=>{n.fillStyle="#fff",n.beginPath(),n.moveTo(94,162),n.lineTo(162,162),n.quadraticCurveTo(154,194,128,194),n.quadraticCurveTo(102,194,94,162),n.fill(),n.stroke(),n.fillStyle="#1b0f0c",n.fillRect(130,162,14,20)},()=>{e(128,152,32,.35,G-.35),n.fillStyle="#fff";for(let i of[-1,1])n.beginPath(),n.moveTo(128+i*20,174),n.lineTo(128+i*8,180),n.lineTo(128+i*15,196),n.fill()},()=>{n.lineWidth=6,n.beginPath(),n.moveTo(98,176);for(let i=1;i<7;i++)n.lineTo(98+i*10,i%2?168:182);n.stroke()},()=>{n.fillStyle="#1b0f0c",n.beginPath(),n.arc(128,174,9,0,7),n.fill()},()=>{n.beginPath(),n.moveTo(102,176),n.quadraticCurveTo(136,190,158,160),n.stroke()},()=>{n.fillStyle="#fff",n.fillRect(100,164,56,20),n.strokeRect(100,164,56,20),n.fillStyle="#f2b632",n.beginPath(),n.arc(128,180,16,0,7),n.fill(),n.fillStyle="#b87a1c",n.beginPath(),n.arc(128,180,8,0,7),n.fill()},()=>{n.fillStyle="#c0243c",n.beginPath(),n.moveTo(98,170),n.quadraticCurveTo(114,154,128,163),n.quadraticCurveTo(142,154,158,170),n.quadraticCurveTo(128,198,98,170),n.fill(),n.strokeStyle="#6e1020",n.lineWidth=4,n.beginPath(),n.moveTo(100,170),n.quadraticCurveTo(128,178,156,170),n.stroke()}][t]()},Fu=["Sorriso","Reta","Gargalhada com dente de ouro","De canto","Emburrada","Dentes cerrados","Espanto","L\xEDngua de fora","Sorris\xE3o"].map(n=>[n]),nc=[["Nada",()=>[]],["Tapa-olho",()=>[l(_(.4,.42,.08,.1),Ct,-.28,.08,.64),l(_(1.36,.08,1.26,.03),Ct,0,.27,0,0,0,-.18)]],["Cicatriz",()=>[l(_(.05,.62,.04,.02),"#b0402f",.3,.05,.62,0,0,.18),...[-.14,.02,.18].map(n=>l(_(.2,.04,.04,.02),"#b0402f",.3-n*.18,.05+n,.63,0,0,.18))]],["\xD3culos redondos",()=>[-1,1].map(n=>l(ee(.22,.035),Z(),n*.28,.07,.66)).concat(l(_(.16,.05,.05,.02),Z(),0,.1,.66))],["Mon\xF3culo",()=>[l(ee(.23,.04),Z(),.28,.07,.66),l(_(.03,.6,.03,.01),Z(),.5,-.25,.64)]],["Pintura de guerra",()=>[-1,1].flatMap(n=>[0,1].map(t=>l(_(.32,.07,.04,.02),t?"#efe4cb":"#c5351f",n*.42,-.12-t*.12,.61,0,0,n*.15)))],["M\xE1scara de caveira",()=>[l(_(1.1,.52,.14,.12),Rt,0,-.32,.6),...[-3,-2,-1,0,1,2,3].map(n=>l(_(.04,.24,.05,.01),Ct,n*.13,-.34,.67)),l(xt(.1,.16,3),Ct,0,-.08,.66)]],["Len\xE7o no rosto",()=>[l(_(1.38,.5,1.28,.1),"#7d1c0e",0,-.36,.02),l(xt(.5,.6,4),"#7d1c0e",0,-.72,.32,G,G/4)]],["Argola de ouro",()=>[-1,1].map(n=>l(ee(.13,.035),Z(),n*.72,-.26,.05,0,G/2))],["\xD3culos escuros",()=>[...[-1,1].map(n=>l(_(.46,.28,.08,.06),Ct,n*.28,.07,.64)),l(_(1.38,.07,1.2,.02),Ct,0,.17,.06)]],["Olho de vidro com engrenagem",()=>[l(N(.26,.26,.12,8),Ut("#b5792f",{metalness:.4,roughness:.4}),-.28,.07,.64,G/2),l(N(.17,.17,.14,14),Ut("#8fe0ee",{emissive:"#2476a0"}),-.28,.07,.66,G/2),l(_(1.36,.1,1.26,.03),Yt,0,.2,0,0,0,-.1)]],["\xD3culos de arma\xE7\xE3o preta",()=>[...[-1,1].flatMap(n=>[l(_(.46,.07,.07,.03),Ct,n*.3,.25,.67),l(_(.42,.06,.07,.03),Ct,n*.3,-.09,.67),...[-1,1].map(t=>l(_(.06,.36,.07,.03),Ct,n*.3+t*.215,.08,.67)),l(_(.05,.07,.8,.02),Ct,n*.66,.2,.28)]),l(_(.16,.07,.07,.03),Ct,0,.14,.67)]],["Mon\xF3culo de rubi",()=>[l(ee(.25,.05),Z(),.28,.08,.67),l(N(.21,.21,.03,18),Ut("#ff3b4e",{transparent:!0,opacity:.42,roughness:.1}),.28,.08,.67,G/2),l(_(.04,.65,.04,.01),Z(),.55,-.25,.62),l(it(.08,8),"#c5351f",.55,-.6,.62)]]];var _r=(n,t,e,i)=>En("plk"+n,.1,s=>{s.moveTo(-t,.1),s.quadraticCurveTo(-t*.55,e*.45,-t*.3,e*.95),s.quadraticCurveTo(0,e*1.12,t*.3,e*.95),s.quadraticCurveTo(t*.55,e*.45,t,.1),s.lineTo(t*.92,-.06),s.quadraticCurveTo(0,-.16,-t*.92,-.06)},.03),Da=(n,t)=>{let e=[];return[0,1,2].forEach(i=>{let s=i*G*2/3,r=wt(l(_r("t",1.24,.72),t,0,0,-.035),l(ve("plk2",()=>{let a=_r("t",1.24,.72).clone();return a.scale(.94,.9,1.25),a}),n,0,0,-.03));e.push(zt(r,Math.sin(s)*.66,.56,Math.cos(s)*.66-.05,.14*Math.cos(s)*0,s,0))}),[...e,l(N(.7,.74,.5,16),n,0,.72,-.05),l(it(.7),n,0,.9,-.05)]},Pn=(n=.8,t=.8,e=Z())=>zt(wt(l(En("esp",.05,i=>{i.moveTo(0,.26),i.bezierCurveTo(.36,-.02,.2,-.24,.04,-.12),i.lineTo(.1,-.26),i.lineTo(-.1,-.26),i.lineTo(-.04,-.12),i.bezierCurveTo(-.2,-.24,-.36,-.02,0,.26)}),e)),0,t,n),ui=(n,t,e=1)=>zt(wt(l(_(.34,.28,.1,.08),Rt,0,.05,0),l(_(.2,.14,.1,.04),Rt,0,-.12,0),l(it(.05,6),Ct,-.08,.05,.06),l(it(.05,6),Ct,.08,.05,.06)),0,t,n,0,0,0,e),za=[["Nada",()=>[]],["Len\xE7o amarrado",n=>[l(ve("lenco",()=>new Ui(1.52,.52,1.46,5,.24)),n,0,.55,0),l(_(1.55,.1,1.49,.05),n,0,.36,0),l(_(.24,.22,.22,.08),n,.62,.42,-.6),l(_(.2,.62,.1,.05),n,.74,.05,-.72,.25,0,.25),l(_(.2,.5,.1,.05),n,.55,.1,-.78,.3,0,-.15)]],["Tric\xF3rnio",n=>[...Da(n,Z())]],["Tric\xF3rnio com espada de ouro e len\xE7o",n=>[...Da(n,Z()),Pn(.77,.88),l(_(1.44,.22,1.36,.1),"#c5351f",0,.42,0),l(_(.22,.75,.1,.05),"#c5351f",.78,0,-.45,.15,0,.3)]],["Tric\xF3rnio com penas",n=>[...Da(n,Rt),...[0,1,2].map(t=>l(_(.16,.95,.34,.08),["#c5351f","#e8b12e","#1f8f84"][t],.62+t*.1,1.25-t*.05,-.1-t*.16,-.35-t*.15,0,-.35-t*.12))]],["Bic\xF3rnio com caveira",n=>[zt(wt(l(_r("b",1.5,1.05),Z(),0,0,-.03),l(ve("plkb",()=>{let t=_r("b",1.5,1.05).clone();return t.scale(.95,.92,1.3),t}),n,0,0,-.03)),0,.56,.5,-.08),zt(wt(l(_r("b",1.5,1.05),n)),0,.56,-.55,.08),l(_(1.5,.5,1.1,.2),n,0,.78,-.02),ui(.68,.98,1.35)]],["Cartola",n=>[l(N(.95,.95,.09,20),n,0,.6,0),l(N(.68,.62,.95,20),n,0,1.08,0),l(N(.67,.66,.18,20),"#c5351f",0,.74,0),zt(wt(l(_(.3,.42,.03,.02),Rt),Pn(0,0,Ut(Ct))),.42,.98,.52,0,.6,-.15,.8)]],["Gorro de marujo",n=>[l(N(.74,.76,.3,18),n,0,.62,0),l(N(.72,.74,.16,18),n,0,.84,0),l(N(.77,.77,.09,18),"#2d4394",0,.56,0)]],["Chap\xE9u de aba larga",n=>[l(N(1.25,1.3,.09,22),n,0,.58,0),l(N(.52,.7,.62,16),n,0,.9,0),l(N(.71,.73,.16,16),Ct,0,.7,0),l(_(.12,.5,.24,.05),Rt,.72,.98,0,-.3,0,-.3)]],["Coroa",n=>[l(N(.74,.72,.34,18),Z(),0,.68,0),...Array.from({length:8},(t,e)=>l(xt(.17,.42,4),Z(),Math.sin(e*G/4)*.66,1,Math.cos(e*G/4)*.66)),...Array.from({length:8},(t,e)=>l(it(.08,8),e%2?"#c5351f":"#2476a0",Math.sin(e*G/4)*.75,.68,Math.cos(e*G/4)*.75)),l(it(.6),n,0,.72,0)]],["Capacete com chifres",n=>[l(N(.74,.77,.3,16),Ft(),0,.56,0),l(it(.75),Ft(),0,.68,0),l(_(.18,.55,.1,.04),n,0,.34,.72),...[-1,1].flatMap(t=>[l(N(.13,.2,.45,8),Rt,t*.88,.82,0,0,0,t*-1.2),l(xt(.13,.6,8),Rt,t*1.18,1.16,0,0,0,t*-.25)])]],["Capuz",n=>[l(_(1.52,.42,1.5,.18),n,0,.62,-.08),l(_(1.52,1.45,.3,.14),n,0,-.02,-.68),...[-1,1].map(t=>l(_(.18,1.4,1.3,.08),n,t*.76,0,-.08)),l(_(1.4,.2,.2,.08),n,0,.58,.66),l(xt(.42,.6,4),n,0,.7,-.82,-1.9,G/4)]],["Tubar\xE3o",n=>[l(_(1.6,.6,1.6,.24),n,0,.66,.06),l(_(1.56,1.2,.3,.14),n,0,.1,-.66),l(xt(.34,.75,4),n,0,1.2,-.1,-.3),...[-3,-2,-1,0,1,2,3].map(t=>l(xt(.09,.2,4),"#fff",t*.2,.32,.8,G)),...[-1,1].map(t=>l(it(.1,8),Ct,t*.8,.72,.42))]],["Chap\xE9u da cozinha",n=>[l(N(.72,.7,.44,18),Rt,0,.7,0),...[0,1,2,3,4,5].map(t=>l(it(.42,10),"#fff6df",Math.sin(t*1.05)*.42,1.08,Math.cos(t*1.05)*.42)),l(N(.73,.72,.1,18),n,0,.54,0)]],["Polvo na cabe\xE7a",n=>[l(it(.72,14),n,0,.98,-.05),...Array.from({length:8},(t,e)=>{let i=e*G/4+.39;return zt(wt(l(N(.14,.11,.5,8),n,0,-.1,0,0,0,0),l(N(.1,.04,.4,8),n,0,-.44,.1,-.7)),Math.sin(i)*.74,.52,Math.cos(i)*.72,0,i)}),...[-1,1].flatMap(t=>[l(it(.14,8),"#fff",t*.25,1.05,.62),l(it(.07,8),Ct,t*.25,1.05,.74)])]],["Viseira de crupi\xEA",n=>[l(N(.72,.72,.2,18),n,0,.46,0),l(N(.95,1.05,.05,20),Ut("#3a8a4a",{transparent:!0,opacity:.75}),0,.42,.42)]],["Capacete de escafandro",n=>{let t=Ut("#b5792f",{metalness:.45,roughness:.35});return[l(ve("escaf",()=>new Pi(1.02,24,16,0,G*2,.74).rotateX(G/2)),new Ye({color:"#b5792f",metalness:.45,roughness:.35,side:ke}),0,.02,0),l(ee(.7,.1),t,0,.02,.74),...[-1,1].map(e=>l(N(.3,.3,.14,14),t,e*.98,.05,0,0,0,G/2)),l(N(.14,.18,.3,10),t,0,1.08,0)]}],["Navio na garrafa",n=>[l(_(1.44,.24,1.36,.1),n,0,.5,0),l(N(.42,.42,1.2,16),Ut("#bfe6ea",{transparent:!0,opacity:.35,roughness:.1}),0,1.06,0,0,0,G/2),l(N(.16,.2,.36,10),Ut("#bfe6ea",{transparent:!0,opacity:.45}),.75,1.06,0,0,0,G/2),l(N(.17,.17,.18,10),"#9c6a3b",.98,1.06,0,0,0,G/2),l(_(.6,.14,.22,.06),le,-.05,.88,0),l(_(.03,.4,.03,.01),Yt,-.05,1.1,0),l(_(.32,.26,.03,.02),Rt,-.05,1.14,.02)]],["Len\xE7o da caveira",n=>[l(ve("lenco",()=>new Ui(1.52,.52,1.46,5,.24)),n,0,.55,0),l(_(1.55,.1,1.49,.05),Z(),0,.36,0),ui(.76,.58,1.15),l(_(.22,.7,.1,.05),n,.72,.02,-.66,.25,0,.25)]],["Chap\xE9u do Capit\xE3o",n=>[...Da(n,Z()),ui(.8,.92,1.2),l(_(1.46,.16,1.38,.07),Z(),0,.4,0),...[0,1,2,3].map(t=>l(_(.2,1.25-t*.12,.38,.09),t%2?Z():"#fff6df",.66+t*.1,1.32-t*.07,-.08-t*.17,-.4-t*.16,0,-.32-t*.13))]]],Eu=(n,t)=>[l(_(1.9,.24,1.1,.1),n,0,.88,0),zt(wt(l(_(2,2.7,.12,.05),n,0,-1.3,0),t||[]),0,.95,-.6,.13)],ic=[["Nada",()=>[]],["Capa",n=>Eu(n,[l(_(2.02,.12,.14,.04),Z(),0,-2.62,0)])],["Capa rasgada",n=>[l(_(1.9,.24,1.1,.1),n,0,.88,0),zt(wt([-4,-3,-2,-1,0,1,2,3,4].map(t=>l(_(.24,[1.9,2.5,2.1,2.8,2.3,2.7,2,2.6,1.8][t+4],.1,.03),n,t*.22,-[1.9,2.5,2.1,2.8,2.3,2.7,2,2.6,1.8][t+4]/2,0))),0,.95,-.6,.13)]],["Capa da caveira",n=>Eu(n,[zt(ui(0,0,3),0,-1.25,-.1,0,G,0,3)])],["Mochila de mapas",n=>[l(_(1.2,1.25,.6,.14),Yt,0,.05,-.8),l(_(1.26,.42,.68,.1),n,0,.55,-.8),l(_(.2,.24,.08,.03),Z(),0,.36,-1.14),...[-.3,.05,.35].map((t,e)=>l(N(.12,.12,1.1,10),"#ead6a3",t,1.15,-.8,0,0,(e-1)*.16)),...[-1,1].map(t=>l(_(.18,1.2,.1,.04),Yt,t*.52,.32,.5))]],["Barril",n=>[l(N(.58,.58,1.4,16),le,0,.1,-1.05),l(N(.66,.66,.7,16),le,0,.1,-1.05),...[-.42,.42].map(t=>l(N(.64,.64,.12,16),Ft(),0,.1+t,-1.05)),l(N(.08,.08,.3,8),Z(),0,-.1,-1.75,G/2)]],["Ba\xFA do tesouro",n=>[l(_(1.5,.7,.8,.06),le,0,-.1,-.9),l(N(.4,.4,1.5,14),le,0,.25,-.9,0,0,G/2),l(_(.2,1,.86,.04),Z(),-.5,.02,-.9),l(_(.2,1,.86,.04),Z(),.5,.02,-.9),l(_(.28,.3,.1,.04),Z(),0,.15,-1.34)]],["Espadas cruzadas",n=>[-1,1].map(t=>zt(wt(l(_(.2,2.3,.06,.03),Ft(),0,-.1,0),l(_(.62,.12,.16,.04),Z(),0,1.1,0),l(_(.16,.42,.16,.06),n,0,1.36,0)),t*.1,.2,-.6-(t>0)*.08,0,0,t*.75))],["Asas de arraia",n=>[-1,1].map(t=>zt(wt(l(En("arr",.1,e=>{e.moveTo(0,.6),e.quadraticCurveTo(1.2,1.4,2.3,1.2),e.quadraticCurveTo(1.5,.3,1.3,-.6),e.quadraticCurveTo(.7,-.2,0,-.8)}),n)),t*.2,.2,-.62,0,t>0?-.35:G+.35,0)).concat(l(N(.07,.02,2,8),n,0,-1.3,-.75,.2))],["Casco de tartaruga",n=>[zt(wt(l(it(.95,12),n)),0,0,-.5,0,0,0),l(_(1.9,1.95,.18,.3),"#c9a25a",0,0,-.56),...[[0,.1],[0,.75],[0,-.6],[.6,.3],[-.6,.3],[.55,-.35],[-.55,-.35]].map(([t,e])=>l(N(.24,.24,.1,6),"#2c5a36",t,e,-.55-Math.sqrt(Math.max(0,.9-t*t-e*e))*.98,G/2))]],["Canh\xE3o",n=>[l(N(.3,.4,1.9,14),Ut("#33343c",{metalness:.4,roughness:.4}),0,.35,-.95,0,0,.9),l(N(.38,.38,.16,14),Z(),.72,.92,-.95,0,0,.9),l(_(1.4,.16,.2,.04),Yt,0,.2,-.6)]],["Bandeira",n=>[l(N(.06,.06,3.8,8),le,.45,1.1,-.62),l(_(1.5,1,.06,.03),n,1.24,2.4,-.62),zt(ui(0,0,1.6),1.24,2.4,-.58,0,0,0,1.6)]],["Capa do veterano",n=>[l(_(2,.3,1.16,.12),Z(),0,.88,0),zt(wt(l(_(2.1,2.75,.12,.05),n,0,-1.32,0),l(_(2.14,.2,.15,.05),Z(),0,-2.62,0),...[-1,1].map(t=>l(_(.12,2.6,.15,.04),Z(),t*1,-1.3,0)),zt(Pn(0,0),0,-1.25,-.1,0,G,0,2.6)),0,.95,-.6,.13)]],["Livro dos estudos",n=>[l(_(1.4,1.7,.5,.08),n,0,.05,-.8),l(_(1.28,1.6,.36,.04),"#f1e3bd",.08,.05,-.8),l(_(.16,1.74,.54,.04),Z(),-.62,.05,-.8),l(ee(.32,.05),Z(),0,.05,-1.08),...[0,1].map(t=>l(_(.1,.9,.06,.02),Z(),0,.05,-1.08,0,0,t*G/2)),...[-1,1].map(t=>l(_(.16,1.5,.1,.04),Yt,t*.5,.2,.5))]]],vr=[["Nada",()=>[]],["Sabre",n=>[l(_(.16,1.7,.06,.03),Ft(),0,1.05,0),l(_(.16,.5,.06,.03),Ft(),-.07,2,0,0,0,.3),l(_(.55,.12,.3,.05),Z(),0,.22,0),l(ee(.25,.04,G),Z(),0,0,0,0,0,-G/2),l(_(.15,.45,.15,.05),n,0,0,0)]],["Gancho",n=>[l(N(.24,.36,.42,12),Yt,0,.08,0),l(ee(.32,.075,G*1.35),Ft(),.12,.62,0,0,0,-.9)]],["Luneta",n=>[l(N(.13,.13,.6,12),n,0,.3,0),l(N(.18,.18,.6,12),Z(),0,.85,0),l(N(.22,.22,.2,12),Ct,0,1.2,0)]],["Lanterna",n=>[l(_(.5,.62,.5,.08),Ut("#ffe08a",{emissive:"#ffb52e",emissiveIntensity:1.1}),0,-.62,0),l(_(.62,.12,.62,.04),n,0,-.28,0),l(_(.62,.12,.62,.04),n,0,-.96,0),l(ee(.2,.04),n,0,-.1,0)]],["Par de ases",n=>[0,1].map(t=>zt(wt(l(_(.62,.88,.04,.02),"#fffaf0"),zt(Pn(.03,0,Ut(t?"#c5351f":Ct)),0,0,.03,0,0,t?G:0,.9)),-.2+t*.36,.62,t*.06,0,0,.22-t*.42))],["Ficha gigante",n=>[l(N(.62,.62,.18,24),n,0,.7,0,G/2),...Array.from({length:8},(t,e)=>l(_(.2,.14,.2,.02),"#fffaf0",Math.sin(e*G/4)*.56,.7+Math.cos(e*G/4)*.56,0,0,0,-e*G/4)),Pn(.1,.7)]],["Machado",n=>[l(N(.07,.07,2.1,8),le,0,.55,0),l(En("mach",.1,t=>{t.moveTo(0,.34),t.quadraticCurveTo(.4,.3,.75,.62),t.quadraticCurveTo(.98,0,.75,-.62),t.quadraticCurveTo(.4,-.3,0,-.34)}),Ft(),.02,1.25,-.05)]],["Adagas",n=>[l(_(.13,.85,.06,.03),Ft(),0,.62,0),l(xt(.09,.25,4),Ft(),0,1.16,0),l(_(.42,.09,.16,.04),n,0,.2,0),l(_(.13,.36,.13,.05),Yt,0,0,0)],n=>[l(_(.13,.85,.06,.03),Ft(),0,.62,0),l(xt(.09,.25,4),Ft(),0,1.16,0),l(_(.42,.09,.16,.04),n,0,.2,0),l(_(.13,.36,.13,.05),Yt,0,0,0)]],["Leme",n=>[l(ee(.7,.09),le,0,.95,0),l(N(.18,.18,.16,12),Z(),0,.95,0,G/2),...[0,1,2,3].map(t=>l(N(.055,.055,2.1,8),le,0,.95,0,0,0,t*G/4))]],["Mapa",n=>[l(_(1.05,.8,.04,.02),"#ead6a3",.1,.5,0),l(N(.08,.08,.84,8),"#c9a25a",-.42,.5,0),l(N(.08,.08,.84,8),"#c9a25a",.62,.5,0),...[0,1,2].map(t=>l(_(.12,.05,.05,.01),"#8a5530",-.2+t*.18,.35+t*.12,.01,0,0,.5)),l(_(.2,.05,.05,.01),"#c5351f",.38,.7,.01,0,0,.78),l(_(.2,.05,.05,.01),"#c5351f",.38,.7,.01,0,0,-.78)]],["\xC2ncora",n=>{let t=Ut("#4a5360",{metalness:.45,roughness:.4});return[l(N(.09,.09,1.8,10),t,0,.5,0),l(ee(.18,.06),t,0,1.55,0),l(_(.8,.13,.13,.04),t,0,1.18,0),l(ee(.68,.09,G),t,0,.28,0,0,0,G),...[-1,1].map(e=>l(xt(.2,.36,4),t,e*.7,.38,0))]}],["Peixe fresco",n=>[l(it(.34,10),"#7fb2c4",0,.85,0),l(xt(.32,1,8),"#7fb2c4",0,.32,0,G),l(xt(.3,.4,4),"#5d93a8",0,-.12,0),l(it(.06,6),Ct,.2,1,.22),l(_(.08,.4,.3,.03),"#e2742a",-.32,.75,0,0,0,.4)]],["Caneca",n=>[l(N(.3,.28,.66,14),le,0,.3,0),l(N(.32,.32,.09,14),Ft(),0,.5,0),l(ee(.18,.05),le,.36,.28,0),...[0,1,2,3].map(t=>l(it(.17,8),"#fffaf0",Math.sin(t*1.6)*.14,.67,Math.cos(t*1.6)*.14))]],["Tridente",n=>[l(N(.06,.06,2.8,8),Z(),0,.6,0),l(_(.86,.1,.12,.04),Z(),0,1.7,0),...[-.38,0,.38].map(t=>l(xt(.1,.72,6),Z(),t,2.05,0))]],["Ala\xFAde",n=>[zt(wt(l(it(.48,12),"#c9862f")),0,.2,0),l(N(.2,.2,.04,14),Ct,0,.25,.46,G/2),l(_(.16,1.3,.12,.04),Yt,0,1.2,.1),l(_(.3,.32,.12,.04),n,0,1.95,.05,-.4)]],["Cimitarra",n=>[l(En("cimi",.05,t=>{t.moveTo(-.12,.2),t.quadraticCurveTo(-.2,1.2,.22,2.35),t.quadraticCurveTo(.5,1.5,.3,.9),t.quadraticCurveTo(.2,.5,.16,.2)},.015),Ft(),0,0,-.02),l(_(.62,.13,.3,.05),Z(),0,.2,0),l(ee(.27,.05,G),Z(),.02,-.06,0,0,0,-G/2),l(_(.17,.5,.17,.05),n,0,-.06,0),l(it(.13,8),Z(),0,-.36,0)]],["B\xFAssola de ouro",n=>[l(N(.55,.55,.2,24),Z(),0,.62,0,G/2),l(N(.45,.45,.22,24),Rt,0,.62,.01,G/2),l(xt(.09,.36,4),"#c5351f",0,.79,.14),l(xt(.09,.36,4),Ct,0,.45,.14,0,0,G),l(N(.06,.06,.06,10),Z(),0,.62,.15,G/2),l(ee(.13,.04),Z(),0,1.26,0)]]],Ze=(n,t,e,i=.08)=>[-1,1].flatMap(s=>[l(it(i*1.5,8),"#fff",s*n,t,e),l(it(i,8),Ct,s*n,t,e+i*1)]),sc=[["Nenhum",()=>null],["Papagaio",n=>["o",wt(l(_(.42,.62,.42,.18),n,0,.32,0),l(_(.42,.4,.42,.16),n,0,.78,.02),l(xt(.13,.26,6),"#e8b12e",0,.74,.3,1.9),...Ze(.15,.84,.17,.05),...[-1,1].map(t=>l(_(.1,.5,.34,.05),"#2476a0",t*.25,.34,-.04,.2)),l(_(.2,.6,.1,.04),"#c5351f",0,-.05,-.25,.35))]],["Macaco",n=>["o",wt(l(_(.46,.5,.4,.16),"#6b3a1c",0,.25,0),l(_(.56,.46,.46,.18),"#6b3a1c",0,.7,.02),l(_(.4,.3,.1,.08),"#e3ab78",0,.66,.24),...Ze(.1,.74,.28,.035),...[-1,1].map(t=>l(it(.13,8),"#e3ab78",t*.32,.74,0)),l(_(.58,.14,.5,.06),n,0,.9,0),l(ee(.28,.05,G*1.3),"#6b3a1c",0,.2,-.38,0,G/2))]],["Caranguejo",n=>["c",wt(l(it(.42,12),n,0,.36,0),...[-1,1].flatMap(t=>[l(N(.03,.03,.3,6),n,t*.15,.76,.15),l(it(.08,8),Ct,t*.15,.93,.15),l(_(.12,.4,.12,.05),n,t*.5,.45,.25,0,0,t*-.8),l(it(.2,8),n,t*.72,.66,.3),l(xt(.12,.3,4),n,t*.72,.9,.3),...[-.2,0,.2].map(e=>l(_(.36,.07,.07,.02),n,t*.5,.16,e,0,0,t*-.6))]))]],["Polvo",n=>["c",wt(l(it(.46,12),n,0,.72,0),...Ze(.17,.74,.38,.06),...Array.from({length:8},(t,e)=>l(N(.12,.05,.55,8),n,Math.sin(e*G/4)*.38,.22,Math.cos(e*G/4)*.38,Math.cos(e*G/4)*-.8,0,Math.sin(e*G/4)*.8)))]],["Gato do por\xE3o",n=>["c",wt(l(_(.5,.48,.85,.16),n,0,.45,-.1),l(_(.56,.5,.5,.16),n,0,.85,.4),...[-1,1].flatMap(t=>[l(xt(.13,.26,4),n,t*.18,1.18,.4),...[-.35,.2].map(e=>l(_(.15,.3,.15,.05),n,t*.15,.14,e))]),...Ze(.13,.9,.62,.045),l(N(.06,.05,.7,8),n,0,.85,-.55,-.4),l(_(.12,.08,.06,.03),"#ef9db2",0,.78,.66))]],["Fantasminha",n=>["v",wt(l(it(.45,12),Ut("#dff6ff",{transparent:!0,opacity:.82,emissive:"#6fb8d6",emissiveIntensity:.35}),0,.6,0),l(N(.45,.38,.55,12),Ut("#dff6ff",{transparent:!0,opacity:.82,emissive:"#6fb8d6",emissiveIntensity:.35}),0,.3,0),...[-1,1].map(t=>l(it(.09,8),Ct,t*.16,.62,.4)),l(it(.07,8),Ct,0,.44,.42),l(_(.7,.14,.7,.05),n,0,.95,0))]],["Ba\xFA mordedor",n=>["c",wt(l(_(.95,.45,.7,.06),le,0,.25,0),zt(wt(l(N(.35,.35,.95,14),le,0,.05,.3,0,0,G/2),...[-.36,.36].map(t=>l(_(.1,.45,.74,.03),Z(),t,.12,.3)),...Ze(.2,.3,.62,.06),...[-3,-1,1,3].map(t=>l(xt(.06,.16,4),"#fff",t*.11,-.05,.62,G))),0,.62,-.3,-.45),...[-2,0,2].map(t=>l(xt(.06,.16,4),"#fff",t*.14,.54,.3)),l(_(.3,.06,.45,.03),"#d6455a",0,.48,.35,.2))]],["Tubar\xE3ozinho",n=>["v",zt(wt(l(it(.38,12),"#6f93a8",0,.5,.1),l(xt(.36,.9,10),"#6f93a8",0,.5,-.45,-G/2),l(xt(.16,.4,4),"#6f93a8",0,.92,0,-.3),l(xt(.2,.4,4),"#6f93a8",0,.62,-.9,-.5),...Ze(.22,.6,.36,.045),...[-2,-1,0,1,2].map(t=>l(xt(.045,.1,4),"#fff",t*.08,.36,.42,G)),l(_(.5,.1,.3,.04),n,0,.5,-.2)),0,0,0,0,.4)]],["Coruja navegadora",n=>["o",wt(l(_(.52,.7,.44,.2),"#8a6a44",0,.4,0),l(_(.36,.4,.1,.08),Rt,0,.3,.2),...[-1,1].flatMap(t=>[l(N(.15,.15,.08,12),Rt,t*.14,.6,.22,G/2),l(it(.07,8),Ct,t*.14,.6,.27),l(xt(.09,.2,4),"#8a6a44",t*.18,.82,0)]),l(xt(.06,.14,4),"#e8b12e",0,.5,.28,1.7),l(_(.56,.1,.48,.04),n,0,.76,0))]],["Arara",n=>["o",wt(l(_(.46,.8,.46,.2),"#cf2a1e",0,.4,0),l(_(.46,.46,.48,.2),"#cf2a1e",0,.95,.03),l(_(.3,.3,.1,.08),"#fff6df",0,.97,.24),l(xt(.14,.34,8),"#1d1519",0,.88,.36,2.2),...Ze(.16,1.03,.24,.045),...[-1,1].flatMap(t=>[l(_(.12,.42,.42,.06),"#f0b92e",t*.27,.55,-.06,.2),l(_(.12,.5,.36,.06),"#2464b4",t*.28,.22,-.14,.25)]),l(_(.22,.95,.1,.04),"#cf2a1e",0,-.35,-.28,.22),l(_(.12,1.1,.08,.03),"#2464b4",.1,-.42,-.32,.22))]],["Polvo dourado",n=>["c",wt(l(it(.48,14),Z(),0,.74,0),...Ze(.17,.76,.4,.06),...Array.from({length:8},(t,e)=>l(N(.12,.05,.55,8),Z(),Math.sin(e*G/4)*.38,.22,Math.cos(e*G/4)*.38,Math.cos(e*G/4)*-.8,0,Math.sin(e*G/4)*.8)),l(N(.26,.24,.16,10),n,0,1.22,0),...[0,1,2,3,4].map(t=>l(xt(.07,.18,4),n,Math.sin(t*1.257)*.2,1.36,Math.cos(t*1.257)*.2)))]]],Bu=[["De p\xE9"],["M\xE3o na cintura"],["Bra\xE7os erguidos"],["Aceno"],["Pronto para a luta"],["Capit\xE3o"],["Punho erguido"]],zu=[["Fino"],["M\xE9dio"],["Forte"]],Sn=(n,t=.9)=>Ut(n,{emissive:n,emissiveIntensity:t}),qa=(n,t=.45)=>Ut(n,{transparent:!0,opacity:t,roughness:.15}),Oe=(n,t)=>Array.from({length:n},(e,i)=>t(i,i/n*G*2)),Wt=n=>[-1,1].flatMap(n),ka=()=>ve("bone",()=>new Pi(.8,18,10,0,G*2,0,G/2)),Au=()=>ve("gema",()=>new hr(.2)),ku=()=>En("cor",.05,n=>{n.moveTo(0,-.24),n.bezierCurveTo(-.42,.04,-.2,.32,0,.12),n.bezierCurveTo(.2,.32,.42,.04,0,-.24)}),Vu=()=>En("concha",.08,n=>{n.moveTo(0,-.2),n.quadraticCurveTo(.4,.1,.2,.3),n.quadraticCurveTo(0,.4,-.2,.3),n.quadraticCurveTo(-.4,.1,0,-.2)}),D1=(n,t,e,i,s)=>Oe(t,(r,a)=>l(xt(.13,s,4),n,Math.sin(a)*e,i,Math.cos(a)*e)),wu=(n,t)=>zt(wt(l(ka(),n,0,.36,0),l(N(.8,.8,.12,20),n,0,.38,0),l(_(1.05,.09,.62,.04),n,0,.38,.98,.12),l(it(.08,8),n,0,1.14,0)),0,0,0,0,t?G:0),Cu=n=>[l(ka(),n,0,.36,0),l(N(.84,.84,.3,20),n,0,.44,0),...Oe(16,(t,e)=>l(_(.1,.28,.06,.03),n,Math.sin(e)*.85,.44,Math.cos(e)*.85,0,e))];za.push(["Bon\xE9",n=>[wu(n),Pn(.86,.7)],1],["Bon\xE9 para tr\xE1s",n=>[wu(n,1)],1],["Touca de l\xE3",n=>Cu(n),1],["Touca com pompom",n=>[...Cu(n),l(it(.26,12),Rt,0,1.28,0)],1],["Bandana na testa",n=>[l(_(1.46,.22,1.38,.08),n,0,.36,0),l(_(.16,.62,.08,.04),n,.3,.08,-.8,.3,0,.25),l(_(.16,.52,.08,.04),n,.12,.1,-.82,.3,0,-.12)]],["Bandana de n\xF3s",n=>[l(ve("lenco",()=>new Ui(1.52,.52,1.46,5,.24)),n,0,.55,0),...Wt(t=>[-1,1].map(e=>l(it(.17,8),n,t*.66,.62,e*.62)))],1],["Chap\xE9u-coco",n=>[l(N(1.02,1.02,.09,22),n,0,.52,0),l(ka(),n,0,.52,0),l(N(.8,.8,.13,20),Ct,0,.62,0)],1],["Chap\xE9u de palha",n=>[l(N(1.3,1.36,.1,24),"#e2bf6a",0,.52,0),l(ka(),"#e2bf6a",0,.54,0),l(N(.82,.82,.17,20),n,0,.64,0)],1],["Chap\xE9u de detetive",n=>[l(N(1.05,1.12,.08,22),n,0,.54,0),l(N(.6,.72,.58,18),n,0,.86,0),l(_(.2,.12,.8,.06),n,0,1.16,0),l(N(.735,.745,.14,18),Ct,0,.66,0)],1],["Quepe de almirante",n=>[l(N(.95,.76,.34,20),Rt,0,.78,0),l(N(.77,.77,.22,20),n,0,.54,0),l(_(1,.08,.5,.04),Ct,0,.46,.86,.25),l(N(.17,.17,.08,12),Z(),0,.76,.86,G/2-.3)],1],["Fez",n=>[l(N(.52,.66,.7,18),n,0,.84,0),l(N(.03,.03,.4,6),Z(),.3,1.22,0,0,0,1.3),l(N(.07,.04,.36,8),Z(),.52,1.02,0)],1],["Chap\xE9u de festa",n=>[l(xt(.52,1.15,16),n,0,1.12,0),l(it(.16,10),Z(),0,1.7,0),...Oe(9,(t,e)=>l(it(.07,6),["#e8b12e","#2476a0","#ef9db2"][t%3],Math.sin(e)*(.44-t%3*.1),.75+t%3*.24,Math.cos(e)*(.44-t%3*.1)))],1],["Fones de ouvido",n=>[l(ee(.86,.08,G),Ct,0,.12,0),...Wt(t=>[l(N(.32,.32,.2,16),n,t*.86,.02,0,0,0,G/2),l(N(.2,.2,.24,14),Z(),t*.88,.02,0,0,0,G/2)])]],["Aur\xE9ola",n=>[l(ee(.52,.08),Sn("#ffd96a",.8),0,1.35,0,G/2)]],["Chap\xE9u de mago",n=>[l(N(1.2,1.26,.09,22),n,0,.54,0),l(xt(.74,1,16),n,0,1.06,0),l(xt(.3,.62,12),n,.1,1.66,-.04,0,0,-.35),l(N(.74,.76,.14,18),Z(),0,.64,0)],1],["Abacaxi",n=>[l(N(.5,.68,.86,14),"#e8b12e",0,.94,0),...[0,1,2].flatMap(t=>Oe(9,(e,i)=>l(it(.07,6),"#b87a1c",Math.sin(i+t*.35)*(.68-t*.06),.68+t*.25,Math.cos(i+t*.35)*(.68-t*.06)))),...Oe(8,(t,e)=>l(xt(.13,.72,4),"#3a8a4a",Math.sin(e)*.22,1.6,Math.cos(e)*.22,Math.cos(e)*.5,0,-Math.sin(e)*.5))],1],["Elmo de cavaleiro",n=>[l(it(.82,18),Ft(),0,.5,0),l(_(1.5,.2,1.46,.08),Ft(),0,.3,0),l(_(.12,.5,.12,.04),Ft(),0,.02,.72),...[0,1,2,3,4].map(t=>l(_(.2,.5,.34,.08),n,0,1.42-Math.abs(t-1.5)*.1,.42-t*.26))],1],["Louros da vit\xF3ria",n=>Wt(t=>[0,1,2,3,4,5].map(e=>{let i=.35+e*.42;return l(it(.15,8),e%3===2?Z():"#4a9c55",t*Math.sin(i)*.8,.44+e*.035,Math.cos(i)*.76)}))],["Coroa de ossos",n=>[l(N(.74,.74,.2,18),Rt,0,.58,0),...D1(Ut(Rt),9,.7,.92,.55),zt(ui(0,0,1.1),0,.66,.76)],1],["Gaivota no ninho",n=>[l(ee(.5,.18),"#8a5a34",0,.72,0,G/2),l(it(.4,12),"#f6f1e4",0,.95,0),l(it(.25,10),"#f6f1e4",0,1.38,.2),l(xt(.08,.26,6),"#e2742a",0,1.36,.5,G/2),...Wt(t=>[l(it(.045,6),Ct,t*.1,1.44,.4),l(_(.12,.26,.56,.06),"#a9b2bb",t*.38,.98,-.06)])],1],["Orelhas de gato",n=>[l(ee(.8,.05,G),Ct,0,.2,0),...Wt(t=>[l(xt(.28,.5,4),n,t*.46,.98,0,0,0,t*-.3),l(xt(.16,.32,4),"#ef9db2",t*.45,.95,.1,0,0,t*-.3)])]]);tc.push(["Tran\xE7a \xFAnica",n=>[l(_(1.42,.42,1.34,.16),n,0,.5,-.03),l(_(1.4,.75,.3,.12),n,0,.18,-.54),...[0,1,2,3,4,5].map(t=>l(it(.24-t*.018,10),n,(t%2-.5)*.06,.05-t*.3,-.84-t*.02)),l(N(.14,.14,.12,10),"#c5351f",0,-1.68,-.96)]],["Topete",n=>[l(_(1.4,.36,1.3,.14),n,0,.48,-.05),l(_(1.38,.6,.28,.1),n,0,.22,-.54),...[0,1,2].map(t=>l(N(.34-t*.04,.34-t*.04,1.1-t*.16,14),n,0,.76+t*.1,.42-t*.22,0,0,G/2))]],["Chanel",n=>[l(_(1.44,.42,1.36,.17),n,0,.5,-.02),l(_(1.2,.26,.2,.08),n,0,.4,.6),l(_(1.48,1.05,.38,.16),n,0,.06,-.54),...Wt(t=>[l(_(.24,1.05,.92,.11),n,t*.71,.04,-.1)])]],["Mullet",n=>[l(_(1.4,.42,1.32,.15),n,0,.52,-.03),...[-2,-1,0,1,2].map(t=>l(xt(.16,.4,5),n,t*.24,.72,.42,.5)),l(_(1.3,1.3,.36,.16),n,0,-.18,-.62),...[-1,0,1].map(t=>l(xt(.24,.46,5),n,t*.4,-.95,-.64,G))]],["Lateral raspada",n=>[l(_(.9,.4,1.36,.16),n,-.22,.62,-.02),l(_(.3,.85,.7,.12),n,-.72,.2,.06),l(_(.8,1.05,.3,.12),n,-.26,.1,-.56),l(_(1.36,.5,1.22,.1),Ut("#"+n.color.getHexString(),{transparent:!0,opacity:.35}),0,.36,-.02)]],["Maria-chiquinha",n=>[l(_(1.42,.42,1.34,.16),n,0,.5,-.03),l(_(1.4,.6,.28,.1),n,0,.22,-.54),...Wt(t=>[l(it(.38,12),n,t*.94,.62,-.1),l(N(.15,.15,.12,10),"#ef9db2",t*.72,.56,-.1,0,0,G/2)])]],["Ondas do mar",n=>[l(_(1.42,.42,1.34,.18),n,0,.52,-.03),...[0,1,2,3,4].flatMap(t=>Oe(7,e=>{let i=1.15+(e+.5)/7*(G*2-2.3)+t%2*.14;return l(it(.28,8),n,Math.sin(i)*(.72+t%2*.07),.34-t*.36,Math.cos(i)*.66)})),l(Vu(),"#ef9db2",.62,.56,.42,0,.8)]]);Ou.push(...["Piscadinha","Sonolento","Azul do mar","Olhos de gato","Estrelas","Cora\xE7\xF5es","Nocauteado","Um de cada cor","Chor\xE3o","Desconfiado"].map(n=>[n]));Fu.push(...["Beijo","Dentinho faltando","Vampiro","Nervosa","Assobio","Sorriso maroto","Moeda nos dentes","Batom"].map(n=>[n]));ec.push(["Costeletas",n=>Wt(t=>[l(_(.12,.72,.42,.06),n,t*.64,-.14,.2),l(_(.12,.26,.5,.06),n,t*.62,-.42,.34)])],["Barba bifurcada",n=>[l(_(1.32,.42,.62,.15),n,0,-.52,.3),...Wt(t=>[l(xt(.24,.85,8),n,t*.24,-1,.44,G,0,t*-.12),l(N(.1,.1,.1,8),Z(),t*.29,-1.18,.45),l(_(.34,.13,.12,.05),n,t*.17,-.2,.64,0,0,t*-.2)])]],["Barba de capit\xE3o branca",n=>[l(_(1.38,.62,.72,.2),Rt,0,-.6,.28),l(_(.9,.5,.42,.18),Rt,0,-.98,.42),...Wt(t=>[l(_(.42,.18,.16,.07),Rt,t*.2,-.19,.65,0,0,t*-.16)])]],["Barba com contas",n=>[l(_(1.3,.5,.62,.16),n,0,-.55,.3),...[-2,-1,0,1,2].flatMap(t=>[l(N(.09,.06,.7-Math.abs(t)*.1,8),n,t*.2,-1,.5),l(it(.09,8),["#c5351f","#eeb02c","#1f8f84"][(t+2)%3],t*.2,-1.02,.55)])]],["Bigod\xE3o",n=>Wt(t=>[l(it(.2,10),n,t*.16,-.22,.66),l(it(.16,10),n,t*.36,-.26,.62),l(it(.1,8),n,t*.52,-.2,.58)])]);nc.push(["\xD3culos de aviador",()=>[...Wt(n=>[l(ee(.24,.06),Yt,n*.29,.1,.66),l(N(.22,.22,.05,16),qa("#8fc4d8",.55),n*.29,.1,.66,G/2)]),l(_(1.36,.14,1.28,.05),Yt,0,.12,-.04)]],["\xD3culos de cora\xE7\xE3o",()=>Wt(n=>[zt(wt(l(ku(),"#d6336c")),n*.29,.08,.64),l(_(.05,.06,.8,.02),"#d6336c",n*.66,.14,.28)]).concat(l(_(.14,.06,.06,.02),"#d6336c",0,.12,.67))],["Sardas",()=>Wt(n=>[[.2,-.08],[.32,-.12],[.42,-.06]].map(([t,e])=>l(it(.028,6),"#9a5a34",n*t,e,.635)))],["Curativo",()=>[l(_(.42,.15,.05,.03),"#e9c79c",.32,-.12,.64,0,0,.35),l(_(.14,.15,.06,.02),"#d9ab78",.32,-.12,.65,0,0,.35)]],["M\xE1scara de baile",()=>[l(_(1.12,.34,.1,.12),"#663a94",0,.1,.63),...Wt(n=>[l(N(.13,.13,.03,14),Rt,n*.29,.1,.68,G/2),l(it(.06,8),Ct,n*.29,.1,.7),l(xt(.12,.36,4),Z(),n*.6,.34,.58,0,0,n*-.5)]),l(it(.08,8),"#c5351f",0,.24,.69)]],["Nariz de palha\xE7o",()=>[l(it(.17,12),"#d2281c",0,-.06,.78)]],["L\xE1grima de ouro",()=>[l(it(.065,8),Z(),.3,-.13,.64),l(xt(.05,.14,8),Z(),.3,-.04,.64)]]);var Ru=(n=Ft())=>l(_(.06,1.5,.05,.02),n,0,.02,.5);Kl.push(["Camiseta",(n,t)=>({t:["liso",n],mg:["liso",n],curta:1,p:[l(_(1.72,.12,.97,.04),n,0,-.8,0)]})],["Camiseta da Elite",(n,t)=>({t:["liso",n],mg:["liso",n],curta:1,fr:(e,i,s)=>{e.save(),e.translate(i/2,s*.44),e.fillStyle="#17181f",e.beginPath(),e.arc(0,8,72,0,7),e.fill(),e.strokeStyle="#eeb02c",e.lineWidth=8,e.stroke(),e.fillStyle="#f3e7c8",e.beginPath(),e.arc(0,-8,44,0,7),e.fill(),e.fillRect(-24,20,48,32),e.fillStyle="#17181f";for(let r of[-1,1])e.beginPath(),e.arc(r*17,-6,12,0,7),e.fill();e.fillRect(-9,34,5,18),e.fillRect(5,34,5,18),e.restore()},p:[]})],["Moletom com capuz",(n,t)=>({t:["liso",n],mg:["liso",n],pu:n,p:[l(_(1.35,.42,.5,.18),n,0,.95,-.42),l(_(1.05,.5,.12,.08),n,0,-.4,.5),...Wt(e=>[l(N(.03,.03,.5,6),Rt,e*.18,.55,.53)]),l(_(1.78,.18,1.02,.07),n,0,-.78,0)]})],["Jaqueta de aviador",(n,t)=>({t:["liso",Rt],ld:n,mg:["liso",n],pu:Yt,p:[...Fi(n,Rt),...Oe(12,(e,i)=>l(it(.17,8),Rt,Math.sin(i)*.66,.92,Math.cos(i)*.46)),l(_(1.8,.2,1.04,.07),Yt,0,-.76,0),Ru()]})],["Quimono",(n,t)=>({t:["liso",n],mg:["liso",n],pu:t,p:[l(_(.2,1.2,.08,.03),t,.24,.42,.5,0,0,-.42),l(_(.2,1.2,.08,.03),t,-.24,.42,.52,0,0,.42),l(_(1.82,.42,1.08,.08),t,0,-.55,0),...Rn(n,t,.8,.08)]})],["Uniforme de crupi\xEA",(n,t)=>({t:["liso",Rt],mg:["liso",Rt],pu:Ct,p:[...Wt(e=>[l(_(.58,1.5,.1,.04),Ct,e*.58,-.02,.48)]),l(_(1.76,1.5,.1,.04),Ct,0,-.02,-.48),...hi(0,3),zt(Pn(0,0,Ut("#c5351f")),.55,.3,.55,0,0,G,.6),...Ne(Ct)]})],["Farda de almirante",(n,t)=>({t:["liso",n],mg:["liso",n],pu:Z(),p:[...Yl(),...Ni(n,.24),...hi(-.26),...hi(.26),l(_(.3,1.95,.08,.04),t,0,.05,.5,0,0,.72),...[-.5,-.3,-.1].map((e,i)=>l(N(.1,.1,.05,10),["#c5351f","#eeb02c","#2476a0"][i],e-.1,.36,.55,G/2)),...Ne(Rt)]})],["Colete salva-vidas",(n,t)=>({t:["lis",t,t],mg:["lis",t,t],p:[...Wt(e=>[0,1,2].map(i=>l(_(.66,.42,.3,.13),n,e*.42,.5-i*.44,.5))),...[0,1,2].map(e=>l(_(1.6,.42,.26,.12),n,0,.5-e*.44,-.5)),l(_(1.86,.12,1.3,.04),Ct,0,-.2,.06)]})],["Poncho",(n,t)=>({t:["liso",t],mg:["liso",t],p:[l(N(.6,1.22,1.1,18),n,0,.42,0),l(N(1.17,1.24,.14,18),t,0,-.06,0),l(N(.62,.7,.18,18),t,0,.92,0)]})],["Esqueleto maldito",(n,t)=>({t:["liso","#17181f"],mg:["liso","#17181f"],p:[l(_(.16,1.5,.1,.05),Rt,0,.02,.5),...[0,1,2,3].flatMap(e=>Wt(i=>[l(_(.56-e*.06,.13,.1,.05),Rt,i*.38,.6-e*.28,.5,0,0,i*.16)])),l(_(.9,.26,.12,.1),Rt,0,-.72,.5)]})],["Armadura de ouro",(n,t)=>({t:["malha",n],mg:["malha",n],pu:Z(),p:[l(_(1.5,1.1,.22,.16),Z(),0,.28,.46),l(_(1.5,1.1,.16,.1),Z(),0,.28,-.48),...Wt(e=>[l(it(.54,14),Z(),e*1.15,.72,0),l(xt(.16,.4,6),Z(),e*1.35,1.2,0,0,0,e*-.5)]),l(it(.17,10),"#c5351f",0,.36,.6),...Ne(t)]})],["Traje de mergulho",(n,t)=>({t:["liso",Ct],mg:["liso",Ct],pu:n,p:[l(_(.3,1.7,.06,.02),n,-.6,0,.48),l(_(.3,1.7,.06,.02),n,.6,0,.48),Ru(),...Ne(n,Ft())]})],["Su\xE9ter de tran\xE7as",(n,t)=>({t:["liso",n],mg:["liso",n],pu:n,p:[...[-.45,0,.45].flatMap(e=>[0,1,2,3,4].map(i=>l(it(.13,8),n,e+(i%2-.5)*.08,.6-i*.28,.47))),l(N(.52,.58,.26,18),n,0,.96,0),l(_(1.8,.22,1.04,.08),n,0,-.76,0)]})],["Smoking dourado",(n,t)=>({t:["liso",Rt],mg:["liso",Z()],pu:Ct,p:[...Fi(Z(),Ut(Ct)),...Rn(Z(),null,.5,.04),...Wt(e=>[l(xt(.16,.3,4),Ct,e*.2,.74,.55,0,0,e*G/2)]),...hi(0,3,Ut(Ct))]})]);jl.push(["Cal\xE7a larga de marujo",{larga:1}],["Bermuda florida",{curta:1,tec:"flor"}],["Cal\xE7a xadrez",{tec:"xad"}],["Cal\xE7a de naipes",{tec:"naipe"}],["Cal\xE7a camuflada",{tec:"camu"}],["Cal\xE7a de escamas",{tec:"esc"}],["Cal\xE7a cargo",{cargo:1}],["Armadura de pernas",{placa:1}],["Cal\xE7a com correntes",{corr:1}],["Pernas de esqueleto",{osso:1}]);var Di=(n,t=.36,e=1.2)=>l(_(.9,t,e,.14),n,0,t/2,.13);Ql.push(["T\xEAnis",(n,t)=>[Di(t,.42),l(_(.96,.14,1.28,.05),"#fffaf0",0,.07,.14),...[0,1,2].map(e=>l(_(.4,.05,.07,.02),"#fffaf0",0,.42-e*.02,.3+e*.14)),l(_(.86,.3,.86,.1),t,0,.5,-.02)]],["T\xEAnis de cano alto",(n,t)=>[Di(t,.42),l(_(.96,.14,1.28,.05),"#fffaf0",0,.07,.14),l(_(.9,.72,.92,.12),t,0,.7,0),l(N(.16,.16,.06,12),"#fffaf0",.46,.72,0,0,0,G/2)]],["Chinelo",(n,t)=>[l(_(.92,.12,1.28,.06),t,0,.06,.13),l(_(.78,.26,1.08,.12),n,0,.25,.13),...Wt(e=>[l(_(.1,.1,.6,.04),t,e*.2,.4,.4,0,e*.4)])]],["Galocha",(n,t)=>[Di(t,.42),l(_(.92,1.1,.96,.14),t,0,.6,0),l(_(1,.14,1.04,.06),Rt,0,1.14,0)]],["Bota de cavaleiro",(n,t)=>[Di(Ft(),.4),l(_(.92,1,.96,.12),Ft(),0,.62,0),l(_(.98,.12,1.02,.04),Z(),0,1.12,0),...[0,1,2].map(e=>l(_(.94,.05,.3,.02),Ct,0,.42,.25+e*.18))]],["Pata de monstro",(n,t)=>[l(_(1,.46,1.2,.2),t,0,.24,.13),...[-.3,0,.3].flatMap(e=>[l(it(.2,8),t,e,.2,.72),l(xt(.08,.22,6),Rt,e,.16,.94,G/2)])]],["Nadadeira",(n,t)=>[l(_(.86,.32,.9,.12),t,0,.2,0),l(_(1.05,.1,1.1,.04),t,0,.08,.75),...[-.3,0,.3].map(e=>l(_(.07,.07,1,.03),t,e,.15,.75))]],["Patins",(n,t)=>[Di(t,.4),l(_(.9,.7,.94,.12),t,0,.62,0),...[-.3,.1,.5].map(e=>l(N(.15,.15,.16,12),"#fffaf0",0,.06,e,0,0,G/2))]],["Bota com asas",(n,t)=>[Di(t,.4),l(_(.9,.8,.94,.12),t,0,.62,0),...Wt(e=>[0,1,2].map(i=>l(_(.08,.18,.5-i*.1,.05),"#fffaf0",e*.5,.9-i*.18,-.24-i*.04,.5)))]],["Bota do tesouro",(n,t)=>[Di(Z(),.4),l(_(.92,.9,.96,.12),t,0,.62,0),l(_(1.02,.18,1.06,.06),Z(),0,1.04,0),l(it(.14,8),"#c5351f",0,.62,.5)]]);var Pu=(n,t,e,i,s,r)=>l(_(.34,1.1,.1,.08),n,t,e,i,0,0,s*r);ic.push(["Mochila escolar",n=>[l(_(1.15,1.4,.56,.2),n,0,0,-.78),l(_(.8,.55,.24,.1),n,0,-.3,-1.12),l(_(.5,.06,.08,.02),Z(),0,-.1,-1.25),...Wt(t=>[l(_(.18,1.2,.1,.04),n,t*.52,.32,.5)])]],["Asas de anjo",n=>Wt(t=>[0,1,2,3,4].map(e=>Pu("#fffaf0",t*(.45+e*.32),.75-e*.13,-.64-e*.02,t,-.5-e*.16)))],["Asas de morcego",n=>Wt(t=>[zt(wt(l(En("mor",.08,e=>{e.moveTo(0,.4),e.lineTo(1.1,1.3),e.lineTo(2.1,.5),e.quadraticCurveTo(1.6,.4,1.5,-.3),e.quadraticCurveTo(1.1,.1,.85,-.6),e.quadraticCurveTo(.5,-.1,0,-.5)}),n)),t*.12,.2,-.62,0,t>0?-.25:G+.25,0)])],["Asas de papagaio",n=>Wt(t=>[0,1,2,3,4].map(e=>Pu(["#cf2a1e","#cf2a1e","#f0b92e","#2464b4","#2464b4"][e],t*(.45+e*.3),.7-e*.15,-.64-e*.02,t,-.4-e*.16)))],["Prancha de surfe",n=>[(()=>{let t=l(it(.62,16),n,.1,.5,-.75,0,0,.3);return t.scale.set(1,2.6,.16),t})(),l(_(.07,2.8,.24,.02),Rt,.1,.5,-.75,0,0,.3)]],["Viol\xE3o",n=>[zt(wt(l(N(.56,.56,.26,20),"#c9862f",0,-.45,0,G/2),l(N(.42,.42,.26,20),"#c9862f",0,.2,0,G/2),l(N(.17,.17,.28,14),Ct,0,0,0,G/2),l(_(.16,1.5,.12,.04),Yt,0,1.1,0),l(_(.32,.36,.12,.04),n,0,1.95,0)),0,.1,-.72,0,0,-.6)]],["Tanque de mergulho",n=>[...Wt(t=>[l(N(.28,.28,1.3,14),n,t*.32,0,-.8),l(it(.28,12),n,t*.32,.65,-.8),l(N(.08,.08,.2,8),Ft(),t*.32,.98,-.8)]),l(_(1.3,.14,.66,.04),Ct,0,.2,-.76)]],["Gaiola do papagaio",n=>[l(N(.6,.6,.1,16),Z(),0,-.55,-1.1),...Oe(10,(t,e)=>l(N(.03,.03,1.2,6),Z(),Math.sin(e)*.56,.05,-1.1+Math.cos(e)*.56)),l(xt(.62,.4,16),Z(),0,.84,-1.1),l(it(.26,10),n,0,-.1,-1.1),l(it(.17,8),n,0,.24,-1)]],["Rede de pesca",n=>[l(N(.06,.06,3,8),le,.2,.4,-.68,0,0,-.4),l(ee(.5,.05),Ft(),.95,2.05,-.68),l(xt(.46,.8,10),qa("#efe4cb",.55),1.15,1.75,-.72,G,0,-.4)]],["Escudo do navio",n=>[l(N(.95,.95,.16,24),n,0,.05,-.66,G/2),l(ee(.92,.09),Z(),0,.05,-.72),l(it(.24,10),Z(),0,.05,-.78),...Oe(8,(t,e)=>l(it(.07,6),Z(),Math.sin(e)*.66,.05+Math.cos(e)*.66,-.76))]],["Mochila a jato",n=>[...Wt(t=>[l(N(.3,.34,1.2,14),n,t*.36,.05,-.82),l(xt(.3,.4,14),Z(),t*.36,.84,-.82),l(xt(.24,.6,10),Sn("#ff8a2a"),t*.36,-.86,-.82,G)]),l(_(.6,.5,.4,.08),Ft(),0,.1,-.76)]],["Bandeira do Jolly",n=>[l(N(.06,.06,3.8,8),le,-.45,1.1,-.62),l(_(1.5,1,.06,.03),Ct,-1.24,2.4,-.62),zt(ui(0,0,1.6),-1.24,2.44,-.58,0,0,0,1.6)]]);var Lu=(n,t)=>[l(N(.26,.26,.62,14),n,0,.25,0),l(N(.1,.24,.24,14),n,0,.68,0),l(N(.09,.09,.24,10),n,0,.88,0),l(N(.1,.1,.1,10),"#9c6a3b",0,1.03,0),...t||[]];vr.push(["Pistola antiga",n=>[l(_(.16,.5,.2,.06),le,0,.05,0,.2),l(N(.08,.1,1,12),Ft(),0,.36,.46,G/2),l(_(.18,.18,.7,.05),le,0,.26,.3),l(N(.12,.12,.08,12),Z(),0,.36,.95,G/2)]],["Garrafa com mensagem",n=>Lu(qa("#8fd0b4",.5),[l(N(.11,.11,.5,8),"#ead6a3",0,.28,0,0,0,.2)])],["Garrafa de suco",n=>Lu(n,[l(N(.27,.27,.26,14),Rt,0,.22,0)])],["Espada de fogo",n=>[l(_(.2,1.7,.08,.03),Sn("#ff7a1f",.8),0,1.05,0),...[0,1,2,3].map(t=>l(xt(.12,.4,6),Sn("#ffc23a"),(t%2-.5)*.22,.6+t*.38,0,0,0,(t%2-.5)*-.5)),l(_(.6,.13,.26,.05),Z(),0,.2,0),l(_(.15,.45,.15,.05),n,0,0,0)]],["Espada de gelo",n=>[l(_(.22,1.7,.08,.03),Ut("#aee4f5",{transparent:!0,opacity:.85,roughness:.2}),0,1.05,0),l(xt(.14,.4,4),Ut("#d6f4fc"),0,2,0),l(_(.6,.13,.26,.05),Ft(),0,.2,0),l(_(.15,.45,.15,.05),n,0,0,0)]],["Florete",n=>[l(N(.025,.045,2.1,8),Ft(),0,1.25,0),l(ve("copo",()=>new Pi(.28,14,8,0,G*2,G/2,G/2)),Z(),0,.36,0),l(_(.12,.42,.12,.05),n,0,0,0)]],["Martelo de carpinteiro",n=>[l(N(.07,.07,1.3,8),le,0,.4,0),l(_(.8,.36,.4,.08),Ft(),0,1.1,0),l(_(.1,.4,.44,.04),n,0,1.1,0)]],["Cetro real",n=>[l(N(.07,.07,1.6,10),Z(),0,.5,0),l(it(.26,14),n,0,1.45,0),l(ee(.28,.05),Z(),0,1.45,0),l(xt(.1,.24,4),Z(),0,1.82,0)]],["Cajado do polvo",n=>[l(N(.08,.08,2.4,8),le,0,.5,0),l(it(.3,12),n,0,1.95,0),...Oe(6,(t,e)=>l(N(.09,.04,.5,8),n,Math.sin(e)*.24,1.62,Math.cos(e)*.24,Math.cos(e)*-.5,0,Math.sin(e)*.5)),...Wt(t=>[l(it(.05,6),Ct,t*.11,2,.27)])]],["Saco de moedas",n=>[l(it(.42,12),"#b58a52",0,.2,0),l(N(.16,.26,.24,10),"#b58a52",0,.62,0),l(N(.18,.18,.07,10),n,0,.56,0),...Oe(5,(t,e)=>l(N(.11,.11,.05,10),Z(),Math.sin(e)*.12,.78,Math.cos(e)*.12,.5,e))]],["Baralho",n=>[0,1,2,3,4].map(t=>zt(wt(l(_(.5,.74,.03,.02),"#fffaf0"),zt(Pn(.02,0,Ut(t%2?"#c5351f":Ct)),0,0,.02,0,0,t%2?G:0,.7)),(t-2)*.2,.62-Math.abs(t-2)*.05,t*.03,0,0,(2-t)*.2))],["Pilha de fichas",n=>[0,1,2,3,4,5].map(t=>l(N(.34,.34,.11,18),t%2?Rt:n,(t%3-1)*.02,.12+t*.12,0))],["Coco com canudo",n=>[l(it(.4,14),"#6b3f22",0,.32,0),l(N(.3,.3,.06,16),"#fffaf0",0,.66,0),l(N(.035,.035,.6,6),n,.12,.9,0,0,0,-.25),l(xt(.3,.16,10),"#ef9db2",-.18,.88,0)]],["Coxa de peru",n=>[l(N(.08,.08,.7,8),Rt,0,.2,0),...Wt(t=>[l(it(.1,8),Rt,t*.07,-.12,0)]),(()=>{let t=l(it(.36,14),"#b5662c",0,.82,0);return t.scale.y=1.3,t})()]],["Livro aberto",n=>[...Wt(t=>[l(_(.62,.8,.08,.03),n,t*.31,.5,0,0,t*-.3),l(_(.56,.72,.1,.03),"#fffaf0",t*.29,.5,.04,0,t*-.3)])]],["Pena de escrever",n=>[l(N(.03,.02,1.2,6),Rt,0,.6,0,0,0,.2),(()=>{let t=l(it(.2,12),n,-.13,1.02,0,0,0,.2);return t.scale.set(.8,2.6,.25),t})()]],["Microfone",n=>[l(N(.1,.07,.7,12),Ct,0,.2,0),l(it(.24,14),Ft(),0,.68,0),l(N(.13,.13,.08,12),n,0,.5,0)]],["Vela m\xE1gica",n=>[l(N(.14,.16,.8,12),Rt,0,.35,0),l(xt(.12,.4,10),Sn("#5fd0ff"),0,.98,0),l(N(.3,.24,.1,14),Z(),0,-.06,0)]],["Bomba",n=>[l(it(.42,14),"#24252e",0,.36,0),l(N(.13,.13,.16,10),"#24252e",0,.8,0),l(N(.03,.03,.3,6),Rt,.06,.98,0,0,0,-.4),l(it(.1,8),Sn("#ffb52e"),.14,1.14,0)]],["Escudo redondo",n=>[l(N(.78,.78,.12,22),n,0,.25,.2,G/2),l(ee(.75,.08),Ft(),0,.25,.24),l(it(.2,10),Z(),0,.25,.3)]]);var Gl=(n,...t)=>["c",wt(l(_(.52,.48,.86,.2),n,0,.46,-.1),l(_(.58,.52,.52,.18),n,0,.88,.4),...Wt(e=>[-.35,.2].map(i=>l(_(.17,.32,.17,.06),n,e*.16,.15,i))),...Ze(.14,.94,.64,.045),...t)];sc.push(["Cachorro do cais",n=>Gl("#b5793f",...Wt(t=>[l(_(.12,.4,.22,.06),"#7b4829",t*.33,.86,.36,0,0,t*.2)]),l(_(.3,.2,.22,.08),"#e3c08a",0,.76,.7),l(it(.07,8),Ct,0,.84,.82),l(N(.06,.05,.45,8),"#b5793f",0,.78,-.6,-.7),l(_(.6,.1,.5,.04),n,0,.64,.26))],["Tartaruga",n=>["c",wt(l(it(.52,14),n,0,.4,0),l(N(.55,.55,.1,18),"#c9a25a",0,.3,0),l(it(.22,12),"#7fae62",0,.48,.62),...Ze(.09,.55,.78,.035),...Wt(t=>[-.3,.3].map(e=>l(it(.15,8),"#7fae62",t*.42,.14,e))))]],["Pinguim",n=>["c",wt(l(it(.42,14),"#23252f",0,.5,0),l(it(.33,14),"#fffaf0",0,.46,.13),l(it(.32,14),"#23252f",0,1.02,0),...Ze(.12,1.08,.24,.045),l(xt(.09,.24,6),"#e2742a",0,1,.38,G/2),...Wt(t=>[l(_(.1,.5,.26,.05),"#23252f",t*.42,.55,0,0,0,t*.3),l(_(.2,.08,.3,.04),"#e2742a",t*.17,.06,.16)]),l(N(.3,.32,.12,14),n,0,.8,0))]],["Drag\xE3ozinho",n=>["v",wt(l(it(.36,12),n,0,.5,0),l(_(.46,.4,.5,.16),n,0,.95,.22),...Ze(.13,1.03,.46,.045),...Wt(t=>[l(xt(.07,.24,6),Rt,t*.15,1.24,.12),l(En("asa",.05,e=>{e.moveTo(0,0),e.lineTo(.7,.5),e.lineTo(.6,-.1),e.lineTo(.3,-.05)}),n,t*.2,.55,-.2,0,t>0?-.3:G+.3)]),l(xt(.16,.7,8),n,0,.32,-.42,-2),l(xt(.09,.26,8),Sn("#ff8a2a"),0,.86,.62,G/2))]],["Peixe no aqu\xE1rio",n=>["c",wt(l(it(.5,18),qa("#a9dcec",.35),0,.52,0),l(N(.3,.3,.08,16),Z(),0,1,0),l(it(.17,10),"#e2742a",0,.5,.05),l(xt(.13,.22,4),"#e2742a",-.22,.5,.05,0,0,-G/2),l(it(.03,6),Ct,.1,.55,.18),l(N(.36,.3,.12,14),n,0,.08,0))]],["Rato do por\xE3o",n=>["c",wt(l(it(.34,12),"#8d8f98",0,.34,-.05),l(xt(.22,.44,10),"#8d8f98",0,.36,.38,G/2),l(it(.05,6),"#ef9db2",0,.36,.6),...Ze(.1,.46,.36,.03),...Wt(t=>[l(N(.15,.15,.05,12),"#ef9db2",t*.2,.66,.16,G/2)]),l(N(.03,.02,.7,6),"#ef9db2",0,.2,-.62,-1.2),l(_(.42,.08,.4,.03),n,0,.56,-.05))]],["Lagosta",n=>["c",wt(l(_(.46,.36,.8,.16),n,0,.3,0),...[0,1,2].map(t=>l(_(.4-t*.07,.26,.22,.1),n,0,.28,-.5-t*.2)),...Ze(.13,.56,.36,.045),...Wt(t=>[l(N(.06,.06,.5,8),n,t*.38,.36,.42,1.1,0,t*-.5),l(it(.2,10),n,t*.55,.42,.72),l(xt(.09,.3,4),n,t*.55,.5,.96,1.2),l(N(.015,.015,.6,4),n,t*.14,.72,.5,.6,0,t*-.3)]))]],["Baiacu",n=>["v",wt(l(it(.42,14),"#e8c25a",0,.55,0),l(it(.36,12),"#fffaf0",0,.46,.08),...Oe(14,(t,e)=>l(xt(.05,.2,5),"#c9862f",Math.sin(e)*.42,.62+(t%3-1)*.16,Math.cos(e)*.34-.08,Math.cos(e)*1.2,0,-Math.sin(e)*1.2)),...Ze(.18,.68,.34,.05),l(xt(.2,.26,4),n,0,.55,-.5,-G/2))]],["Porquinho do tesouro",n=>Gl("#ef9db2",l(N(.14,.14,.12,12),"#d97f98",0,.82,.7,G/2),...Wt(t=>[l(xt(.1,.2,4),"#ef9db2",t*.2,1.2,.36)]),l(_(.3,.05,.08,.02),Ct,0,.71,-.1),l(N(.16,.16,.05,14),Z(),0,.8,-.1,G/2),l(ee(.09,.03),"#ef9db2",0,.55,-.58))],["Raposa",n=>Gl("#d9692a",...Wt(t=>[l(xt(.14,.32,4),"#d9692a",t*.18,1.26,.38)]),l(xt(.16,.32,8),"#fffaf0",0,.8,.76,G/2),l(it(.05,6),Ct,0,.8,.92),l(it(.22,10),"#d9692a",0,.62,-.72),l(it(.14,8),"#fffaf0",0,.72,-.9),l(_(.62,.1,.52,.04),n,0,.64,.26))],["F\xEAnix",n=>["v",wt(l(it(.34,12),Sn("#ff6a1f",.45),0,.55,0),l(it(.24,12),Sn("#ff8a2a",.45),0,1,.12),l(xt(.08,.22,6),"#eeb02c",0,.98,.4,G/2),...Ze(.1,1.06,.28,.035),...Wt(t=>[0,1,2].map(e=>l(_(.2,.7,.08,.05),Sn(["#ff6a1f","#ffa62a","#ffd45a"][e],.45),t*(.42+e*.17),.66-e*.06,-.06,0,0,t*(-.6-e*.25)))),...[-1,0,1].map(t=>l(xt(.1,.8,6),Sn("#ffb52e",.45),t*.14,.02,-.28,G+.4,0,t*.2)))]]);Bu.push(["Dan\xE7a"],["Apontando o rumo"],["Rever\xEAncia"],["Corrida"],["Comemora\xE7\xE3o"]);zu.push(["Barrigudo"],["Baixinho"],["Gigante"]);var on=(n,t=13,e=.055,i=.42)=>Oe(t,s=>{let r=(s/(t-1)-.5)*2.7;return l(it(e,8),n,Math.sin(r)*.56,.84-Math.cos(r)*i,.6)}),bn=(...n)=>zt(wt(...n),0,.3,.66),Gu=[["Nada",()=>[]],["Corrente de ouro",n=>on(Z(),15,.075)],["Corrente de prata",n=>on(Ft(),15,.075)],["Colar de p\xE9rolas",n=>on(Ut("#fff6e8",{roughness:.25}),13,.085)],["Medalha da caveira",n=>[...on(Z()),bn(l(N(.2,.2,.06,18),Z(),0,0,0,G/2),ui(.05,0,.7))]],["Dente de tubar\xE3o",n=>[...on(Ut(Yt)),bn(l(xt(.13,.38,4),Rt,0,-.05,0,G))]],["Concha",n=>[...on(n),bn(l(Vu(),"#ef9db2",0,0,0))]],["\xC2ncora",n=>[...on(Ft()),bn(l(N(.035,.035,.36,8),Ft()),l(_(.2,.05,.05,.02),Ft(),0,.12,0),l(ee(.14,.035,G),Ft(),0,-.08,0,0,0,G))]],["Espada de baralho",n=>[...on(Z()),bn(Pn(0,0,Ut(Ct)))]],["Cora\xE7\xE3o de baralho",n=>[...on(Z()),bn(l(ku(),"#c5351f",0,0,0))]],["Ficha de poker",n=>[...on(Ft()),bn(l(N(.22,.22,.07,18),n,0,0,0,G/2),l(N(.12,.12,.09,16),Rt,0,0,0,G/2))]],["Rubi",n=>[...on(Z()),bn(l(Au(),Ut("#d2281c",{roughness:.15})),l(ee(.2,.04),Z()))]],["Esmeralda",n=>[...on(Z()),bn(l(Au(),Ut("#1f9f63",{roughness:.15})),l(ee(.2,.04),Z()))]],["Chaves do ba\xFA",n=>[...on(Ut(Yt)),bn(...[-1,1].map(t=>zt(wt(l(ee(.08,.03),Z(),0,.1,0),l(_(.05,.3,.05,.02),Z(),0,-.1,0),l(_(.12,.05,.05,.01),Z(),.05,-.22,0)),t*.07,0,0,0,0,t*.3)))]],["Gravata",n=>[l(_(.22,.18,.12,.05),n,0,.76,.6),l(_(.28,.95,.08,.05),n,0,.24,.62),l(xt(.2,.24,4),n,0,-.3,.62,G,G/4)]],["Gravata-borboleta",n=>[l(it(.09,8),n,0,.76,.64),...Wt(t=>[l(xt(.19,.32,6),n,t*.2,.76,.62,0,0,t*G/2)])]],["Len\xE7o no pesco\xE7o",n=>Nu(n).map(t=>(t.position.z+=.12,t))],["Cachecol",n=>[l(N(.66,.72,.3,18),n,0,.96,.04),l(_(.34,1.15,.14,.06),n,.32,.32,.62,0,0,.06),...[0,1,2].map(t=>l(_(.07,.16,.08,.03),Rt,.21+t*.1,-.3,.62))]],["Colar havaiano",n=>Oe(13,t=>{let e=(t/12-.5)*2.9;return l(it(.15,8),["#d6336c","#fff6df","#e8b12e"][t%3],Math.sin(e)*.6,.84-Math.cos(e)*.45,.58)})],["Medalha de Guerra",n=>[...Wt(t=>[l(_(.14,.85,.06,.02),t>0?"#c5351f":"#2d4394",t*.18,.62,.6,0,0,t*-.4)]),bn(l(N(.24,.24,.07,20),Z(),0,-.12,0,G/2),l(ve("estp",()=>En("est",.04,t=>Oe(10,(e,i)=>{let s=e%2?.07:.16;t[e?"lineTo":"moveTo"](Math.sin(i)*s,Math.cos(i)*s)}))),Ct,0,-.12,.03))]]],N1=[null,["#15161f",(n,t,e)=>Xa(n,t,e,1.35)],["#123f66",(n,t,e)=>{n.strokeStyle="#f3e7c8",n.lineWidth=16,n.lineCap="round",n.beginPath(),n.arc(t/2,48,14,0,7),n.moveTo(t/2,62),n.lineTo(t/2,204),n.moveTo(t/2-44,92),n.lineTo(t/2+44,92),n.moveTo(t/2-66,150),n.quadraticCurveTo(t/2-50,204,t/2,204),n.quadraticCurveTo(t/2+50,204,t/2+66,150),n.stroke()}],["#8c1f1a",(n,t,e)=>{n.lineCap="round";for(let i of[-1,1])n.strokeStyle="#f3e7c8",n.lineWidth=16,n.beginPath(),n.moveTo(t/2-i*72,52),n.lineTo(t/2+i*60,190),n.stroke(),n.strokeStyle="#ffcf5c",n.beginPath(),n.moveTo(t/2+i*70,154),n.lineTo(t/2+i*32,194),n.stroke()}],["#2f6b3d",(n,t,e)=>{n.fillStyle=n.strokeStyle="#f3e7c8",n.lineWidth=15,n.lineCap="round",n.beginPath(),n.arc(t/2,e/2,38,0,7),n.fill();for(let i=0;i<8;i++){let s=i*G/4;n.beginPath(),n.moveTo(t/2+Math.cos(s)*58,e/2+Math.sin(s)*58),n.lineTo(t/2+Math.cos(s)*88,e/2+Math.sin(s)*88),n.stroke()}}],["#042328",(n,t,e)=>{n.fillStyle="#ffcf5c",n.beginPath();for(let i=0;i<10;i++){let s=i*G/5,r=i%2?36:86;n[i?"lineTo":"moveTo"](t/2+Math.sin(s)*r,e/2-Math.cos(s)*r)}n.fill()}]],O1=["Nenhuma","Caveira","\xC2ncora","Espadas","Sol","Elite Pirata"].map(n=>[n]),F1=n=>{let[t,e]=N1[n],i=ve("pano",()=>{let r=new xn(1.7,1.25,16,8),a=r.attributes.position;for(let o=0;o<a.count;o++)a.setZ(o,Math.sin((a.getX(o)+.85)*3)*.11);return r.computeVertexNormals(),r}),s=ws("bnd"+n,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o),r.strokeStyle="#d6a13a",r.lineWidth=9,r.strokeRect(8,8,a-16,o-16),r.save(),e(r,a,o),r.restore()},{side:ke});return wt(l(N(.07,.08,5.3,10),le,0,2.65,0),l(it(.15,10),Z(),0,5.38,0),l(i,s,.92,4.5,0),l(N(.34,.42,.2,14),le,0,.1,0))},Hl=n=>[l(N(.26,.32,.14,16),n,0,.07,0),l(N(.07,.12,.36,10),n,0,.3,0),l(N(.46,.2,.62,18),n,0,.76,0),l(N(.49,.49,.07,18),n,0,1.07,0),...Wt(t=>[l(ee(.2,.05),n,t*.5,.82,0)])],Hu=[["Nenhum",()=>[]],["Ta\xE7a de bronze",()=>Hl(Ut("#b5733a",{roughness:.6}))],["Ta\xE7a de prata",()=>Hl(Ft())],["Ta\xE7a de ouro",()=>Hl(Z())],["Caveira de ouro",()=>[l(it(.42,16),Z(),0,.72,0),l(_(.42,.3,.4,.1),Z(),0,.32,.08),...Wt(n=>[l(it(.12,10),Ct,n*.16,.7,.34)]),...[-1,0,1].map(n=>l(_(.03,.16,.04,.01),Ct,n*.11,.26,.28))]],["Ficha de ouro",()=>[l(N(.5,.5,.14,24),Z(),0,.56,0,G/2),...Oe(8,(n,t)=>l(_(.16,.12,.16,.02),"#c5351f",Math.sin(t)*.45,.56+Math.cos(t)*.45,0,0,0,-t)),zt(Pn(0,0,Ut(Ct)),0,.56,.08)]],["Navio de ouro",()=>[l(_(1,.3,.36,.13),Z(),0,.24,0),l(N(.03,.03,.95,8),le,0,.8,0),l(_(.6,.5,.06,.03),Rt,0,.82,.05),l(xt(.12,.3,8),Z(),.58,.36,0,0,0,-1)]],["\xC2ncora de ouro",()=>[l(N(.06,.06,.95,10),Z(),0,.6,0),l(ee(.12,.04),Z(),0,1.16,0),l(_(.46,.09,.09,.03),Z(),0,.92,0),l(ee(.36,.07,G),Z(),0,.48,0,0,0,G)]],["Espada na pedra",()=>[l(it(.42,8),"#8f948f",0,.2,0),l(_(.12,.8,.05,.02),Ft(),0,.8,0),l(_(.42,.09,.12,.03),Z(),0,1.16,0),l(_(.1,.26,.1,.03),"#c5351f",0,1.32,0)]],["Estrela da temporada",()=>[l(N(.06,.1,.3,8),Z(),0,.15,0),zt(wt(l(En("estg",.12,n=>Oe(10,(t,e)=>{let i=t%2?.24:.54;n[t?"lineTo":"moveTo"](Math.sin(e)*i,Math.cos(e)*i)})),Z())),0,.78,-.06)]],["Cristal do mar",()=>[...[[0,.9,.2,0],[.22,.6,.14,-.3],[-.22,.66,.15,.3],[.05,.46,.12,.1]].map(([n,t,e,i],s)=>l(xt(e,t,6),Ut("#4fc3d9",{transparent:!0,opacity:.85,roughness:.15}),n,t/2,s===3?.24:0,0,0,i))]],["Ba\xFA de moedas",()=>[l(_(.9,.42,.56,.06),le,0,.22,0),...Wt(n=>[l(_(.1,.46,.6,.02),Z(),n*.3,.23,0)]),...Oe(12,(n,t)=>l(N(.1,.1,.05,10),Z(),Math.sin(n*2.4)*.05*n**.8,.48+n%3*.04,Math.cos(n*2.4)*.03*n**.8,.3))]]],B1=n=>wt(l(N(.62,.7,.18,18),le,0,.09,0),l(N(.46,.52,.9,18),"#e9e2d3",0,.6,0),l(N(.6,.56,.14,18),Z(),0,1.1,0),zt(wt(Hu[n][1]()),0,1.17,0)),Wu=(n,t,e,i)=>{n.fillStyle=i,n.fillRect(0,0,t,e),["#00000044","#ffffff2e","#00000070"].forEach((s,r)=>{n.fillStyle=s;for(let a=0;a<9;a++)n.beginPath(),n.ellipse((a*83+r*47)%t,(a*59+r*91)%e,30+a%3*9,18+a%2*9,a,0,7),n.fill()})},Ts=(n,t,e,i)=>{let s=n.createLinearGradient(0,0,0,e);i.forEach((r,a)=>s.addColorStop(a/(i.length-1),r)),n.fillStyle=s,n.fillRect(0,0,t,e)},Es=(n,t,e,i,s,r,a=1)=>{n.strokeStyle=s,n.lineWidth=r;for(let o=0;o<i;o++){n.beginPath();let c=o*71*a%t,h=o*37%e;n.moveTo(c,h);for(let u=0;u<5;u++)c+=(o*31+u*53)%50-20,h+=(o*17+u*29)%44-12,n.lineTo(c,h);n.stroke()}},xr=[["Lisa"],["Listrada",(n,t,e,i)=>$l(n,t,e,i,"#fff6df",5)],["Naipes",(n,t,e,i)=>ci.naipe(n,t,e,i,"#fff6df")],["Xadrez",(n,t,e,i)=>ci.xad(n,t,e,i,"#fff6df")],["Bolinhas",(n,t,e,i)=>{n.fillStyle=i,n.fillRect(0,0,t,e),n.fillStyle="#fff6df";for(let s=0;s<16;s++)n.beginPath(),n.arc((s%4+.25+(s>>2)%2*.5)*t/4,((s>>2)+.5)*e/4,13,0,7),n.fill()}],["Florida",(n,t,e,i)=>ci.flor(n,t,e,i,"#ef9db2")],["Camuflada",Wu],["Arco-\xEDris",(n,t,e)=>Ts(n,t,e,["#c5351f","#e2742a","#e8b12e","#3a8a4a","#2476a0","#663a94"])],["Caveirinhas",(n,t,e,i)=>{n.fillStyle=i,n.fillRect(0,0,t,e);for(let s=0;s<9;s++){let r=(s%3+.5)*t/3,a=((s/3|0)+.45)*e/3;n.fillStyle="#f3e7c8",n.beginPath(),n.arc(r,a,20,0,7),n.fill(),n.fillRect(r-11,a+12,22,15),n.fillStyle="#17181f";for(let o of[-1,1])n.beginPath(),n.arc(r+o*8,a+1,5.5,0,7),n.fill()}}],["Onda do mar",(n,t,e)=>{ci.esc(n,t,e,"#1f8f8f","#bfe6ea")}],["Madeira de navio",(n,t,e)=>{n.fillStyle="#8a5530",n.fillRect(0,0,t,e);for(let i=0;i<6;i++)n.fillStyle=i%2?"#9b683d":"#7b4829",n.fillRect(0,i*e/6,t,e/6-4),n.fillStyle="#4b2c1b",n.fillRect(i*97%t,i*e/6,4,e/6)}],["Chamas",(n,t,e,i)=>{n.fillStyle=i,n.fillRect(0,0,t,e),[["#e2742a",150],["#f2b632",95],["#fff0b0",48]].forEach(([s,r])=>{n.fillStyle=s,n.beginPath(),n.moveTo(0,e);for(let a=0;a<=8;a++)n.lineTo(a*t/8,e-r*(a%2?1:.45));n.lineTo(t,e),n.fill()})}],["Gelo",(n,t,e)=>{Ts(n,t,e,["#e6fafe","#9ad8ec","#c9f0f9"]),Es(n,t,e,10,"#ffffff",4)}],["M\xE1rmore",(n,t,e)=>{n.fillStyle="#eee9df",n.fillRect(0,0,t,e),Es(n,t,e,9,"#a9a294",4),Es(n,t,e,5,"#c9a25a",3,3)}],["Lava",(n,t,e)=>{n.fillStyle="#2a1a18",n.fillRect(0,0,t,e),Es(n,t,e,13,"#ff5a1f",11),Es(n,t,e,13,"#ffd45a",4)},{emissive:"#ff4a10",emissiveIntensity:.12}],["Gal\xE1xia",(n,t,e)=>{Ts(n,t,e,["#1a1440","#4a2a7a","#152a5c"]);for(let i=0;i<70;i++)n.fillStyle=["#fff","#ffd9f2","#9fdcff"][i%3],n.beginPath(),n.arc(i*67%t,i*43%e,1.5+i%4,0,7),n.fill()}],["Prata",(n,t,e)=>Ts(n,t,e,["#eef3f7","#9fabb6","#d7dfe6","#8f9ba6"]),{metalness:.25,roughness:.4}],["Rubi",(n,t,e)=>{Ts(n,t,e,["#e0344a","#8c0f24","#c41f38"]),Es(n,t,e,8,"#ff8a98",4)},{roughness:.35}],["Ouro",(n,t,e)=>Ts(n,t,e,["#ffe28a","#e5a520","#ffd25a","#b97a14"]),{metalness:.25,roughness:.4}]],Zl=(n,t)=>{let[e,i,s]=xr[n],r=ws("sk"+n+t,(a,o,c)=>i(a,o,c,t),s||{});return r.map.wrapS=r.map.wrapT=Ei,r},Oi=(n,t,e)=>{if(!t)return n;let i=[];if(n.traverse(a=>a.isMesh&&!Array.isArray(a.material)&&!a.material.transparent&&i.push(a)),!i.length)return n;let s=Ut(e);if(!i.some(a=>a.material===s)){let a=new Map;i.forEach(o=>a.set(o.material,(a.get(o.material)||0)+(o.material.emissiveIntensity>.5&&o.material.emissive.getHex()?0:1))),s=[...a].sort((o,c)=>c[1]-o[1])[0][0]}let r=Zl(t,e);return i.forEach(a=>{a.material===s&&(a.material=r)}),n},Wl=(n,t,e,...i)=>Oi(wt(...i),e,t).children.slice();li.pele.push("#d9a62e","#8d929a","#c9452b","#e9e2d3");P1.pele.push("Est\xE1tua de ouro","Est\xE1tua de pedra","Lagosta","Esqueleto");var o_=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");return n?xr[n][1](i,256,256,t):ci.liso(i,256,256,t),e.toDataURL("image/webp",.7)},Rs={co:["Corpo",zu,"p","pele"],cb:["Cabelo",tc,"c1","cabelo"],ol:["Olhos",Ou],bo:["Boca",Fu],ba:["Barba",ec,"c1","cabelo"],ro:["Rosto",nc],ch:["Chap\xE9u",za,"c2","roupa"],rp:["Roupa",Kl,"c3","roupa","c4"],ca:["Cal\xE7a",jl,"c5","roupa"],bt:["Bota",Ql,"c4","roupa"],cs:["Costas",ic,"c6","roupa"],ma:["M\xE3o direita",vr,"c4","roupa"],pt:["Companhia",sc,"c7","roupa"],ps:["Pose",Bu],cl:["Colar e corrente",Gu,"c8","roupa"],me:["M\xE3o esquerda",vr,"c4","roupa"],bn:["Bandeira",O1],tf:["Trof\xE9u",Hu]},l_={cb:"xcb",ch:"xch",cl:"xcl",rp:"xrp",cs:"xcs",ma:"xma",me:"xme",ca:"xca",bt:"xbt",pt:"xpt"},c_=n=>Rs[n][1].map(t=>t[0]),h_=Object.entries(Rs).reduce((n,[t,e])=>n+(t==="me"?0:e[1].filter(i=>!/^(Nad|Nenhum|Sem )/.test(i[0])).length),0),Va={p:2,co:1,cb:1,c1:1,ol:0,bo:0,ba:0,ro:0,ch:1,c2:0,rp:0,c3:0,c4:11,ca:0,c5:12,bt:0,cs:0,c6:0,ma:0,pt:0,c7:3,ps:0,cl:0,c8:0,me:0,bn:0,tf:0,xcb:0,xch:0,xcl:0,xrp:0,xcs:0,xma:0,xme:0,xca:0,xbt:0,xpt:0},Ga=n=>n[0]==="x"?xr.length:Rs[n]?Rs[n][1].length:(n==="p"?li.pele:n==="c1"?li.cabelo:li.roupa).length,Ya=n=>Object.fromEntries(Object.keys(Va).map(t=>{let e=Number(n?.[t]);return[t,Number.isInteger(e)&&e>=0&&e<Ga(t)?e:Va[t]]})),Ot="m",ce=n=>"c"+n,Ha={ch:{Coroa:"r","Coroa de ossos":ce("Assassino"),"Louros da vit\xF3ria":Ot,"Len\xE7o da caveira":Ot,"Chap\xE9u do Capit\xE3o":Ot,"Tric\xF3rnio com espada de ouro e len\xE7o":Ot,"Capacete com chifres":Ot,Tubar\u00E3o:Ot,"Polvo na cabe\xE7a":Ot,"Capacete de escafandro":ce("Explorador"),"Navio na garrafa":Ot,"Quepe de almirante":ce("Estrategista"),"Chap\xE9u de mago":ce("Especialista"),Aur\u00E9ola:Ot,Abacaxi:Ot,"Elmo de cavaleiro":Ot,"Gaivota no ninho":Ot},ro:{"Mon\xF3culo de rubi":ce("Especialista"),"M\xE1scara de caveira":ce("Assassino"),"Olho de vidro com engrenagem":ce("Especialista"),"M\xE1scara de baile":Ot,"L\xE1grima de ouro":Ot},cl:{"Medalha da caveira":ce("Assassino"),Rubi:Ot,Esmeralda:Ot,"Chaves do ba\xFA":ce("Explorador"),"Medalha de Guerra":Ot,"Espada de baralho":ce("Estrategista"),"Ficha de poker":ce("Especialista")},rp:{"Casaco do sobrevivente":Ot,Armadura:Ot,"Realeza dos mares":Ot,"Manto do assassino":ce("Assassino"),Escafandrista:ce("Explorador"),"Escamas de sereia":Ot,"Farda de almirante":ce("Estrategista"),"Uniforme de crupi\xEA":ce("Especialista"),"Esqueleto maldito":Ot,"Armadura de ouro":Ot,"Smoking dourado":Ot},cs:{"Capa do veterano":Ot,"Livro dos estudos":ce("Estrategista"),"Capa da caveira":ce("Assassino"),"Mochila de mapas":ce("Explorador"),"Ba\xFA do tesouro":Ot,"Asas de arraia":Ot,Canh\u00E3o:Ot,"Asas de anjo":Ot,"Asas de morcego":ce("Assassino"),"Asas de papagaio":Ot,"Escudo do navio":Ot,"Mochila a jato":ce("Especialista")},ma:{"B\xFAssola de ouro":ce("Explorador"),Adagas:ce("Assassino"),Tridente:Ot,Leme:Ot,Mapa:ce("Explorador"),"Espada de fogo":Ot,"Espada de gelo":Ot,"Cetro real":Ot,"Cajado do polvo":Ot,"Livro aberto":ce("Estrategista"),"Pena de escrever":ce("Especialista"),Baralho:ce("Estrategista")},ca:{"Armadura de pernas":Ot,"Pernas de esqueleto":Ot,"Cal\xE7a de escamas":Ot},bt:{"Bota com asas":Ot,"Bota do tesouro":Ot,"Bota de cavaleiro":Ot,"Pata de monstro":ce("Assassino")},pt:{"Polvo dourado":Ot,F\u00EAnix:Ot,Drag\u00E3ozinho:Ot,"Ba\xFA mordedor":Ot,Fantasminha:Ot,"Coruja navegadora":ce("Estrategista"),Raposa:ce("Assassino"),Tartaruga:ce("Explorador")},co:{Gigante:Ot},ps:{Comemora\u00E7\u00E3o:Ot,Capit\u00E3o:Ot},x:{Caveirinhas:ce("Assassino"),"Onda do mar":ce("Explorador"),"Madeira de navio":Ot,Chamas:Ot,Gelo:Ot,M\u00E1rmore:ce("Estrategista"),Lava:Ot,Gal\u00E1xia:ce("Especialista"),Prata:Ot,Rubi:Ot,Ouro:Ot}};Ha.me=Ha.ma;var z1=(n,t)=>{if(n==="tf")return t?{t:"m",x:"Conquista"}:{t:"l",x:"Livre"};if(n==="p"&&t>9)return{t:"m",x:"Miss\xE3o"};let e=(n[0]==="x"?Ha.x[xr[t][0]]:Ha[n]?.[Rs[n]?.[1][t][0]])||"l";return{t:e[0],x:e==="l"?"Livre":e==="r"?"1\xBA do ranking":e==="m"?"Miss\xE3o":"Classe "+e.slice(1)}},k1=(n,t)=>z1(n,t).t!=="l",Xu=n=>{for(let t in n)(Rs[t]||t[0]==="x")&&k1(t,n[t])&&(n[t]=t==="ch"||t==="rp"?1:0);return n},u_=()=>Xu(Ya(Object.fromEntries(Object.keys(Va).map(n=>[n,n==="p"?Math.random()*8|0:n==="tf"||Math.random()<(n[0]==="x"?.8:["cs","pt","ro","ba","cl","me","bn"].includes(n)?.45:0)?0:Math.random()*Ga(n)|0])))),f_=n=>{let t=2166136261;for(let i of String(n).trim().toLowerCase())t^=i.codePointAt(0),t=Math.imul(t,16777619);let e=()=>(t=Math.imul(t^t>>>15,2246822507),t^=t>>>13,(t>>>0)/4294967296);return Xu(Ya(Object.fromEntries(Object.keys(Va).map(i=>[i,i==="p"?e()*8|0:i==="tf"||i[0]==="x"||(i==="cs"||i==="pt")&&e()<.6?0:e()*Ga(i)|0]))))},Bi=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),zi=(n,t,e)=>n+(t-n)*e,Xl=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0])return zi(n[e-1][1],n[e][1],Bi(n[e-1][0],n[e][0],t));return n.at(-1)[1]},Na=(n,t,e,i,s=2)=>{let r=Math.abs(n/e),a=Math.abs(t/i),o=Math.max(r,a);return o<1e-4?1:zi(o/Math.pow(r**s+a**s,1/s),1,Bi(1.7,2.8,o)*.7)},V1=[[-1.9,1.06],[-.95,1.04],[-.5,1.02],[-.1,1.03],[.4,.98],[.85,.78]],G1=[[-1.3,.8],[-1,.86],[-.5,.98],[-.15,1.06],[.05,.95],[.2,.45]],H1=[[-1.9,.9],[-1.5,.86],[-1.15,.96],[-.85,.9],[-.3,1.04],[0,1.04]],Oa={cabeca:(n,t,e)=>{let i=Math.abs(n/.65),s=Math.abs(t/.61),r=Math.abs(e/.61),a=Math.max(i,r,s),o=2;if(a<1e-4)return[n,t,e];let c=zi(a/Math.pow(i**o+r**o+s**o,1/o),1,Bi(1.6,3,a)*.6)*1.13,h=Bi(.05,-.75,t);return[n*c*(1-.13*h),t*c*1.04,e*c*(1-.05*h)]},tronco:(n,t,e)=>{let i=Na(n,e,.85,.475),s=Xl(V1,t);return[n*i*s,t-.3*Math.min(1.2,(n/.85)**2)*Bi(.2,.85,t),e*i*zi(1.42,1.3,Bi(-.5,.5,t))]},braco:n=>(t,e,i)=>{let s=Na(t,i,n,n)*Xl(G1,e);return[t*s,e,i*s]},mao:(n,t,e)=>[n,t,e],perna:(n,t,e)=>{let i=Bi(-1.42,-1.62,t),s=Xl(H1,t),r=Na(n,e,.42,.45)*s,a=e-.14,o=Na(n,a,.44,.6,2.4);return[zi(n*r,n*o,i),t,zi(e*r,a*o+.14,i)]}},W1=(n,t,e)=>.011*Math.sin(n*5.1+t*3.7)*Math.sin(e*4.3+n*2.9+1.3)+.006*Math.sin(t*9.1+e*7.7),gr=new Map,X1=(n,t,e,i,s)=>{let r=n.uuid+e+t.elements.map(F=>F.toFixed(3)).join(),a=gr.get(r);if(a)return a;let o=n.index?n.toNonIndexed():n,c=o.attributes.position,h=o.attributes.normal,u=o.attributes.uv,f=new te().getNormalMatrix(t),p=new D,g=o.groups.length>1?o.groups:[{start:0,count:c.count,materialIndex:0}],v=[],x=[],m=[],d=[],M=F=>{p.fromBufferAttribute(c,F).applyMatrix4(t);let b=[p.x,p.y,p.z];return p.fromBufferAttribute(h,F).applyMatrix3(f).normalize(),[...b,p.x,p.y,p.z,u?u.getX(F):0,u?u.getY(F):0]},y=(F,b)=>Math.hypot(F[0]-b[0],F[1]-b[1],F[2]-b[2])>s,T=(F,b)=>F.map((E,O)=>(E+b[O])/2),U=[0,0,0],P=F=>{let[b,E,O]=F,Y=b+(U[0]-b)*.12,ot=E+(U[1]-E)*.12,L=O+(U[2]-O)*.12,H=p.set(F[3],F[4],F[5]).normalize(),W=H.x,j=H.y,Q=H.z,et=.004,at=Math.abs(j)<.9?[-Q,0,W]:[0,Q,-j],ut=Math.hypot(...at),vt=at.map($=>$/ut*et),K=[j*vt[2]-Q*vt[1],Q*vt[0]-W*vt[2],W*vt[1]-j*vt[0]],dt=i(Y,ot,L),B=i(Y+vt[0],ot+vt[1],L+vt[2]),z=i(Y+K[0],ot+K[1],L+K[2]),w=B.map(($,J)=>$-dt[J]),k=z.map(($,J)=>$-dt[J]);p.set(w[1]*k[2]-w[2]*k[1],w[2]*k[0]-w[0]*k[2],w[0]*k[1]-w[1]*k[0]).normalize();{let $=i(b,E,O),J=1+2*W1(...$);v.push($[0]*J,$[1]*(1+(J-1)*.4),$[2]*J)}x.push(p.x,p.y,p.z),m.push(F[6],F[7])},R=(F,b,E,O)=>{let Y=O>0&&y(F,b),ot=O>0&&y(b,E),L=O>0&&y(E,F),H=Y+ot+L;if(!H){U=[0,1,2].map(et=>(F[et]+b[et]+E[et])/3),P(F),P(b),P(E);return}O--;let W=Y&&T(F,b),j=ot&&T(b,E),Q=L&&T(E,F);H===3?(R(F,W,Q,O),R(W,b,j,O),R(Q,j,E,O),R(W,j,Q,O)):H===1?Y?(R(F,W,E,O),R(W,b,E,O)):ot?(R(F,b,j,O),R(F,j,E,O)):(R(F,b,Q,O),R(Q,b,E,O)):Y?ot?(R(b,j,W,O),R(j,E,F,O),R(j,F,W,O)):(R(F,W,Q,O),R(W,b,E,O),R(W,E,Q,O)):(R(E,Q,j,O),R(Q,F,b,O),R(Q,b,j,O))};for(let F of g){let b=v.length/3;for(let E=F.start;E<F.start+F.count;E+=3)R(M(E),M(E+1),M(E+2),5);d.push([b,v.length/3-b,F.materialIndex])}if(a=new be,a.setAttribute("position",new ie(v,3)),a.setAttribute("normal",new ie(x,3)),a.setAttribute("uv",new ie(m,2)),g.length>1&&d.forEach(F=>a.addGroup(...F)),a.userData.guarda=1,gr.size>700){let[F,b]=gr.entries().next().value;gr.delete(F),b.dispose()}return gr.set(r,a),a},Fa=(n,t,e,i=[],s=.2)=>{let r=new de,a=[],o=(h,u)=>{for(let f of h.children){if(i.includes(f))continue;f.updateMatrix();let p=u.clone().multiply(f.matrix);f.isMesh&&a.push([f,p]),o(f,p)}};o(n,r);let c=a.map(([h,u])=>{let f=new we(X1(h.geometry,u,t,e,s),h.material);return f.castShadow=f.receiveShadow=!0,f});for(let h of[...n.children])i.includes(h)||n.remove(h);c.forEach(h=>n.add(h))},Iu=(n,t)=>ve(`k${n},${t}`,()=>new Ea(n,t,6,14)),Ba=1.72;function yr(n){let t=Ya(n),e=new Ce,i=new Ce;e.add(i),i.scale.setScalar(.94);let s=li.pele[t.p],r=Ut(s),a=z=>li.roupa[t[z]],o=z=>Ut(a(z)),c=Ut(li.cabelo[t.c1]),h=[.88,1,1.14,1.24,1,1.1][t.co];i.scale.set(.94,[.94,.94,.94,.94,.78,1.04][t.co],.94),t.co===5&&i.scale.multiplyScalar(1.04);let u=Kl[t.rp][1](a("c3"),a("c4")),f=t.xrp,p=f?Zl(f,a("c3")):null,g=z=>{let[w,k,$]=z;return f&&(k===a("c3")||w==="malha")?p:typeof k!="string"?k:w==="liso"?Ut(k):I1(w,k,$??k)},v=jl[t.ca][1],x=t.xca?Zl(t.xca,a("c5")):v.osso?Ut(Rt):v.tec?ws("pt"+v.tec+a("c5"),(z,w,k)=>v.tec==="camu"?Wu(z,w,k,a("c5")):ci[v.tec](z,w,k,a("c5"),"#fff6df")):v.lis?ws("pl"+a("c5"),(z,w,k)=>$l(z,w,k,a("c5"),"#ffffff99",6,1)):o("c5"),m=z=>{let w=new Ce;if(w.position.set(z*.4*zi(1,h,.6),Ba,0),w.scale.y=Ba/1.9,v.pau&&z>0)w.add(l(_(.8,.8,.86,.1),x,0,-.4,0),l(N(.2,.13,1.2,10),le,0,-1.3,0),l(N(.26,.26,.14,10),Z(),0,-.82,0));else{let $=v.curta||v.saia||v.kilt?1:1.6;w.add(l(_(.78,1.75,.84,.1),r,0,-.92,0),l(_(.84,$,.9,.1),x,0,-$/2,0)),v.rasgo&&[-.26,0,.26].forEach((ft,I)=>w.add(l(xt(.16,.34,4),x,ft,-1.05,.3-I%2*.1,G),l(xt(.16,.3,4),x,ft,-1.03,-.3,G))),v.larga&&w.add(l(_(1,.9,1.04,.16),x,0,-1.1,0)),v.cargo&&w.add(l(_(.14,.5,.56,.06),x,z*.46,-.75,0),l(_(.16,.14,.6,.04),x,z*.47,-.52,0)),v.placa&&w.add(l(_(.9,.62,.96,.14),Ft(),0,-.4,0),l(it(.36,12),Ft(),0,-.88,.22),l(_(.9,.5,.94,.12),Ft(),0,-1.32,0)),v.corr&&z>0&&w.add(...Oe(9,ft=>l(it(.07,8),Ft(),.46,-.15-Math.sin(ft/8*G)*.55,.4-ft*.1))),v.osso&&w.add(...[-.3,-.62,-.95,-1.25].map(ft=>l(_(.9,.07,.96,.02),Ct,0,ft,0))),v.lado&&w.add(l(_(.06,$,.24,.02),Z(),z*.42,-$/2,0)),v.rem&&w.add(l(_(.36,.36,.05,.02),"#c9862f",.05*z,-.7,.45,0,0,.2*z),l(_(.3,.26,.05,.02),"#1f8f84",-.1,-1.2,.45,0,0,-.15)),v.joe&&w.add(l(it(.36,10),Ft(),0,-.85,.24));let J=Oi(wt(Ql[t.bt][1](r,o("c4"))),t.bt===2?0:t.xbt,a("c4"));J.position.y=-1.9,w.add(J)}return Fa(w,"perna",Oa.perna),w},d=m(-1),M=m(1);i.add(d,M);let y=new Ce;y.position.y=Ba,i.add(y);let T=new Ce;T.position.y=.85,T.scale.x=h,t.co===3&&(T.scale.z=1.55),y.add(T);let U=g(u.t),P=u.fr?ws(["fr",t.rp,a("c3"),a("c4"),f].join(),(z,w,k)=>{f&&u.t[1]===a("c3")?xr[f][1](z,w,k,a("c3")):ci[u.t[0]](z,w,k,u.t[1],u.t[2]??u.t[1]),u.fr(z,w,k)}):U;T.add(l(ve("tronco",()=>new Cn(1.7,1.7,.95,6,8,4)),u.ld?[u.ld,u.ld,u.ld,u.ld,P,u.ld].map(z=>typeof z=="string"?f&&z===a("c3")?p:Ut(z):z):[U,U,U,U,P,U]),...Wl("rp",a("c3"),f&&u.p.some(z=>z.material===Ut(a("c3")))?f:0,...u.p),...Wl("cs",a("c6"),t.xcs,...ic[t.cs][1](o("c6"))),...Wl("cl",a("c8"),t.xcl,...Gu[t.cl][1](o("c8")))),v.saia&&[0,1,2].forEach(z=>T.add(l(N(.88+z*.12,1+z*.14,.36,14),z%2?Ut(Rt):o("c5"),0,-.98-z*.28,0))),v.kilt&&Array.from({length:12},(z,w)=>{let k=w/12*G*2;T.add(l(_(.46,.95,.1,.04),w%2?Yt:o("c5"),Math.sin(k)*.88,-1.25,Math.cos(k)*.56,0,k))});let R=z=>{let w=new Ce;w.position.set(z*(.8*h+.2),1.42,0);let k=[.54,.64,.76,.72,.64,.72][t.co];w.add(l(_(k,1.7,k,.12),r,0,-.68,0)),u.mg!=="pele"&&w.add(l(_(k+.1,u.curta?.7:1.35,k+.1,.12),g(u.mg),0,u.curta?-.2:-.5,0)),u.pu&&w.add(l(_(k+.2,.34,k+.2,.08),u.pu,0,-1.1,0)),Fa(w,"braco"+k,Oa.braco(k/2));let $=l(it(.27,20),r,0,-1.46,.03);$.scale.set(.92,1.08,1),w.add($,...[-.15,-.05,.05,.15].map((ft,I)=>l(Iu(.068,.13),r,ft*1.05,-1.62-(I===1||I===2)*.03,.2,-.95)),l(Iu(.075,.14),r,-z*.25,-1.44,.2,-.7,0,z*.5));let J=new Ce;return J.position.set(0,-1.46,.1),w.add(J),w.userData.mao=J,w},F=R(-1),b=R(1);y.add(F,b);let E=vr[t.ma],O=Oi(wt(E[1](o("c4"))),t.xma,a("c4")),Y=t.ma&&![2,3,4,8,11].includes(t.ps),ot=t.me&&[0,3,5,7,8,9].includes(t.ps);if(O.rotation.set(Y?t.ma===4?.62:.72:.2,0,t.ma===4?0:-.24),O.position.z=.12,b.userData.mao.add(O),t.me||E[2]){let z=Oi(wt((t.me?vr[t.me][1]:E[2])(o("c4"))),t.me?t.xme:t.xma,a("c4"));z.rotation.set(ot?t.me===4?.62:.72:.3,0,t.me===4?0:.24),z.position.z=.12,F.userData.mao.add(z)}let L=new Ce;L.position.y=2.6,L.scale.setScalar(1.22),y.add(L);let H=new Ye({roughness:.8,bumpMap:Jl(),bumpScale:1.2,map:Tn(["c",t.p,t.ol,t.bo].join(),z=>{z.canvas.dataset.p=s,z.scale(2,2),z.fillStyle=s,z.fillRect(0,0,256,256),z.fillStyle="#e0503c",z.globalAlpha=.16,[62,194].forEach(w=>{z.beginPath(),z.arc(w,156,20,0,7),z.fill()}),z.globalAlpha=1,Tu(z,t.ol,76),Tu(z,t.ol,180),U1(z,t.bo)},512,512)});L.add(l(ve("cabeca",()=>new Cn(1.3,1.22,1.22,6,6,6)),[r,r,r,r,H,r])),y.add(l(N(.29,.36,.5,20),r,0,1.74,0));let W=[2,3,4,5,6,8,10,11,12,13,14,16,19].includes(t.ch)||za[t.ch][2],j=Oi(wt(tc[t.cb][1](c)),t.xcb,li.cabelo[t.c1]);W&&([5,11,8,4,10,14,16,18].includes(t.cb)?(j.scale.set(.96,.72,.96),j.position.y=-.12):j.position.y=-.06),t.ch===16||t.ch===11&&[4,8].includes(t.cb)||L.add(j),L.add(wt(ec[t.ba][1](c),nc[t.ro][1](),Oi(wt(za[t.ch][1](o("c2"))),t.xch,a("c2")))),Fa(L,"cabeca",Oa.cabeca,[],.16);let Q=l(it(.105,16),r,0,-.06,.71);Q.scale.set(1,.9,.85),L.add(Q,...[-1,1].map(z=>{let w=l(it(.15,14),r,z*.7,-.02,-.02);return w.scale.set(.5,1,.75),w})),Fa(T,"tronco",Oa.tronco);let et=sc[t.pt][1](o("c7")),at=null;if(et){at=et[1],Oi(at,t.xpt,a("c7"));let z=new Ce;z.add(at),et[0]==="o"?(z.position.set((t.ps===6?1.16:-1.16)*h,1.78,0),y.add(z)):(z.position.set(t.tf?-1.55:-1.9,et[0]==="v"?t.tf?3.4:2.4:0,t.tf?1.25:.5),i.add(z)),at.userData.v=et[0]}let ut=new Ce;e.add(ut),t.tf&&ut.add(zt(B1(t.tf),-2.05,0,-.35)),t.bn&&ut.add(zt(F1(t.bn),1.75,0,-.75));let vt=Math.random()*6,K=0,dt=[0,0],B=[[0,0,.08,.08],[0,-.35,.08,.55],[-2.7,-2.7,.3,.3],[0,-2.75,.08,.35],[-.9,-1.35,.15,.1],[-.35,-.2,.35,.3],[-2.75,-.35,.42,.35],[-1.3,-1.3,.5,.5],[.1,-1.5,.12,.05],[-.5,-1.1,.2,-.3],[-1,.8,.12,.12],[-2.8,-2.8,.4,.4]][t.ps].slice();return Y&&(B[1]=-.62),ot&&(B[0]=-.62),e.userData={av:t,enfeite:ut,partes:{cb:L,tr:y,bE:F,bD:b,pE:d,pD:M,pet:at},acena:()=>K=1.8,olha:(z,w)=>dt=[z,w],anima(z,w=0,k=!1){let $=k?0:1,J=z*1.5+vt;if(y.position.y=Ba+Math.sin(J)*.03*$,L.rotation.y+=(dt[0]*.5+Math.sin(J*.37)*.14*$-L.rotation.y)*.12,L.rotation.x+=(dt[1]*.25-L.rotation.x)*.12,L.rotation.z=Math.sin(J*.5)*.025*$,F.rotation.set(B[0]+Math.sin(J)*.05*$,0,-B[2]-Math.sin(J*.8)*.025*$),b.rotation.set(B[1]-Math.sin(J)*.05*$,0,B[3]+Math.sin(J*.8)*.025*$),t.ps===1&&(F.rotation.z=-.62,F.rotation.y=.5),t.ps===4&&(d.rotation.x=.22,M.rotation.x=-.28,y.rotation.y=.18),t.ps===3&&(b.rotation.z=.3+Math.sin(J*3)*.22*$),t.ps===7){let ft=Math.sin(J*4)*$;y.rotation.z=ft*.1,F.rotation.x+=ft*.6,b.rotation.x-=ft*.6,d.rotation.x=.18*ft,M.rotation.x=-.18*ft}if(t.ps===9&&(y.rotation.x=.38,M.rotation.x=-.2),t.ps===10&&(d.rotation.x=-.7,M.rotation.x=.6,y.rotation.x=.14),K>0){K-=w;let ft=Math.min(1,K*2,(1.8-K)*4);F.rotation.x+=(-2.75-F.rotation.x)*ft,F.rotation.z=-.25*ft-Math.sin(z*11)*.3*ft-.08,i.position.y=Math.abs(Math.sin(z*6))*.16*ft}else i.position.y=t.ps===11?Math.abs(Math.sin(J*2.6))*.28*$:0;if(at){let ft=at.userData.v;at.position.y=(ft==="v"?Math.sin(J*1.2)*.18:Math.abs(Math.sin(J*1.7))*.05)*$,at.rotation.y=(ft==="o"?.2:.5)+Math.sin(J*.6)*.25*$}}},e.userData.anima(0),e}var Za=(n,t)=>{n.add(new wa("#fff3dc","#1d5a60",1.7));let e=new pr("#fff0cf",2.6);e.position.set(5,9,7),t&&(e.castShadow=!0,e.shadow.mapSize.set(1024,1024),Object.assign(e.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:32}),e.shadow.bias=-.002,e.shadow.normalBias=.03),n.add(e);let i=new pr("#7fd4d0",1.1);return i.position.set(-6,3,-6),n.add(i),e},Ja=(n,t,e=!0)=>{let i=new Ks({canvas:n,antialias:!0,alpha:e,powerPreference:"low-power"});return i.setPixelRatio(Math.min(devicePixelRatio||1,2)),i.shadowMap.enabled=t,i.shadowMap.type=Nl,i},Cs=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,$a=n=>n.traverse(t=>{t.isMesh&&[t.material].flat().forEach(e=>{e.map&&!Object.values(Uu).includes(e)&&e.dispose()})}),ql=null,As=new Map;function d_(n,{w:t=240,h:e=300,close:i=!1}={}){let s=JSON.stringify([Ya(n),t,e,i]);if(As.has(s))return As.get(s);if(!ql){let p=document.createElement("canvas"),g=Ja(p,!1);g.setPixelRatio(1);let v=new wi;Za(v,!1),ql={r:g,s:v,cv:p,c:new Ie(24,1,.1,60)}}let{r,s:a,c:o,cv:c}=ql,h=yr(n);h.rotation.y=.32,a.add(h),r.setSize(t,e,!1),o.aspect=t/e;let u=i==="costas"?[0,2.9,0,15]:i==="pes"?[0,1.05,0,8.4]:i==="cara"?[0,4.1,0,5.4]:i==="topo"?[0,4.35,0,8]:i==="chap"?[0,5,0,11]:i==="meio"?[0,2.7,0,11.5]:i?[0,4.3,0,9.8]:[0,3,0,16.6];i==="costas"&&(h.rotation.y=G-.5),!i&&(h.userData.av.bn||h.userData.av.tf)&&(u[3]=19.5,u[1]=2.95),o.position.set(0,u[1]+.7,u[3]),o.lookAt(...u.slice(0,3)),o.updateProjectionMatrix(),r.render(a,o);let f=c.toDataURL("image/webp",.86);return a.remove(h),$a(h),As.size>400&&As.delete(As.keys().next().value),As.set(s,f),f}var rc=(n,t)=>{let e=!1,i=0,s=0,r=!1,a=c=>{i=requestAnimationFrame(a);let h=Math.min(.05,(c-s)/1e3||0);s=c,t(c/1e3,h)},o=()=>{let c=r&&!document.hidden;c&&!e?(e=!0,s=performance.now(),i=requestAnimationFrame(a)):!c&&e&&(e=!1,cancelAnimationFrame(i))};new IntersectionObserver(c=>{r=c.at(-1).isIntersecting,o()}).observe(n),document.addEventListener("visibilitychange",o)},qu=(n,t)=>{let e=null,i=0;n.style.touchAction="pan-y",n.addEventListener("pointerdown",s=>{e=[s.clientX,s.clientY],i=0}),addEventListener("pointermove",s=>{if(!e)return;let r=s.clientX-e[0];i+=Math.abs(r)+Math.abs(s.clientY-e[1]),e=[s.clientX,s.clientY],t.gira(r*.01)}),addEventListener("pointerup",s=>{e&&i<8&&s.target===n&&t.toca?.(s),e=null}),addEventListener("pointercancel",()=>e=null)},Wa=(n,t=new Set)=>{n.updateMatrixWorld(!0);let e=n.matrixWorld.clone().invert(),i=new Map,s=[];n.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||t.has(r)||t.has(r.geometry))return;let a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();for(let o of Object.keys(a.attributes))o!=="position"&&o!=="normal"&&!(o==="uv"&&r.material.map)&&a.deleteAttribute(o);a.clearGroups(),a.applyMatrix4(r.matrixWorld.clone().premultiply(e)),i.has(r.material)||i.set(r.material,[]),i.get(r.material).push(a),s.push(r)}),s.forEach(r=>r.parent.remove(r)),i.forEach((r,a)=>n.add(l(Su(r),a)))};function q1(n,t){t.visible=!1;let e=new Ce,i=Ut("#5a3420"),s=Ut("#8a5530"),r=Z();n.add(e),n.background=Tn("poente",(m,d,M)=>{let y=m.createLinearGradient(0,0,0,M);[[0,"#232a4a"],[.3,"#5b4468"],[.5,"#c9703f"],[.62,"#f7b758"],[.7,"#e58a45"],[1,"#2a2030"]].forEach(U=>y.addColorStop(...U)),m.fillStyle=y,m.fillRect(0,0,d,M);let T=m.createRadialGradient(d*.36,M*.56,4,d*.36,M*.56,M*.4);T.addColorStop(0,"#fff2c0ee"),T.addColorStop(.25,"#ffd06a88"),T.addColorStop(1,"#ffb04a00"),m.fillStyle=T,m.fillRect(0,0,d,M),m.fillStyle="#2b2745";for(let[U,P,R]of[[.02,.2,.13],[.24,.13,.08],[.88,.26,.12]])m.globalAlpha=.55,m.beginPath(),m.ellipse(d*U,M*.13,d*P,M*R*.35,0,0,7),m.fill();m.globalAlpha=1},512,512);let a=new xn(120,60,40,20);a.rotateX(-G/2);let o=new we(a,new Ye({color:"#2c4a66",flatShading:!0,roughness:.35,metalness:.1}));o.position.set(0,-3.4,-42),n.add(o);let c=a.attributes.position.array.slice();for(let m=0;m<15;m++)e.add(l(_(1.72,.3,17,.04),m%3?m%3>1?"#7b4829":"#6e3f24":s,(m-7)*1.75,-1.32,-2));e.add(en([-14,1.25,-8.6],[14,1.25,-8.6],.2,s),en([-14,-.95,-8.6],[14,-.95,-8.6],.16,i),...Array.from({length:15},(m,d)=>l(N(.13,.2,2.2,8),i,(d-7)*1.75,.1,-8.6))),e.add(l(N(.5,.6,26,14),i,-6.3,8,-7),l(N(.62,.62,.35,14),r,-6.3,2.2,-7),l(N(.2,.2,12,10),i,-6.3,9.2,-6.7,0,0,G/2),en([4.6,-1,-7.4],[4.9,12,-7.4],.2,i),l(N(.3,.3,.3,12),r,4.7,3,-7.4));let h=[],u=(m,d)=>h.push(...m,...d);for(let m=0;m<5;m++)u([-11+m*1.1,1.2,-8.4],[-6.6+m*.12,14,-7]);for(let m=1;m<11;m++){let d=m/13;u([-11+4.4*d,1.2+12.8*d,-8.4+1.4*d],[-6.6+.48*d,1.2+12.8*d,-8.4+1.4*d])}u([5,11.5,-7.4],[12,1.2,-8.4]),u([5,11.5,-7.4],[10,1.2,-8.4]);let f=new be;f.setAttribute("position",new ie(h,3)),e.add(new nr(f,new vs({color:"#3a2418"}))),e.add(zt(wt(l(_(2.5,1.15,1.6,.08),le,0,.58,0),l(N(.8,.8,2.5,14),"#6e3f24",0,1.75,-.95,0,0,G/2),...[-.95,.95].flatMap(m=>[l(_(.2,1.22,1.68,.04),r,m,.6,0),l(N(.84,.84,.2,14),r,m,1.75,-.95,0,0,G/2)]),l(_(2.56,.14,1.66,.04),r,0,1.16,0),l(_(.5,.56,.12,.06),r,0,.85,.84),...Array.from({length:44},(m,d)=>l(N(.17,.17,.07,10),r,Math.sin(d*2.4)*Math.sqrt(d/44)*1.02,1.42-d*.006,Math.cos(d*2.4)*Math.sqrt(d/44)*.62,.4+d%3*.4,0,d*.9)),...Array.from({length:12},(m,d)=>l(N(.18,.18,.07,10),r,-1.5+d*.31+d%2*.1,.05,1.15+d%3*.25,d%2*.25))),-3.7,-1.15,-3.2,0,.45)),e.add(l(N(2.35,2.5,.42,40),"#6e3f24",0,-.24,0),l(N(2.2,2.2,.06,40),"#a8703f",0,-.01,0),l(ee(2.38,.07),r,0,-.05,0,G/2),l(N(2.85,3,.5,40),i,0,-.7,0),l(ee(2.9,.08),r,0,-.46,0,G/2),l(ee(3,.07),r,0,-.95,0,G/2),...Array.from({length:7},(m,d)=>l(_(.03,.02,3.7,.01),Yt,(d-3)*.58,.025,0)));let p=new xn(4.6,3.1,14,6),g=new we(p,new Ye({map:Tn("jolly",(m,d,M)=>{m.fillStyle="#14151d",m.fillRect(0,0,d,M),Xa(m,d,M,M/175)},400,252),side:ke,roughness:.9}));g.position.set(2.5,6.1,-7.2),e.add(g);let v=p.attributes.position.array.slice();Wa(e,new Set([g]));let x=new Ms("#ffb45a",30,14,1.6);return x.position.set(-4,4,3),n.add(x),m=>{let d=p.attributes.position;for(let y=0;y<d.count;y++){let T=(2.3-v[y*3])/4.6;d.array[y*3+2]=Math.sin(T*7-m*3)*.4*T,d.array[y*3+1]=v[y*3+1]+Math.sin(T*5-m*2.2)*.15*T}d.needsUpdate=!0,p.computeVertexNormals();let M=a.attributes.position;for(let y=0;y<M.count;y++)M.array[y*3+1]=Math.sin(c[y*3]*.4+m*.8)*.2+Math.sin(c[y*3+2]*.6-m*.6)*.2;M.needsUpdate=!0}}function p_(n,t,{runas:e=0,cena:i=!1}={}){let s=Ja(n,!0),r=new wi,a=new Ie(26,1,.1,60);Za(r,!0);let o=wt(l(N(2.1,2.3,.3,28),le,0,-.15,0),l(N(2.12,2.12,.08,28),"#a8703f",0,0,0),...Array.from({length:7},(M,y)=>l(_(.03,.02,3.9,.01),Yt,(y-3)*.58,.045,0)));r.add(o);let c=new Ce;r.add(c);let h=i?q1(r,o):null,u=[0,1,2].map(M=>{let y=new Ye({color:"#33565a",roughness:.4}),T=l(ve("runa",()=>new hr(.26)),y);return T.scale.y=1.35,r.add(T),T}),f,p=.35,g=0,v=e,x=M=>{f&&(c.remove(f),$a(f)),f=yr(M),c.add(f)};x(t);let m=()=>{let M=n.clientWidth||300,y=n.clientHeight||380;s.setSize(M,y,!1),a.aspect=M/y;let T=Math.max(17.5,15/Math.min(1,a.aspect*1.05));a.position.set(0,i?4.7:4.3,i?T+1.2:T),a.lookAt(0,i?2.05:2.85,0),a.updateProjectionMatrix()};new ResizeObserver(m).observe(n),m(),qu(n,{gira:M=>{p+=M,g=M},toca:()=>f.userData.acena()}),n.addEventListener("pointermove",M=>{let y=n.getBoundingClientRect();f.userData.olha(((M.clientX-y.left)/y.width-.5)*2,((M.clientY-y.top)/y.height-.4)*2)});let d=(M,y)=>{g*=.94,p+=g*.4,c.rotation.y=p,f.userData.anima(M,y,Cs()),h?.(Cs()?0:M),u.forEach((T,U)=>{let P=U<v,R=M*(Cs()?0:.35)+U*2.094;T.position.set(Math.sin(R)*2.2,1.1+Math.sin(M+U)*.12,Math.cos(R)*2.2),T.rotation.y=M*.5,T.visible=P,P&&(T.material.color.set(["#5fd0c4","#ffcf5c","#ff8a6a"][U]),T.material.emissive.set(["#1f8f84","#c98a1f","#c5351f"][U]),T.material.emissiveIntensity=1)}),s.render(r,a)};return d(0,0),rc(n,d),{troca:x,runas:M=>v=M,acena:()=>f.userData.acena(),vira:M=>{p=M,g=0}}}var tn=[[-17.6,3.5,2.9,.6],[-17,3.3,3.5,-1.6],[-15,3,3.9,-2.9],[-12,2.75,4.2,-3.5],[-9.1,2.7,4.35,-3.7],[-9,.12,4.35,-3.7],[-5,0,4.5,-3.8],[0,0,4.5,-3.8],[5,0,4.5,-3.8],[9.4,.12,4.2,-3.7],[9.5,1.75,4.2,-3.7],[12,1.85,3.6,-3.4],[14.5,2.1,2.6,-2.9],[16.8,2.5,1.35,-1.9],[18.8,3,.1,-.3]],en=(n,t,e,i,s=7)=>{let r=new D(...n),a=new D(...t),o=l(N(e,e,1,s),i);return o.scale.y=r.distanceTo(a),o.position.copy(r).lerp(a,.5),o.quaternion.setFromUnitVectors(new D(0,1,0),a.sub(r).normalize()),o},Xa=(n,t,e,i,s="#f3e7c8",r="#14151d")=>{n.save(),n.translate(t/2,e/2),n.scale(i,i),n.strokeStyle=s,n.lineCap="round",n.lineWidth=11;for(let a of[-1,1]){n.beginPath(),n.moveTo(-68*a,58),n.lineTo(68*a,-26),n.stroke(),n.fillStyle=s;for(let[o,c]of[[-70*a,50],[-64*a,66],[70*a,-34],[64*a,-18]])n.beginPath(),n.arc(o,c,9,0,7),n.fill()}n.fillStyle=r,n.beginPath(),n.arc(0,-8,50,0,7),n.fill(),n.fillStyle=s,n.beginPath(),n.ellipse(0,-14,42,38,0,0,7),n.fill(),n.beginPath(),n.roundRect(-24,10,48,34,8),n.fill(),n.fillStyle=r;for(let a of[-1,1])n.beginPath(),n.ellipse(17*a,-8,11,12,0,0,7),n.fill(),n.fillRect(8*a-1.5,28,3,16);n.fillRect(-1.5,28,3,16),n.beginPath(),n.moveTo(0,4),n.lineTo(-6,16),n.lineTo(6,16),n.fill(),n.fillStyle="#b3201c",n.beginPath(),n.moveTo(-44,-20),n.quadraticCurveTo(0,-36,44,-20),n.quadraticCurveTo(38,-58,0,-58),n.quadraticCurveTo(-38,-58,-44,-20),n.fill(),n.restore()},Y1=(n,t,e,i)=>{let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#2a2b38"),s.addColorStop(1,"#15161f"),n.fillStyle=s,n.fillRect(0,0,t,e),n.strokeStyle="#0b0c12",n.lineWidth=3;for(let r=1;r<8;r++)n.beginPath(),n.moveTo(r*t/8,0),n.lineTo(r*t/8,e),n.stroke();n.strokeStyle="#d6a13a",n.lineWidth=8,n.strokeRect(10,10,t-20,e-20),n.lineWidth=2,n.strokeRect(22,22,t-44,e-44),i?.(n,t,e)};function Yu(n){let t=new Ce,e=Ut("#a8703f"),i=Ut("#5a3420"),s=Ut("#3a2016"),r=Z(),a=[],o=12,c=[],h=[];tn.forEach(([B,z,w,k])=>{for(let $=0;$<=o;$++){let J=$/o*G,ft=Math.cos(J);c.push(B,z-(z-k)*Math.pow(Math.sin(J),.8),w*Math.sign(ft)*Math.pow(Math.abs(ft),.55))}});for(let B=0;B<tn.length-1;B++)for(let z=0;z<o;z++){let w=B*(o+1)+z,k=w+o+1;h.push(w,w+1,k,k,w+1,k+1)}let u=new be;u.setAttribute("position",new ie(c,3)),u.setIndex(h);let f=[];for(let B=1;B<o;B++)f.push(0,B+1,B);u.setIndex([...h,...f]);let p=u.toNonIndexed();p.computeVertexNormals(),t.add(l(p,new Ye({color:"#6b3d22",roughness:.8,flatShading:!0,side:ke})));let g=[],v=[];for(let B=0;B<tn.length-1;B++){let[z,w,k]=tn[B],[$,J,ft]=tn[B+1];[[z,w,k],[$,J,ft],[z,w,-k],[z,w,-k],[$,J,ft],[$,J,-ft]].forEach(([mt,rt,lt])=>{g.push(mt,rt-.02,lt),v.push(mt/6,lt/9+.5+rt%1)})}let x=new be;x.setAttribute("position",new ie(g,3)),x.setAttribute("uv",new ie(v,2)),x.computeVertexNormals();let m=Tn("tabuas",(B,z,w)=>{B.fillStyle="#a8703f",B.fillRect(0,0,z,w);for(let k=0;k<12;k++)B.fillStyle=["#b47a46","#9c6636","#a8703f"][k%3],B.fillRect(0,k*w/12,z,w/12-3),B.fillStyle="#6d4124",B.fillRect(0,(k+1)*w/12-3,z,3),B.fillRect(k*97%z,k*w/12,3,w/12)});m.wrapS=m.wrapT=Ei,t.add(l(x,new Ye({map:m,roughness:.8,side:ke})));let d=(B,z,w)=>{let[k,$,J,ft]=tn[B],I=Math.pow(1-Math.pow(z,2.5),.275);return[k,$-($-ft)*z,w*(J*I+.05)]};for(let B=0;B<tn.length-1;B++)for(let z of[1,-1])t.add(en([tn[B][0],tn[B][1],tn[B][2]*z],[tn[B+1][0],tn[B+1][1],tn[B+1][2]*z],.15,r));let M=[.8,.55,.2,0,-.15,-.15,-.3,-.35,-.3,-.15,-.15,.1,.5,1.2,2.2],y=(B,z)=>{let[w,k,$,J]=tn[B],ft=Math.max(0,Math.min(1,(k-z)/(k-J))),I=Math.asin(Math.pow(ft,1.25));return[w,z,$*Math.pow(Math.cos(I),.55)+.04]};for(let B=0;B<tn.length-1;B++)t.add(en(y(B,M[B]),y(B+1,M[B+1]),.1,"#a3271f"),en(y(B,M[B]-1.75+(B>12?.5:0)),y(B+1,M[B+1]-1.75+(B>11?.5:0)),.09,r));let T=Ut("#ffd977",{emissive:"#ffab2e",emissiveIntensity:n?1.7:.4});for(let B of[-15.4,-13.4,-11.4])t.add(zt(wt(l(_(1.25,1.35,.2,.08),r),l(_(.98,1.08,.24,.05),T),l(_(.09,1.1,.3,.02),s),l(_(1,.09,.3,.02),s)),B,1.45,B<-15?3.72:B<-13?3.95:4.12,.06,B<-15?-.12:-.08));let U=(B,z,w,k,$)=>{t.add(en([B,w+1.25,k],[z,w+1.25,k],.13,e));for(let J=0;J<=$;J++)t.add(l(N(.09,.13,1.2,7),i,B+(z-B)*J/$,w+.6,k))};U(-8.6,9.1,.05,-4.25,13),U(-17,-9.4,2.85,-3.7,6),U(9.8,13.6,1.9,-3,3),t.add(en([-17.3,4.7,-3],[-17.3,4.7,2.9],.13,r));for(let B=0;B<5;B++)t.add(l(N(.09,.13,1.3,7),i,-17.3,4.05,-3+B*1.47));let P=(B,z,w,k=1)=>zt(wt(l(_(.55,.7,.55,.1),Ut("#ffe08a",{emissive:"#ffb52e",emissiveIntensity:n?2.2:.5})),l(xt(.5,.4,4),r,0,.55,0,0,G/4),l(_(.66,.12,.66,.03),r,0,-.4,0),l(N(.07,.09,1.4,8),i,0,-1.1,0)),B,z,w,0,0,0,k);t.add(P(-17.2,6.1,2.7),P(-17.2,6.1,-2.9),P(9.6,3.6,-3.6,.85),P(-9.2,4.6,-3.8,.85));for(let B of[-7,-3.6,-.2,3.2,6.6])t.add(zt(wt(l(_(1.3,1.2,.16,.05),r),l(_(1.02,.92,.2,.03),Ut("#0d0a0c")),l(N(.27,.36,1.5,14),Ut("#33363f",{metalness:.5,roughness:.4}),0,-.05,.55,G/2),l(ee(.27,.07),r,0,-.05,1.28),l(_(1.25,.12,1,.04),"#8c1f1a",0,.82,.42,-.35)),B,-1.25,4.25));for(let B=0;B<5;B++)t.add(l(_(.62,.16,1.7,.04),e,-8.7+B*.55,2.25-B*.5,-2.9));let R=zt(wt(l(ee(.95,.11),i),...[0,1,2,3].map(B=>l(N(.06,.06,2.6,8),i,0,0,0,0,0,B*G/4)),l(ee(.5,.06),r),l(N(.2,.2,.22,12),r,0,0,0,G/2)),-13.7,4.65,2.1,0,.35);t.add(R,l(_(.4,1.9,.4,.06),i,-13.8,3.75,1.8));let F=(B,z,w,k=1)=>zt(wt(l(N(.62,.62,1.5,14),le,0,.75,0),l(N(.68,.68,.12,14),Ft(),0,.4,0),l(N(.68,.68,.12,14),Ft(),0,1.1,0)),B,z,w,0,0,0,k);t.add(F(-5.4,0,-3.2),F(-4,0,-3.4,.85),F(6.2,0,-3.2),F(10.6,1.8,-2.2,.9)),t.add(zt(wt(l(_(2,1,1.3,.08),le,0,.5,0),l(N(.64,.64,2,14),le,0,1.05,-.45,0,0,G/2),l(_(.2,1.15,1.36,.04),r,-.6,.55,0),l(_(.2,1.15,1.36,.04),r,.6,.55,0),...Array.from({length:14},(B,z)=>l(N(.17,.17,.07,10),r,-.75+z%7*.25,1.1+z%3*.07,.35+z%2*.22,.5+z,0,z*.7))),2.6,0,-3.1,0,-.2));let b=(B,z,w,k,$,J,ft)=>{let I=new xn(k,$,14,8),mt=new we(I,new Ye({map:Tn(J,(rt,lt,ct)=>Y1(rt,lt,ct,ft),512,Math.round(512*$/k)),side:ke,roughness:.9}));mt.position.set(B,z,w+.25),mt.castShadow=!0,t.add(mt,en([B-k/2-.6,z+$/2+.1,w],[B+k/2+.6,z+$/2+.1,w],.17,i),en([B-k/2-.3,z-$/2-.1,w],[B+k/2+.3,z-$/2-.1,w],.14,i),...[-1,1].map(rt=>l(it(.24,10),r,B+rt*(k/2+.6),z+$/2+.1,w))),a.push({g:I,o:I.attributes.position.array.slice(),w:k,h:$,f:B})},E=(B,z,w,k,$)=>t.add(l(N($*.6,$,k,12),i,B,z+k/2,w),l(it($*.95,10),r,B,z+k,w),...[.12,.3].map(J=>l(N($*1.08,$*1.08,.18,12),r,B,z+k*J,w)));E(-.4,0,-2,18.2,.46),E(8.6,0,-2,15.2,.4),E(-11.6,2.7,-2.2,11.8,.36);let O=B=>(z,w,k)=>Du(z,0,w/2,k/2,k*B,"#d6a13a");b(-.4,8.6,-1.9,10,5.2,"vGrande",(B,z,w)=>Xa(B,z,w,w/190)),b(-.4,13.9,-1.9,7.4,3.7,"vAlta",O(.3)),b(8.8,7.9,-1.9,6.6,4.2,"vProa",O(.3)),b(8.8,12.1,-1.9,4.8,2.7,"vProa2"),b(-11.6,11,-2.1,6,3.7,"vPopa",O(.3)),t.add(l(N(1.15,.85,1,14),i,-.4,16.6,-2),l(ee(1.15,.09),r,-.4,17.1,-2,G/2)),t.add(en([15,2.4,0],[24.4,5.9,0],.24,i),l(it(.32,10),r,24.4,5.9,0)),((B,z,w)=>{let k=new be;k.setAttribute("position",new ie([...B,...z,...w],3)),k.computeVertexNormals(),t.add(l(k,Ut("#22232e",{side:ke,roughness:.9})),en(B,z,.06,r),en(z,w,.06,r),en(B,w,.06,r))})([23.6,5.6,0],[9.4,14.2,-1.4],[13.6,5.3,.5]);let ot=Ut("#ff5a2e",{emissive:"#ff3a10",emissiveIntensity:2});t.add(zt(wt(l(N(.42,.75,2.4,10),r,-.2,-.9,0,0,0,-.75),l(_(1.5,.95,1.05,.25),r,.95,.2,0,0,0,-.1),l(_(1.15,.5,.8,.15),r,1.85,.1,0,0,0,-.15),l(_(1,.2,.7,.08),r,1.75,-.42,0,0,0,-.4),...[-1,1].flatMap(B=>[l(xt(.2,1.3,8),Rt,.35,.95,B*.42,0,0,.9),l(it(.15,8),ot,1.3,.45,B*.5),l(xt(.08,.3,6),Rt,2.2,-.25,B*.25,G),l(xt(.3,.8,5),"#a3271f",.35,.2,B*.75,B*1.1)])),19.2,2.7,0,0,0,.12,1.1));let L=[],H=(B,z)=>L.push(...B,...z);[[-.4,14.5,4.4],[8.6,12,3.6],[-11.6,12,3]].forEach(([B,z,w],k)=>{let $=k===2?2.8:0,J=k===2?-3.8:-4.25;for(let ft=-2;ft<=2;ft++)H([B+ft*.12,z,-2],[B+ft*w/4,$+1.2,J]);for(let ft=1;ft<9;ft++){let I=ft/10,mt=w/2*(1-I);H([B-mt,$+1.2+(z-$-1.2)*I,J+(-2-J)*I],[B+mt,$+1.2+(z-$-1.2)*I,J+(-2-J)*I])}}),H([24.2,5.9,0],[8.6,15,-2]),H([8.6,15,-2],[-.4,17.8,-2]),H([-.4,17.8,-2],[-11.6,14.3,-2.2]),H([-11.6,14.3,-2.2],[-17.4,4.7,0]);let W=[[[-17.2,6.6,2.7],[-11.6,9,-1.6]],[[-11.6,9,-1.6],[-.4,6.9,-1.2]],[[-.4,6.9,-1.2],[8.6,6.9,-1.2]],[[8.6,6.9,-1.2],[18,5,0]]],j=[];W.forEach(([B,z],w)=>{let k=B;for(let $=1;$<=9;$++){let J=$/9,ft=B.map((I,mt)=>I+(z[mt]-I)*J);ft[1]-=Math.sin(J*G)*.9,H(k,ft),k=ft,$<9&&j.push(ft)}});let Q=new be;Q.setAttribute("position",new ie(L,3)),t.add(new nr(Q,new vs({color:"#c9a46a",transparent:!0,opacity:.6})));let et=new xa(it(.15,8),Ut("#ffe9a8",{emissive:"#ffc04a",emissiveIntensity:n?2.4:.5}),j.length),at=new de;j.forEach((B,z)=>et.setMatrixAt(z,at.makeTranslation(B[0],B[1]-.18,B[2]))),t.add(et),t.add(en([-17.3,3.6,0],[-19,11,0],.12,i),l(it(.22,10),r,-19,11,0));let ut=new xn(4.6,2.9,14,5),vt=new we(ut,new Ye({map:Tn("jolly",(B,z,w)=>{B.fillStyle="#14151d",B.fillRect(0,0,z,w),Xa(B,z,w,w/175)},400,252),side:ke,roughness:.9}));vt.position.set(-21.1,9.3,0),vt.castShadow=!0,t.add(vt);let K=ut.attributes.position.array.slice(),dt=new Set([...a.map(B=>B.g),ut]);return R.traverse(B=>dt.add(B)),Wa(t,dt),{N:t,anima(B){a.forEach(({g:w,o:k,w:$,h:J,f:ft})=>{let I=w.attributes.position;for(let mt=0;mt<I.count;mt++){let rt=k[mt*3]/($/2),lt=k[mt*3+1]/(J/2);I.array[mt*3+2]=(1-rt*rt)*(1-lt*lt*.9)*(1.15+Math.sin(B*.9+ft)*.18)}I.needsUpdate=!0,w.computeVertexNormals()});let z=ut.attributes.position;for(let w=0;w<z.count;w++){let k=(2.3-K[w*3])/4.6;z.array[w*3+2]=Math.sin(k*7-B*3.2)*.5*k,z.array[w*3+1]=K[w*3+1]+Math.sin(k*5-B*2.4)*.16*k-k*.25,z.array[w*3]=K[w*3]}z.needsUpdate=!0,ut.computeVertexNormals(),R.rotation.z=Math.sin(B*.3)*.5}}}var Z1=n=>{let t=new tr(new _s({fog:!1,map:Tn("lugar"+n,(e,i)=>{let s=n===1?["#ffd968","#b87a12"]:n===2?["#eef1f5","#8d949e"]:n===3?["#eda56c","#8f4a1c"]:["#20222d","#20222d"];e.beginPath(),e.arc(i/2,i/2,i*.47,0,7),e.fillStyle="#090b10",e.fill();let r=e.createLinearGradient(0,0,0,i);r.addColorStop(0,s[0]),r.addColorStop(1,s[1]),e.beginPath(),e.arc(i/2,i/2,i*.42,0,7),e.fillStyle=r,e.fill(),e.lineWidth=5,e.strokeStyle="#f2c14e",e.stroke(),e.fillStyle=n<4?"#1b1206":"#f2c14e",e.font=`800 ${i*.44}px "Alegreya Sans",system-ui,sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText(n+"\xBA",i/2,i*.53)},128,128)}));return t.scale.setScalar(1.9),t.position.y=7.2,t};function m_(n,t,{hora:e,aoTocar:i}={}){let s=Ja(n,!0,!1),r=new wi,a=new Ie(30,1,.1,140),o=e??new Date().getHours()+new Date().getMinutes()/60,c=o<5.5||o>=18.7,h=!c&&(o>=16.5||o<7.5),u=c?["#090b10","#b4582a"]:h?["#e58a5c","#f4cf9a"]:["#5fb7bd","#e4efd6"];r.background=Tn("ceu"+u,(O,Y,ot)=>{let L=O.createLinearGradient(0,0,0,ot);if(L.addColorStop(0,u[0]),L.addColorStop(1,u[1]),O.fillStyle=L,O.fillRect(0,0,Y,ot),c){O.fillStyle="#fff";for(let H=0;H<60;H++)O.globalAlpha=.25+H%5*.12,O.fillRect(H*83%Y,H*47%(ot*.4),1.4,1.4);O.globalAlpha=1}},512,512),r.fog=new js(u[1],52,125);let f=Za(r,!0);f.position.set(9,20,17),f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-27,right:27,top:20,bottom:-16,far:62}),c?(f.color.set("#cfe2ff"),f.intensity=1.7):h&&f.color.set("#ffd0a0");let p=l(it(2.6,20),new Ai({color:c?"#f2c14e":"#fff0b8",fog:!1}),42,20,-62);p.castShadow=!1,r.add(p);let g=new xn(170,120,56,40);g.rotateX(-G/2);let v=new we(g,new Ye({color:c?"#142a38":"#1f8f8f",flatShading:!0,roughness:.42,metalness:.08}));v.position.set(0,-3.1,-24),v.receiveShadow=!0,r.add(v);let x=g.attributes.position.array.slice(),m=(O,Y,ot)=>zt(wt(l(ve("il",()=>new ys(5,3,7)),"#d9b878",0,0,0),l(ve("il2",()=>new ys(3.6,4.6,6)),"#3f8f5c",.4,1.6,-.5),l(N(.16,.24,4,6),le,-3,2.4,1,0,0,.18),...[0,1,2,3,4].map(L=>l(_(2,.12,.5,.05),"#3a8a4a",-3.35+Math.cos(L*1.257)*.8,4.35,1+Math.sin(L*1.257)*.8,0,-L*1.257,-.3))),O,-2.8,Y,0,0,0,ot);r.add(m(-31,-38,1.7),m(38,-46,2.1),m(-8,-66,2.3));let d=Yu(c),M=d.N;if(r.add(M),c){let O=new Ms("#ffc56b",150,34,1.6);O.position.set(-1,6.5,9),M.add(O);let Y=new Ms("#ffb04a",45,16,1.6);Y.position.set(-13,7,7),M.add(Y)}let y=[],T=O=>{y.forEach(H=>{M.remove(H),H.traverse(W=>W.isSprite&&W.material.dispose()),$a(H)}),y=[],O=O.slice(0,9);let Y=O.length,ot=Y>4,L=Y-1-(ot?1:0);O.forEach((H,W)=>{let j=yr(H.av);j.scale.setScalar(.8),j.userData.enfeite.visible=!1;let[Q,et,at]=W===0?[-11.5,2.74,1.3]:ot&&W===Y-1?[12.1,1.85,.9]:[L>1?-6.9+14.4*(W-1)/(L-1):0,0,W%2?2.5:.5];j.position.set(Q,et,at),j.rotation.y=-Q*.022,H.lugar&&j.add(Z1(H.lugar)),j.userData.quem=H,M.add(j),y.push(j)})};T(t);let U=0,P=0,R=()=>{let O=n.clientWidth||360,Y=n.clientHeight||420;s.setSize(O,Y,!1),a.aspect=O/Y,a.updateProjectionMatrix()};new ResizeObserver(R).observe(n),R();let F=new Ra,b=new yt;qu(n,{gira:O=>{P=-O*(a.aspect<1.2?.012:.5)},toca:O=>{let Y=n.getBoundingClientRect();b.set((O.clientX-Y.left)/Y.width*2-1,1-(O.clientY-Y.top)/Y.height*2),F.setFromCamera(b,a);let ot=F.intersectObjects(y,!0)[0];if(ot){let L=ot.object;for(;L&&!L.userData.quem;)L=L.parent;L&&(L.userData.acena(),i?.(L.userData.quem))}}});let E=(O,Y)=>{let ot=Cs()?0:1,L=O*ot,H=g.attributes.position;for(let at=0;at<H.count;at++){let ut=x[at*3],vt=x[at*3+2];H.array[at*3+1]=Math.sin(ut*.32+L*.8)*.24+Math.sin(vt*.46-L*.6+ut*.1)*.26}H.needsUpdate=!0,d.anima(L),M.rotation.z=Math.sin(L*.55)*.016,M.rotation.x=Math.sin(L*.42)*.014,M.position.y=Math.sin(L*.6)*.13;let W=Math.max(33,Math.min(a.aspect<1.5?39:46,92/a.aspect)),j=Math.max(.8,17-W*.268*a.aspect),Q=j>4;U=Math.max(-.75,Math.min(.75,U+P)),P*=.9,Math.abs(P)<(Q?5e-5:5e-4)&&(P=0);let et=(Q?0:1.8)+Math.max(-j,Math.min(j,-Math.cos(L*(Q?.14:.1))*j+(Q?U*j*2.7:0)));a.position.set(et+Math.sin(U)*(Q?4:14),6.6,W),a.lookAt(et,5.7,0),y.forEach(at=>at.userData.anima(O,Y,!ot)),s.render(r,a)};return E(Cs()?0:2,0),rc(n,E),{troca:T,bonecos:()=>y.length}}var J1=(n,t="#FFD36A")=>{let e=Tn("pl"+n,(s,r,a)=>{s.clearRect(0,0,r,a),s.fillStyle="#101827ee",s.beginPath(),s.roundRect(6,14,r-12,a-28,26),s.fill(),s.strokeStyle="#E5AD35",s.lineWidth=5,s.stroke(),s.fillStyle=t,s.font="800 54px Montserrat, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(n,r/2,a/2+3,r-50)},512,128),i=new tr(new _s({map:e,depthWrite:!1}));return i.scale.set(4.4,1.1,1),i},$1={ranking:()=>[[0,1.5,"#eeb02c"],[-2.1,1,"#bcc6cf"],[2.1,.7,"#b5733a"]].map(([n,t,e])=>l(_(2,t,2,.18),e,n,t/2,0)).concat(zt(wt(l(N(.5,.2,.8,16),Z(),0,.8,0),l(N(.12,.12,.5,8),Z(),0,.25,0),l(N(.42,.5,.2,14),Z(),0,.1,0)),0,1.5,0)),guerras:()=>[l(N(2.4,2.6,.4,22),"#7b4829",0,.2,0),...[-1,1].map(n=>zt(wt(l(_(.34,3.8,.14,.05),Ft(),0,1.9,0),l(_(1.2,.24,.34,.08),Z(),0,.1,0),l(_(.3,.8,.3,.1),Yt,0,-.4,0)),n*1.25,1.1,n*.1,0,0,n*.6))],ficha:()=>[l(_(3.2,4.2,.4,.18),le,0,2.3,0),l(_(2.7,3.6,.2,.1),"#F2E9D8",0,2.35,.18),l(it(.42,16),Ct,-.6,3.3,.24),...[0,1,2,3].map(n=>l(_(n?2:.9,.13,.06,.03),"#8a5530",n?0:.6,n?2.6-n*.45:3.3,.32)),...[-1,1].map(n=>l(N(.17,.2,1,8),Yt,n*1.3,.3,0))],expedicoes:()=>[l(_(3.6,.3,2.3,.1),le,0,1.35,0),...[-1,1].flatMap(n=>[-1,1].map(t=>l(N(.14,.17,1.3,8),Yt,n*1.5,.65,t*.85))),l(_(2.8,.06,1.7,.02),"#ead6a3",0,1.54,0,0,.12),...[-1,0,1].map(n=>l(_(.36,.05,.12,.02),"#8a5530",n*.55,1.6,n*.2,0,-.35)),l(_(.5,.06,.13,.02),"#c5351f",1,1.6,.42,0,.8),l(_(.5,.06,.13,.02),"#c5351f",1,1.6,.42,0,-.8),zt(wt(l(N(.16,.16,.8,12),le),l(N(.22,.22,.8,12),Z(),0,.75,0)),-1.2,1.75,-.5,0,.4,1.4)],bau:()=>[l(_(2.4,1.2,1.5,.12),le,0,.6,0),zt(wt(l(N(.75,.75,2.4,18),"#6b3f22",0,0,0,0,0,G/2)),0,1.75,-.75),...[-.8,.8].map(n=>l(_(.26,1.3,1.58,.05),Z(),n,.62,0)),...Array.from({length:22},(n,t)=>l(N(.19,.19,.07,12),Z(),Math.sin(t*2.4)*.13*Math.sqrt(t)*1.6,1.25+t%4*.06,Math.cos(t*2.4)*.1*Math.sqrt(t),.3*(t%3),0,.2*(t%5)))],pirata:()=>[...[-1,1].map(n=>l(N(.16,.2,4,10),le,n*2,2,0)),l(N(.14,.14,4.4,10),le,0,3.9,0,0,0,G/2),...[0,1,2].map(n=>l(_(1,1.7,.3,.14),["#c5351f","#2d4394","#663a94"][n],(n-1)*1.25,2.75,0)),l(_(1.1,2.4,.1,.05),"#bfe0ea",0,1.2,-1.4),l(_(1.4,2.7,.08,.05),Z(),0,1.2,-1.46)]};function g_(n,t,{lugares:e=[],turma:i=[],aoChegar:s,aoMoeda:r}={}){let a=Ja(n,!0,!1),o=new wi,c=new Ie(50,1,.1,220),h=27;o.background=Tn("ceumundo",(w,k,$)=>{let J=w.createLinearGradient(0,0,0,$);J.addColorStop(0,"#3f9fd0"),J.addColorStop(.62,"#bfe6ea"),J.addColorStop(1,"#f6dfa6"),w.fillStyle=J,w.fillRect(0,0,k,$)},64,512),o.fog=new js("#cbe7e2",55,150);let u=Za(o,!0),f=new D(14,26,16);u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:80}),o.add(u.target);let p=new xn(320,320,56,56);p.rotateX(-G/2);let g=new we(p,new Ye({color:"#2aa3a8",flatShading:!0,roughness:.5}));g.position.y=-1.1,o.add(g);let v=p.attributes.position.array.slice(),x=new Ce,m=[];o.add(x),x.add(l(ve("areia",()=>new Ci(h+1,h+7,2.4,56)),"#e9cd8c",0,-1.2,0),l(ve("grama",()=>new Ci(15,16,.24,44)),"#79b557",0,-.02,0));let d=(w,k)=>{let $=Math.hypot(k[0]-w[0],k[1]-w[1])/1.5|0;for(let J=1;J<$;J++)x.add(l(N(.55,.6,.14,9),J%2?"#c9b48a":"#b9a276",w[0]+(k[0]-w[0])*J/$+(J%2-.5)*.5,.1,w[1]+(k[1]-w[1])*J/$))},M=(w,k,$)=>{m.push([w,k,.7]),x.add(zt(wt(...[0,1,2,3,4].map(J=>l(N(.3-J*.03,.36-J*.03,1.3,9),J%2?"#8a5a34":"#9b683d",Math.sin(J*.25)*.5,.6+J*1.15,0,0,0,-.1-J*.03)),...Array.from({length:7},(J,ft)=>zt(wt(l(_(2.4,.18,.75,.08),ft%2?"#3a8a4a":"#4a9c55",1.15,-.1,0,0,0,-.2),l(_(1.3,.16,.55,.07),ft%2?"#3a8a4a":"#4a9c55",2.7,-.75,0,0,0,-.75)),.5,6,0,0,ft*G*2/7,0)),...[0,1,2].map(J=>l(it(.27,10),"#6b3f22",.5+Math.sin(J*2.1)*.4,5.7,Math.cos(J*2.1)*.4))),w,0,k,0,w*2,0,$))};[[-22,-9,1.1],[-20,11,1],[21,-11,1.15],[22,9,.95],[9,22,1],[-9,23,1.1],[14,-19,1],[-13,-20,1.05]].forEach(w=>M(...w)),Array.from({length:26},(w,k)=>{let $=k*2.4,J=9+k*.62;x.add(k%3?l(it(.28+k%4*.09,9),["#c5351f","#eeb02c","#ef9db2"][k%3],Math.sin($)*J,.12,Math.cos($)*J):l(it(.5,10),"#8f948f",Math.sin($)*J,.1,Math.cos($)*J))});for(let w=0;w<11;w++)x.add(l(_(5,.3,1.35,.06),w%2?"#9b683d":"#8a5a34",0,.05,-h+1-w*1.45));for(let w=0;w<5;w++)for(let k of[-1,1])x.add(l(N(.22,.26,3,9),Yt,k*2.5,-.6,-h-w*3.4));let y=Yu(!1);y.N.position.set(0,3.1,-h-21.5),o.add(y.N);let T=[];e.forEach(w=>{let k=zt(wt($1[w.id]()),w.x,.08,w.z,0,Math.atan2(-w.x,-w.z),0,1.15);x.add(k),d([0,0],[w.x,w.z]),m.push([w.x,w.z,2.3]);let $=J1(w.nome);$.position.set(w.x,6.6,w.z),o.add($);let J=new we(ve("aro",()=>new ur(3.7,.1,8,44).rotateX(G/2)),new Ai({color:"#FFD36A",transparent:!0,opacity:.6}));J.position.set(w.x,.2,w.z),o.add(J),T.push([$,J])}),Wa(x);let U=i.map(w=>{let k=yr(w.av);return k.scale.setScalar(.62),k.position.set(w.x,.08,w.z),k.rotation.y=Math.atan2(-w.x,-w.z),o.add(k),Wa(k),m.push([w.x,w.z,.8]),k}),P=Array.from({length:15},(w,k)=>{let $=k*2.4+.5,J=6+k*1.18,ft=l(N(.42,.42,.12,20),Z(),Math.sin($)*J,1.1,Math.cos($)*J,G/2);return m.some(([I,mt,rt])=>Math.hypot(ft.position.x-I,ft.position.z-mt)<rt+.7)&&ft.position.set(Math.sin($)*4.6,1.1,Math.cos($)*4.6),o.add(ft),ft}),R,F=w=>{let k=R?.position.clone()??new D(0,.1,3),$=R?.rotation.y??G;R&&(o.remove(R),$a(R)),R=yr(w),R.userData.enfeite.visible=!1,R.scale.setScalar(.62),R.position.copy(k),R.rotation.y=$,o.add(R)};F(t);let b=new Set,E={x:0,y:0},O=0,Y=.34,ot=0,L=!0,H=0,W=0,j=null,Q=0,et=!1,at=new D(0,2,3),ut={ArrowUp:"f",KeyW:"f",ArrowDown:"t",KeyS:"t",ArrowLeft:"e",KeyA:"e",ArrowRight:"d",KeyD:"d"},vt=()=>{L&&!et&&(ot=9,L=!1)};addEventListener("keydown",w=>{et||!n.offsetParent||/INPUT|TEXTAREA|SELECT/.test(w.target.tagName)||(ut[w.code]?(b.add(ut[w.code]),w.preventDefault()):w.code==="Space"&&w.target.tagName!=="BUTTON"&&(vt(),w.preventDefault()))}),addEventListener("keyup",w=>b.delete(ut[w.code])),addEventListener("blur",()=>b.clear());let K=null;n.addEventListener("pointerdown",w=>{K=[w.pointerId,w.clientX,w.clientY];try{n.setPointerCapture(w.pointerId)}catch{}}),n.addEventListener("pointermove",w=>{K?.[0]===w.pointerId&&(O-=(w.clientX-K[1])*.007,Y=Math.min(1.1,Math.max(.1,Y+(w.clientY-K[2])*.004)),K[1]=w.clientX,K[2]=w.clientY)});for(let w of["pointerup","pointercancel"])n.addEventListener(w,()=>K=null);let dt=()=>{let w=n.clientWidth||360,k=n.clientHeight||480;a.setSize(w,k,!1),c.aspect=w/k,c.fov=w<k?62:50,c.updateProjectionMatrix()};new ResizeObserver(dt).observe(n),dt();let B=(w,k)=>(Math.hypot(w,k)<h-.6||Math.abs(w)<2.1&&k<0&&k>-h-13.5)&&!m.some(([$,J,ft])=>Math.hypot(w-$,k-J)<ft+.45),z=(w,k)=>{k=Math.min(k||0,.05);let $=Cs(),J=(b.has("d")?1:0)-(b.has("e")?1:0)+E.x,ft=(b.has("f")?1:0)-(b.has("t")?1:0)+E.y;et&&(J=ft=0);let I=Math.min(1,Math.hypot(J,ft));if(W+=((I>.12?I*7.6:0)-W)*Math.min(1,k*10),I>.12){let ht=Math.atan2(J,-ft)+O,Lt=Math.atan2(Math.sin(ht),Math.cos(ht))-R.rotation.y;Lt=Math.atan2(Math.sin(Lt),Math.cos(Lt)),R.rotation.y+=Lt*Math.min(1,k*12)}let mt=Math.sin(R.rotation.y)*W*k,rt=Math.cos(R.rotation.y)*W*k,lt=R.position;B(lt.x+mt,lt.z+rt)?(lt.x+=mt,lt.z+=rt):B(lt.x+mt,lt.z)?lt.x+=mt:B(lt.x,lt.z+rt)&&(lt.z+=rt),ot-=24*k,lt.y+=ot*k;let ct=lt.z<-h+1?.22:.1;lt.y<=ct&&(lt.y=ct,ot=0,L=!0),R.userData.anima(w,k,$);let Dt=R.userData.partes;H+=W*k*1.55;let St=Math.min(1,W/5),A=Math.sin(H);(R.userData.av.ps!==4||St>.1)&&(Dt.pE.rotation.x=A*.75*St,Dt.pD.rotation.x=-A*.75*St),St>.05&&(Dt.bE.rotation.x=-A*.8*St,Dt.bD.rotation.x=A*.5*St-.3,Dt.tr.position.y+=Math.abs(A)*.09*St),L||(Dt.bE.rotation.x=-2.5,Dt.pE.rotation.x=-.5,Dt.pD.rotation.x=.4),$||U.forEach((ht,pt)=>{ht.scale.y=.62+Math.sin(w*1.8+pt)*.006,ht.rotation.z=Math.sin(w*1.1+pt*2)*.02}),y.anima($?0:w);let S=p.attributes.position;for(let ht=0;ht<S.count;ht++)S.array[ht*3+1]=Math.sin(v[ht*3]*.2+($?0:w)*.8)*.22+Math.sin(v[ht*3+2]*.25-($?0:w)*.6)*.22;S.needsUpdate=!0,P.forEach((ht,pt)=>{ht.visible&&($||(ht.rotation.z=w*2+pt),Math.hypot(ht.position.x-lt.x,ht.position.z-lt.z)<1.1&&lt.y<1.8&&(ht.visible=!1,r?.(++Q,P.length)))});let X=null;e.forEach((ht,pt)=>{let Lt=Math.hypot(ht.x-lt.x,ht.z-lt.z)<4.5;Lt&&(X=ht),T[pt][1].material.opacity=Lt?1:.5}),X!==j&&(j=X,s?.(X)),at.lerp(new D(lt.x,lt.y*.6+2.5,lt.z),Math.min(1,k*9||1));let gt=c.aspect<1?12.5:11.5;c.position.set(at.x+Math.sin(O)*Math.cos(Y)*gt,at.y+Math.sin(Y)*gt,at.z+Math.cos(O)*Math.cos(Y)*gt),c.lookAt(at),u.position.copy(lt).add(f),u.target.position.copy(lt),a.render(o,c)};return z(0,0),rc(n,z),{troca:F,joy:(w,k)=>{E.x=w,E.y=k},pula:vt,para:w=>{et=w,b.clear(),E.x=E.y=0},moedas:()=>P.filter(w=>w.visible).map(w=>[w.position.x,w.position.z]),onde:()=>[R.position.x,R.position.y,R.position.z],vai:(w,k)=>R.position.set(w,.1,k),acena:()=>R.userData.acena(),desenhos:()=>a.info.render}}export{li as COR,P1 as CORN,Rs as PECAS,l_ as SKIN,xr as SKINS,h_ as TOTAL,o_ as amostra,yr as boneco,Cs as calmo,m_ as conves,f_ as doNick,d_ as foto,Ya as limpa,g_ as mundo,c_ as nomes,z1 as origem,p_ as palco,u_ as sorteia,k1 as travada};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
