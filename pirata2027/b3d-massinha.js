var pd=0,Ec=1,md=2;var cu=1,jl=2,Xn=3,fi=0,ln=1,Xt=2;var hi=0,ys=1,Ac=2,wc=3,Cc=4,gd=5,Li=100,_d=101,vd=102,Rc=103,Pc=104,yd=200,xd=201,Md=202,bd=203,sl=204,rl=205,Sd=206,Td=207,Ed=208,Ad=209,wd=210,Cd=211,Rd=212,Pd=213,Ld=214,Id=0,Dd=1,Ud=2,da=3,Nd=4,Od=5,Fd=6,Bd=7,hu=0,zd=1,kd=2,ui=0,Gd=1,Vd=2,Hd=3,Wd=4,Xd=5,qd=6;var uu=300,bs=301,Ss=302,al=303,ol=304,Wa=306,Fi=1e3,Tn=1001,ll=1002,an=1003,Lc=1004;var xo=1005;var mn=1006,Yd=1007;var ir=1008;var di=1009,Zd=1010,Jd=1011,Ql=1012,du=1013,li=1014,ci=1015,sr=1016,fu=1017,pu=1018,Ui=1020,$d=1021,En=1023,Kd=1024,jd=1025,Ni=1026,Ts=1027,Qd=1028,mu=1029,ef=1030,gu=1031,_u=1033,Mo=33776,bo=33777,So=33778,To=33779,Ic=35840,Dc=35841,Uc=35842,Nc=35843,vu=36196,Oc=37492,Fc=37496,Bc=37808,zc=37809,kc=37810,Gc=37811,Vc=37812,Hc=37813,Wc=37814,Xc=37815,qc=37816,Yc=37817,Zc=37818,Jc=37819,$c=37820,Kc=37821,Eo=36492,jc=36494,Qc=36495,tf=36283,eh=36284,th=36285,nh=36286;var fa=2300,pa=2301,Ao=2302,ih=2400,sh=2401,rh=2402;var yu=3e3,Oi=3001,nf=3200,sf=3201,xu=0,rf=1,gn="",Ft="srgb",$n="srgb-linear",ec="display-p3",Xa="display-p3-linear",ma="linear",Tt="srgb",ga="rec709",_a="p3";var Ji=7680;var ah=519,af=512,of=513,lf=514,Mu=515,cf=516,hf=517,uf=518,df=519,cl=35044;var oh="300 es",hl=1035,Zn=2e3,va=2001,pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wo=Math.PI/180,ul=180/Math.PI;function Jn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function Yt(n,e,t){return Math.max(e,Math.min(t,n))}function ff(n,e){return(n%e+e)%e}function Co(n,e,t){return(1-t)*n+t*e}function lh(n){return(n&n-1)===0&&n!==0}function dl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class n{constructor(e,t,i,s,r,o,l,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,c,h)}set(e,t,i,s,r,o,l,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],c=i[6],h=i[1],u=i[4],d=i[7],p=i[2],_=i[5],v=i[8],x=s[0],g=s[3],f=s[6],M=s[1],y=s[4],E=s[7],O=s[2],D=s[5],P=s[8];return r[0]=o*x+l*M+c*O,r[3]=o*g+l*y+c*D,r[6]=o*f+l*E+c*P,r[1]=h*x+u*M+d*O,r[4]=h*g+u*y+d*D,r[7]=h*f+u*E+d*P,r[2]=p*x+_*M+v*O,r[5]=p*g+_*y+v*D,r[8]=p*f+_*E+v*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*l*h-i*r*u+i*l*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],h=e[7],u=e[8],d=u*o-l*h,p=l*c-u*r,_=h*r-o*c,v=t*d+i*p+s*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=d*x,e[1]=(s*h-u*i)*x,e[2]=(l*i-s*o)*x,e[3]=p*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-l*t)*x,e[6]=_*x,e[7]=(i*c-h*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*l)+o+e,-s*h,s*c,-s*(-h*o+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Ro.makeScale(e,t)),this}rotate(e){return this.premultiply(Ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ro=new st;function bu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pf(){let n=ya("canvas");return n.style.display="block",n}var ch={};function js(n){n in ch||(ch[n]=!0,console.warn(n))}var hh=new st().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),uh=new st().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Nr={[$n]:{transfer:ma,primaries:ga,toReference:n=>n,fromReference:n=>n},[Ft]:{transfer:Tt,primaries:ga,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Xa]:{transfer:ma,primaries:_a,toReference:n=>n.applyMatrix3(uh),fromReference:n=>n.applyMatrix3(hh)},[ec]:{transfer:Tt,primaries:_a,toReference:n=>n.convertSRGBToLinear().applyMatrix3(uh),fromReference:n=>n.applyMatrix3(hh).convertLinearToSRGB()}},mf=new Set([$n,Xa]),gt={enabled:!0,_workingColorSpace:$n,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!mf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Nr[e].toReference,s=Nr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Nr[n].primaries},getTransfer:function(n){return n===gn?ma:Nr[n].transfer}};function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $i,xa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$i===void 0&&($i=ya("canvas")),$i.width=e.width,$i.height=e.height;let i=$i.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=$i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xs(t[i]/255)*255):t[i]=xs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gf=0,Ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Jn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Lo(s[o].image)):r.push(Lo(s[o]))}else r=Lo(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Lo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _f=0,_n=class n extends pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Tn,s=Tn,r=mn,o=ir,l=En,c=di,h=n.DEFAULT_ANISOTROPY,u=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Jn(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(js("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Oi?Ft:gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return js("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ft?Oi:yu}set encoding(e){js("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Oi?Ft:gn}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=uu;_n.DEFAULT_ANISOTROPY=1;var At=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],u=c[4],d=c[8],p=c[1],_=c[5],v=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(v+g)<.1&&Math.abs(h+_+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(h+1)/2,E=(_+1)/2,O=(f+1)/2,D=(u+p)/4,P=(d+x)/4,k=(v+g)/4;return y>E&&y>O?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=D/i,r=P/i):E>O?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=D/s,r=k/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=P/r,s=k/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-v)*(g-v)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(g-v)/M,this.y=(d-x)/M,this.z=(p-u)/M,this.w=Math.acos((h+_+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends pi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(js("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Oi?Ft:gn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new _n(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends fl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ba=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pl=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let c=i[s+0],h=i[s+1],u=i[s+2],d=i[s+3],p=r[o+0],_=r[o+1],v=r[o+2],x=r[o+3];if(l===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(l===1){e[t+0]=p,e[t+1]=_,e[t+2]=v,e[t+3]=x;return}if(d!==x||c!==p||h!==_||u!==v){let g=1-l,f=c*p+h*_+u*v+d*x,M=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let O=Math.sqrt(y),D=Math.atan2(O,f*M);g=Math.sin(g*D)/O,l=Math.sin(l*D)/O}let E=l*M;if(c=c*g+p*E,h=h*g+_*E,u=u*g+v*E,d=d*g+x*E,g===1-l){let O=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=O,h*=O,u*=O,d*=O}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o],p=r[o+1],_=r[o+2],v=r[o+3];return e[t]=l*v+u*d+c*_-h*p,e[t+1]=c*v+u*p+h*d-l*_,e[t+2]=h*v+u*_+l*p-c*d,e[t+3]=u*v-l*d-c*p-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,c=Math.sin,h=l(i/2),u=l(s/2),d=l(r/2),p=c(i/2),_=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=p*u*d+h*_*v,this._y=h*_*d-p*u*v,this._z=h*u*v+p*_*d,this._w=h*u*d-p*_*v;break;case"YXZ":this._x=p*u*d+h*_*v,this._y=h*_*d-p*u*v,this._z=h*u*v-p*_*d,this._w=h*u*d+p*_*v;break;case"ZXY":this._x=p*u*d-h*_*v,this._y=h*_*d+p*u*v,this._z=h*u*v+p*_*d,this._w=h*u*d-p*_*v;break;case"ZYX":this._x=p*u*d-h*_*v,this._y=h*_*d+p*u*v,this._z=h*u*v-p*_*d,this._w=h*u*d+p*_*v;break;case"YZX":this._x=p*u*d+h*_*v,this._y=h*_*d+p*u*v,this._z=h*u*v-p*_*d,this._w=h*u*d-p*_*v;break;case"XZY":this._x=p*u*d-h*_*v,this._y=h*_*d-p*u*v,this._z=h*u*v+p*_*d,this._w=h*u*d+p*_*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],c=t[9],h=t[2],u=t[6],d=t[10],p=i+l+d;if(p>0){let _=.5/Math.sqrt(p+1);this._w=.25/_,this._x=(u-c)*_,this._y=(r-h)*_,this._z=(o-s)*_}else if(i>l&&i>d){let _=2*Math.sqrt(1+i-l-d);this._w=(u-c)/_,this._x=.25*_,this._y=(s+o)/_,this._z=(r+h)/_}else if(l>d){let _=2*Math.sqrt(1+l-i-d);this._w=(r-h)/_,this._x=(s+o)/_,this._y=.25*_,this._z=(c+u)/_}else{let _=2*Math.sqrt(1+d-i-l);this._w=(o-s)/_,this._x=(r+h)/_,this._y=(c+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+o*l+s*h-r*c,this._y=s*u+o*c+r*l-i*h,this._z=r*u+o*h+i*c-s*l,this._w=o*u-i*l-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,l=o*e._w+i*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-l*l;if(c<=Number.EPSILON){let _=1-t;return this._w=_*o+t*this._w,this._x=_*i+t*this._x,this._y=_*s+t*this._y,this._z=_*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,l),d=Math.sin((1-t)*u)/h,p=Math.sin(t*u)/h;return this._w=o*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,c=e.w,h=2*(o*s-l*i),u=2*(l*t-r*s),d=2*(r*i-o*t);return this.x=t+c*h+o*d-l*u,this.y=i+c*u+l*h-r*d,this.z=s+c*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*o-i*c,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Io.copy(this).projectOnVector(e),this.sub(Io)}reflect(e){return this.sub(Io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Io=new F,dh=new mi,jn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),Fr.subVectors(this.max,Vs),Ki.subVectors(e.a,Vs),ji.subVectors(e.b,Vs),Qi.subVectors(e.c,Vs),ii.subVectors(ji,Ki),si.subVectors(Qi,ji),Ai.subVectors(Ki,Qi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Ai.z,Ai.y,ii.z,0,-ii.x,si.z,0,-si.x,Ai.z,0,-Ai.x,-ii.y,ii.x,0,-si.y,si.x,0,-Ai.y,Ai.x,0];return!Do(t,Ki,ji,Qi,Fr)||(t=[1,0,0,0,1,0,0,0,1],!Do(t,Ki,ji,Qi,Fr))?!1:(Br.crossVectors(ii,si),t=[Br.x,Br.y,Br.z],Do(t,Ki,ji,Qi,Fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new F,new F,new F,new F,new F,new F,new F,new F],Mn=new F,Or=new jn,Ki=new F,ji=new F,Qi=new F,ii=new F,si=new F,Ai=new F,Vs=new F,Fr=new F,Br=new F,wi=new F;function Do(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){wi.fromArray(n,r);let l=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=e.dot(wi),h=t.dot(wi),u=i.dot(wi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>l)return!1}return!0}var vf=new jn,Hs=new F,Uo=new F,gi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Hs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(Uo)),this.expandByPoint(Hs.copy(e.center).sub(Uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new F,No=new F,zr=new F,ri=new F,Oo=new F,kr=new F,Fo=new F,rr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){No.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(No);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zr),l=ri.dot(this.direction),c=-ri.dot(zr),h=ri.lengthSq(),u=Math.abs(1-o*o),d,p,_,v;if(u>0)if(d=o*c-l,p=o*l-c,v=r*u,d>=0)if(p>=-v)if(p<=v){let x=1/u;d*=x,p*=x,_=d*(d+o*p+2*l)+p*(o*d+p+2*c)+h}else p=r,d=Math.max(0,-(o*p+l)),_=-d*d+p*(p+2*c)+h;else p=-r,d=Math.max(0,-(o*p+l)),_=-d*d+p*(p+2*c)+h;else p<=-v?(d=Math.max(0,-(-o*r+l)),p=d>0?-r:Math.min(Math.max(-r,-c),r),_=-d*d+p*(p+2*c)+h):p<=v?(d=0,p=Math.min(Math.max(-r,-c),r),_=p*(p+2*c)+h):(d=Math.max(0,-(o*r+l)),p=d>0?r:Math.min(Math.max(-r,-c),r),_=-d*d+p*(p+2*c)+h);else p=o>0?-r:r,d=Math.max(0,-(o*p+l)),_=-d*d+p*(p+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(No).addScaledVector(zr,p),_}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(i=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(i=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(l=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(l=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,i,s,r){Oo.subVectors(t,e),kr.subVectors(i,e),Fo.crossVectors(Oo,kr);let o=this.direction.dot(Fo),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;ri.subVectors(this.origin,e);let c=l*this.direction.dot(kr.crossVectors(ri,kr));if(c<0)return null;let h=l*this.direction.dot(Oo.cross(ri));if(h<0||c+h>o)return null;let u=-l*ri.dot(Fo);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class n{constructor(e,t,i,s,r,o,l,c,h,u,d,p,_,v,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,c,h,u,d,p,_,v,x,g)}set(e,t,i,s,r,o,l,c,h,u,d,p,_,v,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=l,f[13]=c,f[2]=h,f[6]=u,f[10]=d,f[14]=p,f[3]=_,f[7]=v,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),o=1/es.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*u,_=o*d,v=l*u,x=l*d;t[0]=c*u,t[4]=-c*d,t[8]=h,t[1]=_+v*h,t[5]=p-x*h,t[9]=-l*c,t[2]=x-p*h,t[6]=v+_*h,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,_=c*d,v=h*u,x=h*d;t[0]=p+x*l,t[4]=v*l-_,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-l,t[2]=_*l-v,t[6]=x+p*l,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,_=c*d,v=h*u,x=h*d;t[0]=p-x*l,t[4]=-o*d,t[8]=v+_*l,t[1]=_+v*l,t[5]=o*u,t[9]=x-p*l,t[2]=-o*h,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,_=o*d,v=l*u,x=l*d;t[0]=c*u,t[4]=v*h-_,t[8]=p*h+x,t[1]=c*d,t[5]=x*h+p,t[9]=_*h-v,t[2]=-h,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,_=o*h,v=l*c,x=l*h;t[0]=c*u,t[4]=x-p*d,t[8]=v*d+_,t[1]=d,t[5]=o*u,t[9]=-l*u,t[2]=-h*u,t[6]=_*d+v,t[10]=p-x*d}else if(e.order==="XZY"){let p=o*c,_=o*h,v=l*c,x=l*h;t[0]=c*u,t[4]=-d,t[8]=h*u,t[1]=p*d+x,t[5]=o*u,t[9]=_*d-v,t[2]=v*d-_,t[6]=l*u,t[10]=x*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,xf)}lookAt(e,t,i){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ai.crossVectors(i,hn),ai.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ai.crossVectors(i,hn)),ai.normalize(),Gr.crossVectors(hn,ai),s[0]=ai.x,s[4]=Gr.x,s[8]=hn.x,s[1]=ai.y,s[5]=Gr.y,s[9]=hn.y,s[2]=ai.z,s[6]=Gr.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],c=i[8],h=i[12],u=i[1],d=i[5],p=i[9],_=i[13],v=i[2],x=i[6],g=i[10],f=i[14],M=i[3],y=i[7],E=i[11],O=i[15],D=s[0],P=s[4],k=s[8],b=s[12],A=s[1],z=s[5],J=s[9],le=s[13],U=s[2],W=s[6],q=s[10],K=s[14],ee=s[3],ne=s[7],oe=s[11],de=s[15];return r[0]=o*D+l*A+c*U+h*ee,r[4]=o*P+l*z+c*W+h*ne,r[8]=o*k+l*J+c*q+h*oe,r[12]=o*b+l*le+c*K+h*de,r[1]=u*D+d*A+p*U+_*ee,r[5]=u*P+d*z+p*W+_*ne,r[9]=u*k+d*J+p*q+_*oe,r[13]=u*b+d*le+p*K+_*de,r[2]=v*D+x*A+g*U+f*ee,r[6]=v*P+x*z+g*W+f*ne,r[10]=v*k+x*J+g*q+f*oe,r[14]=v*b+x*le+g*K+f*de,r[3]=M*D+y*A+E*U+O*ee,r[7]=M*P+y*z+E*W+O*ne,r[11]=M*k+y*J+E*q+O*oe,r[15]=M*b+y*le+E*K+O*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],c=e[9],h=e[13],u=e[2],d=e[6],p=e[10],_=e[14],v=e[3],x=e[7],g=e[11],f=e[15];return v*(+r*c*d-s*h*d-r*l*p+i*h*p+s*l*_-i*c*_)+x*(+t*c*_-t*h*p+r*o*p-s*o*_+s*h*u-r*c*u)+g*(+t*h*d-t*l*_-r*o*d+i*o*_+r*l*u-i*h*u)+f*(-s*l*u-t*c*d+t*l*p+s*o*d-i*o*p+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],h=e[7],u=e[8],d=e[9],p=e[10],_=e[11],v=e[12],x=e[13],g=e[14],f=e[15],M=d*g*h-x*p*h+x*c*_-l*g*_-d*c*f+l*p*f,y=v*p*h-u*g*h-v*c*_+o*g*_+u*c*f-o*p*f,E=u*x*h-v*d*h+v*l*_-o*x*_-u*l*f+o*d*f,O=v*d*c-u*x*c-v*l*p+o*x*p+u*l*g-o*d*g,D=t*M+i*y+s*E+r*O;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/D;return e[0]=M*P,e[1]=(x*p*r-d*g*r-x*s*_+i*g*_+d*s*f-i*p*f)*P,e[2]=(l*g*r-x*c*r+x*s*h-i*g*h-l*s*f+i*c*f)*P,e[3]=(d*c*r-l*p*r-d*s*h+i*p*h+l*s*_-i*c*_)*P,e[4]=y*P,e[5]=(u*g*r-v*p*r+v*s*_-t*g*_-u*s*f+t*p*f)*P,e[6]=(v*c*r-o*g*r-v*s*h+t*g*h+o*s*f-t*c*f)*P,e[7]=(o*p*r-u*c*r+u*s*h-t*p*h-o*s*_+t*c*_)*P,e[8]=E*P,e[9]=(v*d*r-u*x*r-v*i*_+t*x*_+u*i*f-t*d*f)*P,e[10]=(o*x*r-v*l*r+v*i*h-t*x*h-o*i*f+t*l*f)*P,e[11]=(u*l*r-o*d*r-u*i*h+t*d*h+o*i*_-t*l*_)*P,e[12]=O*P,e[13]=(u*x*s-v*d*s+v*i*p-t*x*p-u*i*g+t*d*g)*P,e[14]=(v*l*s-o*x*s-v*i*c+t*x*c+o*i*g-t*l*g)*P,e[15]=(o*d*s-u*l*s+u*i*c-t*d*c-o*i*p+t*l*p)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,c=e.z,h=r*o,u=r*l;return this.set(h*o+i,h*l-s*c,h*c+s*l,0,h*l+s*c,u*l+i,u*c-s*o,0,h*c-s*l,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,c=t._w,h=r+r,u=o+o,d=l+l,p=r*h,_=r*u,v=r*d,x=o*u,g=o*d,f=l*d,M=c*h,y=c*u,E=c*d,O=i.x,D=i.y,P=i.z;return s[0]=(1-(x+f))*O,s[1]=(_+E)*O,s[2]=(v-y)*O,s[3]=0,s[4]=(_-E)*D,s[5]=(1-(p+f))*D,s[6]=(g+M)*D,s[7]=0,s[8]=(v+y)*P,s[9]=(g-M)*P,s[10]=(1-(p+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),o=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);let h=1/r,u=1/o,d=1/l;return bn.elements[0]*=h,bn.elements[1]*=h,bn.elements[2]*=h,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,t.setFromRotationMatrix(bn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,o,l=Zn){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),_,v;if(l===Zn)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(l===va)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=Zn){let c=this.elements,h=1/(t-e),u=1/(i-s),d=1/(o-r),p=(t+e)*h,_=(i+s)*u,v,x;if(l===Zn)v=(o+r)*d,x=-2*d;else if(l===va)v=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-_,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},es=new F,bn=new _t,yf=new F(0,0,0),xf=new F(1,1,1),ai=new F,Gr=new F,hn=new F,fh=new _t,ph=new mi,Sa=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],c=s[1],h=s[5],u=s[9],d=s[2],p=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,_),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,_),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,_),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,_));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ph.setFromEuler(this),this.setFromQuaternion(ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sa.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mf=0,mh=new F,ts=new mi,Vn=new _t,Vr=new F,Ws=new F,bf=new F,Sf=new mi,gh=new F(1,0,0),_h=new F(0,1,0),vh=new F(0,0,1),Tf={type:"added"},Ef={type:"removed"},Zt=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Sa,i=new mi,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new st}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(gh,e)}rotateY(e){return this.rotateOnAxis(_h,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return mh.copy(e).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gh,e)}translateY(e){return this.translateOnAxis(_h,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vr.copy(e):Vr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ws,Vr,this.up):Vn.lookAt(Vr,Ws,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Vn),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Tf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ef)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let l=s[r];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),p=o(e.skeletons),_=o(e.animations),v=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),_.length>0&&(i.animations=_),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(l){let c=[];for(let h in l){let u=l[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Zt.DEFAULT_UP=new F(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new F,Hn=new F,Bo=new F,Wn=new F,ns=new F,is=new F,yh=new F,zo=new F,ko=new F,Go=new F,Hr=!1,Di=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Sn.subVectors(s,t),Hn.subVectors(i,t),Bo.subVectors(e,t);let o=Sn.dot(Sn),l=Sn.dot(Hn),c=Sn.dot(Bo),h=Hn.dot(Hn),u=Hn.dot(Bo),d=o*h-l*l;if(d===0)return r.set(0,0,0),null;let p=1/d,_=(h*c-l*u)*p,v=(o*u-l*c)*p;return r.set(1-_-v,v,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getUV(e,t,i,s,r,o,l,c){return Hr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hr=!0),this.getInterpolation(e,t,i,s,r,o,l,c)}static getInterpolation(e,t,i,s,r,o,l,c){return this.getBarycoord(e,t,i,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(o,Wn.y),c.addScaledVector(l,Wn.z),c)}static isFrontFacing(e,t,i,s){return Sn.subVectors(i,t),Hn.subVectors(e,t),Sn.cross(Hn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Sn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Hr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;ns.subVectors(s,i),is.subVectors(r,i),zo.subVectors(e,i);let c=ns.dot(zo),h=is.dot(zo);if(c<=0&&h<=0)return t.copy(i);ko.subVectors(e,s);let u=ns.dot(ko),d=is.dot(ko);if(u>=0&&d<=u)return t.copy(s);let p=c*d-u*h;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(ns,o);Go.subVectors(e,r);let _=ns.dot(Go),v=is.dot(Go);if(v>=0&&_<=v)return t.copy(r);let x=_*h-c*v;if(x<=0&&h>=0&&v<=0)return l=h/(h-v),t.copy(i).addScaledVector(is,l);let g=u*v-_*d;if(g<=0&&d-u>=0&&_-v>=0)return yh.subVectors(r,s),l=(d-u)/(d-u+(_-v)),t.copy(s).addScaledVector(yh,l);let f=1/(g+x+p);return o=x*f,l=p*f,t.copy(i).addScaledVector(ns,o).addScaledVector(is,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Vo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ht=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=ff(e,1),t=Yt(t,0,1),i=Yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Vo(o,r,e+1/3),this.g=Vo(o,r,e),this.b=Vo(o,r,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=Su[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return gt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Yt(Kt.r*255,0,255))*65536+Math.round(Yt(Kt.g*255,0,255))*256+Math.round(Yt(Kt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(Kt.copy(this),t);let i=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(i,s,r),l=Math.min(i,s,r),c,h,u=(l+o)/2;if(l===o)c=0,h=0;else{let d=o-l;switch(h=u<=.5?d/(o+l):d/(2-o-l),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ft){gt.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,s=Kt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Wr);let i=Co(oi.h,Wr.h,t),s=Co(oi.s,Wr.s,t),r=Co(oi.l,Wr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new ht;ht.NAMES=Su;var Af=0,Qn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=ys,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=rl,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sl&&(i.blendSrc=this.blendSrc),this.blendDst!==rl&&(i.blendDst=this.blendDst),this.blendEquation!==Li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bi=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new F,Xr=new Ee,jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}};var Ta=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ea=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var wf=0,pn=new _t,Ho=new Zt,ss=new F,un=new jn,Xs=new jn,Wt=new F,wt=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bu(e)?Ea:Ta)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,i){return pn.makeTranslation(e,t,i),this.applyMatrix4(pn),this}scale(e,t,i){return pn.makeScale(e,t,i),this.applyMatrix4(pn),this}lookAt(e){return Ho.lookAt(e),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new at(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Xs.setFromBufferAttribute(l),this.morphTargetsRelative?(Wt.addVectors(un.min,Xs.min),un.expandByPoint(Wt),Wt.addVectors(un.max,Xs.max),un.expandByPoint(Wt)):(un.expandByPoint(Xs.min),un.expandByPoint(Xs.max))}un.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],c=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)Wt.fromBufferAttribute(l,h),c&&(ss.fromBufferAttribute(e,h),Wt.add(ss)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,l=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*l),4));let c=this.getAttribute("tangent").array,h=[],u=[];for(let A=0;A<l;A++)h[A]=new F,u[A]=new F;let d=new F,p=new F,_=new F,v=new Ee,x=new Ee,g=new Ee,f=new F,M=new F;function y(A,z,J){d.fromArray(s,A*3),p.fromArray(s,z*3),_.fromArray(s,J*3),v.fromArray(o,A*2),x.fromArray(o,z*2),g.fromArray(o,J*2),p.sub(d),_.sub(d),x.sub(v),g.sub(v);let le=1/(x.x*g.y-g.x*x.y);isFinite(le)&&(f.copy(p).multiplyScalar(g.y).addScaledVector(_,-x.y).multiplyScalar(le),M.copy(_).multiplyScalar(x.x).addScaledVector(p,-g.x).multiplyScalar(le),h[A].add(f),h[z].add(f),h[J].add(f),u[A].add(M),u[z].add(M),u[J].add(M))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let A=0,z=E.length;A<z;++A){let J=E[A],le=J.start,U=J.count;for(let W=le,q=le+U;W<q;W+=3)y(i[W+0],i[W+1],i[W+2])}let O=new F,D=new F,P=new F,k=new F;function b(A){P.fromArray(r,A*3),k.copy(P);let z=h[A];O.copy(z),O.sub(P.multiplyScalar(P.dot(z))).normalize(),D.crossVectors(k,z);let le=D.dot(u[A])<0?-1:1;c[A*4]=O.x,c[A*4+1]=O.y,c[A*4+2]=O.z,c[A*4+3]=le}for(let A=0,z=E.length;A<z;++A){let J=E[A],le=J.start,U=J.count;for(let W=le,q=le+U;W<q;W+=3)b(i[W+0]),b(i[W+1]),b(i[W+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,_=i.count;p<_;p++)i.setXYZ(p,0,0,0);let s=new F,r=new F,o=new F,l=new F,c=new F,h=new F,u=new F,d=new F;if(e)for(let p=0,_=e.count;p<_;p+=3){let v=e.getX(p+0),x=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),l.add(u),c.add(u),h.add(u),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,_=t.count;p<_;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(l,c){let h=l.array,u=l.itemSize,d=l.normalized,p=new h.constructor(c.length*u),_=0,v=0;for(let x=0,g=c.length;x<g;x++){l.isInterleavedBufferAttribute?_=c[x]*l.data.stride+l.offset:_=c[x]*u;for(let f=0;f<u;f++)p[v++]=h[_++]}return new jt(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let c=s[l],h=e(c,i);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let c=[],h=r[l];for(let u=0,d=h.length;u<d;u++){let p=h[u],_=e(p,i);c.push(_)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let h=o[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,p=h.length;d<p;d++){let _=h[d];u.push(_.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let p=0,_=d.length;p<_;p++)u.push(d[p].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xh=new _t,Ci=new rr,qr=new gi,Mh=new F,rs=new F,as=new F,os=new F,Wo=new F,Yr=new F,Zr=new Ee,Jr=new Ee,$r=new Ee,bh=new F,Sh=new F,Th=new F,Kr=new F,jr=new F,Dt=class extends Zt{constructor(e=new wt,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Yr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=l[c],d=r[c];u!==0&&(Wo.fromBufferAttribute(d,e),o?Yr.addScaledVector(Wo,u):Yr.addScaledVector(Wo.sub(t),u))}t.add(Yr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(qr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(qr,Mh)===null||Ci.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(xh.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(xh),!(i.boundingBox!==null&&Ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,_=r.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,x=p.length;v<x;v++){let g=p[v],f=o[g.materialIndex],M=Math.max(g.start,_.start),y=Math.min(l.count,Math.min(g.start+g.count,_.start+_.count));for(let E=M,O=y;E<O;E+=3){let D=l.getX(E),P=l.getX(E+1),k=l.getX(E+2);s=Qr(this,f,e,i,h,u,d,D,P,k),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let g=v,f=x;g<f;g+=3){let M=l.getX(g),y=l.getX(g+1),E=l.getX(g+2);s=Qr(this,o,e,i,h,u,d,M,y,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,x=p.length;v<x;v++){let g=p[v],f=o[g.materialIndex],M=Math.max(g.start,_.start),y=Math.min(c.count,Math.min(g.start+g.count,_.start+_.count));for(let E=M,O=y;E<O;E+=3){let D=E,P=E+1,k=E+2;s=Qr(this,f,e,i,h,u,d,D,P,k),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,_.start),x=Math.min(c.count,_.start+_.count);for(let g=v,f=x;g<f;g+=3){let M=g,y=g+1,E=g+2;s=Qr(this,o,e,i,h,u,d,M,y,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Cf(n,e,t,i,s,r,o,l){let c;if(e.side===ln?c=i.intersectTriangle(o,r,s,!0,l):c=i.intersectTriangle(s,r,o,e.side===fi,l),c===null)return null;jr.copy(l),jr.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(jr);return h<t.near||h>t.far?null:{distance:h,point:jr.clone(),object:n}}function Qr(n,e,t,i,s,r,o,l,c,h){n.getVertexPosition(l,rs),n.getVertexPosition(c,as),n.getVertexPosition(h,os);let u=Cf(n,e,t,i,rs,as,os,Kr);if(u){s&&(Zr.fromBufferAttribute(s,l),Jr.fromBufferAttribute(s,c),$r.fromBufferAttribute(s,h),u.uv=Di.getInterpolation(Kr,rs,as,os,Zr,Jr,$r,new Ee)),r&&(Zr.fromBufferAttribute(r,l),Jr.fromBufferAttribute(r,c),$r.fromBufferAttribute(r,h),u.uv1=Di.getInterpolation(Kr,rs,as,os,Zr,Jr,$r,new Ee),u.uv2=u.uv1),o&&(bh.fromBufferAttribute(o,l),Sh.fromBufferAttribute(o,c),Th.fromBufferAttribute(o,h),u.normal=Di.getInterpolation(Kr,rs,as,os,bh,Sh,Th,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:c,c:h,normal:new F,materialIndex:0};Di.getNormal(rs,as,os,d.normal),u.face=d}return u}var Un=class n extends wt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],d=[],p=0,_=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function v(x,g,f,M,y,E,O,D,P,k,b){let A=E/P,z=O/k,J=E/2,le=O/2,U=D/2,W=P+1,q=k+1,K=0,ee=0,ne=new F;for(let oe=0;oe<q;oe++){let de=oe*z-le;for(let Se=0;Se<W;Se++){let j=Se*A-J;ne[x]=j*M,ne[g]=de*y,ne[f]=U,h.push(ne.x,ne.y,ne.z),ne[x]=0,ne[g]=0,ne[f]=D>0?1:-1,u.push(ne.x,ne.y,ne.z),d.push(Se/P),d.push(1-oe/k),K+=1}}for(let oe=0;oe<k;oe++)for(let de=0;de<P;de++){let Se=p+de+W*oe,j=p+de+W*(oe+1),fe=p+(de+1)+W*(oe+1),G=p+(de+1)+W*oe;c.push(Se,j,G),c.push(j,fe,G),ee+=6}l.addGroup(_,ee,b),_+=ee,p+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Es(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=Es(n[t]);for(let s in i)e[s]=i[s]}return e}function Rf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tu(n){return n.getRenderTarget()===null?n.outputColorSpace:gt.workingColorSpace}var Pf={clone:Es,merge:rn},Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,If=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=If,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Aa=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bt=class extends Aa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ul*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ul*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,cs=1,ml=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(ls,cs,e,t);s.layers=this.layers,this.add(s);let r=new Bt(ls,cs,e,t);r.layers=this.layers,this.add(r);let o=new Bt(ls,cs,e,t);o.layers=this.layers,this.add(o);let l=new Bt(ls,cs,e,t);l.layers=this.layers,this.add(l);let c=new Bt(ls,cs,e,t);c.layers=this.layers,this.add(c);let h=new Bt(ls,cs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,c]=t;for(let h of t)this.remove(h);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,h,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,l),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,p,_),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},wa=class extends _n{constructor(e,t,i,s,r,o,l,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:bs,super(e,t,i,s,r,o,l,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gl=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(js("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Oi?Ft:gn),this.texture=new wa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:hi});r.uniforms.tEquirect.value=t;let o=new Dt(s,r),l=t.minFilter;return t.minFilter===ir&&(t.minFilter=mn),new ml(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Xo=new F,Df=new F,Uf=new st,qn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xo.subVectors(i,t).cross(Df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Uf.getNormalMatrix(e),s=this.coplanarPoint(Xo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new gi,ea=new F,or=class{constructor(e=new qn,t=new qn,i=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],_=s[8],v=s[9],x=s[10],g=s[11],f=s[12],M=s[13],y=s[14],E=s[15];if(i[0].setComponents(c-r,p-h,g-_,E-f).normalize(),i[1].setComponents(c+r,p+h,g+_,E+f).normalize(),i[2].setComponents(c+o,p+u,g+v,E+M).normalize(),i[3].setComponents(c-o,p-u,g-v,E-M).normalize(),i[4].setComponents(c-l,p-d,g-x,E-y).normalize(),t===Zn)i[5].setComponents(c+l,p+d,g+x,E+y).normalize();else if(t===va)i[5].setComponents(l,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Eu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Nf(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,u){let d=h.array,p=h.usage,_=d.byteLength,v=n.createBuffer();n.bindBuffer(u,v),n.bufferData(u,d,p),h.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,u,d){let p=u.array,_=u._updateRange,v=u.updateRanges;if(n.bindBuffer(d,h),_.count===-1&&v.length===0&&n.bufferSubData(d,0,p),v.length!==0){for(let x=0,g=v.length;x<g;x++){let f=v[x];t?n.bufferSubData(d,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count):n.bufferSubData(d,f.start*p.BYTES_PER_ELEMENT,p.subarray(f.start,f.start+f.count))}u.clearUpdateRanges()}_.count!==-1&&(t?n.bufferSubData(d,_.offset*p.BYTES_PER_ELEMENT,p,_.offset,_.count):n.bufferSubData(d,_.offset*p.BYTES_PER_ELEMENT,p.subarray(_.offset,_.offset+_.count)),_.count=-1),u.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);u&&(n.deleteBuffer(u.buffer),i.delete(h))}function c(h,u){if(h.isGLBufferAttribute){let p=i.get(h);(!p||p.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let d=i.get(h);if(d===void 0)i.set(h,s(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,u),d.version=h.version}}return{get:o,remove:l,update:c}}var An=class n extends wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),c=Math.floor(s),h=l+1,u=c+1,d=e/l,p=t/c,_=[],v=[],x=[],g=[];for(let f=0;f<u;f++){let M=f*p-o;for(let y=0;y<h;y++){let E=y*d-r;v.push(E,-M,0),x.push(0,0,1),g.push(y/l),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<l;M++){let y=M+h*f,E=M+h*(f+1),O=M+1+h*(f+1),D=M+1+h*f;_.push(y,E,D),_.push(E,O,D)}this.setIndex(_),this.setAttribute("position",new at(v,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`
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
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Np=`struct PhysicalMaterial {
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
}`,Op=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,om=`#define TOON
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
}`,lm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,fm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Of,alphahash_pars_fragment:Ff,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:kf,alphatest_pars_fragment:Gf,aomap_fragment:Vf,aomap_pars_fragment:Hf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:Zf,iridescence_fragment:Jf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,cube_uv_reflection_fragment:ap,defaultnormal_vertex:op,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:dp,colorspace_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:vp,fog_vertex:yp,fog_pars_vertex:xp,fog_fragment:Mp,fog_pars_fragment:bp,gradientmap_pars_fragment:Sp,lightmap_fragment:Tp,lightmap_pars_fragment:Ep,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:wp,lights_pars_begin:Cp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Lp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Dp,lights_physical_fragment:Up,lights_physical_pars_fragment:Np,lights_fragment_begin:Op,lights_fragment_maps:Fp,lights_fragment_end:Bp,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Vp,map_fragment:Hp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:Zp,morphcolor_vertex:Jp,morphnormal_vertex:$p,morphtarget_pars_vertex:Kp,morphtarget_vertex:jp,normal_fragment_begin:Qp,normal_fragment_maps:e0,normal_pars_fragment:t0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:l0,opaque_fragment:c0,packing:h0,premultiplied_alpha_fragment:u0,project_vertex:d0,dithering_fragment:f0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:v0,shadowmap_vertex:y0,shadowmask_pars_fragment:x0,skinbase_vertex:M0,skinning_pars_vertex:b0,skinning_vertex:S0,skinnormal_vertex:T0,specularmap_fragment:E0,specularmap_pars_fragment:A0,tonemapping_fragment:w0,tonemapping_pars_fragment:C0,transmission_fragment:R0,transmission_pars_fragment:P0,uv_pars_fragment:L0,uv_pars_vertex:I0,uv_vertex:D0,worldpos_vertex:U0,background_vert:N0,background_frag:O0,backgroundCube_vert:F0,backgroundCube_frag:B0,cube_vert:z0,cube_frag:k0,depth_vert:G0,depth_frag:V0,distanceRGBA_vert:H0,distanceRGBA_frag:W0,equirect_vert:X0,equirect_frag:q0,linedashed_vert:Y0,linedashed_frag:Z0,meshbasic_vert:J0,meshbasic_frag:$0,meshlambert_vert:K0,meshlambert_frag:j0,meshmatcap_vert:Q0,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:am,meshtoon_vert:om,meshtoon_frag:lm,points_vert:cm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:fm,sprite_frag:pm},Ce={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Dn={basic:{uniforms:rn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:rn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ht(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:rn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:rn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:rn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new ht(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:rn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:rn([Ce.points,Ce.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:rn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:rn([Ce.common,Ce.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:rn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:rn([Ce.sprite,Ce.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:rn([Ce.common,Ce.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:rn([Ce.lights,Ce.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Dn.physical={uniforms:rn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ta={r:0,b:0,g:0};function mm(n,e,t,i,s,r,o){let l=new ht(0),c=r===!0?0:1,h,u,d=null,p=0,_=null;function v(g,f){let M=!1,y=f.isScene===!0?f.background:null;y&&y.isTexture&&(y=(f.backgroundBlurriness>0?t:e).get(y)),y===null?x(l,c):y&&y.isColor&&(x(y,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Wa)?(u===void 0&&(u=new Dt(new Un(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Es(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,u.material.toneMapped=gt.getTransfer(y.colorSpace)!==Tt,(d!==y||p!==y.version||_!==n.toneMapping)&&(u.material.needsUpdate=!0,d=y,p=y.version,_=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Dt(new An(2,2),new ei({name:"BackgroundMaterial",uniforms:Es(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=gt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||_!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,p=y.version,_=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function x(g,f){g.getRGB(ta,Tu(n)),i.buffers.color.setClear(ta.r,ta.g,ta.b,f,o)}return{getClearColor:function(){return l},setClearColor:function(g,f=1){l.set(g),c=f,x(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,x(l,c)},render:v}}function gm(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,l={},c=g(null),h=c,u=!1;function d(U,W,q,K,ee){let ne=!1;if(o){let oe=x(K,q,W);h!==oe&&(h=oe,_(h.object)),ne=f(U,K,q,ee),ne&&M(U,K,q,ee)}else{let oe=W.wireframe===!0;(h.geometry!==K.id||h.program!==q.id||h.wireframe!==oe)&&(h.geometry=K.id,h.program=q.id,h.wireframe=oe,ne=!0)}ee!==null&&t.update(ee,n.ELEMENT_ARRAY_BUFFER),(ne||u)&&(u=!1,k(U,W,q,K),ee!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(ee).buffer))}function p(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function _(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function v(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function x(U,W,q){let K=q.wireframe===!0,ee=l[U.id];ee===void 0&&(ee={},l[U.id]=ee);let ne=ee[W.id];ne===void 0&&(ne={},ee[W.id]=ne);let oe=ne[K];return oe===void 0&&(oe=g(p()),ne[K]=oe),oe}function g(U){let W=[],q=[],K=[];for(let ee=0;ee<s;ee++)W[ee]=0,q[ee]=0,K[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:q,attributeDivisors:K,object:U,attributes:{},index:null}}function f(U,W,q,K){let ee=h.attributes,ne=W.attributes,oe=0,de=q.getAttributes();for(let Se in de)if(de[Se].location>=0){let fe=ee[Se],G=ne[Se];if(G===void 0&&(Se==="instanceMatrix"&&U.instanceMatrix&&(G=U.instanceMatrix),Se==="instanceColor"&&U.instanceColor&&(G=U.instanceColor)),fe===void 0||fe.attribute!==G||G&&fe.data!==G.data)return!0;oe++}return h.attributesNum!==oe||h.index!==K}function M(U,W,q,K){let ee={},ne=W.attributes,oe=0,de=q.getAttributes();for(let Se in de)if(de[Se].location>=0){let fe=ne[Se];fe===void 0&&(Se==="instanceMatrix"&&U.instanceMatrix&&(fe=U.instanceMatrix),Se==="instanceColor"&&U.instanceColor&&(fe=U.instanceColor));let G={};G.attribute=fe,fe&&fe.data&&(G.data=fe.data),ee[Se]=G,oe++}h.attributes=ee,h.attributesNum=oe,h.index=K}function y(){let U=h.newAttributes;for(let W=0,q=U.length;W<q;W++)U[W]=0}function E(U){O(U,0)}function O(U,W){let q=h.newAttributes,K=h.enabledAttributes,ee=h.attributeDivisors;q[U]=1,K[U]===0&&(n.enableVertexAttribArray(U),K[U]=1),ee[U]!==W&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,W),ee[U]=W)}function D(){let U=h.newAttributes,W=h.enabledAttributes;for(let q=0,K=W.length;q<K;q++)W[q]!==U[q]&&(n.disableVertexAttribArray(q),W[q]=0)}function P(U,W,q,K,ee,ne,oe){oe===!0?n.vertexAttribIPointer(U,W,q,ee,ne):n.vertexAttribPointer(U,W,q,K,ee,ne)}function k(U,W,q,K){if(i.isWebGL2===!1&&(U.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let ee=K.attributes,ne=q.getAttributes(),oe=W.defaultAttributeValues;for(let de in ne){let Se=ne[de];if(Se.location>=0){let j=ee[de];if(j===void 0&&(de==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),de==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){let fe=j.normalized,G=j.itemSize,Q=t.get(j);if(Q===void 0)continue;let w=Q.buffer,N=Q.type,X=Q.bytesPerElement,$=i.isWebGL2===!0&&(N===n.INT||N===n.UNSIGNED_INT||j.gpuType===du);if(j.isInterleavedBufferAttribute){let _e=j.data,L=_e.stride,me=j.offset;if(_e.isInstancedInterleavedBuffer){for(let re=0;re<Se.locationSize;re++)O(Se.location+re,_e.meshPerAttribute);U.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let re=0;re<Se.locationSize;re++)E(Se.location+re);n.bindBuffer(n.ARRAY_BUFFER,w);for(let re=0;re<Se.locationSize;re++)P(Se.location+re,G/Se.locationSize,N,fe,L*X,(me+G/Se.locationSize*re)*X,$)}else{if(j.isInstancedBufferAttribute){for(let _e=0;_e<Se.locationSize;_e++)O(Se.location+_e,j.meshPerAttribute);U.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _e=0;_e<Se.locationSize;_e++)E(Se.location+_e);n.bindBuffer(n.ARRAY_BUFFER,w);for(let _e=0;_e<Se.locationSize;_e++)P(Se.location+_e,G/Se.locationSize,N,fe,G*X,G/Se.locationSize*_e*X,$)}}else if(oe!==void 0){let fe=oe[de];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(Se.location,fe);break;case 3:n.vertexAttrib3fv(Se.location,fe);break;case 4:n.vertexAttrib4fv(Se.location,fe);break;default:n.vertexAttrib1fv(Se.location,fe)}}}}D()}function b(){J();for(let U in l){let W=l[U];for(let q in W){let K=W[q];for(let ee in K)v(K[ee].object),delete K[ee];delete W[q]}delete l[U]}}function A(U){if(l[U.id]===void 0)return;let W=l[U.id];for(let q in W){let K=W[q];for(let ee in K)v(K[ee].object),delete K[ee];delete W[q]}delete l[U.id]}function z(U){for(let W in l){let q=l[W];if(q[U.id]===void 0)continue;let K=q[U.id];for(let ee in K)v(K[ee].object),delete K[ee];delete q[U.id]}}function J(){le(),u=!0,h!==c&&(h=c,_(h.object))}function le(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:J,resetDefaultState:le,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:z,initAttributes:y,enableAttribute:E,disableUnusedAttributes:D}}function _m(n,e,t,i){let s=i.isWebGL2,r;function o(u){r=u}function l(u,d){n.drawArrays(r,u,d),t.update(d,r,1)}function c(u,d,p){if(p===0)return;let _,v;if(s)_=n,v="drawArraysInstanced";else if(_=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",_===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[v](r,u,d,p),t.update(d,r,p)}function h(u,d,p){if(p===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let v=0;v<p;v++)this.render(u[v],d[v]);else{_.multiDrawArraysWEBGL(r,u,0,d,0,p);let v=0;for(let x=0;x<p;x++)v+=d[x];t.update(v,r,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vm(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",l=t.precision!==void 0?t.precision:"highp",c=r(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,E=o||e.has("OES_texture_float"),O=y&&E,D=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:l,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:g,maxVaryings:f,maxFragmentUniforms:M,vertexTextures:y,floatFragmentTextures:E,floatVertexTextures:O,maxSamples:D}}function ym(n){let e=this,t=null,i=0,s=!1,r=!1,o=new qn,l=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let _=d.length!==0||p||i!==0||s;return s=p,i=d.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,_){let v=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,f=n.get(d);if(!s||v===null||v.length===0||r&&!g)r?u(null):h();else{let M=r?0:i,y=M*4,E=f.clippingState||null;c.value=E,E=u(v,p,y,_);for(let O=0;O!==y;++O)E[O]=t[O];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,_,v){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,v!==!0||g===null){let f=_+x*4,M=p.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,E=_;y!==x;++y,E+=4)o.copy(d[y]).applyMatrix4(M,l),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function xm(n){let e=new WeakMap;function t(o,l){return l===al?o.mapping=bs:l===ol&&(o.mapping=Ss),o}function i(o){if(o&&o.isTexture){let l=o.mapping;if(l===al||l===ol)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new gl(c.height/2);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ca=class extends Aa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gs=4,Eh=[.125,.215,.35,.446,.526,.582],Ii=20,qo=new Ca,Ah=new ht,Yo=null,Zo=0,Jo=0,Pi=(1+Math.sqrt(5))/2,hs=1/Pi,wh=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Pi,hs),new F(0,Pi,-hs),new F(hs,0,Pi),new F(-hs,0,Pi),new F(Pi,hs,0),new F(-Pi,hs,0)],Ra=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Yo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yo,Zo,Jo),e.scissorTest=!1,na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:sr,format:En,colorSpace:$n,depthBuffer:!1},s=Ch(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mm(r)),this._blurMaterial=bm(r,e,t)}return s}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,qo)}_sceneToCubeUV(e,t,i,s){let l=new Bt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Ah),u.toneMapping=ui,u.autoClear=!1;let _=new Bi({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),v=new Dt(new Un,_),x=!1,g=e.background;g?g.isColor&&(_.color.copy(g),e.background=null,x=!0):(_.color.copy(Ah),x=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(l.up.set(0,c[f],0),l.lookAt(h[f],0,0)):M===1?(l.up.set(0,0,c[f]),l.lookAt(0,h[f],0)):(l.up.set(0,c[f],0),l.lookAt(0,0,h[f]));let y=this._cubeSize;na(s,M*y,f>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===bs||e.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;let c=this._cubeSize;na(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,qo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wh[(s-1)%wh.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,l){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Dt(this._lodPlanes[s],h),p=h.uniforms,_=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*Ii-1),x=r/v,g=isFinite(r)?1+Math.floor(u*x):Ii;g>Ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ii}`);let f=[],M=0;for(let P=0;P<Ii;++P){let k=P/x,b=Math.exp(-k*k/2);f.push(b),P===0?M+=b:P<g&&(M+=2*b)}for(let P=0;P<f.length;P++)f[P]=f[P]/M;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",l&&(p.poleAxis.value=l);let{_lodMax:y}=this;p.dTheta.value=v,p.mipInt.value=y-i;let E=this._sizeLods[s],O=3*E*(s>y-gs?s-y+gs:0),D=4*(this._cubeSize-E);na(t,O,D,3*E,2*E),c.setRenderTarget(t),c.render(d,qo)}};function Mm(n){let e=[],t=[],i=[],s=n,r=n-gs+1+Eh.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);t.push(l);let c=1/l;o>n-gs?c=Eh[o-n+gs-1]:o===0&&(c=0),i.push(c);let h=1/(l-2),u=-h,d=1+h,p=[u,u,d,u,d,d,u,u,d,d,u,d],_=6,v=6,x=3,g=2,f=1,M=new Float32Array(x*v*_),y=new Float32Array(g*v*_),E=new Float32Array(f*v*_);for(let D=0;D<_;D++){let P=D%3*2/3-1,k=D>2?0:-1,b=[P,k,0,P+2/3,k,0,P+2/3,k+1,0,P,k,0,P+2/3,k+1,0,P,k+1,0];M.set(b,x*v*D),y.set(p,g*v*D);let A=[D,D,D,D,D,D];E.set(A,f*v*D)}let O=new wt;O.setAttribute("position",new jt(M,x)),O.setAttribute("uv",new jt(y,g)),O.setAttribute("faceIndex",new jt(E,f)),e.push(O),s>gs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ch(n,e,t){let i=new Kn(n,e,t);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function na(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function bm(n,e,t){let i=new Float32Array(Ii),s=new F(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Rh(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ph(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function tc(){return`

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
	`}function Sm(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){let c=l.mapping,h=c===al||c===ol,u=c===bs||c===Ss;if(h||u)if(l.isRenderTargetTexture&&l.needsPMREMUpdate===!0){l.needsPMREMUpdate=!1;let d=e.get(l);return t===null&&(t=new Ra(n)),d=h?t.fromEquirectangular(l,d):t.fromCubemap(l,d),e.set(l,d),d.texture}else{if(e.has(l))return e.get(l).texture;{let d=l.image;if(h&&d&&d.height>0||u&&d&&s(d)){t===null&&(t=new Ra(n));let p=h?t.fromEquirectangular(l):t.fromCubemap(l);return e.set(l,p),l.addEventListener("dispose",r),p.texture}else return null}}}return l}function s(l){let c=0,h=6;for(let u=0;u<h;u++)l[u]!==void 0&&c++;return c===h}function r(l){let c=l.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Tm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Em(n,e,t,i){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let v in p.attributes)e.remove(p.attributes[v]);for(let v in p.morphAttributes){let x=p.morphAttributes[v];for(let g=0,f=x.length;g<f;g++)e.remove(x[g])}p.removeEventListener("dispose",o),delete s[p.id];let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(d){let p=d.attributes;for(let v in p)e.update(p[v],n.ARRAY_BUFFER);let _=d.morphAttributes;for(let v in _){let x=_[v];for(let g=0,f=x.length;g<f;g++)e.update(x[g],n.ARRAY_BUFFER)}}function h(d){let p=[],_=d.index,v=d.attributes.position,x=0;if(_!==null){let M=_.array;x=_.version;for(let y=0,E=M.length;y<E;y+=3){let O=M[y+0],D=M[y+1],P=M[y+2];p.push(O,D,D,P,P,O)}}else if(v!==void 0){let M=v.array;x=v.version;for(let y=0,E=M.length/3-1;y<E;y+=3){let O=y+0,D=y+1,P=y+2;p.push(O,D,D,P,P,O)}}else return;let g=new(bu(p)?Ea:Ta)(p,1);g.version=x;let f=r.get(d);f&&e.remove(f),r.set(d,g)}function u(d){let p=r.get(d);if(p){let _=d.index;_!==null&&p.version<_.version&&h(d)}else h(d);return r.get(d)}return{get:l,update:c,getWireframeAttribute:u}}function Am(n,e,t,i){let s=i.isWebGL2,r;function o(_){r=_}let l,c;function h(_){l=_.type,c=_.bytesPerElement}function u(_,v){n.drawElements(r,v,l,_*c),t.update(v,r,1)}function d(_,v,x){if(x===0)return;let g,f;if(s)g=n,f="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[f](r,v,l,_*c,x),t.update(v,r,x)}function p(_,v,x){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<x;f++)this.render(_[f]/c,v[f]);else{g.multiDrawElementsWEBGL(r,v,0,l,_,0,x);let f=0;for(let M=0;M<x;M++)f+=v[M];t.update(f,r,1)}}this.setMode=o,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p}function wm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cm(n,e){return n[0]-e[0]}function Rm(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Pm(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new At,l=[];for(let h=0;h<8;h++)l[h]=[h,0];function c(h,u,d){let p=h.morphTargetInfluences;if(e.isWebGL2===!0){let _=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=_!==void 0?_.length:0,x=r.get(u);if(x===void 0||x.count!==v){let U=function(){J.dispose(),r.delete(u),u.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let M=u.morphAttributes.position!==void 0,y=u.morphAttributes.normal!==void 0,E=u.morphAttributes.color!==void 0,O=u.morphAttributes.position||[],D=u.morphAttributes.normal||[],P=u.morphAttributes.color||[],k=0;M===!0&&(k=1),y===!0&&(k=2),E===!0&&(k=3);let b=u.attributes.position.count*k,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let z=new Float32Array(b*A*4*v),J=new ba(z,b,A,v);J.type=ci,J.needsUpdate=!0;let le=k*4;for(let W=0;W<v;W++){let q=O[W],K=D[W],ee=P[W],ne=b*A*4*W;for(let oe=0;oe<q.count;oe++){let de=oe*le;M===!0&&(o.fromBufferAttribute(q,oe),z[ne+de+0]=o.x,z[ne+de+1]=o.y,z[ne+de+2]=o.z,z[ne+de+3]=0),y===!0&&(o.fromBufferAttribute(K,oe),z[ne+de+4]=o.x,z[ne+de+5]=o.y,z[ne+de+6]=o.z,z[ne+de+7]=0),E===!0&&(o.fromBufferAttribute(ee,oe),z[ne+de+8]=o.x,z[ne+de+9]=o.y,z[ne+de+10]=o.z,z[ne+de+11]=ee.itemSize===4?o.w:1)}}x={count:v,texture:J,size:new Ee(b,A)},r.set(u,x),u.addEventListener("dispose",U)}let g=0;for(let M=0;M<p.length;M++)g+=p[M];let f=u.morphTargetsRelative?1:1-g;d.getUniforms().setValue(n,"morphTargetBaseInfluence",f),d.getUniforms().setValue(n,"morphTargetInfluences",p),d.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let _=p===void 0?0:p.length,v=i[u.id];if(v===void 0||v.length!==_){v=[];for(let y=0;y<_;y++)v[y]=[y,0];i[u.id]=v}for(let y=0;y<_;y++){let E=v[y];E[0]=y,E[1]=p[y]}v.sort(Rm);for(let y=0;y<8;y++)y<_&&v[y][1]?(l[y][0]=v[y][0],l[y][1]=v[y][1]):(l[y][0]=Number.MAX_SAFE_INTEGER,l[y][1]=0);l.sort(Cm);let x=u.morphAttributes.position,g=u.morphAttributes.normal,f=0;for(let y=0;y<8;y++){let E=l[y],O=E[0],D=E[1];O!==Number.MAX_SAFE_INTEGER&&D?(x&&u.getAttribute("morphTarget"+y)!==x[O]&&u.setAttribute("morphTarget"+y,x[O]),g&&u.getAttribute("morphNormal"+y)!==g[O]&&u.setAttribute("morphNormal"+y,g[O]),s[y]=D,f+=D):(x&&u.hasAttribute("morphTarget"+y)===!0&&u.deleteAttribute("morphTarget"+y),g&&u.hasAttribute("morphNormal"+y)===!0&&u.deleteAttribute("morphNormal"+y),s[y]=0)}let M=u.morphTargetsRelative?1:1-f;d.getUniforms().setValue(n,"morphTargetBaseInfluence",M),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function Lm(n,e,t,i){let s=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Pa=class extends _n{constructor(e,t,i,s,r,o,l,c,h,u){if(u=u!==void 0?u:Ni,u!==Ni&&u!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ni&&(i=li),i===void 0&&u===Ts&&(i=Ui),super(null,s,r,o,l,c,u,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:an,this.minFilter=c!==void 0?c:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Au=new _n,wu=new Pa(1,1);wu.compareFunction=Mu;var Cu=new ba,Ru=new pl,Pu=new wa,Lh=[],Ih=[],Dh=new Float32Array(16),Uh=new Float32Array(9),Nh=new Float32Array(4);function Is(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qa(n,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Im(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Dm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function Um(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function Nm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function Om(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Nh.set(i),n.uniformMatrix2fv(this.addr,!1,Nh),kt(t,i)}}function Fm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Uh.set(i),n.uniformMatrix3fv(this.addr,!1,Uh),kt(t,i)}}function Bm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Dh.set(i),n.uniformMatrix4fv(this.addr,!1,Dh),kt(t,i)}}function zm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function km(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function Gm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function Vm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function Hm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function Xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Ym(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?wu:Au;t.setTexture2D(e||r,s)}function Zm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ru,s)}function Jm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Pu,s)}function $m(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cu,s)}function Km(n){switch(n){case 5126:return Im;case 35664:return Dm;case 35665:return Um;case 35666:return Nm;case 35674:return Om;case 35675:return Fm;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return km;case 35668:case 35672:return Gm;case 35669:case 35673:return Vm;case 5125:return Hm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return $m}}function jm(n,e){n.uniform1fv(this.addr,e)}function Qm(n,e){let t=Is(e,this.size,2);n.uniform2fv(this.addr,t)}function e1(n,e){let t=Is(e,this.size,3);n.uniform3fv(this.addr,t)}function t1(n,e){let t=Is(e,this.size,4);n.uniform4fv(this.addr,t)}function n1(n,e){let t=Is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function i1(n,e){let t=Is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function s1(n,e){let t=Is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function r1(n,e){n.uniform1iv(this.addr,e)}function a1(n,e){n.uniform2iv(this.addr,e)}function o1(n,e){n.uniform3iv(this.addr,e)}function l1(n,e){n.uniform4iv(this.addr,e)}function c1(n,e){n.uniform1uiv(this.addr,e)}function h1(n,e){n.uniform2uiv(this.addr,e)}function u1(n,e){n.uniform3uiv(this.addr,e)}function d1(n,e){n.uniform4uiv(this.addr,e)}function f1(n,e,t){let i=this.cache,s=e.length,r=qa(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Au,r[o])}function p1(n,e,t){let i=this.cache,s=e.length,r=qa(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ru,r[o])}function m1(n,e,t){let i=this.cache,s=e.length,r=qa(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Pu,r[o])}function g1(n,e,t){let i=this.cache,s=e.length,r=qa(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cu,r[o])}function _1(n){switch(n){case 5126:return jm;case 35664:return Qm;case 35665:return e1;case 35666:return t1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return a1;case 35668:case 35672:return o1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}var _l=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Km(t.type)}},vl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_1(t.type)}},yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},$o=/(\w+)(\])?(\[|\.)?/g;function Oh(n,e){n.seq.push(e),n.map[e.id]=e}function v1(n,e,t){let i=n.name,s=i.length;for($o.lastIndex=0;;){let r=$o.exec(i),o=$o.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&o+2===s){Oh(t,h===void 0?new _l(l,n,e):new vl(l,n,e));break}else{let d=t.map[l];d===void 0&&(d=new yl(l),Oh(t,d)),t=d}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);v1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Fh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var y1=37297,x1=0;function M1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}function b1(n){let e=gt.getPrimaries(gt.workingColorSpace),t=gt.getPrimaries(n),i;switch(e===t?i="":e===_a&&t===ga?i="LinearDisplayP3ToLinearSRGB":e===ga&&t===_a&&(i="LinearSRGBToLinearDisplayP3"),n){case $n:case Xa:return[i,"LinearTransferOETF"];case Ft:case ec:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Bh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+M1(n.getShaderSource(e),o)}else return s}function S1(n,e){let t=b1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function T1(n,e){let t;switch(e){case Gd:t="Linear";break;case Vd:t="Reinhard";break;case Hd:t="OptimizedCineon";break;case Wd:t="ACESFilmic";break;case qd:t="AgX";break;case Xd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function E1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_s).join(`
`)}function A1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(_s).join(`
`)}function w1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function C1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function _s(n){return n!==""}function zh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(n){return n.replace(R1,L1)}var P1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function L1(n,e){let t=it[e];if(t===void 0){let i=P1.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return xl(t)}var I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(n){return n.replace(I1,D1)}function D1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function U1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function N1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case bs:case Ss:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ss&&(e="ENVMAP_MODE_REFRACTION"),e}function F1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hu:e="ENVMAP_BLENDING_MULTIPLY";break;case zd:e="ENVMAP_BLENDING_MIX";break;case kd:e="ENVMAP_BLENDING_ADD";break}return e}function B1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function z1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,c=U1(t),h=N1(t),u=O1(t),d=F1(t),p=B1(t),_=t.isWebGL2?"":E1(t),v=A1(t),x=w1(r),g=s.createProgram(),f,M,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_s).join(`
`),f.length>0&&(f+=`
`),M=[_,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_s).join(`
`),M.length>0&&(M+=`
`)):(f=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),M=[_,Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?it.tonemapping_pars_fragment:"",t.toneMapping!==ui?T1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,S1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_s).join(`
`)),o=xl(o),o=zh(o,t),o=kh(o,t),l=xl(l),l=zh(l,t),l=kh(l,t),o=Gh(o),l=Gh(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let E=y+f+o,O=y+M+l,D=Fh(s,s.VERTEX_SHADER,E),P=Fh(s,s.FRAGMENT_SHADER,O);s.attachShader(g,D),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function k(J){if(n.debug.checkShaderErrors){let le=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(D).trim(),W=s.getShaderInfoLog(P).trim(),q=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,D,P);else{let ee=Bh(s,D,"vertex"),ne=Bh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+le+`
`+ee+`
`+ne)}else le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",le):(U===""||W==="")&&(K=!1);K&&(J.diagnostics={runnable:q,programLog:le,vertexShader:{log:U,prefix:f},fragmentShader:{log:W,prefix:M}})}s.deleteShader(D),s.deleteShader(P),b=new Ms(s,g),A=C1(s,g)}let b;this.getUniforms=function(){return b===void 0&&k(this),b};let A;this.getAttributes=function(){return A===void 0&&k(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,y1)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=P,this}var k1=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bl(e),t.set(e,i)),i}},bl=class{constructor(e){this.id=k1++,this.code=e,this.usedTimes=0}};function G1(n,e,t,i,s,r,o){let l=new ar,c=new Ml,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures,_=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function g(b,A,z,J,le){let U=J.fog,W=le.geometry,q=b.isMeshStandardMaterial?J.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||q),ee=K&&K.mapping===Wa?K.image.height:null,ne=v[b.type];b.precision!==null&&(_=s.getMaxPrecision(b.precision),_!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",_,"instead."));let oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,de=oe!==void 0?oe.length:0,Se=0;W.morphAttributes.position!==void 0&&(Se=1),W.morphAttributes.normal!==void 0&&(Se=2),W.morphAttributes.color!==void 0&&(Se=3);let j,fe,G,Q;if(ne){let tn=Dn[ne];j=tn.vertexShader,fe=tn.fragmentShader}else j=b.vertexShader,fe=b.fragmentShader,c.update(b),G=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);let w=n.getRenderTarget(),N=le.isInstancedMesh===!0,X=le.isBatchedMesh===!0,$=!!b.map,_e=!!b.matcap,L=!!K,me=!!b.aoMap,re=!!b.lightMap,ce=!!b.bumpMap,he=!!b.normalMap,ke=!!b.displacementMap,Pe=!!b.emissiveMap,C=!!b.metalnessMap,T=!!b.roughnessMap,Y=b.anisotropy>0,ye=b.clearcoat>0,ue=b.iridescence>0,ve=b.sheen>0,Fe=b.transmission>0,Le=Y&&!!b.anisotropyMap,ze=ye&&!!b.clearcoatMap,Xe=ye&&!!b.clearcoatNormalMap,et=ye&&!!b.clearcoatRoughnessMap,Me=ue&&!!b.iridescenceMap,ft=ue&&!!b.iridescenceThicknessMap,ct=ve&&!!b.sheenColorMap,je=ve&&!!b.sheenRoughnessMap,We=!!b.specularMap,Ge=!!b.specularColorMap,nt=!!b.specularIntensityMap,mt=Fe&&!!b.transmissionMap,Lt=Fe&&!!b.thicknessMap,ot=!!b.gradientMap,we=!!b.alphaMap,H=b.alphaTest>0,Ie=!!b.alphaHash,De=!!b.extensions,$e=!!W.attributes.uv1,qe=!!W.attributes.uv2,xt=!!W.attributes.uv3,Mt=ui;return b.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Mt=n.toneMapping),{isWebGL2:u,shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:fe,defines:b.defines,customVertexShaderID:G,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:_,batching:X,instancing:N,instancingColor:N&&le.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:w===null?n.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:$n,map:$,matcap:_e,envMap:L,envMapMode:L&&K.mapping,envMapCubeUVHeight:ee,aoMap:me,lightMap:re,bumpMap:ce,normalMap:he,displacementMap:p&&ke,emissiveMap:Pe,normalMapObjectSpace:he&&b.normalMapType===rf,normalMapTangentSpace:he&&b.normalMapType===xu,metalnessMap:C,roughnessMap:T,anisotropy:Y,anisotropyMap:Le,clearcoat:ye,clearcoatMap:ze,clearcoatNormalMap:Xe,clearcoatRoughnessMap:et,iridescence:ue,iridescenceMap:Me,iridescenceThicknessMap:ft,sheen:ve,sheenColorMap:ct,sheenRoughnessMap:je,specularMap:We,specularColorMap:Ge,specularIntensityMap:nt,transmission:Fe,transmissionMap:mt,thicknessMap:Lt,gradientMap:ot,opaque:b.transparent===!1&&b.blending===ys,alphaMap:we,alphaTest:H,alphaHash:Ie,combine:b.combine,mapUv:$&&x(b.map.channel),aoMapUv:me&&x(b.aoMap.channel),lightMapUv:re&&x(b.lightMap.channel),bumpMapUv:ce&&x(b.bumpMap.channel),normalMapUv:he&&x(b.normalMap.channel),displacementMapUv:ke&&x(b.displacementMap.channel),emissiveMapUv:Pe&&x(b.emissiveMap.channel),metalnessMapUv:C&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:Le&&x(b.anisotropyMap.channel),clearcoatMapUv:ze&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(b.sheenRoughnessMap.channel),specularMapUv:We&&x(b.specularMap.channel),specularColorMapUv:Ge&&x(b.specularColorMap.channel),specularIntensityMapUv:nt&&x(b.specularIntensityMap.channel),transmissionMapUv:mt&&x(b.transmissionMap.channel),thicknessMapUv:Lt&&x(b.thicknessMap.channel),alphaMapUv:we&&x(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(he||Y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,vertexUv1s:$e,vertexUv2s:qe,vertexUv3s:xt,pointsUvs:le.isPoints===!0&&!!W.attributes.uv&&($||we),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:le.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Se,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:$&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Xt,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:De&&b.extensions.derivatives===!0,extensionFragDepth:De&&b.extensions.fragDepth===!0,extensionDrawBuffers:De&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:De&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:De&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function f(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let z in b.defines)A.push(z),A.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(M(A,b),y(A,b),A.push(n.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function M(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function y(b,A){l.disableAll(),A.isWebGL2&&l.enable(0),A.supportsVertexTextures&&l.enable(1),A.instancing&&l.enable(2),A.instancingColor&&l.enable(3),A.matcap&&l.enable(4),A.envMap&&l.enable(5),A.normalMapObjectSpace&&l.enable(6),A.normalMapTangentSpace&&l.enable(7),A.clearcoat&&l.enable(8),A.iridescence&&l.enable(9),A.alphaTest&&l.enable(10),A.vertexColors&&l.enable(11),A.vertexAlphas&&l.enable(12),A.vertexUv1s&&l.enable(13),A.vertexUv2s&&l.enable(14),A.vertexUv3s&&l.enable(15),A.vertexTangents&&l.enable(16),A.anisotropy&&l.enable(17),A.alphaHash&&l.enable(18),A.batching&&l.enable(19),b.push(l.mask),l.disableAll(),A.fog&&l.enable(0),A.useFog&&l.enable(1),A.flatShading&&l.enable(2),A.logarithmicDepthBuffer&&l.enable(3),A.skinning&&l.enable(4),A.morphTargets&&l.enable(5),A.morphNormals&&l.enable(6),A.morphColors&&l.enable(7),A.premultipliedAlpha&&l.enable(8),A.shadowMapEnabled&&l.enable(9),A.useLegacyLights&&l.enable(10),A.doubleSided&&l.enable(11),A.flipSided&&l.enable(12),A.useDepthPacking&&l.enable(13),A.dithering&&l.enable(14),A.transmission&&l.enable(15),A.sheen&&l.enable(16),A.opaque&&l.enable(17),A.pointsUvs&&l.enable(18),A.decodeVideoTexture&&l.enable(19),b.push(l.mask)}function E(b){let A=v[b.type],z;if(A){let J=Dn[A];z=Pf.clone(J.uniforms)}else z=b.uniforms;return z}function O(b,A){let z;for(let J=0,le=h.length;J<le;J++){let U=h[J];if(U.cacheKey===A){z=U,++z.usedTimes;break}}return z===void 0&&(z=new z1(n,A,b,r),h.push(z)),z}function D(b){if(--b.usedTimes===0){let A=h.indexOf(b);h[A]=h[h.length-1],h.pop(),b.destroy()}}function P(b){c.remove(b)}function k(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:E,acquireProgram:O,releaseProgram:D,releaseShaderCache:P,programs:h,dispose:k}}function V1(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function H1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,p,_,v,x,g){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:p,material:_,groupOrder:v,renderOrder:d.renderOrder,z:x,group:g},n[e]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=_,f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=x,f.group=g),e++,f}function l(d,p,_,v,x,g){let f=o(d,p,_,v,x,g);_.transmission>0?i.push(f):_.transparent===!0?s.push(f):t.push(f)}function c(d,p,_,v,x,g){let f=o(d,p,_,v,x,g);_.transmission>0?i.unshift(f):_.transparent===!0?s.unshift(f):t.unshift(f)}function h(d,p){t.length>1&&t.sort(d||H1),i.length>1&&i.sort(p||Hh),s.length>1&&s.sort(p||Hh)}function u(){for(let d=e,p=n.length;d<p;d++){let _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function W1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Wh,n.set(i,[o])):s>=r.length?(o=new Wh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function X1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ht};break;case"SpotLight":t={position:new F,direction:new F,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function q1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Y1=0;function Z1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function J1(n,e){let t=new X1,i=q1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new F);let r=new F,o=new _t,l=new _t;function c(u,d){let p=0,_=0,v=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let x=0,g=0,f=0,M=0,y=0,E=0,O=0,D=0,P=0,k=0,b=0;u.sort(Z1);let A=d===!0?Math.PI:1;for(let J=0,le=u.length;J<le;J++){let U=u[J],W=U.color,q=U.intensity,K=U.distance,ee=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)p+=W.r*q*A,_+=W.g*q*A,v+=W.b*q*A;else if(U.isLightProbe){for(let ne=0;ne<9;ne++)s.probe[ne].addScaledVector(U.sh.coefficients[ne],q);b++}else if(U.isDirectionalLight){let ne=t.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity*A),U.castShadow){let oe=U.shadow,de=i.get(U);de.shadowBias=oe.bias,de.shadowNormalBias=oe.normalBias,de.shadowRadius=oe.radius,de.shadowMapSize=oe.mapSize,s.directionalShadow[x]=de,s.directionalShadowMap[x]=ee,s.directionalShadowMatrix[x]=U.shadow.matrix,E++}s.directional[x]=ne,x++}else if(U.isSpotLight){let ne=t.get(U);ne.position.setFromMatrixPosition(U.matrixWorld),ne.color.copy(W).multiplyScalar(q*A),ne.distance=K,ne.coneCos=Math.cos(U.angle),ne.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ne.decay=U.decay,s.spot[f]=ne;let oe=U.shadow;if(U.map&&(s.spotLightMap[P]=U.map,P++,oe.updateMatrices(U),U.castShadow&&k++),s.spotLightMatrix[f]=oe.matrix,U.castShadow){let de=i.get(U);de.shadowBias=oe.bias,de.shadowNormalBias=oe.normalBias,de.shadowRadius=oe.radius,de.shadowMapSize=oe.mapSize,s.spotShadow[f]=de,s.spotShadowMap[f]=ee,D++}f++}else if(U.isRectAreaLight){let ne=t.get(U);ne.color.copy(W).multiplyScalar(q),ne.halfWidth.set(U.width*.5,0,0),ne.halfHeight.set(0,U.height*.5,0),s.rectArea[M]=ne,M++}else if(U.isPointLight){let ne=t.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity*A),ne.distance=U.distance,ne.decay=U.decay,U.castShadow){let oe=U.shadow,de=i.get(U);de.shadowBias=oe.bias,de.shadowNormalBias=oe.normalBias,de.shadowRadius=oe.radius,de.shadowMapSize=oe.mapSize,de.shadowCameraNear=oe.camera.near,de.shadowCameraFar=oe.camera.far,s.pointShadow[g]=de,s.pointShadowMap[g]=ee,s.pointShadowMatrix[g]=U.shadow.matrix,O++}s.point[g]=ne,g++}else if(U.isHemisphereLight){let ne=t.get(U);ne.skyColor.copy(U.color).multiplyScalar(q*A),ne.groundColor.copy(U.groundColor).multiplyScalar(q*A),s.hemi[y]=ne,y++}}M>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_FLOAT_1,s.rectAreaLTC2=Ce.LTC_FLOAT_2):(s.rectAreaLTC1=Ce.LTC_HALF_1,s.rectAreaLTC2=Ce.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_FLOAT_1,s.rectAreaLTC2=Ce.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_HALF_1,s.rectAreaLTC2=Ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=_,s.ambient[2]=v;let z=s.hash;(z.directionalLength!==x||z.pointLength!==g||z.spotLength!==f||z.rectAreaLength!==M||z.hemiLength!==y||z.numDirectionalShadows!==E||z.numPointShadows!==O||z.numSpotShadows!==D||z.numSpotMaps!==P||z.numLightProbes!==b)&&(s.directional.length=x,s.spot.length=f,s.rectArea.length=M,s.point.length=g,s.hemi.length=y,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=D+P-k,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=b,z.directionalLength=x,z.pointLength=g,z.spotLength=f,z.rectAreaLength=M,z.hemiLength=y,z.numDirectionalShadows=E,z.numPointShadows=O,z.numSpotShadows=D,z.numSpotMaps=P,z.numLightProbes=b,s.version=Y1++)}function h(u,d){let p=0,_=0,v=0,x=0,g=0,f=d.matrixWorldInverse;for(let M=0,y=u.length;M<y;M++){let E=u[M];if(E.isDirectionalLight){let O=s.directional[p];O.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(f),p++}else if(E.isSpotLight){let O=s.spot[v];O.position.setFromMatrixPosition(E.matrixWorld),O.position.applyMatrix4(f),O.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(f),v++}else if(E.isRectAreaLight){let O=s.rectArea[x];O.position.setFromMatrixPosition(E.matrixWorld),O.position.applyMatrix4(f),l.identity(),o.copy(E.matrixWorld),o.premultiply(f),l.extractRotation(o),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),O.halfWidth.applyMatrix4(l),O.halfHeight.applyMatrix4(l),x++}else if(E.isPointLight){let O=s.point[_];O.position.setFromMatrixPosition(E.matrixWorld),O.position.applyMatrix4(f),_++}else if(E.isHemisphereLight){let O=s.hemi[g];O.direction.setFromMatrixPosition(E.matrixWorld),O.direction.transformDirection(f),g++}}}return{setup:c,setupView:h,state:s}}function Xh(n,e){let t=new J1(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function l(d){s.push(d)}function c(d){t.setup(i,d)}function h(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:h,pushLight:o,pushShadow:l}}function $1(n,e){let t=new WeakMap;function i(r,o=0){let l=t.get(r),c;return l===void 0?(c=new Xh(n,e),t.set(r,[c])):o>=l.length?(c=new Xh(n,e),l.push(c)):c=l[o],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var Sl=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},K1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j1=`uniform sampler2D shadow_pass;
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
}`;function Q1(n,e,t){let i=new or,s=new Ee,r=new Ee,o=new At,l=new Sl({depthPacking:sf}),c=new Tl,h={},u=t.maxTextureSize,d={[fi]:ln,[ln]:fi,[Xt]:Xt},p=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:K1,fragmentShader:j1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new wt;v.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dt(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let f=this.type;this.render=function(D,P,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let b=n.getRenderTarget(),A=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),J=n.state;J.setBlending(hi),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let le=f!==Xn&&this.type===Xn,U=f===Xn&&this.type!==Xn;for(let W=0,q=D.length;W<q;W++){let K=D[W],ee=K.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let ne=ee.getFrameExtents();if(s.multiply(ne),r.copy(ee.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,ee.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,ee.mapSize.y=r.y)),ee.map===null||le===!0||U===!0){let de=this.type!==Xn?{minFilter:an,magFilter:an}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Kn(s.x,s.y,de),ee.map.texture.name=K.name+".shadowMap",ee.camera.updateProjectionMatrix()}n.setRenderTarget(ee.map),n.clear();let oe=ee.getViewportCount();for(let de=0;de<oe;de++){let Se=ee.getViewport(de);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),J.viewport(o),ee.updateMatrices(K,de),i=ee.getFrustum(),E(P,k,ee.camera,K,this.type)}ee.isPointLightShadow!==!0&&this.type===Xn&&M(ee,k),ee.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(b,A,z)};function M(D,P){let k=e.update(x);p.defines.VSM_SAMPLES!==D.blurSamples&&(p.defines.VSM_SAMPLES=D.blurSamples,_.defines.VSM_SAMPLES=D.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Kn(s.x,s.y)),p.uniforms.shadow_pass.value=D.map.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(P,null,k,p,x,null),_.uniforms.shadow_pass.value=D.mapPass.texture,_.uniforms.resolution.value=D.mapSize,_.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(P,null,k,_,x,null)}function y(D,P,k,b){let A=null,z=k.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(z!==void 0)A=z;else if(A=k.isPointLight===!0?c:l,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let J=A.uuid,le=P.uuid,U=h[J];U===void 0&&(U={},h[J]=U);let W=U[le];W===void 0&&(W=A.clone(),U[le]=W,P.addEventListener("dispose",O)),A=W}if(A.visible=P.visible,A.wireframe=P.wireframe,b===Xn?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:d[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,k.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let J=n.properties.get(A);J.light=k}return A}function E(D,P,k,b,A){if(D.visible===!1)return;if(D.layers.test(P.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&A===Xn)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,D.matrixWorld);let le=e.update(D),U=D.material;if(Array.isArray(U)){let W=le.groups;for(let q=0,K=W.length;q<K;q++){let ee=W[q],ne=U[ee.materialIndex];if(ne&&ne.visible){let oe=y(D,ne,b,A);D.onBeforeShadow(n,D,P,k,le,oe,ee),n.renderBufferDirect(k,null,le,oe,D,ee),D.onAfterShadow(n,D,P,k,le,oe,ee)}}}else if(U.visible){let W=y(D,U,b,A);D.onBeforeShadow(n,D,P,k,le,W,null),n.renderBufferDirect(k,null,le,W,D,null),D.onAfterShadow(n,D,P,k,le,W,null)}}let J=D.children;for(let le=0,U=J.length;le<U;le++)E(J[le],P,k,b,A)}function O(D){D.target.removeEventListener("dispose",O);for(let k in h){let b=h[k],A=D.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}function eg(n,e,t){let i=t.isWebGL2;function s(){let H=!1,Ie=new At,De=null,$e=new At(0,0,0,0);return{setMask:function(qe){De!==qe&&!H&&(n.colorMask(qe,qe,qe,qe),De=qe)},setLocked:function(qe){H=qe},setClear:function(qe,xt,Mt,Vt,tn){tn===!0&&(qe*=Vt,xt*=Vt,Mt*=Vt),Ie.set(qe,xt,Mt,Vt),$e.equals(Ie)===!1&&(n.clearColor(qe,xt,Mt,Vt),$e.copy(Ie))},reset:function(){H=!1,De=null,$e.set(-1,0,0,0)}}}function r(){let H=!1,Ie=null,De=null,$e=null;return{setTest:function(qe){qe?X(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(qe){Ie!==qe&&!H&&(n.depthMask(qe),Ie=qe)},setFunc:function(qe){if(De!==qe){switch(qe){case Id:n.depthFunc(n.NEVER);break;case Dd:n.depthFunc(n.ALWAYS);break;case Ud:n.depthFunc(n.LESS);break;case da:n.depthFunc(n.LEQUAL);break;case Nd:n.depthFunc(n.EQUAL);break;case Od:n.depthFunc(n.GEQUAL);break;case Fd:n.depthFunc(n.GREATER);break;case Bd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=qe}},setLocked:function(qe){H=qe},setClear:function(qe){$e!==qe&&(n.clearDepth(qe),$e=qe)},reset:function(){H=!1,Ie=null,De=null,$e=null}}}function o(){let H=!1,Ie=null,De=null,$e=null,qe=null,xt=null,Mt=null,Vt=null,tn=null;return{setTest:function(bt){H||(bt?X(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(bt){Ie!==bt&&!H&&(n.stencilMask(bt),Ie=bt)},setFunc:function(bt,nn,In){(De!==bt||$e!==nn||qe!==In)&&(n.stencilFunc(bt,nn,In),De=bt,$e=nn,qe=In)},setOp:function(bt,nn,In){(xt!==bt||Mt!==nn||Vt!==In)&&(n.stencilOp(bt,nn,In),xt=bt,Mt=nn,Vt=In)},setLocked:function(bt){H=bt},setClear:function(bt){tn!==bt&&(n.clearStencil(bt),tn=bt)},reset:function(){H=!1,Ie=null,De=null,$e=null,qe=null,xt=null,Mt=null,Vt=null,tn=null}}}let l=new s,c=new r,h=new o,u=new WeakMap,d=new WeakMap,p={},_={},v=new WeakMap,x=[],g=null,f=!1,M=null,y=null,E=null,O=null,D=null,P=null,k=null,b=new ht(0,0,0),A=0,z=!1,J=null,le=null,U=null,W=null,q=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,ne=0,oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ee=ne>=1):oe.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ee=ne>=2);let de=null,Se={},j=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),G=new At().fromArray(j),Q=new At().fromArray(fe);function w(H,Ie,De,$e){let qe=new Uint8Array(4),xt=n.createTexture();n.bindTexture(H,xt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Mt=0;Mt<De;Mt++)i&&(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ie,0,n.RGBA,1,1,$e,0,n.RGBA,n.UNSIGNED_BYTE,qe):n.texImage2D(Ie+Mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,qe);return xt}let N={};N[n.TEXTURE_2D]=w(n.TEXTURE_2D,n.TEXTURE_2D,1),N[n.TEXTURE_CUBE_MAP]=w(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(N[n.TEXTURE_2D_ARRAY]=w(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),N[n.TEXTURE_3D]=w(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),X(n.DEPTH_TEST),c.setFunc(da),Pe(!1),C(Ec),X(n.CULL_FACE),he(hi);function X(H){p[H]!==!0&&(n.enable(H),p[H]=!0)}function $(H){p[H]!==!1&&(n.disable(H),p[H]=!1)}function _e(H,Ie){return _[H]!==Ie?(n.bindFramebuffer(H,Ie),_[H]=Ie,i&&(H===n.DRAW_FRAMEBUFFER&&(_[n.FRAMEBUFFER]=Ie),H===n.FRAMEBUFFER&&(_[n.DRAW_FRAMEBUFFER]=Ie)),!0):!1}function L(H,Ie){let De=x,$e=!1;if(H)if(De=v.get(Ie),De===void 0&&(De=[],v.set(Ie,De)),H.isWebGLMultipleRenderTargets){let qe=H.texture;if(De.length!==qe.length||De[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Mt=qe.length;xt<Mt;xt++)De[xt]=n.COLOR_ATTACHMENT0+xt;De.length=qe.length,$e=!0}}else De[0]!==n.COLOR_ATTACHMENT0&&(De[0]=n.COLOR_ATTACHMENT0,$e=!0);else De[0]!==n.BACK&&(De[0]=n.BACK,$e=!0);$e&&(t.isWebGL2?n.drawBuffers(De):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(De))}function me(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let re={[Li]:n.FUNC_ADD,[_d]:n.FUNC_SUBTRACT,[vd]:n.FUNC_REVERSE_SUBTRACT};if(i)re[Rc]=n.MIN,re[Pc]=n.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(re[Rc]=H.MIN_EXT,re[Pc]=H.MAX_EXT)}let ce={[yd]:n.ZERO,[xd]:n.ONE,[Md]:n.SRC_COLOR,[sl]:n.SRC_ALPHA,[wd]:n.SRC_ALPHA_SATURATE,[Ed]:n.DST_COLOR,[Sd]:n.DST_ALPHA,[bd]:n.ONE_MINUS_SRC_COLOR,[rl]:n.ONE_MINUS_SRC_ALPHA,[Ad]:n.ONE_MINUS_DST_COLOR,[Td]:n.ONE_MINUS_DST_ALPHA,[Cd]:n.CONSTANT_COLOR,[Rd]:n.ONE_MINUS_CONSTANT_COLOR,[Pd]:n.CONSTANT_ALPHA,[Ld]:n.ONE_MINUS_CONSTANT_ALPHA};function he(H,Ie,De,$e,qe,xt,Mt,Vt,tn,bt){if(H===hi){f===!0&&($(n.BLEND),f=!1);return}if(f===!1&&(X(n.BLEND),f=!0),H!==gd){if(H!==M||bt!==z){if((y!==Li||D!==Li)&&(n.blendEquation(n.FUNC_ADD),y=Li,D=Li),bt)switch(H){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ac:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ac:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}E=null,O=null,P=null,k=null,b.set(0,0,0),A=0,M=H,z=bt}return}qe=qe||Ie,xt=xt||De,Mt=Mt||$e,(Ie!==y||qe!==D)&&(n.blendEquationSeparate(re[Ie],re[qe]),y=Ie,D=qe),(De!==E||$e!==O||xt!==P||Mt!==k)&&(n.blendFuncSeparate(ce[De],ce[$e],ce[xt],ce[Mt]),E=De,O=$e,P=xt,k=Mt),(Vt.equals(b)===!1||tn!==A)&&(n.blendColor(Vt.r,Vt.g,Vt.b,tn),b.copy(Vt),A=tn),M=H,z=!1}function ke(H,Ie){H.side===Xt?$(n.CULL_FACE):X(n.CULL_FACE);let De=H.side===ln;Ie&&(De=!De),Pe(De),H.blending===ys&&H.transparent===!1?he(hi):he(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),l.setMask(H.colorWrite);let $e=H.stencilWrite;h.setTest($e),$e&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Y(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(H){J!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),J=H)}function C(H){H!==pd?(X(n.CULL_FACE),H!==le&&(H===Ec?n.cullFace(n.BACK):H===md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),le=H}function T(H){H!==U&&(ee&&n.lineWidth(H),U=H)}function Y(H,Ie,De){H?(X(n.POLYGON_OFFSET_FILL),(W!==Ie||q!==De)&&(n.polygonOffset(Ie,De),W=Ie,q=De)):$(n.POLYGON_OFFSET_FILL)}function ye(H){H?X(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function ue(H){H===void 0&&(H=n.TEXTURE0+K-1),de!==H&&(n.activeTexture(H),de=H)}function ve(H,Ie,De){De===void 0&&(de===null?De=n.TEXTURE0+K-1:De=de);let $e=Se[De];$e===void 0&&($e={type:void 0,texture:void 0},Se[De]=$e),($e.type!==H||$e.texture!==Ie)&&(de!==De&&(n.activeTexture(De),de=De),n.bindTexture(H,Ie||N[H]),$e.type=H,$e.texture=Ie)}function Fe(){let H=Se[de];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xe(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function je(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function We(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(H){G.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),G.copy(H))}function mt(H){Q.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Q.copy(H))}function Lt(H,Ie){let De=d.get(Ie);De===void 0&&(De=new WeakMap,d.set(Ie,De));let $e=De.get(H);$e===void 0&&($e=n.getUniformBlockIndex(Ie,H.name),De.set(H,$e))}function ot(H,Ie){let $e=d.get(Ie).get(H);u.get(Ie)!==$e&&(n.uniformBlockBinding(Ie,$e,H.__bindingPointIndex),u.set(Ie,$e))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},de=null,Se={},_={},v=new WeakMap,x=[],g=null,f=!1,M=null,y=null,E=null,O=null,D=null,P=null,k=null,b=new ht(0,0,0),A=0,z=!1,J=null,le=null,U=null,W=null,q=null,G.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:X,disable:$,bindFramebuffer:_e,drawBuffers:L,useProgram:me,setBlending:he,setMaterial:ke,setFlipSided:Pe,setCullFace:C,setLineWidth:T,setPolygonOffset:Y,setScissorTest:ye,activeTexture:ue,bindTexture:ve,unbindTexture:Fe,compressedTexImage2D:Le,compressedTexImage3D:ze,texImage2D:We,texImage3D:Ge,updateUBOMapping:Lt,uniformBlockBinding:ot,texStorage2D:ct,texStorage3D:je,texSubImage2D:Xe,texSubImage3D:et,compressedTexSubImage2D:Me,compressedTexSubImage3D:ft,scissor:nt,viewport:mt,reset:we}}function tg(n,e,t,i,s,r,o){let l=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,T){return _?new OffscreenCanvas(C,T):ya("canvas")}function x(C,T,Y,ye){let ue=1;if((C.width>ye||C.height>ye)&&(ue=ye/Math.max(C.width,C.height)),ue<1||T===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let ve=T?dl:Math.floor,Fe=ve(ue*C.width),Le=ve(ue*C.height);d===void 0&&(d=v(Fe,Le));let ze=Y?v(Fe,Le):d;return ze.width=Fe,ze.height=Le,ze.getContext("2d").drawImage(C,0,0,Fe,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Fe+"x"+Le+")."),ze}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function g(C){return lh(C.width)&&lh(C.height)}function f(C){return l?!1:C.wrapS!==Tn||C.wrapT!==Tn||C.minFilter!==an&&C.minFilter!==mn}function M(C,T){return C.generateMipmaps&&T&&C.minFilter!==an&&C.minFilter!==mn}function y(C){n.generateMipmap(C)}function E(C,T,Y,ye,ue=!1){if(l===!1)return T;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve=T;if(T===n.RED&&(Y===n.FLOAT&&(ve=n.R32F),Y===n.HALF_FLOAT&&(ve=n.R16F),Y===n.UNSIGNED_BYTE&&(ve=n.R8)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ve=n.R8UI),Y===n.UNSIGNED_SHORT&&(ve=n.R16UI),Y===n.UNSIGNED_INT&&(ve=n.R32UI),Y===n.BYTE&&(ve=n.R8I),Y===n.SHORT&&(ve=n.R16I),Y===n.INT&&(ve=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(ve=n.RG32F),Y===n.HALF_FLOAT&&(ve=n.RG16F),Y===n.UNSIGNED_BYTE&&(ve=n.RG8)),T===n.RGBA){let Fe=ue?ma:gt.getTransfer(ye);Y===n.FLOAT&&(ve=n.RGBA32F),Y===n.HALF_FLOAT&&(ve=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ve=Fe===Tt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return(ve===n.R16F||ve===n.R32F||ve===n.RG16F||ve===n.RG32F||ve===n.RGBA16F||ve===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function O(C,T,Y){return M(C,Y)===!0||C.isFramebufferTexture&&C.minFilter!==an&&C.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function D(C){return C===an||C===Lc||C===xo?n.NEAREST:n.LINEAR}function P(C){let T=C.target;T.removeEventListener("dispose",P),b(T),T.isVideoTexture&&u.delete(T)}function k(C){let T=C.target;T.removeEventListener("dispose",k),z(T)}function b(C){let T=i.get(C);if(T.__webglInit===void 0)return;let Y=C.source,ye=p.get(Y);if(ye){let ue=ye[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&A(C),Object.keys(ye).length===0&&p.delete(Y)}i.remove(C)}function A(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let Y=C.source,ye=p.get(Y);delete ye[T.__cacheKey],o.memory.textures--}function z(C){let T=C.texture,Y=i.get(C),ye=i.get(T);if(ye.__webglTexture!==void 0&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(Y.__webglFramebuffer[ue]))for(let ve=0;ve<Y.__webglFramebuffer[ue].length;ve++)n.deleteFramebuffer(Y.__webglFramebuffer[ue][ve]);else n.deleteFramebuffer(Y.__webglFramebuffer[ue]);Y.__webglDepthbuffer&&n.deleteRenderbuffer(Y.__webglDepthbuffer[ue])}else{if(Array.isArray(Y.__webglFramebuffer))for(let ue=0;ue<Y.__webglFramebuffer.length;ue++)n.deleteFramebuffer(Y.__webglFramebuffer[ue]);else n.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&n.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ue=0;ue<Y.__webglColorRenderbuffer.length;ue++)Y.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(Y.__webglColorRenderbuffer[ue]);Y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let ue=0,ve=T.length;ue<ve;ue++){let Fe=i.get(T[ue]);Fe.__webglTexture&&(n.deleteTexture(Fe.__webglTexture),o.memory.textures--),i.remove(T[ue])}i.remove(T),i.remove(C)}let J=0;function le(){J=0}function U(){let C=J;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),J+=1,C}function W(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function q(C,T){let Y=i.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){let ye=C.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(Y,C,T);return}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function K(C,T){let Y=i.get(C);if(C.version>0&&Y.__version!==C.version){G(Y,C,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function ee(C,T){let Y=i.get(C);if(C.version>0&&Y.__version!==C.version){G(Y,C,T);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function ne(C,T){let Y=i.get(C);if(C.version>0&&Y.__version!==C.version){Q(Y,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let oe={[Fi]:n.REPEAT,[Tn]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},de={[an]:n.NEAREST,[Lc]:n.NEAREST_MIPMAP_NEAREST,[xo]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[Yd]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},Se={[af]:n.NEVER,[df]:n.ALWAYS,[of]:n.LESS,[Mu]:n.LEQUAL,[lf]:n.EQUAL,[uf]:n.GEQUAL,[cf]:n.GREATER,[hf]:n.NOTEQUAL};function j(C,T,Y){if(Y?(n.texParameteri(C,n.TEXTURE_WRAP_S,oe[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,oe[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,oe[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,de[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,de[T.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(T.wrapS!==Tn||T.wrapT!==Tn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,D(T.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,D(T.minFilter)),T.minFilter!==an&&T.minFilter!==mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ye=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===an||T.minFilter!==xo&&T.minFilter!==ir||T.type===ci&&e.has("OES_texture_float_linear")===!1||l===!1&&T.type===sr&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(n.texParameterf(C,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function fe(C,T){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P));let ye=T.source,ue=p.get(ye);ue===void 0&&(ue={},p.set(ye,ue));let ve=W(T);if(ve!==C.__cacheKey){ue[ve]===void 0&&(ue[ve]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ue[ve].usedTimes++;let Fe=ue[C.__cacheKey];Fe!==void 0&&(ue[C.__cacheKey].usedTimes--,Fe.usedTimes===0&&A(T)),C.__cacheKey=ve,C.__webglTexture=ue[ve].texture}return Y}function G(C,T,Y){let ye=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ye=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ye=n.TEXTURE_3D);let ue=fe(C,T),ve=T.source;t.bindTexture(ye,C.__webglTexture,n.TEXTURE0+Y);let Fe=i.get(ve);if(ve.version!==Fe.__version||ue===!0){t.activeTexture(n.TEXTURE0+Y);let Le=gt.getPrimaries(gt.workingColorSpace),ze=T.colorSpace===gn?null:gt.getPrimaries(T.colorSpace),Xe=T.colorSpace===gn||Le===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let et=f(T)&&g(T.image)===!1,Me=x(T.image,et,!1,s.maxTextureSize);Me=Pe(T,Me);let ft=g(Me)||l,ct=r.convert(T.format,T.colorSpace),je=r.convert(T.type),We=E(T.internalFormat,ct,je,T.colorSpace,T.isVideoTexture);j(ye,T,ft);let Ge,nt=T.mipmaps,mt=l&&T.isVideoTexture!==!0&&We!==vu,Lt=Fe.__version===void 0||ue===!0,ot=O(T,Me,ft);if(T.isDepthTexture)We=n.DEPTH_COMPONENT,l?T.type===ci?We=n.DEPTH_COMPONENT32F:T.type===li?We=n.DEPTH_COMPONENT24:T.type===Ui?We=n.DEPTH24_STENCIL8:We=n.DEPTH_COMPONENT16:T.type===ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Ni&&We===n.DEPTH_COMPONENT&&T.type!==Ql&&T.type!==li&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=li,je=r.convert(T.type)),T.format===Ts&&We===n.DEPTH_COMPONENT&&(We=n.DEPTH_STENCIL,T.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Ui,je=r.convert(T.type))),Lt&&(mt?t.texStorage2D(n.TEXTURE_2D,1,We,Me.width,Me.height):t.texImage2D(n.TEXTURE_2D,0,We,Me.width,Me.height,0,ct,je,null));else if(T.isDataTexture)if(nt.length>0&&ft){mt&&Lt&&t.texStorage2D(n.TEXTURE_2D,ot,We,nt[0].width,nt[0].height);for(let we=0,H=nt.length;we<H;we++)Ge=nt[we],mt?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ge.width,Ge.height,ct,je,Ge.data):t.texImage2D(n.TEXTURE_2D,we,We,Ge.width,Ge.height,0,ct,je,Ge.data);T.generateMipmaps=!1}else mt?(Lt&&t.texStorage2D(n.TEXTURE_2D,ot,We,Me.width,Me.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me.width,Me.height,ct,je,Me.data)):t.texImage2D(n.TEXTURE_2D,0,We,Me.width,Me.height,0,ct,je,Me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){mt&&Lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ot,We,nt[0].width,nt[0].height,Me.depth);for(let we=0,H=nt.length;we<H;we++)Ge=nt[we],T.format!==En?ct!==null?mt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ge.width,Ge.height,Me.depth,ct,Ge.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,We,Ge.width,Ge.height,Me.depth,0,Ge.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ge.width,Ge.height,Me.depth,ct,je,Ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,We,Ge.width,Ge.height,Me.depth,0,ct,je,Ge.data)}else{mt&&Lt&&t.texStorage2D(n.TEXTURE_2D,ot,We,nt[0].width,nt[0].height);for(let we=0,H=nt.length;we<H;we++)Ge=nt[we],T.format!==En?ct!==null?mt?t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Ge.width,Ge.height,ct,Ge.data):t.compressedTexImage2D(n.TEXTURE_2D,we,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ge.width,Ge.height,ct,je,Ge.data):t.texImage2D(n.TEXTURE_2D,we,We,Ge.width,Ge.height,0,ct,je,Ge.data)}else if(T.isDataArrayTexture)mt?(Lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ot,We,Me.width,Me.height,Me.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,ct,je,Me.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,Me.width,Me.height,Me.depth,0,ct,je,Me.data);else if(T.isData3DTexture)mt?(Lt&&t.texStorage3D(n.TEXTURE_3D,ot,We,Me.width,Me.height,Me.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,ct,je,Me.data)):t.texImage3D(n.TEXTURE_3D,0,We,Me.width,Me.height,Me.depth,0,ct,je,Me.data);else if(T.isFramebufferTexture){if(Lt)if(mt)t.texStorage2D(n.TEXTURE_2D,ot,We,Me.width,Me.height);else{let we=Me.width,H=Me.height;for(let Ie=0;Ie<ot;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,We,we,H,0,ct,je,null),we>>=1,H>>=1}}else if(nt.length>0&&ft){mt&&Lt&&t.texStorage2D(n.TEXTURE_2D,ot,We,nt[0].width,nt[0].height);for(let we=0,H=nt.length;we<H;we++)Ge=nt[we],mt?t.texSubImage2D(n.TEXTURE_2D,we,0,0,ct,je,Ge):t.texImage2D(n.TEXTURE_2D,we,We,ct,je,Ge);T.generateMipmaps=!1}else mt?(Lt&&t.texStorage2D(n.TEXTURE_2D,ot,We,Me.width,Me.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,je,Me)):t.texImage2D(n.TEXTURE_2D,0,We,ct,je,Me);M(T,ft)&&y(ye),Fe.__version=ve.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Q(C,T,Y){if(T.image.length!==6)return;let ye=fe(C,T),ue=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Y);let ve=i.get(ue);if(ue.version!==ve.__version||ye===!0){t.activeTexture(n.TEXTURE0+Y);let Fe=gt.getPrimaries(gt.workingColorSpace),Le=T.colorSpace===gn?null:gt.getPrimaries(T.colorSpace),ze=T.colorSpace===gn||Fe===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Xe=T.isCompressedTexture||T.image[0].isCompressedTexture,et=T.image[0]&&T.image[0].isDataTexture,Me=[];for(let we=0;we<6;we++)!Xe&&!et?Me[we]=x(T.image[we],!1,!0,s.maxCubemapSize):Me[we]=et?T.image[we].image:T.image[we],Me[we]=Pe(T,Me[we]);let ft=Me[0],ct=g(ft)||l,je=r.convert(T.format,T.colorSpace),We=r.convert(T.type),Ge=E(T.internalFormat,je,We,T.colorSpace),nt=l&&T.isVideoTexture!==!0,mt=ve.__version===void 0||ye===!0,Lt=O(T,ft,ct);j(n.TEXTURE_CUBE_MAP,T,ct);let ot;if(Xe){nt&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Ge,ft.width,ft.height);for(let we=0;we<6;we++){ot=Me[we].mipmaps;for(let H=0;H<ot.length;H++){let Ie=ot[H];T.format!==En?je!==null?nt?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,0,0,Ie.width,Ie.height,je,Ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,Ge,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,0,0,Ie.width,Ie.height,je,We,Ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,Ge,Ie.width,Ie.height,0,je,We,Ie.data)}}}else{ot=T.mipmaps,nt&&mt&&(ot.length>0&&Lt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Ge,Me[0].width,Me[0].height));for(let we=0;we<6;we++)if(et){nt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Me[we].width,Me[we].height,je,We,Me[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ge,Me[we].width,Me[we].height,0,je,We,Me[we].data);for(let H=0;H<ot.length;H++){let De=ot[H].image[we].image;nt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,0,0,De.width,De.height,je,We,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,Ge,De.width,De.height,0,je,We,De.data)}}else{nt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,je,We,Me[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ge,je,We,Me[we]);for(let H=0;H<ot.length;H++){let Ie=ot[H];nt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,0,0,je,We,Ie.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,Ge,je,We,Ie.image[we])}}}M(T,ct)&&y(n.TEXTURE_CUBE_MAP),ve.__version=ue.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function w(C,T,Y,ye,ue,ve){let Fe=r.convert(Y.format,Y.colorSpace),Le=r.convert(Y.type),ze=E(Y.internalFormat,Fe,Le,Y.colorSpace);if(!i.get(T).__hasExternalTextures){let et=Math.max(1,T.width>>ve),Me=Math.max(1,T.height>>ve);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,ve,ze,et,Me,T.depth,0,Fe,Le,null):t.texImage2D(ue,ve,ze,et,Me,0,Fe,Le,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),he(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ue,i.get(Y).__webglTexture,0,ce(T)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ye,ue,i.get(Y).__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function N(C,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer&&!T.stencilBuffer){let ye=l===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Y||he(T)){let ue=T.depthTexture;ue&&ue.isDepthTexture&&(ue.type===ci?ye=n.DEPTH_COMPONENT32F:ue.type===li&&(ye=n.DEPTH_COMPONENT24));let ve=ce(T);he(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,ye,T.width,T.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,ye,T.width,T.height)}else n.renderbufferStorage(n.RENDERBUFFER,ye,T.width,T.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(T.depthBuffer&&T.stencilBuffer){let ye=ce(T);Y&&he(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,n.DEPTH24_STENCIL8,T.width,T.height):he(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,n.DEPTH24_STENCIL8,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{let ye=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ue=0;ue<ye.length;ue++){let ve=ye[ue],Fe=r.convert(ve.format,ve.colorSpace),Le=r.convert(ve.type),ze=E(ve.internalFormat,Fe,Le,ve.colorSpace),Xe=ce(T);Y&&he(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,ze,T.width,T.height):he(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe,ze,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ze,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function X(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);let ye=i.get(T.depthTexture).__webglTexture,ue=ce(T);if(T.depthTexture.format===Ni)he(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ye,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ye,0);else if(T.depthTexture.format===Ts)he(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ye,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function $(C){let T=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");X(T.__webglFramebuffer,C)}else if(Y){T.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ye]),T.__webglDepthbuffer[ye]=n.createRenderbuffer(),N(T.__webglDepthbuffer[ye],C,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=n.createRenderbuffer(),N(T.__webglDepthbuffer,C,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(C,T,Y){let ye=i.get(C);T!==void 0&&w(ye.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&$(C)}function L(C){let T=C.texture,Y=i.get(C),ye=i.get(T);C.addEventListener("dispose",k),C.isWebGLMultipleRenderTargets!==!0&&(ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture()),ye.__version=T.version,o.memory.textures++);let ue=C.isWebGLCubeRenderTarget===!0,ve=C.isWebGLMultipleRenderTargets===!0,Fe=g(C)||l;if(ue){Y.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(l&&T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[Le]=[];for(let ze=0;ze<T.mipmaps.length;ze++)Y.__webglFramebuffer[Le][ze]=n.createFramebuffer()}else Y.__webglFramebuffer[Le]=n.createFramebuffer()}else{if(l&&T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Le=0;Le<T.mipmaps.length;Le++)Y.__webglFramebuffer[Le]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ve)if(s.drawBuffers){let Le=C.texture;for(let ze=0,Xe=Le.length;ze<Xe;ze++){let et=i.get(Le[ze]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&C.samples>0&&he(C)===!1){let Le=ve?T:[T];Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ze=0;ze<Le.length;ze++){let Xe=Le[ze];Y.__webglColorRenderbuffer[ze]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ze]);let et=r.convert(Xe.format,Xe.colorSpace),Me=r.convert(Xe.type),ft=E(Xe.internalFormat,et,Me,Xe.colorSpace,C.isXRRenderTarget===!0),ct=ce(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,ft,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ze])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),N(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,ye.__webglTexture),j(n.TEXTURE_CUBE_MAP,T,Fe);for(let Le=0;Le<6;Le++)if(l&&T.mipmaps&&T.mipmaps.length>0)for(let ze=0;ze<T.mipmaps.length;ze++)w(Y.__webglFramebuffer[Le][ze],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ze);else w(Y.__webglFramebuffer[Le],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);M(T,Fe)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){let Le=C.texture;for(let ze=0,Xe=Le.length;ze<Xe;ze++){let et=Le[ze],Me=i.get(et);t.bindTexture(n.TEXTURE_2D,Me.__webglTexture),j(n.TEXTURE_2D,et,Fe),w(Y.__webglFramebuffer,C,et,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,0),M(et,Fe)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let Le=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(l?Le=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Le,ye.__webglTexture),j(Le,T,Fe),l&&T.mipmaps&&T.mipmaps.length>0)for(let ze=0;ze<T.mipmaps.length;ze++)w(Y.__webglFramebuffer[ze],C,T,n.COLOR_ATTACHMENT0,Le,ze);else w(Y.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,Le,0);M(T,Fe)&&y(Le),t.unbindTexture()}C.depthBuffer&&$(C)}function me(C){let T=g(C)||l,Y=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ye=0,ue=Y.length;ye<ue;ye++){let ve=Y[ye];if(M(ve,T)){let Fe=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Le=i.get(ve).__webglTexture;t.bindTexture(Fe,Le),y(Fe),t.unbindTexture()}}}function re(C){if(l&&C.samples>0&&he(C)===!1){let T=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],Y=C.width,ye=C.height,ue=n.COLOR_BUFFER_BIT,ve=[],Fe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(C),ze=C.isWebGLMultipleRenderTargets===!0;if(ze)for(let Xe=0;Xe<T.length;Xe++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Xe=0;Xe<T.length;Xe++){ve.push(n.COLOR_ATTACHMENT0+Xe),C.depthBuffer&&ve.push(Fe);let et=Le.__ignoreDepthValues!==void 0?Le.__ignoreDepthValues:!1;if(et===!1&&(C.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),ze&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Xe]),et===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Fe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Fe])),ze){let Me=i.get(T[Xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Me,0)}n.blitFramebuffer(0,0,Y,ye,0,0,Y,ye,ue,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ze)for(let Xe=0;Xe<T.length;Xe++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Xe]);let et=i.get(T[Xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}}function ce(C){return Math.min(s.maxSamples,C.samples)}function he(C){let T=i.get(C);return l&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(C){let T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Pe(C,T){let Y=C.colorSpace,ye=C.format,ue=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===hl||Y!==$n&&Y!==gn&&(gt.getTransfer(Y)===Tt?l===!1?e.has("EXT_sRGB")===!0&&ye===En?(C.format=hl,C.minFilter=mn,C.generateMipmaps=!1):T=xa.sRGBToLinear(T):(ye!==En||ue!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}this.allocateTextureUnit=U,this.resetTextureUnits=le,this.setTexture2D=q,this.setTexture2DArray=K,this.setTexture3D=ee,this.setTextureCube=ne,this.rebindTextures=_e,this.setupRenderTarget=L,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=w,this.useMultisampledRTT=he}function ng(n,e,t){let i=t.isWebGL2;function s(r,o=gn){let l,c=gt.getTransfer(o);if(r===di)return n.UNSIGNED_BYTE;if(r===fu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===pu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Zd)return n.BYTE;if(r===Jd)return n.SHORT;if(r===Ql)return n.UNSIGNED_SHORT;if(r===du)return n.INT;if(r===li)return n.UNSIGNED_INT;if(r===ci)return n.FLOAT;if(r===sr)return i?n.HALF_FLOAT:(l=e.get("OES_texture_half_float"),l!==null?l.HALF_FLOAT_OES:null);if(r===$d)return n.ALPHA;if(r===En)return n.RGBA;if(r===Kd)return n.LUMINANCE;if(r===jd)return n.LUMINANCE_ALPHA;if(r===Ni)return n.DEPTH_COMPONENT;if(r===Ts)return n.DEPTH_STENCIL;if(r===hl)return l=e.get("EXT_sRGB"),l!==null?l.SRGB_ALPHA_EXT:null;if(r===Qd)return n.RED;if(r===mu)return n.RED_INTEGER;if(r===ef)return n.RG;if(r===gu)return n.RG_INTEGER;if(r===_u)return n.RGBA_INTEGER;if(r===Mo||r===bo||r===So||r===To)if(c===Tt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Mo)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bo)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===So)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===To)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Mo)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bo)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===So)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===To)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ic||r===Dc||r===Uc||r===Nc)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Ic)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Dc)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Uc)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nc)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===vu)return l=e.get("WEBGL_compressed_texture_etc1"),l!==null?l.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Oc||r===Fc)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Oc)return c===Tt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Fc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Bc||r===zc||r===kc||r===Gc||r===Vc||r===Hc||r===Wc||r===Xc||r===qc||r===Yc||r===Zc||r===Jc||r===$c||r===Kc)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Bc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===zc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Gc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Vc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Hc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Yc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Zc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$c)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Kc)return c===Tt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Eo||r===jc||r===Qc)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Eo)return c===Tt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===jc)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Qc)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===tf||r===eh||r===th||r===nh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Eo)return l.COMPRESSED_RED_RGTC1_EXT;if(r===eh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===th)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ui?i?n.UNSIGNED_INT_24_8:(l=e.get("WEBGL_depth_texture"),l!==null?l.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var El=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},St=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ig={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),f=this._getHandJoint(h,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=u.position.distanceTo(d.position),_=.02,v=.005;h.inputState.pinching&&p>_+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=_-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Al=class extends pi{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",c=1,h=null,u=null,d=null,p=null,_=null,v=null,x=t.getContextAttributes(),g=null,f=null,M=[],y=[],E=new Ee,O=null,D=new Bt;D.layers.enable(1),D.viewport=new At;let P=new Bt;P.layers.enable(2),P.viewport=new At;let k=[D,P],b=new El;b.layers.enable(1),b.layers.enable(2);let A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let fe=M[j];return fe===void 0&&(fe=new Qs,M[j]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(j){let fe=M[j];return fe===void 0&&(fe=new Qs,M[j]=fe),fe.getGripSpace()},this.getHand=function(j){let fe=M[j];return fe===void 0&&(fe=new Qs,M[j]=fe),fe.getHandSpace()};function J(j){let fe=y.indexOf(j.inputSource);if(fe===-1)return;let G=M[fe];G!==void 0&&(G.update(j.inputSource,j.frame,h||o),G.dispatchEvent({type:j.type,data:j.inputSource}))}function le(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",le),s.removeEventListener("inputsourceschange",U);for(let j=0;j<M.length;j++){let fe=y[j];fe!==null&&(y[j]=null,M[j].disconnect(fe))}A=null,z=null,e.setRenderTarget(g),_=null,p=null,d=null,s=null,f=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){l=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",le),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let fe={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),f=new Kn(_.framebufferWidth,_.framebufferHeight,{format:En,type:di,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let fe=null,G=null,Q=null;x.depth&&(Q=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=x.stencil?Ts:Ni,G=x.stencil?Ui:li);let w={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};d=new XRWebGLBinding(s,t),p=d.createProjectionLayer(w),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),f=new Kn(p.textureWidth,p.textureHeight,{format:En,type:di,depthTexture:new Pa(p.textureWidth,p.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let N=e.properties.get(f);N.__ignoreDepthValues=p.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(l),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(j){for(let fe=0;fe<j.removed.length;fe++){let G=j.removed[fe],Q=y.indexOf(G);Q>=0&&(y[Q]=null,M[Q].disconnect(G))}for(let fe=0;fe<j.added.length;fe++){let G=j.added[fe],Q=y.indexOf(G);if(Q===-1){for(let N=0;N<M.length;N++)if(N>=y.length){y.push(G),Q=N;break}else if(y[N]===null){y[N]=G,Q=N;break}if(Q===-1)break}let w=M[Q];w&&w.connect(G)}}let W=new F,q=new F;function K(j,fe,G){W.setFromMatrixPosition(fe.matrixWorld),q.setFromMatrixPosition(G.matrixWorld);let Q=W.distanceTo(q),w=fe.projectionMatrix.elements,N=G.projectionMatrix.elements,X=w[14]/(w[10]-1),$=w[14]/(w[10]+1),_e=(w[9]+1)/w[5],L=(w[9]-1)/w[5],me=(w[8]-1)/w[0],re=(N[8]+1)/N[0],ce=X*me,he=X*re,ke=Q/(-me+re),Pe=ke*-me;fe.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Pe),j.translateZ(ke),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let C=X+ke,T=$+ke,Y=ce-Pe,ye=he+(Q-Pe),ue=_e*$/T*C,ve=L*$/T*C;j.projectionMatrix.makePerspective(Y,ye,ue,ve,C,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function ee(j,fe){fe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(fe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;b.near=P.near=D.near=j.near,b.far=P.far=D.far=j.far,(A!==b.near||z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,z=b.far);let fe=j.parent,G=b.cameras;ee(b,fe);for(let Q=0;Q<G.length;Q++)ee(G[Q],fe);G.length===2?K(b,D,P):b.projectionMatrix.copy(D.projectionMatrix),ne(j,b,fe)};function ne(j,fe,G){G===null?j.matrix.copy(fe.matrixWorld):(j.matrix.copy(G.matrixWorld),j.matrix.invert(),j.matrix.multiply(fe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(fe.projectionMatrix),j.projectionMatrixInverse.copy(fe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ul*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&_===null))return c},this.setFoveation=function(j){c=j,p!==null&&(p.fixedFoveation=j),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=j)};let oe=null;function de(j,fe){if(u=fe.getViewerPose(h||o),v=fe,u!==null){let G=u.views;_!==null&&(e.setRenderTargetFramebuffer(f,_.framebuffer),e.setRenderTarget(f));let Q=!1;G.length!==b.cameras.length&&(b.cameras.length=0,Q=!0);for(let w=0;w<G.length;w++){let N=G[w],X=null;if(_!==null)X=_.getViewport(N);else{let _e=d.getViewSubImage(p,N);X=_e.viewport,w===0&&(e.setRenderTargetTextures(f,_e.colorTexture,p.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(f))}let $=k[w];$===void 0&&($=new Bt,$.layers.enable(w),$.viewport=new At,k[w]=$),$.matrix.fromArray(N.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(N.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(X.x,X.y,X.width,X.height),w===0&&(b.matrix.copy($.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Q===!0&&b.cameras.push($)}}for(let G=0;G<M.length;G++){let Q=y[G],w=M[G];Q!==null&&w!==void 0&&w.update(Q,fe,h||o)}oe&&oe(j,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),v=null}let Se=new Eu;Se.setAnimationLoop(de),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}};function sg(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Tu(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,M,y,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&_(g,f,E)):f.isMeshMatcapMaterial?(r(g,f),v(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&l(g,f)):f.isPointsMaterial?c(g,f,M,y):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===ln&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===ln&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let M=e.get(f).envMap;if(M&&(g.envMap.value=M,g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap){g.lightMap.value=f.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=f.lightMapIntensity*y,t(f.lightMap,g.lightMapTransform)}f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function l(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,M,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=y*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),e.get(f).envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function _(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&g.clearcoatNormalScale.value.negate())),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let M=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rg(n,e,t,i){let s={},r={},o=[],l=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(M,y){let E=y.program;i.uniformBlockBinding(M,E)}function h(M,y){let E=s[M.id];E===void 0&&(v(M),E=u(M),s[M.id]=E,M.addEventListener("dispose",g));let O=y.program;i.updateUBOMapping(M,O);let D=e.render.frame;r[M.id]!==D&&(p(M),r[M.id]=D)}function u(M){let y=d();M.__bindingPointIndex=y;let E=n.createBuffer(),O=M.__size,D=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,O,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,E),E}function d(){for(let M=0;M<l;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let y=s[M.id],E=M.uniforms,O=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let D=0,P=E.length;D<P;D++){let k=Array.isArray(E[D])?E[D]:[E[D]];for(let b=0,A=k.length;b<A;b++){let z=k[b];if(_(z,D,b,O)===!0){let J=z.__offset,le=Array.isArray(z.value)?z.value:[z.value],U=0;for(let W=0;W<le.length;W++){let q=le[W],K=x(q);typeof q=="number"||typeof q=="boolean"?(z.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,J+U,z.__data)):q.isMatrix3?(z.__data[0]=q.elements[0],z.__data[1]=q.elements[1],z.__data[2]=q.elements[2],z.__data[3]=0,z.__data[4]=q.elements[3],z.__data[5]=q.elements[4],z.__data[6]=q.elements[5],z.__data[7]=0,z.__data[8]=q.elements[6],z.__data[9]=q.elements[7],z.__data[10]=q.elements[8],z.__data[11]=0):(q.toArray(z.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,J,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(M,y,E,O){let D=M.value,P=y+"_"+E;if(O[P]===void 0)return typeof D=="number"||typeof D=="boolean"?O[P]=D:O[P]=D.clone(),!0;{let k=O[P];if(typeof D=="number"||typeof D=="boolean"){if(k!==D)return O[P]=D,!0}else if(k.equals(D)===!1)return k.copy(D),!0}return!1}function v(M){let y=M.uniforms,E=0,O=16;for(let P=0,k=y.length;P<k;P++){let b=Array.isArray(y[P])?y[P]:[y[P]];for(let A=0,z=b.length;A<z;A++){let J=b[A],le=Array.isArray(J.value)?J.value:[J.value];for(let U=0,W=le.length;U<W;U++){let q=le[U],K=x(q),ee=E%O;ee!==0&&O-ee<K.boundary&&(E+=O-ee),J.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=E,E+=K.storage}}}let D=E%O;return D>0&&(E+=O-D),M.__size=E,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let E=o.indexOf(y.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:h,dispose:f}}var lr=class{constructor(e={}){let{canvas:t=pf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let p;i!==null?p=i.getContextAttributes().alpha:p=o;let _=new Uint32Array(4),v=new Int32Array(4),x=null,g=null,f=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this._useLegacyLights=!1,this.toneMapping=ui,this.toneMappingExposure=1;let y=this,E=!1,O=0,D=0,P=null,k=-1,b=null,A=new At,z=new At,J=null,le=new ht(0),U=0,W=t.width,q=t.height,K=1,ee=null,ne=null,oe=new At(0,0,W,q),de=new At(0,0,W,q),Se=!1,j=new or,fe=!1,G=!1,Q=null,w=new _t,N=new Ee,X=new F,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function _e(){return P===null?K:1}let L=i;function me(R,Z){for(let ie=0;ie<R.length;ie++){let se=R[ie],te=t.getContext(se,Z);if(te!==null)return te}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),L===null){let Z=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&Z.shift(),L=me(Z,R),L===null)throw me(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,ce,he,ke,Pe,C,T,Y,ye,ue,ve,Fe,Le,ze,Xe,et,Me,ft,ct,je,We,Ge,nt,mt;function Lt(){re=new Tm(L),ce=new vm(L,re,e),re.init(ce),Ge=new ng(L,re,ce),he=new eg(L,re,ce),ke=new wm(L),Pe=new V1,C=new tg(L,re,he,Pe,ce,Ge,ke),T=new xm(y),Y=new Sm(y),ye=new Nf(L,ce),nt=new gm(L,re,ye,ce),ue=new Em(L,ye,ke,nt),ve=new Lm(L,ue,ye,ke),ct=new Pm(L,ce,C),et=new ym(Pe),Fe=new G1(y,T,Y,re,ce,nt,et),Le=new sg(y,Pe),ze=new W1,Xe=new $1(re,ce),ft=new mm(y,T,Y,he,ve,p,c),Me=new Q1(y,ve,ce),mt=new rg(L,ke,ce,he),je=new _m(L,re,ke,ce),We=new Am(L,re,ke,ce),ke.programs=Fe.programs,y.capabilities=ce,y.extensions=re,y.properties=Pe,y.renderLists=ze,y.shadowMap=Me,y.state=he,y.info=ke}Lt();let ot=new Al(y,L);this.xr=ot,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(W,q,!1))},this.getSize=function(R){return R.set(W,q)},this.setSize=function(R,Z,ie=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,q=Z,t.width=Math.floor(R*K),t.height=Math.floor(Z*K),ie===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(W*K,q*K).floor()},this.setDrawingBufferSize=function(R,Z,ie){W=R,q=Z,K=ie,t.width=Math.floor(R*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(oe)},this.setViewport=function(R,Z,ie,se){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,Z,ie,se),he.viewport(A.copy(oe).multiplyScalar(K).floor())},this.getScissor=function(R){return R.copy(de)},this.setScissor=function(R,Z,ie,se){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,Z,ie,se),he.scissor(z.copy(de).multiplyScalar(K).floor())},this.getScissorTest=function(){return Se},this.setScissorTest=function(R){he.setScissorTest(Se=R)},this.setOpaqueSort=function(R){ee=R},this.setTransparentSort=function(R){ne=R},this.getClearColor=function(R){return R.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(R=!0,Z=!0,ie=!0){let se=0;if(R){let te=!1;if(P!==null){let Oe=P.texture.format;te=Oe===_u||Oe===gu||Oe===mu}if(te){let Oe=P.texture.type,Ve=Oe===di||Oe===li||Oe===Ql||Oe===Ui||Oe===fu||Oe===pu,Je=ft.getClearColor(),Ke=ft.getClearAlpha(),rt=Je.r,Qe=Je.g,tt=Je.b;Ve?(_[0]=rt,_[1]=Qe,_[2]=tt,_[3]=Ke,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=rt,v[1]=Qe,v[2]=tt,v[3]=Ke,L.clearBufferiv(L.COLOR,0,v))}else se|=L.COLOR_BUFFER_BIT}Z&&(se|=L.DEPTH_BUFFER_BIT),ie&&(se|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),ze.dispose(),Xe.dispose(),Pe.dispose(),T.dispose(),Y.dispose(),ve.dispose(),nt.dispose(),mt.dispose(),Fe.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",tn),ot.removeEventListener("sessionend",bt),Q&&(Q.dispose(),Q=null),nn.stop()};function we(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=ke.autoReset,Z=Me.enabled,ie=Me.autoUpdate,se=Me.needsUpdate,te=Me.type;Lt(),ke.autoReset=R,Me.enabled=Z,Me.autoUpdate=ie,Me.needsUpdate=se,Me.type=te}function Ie(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function De(R){let Z=R.target;Z.removeEventListener("dispose",De),$e(Z)}function $e(R){qe(R),Pe.remove(R)}function qe(R){let Z=Pe.get(R).programs;Z!==void 0&&(Z.forEach(function(ie){Fe.releaseProgram(ie)}),R.isShaderMaterial&&Fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,ie,se,te,Oe){Z===null&&(Z=$);let Ve=te.isMesh&&te.matrixWorld.determinant()<0,Je=hd(R,Z,ie,se,te);he.setMaterial(se,Ve);let Ke=ie.index,rt=1;if(se.wireframe===!0){if(Ke=ue.getWireframeAttribute(ie),Ke===void 0)return;rt=2}let Qe=ie.drawRange,tt=ie.attributes.position,Ut=Qe.start*rt,cn=(Qe.start+Qe.count)*rt;Oe!==null&&(Ut=Math.max(Ut,Oe.start*rt),cn=Math.min(cn,(Oe.start+Oe.count)*rt)),Ke!==null?(Ut=Math.max(Ut,0),cn=Math.min(cn,Ke.count)):tt!=null&&(Ut=Math.max(Ut,0),cn=Math.min(cn,tt.count));let Ht=cn-Ut;if(Ht<0||Ht===1/0)return;nt.setup(te,se,Je,ie,Ke);let zn,Ct=je;if(Ke!==null&&(zn=ye.get(Ke),Ct=We,Ct.setIndex(zn)),te.isMesh)se.wireframe===!0?(he.setLineWidth(se.wireframeLinewidth*_e()),Ct.setMode(L.LINES)):Ct.setMode(L.TRIANGLES);else if(te.isLine){let lt=se.linewidth;lt===void 0&&(lt=1),he.setLineWidth(lt*_e()),te.isLineSegments?Ct.setMode(L.LINES):te.isLineLoop?Ct.setMode(L.LINE_LOOP):Ct.setMode(L.LINE_STRIP)}else te.isPoints?Ct.setMode(L.POINTS):te.isSprite&&Ct.setMode(L.TRIANGLES);if(te.isBatchedMesh)Ct.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)Ct.renderInstances(Ut,Ht,te.count);else if(ie.isInstancedBufferGeometry){let lt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,go=Math.min(ie.instanceCount,lt);Ct.renderInstances(Ut,Ht,go)}else Ct.render(Ut,Ht)};function xt(R,Z,ie){R.transparent===!0&&R.side===Xt&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,Ur(R,Z,ie),R.side=fi,R.needsUpdate=!0,Ur(R,Z,ie),R.side=Xt):Ur(R,Z,ie)}this.compile=function(R,Z,ie=null){ie===null&&(ie=R),g=Xe.get(ie),g.init(),M.push(g),ie.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(g.pushLight(te),te.castShadow&&g.pushShadow(te))}),R!==ie&&R.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(g.pushLight(te),te.castShadow&&g.pushShadow(te))}),g.setupLights(y._useLegacyLights);let se=new Set;return R.traverse(function(te){let Oe=te.material;if(Oe)if(Array.isArray(Oe))for(let Ve=0;Ve<Oe.length;Ve++){let Je=Oe[Ve];xt(Je,ie,te),se.add(Je)}else xt(Oe,ie,te),se.add(Oe)}),M.pop(),g=null,se},this.compileAsync=function(R,Z,ie=null){let se=this.compile(R,Z,ie);return new Promise(te=>{function Oe(){if(se.forEach(function(Ve){Pe.get(Ve).currentProgram.isReady()&&se.delete(Ve)}),se.size===0){te(R);return}setTimeout(Oe,10)}re.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Mt=null;function Vt(R){Mt&&Mt(R)}function tn(){nn.stop()}function bt(){nn.start()}let nn=new Eu;nn.setAnimationLoop(Vt),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(R){Mt=R,ot.setAnimationLoop(R),R===null?nn.stop():nn.start()},ot.addEventListener("sessionstart",tn),ot.addEventListener("sessionend",bt),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(Z),Z=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,Z,P),g=Xe.get(R,M.length),g.init(),M.push(g),w.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),j.setFromProjectionMatrix(w),G=this.localClippingEnabled,fe=et.init(this.clippingPlanes,G),x=ze.get(R,f.length),x.init(),f.push(x),In(R,Z,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(ee,ne),this.info.render.frame++,fe===!0&&et.beginShadows();let ie=g.state.shadowsArray;if(Me.render(ie,R,Z),fe===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset(),ft.render(x,R),g.setupLights(y._useLegacyLights),Z.isArrayCamera){let se=Z.cameras;for(let te=0,Oe=se.length;te<Oe;te++){let Ve=se[te];yc(x,R,Ve,Ve.viewport)}}else yc(x,R,Z);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(y,R,Z),nt.resetDefaultState(),k=-1,b=null,M.pop(),M.length>0?g=M[M.length-1]:g=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function In(R,Z,ie,se){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){se&&X.setFromMatrixPosition(R.matrixWorld).applyMatrix4(w);let Ve=ve.update(R),Je=R.material;Je.visible&&x.push(R,Ve,Je,ie,X.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){let Ve=ve.update(R),Je=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),X.copy(R.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),X.copy(Ve.boundingSphere.center)),X.applyMatrix4(R.matrixWorld).applyMatrix4(w)),Array.isArray(Je)){let Ke=Ve.groups;for(let rt=0,Qe=Ke.length;rt<Qe;rt++){let tt=Ke[rt],Ut=Je[tt.materialIndex];Ut&&Ut.visible&&x.push(R,Ve,Ut,ie,X.z,tt)}}else Je.visible&&x.push(R,Ve,Je,ie,X.z,null)}}let Oe=R.children;for(let Ve=0,Je=Oe.length;Ve<Je;Ve++)In(Oe[Ve],Z,ie,se)}function yc(R,Z,ie,se){let te=R.opaque,Oe=R.transmissive,Ve=R.transparent;g.setupLightsView(ie),fe===!0&&et.setGlobalState(y.clippingPlanes,ie),Oe.length>0&&cd(te,Oe,Z,ie),se&&he.viewport(A.copy(se)),te.length>0&&Dr(te,Z,ie),Oe.length>0&&Dr(Oe,Z,ie),Ve.length>0&&Dr(Ve,Z,ie),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function cd(R,Z,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;let Oe=ce.isWebGL2;Q===null&&(Q=new Kn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?sr:di,minFilter:ir,samples:Oe?4:0})),y.getDrawingBufferSize(N),Oe?Q.setSize(N.x,N.y):Q.setSize(dl(N.x),dl(N.y));let Ve=y.getRenderTarget();y.setRenderTarget(Q),y.getClearColor(le),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear();let Je=y.toneMapping;y.toneMapping=ui,Dr(R,ie,se),C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q);let Ke=!1;for(let rt=0,Qe=Z.length;rt<Qe;rt++){let tt=Z[rt],Ut=tt.object,cn=tt.geometry,Ht=tt.material,zn=tt.group;if(Ht.side===Xt&&Ut.layers.test(se.layers)){let Ct=Ht.side;Ht.side=ln,Ht.needsUpdate=!0,xc(Ut,ie,se,cn,Ht,zn),Ht.side=Ct,Ht.needsUpdate=!0,Ke=!0}}Ke===!0&&(C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q)),y.setRenderTarget(Ve),y.setClearColor(le,U),y.toneMapping=Je}function Dr(R,Z,ie){let se=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,Oe=R.length;te<Oe;te++){let Ve=R[te],Je=Ve.object,Ke=Ve.geometry,rt=se===null?Ve.material:se,Qe=Ve.group;Je.layers.test(ie.layers)&&xc(Je,Z,ie,Ke,rt,Qe)}}function xc(R,Z,ie,se,te,Oe){R.onBeforeRender(y,Z,ie,se,te,Oe),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),te.onBeforeRender(y,Z,ie,se,R,Oe),te.transparent===!0&&te.side===Xt&&te.forceSinglePass===!1?(te.side=ln,te.needsUpdate=!0,y.renderBufferDirect(ie,Z,se,te,R,Oe),te.side=fi,te.needsUpdate=!0,y.renderBufferDirect(ie,Z,se,te,R,Oe),te.side=Xt):y.renderBufferDirect(ie,Z,se,te,R,Oe),R.onAfterRender(y,Z,ie,se,te,Oe)}function Ur(R,Z,ie){Z.isScene!==!0&&(Z=$);let se=Pe.get(R),te=g.state.lights,Oe=g.state.shadowsArray,Ve=te.state.version,Je=Fe.getParameters(R,te.state,Oe,Z,ie),Ke=Fe.getProgramCacheKey(Je),rt=se.programs;se.environment=R.isMeshStandardMaterial?Z.environment:null,se.fog=Z.fog,se.envMap=(R.isMeshStandardMaterial?Y:T).get(R.envMap||se.environment),rt===void 0&&(R.addEventListener("dispose",De),rt=new Map,se.programs=rt);let Qe=rt.get(Ke);if(Qe!==void 0){if(se.currentProgram===Qe&&se.lightsStateVersion===Ve)return bc(R,Je),Qe}else Je.uniforms=Fe.getUniforms(R),R.onBuild(ie,Je,y),R.onBeforeCompile(Je,y),Qe=Fe.acquireProgram(Je,Ke),rt.set(Ke,Qe),se.uniforms=Je.uniforms;let tt=se.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(tt.clippingPlanes=et.uniform),bc(R,Je),se.needsLights=dd(R),se.lightsStateVersion=Ve,se.needsLights&&(tt.ambientLightColor.value=te.state.ambient,tt.lightProbe.value=te.state.probe,tt.directionalLights.value=te.state.directional,tt.directionalLightShadows.value=te.state.directionalShadow,tt.spotLights.value=te.state.spot,tt.spotLightShadows.value=te.state.spotShadow,tt.rectAreaLights.value=te.state.rectArea,tt.ltc_1.value=te.state.rectAreaLTC1,tt.ltc_2.value=te.state.rectAreaLTC2,tt.pointLights.value=te.state.point,tt.pointLightShadows.value=te.state.pointShadow,tt.hemisphereLights.value=te.state.hemi,tt.directionalShadowMap.value=te.state.directionalShadowMap,tt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,tt.spotShadowMap.value=te.state.spotShadowMap,tt.spotLightMatrix.value=te.state.spotLightMatrix,tt.spotLightMap.value=te.state.spotLightMap,tt.pointShadowMap.value=te.state.pointShadowMap,tt.pointShadowMatrix.value=te.state.pointShadowMatrix),se.currentProgram=Qe,se.uniformsList=null,Qe}function Mc(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=Ms.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function bc(R,Z){let ie=Pe.get(R);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function hd(R,Z,ie,se,te){Z.isScene!==!0&&(Z=$),C.resetTextureUnits();let Oe=Z.fog,Ve=se.isMeshStandardMaterial?Z.environment:null,Je=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$n,Ke=(se.isMeshStandardMaterial?Y:T).get(se.envMap||Ve),rt=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Qe=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),tt=!!ie.morphAttributes.position,Ut=!!ie.morphAttributes.normal,cn=!!ie.morphAttributes.color,Ht=ui;se.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let zn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Ct=zn!==void 0?zn.length:0,lt=Pe.get(se),go=g.state.lights;if(fe===!0&&(G===!0||R!==b)){let fn=R===b&&se.id===k;et.setState(se,R,fn)}let It=!1;se.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==go.state.version||lt.outputColorSpace!==Je||te.isBatchedMesh&&lt.batching===!1||!te.isBatchedMesh&&lt.batching===!0||te.isInstancedMesh&&lt.instancing===!1||!te.isInstancedMesh&&lt.instancing===!0||te.isSkinnedMesh&&lt.skinning===!1||!te.isSkinnedMesh&&lt.skinning===!0||te.isInstancedMesh&&lt.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&lt.instancingColor===!1&&te.instanceColor!==null||lt.envMap!==Ke||se.fog===!0&&lt.fog!==Oe||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==et.numPlanes||lt.numIntersection!==et.numIntersection)||lt.vertexAlphas!==rt||lt.vertexTangents!==Qe||lt.morphTargets!==tt||lt.morphNormals!==Ut||lt.morphColors!==cn||lt.toneMapping!==Ht||ce.isWebGL2===!0&&lt.morphTargetsCount!==Ct)&&(It=!0):(It=!0,lt.__version=se.version);let Ti=lt.currentProgram;It===!0&&(Ti=Ur(se,Z,te));let Sc=!1,Gs=!1,_o=!1,Jt=Ti.getUniforms(),Ei=lt.uniforms;if(he.useProgram(Ti.program)&&(Sc=!0,Gs=!0,_o=!0),se.id!==k&&(k=se.id,Gs=!0),Sc||b!==R){Jt.setValue(L,"projectionMatrix",R.projectionMatrix),Jt.setValue(L,"viewMatrix",R.matrixWorldInverse);let fn=Jt.map.cameraPosition;fn!==void 0&&fn.setValue(L,X.setFromMatrixPosition(R.matrixWorld)),ce.logarithmicDepthBuffer&&Jt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Jt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Gs=!0,_o=!0)}if(te.isSkinnedMesh){Jt.setOptional(L,te,"bindMatrix"),Jt.setOptional(L,te,"bindMatrixInverse");let fn=te.skeleton;fn&&(ce.floatVertexTextures?(fn.boneTexture===null&&fn.computeBoneTexture(),Jt.setValue(L,"boneTexture",fn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}te.isBatchedMesh&&(Jt.setOptional(L,te,"batchingTexture"),Jt.setValue(L,"batchingTexture",te._matricesTexture,C));let vo=ie.morphAttributes;if((vo.position!==void 0||vo.normal!==void 0||vo.color!==void 0&&ce.isWebGL2===!0)&&ct.update(te,ie,Ti),(Gs||lt.receiveShadow!==te.receiveShadow)&&(lt.receiveShadow=te.receiveShadow,Jt.setValue(L,"receiveShadow",te.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Ei.envMap.value=Ke,Ei.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),Gs&&(Jt.setValue(L,"toneMappingExposure",y.toneMappingExposure),lt.needsLights&&ud(Ei,_o),Oe&&se.fog===!0&&Le.refreshFogUniforms(Ei,Oe),Le.refreshMaterialUniforms(Ei,se,K,q,Q),Ms.upload(L,Mc(lt),Ei,C)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Ms.upload(L,Mc(lt),Ei,C),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Jt.setValue(L,"center",te.center),Jt.setValue(L,"modelViewMatrix",te.modelViewMatrix),Jt.setValue(L,"normalMatrix",te.normalMatrix),Jt.setValue(L,"modelMatrix",te.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let fn=se.uniformsGroups;for(let yo=0,fd=fn.length;yo<fd;yo++)if(ce.isWebGL2){let Tc=fn[yo];mt.update(Tc,Ti),mt.bind(Tc,Ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ti}function ud(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function dd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,Z,ie){Pe.get(R.texture).__webglTexture=Z,Pe.get(R.depthTexture).__webglTexture=ie;let se=Pe.get(R);se.__hasExternalTextures=!0,se.__hasExternalTextures&&(se.__autoAllocateDepthBuffer=ie===void 0,se.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,Z){let ie=Pe.get(R);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,ie=0){P=R,O=Z,D=ie;let se=!0,te=null,Oe=!1,Ve=!1;if(R){let Ke=Pe.get(R);Ke.__useDefaultFramebuffer!==void 0?(he.bindFramebuffer(L.FRAMEBUFFER,null),se=!1):Ke.__webglFramebuffer===void 0?C.setupRenderTarget(R):Ke.__hasExternalTextures&&C.rebindTextures(R,Pe.get(R.texture).__webglTexture,Pe.get(R.depthTexture).__webglTexture);let rt=R.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Ve=!0);let Qe=Pe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[Z])?te=Qe[Z][ie]:te=Qe[Z],Oe=!0):ce.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?te=Pe.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?te=Qe[ie]:te=Qe,A.copy(R.viewport),z.copy(R.scissor),J=R.scissorTest}else A.copy(oe).multiplyScalar(K).floor(),z.copy(de).multiplyScalar(K).floor(),J=Se;if(he.bindFramebuffer(L.FRAMEBUFFER,te)&&ce.drawBuffers&&se&&he.drawBuffers(R,te),he.viewport(A),he.scissor(z),he.setScissorTest(J),Oe){let Ke=Pe.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ke.__webglTexture,ie)}else if(Ve){let Ke=Pe.get(R.texture),rt=Z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ke.__webglTexture,ie||0,rt)}k=-1},this.readRenderTargetPixels=function(R,Z,ie,se,te,Oe,Ve){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(Je=Je[Ve]),Je){he.bindFramebuffer(L.FRAMEBUFFER,Je);try{let Ke=R.texture,rt=Ke.format,Qe=Ke.type;if(rt!==En&&Ge.convert(rt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let tt=Qe===sr&&(re.has("EXT_color_buffer_half_float")||ce.isWebGL2&&re.has("EXT_color_buffer_float"));if(Qe!==di&&Ge.convert(Qe)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Qe===ci&&(ce.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float")))&&!tt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-se&&ie>=0&&ie<=R.height-te&&L.readPixels(Z,ie,se,te,Ge.convert(rt),Ge.convert(Qe),Oe)}finally{let Ke=P!==null?Pe.get(P).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,Ke)}}},this.copyFramebufferToTexture=function(R,Z,ie=0){let se=Math.pow(2,-ie),te=Math.floor(Z.image.width*se),Oe=Math.floor(Z.image.height*se);C.setTexture2D(Z,0),L.copyTexSubImage2D(L.TEXTURE_2D,ie,0,0,R.x,R.y,te,Oe),he.unbindTexture()},this.copyTextureToTexture=function(R,Z,ie,se=0){let te=Z.image.width,Oe=Z.image.height,Ve=Ge.convert(ie.format),Je=Ge.convert(ie.type);C.setTexture2D(ie,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,ie.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,ie.unpackAlignment),Z.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,se,R.x,R.y,te,Oe,Ve,Je,Z.image.data):Z.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,se,R.x,R.y,Z.mipmaps[0].width,Z.mipmaps[0].height,Ve,Z.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,se,R.x,R.y,Ve,Je,Z.image),se===0&&ie.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),he.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,ie,se,te=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Oe=R.max.x-R.min.x+1,Ve=R.max.y-R.min.y+1,Je=R.max.z-R.min.z+1,Ke=Ge.convert(se.format),rt=Ge.convert(se.type),Qe;if(se.isData3DTexture)C.setTexture3D(se,0),Qe=L.TEXTURE_3D;else if(se.isDataArrayTexture||se.isCompressedArrayTexture)C.setTexture2DArray(se,0),Qe=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,se.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,se.unpackAlignment);let tt=L.getParameter(L.UNPACK_ROW_LENGTH),Ut=L.getParameter(L.UNPACK_IMAGE_HEIGHT),cn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ht=L.getParameter(L.UNPACK_SKIP_ROWS),zn=L.getParameter(L.UNPACK_SKIP_IMAGES),Ct=ie.isCompressedTexture?ie.mipmaps[te]:ie.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Ct.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,R.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,R.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,R.min.z),ie.isDataTexture||ie.isData3DTexture?L.texSubImage3D(Qe,te,Z.x,Z.y,Z.z,Oe,Ve,Je,Ke,rt,Ct.data):ie.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Qe,te,Z.x,Z.y,Z.z,Oe,Ve,Je,Ke,Ct.data)):L.texSubImage3D(Qe,te,Z.x,Z.y,Z.z,Oe,Ve,Je,Ke,rt,Ct),L.pixelStorei(L.UNPACK_ROW_LENGTH,tt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ut),L.pixelStorei(L.UNPACK_SKIP_PIXELS,cn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ht),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zn),te===0&&se.generateMipmaps&&L.generateMipmap(Qe),he.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){O=0,D=0,P=null,he.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ec?"display-p3":"srgb",t.unpackColorSpace=gt.workingColorSpace===Xa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ft?Oi:yu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Oi?Ft:$n}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},wl=class extends lr{};wl.prototype.isWebGL1Renderer=!0;var cr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zi=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},La=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new F,hr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},As=class extends Qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,qs=new F,ds=new F,fs=new F,ps=new Ee,Ys=new Ee,Lu=new _t,ia=new F,Zs=new F,sa=new F,qh=new Ee,Ko=new Ee,Yh=new Ee,ur=class extends Zt{constructor(e=new As){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new La(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new hr(i,3,0,!1)),us.setAttribute("uv",new hr(i,2,3,!1))}this.geometry=us,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Lu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ra(ia.set(-.5,-.5,0),fs,o,ds,s,r),ra(Zs.set(.5,-.5,0),fs,o,ds,s,r),ra(sa.set(.5,.5,0),fs,o,ds,s,r),qh.set(0,0),Ko.set(1,0),Yh.set(1,1);let l=e.ray.intersectTriangle(ia,Zs,sa,!1,qs);if(l===null&&(ra(Zs.set(-.5,.5,0),fs,o,ds,s,r),Ko.set(0,1),l=e.ray.intersectTriangle(ia,sa,Zs,!1,qs),l===null))return;let c=e.ray.origin.distanceTo(qs);c<e.near||c>e.far||t.push({distance:c,point:qs.clone(),uv:Di.getInterpolation(qs,ia,Zs,sa,qh,Ko,Yh,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ra(n,e,t,i,s,r){ps.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ys.x=r*ps.x-s*ps.y,Ys.y=s*ps.x+r*ps.y):Ys.copy(ps),n.copy(e),n.x+=Ys.x,n.y+=Ys.y,n.applyMatrix4(Lu)}var dr=class extends jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new _t,Zh=new _t,aa=[],Jh=new jn,ag=new _t,Js=new Dt,$s=new gi,Ia=class extends Dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),Jh.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),$s.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union($s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(i),e.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),Zh.multiplyMatrices(i,ms),Js.matrixWorld=Zh,Js.raycast(e,aa);for(let o=0,l=aa.length;o<l;o++){let c=aa[o];c.instanceId=r,c.object=this,t.push(c)}aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ws=class extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$h=new F,Kh=new F,jh=new _t,jo=new rr,oa=new gi,Cl=class extends Zt{constructor(e=new wt,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)$h.fromBufferAttribute(t,s-1),Kh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=$h.distanceTo(Kh);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;jh.copy(s).invert(),jo.copy(e.ray).applyMatrix4(jh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=new F,u=new F,d=new F,p=new F,_=this.isLineSegments?2:1,v=i.index,g=i.attributes.position;if(v!==null){let f=Math.max(0,o.start),M=Math.min(v.count,o.start+o.count);for(let y=f,E=M-1;y<E;y+=_){let O=v.getX(y),D=v.getX(y+1);if(h.fromBufferAttribute(g,O),u.fromBufferAttribute(g,D),jo.distanceSqToSegment(h,u,p,d)>c)continue;p.applyMatrix4(this.matrixWorld);let k=e.ray.origin.distanceTo(p);k<e.near||k>e.far||t.push({distance:k,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,o.start),M=Math.min(g.count,o.start+o.count);for(let y=f,E=M-1;y<E;y+=_){if(h.fromBufferAttribute(g,y),u.fromBufferAttribute(g,y+1),jo.distanceSqToSegment(h,u,p,d)>c)continue;p.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(p);D<e.near||D>e.far||t.push({distance:D,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}},Qh=new F,eu=new F,fr=class extends Cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Qh.fromBufferAttribute(t,s),eu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Qh.distanceTo(eu);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pr=class extends _n{constructor(e,t,i,s,r,o,l,c,h){super(e,t,i,s,r,o,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let l=0,c=r-1,h;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),h=i[s]-o,h<0)l=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],p=i[s+1]-u,_=(o-u)/p;return(s+_)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),c=t||(o.isVector2?new Ee:new F);return c.copy(l).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new F,s=[],r=[],o=[],l=new F,c=new _t;for(let _=0;_<=e;_++){let v=_/e;s[_]=this.getTangentAt(v,new F)}r[0]=new F,o[0]=new F;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),p<=h&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let _=1;_<=e;_++){if(r[_]=r[_-1].clone(),o[_]=o[_-1].clone(),l.crossVectors(s[_-1],s[_]),l.length()>Number.EPSILON){l.normalize();let v=Math.acos(Yt(s[_-1].dot(s[_]),-1,1));r[_].applyMatrix4(c.makeRotationAxis(l,v))}o[_].crossVectors(s[_],r[_])}if(t===!0){let _=Math.acos(Yt(r[0].dot(r[e]),-1,1));_/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(_=-_);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],_*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mr=class extends vn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(e,t){let i=t||new Ee,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,_=h-this.aY;c=p*u-_*d+this.aX,h=p*d+_*u+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends mr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nc(){let n=0,e=0,t=0,i=0;function s(r,o,l,c){n=r,e=l,t=-3*r+3*o-2*l-c,i=2*r-2*o+l+c}return{initCatmullRom:function(r,o,l,c,h){s(o,l,h*(l-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,l,c,h,u,d){let p=(o-r)/h-(l-r)/(h+u)+(l-o)/u,_=(l-o)/u-(c-o)/(u+d)+(c-l)/d;p*=u,_*=u,s(o,l,p,_)},calc:function(r){let o=r*r,l=o*r;return n+e*r+t*o+i*l}}}var la=new F,Qo=new nc,el=new nc,tl=new nc,Pl=class extends vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),c=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let h,u;this.closed||l>0?h=s[(l-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),h=la);let d=s[l%r],p=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=la),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,v=Math.pow(h.distanceToSquared(d),_),x=Math.pow(d.distanceToSquared(p),_),g=Math.pow(p.distanceToSquared(u),_);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),Qo.initNonuniformCatmullRom(h.x,d.x,p.x,u.x,v,x,g),el.initNonuniformCatmullRom(h.y,d.y,p.y,u.y,v,x,g),tl.initNonuniformCatmullRom(h.z,d.z,p.z,u.z,v,x,g)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(h.x,d.x,p.x,u.x,this.tension),el.initCatmullRom(h.y,d.y,p.y,u.y,this.tension),tl.initCatmullRom(h.z,d.z,p.z,u.z,this.tension));return i.set(Qo.calc(c),el.calc(c),tl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tu(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,l=n*n,c=n*l;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*l+r*n+t}function og(n,e){let t=1-n;return t*t*e}function lg(n,e){return 2*(1-n)*n*e}function cg(n,e){return n*n*e}function er(n,e,t,i){return og(n,e)+lg(n,t)+cg(n,i)}function hg(n,e){let t=1-n;return t*t*t*e}function ug(n,e){let t=1-n;return 3*t*t*n*e}function dg(n,e){return 3*(1-n)*n*n*e}function fg(n,e){return n*n*n*e}function tr(n,e,t,i,s){return hg(n,e)+ug(n,t)+dg(n,i)+fg(n,s)}var Da=class extends vn{constructor(e=new Ee,t=new Ee,i=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(tr(e,s.x,r.x,o.x,l.x),tr(e,s.y,r.y,o.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends vn{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(tr(e,s.x,r.x,o.x,l.x),tr(e,s.y,r.y,o.y,l.y),tr(e,s.z,r.z,o.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends vn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends vn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends vn{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(er(e,s.x,r.x,o.x),er(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends vn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(er(e,s.x,r.x,o.x),er(e,s.y,r.y,o.y),er(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(tu(l,c.x,h.x,u.x,d.x),tu(l,c.y,h.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Pl,CubicBezierCurve:Da,CubicBezierCurve3:Ll,EllipseCurve:mr,LineCurve:Ua,LineCurve3:Il,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Dl,SplineCurve:Oa}),Nl=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,l=this.curves[r],c=l.getLength(),h=c===0?0:1-o/c;return l.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(l);for(let h=0;h<c.length;h++){let u=c[h];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ul[s.type]().fromJSON(s))}return this}},gr=class extends Nl{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ua(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Na(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let l=new Da(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s),new Ee(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Oa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,l,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,i,s,r,o,l,c),this}absellipse(e,t,i,s,r,o,l,c){let h=new mr(e,t,i,s,r,o,l,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ol=class n extends wt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Yt(s,0,Math.PI*2);let r=[],o=[],l=[],c=[],h=[],u=1/t,d=new F,p=new Ee,_=new F,v=new F,x=new F,g=0,f=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,_.x=f*1,_.y=-g,_.z=f*0,x.copy(_),_.normalize(),c.push(_.x,_.y,_.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,_.x=f*1,_.y=-g,_.z=f*0,v.copy(_),_.x+=x.x,_.y+=x.y,_.z+=x.z,_.normalize(),c.push(_.x,_.y,_.z),x.copy(v)}for(let M=0;M<=t;M++){let y=i+M*u*s,E=Math.sin(y),O=Math.cos(y);for(let D=0;D<=e.length-1;D++){d.x=e[D].x*E,d.y=e[D].y,d.z=e[D].x*O,o.push(d.x,d.y,d.z),p.x=M/t,p.y=D/(e.length-1),l.push(p.x,p.y);let P=c[3*D+0]*E,k=c[3*D+1],b=c[3*D+0]*O;h.push(P,k,b)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){let E=y+M*e.length,O=E,D=E+e.length,P=E+e.length+1,k=E+1;r.push(O,D,k),r.push(P,k,D)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(l,2)),this.setAttribute("normal",new at(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Fa=class n extends Ol{constructor(e=1,t=1,i=4,s=8){let r=new gr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var _i=class n extends wt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],_=[],v=0,x=[],g=i/2,f=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(p,3)),this.setAttribute("uv",new at(_,2));function M(){let E=new F,O=new F,D=0,P=(t-e)/i;for(let k=0;k<=r;k++){let b=[],A=k/r,z=A*(t-e)+e;for(let J=0;J<=s;J++){let le=J/s,U=le*c+l,W=Math.sin(U),q=Math.cos(U);O.x=z*W,O.y=-A*i+g,O.z=z*q,d.push(O.x,O.y,O.z),E.set(W,P,q).normalize(),p.push(E.x,E.y,E.z),_.push(le,1-A),b.push(v++)}x.push(b)}for(let k=0;k<s;k++)for(let b=0;b<r;b++){let A=x[b][k],z=x[b+1][k],J=x[b+1][k+1],le=x[b][k+1];u.push(A,z,le),u.push(z,J,le),D+=6}h.addGroup(f,D,0),f+=D}function y(E){let O=v,D=new Ee,P=new F,k=0,b=E===!0?e:t,A=E===!0?1:-1;for(let J=1;J<=s;J++)d.push(0,g*A,0),p.push(0,A,0),_.push(.5,.5),v++;let z=v;for(let J=0;J<=s;J++){let U=J/s*c+l,W=Math.cos(U),q=Math.sin(U);P.x=b*q,P.y=g*A,P.z=b*W,d.push(P.x,P.y,P.z),p.push(0,A,0),D.x=W*.5+.5,D.y=q*.5*A+.5,_.push(D.x,D.y),v++}for(let J=0;J<s;J++){let le=O+J,U=z+J;E===!0?u.push(U,U+1,le):u.push(U+1,U,le),k+=3}h.addGroup(f,k,E===!0?1:2),f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class n extends _i{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,i,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ba=class n extends wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),h(i),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let y=new F,E=new F,O=new F;for(let D=0;D<t.length;D+=3)_(t[D+0],y),_(t[D+1],E),_(t[D+2],O),c(y,E,O,M)}function c(M,y,E,O){let D=O+1,P=[];for(let k=0;k<=D;k++){P[k]=[];let b=M.clone().lerp(E,k/D),A=y.clone().lerp(E,k/D),z=D-k;for(let J=0;J<=z;J++)J===0&&k===D?P[k][J]=b:P[k][J]=b.clone().lerp(A,J/z)}for(let k=0;k<D;k++)for(let b=0;b<2*(D-k)-1;b++){let A=Math.floor(b/2);b%2===0?(p(P[k][A+1]),p(P[k+1][A]),p(P[k][A])):(p(P[k][A+1]),p(P[k+1][A+1]),p(P[k+1][A]))}}function h(M){let y=new F;for(let E=0;E<r.length;E+=3)y.x=r[E+0],y.y=r[E+1],y.z=r[E+2],y.normalize().multiplyScalar(M),r[E+0]=y.x,r[E+1]=y.y,r[E+2]=y.z}function u(){let M=new F;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let E=g(M)/2/Math.PI+.5,O=f(M)/Math.PI+.5;o.push(E,1-O)}v(),d()}function d(){for(let M=0;M<o.length;M+=6){let y=o[M+0],E=o[M+2],O=o[M+4],D=Math.max(y,E,O),P=Math.min(y,E,O);D>.9&&P<.1&&(y<.2&&(o[M+0]+=1),E<.2&&(o[M+2]+=1),O<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function _(M,y){let E=M*3;y.x=e[E+0],y.y=e[E+1],y.z=e[E+2]}function v(){let M=new F,y=new F,E=new F,O=new F,D=new Ee,P=new Ee,k=new Ee;for(let b=0,A=0;b<r.length;b+=9,A+=6){M.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),E.set(r[b+6],r[b+7],r[b+8]),D.set(o[A+0],o[A+1]),P.set(o[A+2],o[A+3]),k.set(o[A+4],o[A+5]),O.copy(M).add(y).add(E).divideScalar(3);let z=g(O);x(D,A+0,M,z),x(P,A+2,y,z),x(k,A+4,E,z)}}function x(M,y,E,O){O<0&&M.x===1&&(o[y]=M.x-1),E.x===0&&E.z===0&&(o[y]=O/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var _r=class extends gr{constructor(e){super(e),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new gr().fromJSON(s))}return this}},pg={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Iu(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,c,h,u,d,p,_;if(i&&(r=yg(n,e,r,t)),n.length>80*t){l=h=n[0],c=u=n[1];for(let v=t;v<s;v+=t)d=n[v],p=n[v+1],d<l&&(l=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p);_=Math.max(h-l,u-c),_=_!==0?32767/_:0}return vr(r,o,t,l,c,_,0),o}};function Iu(n,e,t,i,s){let r,o;if(s===Pg(n,e,t,i)>0)for(r=e;r<t;r+=i)o=nu(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=nu(r,n[r],n[r+1],o);return o&&Ya(o,o.next)&&(xr(o),o=o.next),o}function ki(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ya(t,t.next)||Rt(t.prev,t,t.next)===0)){if(xr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function vr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Tg(n,i,s,r);let l=n,c,h;for(;n.prev!==n.next;){if(c=n.prev,h=n.next,r?gg(n,i,s,r):mg(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),xr(n),n=h.next,l=h.next;continue}if(n=h,n===l){o?o===1?(n=_g(ki(n),e,t),vr(n,e,t,i,s,r,2)):o===2&&vg(n,e,t,i,s,r):vr(ki(n),e,t,i,s,r,1);break}}}function mg(n){let e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,l=e.y,c=t.y,h=i.y,u=s<r?s<o?s:o:r<o?r:o,d=l<c?l<h?l:h:c<h?c:h,p=s>r?s>o?s:o:r>o?r:o,_=l>c?l>h?l:h:c>h?c:h,v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=p&&v.y>=d&&v.y<=_&&vs(s,l,r,c,o,h,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function gg(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Rt(s,r,o)>=0)return!1;let l=s.x,c=r.x,h=o.x,u=s.y,d=r.y,p=o.y,_=l<c?l<h?l:h:c<h?c:h,v=u<d?u<p?u:p:d<p?d:p,x=l>c?l>h?l:h:c>h?c:h,g=u>d?u>p?u:p:d>p?d:p,f=Fl(_,v,e,t,i),M=Fl(x,g,e,t,i),y=n.prevZ,E=n.nextZ;for(;y&&y.z>=f&&E&&E.z<=M;){if(y.x>=_&&y.x<=x&&y.y>=v&&y.y<=g&&y!==s&&y!==o&&vs(l,u,c,d,h,p,y.x,y.y)&&Rt(y.prev,y,y.next)>=0||(y=y.prevZ,E.x>=_&&E.x<=x&&E.y>=v&&E.y<=g&&E!==s&&E!==o&&vs(l,u,c,d,h,p,E.x,E.y)&&Rt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;y&&y.z>=f;){if(y.x>=_&&y.x<=x&&y.y>=v&&y.y<=g&&y!==s&&y!==o&&vs(l,u,c,d,h,p,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;E&&E.z<=M;){if(E.x>=_&&E.x<=x&&E.y>=v&&E.y<=g&&E!==s&&E!==o&&vs(l,u,c,d,h,p,E.x,E.y)&&Rt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function _g(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ya(s,r)&&Du(s,i,i.next,r)&&yr(s,r)&&yr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),xr(i),xr(i.next),i=n=r),i=i.next}while(i!==n);return ki(i)}function vg(n,e,t,i,s,r){let o=n;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&wg(o,l)){let c=Uu(o,l);o=ki(o,o.next),c=ki(c,c.next),vr(o,e,t,i,s,r,0),vr(c,e,t,i,s,r,0);return}l=l.next}o=o.next}while(o!==n)}function yg(n,e,t,i){let s=[],r,o,l,c,h;for(r=0,o=e.length;r<o;r++)l=e[r]*i,c=r<o-1?e[r+1]*i:n.length,h=Iu(n,l,c,i,!1),h===h.next&&(h.steiner=!0),s.push(Ag(h));for(s.sort(xg),r=0;r<s.length;r++)t=Mg(s[r],t);return t}function xg(n,e){return n.x-e.x}function Mg(n,e){let t=bg(n,e);if(!t)return e;let i=Uu(t,n);return ki(i,i.next),ki(t,t.next)}function bg(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let p=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>i&&(i=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let l=s,c=s.x,h=s.y,u=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&vs(o<h?r:i,o,c,h,o<h?i:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),yr(t,n)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&Sg(s,t)))&&(s=t,u=d)),t=t.next;while(t!==l);return s}function Sg(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function Tg(n,e,t,i){let s=n;do s.z===0&&(s.z=Fl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Eg(s)}function Eg(n){let e,t,i,s,r,o,l,c,h=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,l=0,e=0;e<h&&(l++,i=i.nextZ,!!i);e++);for(c=h;l>0||c>0&&i;)l!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,l--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,h*=2}while(o>1);return n}function Fl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ag(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function vs(n,e,t,i,s,r,o,l){return(s-o)*(e-l)>=(n-o)*(r-l)&&(n-o)*(i-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(i-l)}function wg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Cg(n,e)&&(yr(n,e)&&yr(e,n)&&Rg(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||Ya(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ya(n,e){return n.x===e.x&&n.y===e.y}function Du(n,e,t,i){let s=ha(Rt(n,e,t)),r=ha(Rt(n,e,i)),o=ha(Rt(t,i,n)),l=ha(Rt(t,i,e));return!!(s!==r&&o!==l||s===0&&ca(n,t,e)||r===0&&ca(n,i,e)||o===0&&ca(t,n,i)||l===0&&ca(t,e,i))}function ca(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ha(n){return n>0?1:n<0?-1:0}function Cg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Du(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function yr(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function Rg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Uu(n,e){let t=new Bl(n.i,n.x,n.y),i=new Bl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function nu(n,e,t,i){let s=new Bl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Pg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var nr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];iu(e),su(i,e);let o=e.length;t.forEach(iu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,su(i,t[c]);let l=pg.triangulate(i,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function iu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function su(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var za=class n extends wt{constructor(e=new _r([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let l=0,c=e.length;l<c;l++){let h=e[l];o(h)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(l){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,_=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:_-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Lg,y,E=!1,O,D,P,k;f&&(y=f.getSpacedPoints(u),E=!0,p=!1,O=f.computeFrenetFrames(u,!1),D=new F,P=new F,k=new F),p||(g=0,_=0,v=0,x=0);let b=l.extractPoints(h),A=b.shape,z=b.holes;if(!nr.isClockWise(A)){A=A.reverse();for(let L=0,me=z.length;L<me;L++){let re=z[L];nr.isClockWise(re)&&(z[L]=re.reverse())}}let le=nr.triangulateShape(A,z),U=A;for(let L=0,me=z.length;L<me;L++){let re=z[L];A=A.concat(re)}function W(L,me,re){return me||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(me,re)}let q=A.length,K=le.length;function ee(L,me,re){let ce,he,ke,Pe=L.x-me.x,C=L.y-me.y,T=re.x-L.x,Y=re.y-L.y,ye=Pe*Pe+C*C,ue=Pe*Y-C*T;if(Math.abs(ue)>Number.EPSILON){let ve=Math.sqrt(ye),Fe=Math.sqrt(T*T+Y*Y),Le=me.x-C/ve,ze=me.y+Pe/ve,Xe=re.x-Y/Fe,et=re.y+T/Fe,Me=((Xe-Le)*Y-(et-ze)*T)/(Pe*Y-C*T);ce=Le+Pe*Me-L.x,he=ze+C*Me-L.y;let ft=ce*ce+he*he;if(ft<=2)return new Ee(ce,he);ke=Math.sqrt(ft/2)}else{let ve=!1;Pe>Number.EPSILON?T>Number.EPSILON&&(ve=!0):Pe<-Number.EPSILON?T<-Number.EPSILON&&(ve=!0):Math.sign(C)===Math.sign(Y)&&(ve=!0),ve?(ce=-C,he=Pe,ke=Math.sqrt(ye)):(ce=Pe,he=C,ke=Math.sqrt(ye/2))}return new Ee(ce/ke,he/ke)}let ne=[];for(let L=0,me=U.length,re=me-1,ce=L+1;L<me;L++,re++,ce++)re===me&&(re=0),ce===me&&(ce=0),ne[L]=ee(U[L],U[re],U[ce]);let oe=[],de,Se=ne.concat();for(let L=0,me=z.length;L<me;L++){let re=z[L];de=[];for(let ce=0,he=re.length,ke=he-1,Pe=ce+1;ce<he;ce++,ke++,Pe++)ke===he&&(ke=0),Pe===he&&(Pe=0),de[ce]=ee(re[ce],re[ke],re[Pe]);oe.push(de),Se=Se.concat(de)}for(let L=0;L<g;L++){let me=L/g,re=_*Math.cos(me*Math.PI/2),ce=v*Math.sin(me*Math.PI/2)+x;for(let he=0,ke=U.length;he<ke;he++){let Pe=W(U[he],ne[he],ce);w(Pe.x,Pe.y,-re)}for(let he=0,ke=z.length;he<ke;he++){let Pe=z[he];de=oe[he];for(let C=0,T=Pe.length;C<T;C++){let Y=W(Pe[C],de[C],ce);w(Y.x,Y.y,-re)}}}let j=v+x;for(let L=0;L<q;L++){let me=p?W(A[L],Se[L],j):A[L];E?(P.copy(O.normals[0]).multiplyScalar(me.x),D.copy(O.binormals[0]).multiplyScalar(me.y),k.copy(y[0]).add(P).add(D),w(k.x,k.y,k.z)):w(me.x,me.y,0)}for(let L=1;L<=u;L++)for(let me=0;me<q;me++){let re=p?W(A[me],Se[me],j):A[me];E?(P.copy(O.normals[L]).multiplyScalar(re.x),D.copy(O.binormals[L]).multiplyScalar(re.y),k.copy(y[L]).add(P).add(D),w(k.x,k.y,k.z)):w(re.x,re.y,d/u*L)}for(let L=g-1;L>=0;L--){let me=L/g,re=_*Math.cos(me*Math.PI/2),ce=v*Math.sin(me*Math.PI/2)+x;for(let he=0,ke=U.length;he<ke;he++){let Pe=W(U[he],ne[he],ce);w(Pe.x,Pe.y,d+re)}for(let he=0,ke=z.length;he<ke;he++){let Pe=z[he];de=oe[he];for(let C=0,T=Pe.length;C<T;C++){let Y=W(Pe[C],de[C],ce);E?w(Y.x,Y.y+y[u-1].y,y[u-1].x+re):w(Y.x,Y.y,d+re)}}}fe(),G();function fe(){let L=s.length/3;if(p){let me=0,re=q*me;for(let ce=0;ce<K;ce++){let he=le[ce];N(he[2]+re,he[1]+re,he[0]+re)}me=u+g*2,re=q*me;for(let ce=0;ce<K;ce++){let he=le[ce];N(he[0]+re,he[1]+re,he[2]+re)}}else{for(let me=0;me<K;me++){let re=le[me];N(re[2],re[1],re[0])}for(let me=0;me<K;me++){let re=le[me];N(re[0]+q*u,re[1]+q*u,re[2]+q*u)}}i.addGroup(L,s.length/3-L,0)}function G(){let L=s.length/3,me=0;Q(U,me),me+=U.length;for(let re=0,ce=z.length;re<ce;re++){let he=z[re];Q(he,me),me+=he.length}i.addGroup(L,s.length/3-L,1)}function Q(L,me){let re=L.length;for(;--re>=0;){let ce=re,he=re-1;he<0&&(he=L.length-1);for(let ke=0,Pe=u+g*2;ke<Pe;ke++){let C=q*ke,T=q*(ke+1),Y=me+ce+C,ye=me+he+C,ue=me+he+T,ve=me+ce+T;X(Y,ye,ue,ve)}}}function w(L,me,re){c.push(L),c.push(me),c.push(re)}function N(L,me,re){$(L),$(me),$(re);let ce=s.length/3,he=M.generateTopUV(i,s,ce-3,ce-2,ce-1);_e(he[0]),_e(he[1]),_e(he[2])}function X(L,me,re,ce){$(L),$(me),$(ce),$(me),$(re),$(ce);let he=s.length/3,ke=M.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);_e(ke[0]),_e(ke[1]),_e(ke[3]),_e(ke[1]),_e(ke[2]),_e(ke[3])}function $(L){s.push(c[L*3+0]),s.push(c[L*3+1]),s.push(c[L*3+2])}function _e(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ig(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];i.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ul[s.type]().fromJSON(s)),new n(i,e.options)}},Lg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],l=e[i*3],c=e[i*3+1],h=e[s*3],u=e[s*3+1];return[new Ee(r,o),new Ee(l,c),new Ee(h,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],l=e[t*3+1],c=e[t*3+2],h=e[i*3],u=e[i*3+1],d=e[i*3+2],p=e[s*3],_=e[s*3+1],v=e[s*3+2],x=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(l-u)<Math.abs(o-h)?[new Ee(o,1-c),new Ee(h,1-d),new Ee(p,1-v),new Ee(x,1-f)]:[new Ee(l,1-c),new Ee(u,1-d),new Ee(_,1-v),new Ee(g,1-f)]}};function Ig(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ka=class n extends Ba{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Rs=class n extends Ba{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var vi=class n extends wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+l,Math.PI),h=0,u=[],d=new F,p=new F,_=[],v=[],x=[],g=[];for(let f=0;f<=i;f++){let M=[],y=f/i,E=0;f===0&&o===0?E=.5/t:f===i&&c===Math.PI&&(E=-.5/t);for(let O=0;O<=t;O++){let D=O/t;d.x=-e*Math.cos(s+D*r)*Math.sin(o+y*l),d.y=e*Math.cos(o+y*l),d.z=e*Math.sin(s+D*r)*Math.sin(o+y*l),v.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),g.push(D+E,1-y),M.push(h++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<t;M++){let y=u[f][M+1],E=u[f][M],O=u[f+1][M],D=u[f+1][M+1];(f!==0||o>0)&&_.push(y,E,D),(f!==i-1||c<Math.PI)&&_.push(E,O,D)}this.setIndex(_),this.setAttribute("position",new at(v,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mr=class n extends wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new F,d=new F,p=new F;for(let _=0;_<=i;_++)for(let v=0;v<=s;v++){let x=v/s*r,g=_/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),h.push(v/s),h.push(_/i)}for(let _=1;_<=i;_++)for(let v=1;v<=s;v++){let x=(s+1)*_+v-1,g=(s+1)*(_-1)+v-1,f=(s+1)*(_-1)+v,M=(s+1)*_+v;o.push(x,g,M),o.push(g,f,M)}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Qt=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ua(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Dg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends Ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],c=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case sh:r=e,l=2*t-i;break;case rh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case sh:o=e,c=2*i-t;break;case rh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,_=this._weightNext,v=(i-t)/(s-t),x=v*v,g=x*v,f=-p*g+2*p*x-p*v,M=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*v+1,y=(-1-_)*g+(1.5+_)*x+.5*v,E=_*g-_*x;for(let O=0;O!==l;++O)r[O]=f*o[u+O]+M*o[h+O]+y*o[c+O]+E*o[d+O];return r}},kl=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,u=(i-t)/(s-t),d=1-u;for(let p=0;p!==l;++p)r[p]=o[h+p]*d+o[c+p]*u;return r}},Gl=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,o),e=!1;break}o=c}if(s!==void 0&&Dg(s))for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ao,r=e.length-1,o=1;for(let l=1;l<r;++l){let c=!1,h=e[l],u=e[l+1];if(h!==u&&(l!==1||h!==e[0]))if(s)c=!0;else{let d=l*i,p=d-i,_=d+i;for(let v=0;v!==i;++v){let x=t[d+v];if(x!==t[p+v]||x!==t[_+v]){c=!0;break}}}if(c){if(l!==o){e[o]=e[l];let d=l*i,p=o*i;for(let _=0;_!==i;++_)t[p+_]=t[d+_]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=pa;var Gi=class extends wn{};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=fa;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends wn{};Vl.prototype.ValueTypeName="color";var Hl=class extends wn{};Hl.prototype.ValueTypeName="number";var Wl=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(i-t)/(s-t),h=e*l;for(let u=h+l;h!==u;h+=4)mi.slerpFlat(r,0,o,h-l,o,h,c);return r}},br=class extends wn{InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.DefaultInterpolation=pa;br.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends wn{};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=fa;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends wn{};Xl.prototype.ValueTypeName="vector";var ql=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=h.length;d<p;d+=2){let _=h[d],v=h[d+1];if(_.global&&(_.lastIndex=0),_.test(u))return v}return null}}},Ug=new ql,Yl=class{constructor(e){this.manager=e!==void 0?e:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ga=class extends Sr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nl=new _t,ru=new F,au=new F,Va=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(ru),au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(au),t.updateMatrixWorld(),nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ou=new _t,Ks=new F,il=new F,Zl=class extends Va{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ks.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ks),il.copy(i.position),il.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(il),i.updateMatrixWorld(),s.makeTranslation(-Ks.x,-Ks.y,-Ks.z),ou.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou)}},Ls=class extends Sr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Jl=class extends Va{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ic="\\[\\]\\.:\\/",Ng=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",Og="[^"+ic.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",sc),Bg=/(WCOD+)?/.source.replace("WCOD",Og),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),Gg=new RegExp("^"+Fg+Bg+zg+kg+"$"),Vg=["material","materials","bones","map"],$l=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(e){let t=Gg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let c=i(l.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=$l;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b2=new Float32Array(1);var Ha=class{constructor(e,t,i=0,s=1/0){this.ray=new rr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Kl(e,this,i,t),i.sort(lu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Kl(e[s],this,i,t);return i.sort(lu),i}};function lu(n,e){return n.distance-e.distance}function Kl(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Kl(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Er=new F;function yn(n,e,t,i,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Er.copy(e),Er[i]=0,Er.normalize();let h=.5*o/(o+l),u=1-Er.angleTo(n)/c;return Math.sign(Er[t])===1?u*h:l/(o+l)+h+h*(1-u)}var Hi=class extends Un{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,_=u.length/6,v=new F,x=.5/s;for(let g=0,f=0;g<u.length;g+=3,f+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/_)){case 0:v.set(1,0,0),p[f+0]=yn(v,c,"z","y",r,i),p[f+1]=1-yn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),p[f+0]=1-yn(v,c,"z","y",r,i),p[f+1]=1-yn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),p[f+0]=1-yn(v,c,"x","z",r,e),p[f+1]=yn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),p[f+0]=1-yn(v,c,"x","z",r,e),p[f+1]=1-yn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),p[f+0]=1-yn(v,c,"x","y",r,e),p[f+1]=1-yn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),p[f+0]=yn(v,c,"x","y",r,e),p[f+1]=1-yn(v,c,"y","x",r,t);break}}};function Ou(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},l=n[0].morphTargetsRelative,c=new wt,h=0;for(let u=0;u<n.length;++u){let d=n[u],p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in d.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(d.attributes[_]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in d.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[_]===void 0&&(o[_]=[]),o[_].push(d.morphAttributes[_])}if(e){let _;if(t)_=d.index.count;else if(d.attributes.position!==void 0)_=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,_,u),h+=_}}if(t){let u=0,d=[];for(let p=0;p<n.length;++p){let _=n[p].index;for(let v=0;v<_.count;++v)d.push(_.getX(v)+u);u+=n[p].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Nu(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<d;++p){let _=[];for(let x=0;x<o[u].length;++x)_.push(o[u][x][p]);let v=Nu(_);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}function Nu(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let o=new e(r),l=0;for(let h=0;h<n.length;++h)o.set(n[h].array,l),l+=n[h].array.length;let c=new jt(o,t,i);return s!==void 0&&(c.gpuType=s),c}var Wg={},Yu={},I=Math.PI,pt=(n,e)=>Wg[n]??=e(),Ds=null,uc=()=>{if(Ds)return Ds;let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,256,256);let t=7,i=()=>(t=Math.imul(t,48271)%2147483647,Math.abs(t)/2147483647);for(let s=0;s<70;s++){let r=i()*256,o=i()*256,l=14+i()*30,c=e.createRadialGradient(r,o,0,r,o,l),h=i()<.5?"255,255,255":"0,0,0";c.addColorStop(0,`rgba(${h},.22)`),c.addColorStop(1,`rgba(${h},0)`),e.fillStyle=c,e.fillRect(0,0,256,256)}for(let s=0;s<5;s++){let r=30+i()*196,o=30+i()*196;e.strokeStyle="rgba(0,0,0,.16)",e.lineWidth=1.6;for(let l=4;l<22;l+=4)e.beginPath(),e.ellipse(r,o,l,l*1.35,s,0,7),e.stroke()}return Ds=new pr(n),Ds.wrapS=Ds.wrapT=Fi,Ds},Ae=(n,e={})=>Yu[n+JSON.stringify(e)]??=new Qt({color:n,roughness:.8,metalness:0,bumpMap:uc(),bumpScale:1.6,...e}),V=()=>Ae("#eeb02c",{roughness:.62}),Re=()=>Ae("#bcc6cf",{roughness:.62}),pe="#1d1519",ge="#f3e7c8",He="#8a5530",Ye="#4b2c1b",a=(n,e,t=0,i=0,s=0,r=0,o=0,l=0)=>{let c=new Dt(n,typeof e=="string"?Ae(e):e);return c.position.set(t,i,s),c.rotation.set(r,o,l),c.castShadow=c.receiveShadow=!0,c},m=(n,e,t,i=.09)=>pt(`b${n},${e},${t},${i}`,()=>new Hi(n,e,t,2,Math.min(i,n/2.01,e/2.01,t/2.01))),S=(n,e,t,i=14)=>pt(`c${n},${e},${t},${i}`,()=>new _i(n,e,t,i)),B=(n,e=12)=>pt(`e${n},${e}`,()=>new vi(n,e,e*.75|0)),Be=(n,e,t=I*2)=>pt(`a${n},${e},${t}`,()=>new Mr(n,e,8,20,t)),ae=(n,e,t=12)=>pt(`o${n},${e},${t}`,()=>new Cs(n,e,t)),Gt=(n,e,t,i=.02)=>pt("f"+n,()=>{let s=new _r;return t(s),new za(s,{depth:e,bevelEnabled:i>0,bevelSize:i,bevelThickness:i,bevelSegments:1,curveSegments:8})}),be=(...n)=>{let e=new St;return n.flat().filter(Boolean).forEach(t=>e.add(t)),e},Ne=(n,e=0,t=0,i=0,s=0,r=0,o=0,l=1)=>(n.position.set(e,t,i),n.rotation.set(s,r,o),n.scale.setScalar(l),n),yi=new Map,Pn=(n,e,t=256,i=256)=>{if(yi.has(n)){let o=yi.get(n);return yi.delete(n),yi.set(n,o),o}let s=document.createElement("canvas");s.width=t,s.height=i,e(s.getContext("2d"),t,i);let r=new pr(s);if(r.colorSpace=Ft,r.anisotropy=4,yi.set(n,r),yi.size>160){let[o,l]=yi.entries().next().value;yi.delete(o),l.dispose()}return r},Ns=(n,e,t={})=>new Qt({map:Pn(n,e),roughness:.85,bumpMap:uc(),bumpScale:1.6,...t}),Mi={pele:["#fbe0c6","#f3cfa9","#e3ab78","#cf9058","#b57343","#8a5530","#6b4127","#43281b","#8fc7a4","#9db4d8"],cabelo:["#1d1210","#3f2417","#6b3a1c","#a5652b","#d79a3a","#f0d080","#b8411f","#e9e2d3","#2f7f9f","#7a47a3","#d6568c","#3f9a5f"],roupa:["#c5351f","#e2742a","#e8b12e","#3a8a4a","#1f8f84","#2476a0","#2d4394","#663a94","#a02a55","#26222b","#6d6a70","#efe4cb","#6a3f24","#8fc4d8","#ef9db2","#17324a"]},Xg={pele:["Clara","Rosada","Bege","Mel","Canela","Castanha","Escura","\xC9bano","Maldi\xE7\xE3o do mar","Alma penada"],cabelo:["Preto","Castanho-escuro","Castanho","Cobre","Mel","Loiro","Ruivo","Branco","Azul","Roxo","Rosa","Verde"],roupa:["Vermelho","Laranja","Amarelo","Verde","Verde-mar","Azul","Azul-marinho","Roxo","Vinho","Preto","Cinza","Creme","Couro","Azul-claro","Rosa","Azul-noite"]},dc=(n,e,t,i,s,r,o)=>{n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle=s;for(let l=0;l<r;l++)o?n.fillRect((l+.5)*e/r,0,e/r/2,t):n.fillRect(0,(l+.5)*t/r,e,t/r/2)},Cr=(n,e,t,i,s,r)=>{n.save(),n.translate(t,i),n.scale(s,s),n.fillStyle=r,n.beginPath(),e===0?(n.moveTo(0,-1),n.bezierCurveTo(1.6,.1,.9,1,.15,.5),n.lineTo(.35,1),n.lineTo(-.35,1),n.lineTo(-.15,.5),n.bezierCurveTo(-.9,1,-1.6,.1,0,-1)):e===1?(n.moveTo(0,1),n.bezierCurveTo(-1.7,-.2,-.8,-1.2,0,-.45),n.bezierCurveTo(.8,-1.2,1.7,-.2,0,1)):e===2?(n.moveTo(0,-1),n.lineTo(.72,0),n.lineTo(0,1),n.lineTo(-.72,0)):(n.arc(0,-.45,.42,0,7),n.moveTo(-.02,.25),n.arc(-.44,.25,.42,0,7),n.moveTo(.86,.25),n.arc(.44,.25,.42,0,7),n.rect(-.13,0,.26,1)),n.fill(),n.restore()},qg=(n,e,t,i,s,r)=>{n.fillStyle=s;for(let o=0;o<5;o++)n.beginPath(),n.ellipse(e+Math.cos(o*1.257)*i*.6,t+Math.sin(o*1.257)*i*.6,i*.5,i*.5,0,0,7),n.fill();n.fillStyle=r,n.beginPath(),n.arc(e,t,i*.3,0,7),n.fill()},Nn={liso:(n,e,t,i)=>{n.fillStyle=i,n.fillRect(0,0,e,t)},lis:(n,e,t,i,s)=>dc(n,e,t,"#fff6df",i,5),naipe:(n,e,t,i,s)=>{n.fillStyle=i,n.fillRect(0,0,e,t);for(let r=0;r<16;r++)Cr(n,r*3%4,(r%4+.5+(r>>2)%2*.5)*e/4,((r>>2)+.5)*t/4,17,s)},flor:(n,e,t,i,s)=>{n.fillStyle=i,n.fillRect(0,0,e,t);for(let r=0;r<12;r++)qg(n,(r%3+.5+(r/3|0)%2*.4)*e/3,((r/3|0)+.5)*t/4,30,s,"#ffd766")},xad:(n,e,t,i,s)=>{n.fillStyle=i,n.fillRect(0,0,e,t),n.globalAlpha=.45,n.fillStyle=s;for(let r=0;r<4;r++)n.fillRect(r*e/4+12,0,28,t),n.fillRect(0,r*t/4+12,e,28);n.globalAlpha=1},malha:(n,e,t)=>{n.fillStyle="#8b959e",n.fillRect(0,0,e,t),n.strokeStyle="#5b646c",n.lineWidth=5;for(let i=0;i<9;i++)for(let s=0;s<9;s++)n.beginPath(),n.arc(s*32+i%2*16,i*30,14,0,I),n.stroke()},esc:(n,e,t,i,s)=>{n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle=s,n.lineWidth=6;for(let r=0;r<7;r++)for(let o=0;o<7;o++)n.beginPath(),n.arc(o*44+r%2*22,r*40,21,0,I),n.stroke()}},Yg=(n,e,t,i="",s)=>Ns(["v",n,e,t,i].join(),(r,o,l)=>{Nn[n](r,o,l,e,t),s&&s(r,o,l)}),On=(n,e=4,t=V())=>Array.from({length:e},(i,s)=>a(S(.055,.055,.05,10),t,n,.55-s*.32,.5,I/2)),Pt=(n=Ye,e=V())=>[a(m(1.8,.24,1.05,.05),n,0,-.72,0),a(m(.4,.32,.08,.04),e,0,-.72,.53),a(m(.2,.14,.1,.03),n,0,-.72,.55)],xn=(n,e,t=1.1,i=.1)=>[-1,1].flatMap(s=>[a(m(.62,t,.12,.05),n,s*.62,-.85-t/2,.5,.06,0,s*i),a(m(.12,t,1,.05),n,s*.9,-.85-t/2,0,0,0,s*i)]).concat(a(m(1.72,t,.12,.05),n,0,-.85-t/2,-.5,-.06),e?[-1,1].map(s=>a(m(.07,t,.14,.03),e,s*.32,-.85-t/2,.51,.06,0,s*i)):[]),xi=(n,e)=>[-1,1].flatMap(t=>[a(m(.5,1.72,.1,.04),n,t*.61,0,.47),a(m(.09,1.72,.12,.03),e,t*.36,0,.48),a(m(.34,.62,.1,.04),e,t*.5,.5,.52,0,0,t*-.32)]),ti=(n,e=.32)=>[a(m(1.25,e,.14,.05),n,0,.98,-.42,-.12),...[-1,1].map(t=>a(m(.14,e,.75,.05),n,t*.6,.95,-.1,0,0,t*-.16))],cc=(n=V())=>[-1,1].flatMap(e=>[a(m(.74,.14,.82,.06),n,e*1.17,.93,0),...[-.28,0,.28].map(t=>a(m(.07,.24,.1,.03),n,e*1.52,.8,t))]),Zu=n=>[a(m(1.05,.26,.98,.1),n,0,.92,.03),a(ae(.3,.5,4),n,0,.62,.5,I,I/4)],ro=[["Camisa listrada",(n,e)=>({t:["lis",n,e],mg:["lis",n,e],p:Pt()})],["Camisa de linho",(n,e)=>({t:["liso",n,e],mg:["liso",n],fr:(t,i,s)=>{t.fillStyle="#00000022",t.fillRect(i/2-3,0,6,s),t.strokeStyle=ge,t.lineWidth=6;for(let r=0;r<3;r++)t.beginPath(),t.moveTo(i/2-22,18+r*30),t.lineTo(i/2+22,42+r*30),t.moveTo(i/2+22,18+r*30),t.lineTo(i/2-22,42+r*30),t.stroke()},p:Pt()})],["Colete aberto",(n,e)=>({t:["lis",e,e],mg:["lis",e,e],p:[...Pt(),...[-1,1].map(t=>a(m(.56,1.5,.1,.04),n,t*.6,.1,.48)),a(m(1.76,1.5,.1,.04),n,0,.1,-.48),...[-1,1].map(t=>a(m(.1,1.5,.95,.04),n,t*.88,.1,0))]})],["Colete com bot\xF5es",(n,e)=>({t:["liso",n,e],mg:["liso",ge],p:[...Pt(),...On(-.16),...On(.16),...Zu(e)]})],["Casaco de capit\xE3o",(n,e)=>({t:["liso",ge],mg:["liso",n],pu:e,p:[...xi(n,e),...xn(n,e),...Pt(),...cc(),...ti(n),...On(-.5,3)]})],["Casaco longo de couro",(n,e)=>({t:["liso",e],mg:["liso",n],pu:Ye,p:[...xi(n,Ye),...xn(n,Ye,1.45,.16),...Pt(Ye,Re()),...ti(n,.55)]})],["Marinheiro",(n,e)=>({t:["liso",ge],mg:["liso",ge],pu:n,p:[a(m(1.85,.12,1.12,.05),n,0,.9,0),a(m(1.5,.75,.08,.04),n,0,.55,-.52),a(ae(.42,.6,4),e,0,.5,.44,I,I/4),a(m(.3,.18,.14,.05),e,0,.24,.54),...Pt(n)]})],["Armadura",(n,e)=>({t:["malha",n],mg:["malha",n],p:[a(m(1.5,1.05,.2,.16),Re(),0,.3,.46),a(m(1.5,1.05,.16,.1),Re(),0,.3,-.48),a(m(.14,1.05,.24,.05),V(),0,.3,.48),...[-1,1].flatMap(t=>[a(B(.52),Re(),t*1.17,.72,0),a(m(.7,.12,.8,.05),n,t*1.17,.42,0)]),...Pt(n,Re())]})],["Regata",(n,e)=>({t:["liso",n],mg:"pele",fr:(t,i,s)=>{t.strokeStyle=e,t.lineWidth=12,t.strokeRect(6,-20,i-12,s+40),t.beginPath(),t.arc(i/2,-6,54,0,I),t.stroke()},p:Pt()})],["Camisa de naipes",(n,e)=>({t:["naipe",n,e],mg:["naipe",n,e],p:[...Pt(pe),...ti(e,.22)]})],["Traje de gala",(n,e)=>({t:["liso",ge],mg:["liso",n],pu:ge,p:[...[-1,1].flatMap(t=>[a(m(.56,1.72,.1,.04),n,t*.6,0,.47),a(m(.2,.95,.1,.03),pe,t*.4,.36,.52,0,0,t*.2)]),a(m(.24,.2,.14,.06),e,0,.72,.52),...[-1,1].map(t=>a(ae(.16,.3,4),e,t*.22,.72,.54,0,0,t*I/2)),...xn(n,null,.5,.04),...On(0,3,Ae(pe))]})],["T\xFAnica com faixa",(n,e)=>({t:["liso",n],mg:["liso",n],pu:e,p:[...xn(n,e,.75,.12),a(m(1.8,.42,1.06,.1),e,0,-.62,0),a(m(.34,.95,.1,.05),e,.5,-1.15,.58,.05,0,.08),a(m(.32,1.9,.1,.04),e,-.1,.1,.47,0,0,.62)]})],["Avental da cozinha",(n,e)=>({t:["xad",n,e],mg:["xad",n,e],p:[a(m(1.2,1.2,.08,.05),ge,0,-.05,.52),a(m(1.3,1,.08,.05),ge,0,-1.15,.52,.05),a(m(.7,.35,.07,.04),"#e2d2ab",0,-1.05,.58,.05),a(m(1.78,.12,1.04,.04),ge,0,-.5,0),a(m(.12,.8,.08,.03),"#c9862f",.2,-.8,.62,0,0,.2)]})],["Pele de urso",(n,e)=>({t:["liso",n],mg:["liso",n],p:[...Array.from({length:14},(t,i)=>{let s=i/14*I*2;return a(m(.52,.42,.42,.16),i%2?"#6d4a30":"#805a3b",Math.sin(s)*1,.84+i%3*.05,Math.cos(s)*.52,0,s)}),...Pt(Ye,Ae(ge)),a(m(.12,1.7,.1,.04),Ye,0,0,.48,0,0,.7)]})],["Escafandrista",(n,e)=>({t:["liso",n],mg:["liso",n],pu:Ae("#b5792f",{metalness:.4,roughness:.4}),p:[a(S(.72,.86,.3,18),Ae("#b5792f",{metalness:.4,roughness:.4}),0,.86,0),...[0,1,2,3,4,5].map(t=>a(B(.07,8),V(),Math.sin(t*1.047)*.8,.86,Math.cos(t*1.047)*.8*.9)),a(m(.56,.44,.16,.06),Ae("#7c868f",{metalness:.4}),0,.15,.5),a(S(.1,.1,.08),e,-.12,.15,.6,I/2),a(S(.1,.1,.08),V(),.14,.15,.6,I/2),...Pt(pe,Re())]})],["Manto do assassino",(n,e)=>({t:["liso",n],mg:["liso",n],pu:e,p:[...xn(n,e,1.2,.14),a(m(1.9,.5,1.15,.16),n,0,.78,0),a(m(.22,1.95,.1,.04),e,0,0,.5,0,0,.62),a(m(.22,1.95,.1,.04),e,0,0,.5,0,0,-.62),a(m(1.8,.3,1.05,.06),Ye,0,-.68,0),a(m(.34,.34,.12,.05),Re(),0,-.68,.53,0,0,I/4),...[-.55,.55].map(t=>a(m(.1,.42,.1,.03),Re(),t,-.75,.55))]})],["Camisa florida",(n,e)=>({t:["flor",n,e],mg:["flor",n,e],curta:1,p:[...ti(n,.18),a(m(1.72,.16,.98,.05),n,0,-.8,0),...Array.from({length:9},(t,i)=>{let s=(i/8-.5)*2.6;return a(B(.11,8),i%2?"#ef9db2":"#fff6df",Math.sin(s)*.55,.78-Math.cos(s)*.38,.5)})]})],["Escamas de sereia",(n,e)=>({t:["esc",n,e],mg:"pele",p:[a(m(1.8,.22,1.05,.08),V(),0,-.72,0),a(B(.14,10),"#8fe0ee",0,-.72,.55),...[-1,1].map(t=>a(ae(.24,.6,4),n,t*1.12,1.02,0,0,0,t*-1)),...Array.from({length:7},(t,i)=>a(B(.08,8),ge,(i-3)*.17,.72-Math.cos((i-3)*.45)*.16,.51))]})],["Macac\xE3o de estaleiro",(n,e)=>({t:["lis",e,e],mg:["lis",e,e],curta:1,p:[a(m(1.2,.95,.1,.06),n,0,-.1,.49),a(m(1.78,.5,1.04,.08),n,0,-.65,0),...[-1,1].flatMap(t=>[a(m(.2,1,1.06,.04),n,t*.52,.42,0),a(S(.08,.08,.06),V(),t*.48,.28,.56,I/2)]),a(m(.5,.3,.08,.04),Ye,0,-.05,.55)]})],["Realeza dos mares",(n,e)=>({t:["liso",ge],mg:["liso",n],pu:ge,p:[...xi(n,V()),...xn(n,V(),1.45,.12),...Pt(e),...Array.from({length:12},(t,i)=>{let s=i/12*I*2;return a(m(.52,.36,.36,.16),i%3?ge:"#2b2027",Math.sin(s)*.98,.9,Math.cos(s)*.5,0,s)}),a(S(.2,.2,.08,16),V(),0,.42,.55,I/2),a(B(.1,8),"#c5351f",0,.42,.6)]})],["Casaco pirata cl\xE1ssico",(n,e)=>({t:["liso",ge],ld:n,mg:["liso",n],fr:(t,i,s)=>{t.fillStyle="#00000018",t.beginPath(),t.moveTo(i*.3,0),t.lineTo(i*.7,0),t.lineTo(i*.5,s*.42),t.fill(),t.strokeStyle="#b9a98a",t.lineWidth=5,t.beginPath(),t.moveTo(i*.3,0),t.lineTo(i*.5,s*.42),t.lineTo(i*.7,0),t.moveTo(i*.5,s*.42),t.lineTo(i*.5,s),t.stroke()},p:[...xi(n,V()),...xn(n,V(),.85,.16),...ti(n,.26),...[-1,1].flatMap(t=>[0,1,2].map(i=>a(m(.26,.07,.06,.02),V(),t*.68,.5-i*.36,.54))),a(m(.26,2.05,.1,.04),Ye,-.05,.1,.56,0,0,.72),a(m(.42,.42,.08,.04),V(),.14,.3,.62,0,0,.72),a(m(.22,.22,.1,.02),Ye,.14,.3,.64,0,0,.72),a(m(1.84,.46,1.08,.12),e,0,-.52,0),...Pt(),a(m(.34,1.05,.1,.05),e,.52,-1.2,.62,.06,0,.1),a(m(.26,.8,.1,.05),e,.78,-1.05,.58,.06,0,.2),...[-.1,0,.1].map(t=>a(m(.06,.22,.08,.02),V(),.57+t,-1.8,.66))]})],["Casaco do sobrevivente",(n,e)=>({t:["liso",e],ld:n,mg:["liso",n],pu:V(),p:[...xi(n,V()),...xn(n,V(),1.2,.18),...ti(n,.42),...cc(),...Pt(Ye),...[-1,1].map(t=>a(m(.12,1.5,.1,.04),Re(),t*.62,.05,.55,0,0,t*.5)),a(S(.24,.24,.1,8),V(),0,.3,.56,I/2),a(B(.12,8),"#1f8f84",0,.3,.62)]})]],ao=[["Cal\xE7a",{}],["Bermuda rasgada",{curta:1,rasgo:1}],["Cal\xE7a listrada",{lis:1}],["Cal\xE7a com faixa lateral",{lado:1}],["Saia de babados",{saia:1}],["Cal\xE7a remendada",{rem:1}],["Joelheiras de a\xE7o",{joe:1}],["Perna de pau",{pau:1}],["Saiote de guerra",{kilt:1}]],oo=[["Bota de couro",(n,e)=>[a(m(.86,.62,.92,.1),Ye,0,.36,0),a(m(.86,.34,1.16,.12),Ye,0,.17,.12)]],["Bota alta com fivela",(n,e)=>[a(m(.88,.85,.94,.1),pe,0,.48,0),a(m(1,.2,1.04,.07),Ye,0,.9,0),a(m(.88,.34,1.2,.12),pe,0,.17,.13),a(m(.92,.13,.98,.04),Ye,0,.45,0),a(m(.26,.24,.06,.03),V(),0,.45,.5)]],["Descal\xE7o",(n,e)=>[a(m(.8,.3,1.12,.12),n,0,.15,.13),...[-.26,-.08,.1,.27].map(t=>a(m(.15,.17,.16,.07),n,t,.1,.7))]],["Sapato de fivela",(n,e)=>[a(m(.84,.36,1.18,.14),pe,0,.18,.13),a(m(.34,.28,.12,.04),V(),0,.36,.6,-.5)]],["Sand\xE1lia",(n,e)=>[a(m(.8,.24,1.08,.1),n,0,.2,.12),a(m(.86,.1,1.2,.04),"#9c6a3b",0,.05,.13),a(m(.86,.1,.22,.04),Ye,0,.3,.4),a(m(.86,.1,.22,.04),Ye,0,.34,-.1)]],["Bota de ferro",(n,e)=>[a(m(.92,.7,.98,.08),Re(),0,.42,0),a(m(.92,.36,1.24,.1),Re(),0,.18,.14),a(m(.96,.1,1.02,.04),V(),0,.76,0)]],["Bota colorida",(n,e)=>[a(m(.88,.8,.94,.1),e,0,.46,0),a(m(1.02,.24,1.06,.08),ge,0,.86,0),a(m(.88,.34,1.2,.12),e,0,.17,.13),a(m(.9,.08,1.24,.03),pe,0,.04,.13)]],["Bota de cano dobrado",(n,e)=>{let t="#6b3a20";return[a(m(.9,1,.96,.1),t,0,.55,0),a(m(1.08,.4,1.12,.1),"#824a2a",0,1.12,0),a(m(1.1,.07,1.14,.03),Ye,0,.94,0),a(m(.92,.38,1.3,.13),t,0,.19,.16),a(m(.94,.1,1.34,.03),Ye,0,.05,.16)]}]],lo=[["Sem cabelo",()=>[]],["Curto",n=>[a(m(1.4,.4,1.32,.14),n,0,.5,-.03),a(m(1.4,.75,.3,.12),n,0,.2,-.54),...[-1,1].map(e=>a(m(.14,.5,.8,.06),n,e*.67,.28,-.2))]],["Longo solto",n=>[a(m(1.42,.42,1.34,.16),n,0,.5,-.03),a(m(1.5,1.7,.42,.18),n,0,-.25,-.58),...[-1,1].map(e=>a(m(.26,1.45,.62,.12),n,e*.7,-.12,-.28))]],["Rabo de cavalo",n=>[a(m(1.4,.42,1.32,.15),n,0,.5,-.03),a(m(1.4,.8,.3,.12),n,0,.18,-.54),a(m(.36,.3,.34,.1),"#c5351f",0,.3,-.82),a(m(.42,1.1,.36,.16),n,0,-.25,-1,.25)]],["Cachos",n=>[...Array.from({length:9},(e,t)=>a(B(.29,8),n,(t%3-1)*.42,.68+(t===4?.08:0),((t/3|0)-1)*.4-.05)),...[.42,.1,-.22].flatMap((e,t)=>Array.from({length:9},(i,s)=>{let r=1.05+(s+t%2*.5)/9*(I*2-2.1);return a(B(.27,8),n,Math.sin(r)*.68,e,Math.cos(r)*.64-.06)})),...[-.42,0,.42].map(e=>a(B(.22,8),n,e,.56,.52))]],["Moicano",n=>[0,1,2,3,4].map(e=>a(m(.26,.62-(e>3)*.15,.34,.08),n,0,.72-(e>2)*(e-2)*.18,.5-e*.3,-.25*e+.35)).concat([a(m(1.36,.5,1.22,.1),Ae(n.color?`#${n.color.getHexString()}`:"#000",{transparent:!0,opacity:.35}),0,.38,-.02)])],["Tran\xE7as duplas",n=>[a(m(1.42,.42,1.34,.16),n,0,.5,-.03),a(m(1.4,.7,.3,.12),n,0,.18,-.54),...[-1,1].flatMap(e=>[0,1,2,3].map(t=>a(m(.34-t*.03,.36,.34-t*.03,.14),n,e*.78,.05-t*.32,-.05+t*.03)).concat(a(m(.24,.12,.24,.05),V(),e*.78,-1.1,.05)))]],["Dreads",n=>[a(m(1.42,.42,1.34,.16),n,0,.5,-.03),...Array.from({length:15},(e,t)=>{let i=.75+t/14*(I*2-1.5);return a(m(.2,1.15+t%3*.2,.2,.09),t%5===2?V().clone():n,Math.sin(i)*.72,-.1-t%3*.08,Math.cos(i)*.66,0,0,Math.sin(i)*.1)})]],["Black power",n=>[a(B(1.02,14),n,0,.52,-.3)]],["Franja lateral",n=>[a(m(1.42,.42,1.34,.16),n,0,.52,-.03),a(m(.95,.34,.2,.1),n,-.24,.4,.6,0,0,.28),a(m(1.44,1,.34,.14),n,0,.08,-.54),...[-1,1].map(e=>a(m(.18,.85,.74,.08),n,e*.69,.1,-.2))]],["Coque de samurai",n=>[a(m(1.4,.36,1.3,.14),n,0,.5,-.04),a(m(1.4,.6,.26,.1),n,0,.26,-.54),a(B(.3),n,0,.86,-.35),a(m(.36,.12,.36,.05),"#c5351f",0,.7,-.35)]],["Espetado",n=>Array.from({length:16},(e,t)=>{let i=t*2.4,s=t<5?.28:.56;return a(ae(.26,.62,5),n,Math.sin(i)*s,.72-(t>10?.2:0),Math.cos(i)*s-.12,Math.cos(i)*.75-.15,0,-Math.sin(i)*.75)}).concat(a(m(1.38,.4,1.28,.14),n,0,.44,-.04))],["Cachos longos",n=>[a(m(1.42,.4,1.34,.18),n,0,.5,-.04),...Array.from({length:8},(e,t)=>{let i=t/8*I*2;return a(B(.26,8),n,Math.sin(i)*.44,.72,Math.cos(i)*.4-.05)}),...[.35,.02,-.31,-.64,-.97].flatMap((e,t)=>Array.from({length:9},(i,s)=>{let r=1.12+(s+t%2*.5)/9*(I*2-2.24)+(t%2?0:.06),o=.7+t*.05;return a(B(.27-(t>3)*.04,8),n,Math.sin(r)*o,e,Math.cos(r)*(o-.06)-.08)})),...[-1,1].map(e=>a(B(.2,8),n,e*.56,.5,.5))]]],co=[["Sem barba",()=>[]],["Cavanhaque",n=>[a(m(.4,.34,.16,.07),n,0,-.55,.6)]],["Bigode",n=>[-1,1].map(e=>a(m(.36,.13,.12,.05),n,e*.18,-.2,.64,0,0,e*-.22))],["Bigode curvado e cavanhaque",n=>[...[-1,1].flatMap(e=>[a(m(.36,.11,.12,.05),n,e*.18,-.2,.64,0,0,e*-.16),a(m(.2,.09,.1,.04),n,e*.42,-.17,.62,0,0,e*.9)]),a(ae(.17,.42,6),n,0,-.62,.6,I)]],["Barba cheia",n=>[a(m(1.36,.55,.5,.16),n,0,-.52,.42),a(m(.9,.42,.4,.16),n,0,-.84,.42),...[-1,1].map(e=>a(m(.36,.13,.14,.05),n,e*.18,-.2,.66,0,0,e*-.2)),...[-1,1].map(e=>a(m(.14,.6,.4,.06),n,e*.66,-.22,.2))]],["Barba tran\xE7ada",n=>[a(m(1.36,.5,.5,.16),n,0,-.54,.42),...[-1,1].map(e=>a(m(.36,.13,.14,.05),n,e*.18,-.2,.66,0,0,e*-.2)),...[-.34,0,.34].flatMap(e=>[a(m(.24,.6,.24,.1),n,e,-1,.52),a(m(.22,.1,.24,.04),V(),e,-1.24,.54)])]],["Barba de polvo",n=>[a(m(1.36,.46,.5,.16),n,0,-.52,.42),...[-.5,-.25,0,.25,.5].map((e,t)=>Ne(be(a(S(.12,.09,.5,8),n,0,-.2,0),a(S(.09,.03,.45,8),n,0,-.62,.09,-.45)),e,-.7,.5,0,0,e*.5))]],["Por fazer",n=>[a(m(1.33,.5,1,.12),Ae(n.color?`#${n.color.getHexString()}`:"#000",{transparent:!0,opacity:.38}),0,-.38,.13)]],["Barba curta desenhada",n=>[a(m(1.33,.3,.66,.14),n,0,-.52,.3),a(m(.44,.2,.12,.05),n,0,-.44,.6),...[-1,1].flatMap(e=>[a(m(.1,.6,.4,.05),n,e*.63,-.16,.28),a(m(.34,.12,.1,.05),n,e*.17,-.13,.645,0,0,e*-.14),a(m(.08,.3,.08,.03),n,e*.38,-.28,.61)])]]],Fu=(n,e,t)=>{n.fillStyle=n.strokeStyle="#1b0f0c",n.lineCap="round",n.lineWidth=9;let i=(c,h)=>{n.fillStyle="#fffdf8",n.beginPath(),n.ellipse(t,118,c+6,h,0,0,7),n.fill(),n.fillStyle="#6b3f22",n.beginPath(),n.arc(t,119,c-1,0,7),n.fill(),n.fillStyle="#1b0f0c",n.beginPath(),n.arc(t,119,c*.52,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(t+4,113,3.4,0,7),n.fill(),n.fillStyle="#1b0f0c",n.lineWidth=5,n.beginPath(),n.ellipse(t,118,c+6,h,0,I*1.06,I*1.94),n.stroke(),n.lineWidth=7},s=t<128?1:-1,r=(...c)=>{n.beginPath(),n.moveTo(c[0],c[1]);for(let h=2;h<c.length;h+=2)n.lineTo(c[h],c[h+1]);n.stroke()},o=c=>{n.fillStyle="#fffdf8",n.beginPath(),n.ellipse(t,117,19,16,0,0,7),n.fill(),n.fillStyle=c,n.beginPath(),n.arc(t,117,12,0,7),n.fill(),n.fillStyle="#1b0f0c",n.beginPath(),n.arc(t,117,6,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(t+4,112,3.5,0,7),n.fill(),r(t-18,90,t+17,88)},l=c=>{n.fillStyle=c,n.beginPath();for(let h=0;h<10;h++){let u=h*I/5,d=h%2?9:22;n[h?"lineTo":"moveTo"](t+Math.sin(u)*d,116-Math.cos(u)*d)}n.fill()};[()=>{i(12,16),r(t-16,86,t+16,86)},()=>{n.beginPath(),n.arc(t,124,15,I*1.05,I*1.95),n.stroke()},()=>{i(12,14),r(t-20*s,84,t+16*s,98)},()=>{n.fillStyle="#fff",n.beginPath(),n.arc(t,116,22,0,7),n.fill(),n.fillStyle="#1b0f0c",n.beginPath(),n.arc(t,118,11,0,7),n.fill(),r(t-18,76,t+18,76)},()=>{r(t-15,118,t+15,118),r(t-16,92,t+16,92)},()=>{i(13,17),r(t-22*s,104,t-30*s,96),r(t-20*s,110,t-32*s,107),r(t-14,84,t+14,82)},()=>{n.fillStyle="#fff",n.beginPath(),n.ellipse(t,116,19,14,0,0,7),n.fill(),n.fillStyle="#1f8f84",n.beginPath(),n.arc(t,116,11,0,7),n.fill(),n.fillStyle="#1b0f0c",n.beginPath(),n.arc(t,116,5,0,7),n.fill(),r(t-20,92,t+18,90)},()=>{n.fillStyle="#ffcf5c",n.shadowColor="#ffcf5c",n.shadowBlur=18,n.beginPath(),n.ellipse(t,116,16,10,s*.25,0,7),n.fill(),n.shadowBlur=0,r(t-20*s,92,t+18*s,104)},()=>{n.beginPath(),n.ellipse(t,118,13,18,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(t+5,110,5.5,0,7),n.fill(),n.lineWidth=12,n.beginPath(),n.moveTo(t-23*s,84),n.quadraticCurveTo(t+2*s,74,t+21*s,90),n.stroke()},()=>{s>0?(i(12,16),r(t-16,86,t+16,86)):(r(t-15,122,t,114,t+15,122),r(t-16,94,t+16,98))},()=>{i(13,16),n.fillStyle=n.canvas.dataset.p,n.fillRect(t-22,98,44,17),n.lineWidth=7,r(t-19,115,t+19,115)},()=>o("#2476a0"),()=>{n.fillStyle="#d9d04a",n.beginPath(),n.ellipse(t,116,19,15,0,0,7),n.fill(),n.fillStyle="#1b0f0c",n.beginPath(),n.ellipse(t,116,4.5,13,0,0,7),n.fill(),r(t-19,94,t+18,92)},()=>l("#e8a91e"),()=>{n.fillStyle="#d2281c",n.beginPath(),n.moveTo(t,136),n.bezierCurveTo(t-38,112,t-16,92,t,107),n.bezierCurveTo(t+16,92,t+38,112,t,136),n.fill()},()=>{r(t-12,106,t+12,130),r(t+12,106,t-12,130)},()=>o(s>0?"#1f8f84":"#a5652b"),()=>{i(13,17),r(t-18*s,94,t+14*s,82),n.fillStyle="#7fd0ee",n.beginPath(),n.ellipse(t,152,7,12,0,0,7),n.fill()},()=>{i(12,9),r(t-19,104,t+19,104),r(t-16,88+s*4,t+16,88-s*4)}][e]()},Ju=["Atento","Sorridente","Bravo","Espantado","Sereno","C\xEDlios longos","Verde-mar","Amaldi\xE7oado","Confiante"].map(n=>[n]),Zg=(n,e)=>{n.strokeStyle="#1b0f0c",n.lineWidth=8,n.lineCap="round";let t=(i,s,r,o,l)=>{n.beginPath(),n.arc(i,s,r,o,l),n.stroke()};[()=>t(128,158,28,.35,I-.35),()=>{n.beginPath(),n.moveTo(106,178),n.lineTo(150,178),n.stroke()},()=>{n.fillStyle="#5a1512",n.beginPath(),n.moveTo(94,166),n.lineTo(162,166),n.quadraticCurveTo(156,206,128,206),n.quadraticCurveTo(100,206,94,166),n.fill(),n.fillStyle="#fff",n.fillRect(102,166,52,11),n.fillStyle="#f2b632",n.fillRect(132,166,12,11)},()=>{n.beginPath(),n.moveTo(104,180),n.quadraticCurveTo(136,190,156,166),n.stroke()},()=>t(128,204,24,I+.4,-.4),()=>{n.fillStyle="#fff",n.strokeRect(98,166,60,20),n.fillRect(98,166,60,20),n.lineWidth=4;for(let i=1;i<5;i++)n.beginPath(),n.moveTo(98+i*12,166),n.lineTo(98+i*12,186),n.stroke()},()=>{n.fillStyle="#5a1512",n.beginPath(),n.ellipse(128,182,13,17,0,0,7),n.fill()},()=>{t(128,152,28,.45,I-.45),n.fillStyle="#d6455a",n.beginPath(),n.ellipse(142,186,10,13,.2,0,7),n.fill()},()=>{n.fillStyle="#fff",n.lineWidth=6,n.beginPath(),n.moveTo(94,164),n.quadraticCurveTo(128,176,162,164),n.quadraticCurveTo(156,200,128,200),n.quadraticCurveTo(100,200,94,164),n.closePath(),n.fill(),n.stroke()},()=>{n.fillStyle="#c5351f",n.beginPath(),n.ellipse(128,172,11,14,0,0,7),n.fill(),n.lineWidth=4,n.beginPath(),n.moveTo(119,172),n.lineTo(137,172),n.stroke()},()=>{n.fillStyle="#fff",n.beginPath(),n.moveTo(94,162),n.lineTo(162,162),n.quadraticCurveTo(154,194,128,194),n.quadraticCurveTo(102,194,94,162),n.fill(),n.stroke(),n.fillStyle="#1b0f0c",n.fillRect(130,162,14,20)},()=>{t(128,152,32,.35,I-.35),n.fillStyle="#fff";for(let i of[-1,1])n.beginPath(),n.moveTo(128+i*20,174),n.lineTo(128+i*8,180),n.lineTo(128+i*15,196),n.fill()},()=>{n.lineWidth=6,n.beginPath(),n.moveTo(98,176);for(let i=1;i<7;i++)n.lineTo(98+i*10,i%2?168:182);n.stroke()},()=>{n.fillStyle="#1b0f0c",n.beginPath(),n.arc(128,174,9,0,7),n.fill()},()=>{n.beginPath(),n.moveTo(102,176),n.quadraticCurveTo(136,190,158,160),n.stroke()},()=>{n.fillStyle="#fff",n.fillRect(100,164,56,20),n.strokeRect(100,164,56,20),n.fillStyle="#f2b632",n.beginPath(),n.arc(128,180,16,0,7),n.fill(),n.fillStyle="#b87a1c",n.beginPath(),n.arc(128,180,8,0,7),n.fill()},()=>{n.fillStyle="#c0243c",n.beginPath(),n.moveTo(98,170),n.quadraticCurveTo(114,154,128,163),n.quadraticCurveTo(142,154,158,170),n.quadraticCurveTo(128,198,98,170),n.fill(),n.strokeStyle="#6e1020",n.lineWidth=4,n.beginPath(),n.moveTo(100,170),n.quadraticCurveTo(128,178,156,170),n.stroke()}][e]()},$u=["Sorriso","Reta","Gargalhada com dente de ouro","De canto","Emburrada","Dentes cerrados","Espanto","L\xEDngua de fora","Sorris\xE3o"].map(n=>[n]),ho=[["Nada",()=>[]],["Tapa-olho",()=>[a(m(.4,.42,.08,.1),pe,-.28,.08,.64),a(m(1.36,.08,1.26,.03),pe,0,.27,0,0,0,-.18)]],["Cicatriz",()=>[a(m(.05,.62,.04,.02),"#b0402f",.3,.05,.62,0,0,.18),...[-.14,.02,.18].map(n=>a(m(.2,.04,.04,.02),"#b0402f",.3-n*.18,.05+n,.63,0,0,.18))]],["\xD3culos redondos",()=>[-1,1].map(n=>a(Be(.22,.035),V(),n*.28,.07,.66)).concat(a(m(.16,.05,.05,.02),V(),0,.1,.66))],["Mon\xF3culo",()=>[a(Be(.23,.04),V(),.28,.07,.66),a(m(.03,.6,.03,.01),V(),.5,-.25,.64)]],["Pintura de guerra",()=>[-1,1].flatMap(n=>[0,1].map(e=>a(m(.32,.07,.04,.02),e?"#efe4cb":"#c5351f",n*.42,-.12-e*.12,.61,0,0,n*.15)))],["M\xE1scara de caveira",()=>[a(m(1.1,.52,.14,.12),ge,0,-.32,.6),...[-3,-2,-1,0,1,2,3].map(n=>a(m(.04,.24,.05,.01),pe,n*.13,-.34,.67)),a(ae(.1,.16,3),pe,0,-.08,.66)]],["Len\xE7o no rosto",()=>[a(m(1.38,.5,1.28,.1),"#7d1c0e",0,-.36,.02),a(ae(.5,.6,4),"#7d1c0e",0,-.72,.32,I,I/4)]],["Argola de ouro",()=>[-1,1].map(n=>a(Be(.13,.035),V(),n*.72,-.26,.05,0,I/2))],["\xD3culos escuros",()=>[...[-1,1].map(n=>a(m(.46,.28,.08,.06),pe,n*.28,.07,.64)),a(m(1.38,.07,1.2,.02),pe,0,.17,.06)]],["Olho de vidro com engrenagem",()=>[a(S(.26,.26,.12,8),Ae("#b5792f",{metalness:.4,roughness:.4}),-.28,.07,.64,I/2),a(S(.17,.17,.14,14),Ae("#8fe0ee",{emissive:"#2476a0"}),-.28,.07,.66,I/2),a(m(1.36,.1,1.26,.03),Ye,0,.2,0,0,0,-.1)]],["\xD3culos de arma\xE7\xE3o preta",()=>[...[-1,1].flatMap(n=>[a(m(.46,.07,.07,.03),pe,n*.3,.25,.67),a(m(.42,.06,.07,.03),pe,n*.3,-.09,.67),...[-1,1].map(e=>a(m(.06,.36,.07,.03),pe,n*.3+e*.215,.08,.67)),a(m(.05,.07,.8,.02),pe,n*.66,.2,.28)]),a(m(.16,.07,.07,.03),pe,0,.14,.67)]],["Mon\xF3culo de rubi",()=>[a(Be(.25,.05),V(),.28,.08,.67),a(S(.21,.21,.03,18),Ae("#ff3b4e",{transparent:!0,opacity:.42,roughness:.1}),.28,.08,.67,I/2),a(m(.04,.65,.04,.01),V(),.55,-.25,.62),a(B(.08,8),"#c5351f",.55,-.6,.62)]]];var wr=(n,e,t,i)=>Gt("plk"+n,.1,s=>{s.moveTo(-e,.1),s.quadraticCurveTo(-e*.55,t*.45,-e*.3,t*.95),s.quadraticCurveTo(0,t*1.12,e*.3,t*.95),s.quadraticCurveTo(e*.55,t*.45,e,.1),s.lineTo(e*.92,-.06),s.quadraticCurveTo(0,-.16,-e*.92,-.06)},.03),Za=(n,e)=>{let t=[];return[0,1,2].forEach(i=>{let s=i*I*2/3,r=be(a(wr("t",1.24,.72),e,0,0,-.035),a(pt("plk2",()=>{let o=wr("t",1.24,.72).clone();return o.scale(.94,.9,1.25),o}),n,0,0,-.03));t.push(Ne(r,Math.sin(s)*.66,.56,Math.cos(s)*.66-.05,.14*Math.cos(s)*0,s,0))}),[...t,a(S(.7,.74,.5,16),n,0,.72,-.05),a(B(.7),n,0,.9,-.05)]},dn=(n=.8,e=.8,t=V())=>Ne(be(a(Gt("esp",.05,i=>{i.moveTo(0,.26),i.bezierCurveTo(.36,-.02,.2,-.24,.04,-.12),i.lineTo(.1,-.26),i.lineTo(-.1,-.26),i.lineTo(-.04,-.12),i.bezierCurveTo(-.2,-.24,-.36,-.02,0,.26)}),t)),0,e,n),ni=(n,e,t=1)=>Ne(be(a(m(.34,.28,.1,.08),ge,0,.05,0),a(m(.2,.14,.1,.04),ge,0,-.12,0),a(B(.05,6),pe,-.08,.05,.06),a(B(.05,6),pe,.08,.05,.06)),0,e,n,0,0,0,t),Rr=[["Nada",()=>[]],["Len\xE7o amarrado",n=>[a(pt("lenco",()=>new Hi(1.52,.52,1.46,5,.24)),n,0,.55,0),a(m(1.55,.1,1.49,.05),n,0,.36,0),a(m(.24,.22,.22,.08),n,.62,.42,-.6),a(m(.2,.62,.1,.05),n,.74,.05,-.72,.25,0,.25),a(m(.2,.5,.1,.05),n,.55,.1,-.78,.3,0,-.15)]],["Tric\xF3rnio",n=>[...Za(n,V())]],["Tric\xF3rnio com espada de ouro e len\xE7o",n=>[...Za(n,V()),dn(.77,.88),a(m(1.44,.22,1.36,.1),"#c5351f",0,.42,0),a(m(.22,.75,.1,.05),"#c5351f",.78,0,-.45,.15,0,.3)]],["Tric\xF3rnio com penas",n=>[...Za(n,ge),...[0,1,2].map(e=>a(m(.16,.95,.34,.08),["#c5351f","#e8b12e","#1f8f84"][e],.62+e*.1,1.25-e*.05,-.1-e*.16,-.35-e*.15,0,-.35-e*.12))]],["Bic\xF3rnio com caveira",n=>[Ne(be(a(wr("b",1.5,1.05),V(),0,0,-.03),a(pt("plkb",()=>{let e=wr("b",1.5,1.05).clone();return e.scale(.95,.92,1.3),e}),n,0,0,-.03)),0,.56,.5,-.08),Ne(be(a(wr("b",1.5,1.05),n)),0,.56,-.55,.08),a(m(1.5,.5,1.1,.2),n,0,.78,-.02),ni(.68,.98,1.35)]],["Cartola",n=>[a(S(.95,.95,.09,20),n,0,.6,0),a(S(.68,.62,.95,20),n,0,1.08,0),a(S(.67,.66,.18,20),"#c5351f",0,.74,0),Ne(be(a(m(.3,.42,.03,.02),ge),dn(0,0,Ae(pe))),.42,.98,.52,0,.6,-.15,.8)]],["Gorro de marujo",n=>[a(S(.74,.76,.3,18),n,0,.62,0),a(S(.72,.74,.16,18),n,0,.84,0),a(S(.77,.77,.09,18),"#2d4394",0,.56,0)]],["Chap\xE9u de aba larga",n=>[a(S(1.25,1.3,.09,22),n,0,.58,0),a(S(.52,.7,.62,16),n,0,.9,0),a(S(.71,.73,.16,16),pe,0,.7,0),a(m(.12,.5,.24,.05),ge,.72,.98,0,-.3,0,-.3)]],["Coroa",n=>[a(S(.74,.72,.34,18),V(),0,.68,0),...Array.from({length:8},(e,t)=>a(ae(.17,.42,4),V(),Math.sin(t*I/4)*.66,1,Math.cos(t*I/4)*.66)),...Array.from({length:8},(e,t)=>a(B(.08,8),t%2?"#c5351f":"#2476a0",Math.sin(t*I/4)*.75,.68,Math.cos(t*I/4)*.75)),a(B(.6),n,0,.72,0)]],["Capacete com chifres",n=>[a(S(.74,.77,.3,16),Re(),0,.56,0),a(B(.75),Re(),0,.68,0),a(m(.18,.55,.1,.04),n,0,.34,.72),...[-1,1].flatMap(e=>[a(S(.13,.2,.45,8),ge,e*.88,.82,0,0,0,e*-1.2),a(ae(.13,.6,8),ge,e*1.18,1.16,0,0,0,e*-.25)])]],["Capuz",n=>[a(m(1.52,.42,1.5,.18),n,0,.62,-.08),a(m(1.52,1.45,.3,.14),n,0,-.02,-.68),...[-1,1].map(e=>a(m(.18,1.4,1.3,.08),n,e*.76,0,-.08)),a(m(1.4,.2,.2,.08),n,0,.58,.66),a(ae(.42,.6,4),n,0,.7,-.82,-1.9,I/4)]],["Tubar\xE3o",n=>[a(m(1.6,.6,1.6,.24),n,0,.66,.06),a(m(1.56,1.2,.3,.14),n,0,.1,-.66),a(ae(.34,.75,4),n,0,1.2,-.1,-.3),...[-3,-2,-1,0,1,2,3].map(e=>a(ae(.09,.2,4),"#fff",e*.2,.32,.8,I)),...[-1,1].map(e=>a(B(.1,8),pe,e*.8,.72,.42))]],["Chap\xE9u da cozinha",n=>[a(S(.72,.7,.44,18),ge,0,.7,0),...[0,1,2,3,4,5].map(e=>a(B(.42,10),"#fff6df",Math.sin(e*1.05)*.42,1.08,Math.cos(e*1.05)*.42)),a(S(.73,.72,.1,18),n,0,.54,0)]],["Polvo na cabe\xE7a",n=>[a(B(.72,14),n,0,.98,-.05),...Array.from({length:8},(e,t)=>{let i=t*I/4+.39;return Ne(be(a(S(.14,.11,.5,8),n,0,-.1,0,0,0,0),a(S(.1,.04,.4,8),n,0,-.44,.1,-.7)),Math.sin(i)*.74,.52,Math.cos(i)*.72,0,i)}),...[-1,1].flatMap(e=>[a(B(.14,8),"#fff",e*.25,1.05,.62),a(B(.07,8),pe,e*.25,1.05,.74)])]],["Viseira de crupi\xEA",n=>[a(S(.72,.72,.2,18),n,0,.46,0),a(S(.95,1.05,.05,20),Ae("#3a8a4a",{transparent:!0,opacity:.75}),0,.42,.42)]],["Capacete de escafandro",n=>{let e=Ae("#b5792f",{metalness:.45,roughness:.35});return[a(pt("escaf",()=>new vi(1.02,24,16,0,I*2,.74).rotateX(I/2)),new Qt({color:"#b5792f",metalness:.45,roughness:.35,side:Xt}),0,.02,0),a(Be(.7,.1),e,0,.02,.74),...[-1,1].map(t=>a(S(.3,.3,.14,14),e,t*.98,.05,0,0,0,I/2)),a(S(.14,.18,.3,10),e,0,1.08,0)]}],["Navio na garrafa",n=>[a(m(1.44,.24,1.36,.1),n,0,.5,0),a(S(.42,.42,1.2,16),Ae("#bfe6ea",{transparent:!0,opacity:.35,roughness:.1}),0,1.06,0,0,0,I/2),a(S(.16,.2,.36,10),Ae("#bfe6ea",{transparent:!0,opacity:.45}),.75,1.06,0,0,0,I/2),a(S(.17,.17,.18,10),"#9c6a3b",.98,1.06,0,0,0,I/2),a(m(.6,.14,.22,.06),He,-.05,.88,0),a(m(.03,.4,.03,.01),Ye,-.05,1.1,0),a(m(.32,.26,.03,.02),ge,-.05,1.14,.02)]],["Len\xE7o da caveira",n=>[a(pt("lenco",()=>new Hi(1.52,.52,1.46,5,.24)),n,0,.55,0),a(m(1.55,.1,1.49,.05),V(),0,.36,0),ni(.76,.58,1.15),a(m(.22,.7,.1,.05),n,.72,.02,-.66,.25,0,.25)]],["Chap\xE9u do Capit\xE3o",n=>[...Za(n,V()),ni(.8,.92,1.2),a(m(1.46,.16,1.38,.07),V(),0,.4,0),...[0,1,2,3].map(e=>a(m(.2,1.25-e*.12,.38,.09),e%2?V():"#fff6df",.66+e*.1,1.32-e*.07,-.08-e*.17,-.4-e*.16,0,-.32-e*.13))]]],Bu=(n,e)=>[a(m(1.9,.24,1.1,.1),n,0,.88,0),Ne(be(a(m(2,2.7,.12,.05),n,0,-1.3,0),e||[]),0,.95,-.6,.13)],uo=[["Nada",()=>[]],["Capa",n=>Bu(n,[a(m(2.02,.12,.14,.04),V(),0,-2.62,0)])],["Capa rasgada",n=>[a(m(1.9,.24,1.1,.1),n,0,.88,0),Ne(be([-4,-3,-2,-1,0,1,2,3,4].map(e=>a(m(.24,[1.9,2.5,2.1,2.8,2.3,2.7,2,2.6,1.8][e+4],.1,.03),n,e*.22,-[1.9,2.5,2.1,2.8,2.3,2.7,2,2.6,1.8][e+4]/2,0))),0,.95,-.6,.13)]],["Capa da caveira",n=>Bu(n,[Ne(ni(0,0,3),0,-1.25,-.1,0,I,0,3)])],["Mochila de mapas",n=>[a(m(1.2,1.25,.6,.14),Ye,0,.05,-.8),a(m(1.26,.42,.68,.1),n,0,.55,-.8),a(m(.2,.24,.08,.03),V(),0,.36,-1.14),...[-.3,.05,.35].map((e,t)=>a(S(.12,.12,1.1,10),"#ead6a3",e,1.15,-.8,0,0,(t-1)*.16)),...[-1,1].map(e=>a(m(.18,1.2,.1,.04),Ye,e*.52,.32,.5))]],["Barril",n=>[a(S(.58,.58,1.4,16),He,0,.1,-1.05),a(S(.66,.66,.7,16),He,0,.1,-1.05),...[-.42,.42].map(e=>a(S(.64,.64,.12,16),Re(),0,.1+e,-1.05)),a(S(.08,.08,.3,8),V(),0,-.1,-1.75,I/2)]],["Ba\xFA do tesouro",n=>[a(m(1.5,.7,.8,.06),He,0,-.1,-.9),a(S(.4,.4,1.5,14),He,0,.25,-.9,0,0,I/2),a(m(.2,1,.86,.04),V(),-.5,.02,-.9),a(m(.2,1,.86,.04),V(),.5,.02,-.9),a(m(.28,.3,.1,.04),V(),0,.15,-1.34)]],["Espadas cruzadas",n=>[-1,1].map(e=>Ne(be(a(m(.2,2.3,.06,.03),Re(),0,-.1,0),a(m(.62,.12,.16,.04),V(),0,1.1,0),a(m(.16,.42,.16,.06),n,0,1.36,0)),e*.1,.2,-.6-(e>0)*.08,0,0,e*.75))],["Asas de arraia",n=>[-1,1].map(e=>Ne(be(a(Gt("arr",.1,t=>{t.moveTo(0,.6),t.quadraticCurveTo(1.2,1.4,2.3,1.2),t.quadraticCurveTo(1.5,.3,1.3,-.6),t.quadraticCurveTo(.7,-.2,0,-.8)}),n)),e*.2,.2,-.62,0,e>0?-.35:I+.35,0)).concat(a(S(.07,.02,2,8),n,0,-1.3,-.75,.2))],["Casco de tartaruga",n=>[Ne(be(a(B(.95,12),n)),0,0,-.5,0,0,0),a(m(1.9,1.95,.18,.3),"#c9a25a",0,0,-.56),...[[0,.1],[0,.75],[0,-.6],[.6,.3],[-.6,.3],[.55,-.35],[-.55,-.35]].map(([e,t])=>a(S(.24,.24,.1,6),"#2c5a36",e,t,-.55-Math.sqrt(Math.max(0,.9-e*e-t*t))*.98,I/2))]],["Canh\xE3o",n=>[a(S(.3,.4,1.9,14),Ae("#33343c",{metalness:.4,roughness:.4}),0,.35,-.95,0,0,.9),a(S(.38,.38,.16,14),V(),.72,.92,-.95,0,0,.9),a(m(1.4,.16,.2,.04),Ye,0,.2,-.6)]],["Bandeira",n=>[a(S(.06,.06,3.8,8),He,.45,1.1,-.62),a(m(1.5,1,.06,.03),n,1.24,2.4,-.62),Ne(ni(0,0,1.6),1.24,2.4,-.58,0,0,0,1.6)]],["Capa do veterano",n=>[a(m(2,.3,1.16,.12),V(),0,.88,0),Ne(be(a(m(2.1,2.75,.12,.05),n,0,-1.32,0),a(m(2.14,.2,.15,.05),V(),0,-2.62,0),...[-1,1].map(e=>a(m(.12,2.6,.15,.04),V(),e*1,-1.3,0)),Ne(dn(0,0),0,-1.25,-.1,0,I,0,2.6)),0,.95,-.6,.13)]],["Livro dos estudos",n=>[a(m(1.4,1.7,.5,.08),n,0,.05,-.8),a(m(1.28,1.6,.36,.04),"#f1e3bd",.08,.05,-.8),a(m(.16,1.74,.54,.04),V(),-.62,.05,-.8),a(Be(.32,.05),V(),0,.05,-1.08),...[0,1].map(e=>a(m(.1,.9,.06,.02),V(),0,.05,-1.08,0,0,e*I/2)),...[-1,1].map(e=>a(m(.16,1.5,.1,.04),Ye,e*.5,.2,.5))]]],Fs=[["Nada",()=>[]],["Sabre",n=>[a(m(.16,1.7,.06,.03),Re(),0,1.05,0),a(m(.16,.5,.06,.03),Re(),-.07,2,0,0,0,.3),a(m(.55,.12,.3,.05),V(),0,.22,0),a(Be(.25,.04,I),V(),0,0,0,0,0,-I/2),a(m(.15,.45,.15,.05),n,0,0,0)]],["Gancho",n=>[a(S(.24,.36,.42,12),Ye,0,.08,0),a(Be(.32,.075,I*1.35),Re(),.12,.62,0,0,0,-.9)]],["Luneta",n=>[a(S(.13,.13,.6,12),n,0,.3,0),a(S(.18,.18,.6,12),V(),0,.85,0),a(S(.22,.22,.2,12),pe,0,1.2,0)]],["Lanterna",n=>[a(m(.5,.62,.5,.08),Ae("#ffe08a",{emissive:"#ffb52e",emissiveIntensity:1.1}),0,-.62,0),a(m(.62,.12,.62,.04),n,0,-.28,0),a(m(.62,.12,.62,.04),n,0,-.96,0),a(Be(.2,.04),n,0,-.1,0)]],["Par de ases",n=>[0,1].map(e=>Ne(be(a(m(.62,.88,.04,.02),"#fffaf0"),Ne(dn(.03,0,Ae(e?"#c5351f":pe)),0,0,.03,0,0,e?I:0,.9)),-.2+e*.36,.62,e*.06,0,0,.22-e*.42))],["Ficha gigante",n=>[a(S(.62,.62,.18,24),n,0,.7,0,I/2),...Array.from({length:8},(e,t)=>a(m(.2,.14,.2,.02),"#fffaf0",Math.sin(t*I/4)*.56,.7+Math.cos(t*I/4)*.56,0,0,0,-t*I/4)),dn(.1,.7)]],["Machado",n=>[a(S(.07,.07,2.1,8),He,0,.55,0),a(Gt("mach",.1,e=>{e.moveTo(0,.34),e.quadraticCurveTo(.4,.3,.75,.62),e.quadraticCurveTo(.98,0,.75,-.62),e.quadraticCurveTo(.4,-.3,0,-.34)}),Re(),.02,1.25,-.05)]],["Adagas",n=>[a(m(.13,.85,.06,.03),Re(),0,.62,0),a(ae(.09,.25,4),Re(),0,1.16,0),a(m(.42,.09,.16,.04),n,0,.2,0),a(m(.13,.36,.13,.05),Ye,0,0,0)],n=>[a(m(.13,.85,.06,.03),Re(),0,.62,0),a(ae(.09,.25,4),Re(),0,1.16,0),a(m(.42,.09,.16,.04),n,0,.2,0),a(m(.13,.36,.13,.05),Ye,0,0,0)]],["Leme",n=>[a(Be(.7,.09),He,0,.95,0),a(S(.18,.18,.16,12),V(),0,.95,0,I/2),...[0,1,2,3].map(e=>a(S(.055,.055,2.1,8),He,0,.95,0,0,0,e*I/4))]],["Mapa",n=>[a(m(1.05,.8,.04,.02),"#ead6a3",.1,.5,0),a(S(.08,.08,.84,8),"#c9a25a",-.42,.5,0),a(S(.08,.08,.84,8),"#c9a25a",.62,.5,0),...[0,1,2].map(e=>a(m(.12,.05,.05,.01),"#8a5530",-.2+e*.18,.35+e*.12,.01,0,0,.5)),a(m(.2,.05,.05,.01),"#c5351f",.38,.7,.01,0,0,.78),a(m(.2,.05,.05,.01),"#c5351f",.38,.7,.01,0,0,-.78)]],["\xC2ncora",n=>{let e=Ae("#4a5360",{metalness:.45,roughness:.4});return[a(S(.09,.09,1.8,10),e,0,.5,0),a(Be(.18,.06),e,0,1.55,0),a(m(.8,.13,.13,.04),e,0,1.18,0),a(Be(.68,.09,I),e,0,.28,0,0,0,I),...[-1,1].map(t=>a(ae(.2,.36,4),e,t*.7,.38,0))]}],["Peixe fresco",n=>[a(B(.34,10),"#7fb2c4",0,.85,0),a(ae(.32,1,8),"#7fb2c4",0,.32,0,I),a(ae(.3,.4,4),"#5d93a8",0,-.12,0),a(B(.06,6),pe,.2,1,.22),a(m(.08,.4,.3,.03),"#e2742a",-.32,.75,0,0,0,.4)]],["Caneca",n=>[a(S(.3,.28,.66,14),He,0,.3,0),a(S(.32,.32,.09,14),Re(),0,.5,0),a(Be(.18,.05),He,.36,.28,0),...[0,1,2,3].map(e=>a(B(.17,8),"#fffaf0",Math.sin(e*1.6)*.14,.67,Math.cos(e*1.6)*.14))]],["Tridente",n=>[a(S(.06,.06,2.8,8),V(),0,.6,0),a(m(.86,.1,.12,.04),V(),0,1.7,0),...[-.38,0,.38].map(e=>a(ae(.1,.72,6),V(),e,2.05,0))]],["Ala\xFAde",n=>[Ne(be(a(B(.48,12),"#c9862f")),0,.2,0),a(S(.2,.2,.04,14),pe,0,.25,.46,I/2),a(m(.16,1.3,.12,.04),Ye,0,1.2,.1),a(m(.3,.32,.12,.04),n,0,1.95,.05,-.4)]],["Cimitarra",n=>[a(Gt("cimi",.05,e=>{e.moveTo(-.12,.2),e.quadraticCurveTo(-.2,1.2,.22,2.35),e.quadraticCurveTo(.5,1.5,.3,.9),e.quadraticCurveTo(.2,.5,.16,.2)},.015),Re(),0,0,-.02),a(m(.62,.13,.3,.05),V(),0,.2,0),a(Be(.27,.05,I),V(),.02,-.06,0,0,0,-I/2),a(m(.17,.5,.17,.05),n,0,-.06,0),a(B(.13,8),V(),0,-.36,0)]],["B\xFAssola de ouro",n=>[a(S(.55,.55,.2,24),V(),0,.62,0,I/2),a(S(.45,.45,.22,24),ge,0,.62,.01,I/2),a(ae(.09,.36,4),"#c5351f",0,.79,.14),a(ae(.09,.36,4),pe,0,.45,.14,0,0,I),a(S(.06,.06,.06,10),V(),0,.62,.15,I/2),a(Be(.13,.04),V(),0,1.26,0)]]],vt=(n,e,t,i=.08)=>[-1,1].flatMap(s=>[a(B(i*1.5,8),"#fff",s*n,e,t),a(B(i,8),pe,s*n,e,t+i*1)]),Bs=[["Nenhum",()=>null],["Papagaio",n=>["o",be(a(m(.42,.62,.42,.18),n,0,.32,0),a(m(.42,.4,.42,.16),n,0,.78,.02),a(ae(.13,.26,6),"#e8b12e",0,.74,.3,1.9),...vt(.15,.84,.17,.05),...[-1,1].map(e=>a(m(.1,.5,.34,.05),"#2476a0",e*.25,.34,-.04,.2)),a(m(.2,.6,.1,.04),"#c5351f",0,-.05,-.25,.35))]],["Macaco",n=>["o",be(a(m(.46,.5,.4,.16),"#6b3a1c",0,.25,0),a(m(.56,.46,.46,.18),"#6b3a1c",0,.7,.02),a(m(.4,.3,.1,.08),"#e3ab78",0,.66,.24),...vt(.1,.74,.28,.035),...[-1,1].map(e=>a(B(.13,8),"#e3ab78",e*.32,.74,0)),a(m(.58,.14,.5,.06),n,0,.9,0),a(Be(.28,.05,I*1.3),"#6b3a1c",0,.2,-.38,0,I/2))]],["Caranguejo",n=>["c",be(a(B(.42,12),n,0,.36,0),...[-1,1].flatMap(e=>[a(S(.03,.03,.3,6),n,e*.15,.76,.15),a(B(.08,8),pe,e*.15,.93,.15),a(m(.12,.4,.12,.05),n,e*.5,.45,.25,0,0,e*-.8),a(B(.2,8),n,e*.72,.66,.3),a(ae(.12,.3,4),n,e*.72,.9,.3),...[-.2,0,.2].map(t=>a(m(.36,.07,.07,.02),n,e*.5,.16,t,0,0,e*-.6))]))]],["Polvo",n=>["c",be(a(B(.46,12),n,0,.72,0),...vt(.17,.74,.38,.06),...Array.from({length:8},(e,t)=>a(S(.12,.05,.55,8),n,Math.sin(t*I/4)*.38,.22,Math.cos(t*I/4)*.38,Math.cos(t*I/4)*-.8,0,Math.sin(t*I/4)*.8)))]],["Gato do por\xE3o",n=>["c",be(a(m(.5,.48,.85,.16),n,0,.45,-.1),a(m(.56,.5,.5,.16),n,0,.85,.4),...[-1,1].flatMap(e=>[a(ae(.13,.26,4),n,e*.18,1.18,.4),...[-.35,.2].map(t=>a(m(.15,.3,.15,.05),n,e*.15,.14,t))]),...vt(.13,.9,.62,.045),a(S(.06,.05,.7,8),n,0,.85,-.55,-.4),a(m(.12,.08,.06,.03),"#ef9db2",0,.78,.66))]],["Fantasminha",n=>["v",be(a(B(.45,12),Ae("#dff6ff",{transparent:!0,opacity:.82,emissive:"#6fb8d6",emissiveIntensity:.35}),0,.6,0),a(S(.45,.38,.55,12),Ae("#dff6ff",{transparent:!0,opacity:.82,emissive:"#6fb8d6",emissiveIntensity:.35}),0,.3,0),...[-1,1].map(e=>a(B(.09,8),pe,e*.16,.62,.4)),a(B(.07,8),pe,0,.44,.42),a(m(.7,.14,.7,.05),n,0,.95,0))]],["Ba\xFA mordedor",n=>["c",be(a(m(.95,.45,.7,.06),He,0,.25,0),Ne(be(a(S(.35,.35,.95,14),He,0,.05,.3,0,0,I/2),...[-.36,.36].map(e=>a(m(.1,.45,.74,.03),V(),e,.12,.3)),...vt(.2,.3,.62,.06),...[-3,-1,1,3].map(e=>a(ae(.06,.16,4),"#fff",e*.11,-.05,.62,I))),0,.62,-.3,-.45),...[-2,0,2].map(e=>a(ae(.06,.16,4),"#fff",e*.14,.54,.3)),a(m(.3,.06,.45,.03),"#d6455a",0,.48,.35,.2))]],["Tubar\xE3ozinho",n=>["v",Ne(be(a(B(.38,12),"#6f93a8",0,.5,.1),a(ae(.36,.9,10),"#6f93a8",0,.5,-.45,-I/2),a(ae(.16,.4,4),"#6f93a8",0,.92,0,-.3),a(ae(.2,.4,4),"#6f93a8",0,.62,-.9,-.5),...vt(.22,.6,.36,.045),...[-2,-1,0,1,2].map(e=>a(ae(.045,.1,4),"#fff",e*.08,.36,.42,I)),a(m(.5,.1,.3,.04),n,0,.5,-.2)),0,0,0,0,.4)]],["Coruja navegadora",n=>["o",be(a(m(.52,.7,.44,.2),"#8a6a44",0,.4,0),a(m(.36,.4,.1,.08),ge,0,.3,.2),...[-1,1].flatMap(e=>[a(S(.15,.15,.08,12),ge,e*.14,.6,.22,I/2),a(B(.07,8),pe,e*.14,.6,.27),a(ae(.09,.2,4),"#8a6a44",e*.18,.82,0)]),a(ae(.06,.14,4),"#e8b12e",0,.5,.28,1.7),a(m(.56,.1,.48,.04),n,0,.76,0))]],["Arara",n=>["o",be(a(m(.46,.8,.46,.2),"#cf2a1e",0,.4,0),a(m(.46,.46,.48,.2),"#cf2a1e",0,.95,.03),a(m(.3,.3,.1,.08),"#fff6df",0,.97,.24),a(ae(.14,.34,8),"#1d1519",0,.88,.36,2.2),...vt(.16,1.03,.24,.045),...[-1,1].flatMap(e=>[a(m(.12,.42,.42,.06),"#f0b92e",e*.27,.55,-.06,.2),a(m(.12,.5,.36,.06),"#2464b4",e*.28,.22,-.14,.25)]),a(m(.22,.95,.1,.04),"#cf2a1e",0,-.35,-.28,.22),a(m(.12,1.1,.08,.03),"#2464b4",.1,-.42,-.32,.22))]],["Polvo dourado",n=>["c",be(a(B(.48,14),V(),0,.74,0),...vt(.17,.76,.4,.06),...Array.from({length:8},(e,t)=>a(S(.12,.05,.55,8),V(),Math.sin(t*I/4)*.38,.22,Math.cos(t*I/4)*.38,Math.cos(t*I/4)*-.8,0,Math.sin(t*I/4)*.8)),a(S(.26,.24,.16,10),n,0,1.22,0),...[0,1,2,3,4].map(e=>a(ae(.07,.18,4),n,Math.sin(e*1.257)*.2,1.36,Math.cos(e*1.257)*.2)))]]],fc=[["De p\xE9"],["M\xE3o na cintura"],["Bra\xE7os erguidos"],["Aceno"],["Pronto para a luta"],["Capit\xE3o"],["Punho erguido"]],Ku=[["Fino"],["M\xE9dio"],["Forte"]],dt=(n,e=.9)=>Ae(n,{emissive:n,emissiveIntensity:e}),Ln=(n,e=.45)=>Ae(n,{transparent:!0,opacity:e,roughness:.15}),Ze=(n,e)=>Array.from({length:n},(t,i)=>e(i,i/n*I*2)),Te=n=>[-1,1].flatMap(n),Fn=()=>pt("bone",()=>new vi(.8,18,10,0,I*2,0,I/2)),zs=()=>pt("gema",()=>new Rs(.2)),ju=()=>Gt("cor",.05,n=>{n.moveTo(0,-.24),n.bezierCurveTo(-.42,.04,-.2,.32,0,.12),n.bezierCurveTo(.2,.32,.42,.04,0,-.24)}),Qu=()=>Gt("concha",.08,n=>{n.moveTo(0,-.2),n.quadraticCurveTo(.4,.1,.2,.3),n.quadraticCurveTo(0,.4,-.2,.3),n.quadraticCurveTo(-.4,.1,0,-.2)}),pc=(n,e,t,i,s)=>Ze(e,(r,o)=>a(ae(.13,s,4),n,Math.sin(o)*t,i,Math.cos(o)*t)),zu=(n,e)=>Ne(be(a(Fn(),n,0,.36,0),a(S(.8,.8,.12,20),n,0,.38,0),a(m(1.05,.09,.62,.04),n,0,.38,.98,.12),a(B(.08,8),n,0,1.14,0)),0,0,0,0,e?I:0),ku=n=>[a(Fn(),n,0,.36,0),a(S(.84,.84,.3,20),n,0,.44,0),...Ze(16,(e,t)=>a(m(.1,.28,.06,.03),n,Math.sin(t)*.85,.44,Math.cos(t)*.85,0,t))];Rr.push(["Bon\xE9",n=>[zu(n),dn(.86,.7)],1],["Bon\xE9 para tr\xE1s",n=>[zu(n,1)],1],["Touca de l\xE3",n=>ku(n),1],["Touca com pompom",n=>[...ku(n),a(B(.26,12),ge,0,1.28,0)],1],["Bandana na testa",n=>[a(m(1.46,.22,1.38,.08),n,0,.36,0),a(m(.16,.62,.08,.04),n,.3,.08,-.8,.3,0,.25),a(m(.16,.52,.08,.04),n,.12,.1,-.82,.3,0,-.12)]],["Bandana de n\xF3s",n=>[a(pt("lenco",()=>new Hi(1.52,.52,1.46,5,.24)),n,0,.55,0),...Te(e=>[-1,1].map(t=>a(B(.17,8),n,e*.66,.62,t*.62)))],1],["Chap\xE9u-coco",n=>[a(S(1.02,1.02,.09,22),n,0,.52,0),a(Fn(),n,0,.52,0),a(S(.8,.8,.13,20),pe,0,.62,0)],1],["Chap\xE9u de palha",n=>[a(S(1.3,1.36,.1,24),"#e2bf6a",0,.52,0),a(Fn(),"#e2bf6a",0,.54,0),a(S(.82,.82,.17,20),n,0,.64,0)],1],["Chap\xE9u de detetive",n=>[a(S(1.05,1.12,.08,22),n,0,.54,0),a(S(.6,.72,.58,18),n,0,.86,0),a(m(.2,.12,.8,.06),n,0,1.16,0),a(S(.735,.745,.14,18),pe,0,.66,0)],1],["Quepe de almirante",n=>[a(S(.95,.76,.34,20),ge,0,.78,0),a(S(.77,.77,.22,20),n,0,.54,0),a(m(1,.08,.5,.04),pe,0,.46,.86,.25),a(S(.17,.17,.08,12),V(),0,.76,.86,I/2-.3)],1],["Fez",n=>[a(S(.52,.66,.7,18),n,0,.84,0),a(S(.03,.03,.4,6),V(),.3,1.22,0,0,0,1.3),a(S(.07,.04,.36,8),V(),.52,1.02,0)],1],["Chap\xE9u de festa",n=>[a(ae(.52,1.15,16),n,0,1.12,0),a(B(.16,10),V(),0,1.7,0),...Ze(9,(e,t)=>a(B(.07,6),["#e8b12e","#2476a0","#ef9db2"][e%3],Math.sin(t)*(.44-e%3*.1),.75+e%3*.24,Math.cos(t)*(.44-e%3*.1)))],1],["Fones de ouvido",n=>[a(Be(.86,.08,I),pe,0,.12,0),...Te(e=>[a(S(.32,.32,.2,16),n,e*.86,.02,0,0,0,I/2),a(S(.2,.2,.24,14),V(),e*.88,.02,0,0,0,I/2)])]],["Aur\xE9ola",n=>[a(Be(.52,.08),dt("#ffd96a",.8),0,1.35,0,I/2)]],["Chap\xE9u de mago",n=>[a(S(1.2,1.26,.09,22),n,0,.54,0),a(ae(.74,1,16),n,0,1.06,0),a(ae(.3,.62,12),n,.1,1.66,-.04,0,0,-.35),a(S(.74,.76,.14,18),V(),0,.64,0)],1],["Abacaxi",n=>[a(S(.5,.68,.86,14),"#e8b12e",0,.94,0),...[0,1,2].flatMap(e=>Ze(9,(t,i)=>a(B(.07,6),"#b87a1c",Math.sin(i+e*.35)*(.68-e*.06),.68+e*.25,Math.cos(i+e*.35)*(.68-e*.06)))),...Ze(8,(e,t)=>a(ae(.13,.72,4),"#3a8a4a",Math.sin(t)*.22,1.6,Math.cos(t)*.22,Math.cos(t)*.5,0,-Math.sin(t)*.5))],1],["Elmo de cavaleiro",n=>[a(B(.82,18),Re(),0,.5,0),a(m(1.5,.2,1.46,.08),Re(),0,.3,0),a(m(.12,.5,.12,.04),Re(),0,.02,.72),...[0,1,2,3,4].map(e=>a(m(.2,.5,.34,.08),n,0,1.42-Math.abs(e-1.5)*.1,.42-e*.26))],1],["Louros da vit\xF3ria",n=>Te(e=>[0,1,2,3,4,5].map(t=>{let i=.35+t*.42;return a(B(.15,8),t%3===2?V():"#4a9c55",e*Math.sin(i)*.8,.44+t*.035,Math.cos(i)*.76)}))],["Coroa de ossos",n=>[a(S(.74,.74,.2,18),ge,0,.58,0),...pc(Ae(ge),9,.7,.92,.55),Ne(ni(0,0,1.1),0,.66,.76)],1],["Gaivota no ninho",n=>[a(Be(.5,.18),"#8a5a34",0,.72,0,I/2),a(B(.4,12),"#f6f1e4",0,.95,0),a(B(.25,10),"#f6f1e4",0,1.38,.2),a(ae(.08,.26,6),"#e2742a",0,1.36,.5,I/2),...Te(e=>[a(B(.045,6),pe,e*.1,1.44,.4),a(m(.12,.26,.56,.06),"#a9b2bb",e*.38,.98,-.06)])],1],["Orelhas de gato",n=>[a(Be(.8,.05,I),pe,0,.2,0),...Te(e=>[a(ae(.28,.5,4),n,e*.46,.98,0,0,0,e*-.3),a(ae(.16,.32,4),"#ef9db2",e*.45,.95,.1,0,0,e*-.3)])]]);lo.push(["Tran\xE7a \xFAnica",n=>[a(m(1.42,.42,1.34,.16),n,0,.5,-.03),a(m(1.4,.75,.3,.12),n,0,.18,-.54),...[0,1,2,3,4,5].map(e=>a(B(.24-e*.018,10),n,(e%2-.5)*.06,.05-e*.3,-.84-e*.02)),a(S(.14,.14,.12,10),"#c5351f",0,-1.68,-.96)]],["Topete",n=>[a(m(1.4,.36,1.3,.14),n,0,.48,-.05),a(m(1.38,.6,.28,.1),n,0,.22,-.54),...[0,1,2].map(e=>a(S(.34-e*.04,.34-e*.04,1.1-e*.16,14),n,0,.76+e*.1,.42-e*.22,0,0,I/2))]],["Chanel",n=>[a(m(1.44,.42,1.36,.17),n,0,.5,-.02),a(m(1.2,.26,.2,.08),n,0,.4,.6),a(m(1.48,1.05,.38,.16),n,0,.06,-.54),...Te(e=>[a(m(.24,1.05,.92,.11),n,e*.71,.04,-.1)])]],["Mullet",n=>[a(m(1.4,.42,1.32,.15),n,0,.52,-.03),...[-2,-1,0,1,2].map(e=>a(ae(.16,.4,5),n,e*.24,.72,.42,.5)),a(m(1.3,1.3,.36,.16),n,0,-.18,-.62),...[-1,0,1].map(e=>a(ae(.24,.46,5),n,e*.4,-.95,-.64,I))]],["Lateral raspada",n=>[a(m(.9,.4,1.36,.16),n,-.22,.62,-.02),a(m(.3,.85,.7,.12),n,-.72,.2,.06),a(m(.8,1.05,.3,.12),n,-.26,.1,-.56),a(m(1.36,.5,1.22,.1),Ae("#"+n.color.getHexString(),{transparent:!0,opacity:.35}),0,.36,-.02)]],["Maria-chiquinha",n=>[a(m(1.42,.42,1.34,.16),n,0,.5,-.03),a(m(1.4,.6,.28,.1),n,0,.22,-.54),...Te(e=>[a(B(.38,12),n,e*.94,.62,-.1),a(S(.15,.15,.12,10),"#ef9db2",e*.72,.56,-.1,0,0,I/2)])]],["Ondas do mar",n=>[a(m(1.42,.42,1.34,.18),n,0,.52,-.03),...[0,1,2,3,4].flatMap(e=>Ze(7,t=>{let i=1.15+(t+.5)/7*(I*2-2.3)+e%2*.14;return a(B(.28,8),n,Math.sin(i)*(.72+e%2*.07),.34-e*.36,Math.cos(i)*.66)})),a(Qu(),"#ef9db2",.62,.56,.42,0,.8)]]);Ju.push(...["Piscadinha","Sonolento","Azul do mar","Olhos de gato","Estrelas","Cora\xE7\xF5es","Nocauteado","Um de cada cor","Chor\xE3o","Desconfiado"].map(n=>[n]));$u.push(...["Beijo","Dentinho faltando","Vampiro","Nervosa","Assobio","Sorriso maroto","Moeda nos dentes","Batom"].map(n=>[n]));co.push(["Costeletas",n=>Te(e=>[a(m(.12,.72,.42,.06),n,e*.64,-.14,.2),a(m(.12,.26,.5,.06),n,e*.62,-.42,.34)])],["Barba bifurcada",n=>[a(m(1.32,.42,.62,.15),n,0,-.52,.3),...Te(e=>[a(ae(.24,.85,8),n,e*.24,-1,.44,I,0,e*-.12),a(S(.1,.1,.1,8),V(),e*.29,-1.18,.45),a(m(.34,.13,.12,.05),n,e*.17,-.2,.64,0,0,e*-.2)])]],["Barba de capit\xE3o branca",n=>[a(m(1.38,.62,.72,.2),ge,0,-.6,.28),a(m(.9,.5,.42,.18),ge,0,-.98,.42),...Te(e=>[a(m(.42,.18,.16,.07),ge,e*.2,-.19,.65,0,0,e*-.16)])]],["Barba com contas",n=>[a(m(1.3,.5,.62,.16),n,0,-.55,.3),...[-2,-1,0,1,2].flatMap(e=>[a(S(.09,.06,.7-Math.abs(e)*.1,8),n,e*.2,-1,.5),a(B(.09,8),["#c5351f","#eeb02c","#1f8f84"][(e+2)%3],e*.2,-1.02,.55)])]],["Bigod\xE3o",n=>Te(e=>[a(B(.2,10),n,e*.16,-.22,.66),a(B(.16,10),n,e*.36,-.26,.62),a(B(.1,8),n,e*.52,-.2,.58)])]);ho.push(["\xD3culos de aviador",()=>[...Te(n=>[a(Be(.24,.06),Ye,n*.29,.1,.66),a(S(.22,.22,.05,16),Ln("#8fc4d8",.55),n*.29,.1,.66,I/2)]),a(m(1.36,.14,1.28,.05),Ye,0,.12,-.04)]],["\xD3culos de cora\xE7\xE3o",()=>Te(n=>[Ne(be(a(ju(),"#d6336c")),n*.29,.08,.64),a(m(.05,.06,.8,.02),"#d6336c",n*.66,.14,.28)]).concat(a(m(.14,.06,.06,.02),"#d6336c",0,.12,.67))],["Sardas",()=>Te(n=>[[.2,-.08],[.32,-.12],[.42,-.06]].map(([e,t])=>a(B(.028,6),"#9a5a34",n*e,t,.635)))],["Curativo",()=>[a(m(.42,.15,.05,.03),"#e9c79c",.32,-.12,.64,0,0,.35),a(m(.14,.15,.06,.02),"#d9ab78",.32,-.12,.65,0,0,.35)]],["M\xE1scara de baile",()=>[a(m(1.12,.34,.1,.12),"#663a94",0,.1,.63),...Te(n=>[a(S(.13,.13,.03,14),ge,n*.29,.1,.68,I/2),a(B(.06,8),pe,n*.29,.1,.7),a(ae(.12,.36,4),V(),n*.6,.34,.58,0,0,n*-.5)]),a(B(.08,8),"#c5351f",0,.24,.69)]],["Nariz de palha\xE7o",()=>[a(B(.17,12),"#d2281c",0,-.06,.78)]],["L\xE1grima de ouro",()=>[a(B(.065,8),V(),.3,-.13,.64),a(ae(.05,.14,8),V(),.3,-.04,.64)]]);var Gu=(n=Re())=>a(m(.06,1.5,.05,.02),n,0,.02,.5);ro.push(["Camiseta",(n,e)=>({t:["liso",n],mg:["liso",n],curta:1,p:[a(m(1.72,.12,.97,.04),n,0,-.8,0)]})],["Camiseta da Elite",(n,e)=>({t:["liso",n],mg:["liso",n],curta:1,fr:(t,i,s)=>{t.save(),t.translate(i/2,s*.44),t.fillStyle="#17181f",t.beginPath(),t.arc(0,8,72,0,7),t.fill(),t.strokeStyle="#eeb02c",t.lineWidth=8,t.stroke(),t.fillStyle="#f3e7c8",t.beginPath(),t.arc(0,-8,44,0,7),t.fill(),t.fillRect(-24,20,48,32),t.fillStyle="#17181f";for(let r of[-1,1])t.beginPath(),t.arc(r*17,-6,12,0,7),t.fill();t.fillRect(-9,34,5,18),t.fillRect(5,34,5,18),t.restore()},p:[]})],["Moletom com capuz",(n,e)=>({t:["liso",n],mg:["liso",n],pu:n,p:[a(m(1.35,.42,.5,.18),n,0,.95,-.42),a(m(1.05,.5,.12,.08),n,0,-.4,.5),...Te(t=>[a(S(.03,.03,.5,6),ge,t*.18,.55,.53)]),a(m(1.78,.18,1.02,.07),n,0,-.78,0)]})],["Jaqueta de aviador",(n,e)=>({t:["liso",ge],ld:n,mg:["liso",n],pu:Ye,p:[...xi(n,ge),...Ze(12,(t,i)=>a(B(.17,8),ge,Math.sin(i)*.66,.92,Math.cos(i)*.46)),a(m(1.8,.2,1.04,.07),Ye,0,-.76,0),Gu()]})],["Quimono",(n,e)=>({t:["liso",n],mg:["liso",n],pu:e,p:[a(m(.2,1.2,.08,.03),e,.24,.42,.5,0,0,-.42),a(m(.2,1.2,.08,.03),e,-.24,.42,.52,0,0,.42),a(m(1.82,.42,1.08,.08),e,0,-.55,0),...xn(n,e,.8,.08)]})],["Uniforme de crupi\xEA",(n,e)=>({t:["liso",ge],mg:["liso",ge],pu:pe,p:[...Te(t=>[a(m(.58,1.5,.1,.04),pe,t*.58,-.02,.48)]),a(m(1.76,1.5,.1,.04),pe,0,-.02,-.48),...On(0,3),Ne(dn(0,0,Ae("#c5351f")),.55,.3,.55,0,0,I,.6),...Pt(pe)]})],["Farda de almirante",(n,e)=>({t:["liso",n],mg:["liso",n],pu:V(),p:[...cc(),...ti(n,.24),...On(-.26),...On(.26),a(m(.3,1.95,.08,.04),e,0,.05,.5,0,0,.72),...[-.5,-.3,-.1].map((t,i)=>a(S(.1,.1,.05,10),["#c5351f","#eeb02c","#2476a0"][i],t-.1,.36,.55,I/2)),...Pt(ge)]})],["Colete salva-vidas",(n,e)=>({t:["lis",e,e],mg:["lis",e,e],p:[...Te(t=>[0,1,2].map(i=>a(m(.66,.42,.3,.13),n,t*.42,.5-i*.44,.5))),...[0,1,2].map(t=>a(m(1.6,.42,.26,.12),n,0,.5-t*.44,-.5)),a(m(1.86,.12,1.3,.04),pe,0,-.2,.06)]})],["Poncho",(n,e)=>({t:["liso",e],mg:["liso",e],p:[a(S(.6,1.22,1.1,18),n,0,.42,0),a(S(1.17,1.24,.14,18),e,0,-.06,0),a(S(.62,.7,.18,18),e,0,.92,0)]})],["Esqueleto maldito",(n,e)=>({t:["liso","#17181f"],mg:["liso","#17181f"],p:[a(m(.16,1.5,.1,.05),ge,0,.02,.5),...[0,1,2,3].flatMap(t=>Te(i=>[a(m(.56-t*.06,.13,.1,.05),ge,i*.38,.6-t*.28,.5,0,0,i*.16)])),a(m(.9,.26,.12,.1),ge,0,-.72,.5)]})],["Armadura de ouro",(n,e)=>({t:["malha",n],mg:["malha",n],pu:V(),p:[a(m(1.5,1.1,.22,.16),V(),0,.28,.46),a(m(1.5,1.1,.16,.1),V(),0,.28,-.48),...Te(t=>[a(B(.54,14),V(),t*1.15,.72,0),a(ae(.16,.4,6),V(),t*1.35,1.2,0,0,0,t*-.5)]),a(B(.17,10),"#c5351f",0,.36,.6),...Pt(e)]})],["Traje de mergulho",(n,e)=>({t:["liso",pe],mg:["liso",pe],pu:n,p:[a(m(.3,1.7,.06,.02),n,-.6,0,.48),a(m(.3,1.7,.06,.02),n,.6,0,.48),Gu(),...Pt(n,Re())]})],["Su\xE9ter de tran\xE7as",(n,e)=>({t:["liso",n],mg:["liso",n],pu:n,p:[...[-.45,0,.45].flatMap(t=>[0,1,2,3,4].map(i=>a(B(.13,8),n,t+(i%2-.5)*.08,.6-i*.28,.47))),a(S(.52,.58,.26,18),n,0,.96,0),a(m(1.8,.22,1.04,.08),n,0,-.76,0)]})],["Smoking dourado",(n,e)=>({t:["liso",ge],mg:["liso",V()],pu:pe,p:[...xi(V(),Ae(pe)),...xn(V(),null,.5,.04),...Te(t=>[a(ae(.16,.3,4),pe,t*.2,.74,.55,0,0,t*I/2)]),...On(0,3,Ae(pe))]})]);ao.push(["Cal\xE7a larga de marujo",{larga:1}],["Bermuda florida",{curta:1,tec:"flor"}],["Cal\xE7a xadrez",{tec:"xad"}],["Cal\xE7a de naipes",{tec:"naipe"}],["Cal\xE7a camuflada",{tec:"camu"}],["Cal\xE7a de escamas",{tec:"esc"}],["Cal\xE7a cargo",{cargo:1}],["Armadura de pernas",{placa:1}],["Cal\xE7a com correntes",{corr:1}],["Pernas de esqueleto",{osso:1}]);var Rn=(n,e=.36,t=1.2)=>a(m(.9,e,t,.14),n,0,e/2,.13);oo.push(["T\xEAnis",(n,e)=>[Rn(e,.42),a(m(.96,.14,1.28,.05),"#fffaf0",0,.07,.14),...[0,1,2].map(t=>a(m(.4,.05,.07,.02),"#fffaf0",0,.42-t*.02,.3+t*.14)),a(m(.86,.3,.86,.1),e,0,.5,-.02)]],["T\xEAnis de cano alto",(n,e)=>[Rn(e,.42),a(m(.96,.14,1.28,.05),"#fffaf0",0,.07,.14),a(m(.9,.72,.92,.12),e,0,.7,0),a(S(.16,.16,.06,12),"#fffaf0",.46,.72,0,0,0,I/2)]],["Chinelo",(n,e)=>[a(m(.92,.12,1.28,.06),e,0,.06,.13),a(m(.78,.26,1.08,.12),n,0,.25,.13),...Te(t=>[a(m(.1,.1,.6,.04),e,t*.2,.4,.4,0,t*.4)])]],["Galocha",(n,e)=>[Rn(e,.42),a(m(.92,1.1,.96,.14),e,0,.6,0),a(m(1,.14,1.04,.06),ge,0,1.14,0)]],["Bota de cavaleiro",(n,e)=>[Rn(Re(),.4),a(m(.92,1,.96,.12),Re(),0,.62,0),a(m(.98,.12,1.02,.04),V(),0,1.12,0),...[0,1,2].map(t=>a(m(.94,.05,.3,.02),pe,0,.42,.25+t*.18))]],["Pata de monstro",(n,e)=>[a(m(1,.46,1.2,.2),e,0,.24,.13),...[-.3,0,.3].flatMap(t=>[a(B(.2,8),e,t,.2,.72),a(ae(.08,.22,6),ge,t,.16,.94,I/2)])]],["Nadadeira",(n,e)=>[a(m(.86,.32,.9,.12),e,0,.2,0),a(m(1.05,.1,1.1,.04),e,0,.08,.75),...[-.3,0,.3].map(t=>a(m(.07,.07,1,.03),e,t,.15,.75))]],["Patins",(n,e)=>[Rn(e,.4),a(m(.9,.7,.94,.12),e,0,.62,0),...[-.3,.1,.5].map(t=>a(S(.15,.15,.16,12),"#fffaf0",0,.06,t,0,0,I/2))]],["Bota com asas",(n,e)=>[Rn(e,.4),a(m(.9,.8,.94,.12),e,0,.62,0),...Te(t=>[0,1,2].map(i=>a(m(.08,.18,.5-i*.1,.05),"#fffaf0",t*.5,.9-i*.18,-.24-i*.04,.5)))]],["Bota do tesouro",(n,e)=>[Rn(V(),.4),a(m(.92,.9,.96,.12),e,0,.62,0),a(m(1.02,.18,1.06,.06),V(),0,1.04,0),a(B(.14,8),"#c5351f",0,.62,.5)]]);var Vu=(n,e,t,i,s,r)=>a(m(.34,1.1,.1,.08),n,e,t,i,0,0,s*r);uo.push(["Mochila escolar",n=>[a(m(1.15,1.4,.56,.2),n,0,0,-.78),a(m(.8,.55,.24,.1),n,0,-.3,-1.12),a(m(.5,.06,.08,.02),V(),0,-.1,-1.25),...Te(e=>[a(m(.18,1.2,.1,.04),n,e*.52,.32,.5)])]],["Asas de anjo",n=>Te(e=>[0,1,2,3,4].map(t=>Vu("#fffaf0",e*(.45+t*.32),.75-t*.13,-.64-t*.02,e,-.5-t*.16)))],["Asas de morcego",n=>Te(e=>[Ne(be(a(Gt("mor",.08,t=>{t.moveTo(0,.4),t.lineTo(1.1,1.3),t.lineTo(2.1,.5),t.quadraticCurveTo(1.6,.4,1.5,-.3),t.quadraticCurveTo(1.1,.1,.85,-.6),t.quadraticCurveTo(.5,-.1,0,-.5)}),n)),e*.12,.2,-.62,0,e>0?-.25:I+.25,0)])],["Asas de papagaio",n=>Te(e=>[0,1,2,3,4].map(t=>Vu(["#cf2a1e","#cf2a1e","#f0b92e","#2464b4","#2464b4"][t],e*(.45+t*.3),.7-t*.15,-.64-t*.02,e,-.4-t*.16)))],["Prancha de surfe",n=>[(()=>{let e=a(B(.62,16),n,.1,.5,-.75,0,0,.3);return e.scale.set(1,2.6,.16),e})(),a(m(.07,2.8,.24,.02),ge,.1,.5,-.75,0,0,.3)]],["Viol\xE3o",n=>[Ne(be(a(S(.56,.56,.26,20),"#c9862f",0,-.45,0,I/2),a(S(.42,.42,.26,20),"#c9862f",0,.2,0,I/2),a(S(.17,.17,.28,14),pe,0,0,0,I/2),a(m(.16,1.5,.12,.04),Ye,0,1.1,0),a(m(.32,.36,.12,.04),n,0,1.95,0)),0,.1,-.72,0,0,-.6)]],["Tanque de mergulho",n=>[...Te(e=>[a(S(.28,.28,1.3,14),n,e*.32,0,-.8),a(B(.28,12),n,e*.32,.65,-.8),a(S(.08,.08,.2,8),Re(),e*.32,.98,-.8)]),a(m(1.3,.14,.66,.04),pe,0,.2,-.76)]],["Gaiola do papagaio",n=>[a(S(.6,.6,.1,16),V(),0,-.55,-1.1),...Ze(10,(e,t)=>a(S(.03,.03,1.2,6),V(),Math.sin(t)*.56,.05,-1.1+Math.cos(t)*.56)),a(ae(.62,.4,16),V(),0,.84,-1.1),a(B(.26,10),n,0,-.1,-1.1),a(B(.17,8),n,0,.24,-1)]],["Rede de pesca",n=>[a(S(.06,.06,3,8),He,.2,.4,-.68,0,0,-.4),a(Be(.5,.05),Re(),.95,2.05,-.68),a(ae(.46,.8,10),Ln("#efe4cb",.55),1.15,1.75,-.72,I,0,-.4)]],["Escudo do navio",n=>[a(S(.95,.95,.16,24),n,0,.05,-.66,I/2),a(Be(.92,.09),V(),0,.05,-.72),a(B(.24,10),V(),0,.05,-.78),...Ze(8,(e,t)=>a(B(.07,6),V(),Math.sin(t)*.66,.05+Math.cos(t)*.66,-.76))]],["Mochila a jato",n=>[...Te(e=>[a(S(.3,.34,1.2,14),n,e*.36,.05,-.82),a(ae(.3,.4,14),V(),e*.36,.84,-.82),a(ae(.24,.6,10),dt("#ff8a2a"),e*.36,-.86,-.82,I)]),a(m(.6,.5,.4,.08),Re(),0,.1,-.76)]],["Bandeira do Jolly",n=>[a(S(.06,.06,3.8,8),He,-.45,1.1,-.62),a(m(1.5,1,.06,.03),pe,-1.24,2.4,-.62),Ne(ni(0,0,1.6),-1.24,2.44,-.58,0,0,0,1.6)]]);var Hu=(n,e)=>[a(S(.26,.26,.62,14),n,0,.25,0),a(S(.1,.24,.24,14),n,0,.68,0),a(S(.09,.09,.24,10),n,0,.88,0),a(S(.1,.1,.1,10),"#9c6a3b",0,1.03,0),...e||[]];Fs.push(["Pistola antiga",n=>[a(m(.16,.5,.2,.06),He,0,.05,0,.2),a(S(.08,.1,1,12),Re(),0,.36,.46,I/2),a(m(.18,.18,.7,.05),He,0,.26,.3),a(S(.12,.12,.08,12),V(),0,.36,.95,I/2)]],["Garrafa com mensagem",n=>Hu(Ln("#8fd0b4",.5),[a(S(.11,.11,.5,8),"#ead6a3",0,.28,0,0,0,.2)])],["Garrafa de suco",n=>Hu(n,[a(S(.27,.27,.26,14),ge,0,.22,0)])],["Espada de fogo",n=>[a(m(.2,1.7,.08,.03),dt("#ff7a1f",.8),0,1.05,0),...[0,1,2,3].map(e=>a(ae(.12,.4,6),dt("#ffc23a"),(e%2-.5)*.22,.6+e*.38,0,0,0,(e%2-.5)*-.5)),a(m(.6,.13,.26,.05),V(),0,.2,0),a(m(.15,.45,.15,.05),n,0,0,0)]],["Espada de gelo",n=>[a(m(.22,1.7,.08,.03),Ae("#aee4f5",{transparent:!0,opacity:.85,roughness:.2}),0,1.05,0),a(ae(.14,.4,4),Ae("#d6f4fc"),0,2,0),a(m(.6,.13,.26,.05),Re(),0,.2,0),a(m(.15,.45,.15,.05),n,0,0,0)]],["Florete",n=>[a(S(.025,.045,2.1,8),Re(),0,1.25,0),a(pt("copo",()=>new vi(.28,14,8,0,I*2,I/2,I/2)),V(),0,.36,0),a(m(.12,.42,.12,.05),n,0,0,0)]],["Martelo de carpinteiro",n=>[a(S(.07,.07,1.3,8),He,0,.4,0),a(m(.8,.36,.4,.08),Re(),0,1.1,0),a(m(.1,.4,.44,.04),n,0,1.1,0)]],["Cetro real",n=>[a(S(.07,.07,1.6,10),V(),0,.5,0),a(B(.26,14),n,0,1.45,0),a(Be(.28,.05),V(),0,1.45,0),a(ae(.1,.24,4),V(),0,1.82,0)]],["Cajado do polvo",n=>[a(S(.08,.08,2.4,8),He,0,.5,0),a(B(.3,12),n,0,1.95,0),...Ze(6,(e,t)=>a(S(.09,.04,.5,8),n,Math.sin(t)*.24,1.62,Math.cos(t)*.24,Math.cos(t)*-.5,0,Math.sin(t)*.5)),...Te(e=>[a(B(.05,6),pe,e*.11,2,.27)])]],["Saco de moedas",n=>[a(B(.42,12),"#b58a52",0,.2,0),a(S(.16,.26,.24,10),"#b58a52",0,.62,0),a(S(.18,.18,.07,10),n,0,.56,0),...Ze(5,(e,t)=>a(S(.11,.11,.05,10),V(),Math.sin(t)*.12,.78,Math.cos(t)*.12,.5,t))]],["Baralho",n=>[0,1,2,3,4].map(e=>Ne(be(a(m(.5,.74,.03,.02),"#fffaf0"),Ne(dn(.02,0,Ae(e%2?"#c5351f":pe)),0,0,.02,0,0,e%2?I:0,.7)),(e-2)*.2,.62-Math.abs(e-2)*.05,e*.03,0,0,(2-e)*.2))],["Pilha de fichas",n=>[0,1,2,3,4,5].map(e=>a(S(.34,.34,.11,18),e%2?ge:n,(e%3-1)*.02,.12+e*.12,0))],["Coco com canudo",n=>[a(B(.4,14),"#6b3f22",0,.32,0),a(S(.3,.3,.06,16),"#fffaf0",0,.66,0),a(S(.035,.035,.6,6),n,.12,.9,0,0,0,-.25),a(ae(.3,.16,10),"#ef9db2",-.18,.88,0)]],["Coxa de peru",n=>[a(S(.08,.08,.7,8),ge,0,.2,0),...Te(e=>[a(B(.1,8),ge,e*.07,-.12,0)]),(()=>{let e=a(B(.36,14),"#b5662c",0,.82,0);return e.scale.y=1.3,e})()]],["Livro aberto",n=>[...Te(e=>[a(m(.62,.8,.08,.03),n,e*.31,.5,0,0,e*-.3),a(m(.56,.72,.1,.03),"#fffaf0",e*.29,.5,.04,0,e*-.3)])]],["Pena de escrever",n=>[a(S(.03,.02,1.2,6),ge,0,.6,0,0,0,.2),(()=>{let e=a(B(.2,12),n,-.13,1.02,0,0,0,.2);return e.scale.set(.8,2.6,.25),e})()]],["Microfone",n=>[a(S(.1,.07,.7,12),pe,0,.2,0),a(B(.24,14),Re(),0,.68,0),a(S(.13,.13,.08,12),n,0,.5,0)]],["Vela m\xE1gica",n=>[a(S(.14,.16,.8,12),ge,0,.35,0),a(ae(.12,.4,10),dt("#5fd0ff"),0,.98,0),a(S(.3,.24,.1,14),V(),0,-.06,0)]],["Bomba",n=>[a(B(.42,14),"#24252e",0,.36,0),a(S(.13,.13,.16,10),"#24252e",0,.8,0),a(S(.03,.03,.3,6),ge,.06,.98,0,0,0,-.4),a(B(.1,8),dt("#ffb52e"),.14,1.14,0)]],["Escudo redondo",n=>[a(S(.78,.78,.12,22),n,0,.25,.2,I/2),a(Be(.75,.08),Re(),0,.25,.24),a(B(.2,10),V(),0,.25,.3)]]);var Qa=(n,...e)=>["c",be(a(m(.52,.48,.86,.2),n,0,.46,-.1),a(m(.58,.52,.52,.18),n,0,.88,.4),...Te(t=>[-.35,.2].map(i=>a(m(.17,.32,.17,.06),n,t*.16,.15,i))),...vt(.14,.94,.64,.045),...e)];Bs.push(["Cachorro do cais",n=>Qa("#b5793f",...Te(e=>[a(m(.12,.4,.22,.06),"#7b4829",e*.33,.86,.36,0,0,e*.2)]),a(m(.3,.2,.22,.08),"#e3c08a",0,.76,.7),a(B(.07,8),pe,0,.84,.82),a(S(.06,.05,.45,8),"#b5793f",0,.78,-.6,-.7),a(m(.6,.1,.5,.04),n,0,.64,.26))],["Tartaruga",n=>["c",be(a(B(.52,14),n,0,.4,0),a(S(.55,.55,.1,18),"#c9a25a",0,.3,0),a(B(.22,12),"#7fae62",0,.48,.62),...vt(.09,.55,.78,.035),...Te(e=>[-.3,.3].map(t=>a(B(.15,8),"#7fae62",e*.42,.14,t))))]],["Pinguim",n=>["c",be(a(B(.42,14),"#23252f",0,.5,0),a(B(.33,14),"#fffaf0",0,.46,.13),a(B(.32,14),"#23252f",0,1.02,0),...vt(.12,1.08,.24,.045),a(ae(.09,.24,6),"#e2742a",0,1,.38,I/2),...Te(e=>[a(m(.1,.5,.26,.05),"#23252f",e*.42,.55,0,0,0,e*.3),a(m(.2,.08,.3,.04),"#e2742a",e*.17,.06,.16)]),a(S(.3,.32,.12,14),n,0,.8,0))]],["Drag\xE3ozinho",n=>["v",be(a(B(.36,12),n,0,.5,0),a(m(.46,.4,.5,.16),n,0,.95,.22),...vt(.13,1.03,.46,.045),...Te(e=>[a(ae(.07,.24,6),ge,e*.15,1.24,.12),a(Gt("asa",.05,t=>{t.moveTo(0,0),t.lineTo(.7,.5),t.lineTo(.6,-.1),t.lineTo(.3,-.05)}),n,e*.2,.55,-.2,0,e>0?-.3:I+.3)]),a(ae(.16,.7,8),n,0,.32,-.42,-2),a(ae(.09,.26,8),dt("#ff8a2a"),0,.86,.62,I/2))]],["Peixe no aqu\xE1rio",n=>["c",be(a(B(.5,18),Ln("#a9dcec",.35),0,.52,0),a(S(.3,.3,.08,16),V(),0,1,0),a(B(.17,10),"#e2742a",0,.5,.05),a(ae(.13,.22,4),"#e2742a",-.22,.5,.05,0,0,-I/2),a(B(.03,6),pe,.1,.55,.18),a(S(.36,.3,.12,14),n,0,.08,0))]],["Rato do por\xE3o",n=>["c",be(a(B(.34,12),"#8d8f98",0,.34,-.05),a(ae(.22,.44,10),"#8d8f98",0,.36,.38,I/2),a(B(.05,6),"#ef9db2",0,.36,.6),...vt(.1,.46,.36,.03),...Te(e=>[a(S(.15,.15,.05,12),"#ef9db2",e*.2,.66,.16,I/2)]),a(S(.03,.02,.7,6),"#ef9db2",0,.2,-.62,-1.2),a(m(.42,.08,.4,.03),n,0,.56,-.05))]],["Lagosta",n=>["c",be(a(m(.46,.36,.8,.16),n,0,.3,0),...[0,1,2].map(e=>a(m(.4-e*.07,.26,.22,.1),n,0,.28,-.5-e*.2)),...vt(.13,.56,.36,.045),...Te(e=>[a(S(.06,.06,.5,8),n,e*.38,.36,.42,1.1,0,e*-.5),a(B(.2,10),n,e*.55,.42,.72),a(ae(.09,.3,4),n,e*.55,.5,.96,1.2),a(S(.015,.015,.6,4),n,e*.14,.72,.5,.6,0,e*-.3)]))]],["Baiacu",n=>["v",be(a(B(.42,14),"#e8c25a",0,.55,0),a(B(.36,12),"#fffaf0",0,.46,.08),...Ze(14,(e,t)=>a(ae(.05,.2,5),"#c9862f",Math.sin(t)*.42,.62+(e%3-1)*.16,Math.cos(t)*.34-.08,Math.cos(t)*1.2,0,-Math.sin(t)*1.2)),...vt(.18,.68,.34,.05),a(ae(.2,.26,4),n,0,.55,-.5,-I/2))]],["Porquinho do tesouro",n=>Qa("#ef9db2",a(S(.14,.14,.12,12),"#d97f98",0,.82,.7,I/2),...Te(e=>[a(ae(.1,.2,4),"#ef9db2",e*.2,1.2,.36)]),a(m(.3,.05,.08,.02),pe,0,.71,-.1),a(S(.16,.16,.05,14),V(),0,.8,-.1,I/2),a(Be(.09,.03),"#ef9db2",0,.55,-.58))],["Raposa",n=>Qa("#d9692a",...Te(e=>[a(ae(.14,.32,4),"#d9692a",e*.18,1.26,.38)]),a(ae(.16,.32,8),"#fffaf0",0,.8,.76,I/2),a(B(.05,6),pe,0,.8,.92),a(B(.22,10),"#d9692a",0,.62,-.72),a(B(.14,8),"#fffaf0",0,.72,-.9),a(m(.62,.1,.52,.04),n,0,.64,.26))],["F\xEAnix",n=>["v",be(a(B(.34,12),dt("#ff6a1f",.45),0,.55,0),a(B(.24,12),dt("#ff8a2a",.45),0,1,.12),a(ae(.08,.22,6),"#eeb02c",0,.98,.4,I/2),...vt(.1,1.06,.28,.035),...Te(e=>[0,1,2].map(t=>a(m(.2,.7,.08,.05),dt(["#ff6a1f","#ffa62a","#ffd45a"][t],.45),e*(.42+t*.17),.66-t*.06,-.06,0,0,e*(-.6-t*.25)))),...[-1,0,1].map(e=>a(ae(.1,.8,6),dt("#ffb52e",.45),e*.14,.02,-.28,I+.4,0,e*.2)))]]);fc.push(["Dan\xE7a"],["Apontando o rumo"],["Rever\xEAncia"],["Corrida"],["Comemora\xE7\xE3o"]);Ku.push(["Barrigudo"],["Baixinho"],["Gigante"]);var Nt=(n,e=13,t=.055,i=.42)=>Ze(e,s=>{let r=(s/(e-1)-.5)*2.7;return a(B(t,8),n,Math.sin(r)*.56,.84-Math.cos(r)*i,.6)}),qt=(...n)=>Ne(be(...n),0,.3,.66),mc=[["Nada",()=>[]],["Corrente de ouro",n=>Nt(V(),15,.075)],["Corrente de prata",n=>Nt(Re(),15,.075)],["Colar de p\xE9rolas",n=>Nt(Ae("#fff6e8",{roughness:.25}),13,.085)],["Medalha da caveira",n=>[...Nt(V()),qt(a(S(.2,.2,.06,18),V(),0,0,0,I/2),ni(.05,0,.7))]],["Dente de tubar\xE3o",n=>[...Nt(Ae(Ye)),qt(a(ae(.13,.38,4),ge,0,-.05,0,I))]],["Concha",n=>[...Nt(n),qt(a(Qu(),"#ef9db2",0,0,0))]],["\xC2ncora",n=>[...Nt(Re()),qt(a(S(.035,.035,.36,8),Re()),a(m(.2,.05,.05,.02),Re(),0,.12,0),a(Be(.14,.035,I),Re(),0,-.08,0,0,0,I))]],["Espada de baralho",n=>[...Nt(V()),qt(dn(0,0,Ae(pe)))]],["Cora\xE7\xE3o de baralho",n=>[...Nt(V()),qt(a(ju(),"#c5351f",0,0,0))]],["Ficha de poker",n=>[...Nt(Re()),qt(a(S(.22,.22,.07,18),n,0,0,0,I/2),a(S(.12,.12,.09,16),ge,0,0,0,I/2))]],["Rubi",n=>[...Nt(V()),qt(a(zs(),Ae("#d2281c",{roughness:.15})),a(Be(.2,.04),V()))]],["Esmeralda",n=>[...Nt(V()),qt(a(zs(),Ae("#1f9f63",{roughness:.15})),a(Be(.2,.04),V()))]],["Chaves do ba\xFA",n=>[...Nt(Ae(Ye)),qt(...[-1,1].map(e=>Ne(be(a(Be(.08,.03),V(),0,.1,0),a(m(.05,.3,.05,.02),V(),0,-.1,0),a(m(.12,.05,.05,.01),V(),.05,-.22,0)),e*.07,0,0,0,0,e*.3)))]],["Gravata",n=>[a(m(.22,.18,.12,.05),n,0,.76,.6),a(m(.28,.95,.08,.05),n,0,.24,.62),a(ae(.2,.24,4),n,0,-.3,.62,I,I/4)]],["Gravata-borboleta",n=>[a(B(.09,8),n,0,.76,.64),...Te(e=>[a(ae(.19,.32,6),n,e*.2,.76,.62,0,0,e*I/2)])]],["Len\xE7o no pesco\xE7o",n=>Zu(n).map(e=>(e.position.z+=.12,e))],["Cachecol",n=>[a(S(.66,.72,.3,18),n,0,.96,.04),a(m(.34,1.15,.14,.06),n,.32,.32,.62,0,0,.06),...[0,1,2].map(e=>a(m(.07,.16,.08,.03),ge,.21+e*.1,-.3,.62))]],["Colar havaiano",n=>Ze(13,e=>{let t=(e/12-.5)*2.9;return a(B(.15,8),["#d6336c","#fff6df","#e8b12e"][e%3],Math.sin(t)*.6,.84-Math.cos(t)*.45,.58)})],["Medalha de Guerra",n=>[...Te(e=>[a(m(.14,.85,.06,.02),e>0?"#c5351f":"#2d4394",e*.18,.62,.6,0,0,e*-.4)]),qt(a(S(.24,.24,.07,20),V(),0,-.12,0,I/2),a(pt("estp",()=>Gt("est",.04,e=>Ze(10,(t,i)=>{let s=t%2?.07:.16;e[t?"lineTo":"moveTo"](Math.sin(i)*s,Math.cos(i)*s)}))),pe,0,-.12,.03))]]],Jg=[null,["#15161f",(n,e,t)=>so(n,e,t,1.35)],["#123f66",(n,e,t)=>{n.strokeStyle="#f3e7c8",n.lineWidth=16,n.lineCap="round",n.beginPath(),n.arc(e/2,48,14,0,7),n.moveTo(e/2,62),n.lineTo(e/2,204),n.moveTo(e/2-44,92),n.lineTo(e/2+44,92),n.moveTo(e/2-66,150),n.quadraticCurveTo(e/2-50,204,e/2,204),n.quadraticCurveTo(e/2+50,204,e/2+66,150),n.stroke()}],["#8c1f1a",(n,e,t)=>{n.lineCap="round";for(let i of[-1,1])n.strokeStyle="#f3e7c8",n.lineWidth=16,n.beginPath(),n.moveTo(e/2-i*72,52),n.lineTo(e/2+i*60,190),n.stroke(),n.strokeStyle="#ffcf5c",n.beginPath(),n.moveTo(e/2+i*70,154),n.lineTo(e/2+i*32,194),n.stroke()}],["#2f6b3d",(n,e,t)=>{n.fillStyle=n.strokeStyle="#f3e7c8",n.lineWidth=15,n.lineCap="round",n.beginPath(),n.arc(e/2,t/2,38,0,7),n.fill();for(let i=0;i<8;i++){let s=i*I/4;n.beginPath(),n.moveTo(e/2+Math.cos(s)*58,t/2+Math.sin(s)*58),n.lineTo(e/2+Math.cos(s)*88,t/2+Math.sin(s)*88),n.stroke()}}],["#042328",(n,e,t)=>{n.fillStyle="#ffcf5c",n.beginPath();for(let i=0;i<10;i++){let s=i*I/5,r=i%2?36:86;n[i?"lineTo":"moveTo"](e/2+Math.sin(s)*r,t/2-Math.cos(s)*r)}n.fill()}]],$g=["Nenhuma","Caveira","\xC2ncora","Espadas","Sol","Elite Pirata"].map(n=>[n]),Kg=n=>{let[e,t]=Jg[n],i=pt("pano",()=>{let r=new An(1.7,1.25,16,8),o=r.attributes.position;for(let l=0;l<o.count;l++)o.setZ(l,Math.sin((o.getX(l)+.85)*3)*.11);return r.computeVertexNormals(),r}),s=Ns("bnd"+n,(r,o,l)=>{r.fillStyle=e,r.fillRect(0,0,o,l),r.strokeStyle="#d6a13a",r.lineWidth=9,r.strokeRect(8,8,o-16,l-16),r.save(),t(r,o,l),r.restore()},{side:Xt});return be(a(S(.07,.08,5.3,10),He,0,2.65,0),a(B(.15,10),V(),0,5.38,0),a(i,s,.92,4.5,0),a(S(.34,.42,.2,14),He,0,.1,0))},rc=n=>[a(S(.26,.32,.14,16),n,0,.07,0),a(S(.07,.12,.36,10),n,0,.3,0),a(S(.46,.2,.62,18),n,0,.76,0),a(S(.49,.49,.07,18),n,0,1.07,0),...Te(e=>[a(Be(.2,.05),n,e*.5,.82,0)])],gc=[["Nenhum",()=>[]],["Ta\xE7a de bronze",()=>rc(Ae("#b5733a",{roughness:.6}))],["Ta\xE7a de prata",()=>rc(Re())],["Ta\xE7a de ouro",()=>rc(V())],["Caveira de ouro",()=>[a(B(.42,16),V(),0,.72,0),a(m(.42,.3,.4,.1),V(),0,.32,.08),...Te(n=>[a(B(.12,10),pe,n*.16,.7,.34)]),...[-1,0,1].map(n=>a(m(.03,.16,.04,.01),pe,n*.11,.26,.28))]],["Ficha de ouro",()=>[a(S(.5,.5,.14,24),V(),0,.56,0,I/2),...Ze(8,(n,e)=>a(m(.16,.12,.16,.02),"#c5351f",Math.sin(e)*.45,.56+Math.cos(e)*.45,0,0,0,-e)),Ne(dn(0,0,Ae(pe)),0,.56,.08)]],["Navio de ouro",()=>[a(m(1,.3,.36,.13),V(),0,.24,0),a(S(.03,.03,.95,8),He,0,.8,0),a(m(.6,.5,.06,.03),ge,0,.82,.05),a(ae(.12,.3,8),V(),.58,.36,0,0,0,-1)]],["\xC2ncora de ouro",()=>[a(S(.06,.06,.95,10),V(),0,.6,0),a(Be(.12,.04),V(),0,1.16,0),a(m(.46,.09,.09,.03),V(),0,.92,0),a(Be(.36,.07,I),V(),0,.48,0,0,0,I)]],["Espada na pedra",()=>[a(B(.42,8),"#8f948f",0,.2,0),a(m(.12,.8,.05,.02),Re(),0,.8,0),a(m(.42,.09,.12,.03),V(),0,1.16,0),a(m(.1,.26,.1,.03),"#c5351f",0,1.32,0)]],["Estrela da temporada",()=>[a(S(.06,.1,.3,8),V(),0,.15,0),Ne(be(a(Gt("estg",.12,n=>Ze(10,(e,t)=>{let i=e%2?.24:.54;n[e?"lineTo":"moveTo"](Math.sin(t)*i,Math.cos(t)*i)})),V())),0,.78,-.06)]],["Cristal do mar",()=>[...[[0,.9,.2,0],[.22,.6,.14,-.3],[-.22,.66,.15,.3],[.05,.46,.12,.1]].map(([n,e,t,i],s)=>a(ae(t,e,6),Ae("#4fc3d9",{transparent:!0,opacity:.85,roughness:.15}),n,e/2,s===3?.24:0,0,0,i))]],["Ba\xFA de moedas",()=>[a(m(.9,.42,.56,.06),He,0,.22,0),...Te(n=>[a(m(.1,.46,.6,.02),V(),n*.3,.23,0)]),...Ze(12,(n,e)=>a(S(.1,.1,.05,10),V(),Math.sin(n*2.4)*.05*n**.8,.48+n%3*.04,Math.cos(n*2.4)*.03*n**.8,.3))]]],jg=n=>be(a(S(.62,.7,.18,18),He,0,.09,0),a(S(.46,.52,.9,18),"#e9e2d3",0,.6,0),a(S(.6,.56,.14,18),V(),0,1.1,0),Ne(be(gc[n][1]()),0,1.17,0)),ed=(n,e,t,i)=>{n.fillStyle=i,n.fillRect(0,0,e,t),["#00000044","#ffffff2e","#00000070"].forEach((s,r)=>{n.fillStyle=s;for(let o=0;o<9;o++)n.beginPath(),n.ellipse((o*83+r*47)%e,(o*59+r*91)%t,30+o%3*9,18+o%2*9,o,0,7),n.fill()})},Wi=(n,e,t,i)=>{let s=n.createLinearGradient(0,0,0,t);i.forEach((r,o)=>s.addColorStop(o/(i.length-1),r)),n.fillStyle=s,n.fillRect(0,0,e,t)},Xi=(n,e,t,i,s,r,o=1)=>{n.strokeStyle=s,n.lineWidth=r;for(let l=0;l<i;l++){n.beginPath();let c=l*71*o%e,h=l*37%t;n.moveTo(c,h);for(let u=0;u<5;u++)c+=(l*31+u*53)%50-20,h+=(l*17+u*29)%44-12,n.lineTo(c,h);n.stroke()}},Si=[["Lisa"],["Listrada",(n,e,t,i)=>dc(n,e,t,i,"#fff6df",5)],["Naipes",(n,e,t,i)=>Nn.naipe(n,e,t,i,"#fff6df")],["Xadrez",(n,e,t,i)=>Nn.xad(n,e,t,i,"#fff6df")],["Bolinhas",(n,e,t,i)=>{n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#fff6df";for(let s=0;s<16;s++)n.beginPath(),n.arc((s%4+.25+(s>>2)%2*.5)*e/4,((s>>2)+.5)*t/4,13,0,7),n.fill()}],["Florida",(n,e,t,i)=>Nn.flor(n,e,t,i,"#ef9db2")],["Camuflada",ed],["Arco-\xEDris",(n,e,t)=>Wi(n,e,t,["#c5351f","#e2742a","#e8b12e","#3a8a4a","#2476a0","#663a94"])],["Caveirinhas",(n,e,t,i)=>{n.fillStyle=i,n.fillRect(0,0,e,t);for(let s=0;s<9;s++){let r=(s%3+.5)*e/3,o=((s/3|0)+.45)*t/3;n.fillStyle="#f3e7c8",n.beginPath(),n.arc(r,o,20,0,7),n.fill(),n.fillRect(r-11,o+12,22,15),n.fillStyle="#17181f";for(let l of[-1,1])n.beginPath(),n.arc(r+l*8,o+1,5.5,0,7),n.fill()}}],["Onda do mar",(n,e,t)=>{Nn.esc(n,e,t,"#1f8f8f","#bfe6ea")}],["Madeira de navio",(n,e,t)=>{n.fillStyle="#8a5530",n.fillRect(0,0,e,t);for(let i=0;i<6;i++)n.fillStyle=i%2?"#9b683d":"#7b4829",n.fillRect(0,i*t/6,e,t/6-4),n.fillStyle="#4b2c1b",n.fillRect(i*97%e,i*t/6,4,t/6)}],["Chamas",(n,e,t,i)=>{n.fillStyle=i,n.fillRect(0,0,e,t),[["#e2742a",150],["#f2b632",95],["#fff0b0",48]].forEach(([s,r])=>{n.fillStyle=s,n.beginPath(),n.moveTo(0,t);for(let o=0;o<=8;o++)n.lineTo(o*e/8,t-r*(o%2?1:.45));n.lineTo(e,t),n.fill()})}],["Gelo",(n,e,t)=>{Wi(n,e,t,["#e6fafe","#9ad8ec","#c9f0f9"]),Xi(n,e,t,10,"#ffffff",4)}],["M\xE1rmore",(n,e,t)=>{n.fillStyle="#eee9df",n.fillRect(0,0,e,t),Xi(n,e,t,9,"#a9a294",4),Xi(n,e,t,5,"#c9a25a",3,3)}],["Lava",(n,e,t)=>{n.fillStyle="#2a1a18",n.fillRect(0,0,e,t),Xi(n,e,t,13,"#ff5a1f",11),Xi(n,e,t,13,"#ffd45a",4)},{emissive:"#ff4a10",emissiveIntensity:.12}],["Gal\xE1xia",(n,e,t)=>{Wi(n,e,t,["#1a1440","#4a2a7a","#152a5c"]);for(let i=0;i<70;i++)n.fillStyle=["#fff","#ffd9f2","#9fdcff"][i%3],n.beginPath(),n.arc(i*67%e,i*43%t,1.5+i%4,0,7),n.fill()}],["Prata",(n,e,t)=>Wi(n,e,t,["#eef3f7","#9fabb6","#d7dfe6","#8f9ba6"]),{metalness:.25,roughness:.4}],["Rubi",(n,e,t)=>{Wi(n,e,t,["#e0344a","#8c0f24","#c41f38"]),Xi(n,e,t,8,"#ff8a98",4)},{roughness:.35}],["Ouro",(n,e,t)=>Wi(n,e,t,["#ffe28a","#e5a520","#ffd25a","#b97a14"]),{metalness:.25,roughness:.4}]],hc=(n,e)=>{let[t,i,s]=Si[n],r=Ns("sk"+n+e,(o,l,c)=>i(o,l,c,e),s||{});return r.map.wrapS=r.map.wrapT=Fi,r},qi=(n,e,t)=>{if(!e)return n;let i=[];if(n.traverse(o=>o.isMesh&&!Array.isArray(o.material)&&!o.material.transparent&&i.push(o)),!i.length)return n;let s=Ae(t);if(!i.some(o=>o.material===s)){let o=new Map;i.forEach(l=>o.set(l.material,(o.get(l.material)||0)+(l.material.emissiveIntensity>.5&&l.material.emissive.getHex()?0:1))),s=[...o].sort((l,c)=>c[1]-l[1])[0][0]}let r=hc(e,t);return i.forEach(o=>{o.material===s&&(o.material=r)}),n},ac=(n,e,t,...i)=>qi(be(...i),t,e).children.slice();Mi.pele.push("#d9a62e","#8d929a","#c9452b","#e9e2d3");Xg.pele.push("Est\xE1tua de ouro","Est\xE1tua de pedra","Lagosta","Esqueleto");var I2=(n,e)=>{let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d");return n?Si[n][1](i,256,256,e):Nn.liso(i,256,256,e),t.toDataURL("image/webp",.7)},Bn=(n,e)=>Ae("#"+n.color.clone().multiplyScalar(e).getHexString()),Qg=(n,e,t,i,s=1)=>Ne(be(...Ze(5,(r,o)=>a(B(.09,8),i,Math.sin(o)*.1,Math.cos(o)*.1,0)),a(B(.07,8),"#ffd766",0,0,.06)),n,e,t,0,0,0,s),ks=(n,e,t,i=.08)=>Gt("es"+n,i,s=>Ze(10,(r,o)=>{let l=r%2?t:e;s[r?"lineTo":"moveTo"](Math.sin(o)*l,Math.cos(o)*l)})),e2=(n,e=5,t=10)=>pt("ico"+n,()=>new ka(n,1));Rr.push(["Chap\xE9u de vaqueiro",n=>[a(S(.7,1.2,.1,22),n,0,.55,0),...Te(e=>[a(m(.34,.1,1.5,.05),n,e*1.08,.66,0,0,0,e*.7)]),a(S(.5,.68,.62,18),n,0,.9,0),a(m(.16,.14,.8,.06),Bn(n,.7),0,1.2,0),a(S(.69,.71,.13,18),Ye,0,.68,0)],1],["Boina",n=>[a(S(.72,.74,.16,18),n,0,.5,0),(()=>{let e=a(B(.86,18),n,-.14,.68,-.02,0,0,.16);return e.scale.y=.38,e})(),a(S(.04,.04,.16,6),n,-.2,1.04,0)],1],["Turbante",n=>[...[0,1,2].map(e=>a(Be(.6-e*.12,.2),e%2?Bn(n,.8):n,0,.52+e*.2,0,I/2,e*.2)),a(B(.45,14),n,0,.86,0),a(pt("gema",()=>new Rs(.2)),"#d2281c",0,.68,.8),a(m(.1,.6,.2,.05),ge,0,1.08,.66,-.15)],1],["Chap\xE9u de arlequim",n=>[a(S(.76,.78,.22,18),V(),0,.46,0),...[-1,0,1].flatMap(e=>[a(ae(.42,1.05,12),e?n:Bn(n,.6),e*.5,.95,0,e?0:-.5,0,e*-.75),a(B(.13,10),V(),e*.98,e?1.26:1.42,e?0:-.28)])],1],["Capacete de mineiro",n=>[a(Fn(),n,0,.4,0),a(S(.95,.95,.07,20),n,0,.42,.06),a(S(.18,.18,.2,14),dt("#ffe9a0",.9),0,.78,.76,I/2),a(Be(.18,.04),Re(),0,.78,.87)],1],["Orelhas de coelho",n=>[a(Be(.8,.05,I),ge,0,.2,0),...Te(e=>[a(m(.28,1.05,.14,.07),n,e*.32,1.4,0,0,0,e*-.12),a(m(.15,.8,.06,.03),"#ef9db2",e*.32,1.4,.09,0,0,e*-.12)])]],["Gorro de festa",n=>[a(S(.82,.82,.26,20),"#fffaf0",0,.46,0),a(ae(.76,.95,16),n,0,.98,0),a(ae(.3,.7,10),n,.36,1.3,0,0,0,-1.2),a(B(.17,10),"#fffaf0",.74,1.16,0)],1],["Cabe\xE7a de ab\xF3bora",n=>[...Ze(8,(e,t)=>{let i=a(B(.46,12),e%2?"#e2742a":"#d0641c",Math.sin(t)*.42,.92,Math.cos(t)*.42);return i.scale.y=1.15,i}),a(S(.08,.12,.34,8),"#3a8a4a",0,1.5,0,0,0,.2),...Te(e=>[a(ae(.13,.2,3),dt("#ffd45a"),e*.24,1.02,.82)])],1],["Barquinho de papel",n=>[a(Gt("bpap",.6,e=>{e.moveTo(-1,.35),e.lineTo(-.3,.32),e.lineTo(0,.95),e.lineTo(.3,.32),e.lineTo(1,.35),e.lineTo(.6,-.12),e.lineTo(-.6,-.12)}),ge,0,.62,-.3)],1],["Coroa de flores",n=>Ze(10,(e,t)=>Ne(be(Qg(0,0,0,["#ef9db2","#fff6df","#c5351f","#8fc4d8","#e8b12e"][e%5],1.5)),Math.sin(t)*.8,.52,Math.cos(t)*.78,0,t))],["Coroa de gelo",n=>[a(S(.75,.73,.22,18),Ae("#c9f0f9",{roughness:.2}),0,.58,0),...pc(Ae("#9ad8ec",{transparent:!0,opacity:.85,roughness:.15}),9,.68,1,.75)],1],["Coroa de coral",n=>[a(S(.75,.73,.2,18),n,0,.56,0),...Ze(9,(e,t)=>Ne(be(a(S(.06,.09,.55,8),n,0,.2,0),a(S(.04,.05,.3,6),n,.12,.36,0,0,0,-.7),a(B(.09,8),ge,0,.5,0)),Math.sin(t)*.7,.62,Math.cos(t)*.7,0,t))],1],["Elmo com asas",n=>[a(Fn(),V(),0,.36,0),a(S(.82,.82,.16,20),n,0,.42,0),...Te(e=>[0,1,2].map(t=>a(m(.1,.75-t*.16,.26,.06),"#fffaf0",e*(.88+t*.05),.9-t*.1,-.1-t*.2,-.4-t*.2,0,e*-.25)))],1],["Elmo de samurai",n=>[a(Fn(),pe,0,.42,0),...[0,1,2].map(e=>a(S(.86+e*.09,.94+e*.09,.13,20),e%2?n:pe,0,.42-e*.12,-.08)),...Te(e=>[a(ae(.1,.95,6),V(),e*.42,1.12,.62,0,0,e*-.5)]),a(S(.17,.17,.07,14),V(),0,.76,.76,I/2)],1],["Cogumelo",n=>[a(Fn(),n,0,.44,0),a(S(1.1,1.02,.2,22),n,0,.46,0),...Ze(6,(e,t)=>a(B(.17,8),"#fffaf0",Math.sin(t)*.66,.86,Math.cos(t)*.66)),a(B(.2,8),"#fffaf0",0,1.18,0)],1],["Caranguejo na cabe\xE7a",n=>[a(B(.46,14),n,0,.86,0),...Te(e=>[a(S(.03,.03,.28,6),n,e*.16,1.28,.2),a(B(.09,8),pe,e*.16,1.44,.2),a(B(.2,10),n,e*.8,1.06,.2),a(ae(.12,.3,4),n,e*.8,1.3,.2),...[-.25,0,.25].map(t=>a(m(.5,.08,.08,.03),n,e*.55,.66,t,0,0,e*-.5))])]],["Capacete espacial",n=>[a(B(1.06,24),Ln("#bfe6ea",.28),0,.05,0),a(Be(.78,.11),n,0,-.62,0,I/2),...Te(e=>[a(S(.2,.2,.16,14),ge,e*1.02,.05,0,0,0,I/2)]),a(S(.03,.03,.4,6),Re(),.7,1.1,0),a(B(.09,8),dt("#ff5a3c"),.7,1.32,0)]],["Balde",n=>[a(S(.66,.82,.86,20),Re(),0,.86,0),a(Be(.82,.05),Re(),0,.44,0,I/2),a(Be(.62,.035,I),Ye,0,1.24,0),a(S(.77,.79,.12,20),n,0,.66,0)],1],["Chifres de fogo",n=>Te(e=>[a(ae(.17,.5,8),"#8c1f1a",e*.42,.82,.2,0,0,e*-.35),a(ae(.1,.36,8),dt("#ff7a1f",.6),e*.56,1.16,.2,0,0,e*.25)])],["Tiara de p\xE9rolas",n=>[...Ze(13,e=>{let t=(e/12-.5)*2.6;return a(B(.07,8),Ae("#fff6e8",{roughness:.25}),Math.sin(t)*.74,.56+Math.cos(t)*.1,Math.cos(t)*.7)}),a(zs(),n,0,.78,.72)]],["Capelo de formatura",n=>[a(S(.7,.74,.34,18),n,0,.6,0),a(m(1.7,.09,1.7,.04),n,0,.84,0,0,I/4),a(S(.02,.02,.7,6),V(),.62,.62,.62),a(S(.08,.05,.24,8),V(),.62,.24,.62)],1],["Farol na cabe\xE7a",n=>[a(S(.4,.62,.9,16),"#fffaf0",0,.92,0),...[0,1].map(e=>a(S(.5-e*.1,.55-e*.1,.2,16),"#c5351f",0,.76+e*.4,0)),a(S(.3,.3,.3,12),dt("#ffe08a",1),0,1.5,0),a(ae(.42,.32,14),"#c5351f",0,1.8,0)],1]);lo.push(["Rabo alto",n=>[a(m(1.4,.42,1.32,.15),n,0,.5,-.03),a(m(1.38,.6,.28,.1),n,0,.2,-.54),a(S(.2,.2,.2,10),"#eeb02c",0,.92,-.4,-.4),...[0,1,2,3,4].map(e=>a(B(.32-e*.04,10),n,0,1.02-e*.34,-.72-Math.sin(e*.8)*.18))]],["Dois coques",n=>[a(m(1.42,.42,1.34,.16),n,0,.5,-.03),a(m(1.4,.6,.28,.1),n,0,.22,-.54),...Te(e=>[a(B(.32,12),n,e*.5,.94,-.12),a(Be(.24,.05),"#c5351f",e*.46,.76,-.1,I/2)])]],["Tigela",n=>[a(Fn(),n,0,.2,-.02),a(S(.82,.84,.3,20),n,0,.16,-.12)]],["Franja reta comprida",n=>[a(m(1.42,.42,1.34,.16),n,0,.52,-.03),a(m(1.28,.4,.22,.08),n,0,.36,.6),a(m(1.5,2.1,.4,.16),n,0,-.4,-.58),...Te(e=>[a(m(.2,1.9,.5,.09),n,e*.74,-.3,-.05)])]],["Cabelo de fogo",n=>[a(m(1.4,.36,1.3,.14),"#c5351f",0,.48,-.04),...Ze(15,(e,t)=>a(ae(.24,.7+e%3*.2,6),dt(["#ff5a1f","#ff8a2a","#ffc23a"][e%3],.5),Math.sin(e*2.4)*(e<5?.25:.55),.9+(e<5?.2:0),Math.cos(e*2.4)*(e<5?.25:.55)-.08,0,0,-Math.sin(e*2.4)*.4))]],["Tent\xE1culos",n=>[a(m(1.42,.44,1.34,.2),n,0,.52,-.03),...Ze(9,e=>{let t=1.05+e/8*(I*2-2.1);return Ne(be(a(S(.17,.13,.6,10),n,0,0,0),a(S(.13,.08,.6,10),n,0,-.52,.08,-.25),a(B(.1,8),n,0,-.8,.16)),Math.sin(t)*.7,.18,Math.cos(t)*.66,0,t)})]],["Tufo de s\xE1bio",n=>Te(e=>[0,1,2].map(t=>a(B(.24,10),n,e*(.7+t*.04),.12-t*.2,-.12-t*.12)))]);ho.push(["\xD3culos de estrela",()=>Te(n=>[a(ks("oc",.28,.13,.06),"#e8a91e",n*.29,.08,.64),a(m(.05,.06,.8,.02),"#e8a91e",n*.66,.14,.28)]).concat(a(m(.12,.06,.06,.02),"#e8a91e",0,.1,.67))],["\xD3culos 3D",()=>[...Te(n=>[a(m(.4,.28,.05,.04),"#fffaf0",n*.29,.09,.65),a(m(.29,.18,.06,.02),n<0?"#d2281c":"#2476a0",n*.29,.09,.67),a(m(.05,.07,.8,.02),"#fffaf0",n*.66,.14,.28)]),a(m(.2,.1,.05,.02),"#fffaf0",0,.14,.65)]],["M\xE1scara de ninja",()=>[a(m(1.36,.55,1.28,.14),pe,0,-.4,0),a(m(1.36,.2,1.28,.08),pe,0,.44,0)]],["M\xE1scara de mergulho",()=>[a(m(1,.5,.16,.14),"#1f8f84",0,.1,.64),a(m(.84,.36,.18,.1),Ln("#bfe6ea",.6),0,.1,.66),a(m(1.36,.12,1.26,.04),pe,0,.12,-.04),a(S(.06,.06,1.1,8),"#e2742a",.76,.3,.3)]],["Bolha de chiclete",()=>[a(B(.24,16),Ae("#ef7fa6",{roughness:.25}),0,-.32,.84)]],["Rosa nos dentes",()=>[a(S(.025,.025,.8,6),"#3a8a4a",.05,-.33,.68,0,0,I/2),a(B(.13,10),"#c5351f",.5,-.33,.7),a(B(.08,8),"#8c1f1a",.54,-.33,.78),a(m(.16,.08,.04,.02),"#3a8a4a",.16,-.27,.68,0,0,.5)]],["Folha de trigo",()=>[a(S(.018,.018,.6,6),"#e2bf6a",.28,-.32,.82,I/2-.2,0,-.5),...[0,1,2].map(n=>a(B(.045,6),"#e2bf6a",.38+n*.05,-.27+n*.02,1.02+n*.05))]],["Olho mec\xE2nico",()=>[a(S(.24,.24,.14,18),Re(),.29,.09,.66,I/2),a(S(.13,.13,.16,16),dt("#ff3b2e",1),.29,.09,.68,I/2),...Ze(6,(n,e)=>a(B(.035,6),V(),.29+Math.sin(e)*.19,.09+Math.cos(e)*.19,.74))]]);co.push(["Barba de fogo",n=>[a(m(1.3,.4,.6,.15),"#c5351f",0,-.52,.3),...[-2,-1,0,1,2].map(e=>a(ae(.17,.75-Math.abs(e)*.12,6),dt(["#ff8a2a","#ffc23a"][Math.abs(e)%2],.5),e*.24,-.95,.46,I))]],["Barba de coral",n=>[a(m(1.28,.34,.6,.14),n,0,-.52,.3),...[-2,-1,0,1,2].flatMap(e=>[a(S(.08,.06,.6,8),n,e*.22,-.88,.46),a(B(.09,8),ge,e*.22,-1.18,.46)])]],["Bigode de pontas longas",n=>Te(e=>[a(m(.4,.12,.12,.05),n,e*.2,-.21,.65,0,0,e*-.1),a(ae(.06,.6,8),n,e*.58,-.36,.6,0,0,e*2.5)])]);ro.push(["Camisa de time",(n,e)=>({t:["liso",n],mg:["liso",n],curta:1,fr:(t,i,s)=>{t.fillStyle="#fff6df",t.font="900 150px Montserrat,Arial,sans-serif",t.textAlign="center",t.fillText("10",i/2,s*.72)},p:[a(m(1.72,.12,.97,.04),ge,0,-.8,0),a(S(.5,.55,.1,16),ge,0,.88,0)]})],["Jaqueta jeans",(n,e)=>({t:["liso",ge],ld:"#3d5f8f",mg:["liso","#3d5f8f"],pu:"#54789f",p:[...xi("#3d5f8f","#54789f"),...ti("#54789f",.24),...Te(t=>[a(m(.4,.34,.06,.03),"#54789f",t*.6,.28,.55),a(B(.05,8),V(),t*.6,.34,.6)]),a(m(1.78,.2,1.02,.06),"#54789f",0,-.76,0)]})],["Capa de chuva",(n,e)=>({t:["liso",n],mg:["liso",n],pu:n,p:[...xn(n,null,.9,.14),...On(0,4,Ae(ge)),a(m(1.4,.5,.6,.2),n,0,.98,-.36),...Te(t=>[a(m(.44,.12,.1,.04),Bn(Ae(n),.8),t*.5,-.35,.5)])]})],["Toga",(n,e)=>({t:["liso",ge],mg:"pele",p:[a(m(1.78,.6,1.04,.14),ge,0,-.65,0),a(m(.62,2,.14,.06),n,.05,.05,.5,0,0,.62),a(B(.15,10),V(),.62,.72,.52),...xn(ge,n,.8,.06)]})],["Roupa de ninja",(n,e)=>({t:["liso",pe],mg:["liso",pe],pu:n,p:[a(m(.18,1.3,.08,.03),n,.24,.3,.5,0,0,-.45),a(m(.18,1.3,.08,.03),n,-.24,.3,.52,0,0,.45),a(m(1.8,.26,1.05,.08),n,0,-.6,0),a(ks("nj",.18,.07,.05),Re(),-.5,-.6,.54)]})],["Traje espacial",(n,e)=>({t:["liso","#eef0f3"],mg:["liso","#eef0f3"],pu:n,p:[a(m(.9,.6,.2,.08),"#c9d0d8",0,.12,.5),...[0,1,2].map(t=>a(S(.08,.08,.08,10),dt(["#ff5a3c","#ffd45a","#5fd68a"][t],.7),-.26+t*.26,.2,.62,I/2)),a(m(.6,.12,.06,.03),pe,0,-.04,.61),a(Be(.62,.12),n,0,.9,0,I/2),a(m(1.8,.18,1.04,.06),n,0,-.72,0)]})],["Traje de arlequim",(n,e)=>({t:["liso",n],mg:["liso",e],pu:n,fr:(t,i,s)=>{for(let r=0;r<5;r++)for(let o=0;o<5;o++){t.fillStyle=(o+r)%2?e:"#fff6df",t.beginPath();let l=o*i/4,c=r*s/4;t.moveTo(l,c-s/8),t.lineTo(l+i/8,c),t.lineTo(l,c+s/8),t.lineTo(l-i/8,c),t.fill()}},p:[...Ze(12,(t,i)=>a(ae(.2,.5,4),t%2?n:e,Math.sin(i)*.78,.84,Math.cos(i)*.56,Math.cos(i)*1.2,0,-Math.sin(i)*1.2)),...Pt(ge)]})],["Armadura de samurai",(n,e)=>({t:["liso",pe],mg:["liso",n],pu:pe,p:[...[0,1,2,3].map(t=>a(m(1.6,.3,.24,.06),t%2?n:pe,0,.6-t*.33,.45)),...[0,1,2].flatMap(t=>Te(i=>[a(m(.62,.24,.86,.06),t%2?pe:n,i*1.2,.78-t*.24,0,0,0,i*-.15)])),...[-.55,0,.55].map(t=>a(m(.48,.75,.12,.04),n,t,-1.15,.5,.08)),...Pt(ge)]})],["Vestido de baile",(n,e)=>({t:["liso",n],mg:"pele",p:[...[0,1,2].map(t=>a(S(.86+t*.18,1.05+t*.2,.44,20),t%2?e:n,0,-.98-t*.36,0)),a(m(1.78,.18,1.02,.08),V(),0,-.7,0),...Te(t=>[a(B(.36,12),n,t*.98,.62,0)]),a(zs(),e,0,.52,.52)]})],["Vestido pirata",(n,e)=>({t:["lis",e,e],mg:["liso",ge],p:[...Te(t=>[a(m(.42,1.5,.12,.05),n,t*.64,.05,.46)]),a(m(1.76,1.5,.1,.04),n,0,.05,-.48),...[0,1,2].map(t=>a(m(.6,.05,.06,.02),ge,0,-.3+t*.24,.54,0,0,t%2?.3:-.3)),a(m(1.82,.26,1.06,.08),Ye,0,-.66,0),...[0,1].map(t=>a(S(.9+t*.2,1.1+t*.2,.5,20),t?ge:n,0,-.98-t*.38,0))]})],["Manto real",(n,e)=>({t:["liso",e],mg:["liso",n],pu:ge,p:[a(S(.62,1.28,1.2,20),n,0,.34,-.08),...Ze(16,(t,i)=>a(B(.18,8),ge,Math.sin(i)*1.18,-.28,Math.cos(i)*1.12-.08)),...Ze(12,(t,i)=>a(B(.2,8),t%3?ge:pe,Math.sin(i)*.68,.92,Math.cos(i)*.5)),a(S(.16,.16,.08,14),V(),0,.66,.72,I/2)]})],["Casaco de penas",(n,e)=>({t:["liso",e],mg:["liso",n],p:[1,0,-1].flatMap(t=>Ze(13,(i,s)=>a(m(.36,.62,.12,.1),(i+t)%2?n:Bn(Ae(n),.78),Math.sin(s)*.98,.55+t*.44,Math.cos(s)*.6,Math.cos(s)*-.25,s,0))).concat(Pt())})],["Colete do tesouro",(n,e)=>({t:["liso",ge],mg:["liso",ge],p:[...Te(t=>[a(m(.56,1.5,.1,.04),n,t*.6,.05,.47)]),a(m(1.76,1.5,.1,.04),n,0,.05,-.48),...Te(t=>Ze(9,i=>a(S(.11,.11,.05,12),V(),t*(.46+i%3*.16),.56-(i/3|0)*.42,.55,I/2))),...Pt()]})],["Pijama do por\xE3o",(n,e)=>({t:["flor",n,e],mg:["flor",n,e],pu:ge,p:[...On(0,4,Ae(ge)),...ti(ge,.18)]})],["Carapa\xE7a de lagosta",(n,e)=>({t:["liso",n],mg:["liso",n],pu:n,p:[0,1,2,3,4].map(t=>a(m(1.86-t*.05,.36,1.12,.16),t%2?Bn(Ae(n),.8):n,0,.7-t*.36,0)).concat(Te(t=>[a(ae(.16,.5,8),n,t*1.2,1.1,0,0,0,t*-.7)]))})],["Uniforme de goleiro",(n,e)=>({t:["liso",n],mg:["liso",pe],pu:n,fr:(t,i,s)=>{t.fillStyle="#17181f",t.beginPath(),t.moveTo(0,s*.3),t.lineTo(i/2,s*.55),t.lineTo(i,s*.3),t.lineTo(i,s*.5),t.lineTo(i/2,s*.75),t.lineTo(0,s*.5),t.fill()},p:[a(m(1.72,.12,.97,.04),pe,0,-.8,0),...Te(t=>[a(m(.5,.22,.7,.1),pe,t*1.14,.86,0)])]})]);ao.push(["Short esportivo",{curta:1,lado:1}],["Jeans dobrado",{tec:"jeans",dobra:1}],["Cal\xE7a de pelo",{pelo:1}],["Bermuda com mei\xE3o",{curta:1,meia:1}],["Cal\xE7a de bolinhas",{tec:"bola"}],["Pernas de rob\xF4",{robo:1}]);Nn.jeans=(n,e,t)=>{n.fillStyle="#3d5f8f",n.fillRect(0,0,e,t),n.strokeStyle="#5f86b5",n.lineWidth=2;for(let i=0;i<32;i++)n.beginPath(),n.moveTo(i*9,0),n.lineTo(i*9-40,t),n.stroke()};Nn.bola=(n,e,t,i)=>Si[4][1](n,e,t,i);oo.push(["Pantufa de tubar\xE3o",(n,e)=>[Rn("#6f93a8",.52,1.3),a(ae(.18,.4,4),"#6f93a8",0,.66,.1,-.3),...Te(t=>[a(B(.06,8),pe,t*.32,.4,.62)]),...[-2,-1,0,1,2].map(t=>a(ae(.06,.14,4),"#fff",t*.13,.12,.78))]],["Bota de neve",(n,e)=>[Rn(e,.44,1.3),a(m(.96,.8,1,.16),e,0,.62,0),...Ze(10,(t,i)=>a(B(.2,8),ge,Math.sin(i)*.42,1.06,Math.cos(i)*.44))]],["Tamanco de madeira",(n,e)=>[a(m(.94,.14,1.3,.04),He,0,.34,.13),...[-.2,.44].map(t=>a(m(.86,.28,.18,.03),He,0,.14,t)),a(m(.8,.2,1.05,.09),n,0,.48,.12),a(m(.86,.09,.2,.04),e,0,.6,.3)]],["Bota espacial",(n,e)=>[Rn("#eef0f3",.46,1.34),a(m(1,.18,1.4,.06),e,0,.08,.13),a(m(.96,.8,1,.16),"#eef0f3",0,.66,0),a(m(1.02,.16,1.06,.06),e,0,.98,0)]],["Bota de mola",(n,e)=>[...[0,1,2].map(t=>a(Be(.3,.06),Re(),0,.1+t*.14,.1,I/2)),a(m(.92,.34,1.2,.13),e,0,.6,.12),a(m(.9,.4,.94,.1),e,0,.86,0)]],["Bota de polvo",(n,e)=>[a(m(.92,.8,.96,.18),e,0,.6,0),...Ze(7,(t,i)=>a(S(.17,.08,.5,8),e,Math.sin(i)*.42,.16,Math.cos(i)*.42+.08,Math.cos(i)*-.7,0,Math.sin(i)*.7))]],["Bota de fogo",(n,e)=>[Rn(pe,.4),a(m(.9,.8,.94,.1),pe,0,.6,0),...Ze(9,(t,i)=>a(ae(.14,.5,6),dt(t%2?"#ff7a1f":"#ffc23a",.7),Math.sin(i)*.46,.34,Math.cos(i)*.48+.05))]]);uo.push(["Asas de fada",n=>Te(e=>[[1,.95,.72,1.1,.5],[.8,-.1,.5,.8,-.5]].map(([t,i,s,r,o])=>{let l=a(B(1,14),Ln("#bfe6f5",.6),e*t*.8,i,-.72,0,0,e*-o);return l.scale.set(s*.62,r*.8,.05),l}))],["Asas de drag\xE3o",n=>Te(e=>[Ne(be(a(Gt("dra",.08,t=>{t.moveTo(0,.2),t.lineTo(.9,1.7),t.lineTo(2.3,1.5),t.quadraticCurveTo(1.7,.9,1.9,.2),t.quadraticCurveTo(1.3,.5,1.1,-.5),t.quadraticCurveTo(.7,.1,0,-.4)}),n),a(ae(.1,.4,6),ge,.9,1.85,.04)),e*.12,.45,-.64,0,e>0?-.12:I+.12,0,1.45)])],["Bal\xF5es de festa",n=>[[-.5,2.6,"#c5351f"],[.2,3,"#e8b12e"],[.75,2.5,"#2476a0"],[-.1,2.25,"#ef9db2"]].flatMap(([e,t,i])=>[a(B(.38,14),Ae(i,{roughness:.3}),e,t,-.8),en([e*.2,.1,-.6],[e,t-.36,-.8],.015,Ae(ge),5)])],["Remos cruzados",n=>Te(e=>[Ne(be(a(S(.06,.06,2.6,8),He),a(m(.42,.85,.09,.12),n,0,1.5,0)),0,.2,-.62-(e>0)*.1,0,0,e*.7)])],["\xC2ncora gigante",n=>{let e=Ae("#4a5360");return[a(S(.13,.13,2.5,10),e,0,.2,-.76),a(Be(.26,.08),e,0,1.66,-.76),a(m(1.2,.18,.18,.05),e,0,1.1,-.76),a(Be(.9,.13,I),e,0,-.1,-.76,0,0,I)]}],["Guarda-sol",n=>[a(S(.05,.05,3.6,8),ge,.3,1,-.68,0,0,-.12),a(ae(1.5,.62,8),n,.52,2.86,-.68,0,0,-.12),a(B(.1,8),V(),.56,3.2,-.68)]],["Polvo agarrado",n=>[a(B(.6,16),n,0,.45,-1),...Te(e=>[a(B(.12,8),"#fff",e*.22,.5,-1.54),a(B(.06,8),pe,e*.22,.5,-1.64)]),...Ze(8,(e,t)=>a(S(.13,.06,1.1,8),n,Math.sin(t)*.75,.1+Math.cos(t)*.6,-.66,0,0,-t))]],["Caldeir\xE3o",n=>[a(B(.68,18),"#2b2d36",0,0,-1.1),a(S(.62,.62,.12,18),"#2b2d36",0,.48,-1.1),a(S(.52,.52,.1,18),dt("#6fd64a",.6),0,.54,-1.1),...[0,1,2].map(e=>a(B(.13,8),dt("#8fe06a",.6),(e-1)*.26,.72+e%2*.2,-1.1))]],["Rel\xF3gio do navio",n=>[a(S(.85,.85,.2,24),V(),0,.05,-.68,I/2),a(S(.72,.72,.24,24),ge,0,.05,-.7,I/2),...Ze(12,(e,t)=>a(m(.05,.14,.05,.01),pe,Math.sin(t)*.58,.05+Math.cos(t)*.58,-.84,0,0,-t)),a(m(.07,.42,.05,.02),pe,0,.24,-.85),a(m(.07,.32,.05,.02),"#c5351f",-.14,.05,-.85,0,0,I/2)]],["Estandarte duplo",n=>Te(e=>[a(S(.05,.05,3,8),He,e*.6,1,-.66,0,0,e*-.12),a(m(.75,1.4,.06,.03),n,e*.85,1.85,-.7,0,0,e*-.12),a(B(.1,8),V(),e*.78,2.55,-.66)])],["Caixa de som",n=>[a(m(1.3,1.7,.6,.1),pe,0,.05,-.82),...[-.35,.42].map((e,t)=>a(S(.42-t*.12,.42-t*.12,.1,18),n,0,e,-1.12,I/2)),...[-.35,.42].map((e,t)=>a(B(.14,10),Re(),0,e,-1.18))]],["Cauda de sereia",n=>[a(ae(.42,1.8,14),n,0,-1.1,-.85,I+.35),...Te(e=>[a(Gt("caud",.08,t=>{t.moveTo(0,0),t.quadraticCurveTo(.5,.1,.8,.7),t.quadraticCurveTo(.3,.5,0,.4)}),n,0,-2,-1.25,.6,e>0?0:I,0)])]],["Concha gigante",n=>[...[-2,-1,0,1,2].map(e=>a(ae(.32,1.8,10),e%2?n:Bn(n,.82),e*.3,.15,-.72,I,0,e*.24)),a(B(.22,12),Ae("#fff6e8",{roughness:.2}),0,-.35,-1.05)]],["Foguete",n=>[a(S(.42,.42,1.4,16),"#fffaf0",0,.1,-1),a(ae(.42,.7,16),n,0,1.15,-1),...Ze(3,(e,t)=>a(m(.1,.6,.5,.04),n,Math.sin(t)*.5,-.5,-1+Math.cos(t)*.5,0,t)),a(S(.18,.18,.1,14),"#8fc4d8",0,.4,-1.4,I/2),a(ae(.3,.7,10),dt("#ff8a2a"),0,-.95,-1,I)]]);Fs.push(["Lan\xE7a",n=>[a(S(.05,.05,2.9,8),He,0,.5,0),a(ae(.16,.6,4),Re(),0,2.2,0),a(m(.12,.4,.05,.02),n,.12,1.7,0,0,0,.4)]],["Arco",n=>[a(Be(1,.055,I*.8),He,-.72,.3,0,0,0,-I*.4),a(S(.012,.012,1.9,4),ge,-.41,.3,0),a(m(.1,.4,.12,.04),n,.26,.3,0)]],["Estilingue",n=>[a(S(.07,.07,.7,8),He,0,.1,0),...Te(e=>[a(S(.06,.06,.6,8),He,e*.18,.66,0,0,0,e*-.6),a(S(.02,.02,.5,5),n,e*.2,.84,-.22,.9)]),a(m(.16,.14,.08,.03),Ye,0,.7,-.46)]],["Varinha estrelada",n=>[a(S(.04,.05,1.2,8),ge,0,.5,0),a(ks("vr",.34,.15,.1),dt("#ffd45a",.5),0,1.3,-.05),a(m(.06,.6,.03,.01),n,.16,1,0,0,0,.4)]],["Bola de cristal",n=>[a(B(.42,18),Ae("#b9a3f0",{transparent:!0,opacity:.8,roughness:.1,emissive:"#663a94",emissiveIntensity:.4}),0,.52,0),a(S(.2,.32,.2,14),V(),0,.08,0)]],["Remo",n=>[a(S(.06,.06,2.2,8),He,0,.4,0),a(m(.44,.9,.1,.14),n,0,1.75,0)]],["Flor do mar",n=>[a(S(.03,.03,.9,6),"#3a8a4a",0,.45,0),...Ze(6,(e,t)=>a(B(.17,10),n,Math.sin(t)*.22,1.02+Math.cos(t)*.22,.04)),a(B(.15,10),"#ffd766",0,1.02,.1)]],["Sorvete",n=>[a(ae(.24,.7,12),"#d79a3a",0,.35,0,I),a(B(.27,12),n,0,.82,0),a(B(.22,12),"#fffaf0",0,1.12,0),a(B(.08,8),"#c5351f",0,1.36,0)]],["Pizza",n=>[a(Gt("piz",.08,e=>{e.moveTo(0,-.1),e.lineTo(.5,1),e.quadraticCurveTo(0,1.18,-.5,1)}),"#f0c454",0,.2,0),a(m(1.05,.16,.18,.07),"#c9862f",0,1.24,.04),...[[0,.6],[-.18,.95],[.18,.98]].map(([e,t])=>a(S(.1,.1,.05,12),"#c5351f",e,t,.12,I/2))]],["Ampulheta",n=>[...[.1,1.1].map(e=>a(S(.34,.34,.1,16),V(),0,e,0)),a(ae(.27,.48,14),Ln("#d6f4fc",.5),0,.38,0),a(ae(.27,.48,14),Ln("#d6f4fc",.5),0,.84,0,I),a(ae(.17,.22,12),"#e8b12e",0,.27,0),...Te(e=>[a(S(.03,.03,1,6),n,e*.3,.6,0)])]],["Chave gigante",n=>[a(Be(.32,.09),V(),0,1.4,0),a(S(.08,.08,1.4,10),V(),0,.4,0),...[-.15,.1].map(e=>a(m(.36,.14,.12,.03),V(),.2,e,0)),a(zs(),n,0,1.4,0)]],["Vara de pesca",n=>[a(S(.02,.06,2.8,8),He,0,1.1,0,.25),a(S(.14,.14,.12,12),n,.1,.2,.06,0,0,I/2),a(S(.008,.008,1.7,4),ge,0,1.55,.72),a(B(.1,8),"#c5351f",0,.68,.72)]],["Tocha",n=>[a(S(.09,.06,1.2,10),He,0,.35,0),a(S(.17,.12,.2,12),Re(),0,1,0),a(ae(.2,.6,8),dt("#ff7a1f",.9),0,1.34,0),a(ae(.11,.36,8),dt("#ffe08a",1),0,1.28,.08)]],["Bumerangue",n=>Te(e=>[a(m(.24,1,.09,.05),n,e*.3,.6,0,0,0,e*.7),a(m(.25,.12,.1,.02),ge,e*.5,.44,0,0,0,e*.7)])],["Guarda-chuva",n=>[a(S(.035,.035,2,8),He,0,.8,0),a(ae(.95,.5,8),n,0,1.9,0),a(Be(.13,.035,I),He,.13,-.2,0,0,0,I)]],["Pandeiro",n=>[a(S(.5,.5,.16,22),n,0,.6,0,I/2),a(S(.44,.44,.18,22),ge,0,.6,0,I/2),...Ze(6,(e,t)=>a(S(.09,.09,.05,10),V(),Math.sin(t)*.5,.6+Math.cos(t)*.5,0,I/2))]],["Celular",n=>[a(m(.5,.95,.08,.06),pe,0,.5,0),a(m(.42,.82,.02,.02),dt("#8fc4d8",.4),0,.5,.05),Ne(dn(0,0,Ae(pe)),0,.5,.05,0,0,0,.7)]],["Moeda gigante",n=>[a(S(.6,.6,.14,26),V(),0,.68,0,I/2),a(Be(.5,.04),Bn(V(),.75),0,.68,.08),Ne(ni(0,0,1.2),0,.7,.08)]],["Lupa",n=>[a(S(.07,.08,.75,10),He,0,.1,0),a(Be(.38,.07),V(),0,.88,0),a(S(.36,.36,.03,20),Ln("#d6f4fc",.4),0,.88,0,I/2)]],["Pergaminho",n=>[a(S(.13,.13,1.1,12),"#ead6a3",0,.45,0,0,0,.5),a(S(.15,.15,.14,12),"#c5351f",0,.45,0,0,0,.5)]],["Sino do navio",n=>[a(S(.16,.4,.5,18),V(),0,.4,0),a(S(.42,.44,.1,18),V(),0,.12,0),a(B(.1,8),pe,0,.05,0),a(Be(.12,.04),V(),0,.74,0)]],["Luva de boxe",n=>[(()=>{let e=a(B(.4,16),n,0,.36,.06);return e.scale.set(1,1.15,1.05),e})(),a(B(.17,10),n,-.32,.28,.14),a(S(.26,.28,.26,14),ge,0,-.06,0)]],["Frigideira",n=>[a(S(.5,.44,.13,22),"#2b2d36",0,1.05,0,I/2),a(m(.12,.8,.1,.04),He,0,.2,0),(()=>{let e=a(B(.24,12),"#fffaf0",0,1.05,.08);return e.scale.z=.3,e})(),a(B(.1,10),"#f2b632",0,1.05,.14)]],["Trombeta",n=>[a(S(.05,.05,.9,10),V(),0,.5,.3,I/2-.3),a(ae(.3,.45,16),V(),0,.7,.9,-I/2-.3),a(m(.03,.4,.4,.01),n,0,.3,.42)]]);Bs.push(["Cavalo-marinho",n=>["v",be(...[0,1,2,3,4,5].map(e=>a(B([.24,.27,.25,.2,.15,.1][e],10),n,0,.95-e*.2,[0,-.04,-.05,.02,.1,.2][e])),a(B(.22,10),n,0,1.2,.1),a(S(.06,.08,.3,8),n,0,1.17,.36,I/2),...vt(.13,1.27,.22,.04),...[0,1,2].map(e=>a(ae(.07,.2,4),V(),0,1.42-e*.14,-.04-e*.1,-.4-e*.3)))]],["\xC1gua-viva",n=>["v",be(a(pt("med",()=>new vi(.46,16,8,0,I*2,0,I/2)),Ae("#ef9dd6",{transparent:!0,opacity:.75,emissive:"#d6568c",emissiveIntensity:.35}),0,.7,0),...Ze(7,(e,t)=>a(S(.035,.02,.7+e%2*.2,6),"#f7c6e6",Math.sin(t)*.28,.32,Math.cos(t)*.28)),...vt(.15,.82,.36,.045))]],["Golfinho",n=>["v",Ne(be((()=>{let e=a(B(.36,14),"#6fa3c8",0,.5,0);return e.scale.z=1.7,e})(),a(B(.18,10),"#6fa3c8",0,.48,.62),a(ae(.13,.34,4),"#6fa3c8",0,.92,-.05,-.5),...Te(e=>[a(m(.4,.08,.2,.04),"#6fa3c8",e*.38,.4,.14,0,e*.4,e*-.4),a(m(.32,.07,.2,.03),"#6fa3c8",e*.18,.52,-.72,0,e*-.4,0)]),...vt(.24,.6,.38,.035)),0,0,0,-.25,.5)]],["Sapo",n=>["c",be((()=>{let e=a(B(.46,14),"#5fae4a",0,.36,0);return e.scale.y=.78,e})(),...Te(e=>[a(B(.16,10),"#5fae4a",e*.22,.74,.16),a(B(.1,8),"#fff",e*.22,.78,.26),a(B(.05,8),pe,e*.22,.78,.35),a(B(.2,10),"#4a9c3a",e*.42,.16,-.1),a(m(.2,.08,.3,.04),"#4a9c3a",e*.3,.05,.36)]),a(m(.44,.04,.06,.02),"#2c5a24",0,.38,.44),...pc(V(),5,.12,.86,.18))]],["Morcego",n=>["v",be(a(B(.32,12),"#3a2b45",0,.6,0),...Te(e=>[a(ae(.1,.26,4),"#3a2b45",e*.17,.94,0),Ne(be(a(pt("mrc",()=>Gt("mrcf",.05,t=>{t.moveTo(0,.1),t.lineTo(.4,.4),t.lineTo(.9,.2),t.quadraticCurveTo(.66,.1,.6,-.16),t.quadraticCurveTo(.4,0,.3,-.2),t.lineTo(0,-.1)})),"#3a2b45")),e*.22,.62,0,0,e>0?0:I,0),a(ae(.035,.1,4),"#fff",e*.07,.44,.3,I)]),...vt(.11,.66,.26,.045))]],["Abelha",n=>["v",be(...[0,1,2,3].map(e=>a(B([.26,.3,.28,.2][e],12),e%2?pe:"#f2b632",0,.6,.3-e*.2)),...Te(e=>[(()=>{let t=a(B(.28,10),Ln("#e6fafe",.6),e*.26,.98,0,0,0,e*-.5);return t.scale.set(.55,1,.12),t})(),a(S(.015,.015,.26,4),pe,e*.1,.92,.4,.5)]),...vt(.12,.68,.48,.04),a(ae(.06,.2,6),pe,0,.6,-.52,-I/2))]],["Galinha",n=>["c",be(a(B(.42,14),"#fffaf0",0,.5,-.05),a(B(.25,12),"#fffaf0",0,.98,.2),...[0,1,2].map(e=>a(B(.08,8),"#c5351f",0,1.26-e*.03,.26-e*.1)),a(ae(.07,.2,6),"#e8a91e",0,.96,.5,I/2),a(B(.06,6),"#c5351f",0,.82,.42),...vt(.11,1.04,.38,.035),...Te(e=>[a(m(.1,.34,.44,.06),"#e9e2d3",e*.38,.54,-.08),a(S(.03,.03,.24,6),"#e8a91e",e*.14,.1,0)]),...[-1,0,1].map(e=>a(m(.1,.5,.14,.05),"#fffaf0",e*.12,.82,-.46,-.6)))]],["Ursinho",n=>Qa("#8a5a34",...Te(e=>[a(B(.13,10),"#8a5a34",e*.24,1.18,.4)]),a(B(.15,10),"#d9ab78",0,.8,.68),a(B(.06,8),pe,0,.86,.82),a(m(.62,.1,.54,.04),n,0,.64,.26))],["Cobra",n=>["c",be(...[0,1,2].map(e=>a(Be(.42-e*.1,.12),e%2?Bn(n,.8):n,0,.12+e*.18,0,I/2)),a(S(.1,.13,.5,10),n,0,.72,.1,.2),a(B(.2,12),n,0,1.02,.2),...vt(.1,1.1,.32,.035),a(m(.03,.02,.22,.01),"#c5351f",0,.98,.46))]],["Gosma",n=>["c",be((()=>{let e=a(B(.5,18),Ae("#6fd64a",{transparent:!0,opacity:.82,roughness:.2}),0,.36,0);return e.scale.y=.8,e})(),a(S(.52,.6,.14,18),"#5fc23c",0,.07,0),...vt(.16,.46,.4,.06),a(B(.07,8),"#d6ffc4",-.2,.66,.24))]],["Robozinho",n=>["c",be(a(m(.62,.56,.5,.08),Re(),0,.5,0),a(m(.54,.4,.44,.08),Re(),0,1,0),...Te(e=>[a(S(.09,.09,.06,12),dt("#5fd0ff",1),e*.13,1.04,.23,I/2),a(S(.06,.06,.4,8),pe,e*.38,.5,.06,.4),a(S(.14,.14,.14,12),pe,e*.2,.14,0,0,0,I/2)]),a(S(.02,.02,.26,6),pe,0,1.3,0),a(B(.07,8),dt("#ff5a3c"),0,1.45,0),a(m(.3,.2,.04,.02),n,0,.52,.26))]],["Estrela-do-mar",n=>["c",Ne(be(a(ks("mar",.6,.28,.2),n),...vt(.12,.08,.26,.05),...Ze(5,(e,t)=>a(B(.05,6),ge,Math.sin(t)*.36,Math.cos(t)*.36,.23))),0,.56,0)]],["Lula",n=>["v",be(a(ae(.38,.9,14),n,0,1.02,0),...Te(e=>[a(m(.34,.3,.08,.04),n,e*.28,1.3,0,0,0,e*-.6)]),a(B(.36,14),n,0,.56,0),...vt(.17,.58,.3,.06),...Ze(7,(e,t)=>a(S(.07,.04,.55,8),n,Math.sin(t)*.22,.12,Math.cos(t)*.22,Math.cos(t)*-.3,0,Math.sin(t)*.3)))]],["Mini pirata",n=>["c",be(a(m(.34,.34,.28,.12),n,0,.42,0),...Te(e=>[a(m(.13,.26,.16,.05),pe,e*.1,.14,0),a(m(.1,.3,.12,.05),n,e*.24,.42,0,0,0,e*.3)]),a(B(.32,14),"#e3ab78",0,.86,0),...vt(.12,.88,.26,.035),a(Fn(),"#c5351f",0,.94,0))]]);Bs.at(-1)[1]=(n=>e=>{let t=n(e);return t[1].children.at(-1).scale.setScalar(.43),t})(Bs.at(-1)[1]);mc.push(["Sininho",n=>[a(S(.6,.66,.16,18),n,0,.9,.02),Ne(be(a(B(.15,12),V()),a(m(.2,.03,.05,.01),pe,0,-.02,.13)),0,.7,.68)]],["Gola de babados",n=>Ze(16,(e,t)=>a(m(.34,.12,.5,.05),e%2?ge:"#fffaf0",Math.sin(t)*.72,.95+e%2*.06,Math.cos(t)*.6,0,t))],["Apito do capit\xE3o",n=>[...Nt(n),qt(a(m(.3,.13,.12,.05),Re()),a(B(.1,10),Re(),-.1,-.06,0))]],["Estrela-guia",n=>[...Nt(Re()),qt(a(ks("gui",.24,.1,.06),"#ffd45a",0,0,-.03))]],["Lua de prata",n=>[...Nt(Re()),qt(a(Gt("lua",.06,e=>{e.absarc(0,0,.22,.6,I*2-.6),e.quadraticCurveTo(-.04,0,.18,.124)}),Re(),0,0,-.03))]],["Ossinho",n=>[...Nt(Ae(Ye)),qt(a(m(.3,.09,.08,.03),ge),...Te(e=>[-.05,.05].map(t=>a(B(.065,8),ge,e*.16,t,0))))]],["Corrent\xE3o com cifr\xE3o",n=>[...Nt(V(),13,.1,.62),Ne(be(a(S(.27,.27,.08,20),V(),0,0,0,I/2),...[.1,0,-.1].map((e,t)=>a(m(.22,.05,.05,.01),pe,0,e,.06)),a(m(.05,.36,.05,.01),pe,0,0,.06)),0,.02,.68)]],["Fogo eterno",n=>[...Nt(V()),qt(a(ae(.13,.36,8),dt("#ff7a1f",.9),0,.04,0),a(ae(.07,.2,8),dt("#ffe08a",1),0,0,.07))]],["Gota do oceano",n=>[...Nt(Re()),qt(a(B(.14,12),Ae("#3aa0d6",{roughness:.1}),0,-.05,0),a(ae(.12,.24,12),Ae("#3aa0d6",{roughness:.1}),0,.09,0))]],["Par de ases no peito",n=>[...Nt(V()),qt(...[-1,1].map(e=>Ne(be(a(m(.2,.3,.03,.01),"#fffaf0"),Ne(dn(0,0,Ae(e>0?"#c5351f":pe)),0,0,.02,0,0,0,.3)),e*.08,0,e*.02,0,0,e*-.25)))]]);gc.push(["Leme de ouro",()=>[a(Be(.36,.07),V(),0,.6,0),...[0,1,2].map(n=>a(S(.035,.035,1.05,8),V(),0,.6,0,0,0,n*I/3))]],["Cartas de ouro",()=>[-1,0,1].map(n=>Ne(be(a(m(.42,.62,.05,.02),V()),Ne(dn(0,0,Ae(pe)),0,0,.03,0,0,0,.6)),n*.24,.5,n*.06,0,0,n*-.3))],["Coroa em almofada",()=>[a(m(.9,.24,.7,.12),"#8c1f1a",0,.14,0),a(S(.28,.27,.16,16),V(),0,.38,0),...Ze(6,(n,e)=>a(ae(.08,.24,4),V(),Math.sin(e)*.25,.56,Math.cos(e)*.25))]],["Mapa emoldurado",()=>[a(m(.95,.75,.08,.04),He,0,.42,0,-.15),a(m(.8,.6,.09,.02),"#ead6a3",0,.42,.01,-.15),...Te(n=>[a(m(.2,.05,.03,.01),"#c5351f",.18,.5,.05,-.15,0,n*.8)])]],["Polvo de prata",()=>[a(B(.34,14),Re(),0,.66,0),...vt(.12,.68,.28,.04),...Ze(8,(n,e)=>a(S(.09,.04,.42,8),Re(),Math.sin(e)*.28,.22,Math.cos(e)*.28,Math.cos(e)*-.7,0,Math.sin(e)*.7))]],["Sereia de ouro",()=>[a(B(.16,12),V(),0,1.02,0),a(m(.28,.34,.2,.09),V(),0,.72,0),a(ae(.2,.6,12),V(),0,.34,0,I),a(m(.46,.1,.12,.04),V(),0,.08,.02)]],["Diamante",()=>[a(pt("dia",()=>new _i(.44,.24,.2,8)),Ae("#cfeefa",{roughness:.08}),0,.78,0,I),a(ae(.44,.55,8),Ae("#a9dcf0",{roughness:.08}),0,.42,0,I)].reverse()],["Canh\xE3o de ouro",()=>[a(S(.15,.2,.95,14),V(),0,.42,0,0,0,1.2),...Te(n=>[a(S(.22,.22,.08,14),He,-.1,.22,n*.2,I/2)])]]);fc.push(["Zumbi"],["Estrela"],["Juramento"]);Si.push(["Oncinha",(n,e,t)=>{n.fillStyle="#d9a24a",n.fillRect(0,0,e,t);for(let i=0;i<22;i++){let s=i*67%e,r=i*43%t;n.strokeStyle="#3a2416",n.lineWidth=7,n.beginPath(),n.arc(s,r,12,i,i+4.4),n.stroke(),n.fillStyle="#a8702a",n.beginPath(),n.arc(s,r,7,0,7),n.fill()}}],["Tigrada",(n,e,t)=>{n.fillStyle="#e2842a",n.fillRect(0,0,e,t),n.fillStyle="#1d1519";for(let i=0;i<9;i++){let s=(i+.5)*t/9,r=i%2;n.beginPath(),n.moveTo(r?e:0,s-13),n.quadraticCurveTo(e/2,s-6,r?e*.3:e*.7,s+4),n.quadraticCurveTo(e/2,s+4,r?e:0,s+9),n.fill()}}],["Zebrada",(n,e,t)=>{n.fillStyle="#fffaf0",n.fillRect(0,0,e,t),n.strokeStyle="#1d1519",n.lineWidth=14;for(let i=0;i<8;i++)n.beginPath(),n.moveTo(0,i*36),n.bezierCurveTo(80,i*36-34,160,i*36+34,e,i*36-6),n.stroke()}],["Vaquinha",(n,e,t)=>{n.fillStyle="#fffaf0",n.fillRect(0,0,e,t),n.fillStyle="#23252f";for(let i=0;i<8;i++)n.beginPath(),n.ellipse(i*89%e,i*61%t,24+i%3*9,17+i%2*10,i,0,7),n.fill()}],["Melancia",(n,e,t)=>{n.fillStyle="#3a8a4a",n.fillRect(0,0,e,t),n.strokeStyle="#1f5a2c",n.lineWidth=16;for(let i=0;i<6;i++){n.beginPath();for(let s=0;s<=t;s+=16)n[s?"lineTo":"moveTo"]((i+.5)*e/6+Math.sin(s*.12+i)*9,s);n.stroke()}}],["Pixels",(n,e,t,i)=>{n.fillStyle=i,n.fillRect(0,0,e,t);for(let s=0;s<64;s++)n.fillStyle=["#ffffff40","#00000045","#ffffff18","#00000020"][(s*7+(s>>3)*3)%4],n.fillRect(s%8*32,(s>>3)*32,32,32)}],["Cora\xE7\xF5es",(n,e,t,i)=>{n.fillStyle=i,n.fillRect(0,0,e,t);for(let s=0;s<16;s++)Cr(n,1,(s%4+.25+(s>>2)%2*.5)*e/4,((s>>2)+.5)*t/4,17,"#ef9db2")}],["Estrelada",(n,e,t,i)=>{n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#ffd45a";for(let s=0;s<12;s++){let r=(s%3+.3+(s/3|0)%2*.45)*e/3,o=((s/3|0)+.5)*t/4;n.beginPath();for(let l=0;l<10;l++){let c=l*I/5,h=l%2?8:19;n[l?"lineTo":"moveTo"](r+Math.sin(c)*h,o-Math.cos(c)*h)}n.fill()}}],["Mapa do tesouro",(n,e,t)=>{n.fillStyle="#ead6a3",n.fillRect(0,0,e,t),n.fillStyle="#c9a25a",n.beginPath(),n.ellipse(80,80,52,36,.4,0,7),n.fill(),n.beginPath(),n.ellipse(190,190,44,34,-.5,0,7),n.fill(),n.strokeStyle="#8a5530",n.lineWidth=6,n.setLineDash([14,12]),n.beginPath(),n.moveTo(80,80),n.quadraticCurveTo(200,70,190,180),n.stroke(),n.setLineDash([]),n.strokeStyle="#c5351f",n.lineWidth=9,n.beginPath(),n.moveTo(176,176),n.lineTo(204,204),n.moveTo(204,176),n.lineTo(176,204),n.stroke()}],["Bronze",(n,e,t)=>Wi(n,e,t,["#e0a070","#a8602c","#cf8a52","#8a4a20"]),{metalness:.25,roughness:.4}],["Coral",(n,e,t)=>{n.fillStyle="#ff8a78",n.fillRect(0,0,e,t),Xi(n,e,t,14,"#ffd0c0",8)}],["Teia do por\xE3o",(n,e,t)=>{n.fillStyle="#23252f",n.fillRect(0,0,e,t),n.strokeStyle="#c9d0d8",n.lineWidth=3;for(let i=0;i<12;i++)n.beginPath(),n.moveTo(e/2,t/2),n.lineTo(e/2+Math.cos(i*I/6)*200,t/2+Math.sin(i*I/6)*200),n.stroke();for(let i=24;i<180;i+=26){n.beginPath();for(let s=0;s<=12;s++)n.lineTo(e/2+Math.cos(s*I/6)*i,t/2+Math.sin(s*I/6)*i);n.stroke()}}],["Neon",(n,e,t)=>{n.fillStyle="#12122a",n.fillRect(0,0,e,t),["#ff3fa4","#3fe0ff","#c8ff3f"].forEach((i,s)=>{n.strokeStyle=i,n.lineWidth=7;for(let r=0;r<3;r++)n.beginPath(),n.moveTo(0,(r*3+s)*30+10),n.lineTo(e*.4,(r*3+s)*30+10),n.lineTo(e*.6,(r*3+s)*30+36),n.lineTo(e,(r*3+s)*30+36),n.stroke()})},{emissive:"#2a2a5a",emissiveIntensity:.4}]);var td=[["Nenhuma",()=>{}],["Listras de guerra",(n,e)=>{n.strokeStyle="#c5351f",n.lineWidth=9;for(let t of[-1,1])for(let i=0;i<2;i++)e(128+t*46,146+i*15,128+t*84,140+i*15)}],["Raio",(n,e)=>{n.fillStyle="#ffd45a",n.strokeStyle="#c5351f",n.lineWidth=4,n.beginPath(),n.moveTo(196,62),n.lineTo(160,122),n.lineTo(182,120),n.lineTo(164,172),n.lineTo(208,106),n.lineTo(186,108),n.closePath(),n.fill(),n.stroke()}],["Caveira branca",n=>{n.fillStyle="#f6f1e4",n.fillRect(0,0,256,256),n.fillStyle="#17181f";for(let e of[76,180])n.beginPath(),n.ellipse(e,116,34,36,0,0,7),n.fill();n.fillRect(70,182,116,3);for(let e=0;e<8;e++)n.fillRect(74+e*15,174,3,20)}],["Metade azul",n=>{n.fillStyle="#2476a0",n.fillRect(0,0,128,256)}],["Cora\xE7\xE3o na bochecha",n=>Cr(n,1,202,160,14,"#d6336c")],["Espada na bochecha",n=>Cr(n,0,54,160,14,"#1d1519")],["Tigre",(n,e)=>{n.strokeStyle="#1d1519",n.lineWidth=8;for(let t of[-1,1])for(let i=0;i<4;i++)e(128+t*122,96+i*30,128+t*92,104+i*26);e(110,28,118,62),e(146,28,138,62),e(128,20,128,56)}],["Escamas",n=>{n.strokeStyle="#1f8f84",n.lineWidth=4;for(let e of[-1,1])for(let t=0;t<4;t++)for(let i=0;i<3;i++)n.beginPath(),n.arc(128+e*(82+i*18+t%2*8),136+t*16,9,0,I),n.stroke()}],["Mapa na testa",(n,e)=>{n.strokeStyle="#8a5530",n.lineWidth=5,n.setLineDash([9,8]),e(66,82,110,62,150,80),n.setLineDash([]),n.strokeStyle="#c5351f",n.lineWidth=7,e(164,64,184,84),e(184,64,164,84)}],["Bochechas de sardinha",n=>{for(let e of[-1,1])n.fillStyle="#6f93a8",n.beginPath(),n.ellipse(128+e*78,160,20,9,0,0,7),n.fill(),n.beginPath(),n.moveTo(128+e*94,160),n.lineTo(128+e*112,148),n.lineTo(128+e*112,172),n.fill()}],["Estrelas",n=>{n.fillStyle="#fff2a8",[[60,160,14],[82,178,9],[196,160,14],[174,178,9]].forEach(([e,t,i])=>{n.beginPath();for(let s=0;s<10;s++){let r=s*I/5,o=s%2?i*.45:i;n[s?"lineTo":"moveTo"](e+Math.sin(r)*o,t-Math.cos(r)*o)}n.fill()})}],["L\xE1grimas negras",n=>{n.fillStyle="#1d1519";for(let e of[76,180])n.beginPath(),n.moveTo(e-12,128),n.lineTo(e+12,128),n.lineTo(e,204),n.fill()}],["Vitiligo",n=>{n.fillStyle="#f7e0cc",[[70,110,30,24],[104,176,24,16],[200,60,30,20]].forEach(([e,t,i,s])=>{n.beginPath(),n.ellipse(e,t,i,s,.4,0,7),n.fill()})}],["Runas do mar",(n,e)=>{n.strokeStyle="#3fd0e0",n.lineWidth=6,n.shadowColor="#3fd0e0",n.shadowBlur=10,e(128,50,128,88),e(114,60,142,60),e(116,88,128,76,140,88);for(let t of[-1,1])e(128+t*72,146,128+t*96,160,128+t*72,174);n.shadowBlur=0}]],Ue=n=>n.split("|"),Lr=[["Nenhum"],["Fogo","das Chamas","#ff5a1f","#ffc23a","Nasceu na Ilha do Vulc\xE3o, onde os canh\xF5es eram forjados.",[0,9,1,9,0,0,1],Ue("Galinha|Raposa|Lagosta|Drag\xE3ozinho|F\xEAnix"),Ue("Tigrada|Bronze|Chamas|Rubi|Lava"),Ue("Fa\xEDsca na m\xE3o|L\xE2mina quente|Tiro de brasa|Pele de carv\xE3o|Chuva de cinzas|Muralha de chamas|Canh\xE3o solar|Dan\xE7a do vulc\xE3o|Cora\xE7\xE3o de magma|F\xEAnix do conv\xE9s")],["Gelo","da Geleira","#7fd4f0","#e6fafe","Veio do Mar Branco, onde os navios param no tempo.",[13,5,11,15,13,13,13],Ue("Pinguim|Baiacu|Ursinho|Coruja navegadora|Fantasminha"),Ue("Bolinhas|Vaquinha|M\xE1rmore|Prata|Gelo"),Ue("Sopro frio|Ponta de gelo|Passo escorregadio|Escudo de neve|Nevasca|\xC2ncora congelada|Espelho polar|Inverno no conv\xE9s|Tempo parado|Era glacial")],["Raio","do Trov\xE3o","#ffd45a","#fff6c0","Caiu do c\xE9u na Ba\xEDa das Tempestades.",[2,6,2,9,2,2,2],Ue("Rato do por\xE3o|Abelha|Morcego|Robozinho|Arara"),Ue("Listrada|Pixels|Estrelada|Ouro|Neon"),Ue("Choque leve|Passo el\xE9trico|Golpe rel\xE2mpago|Corrente dupla|Olho da tempestade|Trov\xE3o no mastro|Armadura el\xE9trica|Raio triplo|C\xE9u partido|Senhor do trov\xE3o")],["Mar","das Mar\xE9s","#2aa3d8","#a9e4f5","Presente das sereias do Recife Azul.",[4,4,11,6,5,5,4],Ue("Peixe no aqu\xE1rio|Estrela-do-mar|Cavalo-marinho|Golfinho|Tubar\xE3ozinho"),Ue("Listrada|Bolinhas|Coral|Prata|Onda do mar"),Ue("Gota certeira|Respirar no fundo|Onda curta|Bolha protetora|Redemoinho|Chamado do golfinho|Parede de \xE1gua|Tsunami|Voz da sereia|Mar\xE9 infinita")],["Vento","dos Ventos","#9fe8c8","#f0fff8","Sopra do Penhasco das Gaivotas.",[11,13,11,10,11,3,11],Ue("Galinha|Morcego|Abelha|Coruja navegadora|Arara"),Ue("Xadrez|Cora\xE7\xF5es|Florida|Arco-\xEDris|M\xE1rmore"),Ue("Brisa a favor|Salto alto|L\xE2mina de ar|Vela cheia|Tornado de bolso|Passo de pluma|Assobio cortante|Voo curto|Furac\xE3o|Rosa dos ventos")],["Pedra","da Rocha","#b59a72","#e9dcc0","Dormia nas minas da Ilha Quebrada.",[12,12,10,9,12,12,12],Ue("Tartaruga|Sapo|Porquinho do tesouro|Ursinho|Ba\xFA mordedor"),Ue("Vaquinha|Madeira de navio|Bronze|M\xE1rmore|Ouro"),Ue("Punho duro|P\xE9 firme|Pele de pedra|Arremesso de rocha|Tremor|Escudo de granito|Muralha viva|Avalanche|Montanha andante|Tit\xE3 da ilha")],["Floresta","da Selva","#5fc24a","#d6ff9a","Cresce na Selva do Papagaio, onde nenhum mapa chega.",[3,3,12,12,3,3,3],Ue("Sapo|Macaco|Cobra|Abelha|Raposa"),Ue("Florida|Melancia|Oncinha|Tigrada|Camuflada"),Ue("Cheiro de mato|Cip\xF3 ligeiro|Espinho|Rem\xE9dio de folha|Camuflagem|Fala dos bichos|Raiz que prende|Fera interior|Floresta viva|Guardi\xE3o verde")],["Sombra","das Sombras","#8a4fd8","#d9b8ff","Escapou do Cemit\xE9rio de Navios numa noite sem lua.",[9,9,7,9,7,9,7],Ue("Rato do por\xE3o|Lula|Morcego|Cobra|Polvo"),Ue("Xadrez|Teia do por\xE3o|Zebrada|Caveirinhas|Gal\xE1xia"),Ue("Passo mudo|N\xE9voa escura|Golpe pelas costas|Sombra dupla|Sumi\xE7o|Olhos da noite|Garra fantasma|Eclipse|Rei do breu|Noite eterna")],["Luz","do Farol","#ffe08a","#fffbe0","Guardada no Farol do Fim do Mundo.",[11,11,2,11,2,2,2],Ue("Abelha|Golfinho|Estrela-do-mar|Coruja navegadora|Polvo dourado"),Ue("Bolinhas|Estrelada|Prata|Arco-\xEDris|Ouro"),Ue("Lampejo|M\xE3o que cura|Lanterna viva|Escudo claro|Raio de sol|B\xEAn\xE7\xE3o da tripula\xE7\xE3o|Asas de luz|Aurora|Alma limpa|Sol do meio-dia")],["Abismo","do Abismo","#1fd0b0","#b8fff0","Subiu da Fossa sem Fundo, preso numa \xE2ncora.",[4,15,4,15,4,7,4],Ue("\xC1gua-viva|Baiacu|Lula|Fantasminha|Polvo"),Ue("Coral|Onda do mar|Teia do por\xE3o|Caveirinhas|Neon"),Ue("Tinta nos olhos|Tent\xE1culo curto|Press\xE3o do fundo|Canto dos afogados|Oito bra\xE7os|Luz de isca|Pele do Kraken|Portal submarino|Fome do abismo|Despertar do Kraken")]],_c=[["Assassino","Golpe certo, sem barulho.",Ue("Colete com bot\xF5es|Jaqueta jeans|Roupa de ninja|Quimono|Manto do assassino|Capa de chuva|Casaco longo de couro|Armadura de samurai|Esqueleto maldito|Casaco de penas"),Ue("Chap\xE9u-coco|Fez|Capuz|Chap\xE9u de detetive|Len\xE7o da caveira|Orelhas de gato|Elmo de samurai|Cabe\xE7a de ab\xF3bora|Coroa de ossos|Chifres de fogo"),Ue("Estilingue|Florete|Adagas|Bumerangue|Gancho|Cimitarra|Arco|Pistola antiga|Lan\xE7a|Espada de fogo"),Ue("Barril|Capa|Espadas cruzadas|Capa rasgada|Estandarte duplo|Capa da caveira|Polvo agarrado|Rel\xF3gio do navio|Asas de morcego|Asas de drag\xE3o")],["Explorador","O horizonte \xE9 a pr\xF3xima parada.",Ue("Capa de chuva|Jaqueta jeans|Colete salva-vidas|Poncho|Traje de mergulho|Jaqueta de aviador|Escafandrista|Colete do tesouro|Traje espacial|Casaco pirata cl\xE1ssico"),Ue("Balde|Chap\xE9u-coco|Capacete de mineiro|Chap\xE9u de vaqueiro|Chap\xE9u de aba larga|Turbante|Capacete de escafandro|Farol na cabe\xE7a|Capacete espacial|Elmo com asas"),Ue("Estilingue|Luneta|Tocha|Mapa|Vara de pesca|Machado|Lupa|Lanterna|B\xFAssola de ouro|Espada de gelo"),Ue("Bal\xF5es de festa|Remos cruzados|Mochila de mapas|Rede de pesca|Barril|Casco de tartaruga|Tanque de mergulho|Guarda-sol|Foguete|Asas de papagaio")],["Estrategista","Vence antes da primeira carta.",Ue("Colete salva-vidas|Colete com bot\xF5es|Quimono|Jaqueta jeans|T\xFAnica com faixa|Toga|Traje de gala|Farda de almirante|Casaco de capit\xE3o|Manto real"),Ue("Fez|Chap\xE9u de detetive|Chap\xE9u-coco|Capelo de formatura|Bic\xF3rnio com caveira|Turbante|Quepe de almirante|Louros da vit\xF3ria|Elmo de samurai|Coroa de gelo"),Ue("Sino do navio|Pergaminho|Par de ases|Livro aberto|Lupa|Baralho|Ampulheta|Florete|Cetro real|Bola de cristal"),Ue("Gaiola do papagaio|Caixa de som|Capa|Capa rasgada|Livro dos estudos|Rel\xF3gio do navio|Estandarte duplo|Bandeira do Jolly|Capa do veterano|Asas de anjo")],["Especialista","Cada detalhe, estudado duas vezes.",Ue("Colete com bot\xF5es|Capa de chuva|Poncho|Jaqueta jeans|Uniforme de crupi\xEA|Traje de arlequim|Traje de mergulho|Smoking dourado|Traje espacial|Armadura de ouro"),Ue("Chap\xE9u-coco|Chap\xE9u de detetive|Capacete de mineiro|Cartola|Fez|Chap\xE9u de arlequim|Balde|Chap\xE9u de mago|Capacete espacial|Aur\xE9ola"),Ue("Martelo de carpinteiro|Frigideira|Lupa|Pilha de fichas|Pena de escrever|Microfone|Bomba|Chave gigante|Varinha estrelada|Espada de fogo"),Ue("Caixa de som|Barril|Caldeir\xE3o|Remos cruzados|Tanque de mergulho|Rel\xF3gio do navio|Canh\xE3o|Mochila a jato|Foguete|Asas de fada")],["Guerreiro","Primeiro a entrar, \xFAltimo a sair.",Ue("Colete salva-vidas|Jaqueta jeans|Colete com bot\xF5es|Pele de urso|Uniforme de goleiro|Armadura|Casaco do sobrevivente|Armadura de samurai|Carapa\xE7a de lagosta|Armadura de ouro"),Ue("Fez|Orelhas de gato|Chap\xE9u de vaqueiro|Balde|Capacete com chifres|Tric\xF3rnio|Elmo de cavaleiro|Elmo de samurai|Elmo com asas|Louros da vit\xF3ria"),Ue("Coxa de peru|Sabre|Luva de boxe|Machado|Lan\xE7a|Cimitarra|Ficha gigante|Tridente|Espada de gelo|Espada de fogo"),Ue("Barril|Capa|Remos cruzados|Espadas cruzadas|Escudo do navio|Casco de tartaruga|Canh\xE3o|\xC2ncora gigante|Capa do veterano|Asas de drag\xE3o")],["Navegador","Conhece o mar pelo cheiro.",Ue("Colete salva-vidas|Poncho|Capa de chuva|Colete com bot\xF5es|Casaco longo de couro|Casaco pirata cl\xE1ssico|Casaco de capit\xE3o|Vestido pirata|Realeza dos mares|Casaco de penas"),Ue("Fez|Chap\xE9u-coco|Chap\xE9u de aba larga|Tric\xF3rnio|Turbante|Tric\xF3rnio com penas|Navio na garrafa|Farol na cabe\xE7a|Chap\xE9u do Capit\xE3o|Coroa de coral"),Ue("Vara de pesca|Garrafa com mensagem|Luneta|\xC2ncora|Sino do navio|Sabre|Leme|Pistola antiga|Tridente|Cajado do polvo"),Ue("Rede de pesca|Barril|Gaiola do papagaio|Remos cruzados|Ba\xFA do tesouro|\xC2ncora gigante|Bandeira do Jolly|Concha gigante|Asas de arraia|Asas de papagaio")],["Feiticeiro","L\xEA as ondas como quem l\xEA um livro.",Ue("Pijama do por\xE3o|T\xFAnica com faixa|Quimono|Poncho|Toga|Vestido de baile|Traje de arlequim|Escamas de sereia|Esqueleto maldito|Manto real"),Ue("Cogumelo|Turbante|Coroa de flores|Capuz|Chap\xE9u de arlequim|Tiara de p\xE9rolas|Cabe\xE7a de ab\xF3bora|Polvo na cabe\xE7a|Coroa de gelo|Chifres de fogo"),Ue("Lanterna|Vela m\xE1gica|Garrafa com mensagem|Sino do navio|Varinha estrelada|Bola de cristal|Ampulheta|Cajado do polvo|Cetro real|Espada de gelo"),Ue("Capa|Caldeir\xE3o|Capa rasgada|Polvo agarrado|Concha gigante|Rel\xF3gio do navio|Bal\xF5es de festa|Asas de fada|Asas de anjo|Asas de drag\xE3o")],["Ca\xE7ador de Tesouros","Se brilha, j\xE1 \xE9 dele.",Ue("Poncho|Capa de chuva|Colete com bot\xF5es|Jaqueta jeans|Colete do tesouro|Casaco pirata cl\xE1ssico|Traje de gala|Vestido pirata|Realeza dos mares|Smoking dourado"),Ue("Chap\xE9u-coco|Chap\xE9u de aba larga|Capacete de mineiro|Chap\xE9u de vaqueiro|Tric\xF3rnio|Cartola|Navio na garrafa|Tric\xF3rnio com espada de ouro e len\xE7o|Abacaxi|Chap\xE9u do Capit\xE3o"),Ue("Martelo de carpinteiro|Lanterna|Machado|Lupa|Saco de moedas|Pistola antiga|Chave gigante|Moeda gigante|Ficha gigante|Cetro real"),Ue("Capa rasgada|Barril|Rede de pesca|Gaiola do papagaio|Ba\xFA do tesouro|Concha gigante|Rel\xF3gio do navio|Capa|Canh\xE3o|Asas de papagaio")],["Fera do Mar","Metade gente, metade lenda.",Ue("Colete salva-vidas|Pijama do por\xE3o|Pele de urso|Traje de mergulho|Escamas de sereia|Carapa\xE7a de lagosta|Casaco de penas|Armadura|Esqueleto maldito|Armadura de ouro"),Ue("Orelhas de coelho|Orelhas de gato|Cogumelo|Caranguejo na cabe\xE7a|Tubar\xE3o|Gaivota no ninho|Capacete com chifres|Polvo na cabe\xE7a|Coroa de coral|Chifres de fogo"),Ue("Estilingue|Coco com canudo|Bumerangue|Gancho|Lan\xE7a|\xC2ncora|Tridente|Cajado do polvo|Espada de gelo|Espada de fogo"),Ue("Remos cruzados|Rede de pesca|Casco de tartaruga|Concha gigante|Polvo agarrado|Cauda de sereia|Asas de arraia|\xC2ncora gigante|Asas de papagaio|Asas de drag\xE3o")]],nd=Ue("Grumete|Marujo|Aventureiro|Cors\xE1rio|Veterano|Capit\xE3o|Comodoro|Almirante|Lorde|Lenda"),id=["Galocha|Tamanco de madeira|Sapato de fivela","Sapato de fivela|Galocha|Tamanco de madeira","T\xEAnis de cano alto|Bota de cano dobrado|Bota de ferro","Bota alta com fivela|Bota de neve|Bota colorida","Bota de cano dobrado|Nadadeira|Patins","Bota de ferro|Bota de mola|Pantufa de tubar\xE3o","Bota espacial|Bota de polvo|Bota de cavaleiro","Bota de cavaleiro|Bota espacial|Bota de polvo","Bota com asas|Bota do tesouro|Bota com asas","Bota de fogo|Bota de fogo|Bota do tesouro"].map(Ue),sd=["Corrente de prata|Dente de tubar\xE3o|Sininho","\xC2ncora|Sininho|Gravata","Gravata|Apito do capit\xE3o|Gravata-borboleta","Corrente de ouro|Cora\xE7\xE3o de baralho|\xC2ncora","Lua de prata|Gota do oceano|Colar de p\xE9rolas","Estrela-guia|Lua de prata|Gota do oceano","Par de ases no peito|Estrela-guia|Gola de babados","Esmeralda|Rubi|Esmeralda","Corrent\xE3o com cifr\xE3o|Medalha de Guerra|Rubi","Fogo eterno|Fogo eterno|Fogo eterno"].map(Ue),rd=["Coco com canudo|Lanterna|Frigideira","Lanterna|Coco com canudo|Par de ases","Tocha|Bumerangue|Pergaminho","Escudo redondo|Garrafa com mensagem|Saco de moedas","Sabre|Vela m\xE1gica|Pandeiro","Machado|Ampulheta|Leme","Pistola antiga|Bola de cristal|Moeda gigante","Bomba|Chave gigante|Trombeta","Espada de gelo|Varinha estrelada|Escudo redondo","Espada de fogo|Cetro real|Cajado do polvo"].map(Ue),t2=Ue("Bermuda rasgada|Cal\xE7a|Cal\xE7a listrada|Cal\xE7a remendada|Cal\xE7a cargo|Cal\xE7a com faixa lateral|Joelheiras de a\xE7o|Cal\xE7a com correntes|Armadura de pernas|Armadura de pernas"),Cn=(n,e)=>{let t=s2(n).indexOf(e);if(t<0)throw Error("pe\xE7a "+n+" "+e);return t},Wu=(n,e)=>{let t=Math.floor((n-1)/10);return(n-1)%10+1>=e?t+1:t},D2=100;function U2(n,e,t,i={}){let s=_c[n],r=Lr[e],o=n%3,l=(g,f,M)=>{let y=Wu(t,f);return y?M(g[y-1]):null},c={...Ir(i)},h=r[5],u=(g,f)=>c[g]=f??0;[c.c2,c.c3,c.c4,c.c5,c.c6,c.c7,c.c8]=h,u("rp",l(s[2],1,g=>Cn("rp",g))??Cn("rp","Camisa de linho")),u("ca",l(t2,1,g=>Cn("ca",g))),u("bt",l(id,2,g=>Cn("bt",g[o]))??Cn("bt","Descal\xE7o")),u("cl",l(sd,3,g=>Cn("cl",g[o]))),u("ma",l(s[4],4,g=>Cn("ma",g))),u("ch",l(s[3],6,g=>Cn("ch",g))),u("cs",l(s[5],7,g=>Cn("cs",g))),u("me",l(rd,8,g=>Cn("ma",g[o])));let d=Wu(t,9),p=Math.ceil(d/2),_=Math.floor(d/2);u("pt",p?Cn("pt",r[6][p-1]):0);let v=_?Si.findIndex(g=>g[0]===r[7][_-1]):0,x=Math.ceil(t/10);for(let g of["xrp","xch","xbt","xca","xcs","xma","xme","xcl","xpt","xcb"])c[g]=0;return c.xrp=v,_>1&&(c.xch=v),_>2&&(c.xbt=v),_>3&&(c.xcs=v),_>4&&(c.xca=v),c.au=t>=5?e:0,c.fo=Math.floor(t/10),c.ps=[0,0,1,5,5,6,4,8,4,6][x-1],c.tf=0,c.bn=0,c}var N2=(n,e,t)=>`${nd[Math.ceil(t/10)-1]} ${_c[n][0]} ${Lr[e][1]}`;function O2(n,e,t){let i=_c[n],s=Lr[e],r=Math.ceil(t/10)-1,o=t%10,l=n%3;return o===1?["Armadura","rp",i[2][r]]:o===2?["Botas","bt",id[r][l]]:o===3?["Acess\xF3rio","cl",sd[r][l]]:o===4?["Arma","ma",i[4][r]]:o===5?["Poder","au",s[8][r]]:o===6?["Chap\xE9u","ch",i[3][r]]:o===7?["Costas","cs",i[5][r]]:o===8?["Segunda m\xE3o","me",rd[r][l]]:o===9?r%2?["Skin","xrp",s[7][(r-1)/2]]:["Companheiro","pt",s[6][r/2]]:["Evolu\xE7\xE3o","fo",t===100?"Forma final":"Vira "+nd[r+1]]}var n2=[null,()=>ae(.13,.5,7),()=>zs(),()=>Gt("raio",.05,n=>{n.moveTo(.05,.36),n.lineTo(-.17,-.04),n.lineTo(-.02,-.04),n.lineTo(-.08,-.36),n.lineTo(.17,.06),n.lineTo(.02,.06)}),()=>B(.13,10),()=>Be(.2,.035,I*1.4),()=>e2(.19),()=>ae(.1,.42,4),()=>B(.16,8),()=>ks("lz",.24,.1,.05),()=>Be(.15,.06,I*1.5)],i2=(n,e)=>{let[,,t,i]=Lr[n],s=new St,r=dt(t,.75),o=dt(i,.6),l=n2[n](),c=v=>(v.castShadow=v.receiveShadow=!1,v),h=1.7+e*.035,u=new St,d=new St,p=new St;s.add(c(a(Be(h,.05+e*.006),r,0,.08,0,I/2))),e>3&&s.add(c(a(Be(h*.8,.035),o,0,.1,0,I/2)));let _=4+e;for(let v=0;v<_;v++){let x=v/_*I*2,g=c(a(l,v%2?o:r,Math.sin(x)*h,.5+v*1.7%4*(.35+e*.07),Math.cos(x)*h,0,x,0));g.scale.setScalar(.75+e*.05),u.add(g)}if(e>4)for(let v=0;v<e;v++){let x=v/e*I*2,g=c(a(l,v%2?r:o,Math.sin(x)*h*1.02,.32,Math.cos(x)*h*1.02,0,x,0));g.scale.setScalar(.6+e*.06),d.add(g)}if(e>5){let v=1.05+e*.06;p.add(c(a(Be(v,.05),o)));for(let x=0;x<8+(e>8)*4;x++){let g=x/(8+(e>8)*4)*I*2,f=c(a(l,r,Math.sin(g)*(v+.2),Math.cos(g)*(v+.2),0,0,0,-g));f.scale.setScalar(.55+e*.05),p.add(f)}e>9&&p.add(c(a(Be(v+.55,.06),r))),p.position.set(0,4.15,-1)}return s.add(u,d,p),s.userData.gira=v=>{u.rotation.y=v*.7,d.rotation.y=-v*.9,p.rotation.z=v*.35,u.position.y=Math.sin(v*1.6)*.12},s},bi={co:["Corpo",Ku,"p","pele"],cb:["Cabelo",lo,"c1","cabelo"],ol:["Olhos",Ju],bo:["Boca",$u],ba:["Barba",co,"c1","cabelo"],ro:["Rosto",ho],ch:["Chap\xE9u",Rr,"c2","roupa"],rp:["Roupa",ro,"c3","roupa","c4"],ca:["Cal\xE7a",ao,"c5","roupa"],bt:["Bota",oo,"c4","roupa"],cs:["Costas",uo,"c6","roupa"],ma:["M\xE3o direita",Fs,"c4","roupa"],pt:["Companhia",Bs,"c7","roupa"],ps:["Pose",fc],cl:["Colar e corrente",mc,"c8","roupa"],me:["M\xE3o esquerda",Fs,"c4","roupa"],bn:["Bandeira",$g],tf:["Trof\xE9u",gc],pf:["Pintura 2D",td],au:["Poder",Lr.map(n=>[n[0]])]},F2={cb:"xcb",ch:"xch",cl:"xcl",rp:"xrp",cs:"xcs",ma:"xma",me:"xme",ca:"xca",bt:"xbt",pt:"xpt"},s2=n=>bi[n][1].map(e=>e[0]),B2=Object.entries(bi).reduce((n,[e,t])=>n+(e==="me"?0:t[1].filter(i=>!/^(Nad|Nenhum|Sem )/.test(i[0])).length),0),eo={p:2,co:1,cb:1,c1:1,ol:0,bo:0,ba:0,ro:0,ch:1,c2:0,rp:0,c3:0,c4:11,ca:0,c5:12,bt:0,cs:0,c6:0,ma:0,pt:0,c7:3,ps:0,cl:0,c8:0,me:0,bn:0,tf:0,pf:0,au:0,fo:0,xcb:0,xch:0,xcl:0,xrp:0,xcs:0,xma:0,xme:0,xca:0,xbt:0,xpt:0},to=n=>n[0]==="x"?Si.length:n==="fo"?11:bi[n]?bi[n][1].length:(n==="p"?Mi.pele:n==="c1"?Mi.cabelo:Mi.roupa).length,Ir=n=>Object.fromEntries(Object.keys(eo).map(e=>{let t=Number(n?.[e]);return[e,Number.isInteger(t)&&t>=0&&t<to(e)?t:eo[e]]})),xe="m",ut=n=>"c"+n,no={ch:{Coroa:"r","Coroa de ossos":ut("Assassino"),"Louros da vit\xF3ria":xe,"Len\xE7o da caveira":xe,"Chap\xE9u do Capit\xE3o":xe,"Tric\xF3rnio com espada de ouro e len\xE7o":xe,"Capacete com chifres":xe,Tubar\u00E3o:xe,"Polvo na cabe\xE7a":xe,"Capacete de escafandro":ut("Explorador"),"Navio na garrafa":xe,"Quepe de almirante":ut("Estrategista"),"Chap\xE9u de mago":ut("Especialista"),Aur\u00E9ola:xe,Abacaxi:xe,"Elmo de cavaleiro":xe,"Gaivota no ninho":xe,"Cabe\xE7a de ab\xF3bora":xe,"Coroa de gelo":xe,"Coroa de coral":xe,"Elmo com asas":xe,"Elmo de samurai":xe,"Capacete espacial":xe,"Chifres de fogo":xe,"Farol na cabe\xE7a":xe},pf:{"Caveira branca":ut("Assassino"),"Mapa na testa":ut("Explorador"),"Runas do mar":xe,Raio:xe},cb:{"Cabelo de fogo":xe,Tent\u00E1culos:xe},ba:{"Barba de fogo":xe,"Barba de coral":xe},ro:{"Olho mec\xE2nico":xe,"Mon\xF3culo de rubi":ut("Especialista"),"M\xE1scara de caveira":ut("Assassino"),"Olho de vidro com engrenagem":ut("Especialista"),"M\xE1scara de baile":xe,"L\xE1grima de ouro":xe},cl:{"Medalha da caveira":ut("Assassino"),Rubi:xe,Esmeralda:xe,"Chaves do ba\xFA":ut("Explorador"),"Medalha de Guerra":xe,"Fogo eterno":xe,"Corrent\xE3o com cifr\xE3o":xe,"Espada de baralho":ut("Estrategista"),"Ficha de poker":ut("Especialista")},rp:{"Casaco do sobrevivente":xe,Armadura:xe,"Realeza dos mares":xe,"Manto do assassino":ut("Assassino"),Escafandrista:ut("Explorador"),"Escamas de sereia":xe,"Farda de almirante":ut("Estrategista"),"Uniforme de crupi\xEA":ut("Especialista"),"Esqueleto maldito":xe,"Armadura de ouro":xe,"Smoking dourado":xe,"Traje espacial":xe,"Armadura de samurai":xe,"Manto real":xe,"Casaco de penas":xe,"Colete do tesouro":xe,"Carapa\xE7a de lagosta":xe},cs:{"Capa do veterano":xe,"Livro dos estudos":ut("Estrategista"),"Capa da caveira":ut("Assassino"),"Mochila de mapas":ut("Explorador"),"Ba\xFA do tesouro":xe,"Asas de arraia":xe,Canh\u00E3o:xe,"Asas de anjo":xe,"Asas de morcego":ut("Assassino"),"Asas de papagaio":xe,"Escudo do navio":xe,"Mochila a jato":ut("Especialista"),"Asas de fada":xe,"Asas de drag\xE3o":xe,"\xC2ncora gigante":xe,"Polvo agarrado":xe,"Cauda de sereia":xe,Foguete:xe},ma:{"B\xFAssola de ouro":ut("Explorador"),Adagas:ut("Assassino"),Tridente:xe,Leme:xe,Mapa:ut("Explorador"),"Espada de fogo":xe,"Espada de gelo":xe,"Cetro real":xe,"Cajado do polvo":xe,"Livro aberto":ut("Estrategista"),"Pena de escrever":ut("Especialista"),Baralho:ut("Estrategista"),"Varinha estrelada":xe,"Bola de cristal":xe,"Chave gigante":xe,"Moeda gigante":xe},ca:{"Pernas de rob\xF4":xe,"Armadura de pernas":xe,"Pernas de esqueleto":xe,"Cal\xE7a de escamas":xe},bt:{"Bota de fogo":xe,"Bota de polvo":xe,"Bota espacial":xe,"Bota com asas":xe,"Bota do tesouro":xe,"Bota de cavaleiro":xe,"Pata de monstro":ut("Assassino")},pt:{"Polvo dourado":xe,F\u00EAnix:xe,Drag\u00E3ozinho:xe,"Ba\xFA mordedor":xe,Robozinho:xe,"Mini pirata":xe,Fantasminha:xe,"Coruja navegadora":ut("Estrategista"),Raposa:ut("Assassino"),Tartaruga:ut("Explorador")},co:{Gigante:xe},ps:{Comemora\u00E7\u00E3o:xe,Capit\u00E3o:xe},x:{Caveirinhas:ut("Assassino"),"Onda do mar":ut("Explorador"),"Madeira de navio":xe,Chamas:xe,Gelo:xe,M\u00E1rmore:ut("Estrategista"),Lava:xe,Gal\u00E1xia:ut("Especialista"),Prata:xe,Rubi:xe,Ouro:xe,Neon:xe,Bronze:xe,"Mapa do tesouro":ut("Explorador")}};no.me=no.ma;var Xu=Object.fromEntries(Object.entries({co:"Fino|M\xE9dio|Forte|Barrigudo|Baixinho",ol:"Atento|Sorridente|Bravo|Espantado|Sereno|C\xEDlios longos|Verde-mar|Confiante|Piscadinha|Sonolento|Azul do mar|Desconfiado",bo:"Sorriso|Reta|De canto|Emburrada|Dentes cerrados|Espanto|L\xEDngua de fora|Sorris\xE3o|Assobio|Batom",cb:"Curto|Longo solto|Rabo de cavalo|Cachos|Moicano|Tran\xE7as duplas|Dreads|Black power|Franja lateral|Espetado|Tran\xE7a \xFAnica|Topete|Chanel|Lateral raspada|Sem cabelo",ba:"Cavanhaque|Bigode|Bigode curvado e cavanhaque|Barba cheia|Por fazer|Barba curta desenhada|Costeletas|Barba tran\xE7ada|Bigod\xE3o|Sem barba",ro:"Tapa-olho|Cicatriz|\xD3culos redondos|\xD3culos escuros|\xD3culos de arma\xE7\xE3o preta|Sardas|Argola de ouro",pf:"Listras de guerra|Cora\xE7\xE3o na bochecha|Vitiligo",ch:"Len\xE7o amarrado|Gorro de marujo|Bon\xE9|Bon\xE9 para tr\xE1s|Touca de l\xE3|Touca com pompom|Bandana na testa|Bandana de n\xF3s|Chap\xE9u de palha|Chap\xE9u da cozinha|Chap\xE9u de festa|Boina|Fones de ouvido|Gorro de festa|Viseira de crupi\xEA|Barquinho de papel",rp:"Camisa listrada|Camisa de linho|Camiseta|Camiseta da Elite|Regata|Marinheiro|Camisa florida|Camisa de naipes|Moletom com capuz|Su\xE9ter de tran\xE7as|Macac\xE3o de estaleiro|Colete aberto|Camisa de time|Avental da cozinha",ca:"Cal\xE7a|Bermuda rasgada|Cal\xE7a listrada|Cal\xE7a remendada|Cal\xE7a larga de marujo|Bermuda florida|Cal\xE7a xadrez|Short esportivo|Jeans dobrado|Bermuda com mei\xE3o",bt:"Bota de couro|Descal\xE7o|Sand\xE1lia|T\xEAnis|Chinelo",cl:"Len\xE7o no pesco\xE7o|Concha|Ossinho|Cachecol|Colar havaiano",ma:"Caneca|Garrafa de suco|Sorvete|Pizza|Remo|Peixe fresco|Celular|Flor do mar|Guarda-chuva",cs:"Mochila escolar|Viol\xE3o|Prancha de surfe|Bandeira",pt:"Papagaio|Gato do por\xE3o|Caranguejo|Cachorro do cais",ps:"De p\xE9|M\xE3o na cintura|Bra\xE7os erguidos|Aceno|Dan\xE7a|Apontando o rumo",bn:"Caveira|\xC2ncora|Espadas|Sol|Elite Pirata"}).map(([n,e])=>[n,e.split("|")])),r2=[["Comum","Bronze","Conquistas iniciais"],["Raro","Prata","Classes e evolu\xE7\xE3o"],["\xC9pico","Dourado","Ranking e expedi\xE7\xF5es"],["Lend\xE1rio","Dourado especial","Grandes conquistas"],["\xDAnico","Efeito exclusivo","Personagens hist\xF3ricos"]],a2=[["Ranking 2026",2,"ch:Coroa|ch:Louros da vit\xF3ria|ch:Chap\xE9u do Capit\xE3o|cl:Medalha de Guerra|ma:Cetro real|rp:Manto real|rp:Armadura de ouro|ma:Moeda gigante|cs:Capa do veterano|bt:Bota do tesouro"],["Classe Assassino",1,"rp:Manto do assassino|cs:Capa da caveira|cs:Asas de morcego|ma:Adagas|ro:M\xE1scara de caveira|ch:Coroa de ossos"],["Classe Explorador",1,"ma:B\xFAssola de ouro|rp:Escafandrista|ch:Capacete de escafandro|cs:Mochila de mapas|ma:Mapa|cl:Chaves do ba\xFA"],["Classe Estrategista",1,"rp:Farda de almirante|ch:Quepe de almirante|cs:Livro dos estudos|ma:Baralho|cl:Espada de baralho|ma:Livro aberto"],["Classe Especialista",1,"ro:Mon\xF3culo de rubi|rp:Uniforme de crupi\xEA|ch:Chap\xE9u de mago|cs:Mochila a jato|cl:Ficha de poker|ma:Pena de escrever"],["Avatares dos vencedores",4,""],["Expedi\xE7\xF5es",2,"cs:Ba\xFA do tesouro|ch:Navio na garrafa|ch:Farol na cabe\xE7a|rp:Escamas de sereia|cs:Asas de papagaio|ma:Leme|ma:Tridente|rp:Colete do tesouro|ch:Gaivota no ninho|rp:Carapa\xE7a de lagosta"],["Rel\xEDquias ultrarraras",3,"ma:Espada de fogo|ma:Espada de gelo|cs:Asas de drag\xE3o|pt:F\xEAnix|ch:Coroa de coral|pt:Polvo dourado"]].map(([n,e,t])=>[n,e,t?t.split("|").map(i=>i.split(":")):[]]),o2=new Map(a2.flatMap(([n,e,t])=>t.map(([i,s])=>[i+s,r2[e][0]+", "+n.replace(" 2026","").replace("Classe ","").replace(" ultrarraras","")]))),l2=(n,e)=>{let t=c2(n,e),i=n[0]!=="x"&&o2.get((n==="me"?"ma":n)+bi[n]?.[1][e][0]);return i?{t:t.t==="r"||t.t==="c"?t.t:"m",x:i}:t.t==="c"?{t:"n",x:"A conquistar"}:t},c2=(n,e)=>{let t=h2(n==="me"?"ma":n,e);if(t.t!=="l"||n==="p")return t;let i=n==="me"?"ma":n,s=n[0]==="x"?null:bi[i]?.[1][e][0];return(n[0]==="x"?e===0:!Xu[i]||Xu[i].includes(s)||/^(Nada|Nenhuma?)$/.test(s))?{t:"l",x:"Inicial"}:{t:"n",x:"A conquistar"}},h2=(n,e)=>{if(n==="au")return e?{t:"m",x:"N\xEDvel 5"}:{t:"l",x:"Livre"};if(n==="tf")return e?{t:"m",x:"Conquista"}:{t:"l",x:"Livre"};if(n==="p"&&e>9)return{t:"m",x:"Miss\xE3o"};let t=(n[0]==="x"?no.x[Si[e][0]]:no[n]?.[bi[n]?.[1][e][0]])||"l";return{t:t[0],x:t==="l"?"Livre":t==="r"?"1\xBA do ranking":t==="m"?"Miss\xE3o":"Classe "+t.slice(1)}},u2=(n,e)=>!["l","n"].includes(l2(n,e).t),ad=n=>{n.fo=0;for(let e in n)(bi[e]||e[0]==="x")&&u2(e,n[e])&&(n[e]=e==="ch"||e==="rp"?1:0);return n},z2=()=>ad(Ir(Object.fromEntries(Object.keys(eo).map(n=>[n,n==="p"?Math.random()*8|0:n==="tf"||Math.random()<(n[0]==="x"?.8:["cs","pt","ro","ba","cl","me","bn","pf"].includes(n)?.45:0)?0:Math.random()*to(n)|0])))),k2=n=>{let e=2166136261;for(let i of String(n).trim().toLowerCase())e^=i.codePointAt(0),e=Math.imul(e,16777619);let t=()=>(e=Math.imul(e^e>>>15,2246822507),e^=e>>>13,(e>>>0)/4294967296);return ad(Ir(Object.fromEntries(Object.keys(eo).map(i=>[i,i==="p"?t()*8|0:i==="tf"||i==="au"||i==="fo"||i==="pf"||i[0]==="x"||(i==="cs"||i==="pt")&&t()<.6?0:t()*to(i)|0]))))},Yi=(n,e,t)=>(t=Math.min(1,Math.max(0,(t-n)/(e-n))),t*t*(3-2*t)),Zi=(n,e,t)=>n+(e-n)*t,oc=(n,e)=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0])return Zi(n[t-1][1],n[t][1],Yi(n[t-1][0],n[t][0],e));return n.at(-1)[1]},Ja=(n,e,t,i,s=2)=>{let r=Math.abs(n/t),o=Math.abs(e/i),l=Math.max(r,o);return l<1e-4?1:Zi(l/Math.pow(r**s+o**s,1/s),1,Yi(1.7,2.8,l)*.7)},d2=[[-1.9,1.06],[-.95,1.04],[-.5,1.02],[-.1,1.03],[.4,.98],[.85,.78]],f2=[[-1.3,.8],[-1,.86],[-.5,.98],[-.15,1.06],[.05,.95],[.2,.45]],p2=[[-1.9,.9],[-1.5,.86],[-1.15,.96],[-.85,.9],[-.3,1.04],[0,1.04]],$a={cabeca:(n,e,t)=>{let i=Math.abs(n/.65),s=Math.abs(e/.61),r=Math.abs(t/.61),o=Math.max(i,r,s),l=2;if(o<1e-4)return[n,e,t];let c=Zi(o/Math.pow(i**l+r**l+s**l,1/l),1,Yi(1.6,3,o)*.6)*1.13,h=Yi(.05,-.75,e);return[n*c*(1-.13*h),e*c*1.04,t*c*(1-.05*h)]},tronco:(n,e,t)=>{let i=Ja(n,t,.85,.475),s=oc(d2,e);return[n*i*s,e-.3*Math.min(1.2,(n/.85)**2)*Yi(.2,.85,e),t*i*Zi(1.42,1.3,Yi(-.5,.5,e))]},braco:n=>(e,t,i)=>{let s=Ja(e,i,n,n)*oc(f2,t);return[e*s,t,i*s]},mao:(n,e,t)=>[n,e,t],perna:(n,e,t)=>{let i=Yi(-1.42,-1.62,e),s=oc(p2,e),r=Ja(n,t,.42,.45)*s,o=t-.14,l=Ja(n,o,.44,.6,2.4);return[Zi(n*r,n*l,i),e,Zi(t*r,o*l+.14,i)]}},m2=(n,e,t)=>.011*Math.sin(n*5.1+e*3.7)*Math.sin(t*4.3+n*2.9+1.3)+.006*Math.sin(e*9.1+t*7.7),Ar=new Map,g2=(n,e,t,i,s)=>{let r=n.uuid+t+e.elements.map(k=>k.toFixed(3)).join(),o=Ar.get(r);if(o)return o;let l=n.index?n.toNonIndexed():n,c=l.attributes.position,h=l.attributes.normal,u=l.attributes.uv,d=new st().getNormalMatrix(e),p=new F,_=l.groups.length>1?l.groups:[{start:0,count:c.count,materialIndex:0}],v=[],x=[],g=[],f=[],M=k=>{p.fromBufferAttribute(c,k).applyMatrix4(e);let b=[p.x,p.y,p.z];return p.fromBufferAttribute(h,k).applyMatrix3(d).normalize(),[...b,p.x,p.y,p.z,u?u.getX(k):0,u?u.getY(k):0]},y=(k,b)=>Math.hypot(k[0]-b[0],k[1]-b[1],k[2]-b[2])>s,E=(k,b)=>k.map((A,z)=>(A+b[z])/2),O=[0,0,0],D=k=>{let[b,A,z]=k,J=b+(O[0]-b)*.12,le=A+(O[1]-A)*.12,U=z+(O[2]-z)*.12,W=p.set(k[3],k[4],k[5]).normalize(),q=W.x,K=W.y,ee=W.z,ne=.004,oe=Math.abs(K)<.9?[-ee,0,q]:[0,ee,-K],de=Math.hypot(...oe),Se=oe.map(X=>X/de*ne),j=[K*Se[2]-ee*Se[1],ee*Se[0]-q*Se[2],q*Se[1]-K*Se[0]],fe=i(J,le,U),G=i(J+Se[0],le+Se[1],U+Se[2]),Q=i(J+j[0],le+j[1],U+j[2]),w=G.map((X,$)=>X-fe[$]),N=Q.map((X,$)=>X-fe[$]);p.set(w[1]*N[2]-w[2]*N[1],w[2]*N[0]-w[0]*N[2],w[0]*N[1]-w[1]*N[0]).normalize();{let X=i(b,A,z),$=1+2*m2(...X);v.push(X[0]*$,X[1]*(1+($-1)*.4),X[2]*$)}x.push(p.x,p.y,p.z),g.push(k[6],k[7])},P=(k,b,A,z)=>{let J=z>0&&y(k,b),le=z>0&&y(b,A),U=z>0&&y(A,k),W=J+le+U;if(!W){O=[0,1,2].map(ne=>(k[ne]+b[ne]+A[ne])/3),D(k),D(b),D(A);return}z--;let q=J&&E(k,b),K=le&&E(b,A),ee=U&&E(A,k);W===3?(P(k,q,ee,z),P(q,b,K,z),P(ee,K,A,z),P(q,K,ee,z)):W===1?J?(P(k,q,A,z),P(q,b,A,z)):le?(P(k,b,K,z),P(k,K,A,z)):(P(k,b,ee,z),P(ee,b,A,z)):J?le?(P(b,K,q,z),P(K,A,k,z),P(K,k,q,z)):(P(k,q,ee,z),P(q,b,A,z),P(q,A,ee,z)):(P(A,ee,K,z),P(ee,k,b,z),P(ee,b,K,z))};for(let k of _){let b=v.length/3;for(let A=k.start;A<k.start+k.count;A+=3)P(M(A),M(A+1),M(A+2),5);f.push([b,v.length/3-b,k.materialIndex])}if(o=new wt,o.setAttribute("position",new at(v,3)),o.setAttribute("normal",new at(x,3)),o.setAttribute("uv",new at(g,2)),_.length>1&&f.forEach(k=>o.addGroup(...k)),o.userData.guarda=1,Ar.size>700){let[k,b]=Ar.entries().next().value;Ar.delete(k),b.dispose()}return Ar.set(r,o),o},Ka=(n,e,t,i=[],s=.2)=>{let r=new _t,o=[],l=(h,u)=>{for(let d of h.children){if(i.includes(d))continue;d.updateMatrix();let p=u.clone().multiply(d.matrix);d.isMesh&&o.push([d,p]),l(d,p)}};l(n,r);let c=o.map(([h,u])=>{let d=new Dt(g2(h.geometry,u,e,t,s),h.material);return d.castShadow=d.receiveShadow=!0,d});for(let h of[...n.children])i.includes(h)||n.remove(h);c.forEach(h=>n.add(h))},qu=(n,e)=>pt(`k${n},${e}`,()=>new Fa(n,e,6,14)),ja=1.72;function Pr(n){let e=Ir(n),t=new St,i=new St;t.add(i),i.scale.setScalar(.94);let s=Mi.pele[e.p],r=Ae(s),o=w=>Mi.roupa[e[w]],l=w=>Ae(o(w)),c=Ae(Mi.cabelo[e.c1]),h=[.88,1,1.14,1.24,1,1.1][e.co];i.scale.set(.94,[.94,.94,.94,.94,.78,1.04][e.co],.94),e.co===5&&i.scale.multiplyScalar(1.04);let u=ro[e.rp][1](o("c3"),o("c4")),d=e.xrp,p=d?hc(d,o("c3")):null,_=w=>{let[N,X,$]=w;return d&&(X===o("c3")||N==="malha")?p:typeof X!="string"?X:N==="liso"?Ae(X):Yg(N,X,$??X)},v=ao[e.ca][1],x=e.xca?hc(e.xca,o("c5")):v.osso?Ae(ge):v.tec?Ns("pt"+v.tec+o("c5"),(w,N,X)=>v.tec==="camu"?ed(w,N,X,o("c5")):Nn[v.tec](w,N,X,o("c5"),"#fff6df")):v.lis?Ns("pl"+o("c5"),(w,N,X)=>dc(w,N,X,o("c5"),"#ffffff99",6,1)):l("c5"),g=w=>{let N=new St;if(N.position.set(w*.4*Zi(1,h,.6),ja,0),N.scale.y=ja/1.9,v.pau&&w>0)N.add(a(m(.8,.8,.86,.1),x,0,-.4,0),a(S(.2,.13,1.2,10),He,0,-1.3,0),a(S(.26,.26,.14,10),V(),0,-.82,0));else{let $=v.curta||v.saia||v.kilt?1:1.6;N.add(a(m(.78,1.75,.84,.1),r,0,-.92,0),a(m(.84,$,.9,.1),x,0,-$/2,0)),v.rasgo&&[-.26,0,.26].forEach((L,me)=>N.add(a(ae(.16,.34,4),x,L,-1.05,.3-me%2*.1,I),a(ae(.16,.3,4),x,L,-1.03,-.3,I))),v.larga&&N.add(a(m(1,.9,1.04,.16),x,0,-1.1,0)),v.cargo&&N.add(a(m(.14,.5,.56,.06),x,w*.46,-.75,0),a(m(.16,.14,.6,.04),x,w*.47,-.52,0)),v.placa&&N.add(a(m(.9,.62,.96,.14),Re(),0,-.4,0),a(B(.36,12),Re(),0,-.88,.22),a(m(.9,.5,.94,.12),Re(),0,-1.32,0)),v.corr&&w>0&&N.add(...Ze(9,L=>a(B(.07,8),Re(),.46,-.15-Math.sin(L/8*I)*.55,.4-L*.1))),v.osso&&N.add(...[-.3,-.62,-.95,-1.25].map(L=>a(m(.9,.07,.96,.02),pe,0,L,0))),v.dobra&&N.add(a(m(.92,.24,.98,.06),"#8fb0d6",0,-1.5,0)),v.meia&&N.add(a(m(.82,.85,.88,.1),Ae(ge),0,-1.3,0),...[0,1].map(L=>a(m(.84,.12,.9,.04),l("c5"),0,-1.05-L*.22,0))),v.pelo&&N.add(...[0,1,2].flatMap(L=>Ze(8,(me,re)=>a(ae(.2,.5,5),L%2?x:Bn(l("c5"),.8),Math.sin(re+L)*.36,-.35-L*.42,Math.cos(re+L)*.38,I)))),v.robo&&N.add(a(m(.9,.55,.96,.1),Re(),0,-.36,0),a(B(.3,12),l("c5"),0,-.82,0),a(m(.86,.6,.92,.1),Re(),0,-1.3,0),a(S(.09,.09,.06,10),dt("#5fd0ff"),0,-1.25,.47,I/2)),v.lado&&N.add(a(m(.06,$,.24,.02),V(),w*.42,-$/2,0)),v.rem&&N.add(a(m(.36,.36,.05,.02),"#c9862f",.05*w,-.7,.45,0,0,.2*w),a(m(.3,.26,.05,.02),"#1f8f84",-.1,-1.2,.45,0,0,-.15)),v.joe&&N.add(a(B(.36,10),Re(),0,-.85,.24));let _e=qi(be(oo[e.bt][1](r,l("c4"))),e.bt===2?0:e.xbt,o("c4"));_e.position.y=-1.9,N.add(_e)}return Ka(N,"perna",$a.perna),N},f=g(-1),M=g(1);i.add(f,M);let y=new St;y.position.y=ja,i.add(y);let E=new St;E.position.y=.85,E.scale.x=h,e.co===3&&(E.scale.z=1.55),y.add(E);let O=_(u.t),D=u.fr?Ns(["fr",e.rp,o("c3"),o("c4"),d].join(),(w,N,X)=>{d&&u.t[1]===o("c3")?Si[d][1](w,N,X,o("c3")):Nn[u.t[0]](w,N,X,u.t[1],u.t[2]??u.t[1]),u.fr(w,N,X)}):O;E.add(a(pt("tronco",()=>new Un(1.7,1.7,.95,6,8,4)),u.ld?[u.ld,u.ld,u.ld,u.ld,D,u.ld].map(w=>typeof w=="string"?d&&w===o("c3")?p:Ae(w):w):[O,O,O,O,D,O]),...ac("rp",o("c3"),d&&u.p.some(w=>w.material===Ae(o("c3")))?d:0,...u.p),...ac("cs",o("c6"),e.xcs,...uo[e.cs][1](l("c6"))),...ac("cl",o("c8"),e.xcl,...mc[e.cl][1](l("c8")))),v.saia&&[0,1,2].forEach(w=>E.add(a(S(.88+w*.12,1+w*.14,.36,14),w%2?Ae(ge):l("c5"),0,-.98-w*.28,0))),v.kilt&&Array.from({length:12},(w,N)=>{let X=N/12*I*2;E.add(a(m(.46,.95,.1,.04),N%2?Ye:l("c5"),Math.sin(X)*.88,-1.25,Math.cos(X)*.56,0,X))});let P=w=>{let N=new St;N.position.set(w*(.8*h+.2),1.42,0);let X=[.54,.64,.76,.72,.64,.72][e.co];N.add(a(m(X,1.7,X,.12),r,0,-.68,0)),u.mg!=="pele"&&N.add(a(m(X+.1,u.curta?.7:1.35,X+.1,.12),_(u.mg),0,u.curta?-.2:-.5,0)),u.pu&&N.add(a(m(X+.2,.34,X+.2,.08),u.pu,0,-1.1,0)),Ka(N,"braco"+X,$a.braco(X/2));let $=a(B(.27,20),r,0,-1.46,.03);$.scale.set(.92,1.08,1),N.add($,...[-.15,-.05,.05,.15].map((L,me)=>a(qu(.068,.13),r,L*1.05,-1.62-(me===1||me===2)*.03,.2,-.95)),a(qu(.075,.14),r,-w*.25,-1.44,.2,-.7,0,w*.5));let _e=new St;return _e.position.set(0,-1.46,.1),N.add(_e),N.userData.mao=_e,N},k=P(-1),b=P(1);y.add(k,b);let A=Fs[e.ma],z=qi(be(A[1](l("c4"))),e.xma,o("c4")),J=e.ma&&![2,3,4,8,11].includes(e.ps),le=e.me&&[0,3,5,7,8,9].includes(e.ps);if(z.rotation.set(J?e.ma===4?.62:.72:.2,0,e.ma===4?0:-.24),z.position.z=.12,b.userData.mao.add(z),e.me||A[2]){let w=qi(be((e.me?Fs[e.me][1]:A[2])(l("c4"))),e.me?e.xme:e.xma,o("c4"));w.rotation.set(le?e.me===4?.62:.72:.3,0,e.me===4?0:.24),w.position.z=.12,k.userData.mao.add(w)}let U=new St;U.position.y=2.6,U.scale.setScalar(1.22),y.add(U);let W=new Qt({roughness:.8,bumpMap:uc(),bumpScale:1.2,map:Pn(["c",e.p,e.ol,e.bo,e.pf].join(),w=>{w.canvas.dataset.p=s,w.scale(2,2),w.fillStyle=s,w.fillRect(0,0,256,256),w.fillStyle="#e0503c",w.globalAlpha=.16,[62,194].forEach(N=>{w.beginPath(),w.arc(N,156,20,0,7),w.fill()}),w.globalAlpha=1,w.save(),td[e.pf][1](w,(...N)=>{w.lineCap="round",w.beginPath(),w.moveTo(N[0],N[1]);for(let X=2;X<N.length;X+=2)w.lineTo(N[X],N[X+1]);w.stroke()}),w.restore(),Fu(w,e.ol,76),Fu(w,e.ol,180),Zg(w,e.bo)},512,512)});U.add(a(pt("cabeca",()=>new Un(1.3,1.22,1.22,6,6,6)),[r,r,r,r,W,r])),y.add(a(S(.29,.36,.5,20),r,0,1.74,0));let q=[2,3,4,5,6,8,10,11,12,13,14,16,19].includes(e.ch)||Rr[e.ch][2],K=qi(be(lo[e.cb][1](c)),e.xcb,Mi.cabelo[e.c1]);q&&([5,11,8,4,10,14,16,18,20,21,24,25].includes(e.cb)?(K.scale.set(.96,.72,.96),K.position.y=-.12):K.position.y=-.06),e.ch===16||e.ch===11&&[4,8].includes(e.cb)||U.add(K),U.add(be(co[e.ba][1](c),ho[e.ro][1](),qi(be(Rr[e.ch][1](l("c2"))),e.xch,o("c2")))),Ka(U,"cabeca",$a.cabeca,[],.16);let ee=a(B(.105,16),r,0,-.06,.71);ee.scale.set(1,.9,.85),U.add(ee,...[-1,1].map(w=>{let N=a(B(.15,14),r,w*.7,-.02,-.02);return N.scale.set(.5,1,.75),N})),Ka(E,"tronco",$a.tronco);let ne=Bs[e.pt][1](l("c7")),oe=null;if(ne){oe=ne[1],qi(oe,e.xpt,o("c7"));let w=new St;w.add(oe),ne[0]==="o"?(w.position.set((e.ps===6?1.16:-1.16)*h,1.78,0),y.add(w)):(w.position.set(e.tf?-1.55:-1.9,ne[0]==="v"?e.tf?3.4:2.4:0,e.tf?1.25:.5),i.add(w)),oe.userData.v=ne[0]}let de=new St;t.add(de),e.tf&&de.add(Ne(jg(e.tf),-2.05,0,-.35));let Se=e.au?i2(e.au,e.fo):null;Se&&t.add(Se),e.fo&&i.scale.multiplyScalar(1+e.fo*.01),e.bn&&de.add(Ne(Kg(e.bn),1.75,0,-.75));let j=Math.random()*6,fe=0,G=[0,0],Q=[[0,0,.08,.08],[0,-.35,.08,.55],[-2.7,-2.7,.3,.3],[0,-2.75,.08,.35],[-.9,-1.35,.15,.1],[-.35,-.2,.35,.3],[-2.75,-.35,.42,.35],[-1.3,-1.3,.5,.5],[.1,-1.5,.12,.05],[-.5,-1.1,.2,-.3],[-1,.8,.12,.12],[-2.8,-2.8,.4,.4],[-1.5,-1.4,.05,.05],[0,0,1.75,1.75],[.1,-1.5,.1,-.75]][e.ps].slice();return J&&(Q[1]=-.62),le&&(Q[0]=-.62),t.userData={av:e,enfeite:de,partes:{cb:U,tr:y,bE:k,bD:b,pE:f,pD:M,pet:oe},acena:()=>fe=1.8,olha:(w,N)=>G=[w,N],anima(w,N=0,X=!1){let $=X?0:1,_e=w*1.5+j;if(y.position.y=ja+Math.sin(_e)*.03*$,U.rotation.y+=(G[0]*.5+Math.sin(_e*.37)*.14*$-U.rotation.y)*.12,U.rotation.x+=(G[1]*.25-U.rotation.x)*.12,U.rotation.z=Math.sin(_e*.5)*.025*$,k.rotation.set(Q[0]+Math.sin(_e)*.05*$,0,-Q[2]-Math.sin(_e*.8)*.025*$),b.rotation.set(Q[1]-Math.sin(_e)*.05*$,0,Q[3]+Math.sin(_e*.8)*.025*$),e.ps===1&&(k.rotation.z=-.62,k.rotation.y=.5),e.ps===4&&(f.rotation.x=.22,M.rotation.x=-.28,y.rotation.y=.18),e.ps===3&&(b.rotation.z=.3+Math.sin(_e*3)*.22*$),e.ps===7){let L=Math.sin(_e*4)*$;y.rotation.z=L*.1,k.rotation.x+=L*.6,b.rotation.x-=L*.6,f.rotation.x=.18*L,M.rotation.x=-.18*L}if(e.ps===9&&(y.rotation.x=.38,M.rotation.x=-.2),e.ps===10&&(f.rotation.x=-.7,M.rotation.x=.6,y.rotation.x=.14),e.ps===13&&(f.rotation.z=-.32,M.rotation.z=.32),Se&&!X&&Se.userData.gira(w),fe>0){fe-=N;let L=Math.min(1,fe*2,(1.8-fe)*4);k.rotation.x+=(-2.75-k.rotation.x)*L,k.rotation.z=-.25*L-Math.sin(w*11)*.3*L-.08,i.position.y=Math.abs(Math.sin(w*6))*.16*L}else i.position.y=e.ps===11?Math.abs(Math.sin(_e*2.6))*.28*$:0;if(oe){let L=oe.userData.v;oe.position.y=(L==="v"?Math.sin(_e*1.2)*.18:Math.abs(Math.sin(_e*1.7))*.05)*$,oe.rotation.y=(L==="o"?.2:.5)+Math.sin(_e*.6)*.25*$}}},t.userData.anima(0),t}var fo=(n,e)=>{n.add(new Ga("#fff3dc","#1d5a60",1.7));let t=new Tr("#fff0cf",2.6);t.position.set(5,9,7),e&&(t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:32}),t.shadow.bias=-.002,t.shadow.normalBias=.03),n.add(t);let i=new Tr("#7fd4d0",1.1);return i.position.set(-6,3,-6),n.add(i),t},po=(n,e,t=!0)=>{let i=new lr({canvas:n,antialias:!0,alpha:t,powerPreference:"low-power"});return i.setPixelRatio(Math.min(devicePixelRatio||1,2)),i.shadowMap.enabled=e,i.shadowMap.type=jl,i},Os=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,mo=n=>n.traverse(e=>{e.isMesh&&[e.material].flat().forEach(t=>{t.map&&!Object.values(Yu).includes(t)&&t.dispose()})}),lc=null,Us=new Map;function G2(n,{w:e=240,h:t=300,close:i=!1}={}){let s=JSON.stringify([Ir(n),e,t,i]);if(Us.has(s))return Us.get(s);if(!lc){let p=document.createElement("canvas"),_=po(p,!1);_.setPixelRatio(1);let v=new zi;fo(v,!1),lc={r:_,s:v,cv:p,c:new Bt(24,1,.1,60)}}let{r,s:o,c:l,cv:c}=lc,h=Pr(n);h.rotation.y=.32,o.add(h),r.setSize(e,t,!1),l.aspect=e/t;let u=i==="costas"?[0,2.9,0,15]:i==="pes"?[0,1.05,0,8.4]:i==="cara"?[0,4.1,0,5.4]:i==="topo"?[0,4.35,0,8]:i==="chap"?[0,5,0,11]:i==="meio"?[0,2.7,0,11.5]:i?[0,4.3,0,9.8]:[0,3,0,16.6];i==="costas"&&(h.rotation.y=I-.5),!i&&(h.userData.av.bn||h.userData.av.tf)&&(u[3]=19.5,u[1]=2.95),!i&&h.userData.av.fo&&(u[3]=Math.max(u[3],16.8+h.userData.av.fo*.3),u[1]=3+h.userData.av.fo*.035),l.position.set(0,u[1]+.7,u[3]),l.lookAt(...u.slice(0,3)),l.updateProjectionMatrix(),r.render(o,l);let d=c.toDataURL("image/webp",.86);return o.remove(h),mo(h),Us.size>400&&Us.delete(Us.keys().next().value),Us.set(s,d),d}var vc=(n,e)=>{let t=!1,i=0,s=0,r=!1,o=c=>{i=requestAnimationFrame(o);let h=Math.min(.05,(c-s)/1e3||0);s=c,e(c/1e3,h)},l=()=>{let c=r&&!document.hidden;c&&!t?(t=!0,s=performance.now(),i=requestAnimationFrame(o)):!c&&t&&(t=!1,cancelAnimationFrame(i))};new IntersectionObserver(c=>{r=c.at(-1).isIntersecting,l()}).observe(n),document.addEventListener("visibilitychange",l)},od=(n,e)=>{let t=null,i=0;n.style.touchAction="pan-y",n.addEventListener("pointerdown",s=>{t=[s.clientX,s.clientY],i=0}),addEventListener("pointermove",s=>{if(!t)return;let r=s.clientX-t[0];i+=Math.abs(r)+Math.abs(s.clientY-t[1]),t=[s.clientX,s.clientY],e.gira(r*.01)}),addEventListener("pointerup",s=>{t&&i<8&&s.target===n&&e.toca?.(s),t=null}),addEventListener("pointercancel",()=>t=null)},io=(n,e=new Set)=>{n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),i=new Map,s=[];n.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||e.has(r)||e.has(r.geometry))return;let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();for(let l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&!(l==="uv"&&r.material.map)&&o.deleteAttribute(l);o.clearGroups(),o.applyMatrix4(r.matrixWorld.clone().premultiply(t)),i.has(r.material)||i.set(r.material,[]),i.get(r.material).push(o),s.push(r)}),s.forEach(r=>r.parent.remove(r)),i.forEach((r,o)=>n.add(a(Ou(r),o)))};function _2(n,e){e.visible=!1;let t=new St,i=Ae("#5a3420"),s=Ae("#8a5530"),r=V();n.add(t),n.background=Pn("poente",(g,f,M)=>{let y=g.createLinearGradient(0,0,0,M);[[0,"#232a4a"],[.3,"#5b4468"],[.5,"#c9703f"],[.62,"#f7b758"],[.7,"#e58a45"],[1,"#2a2030"]].forEach(O=>y.addColorStop(...O)),g.fillStyle=y,g.fillRect(0,0,f,M);let E=g.createRadialGradient(f*.36,M*.56,4,f*.36,M*.56,M*.4);E.addColorStop(0,"#fff2c0ee"),E.addColorStop(.25,"#ffd06a88"),E.addColorStop(1,"#ffb04a00"),g.fillStyle=E,g.fillRect(0,0,f,M),g.fillStyle="#2b2745";for(let[O,D,P]of[[.02,.2,.13],[.24,.13,.08],[.88,.26,.12]])g.globalAlpha=.55,g.beginPath(),g.ellipse(f*O,M*.13,f*D,M*P*.35,0,0,7),g.fill();g.globalAlpha=1},512,512);let o=new An(120,60,40,20);o.rotateX(-I/2);let l=new Dt(o,new Qt({color:"#2c4a66",flatShading:!0,roughness:.35,metalness:.1}));l.position.set(0,-3.4,-42),n.add(l);let c=o.attributes.position.array.slice();for(let g=0;g<15;g++)t.add(a(m(1.72,.3,17,.04),g%3?g%3>1?"#7b4829":"#6e3f24":s,(g-7)*1.75,-1.32,-2));t.add(en([-14,1.25,-8.6],[14,1.25,-8.6],.2,s),en([-14,-.95,-8.6],[14,-.95,-8.6],.16,i),...Array.from({length:15},(g,f)=>a(S(.13,.2,2.2,8),i,(f-7)*1.75,.1,-8.6))),t.add(a(S(.5,.6,26,14),i,-6.3,8,-7),a(S(.62,.62,.35,14),r,-6.3,2.2,-7),a(S(.2,.2,12,10),i,-6.3,9.2,-6.7,0,0,I/2),en([4.6,-1,-7.4],[4.9,12,-7.4],.2,i),a(S(.3,.3,.3,12),r,4.7,3,-7.4));let h=[],u=(g,f)=>h.push(...g,...f);for(let g=0;g<5;g++)u([-11+g*1.1,1.2,-8.4],[-6.6+g*.12,14,-7]);for(let g=1;g<11;g++){let f=g/13;u([-11+4.4*f,1.2+12.8*f,-8.4+1.4*f],[-6.6+.48*f,1.2+12.8*f,-8.4+1.4*f])}u([5,11.5,-7.4],[12,1.2,-8.4]),u([5,11.5,-7.4],[10,1.2,-8.4]);let d=new wt;d.setAttribute("position",new at(h,3)),t.add(new fr(d,new ws({color:"#3a2418"}))),t.add(Ne(be(a(m(2.5,1.15,1.6,.08),He,0,.58,0),a(S(.8,.8,2.5,14),"#6e3f24",0,1.75,-.95,0,0,I/2),...[-.95,.95].flatMap(g=>[a(m(.2,1.22,1.68,.04),r,g,.6,0),a(S(.84,.84,.2,14),r,g,1.75,-.95,0,0,I/2)]),a(m(2.56,.14,1.66,.04),r,0,1.16,0),a(m(.5,.56,.12,.06),r,0,.85,.84),...Array.from({length:44},(g,f)=>a(S(.17,.17,.07,10),r,Math.sin(f*2.4)*Math.sqrt(f/44)*1.02,1.42-f*.006,Math.cos(f*2.4)*Math.sqrt(f/44)*.62,.4+f%3*.4,0,f*.9)),...Array.from({length:12},(g,f)=>a(S(.18,.18,.07,10),r,-1.5+f*.31+f%2*.1,.05,1.15+f%3*.25,f%2*.25))),-3.7,-1.15,-3.2,0,.45)),t.add(a(S(2.35,2.5,.42,40),"#6e3f24",0,-.24,0),a(S(2.2,2.2,.06,40),"#a8703f",0,-.01,0),a(Be(2.38,.07),r,0,-.05,0,I/2),a(S(2.85,3,.5,40),i,0,-.7,0),a(Be(2.9,.08),r,0,-.46,0,I/2),a(Be(3,.07),r,0,-.95,0,I/2),...Array.from({length:7},(g,f)=>a(m(.03,.02,3.7,.01),Ye,(f-3)*.58,.025,0)));let p=new An(4.6,3.1,14,6),_=new Dt(p,new Qt({map:Pn("jolly",(g,f,M)=>{g.fillStyle="#14151d",g.fillRect(0,0,f,M),so(g,f,M,M/175)},400,252),side:Xt,roughness:.9}));_.position.set(2.5,6.1,-7.2),t.add(_);let v=p.attributes.position.array.slice();io(t,new Set([_]));let x=new Ls("#ffb45a",30,14,1.6);return x.position.set(-4,4,3),n.add(x),g=>{let f=p.attributes.position;for(let y=0;y<f.count;y++){let E=(2.3-v[y*3])/4.6;f.array[y*3+2]=Math.sin(E*7-g*3)*.4*E,f.array[y*3+1]=v[y*3+1]+Math.sin(E*5-g*2.2)*.15*E}f.needsUpdate=!0,p.computeVertexNormals();let M=o.attributes.position;for(let y=0;y<M.count;y++)M.array[y*3+1]=Math.sin(c[y*3]*.4+g*.8)*.2+Math.sin(c[y*3+2]*.6-g*.6)*.2;M.needsUpdate=!0}}function V2(n,e,{runas:t=0,cena:i=!1}={}){let s=po(n,!0),r=new zi,o=new Bt(26,1,.1,60);fo(r,!0);let l=be(a(S(2.1,2.3,.3,28),He,0,-.15,0),a(S(2.12,2.12,.08,28),"#a8703f",0,0,0),...Array.from({length:7},(M,y)=>a(m(.03,.02,3.9,.01),Ye,(y-3)*.58,.045,0)));r.add(l);let c=new St;r.add(c);let h=i?_2(r,l):null,u=[0,1,2].map(M=>{let y=new Qt({color:"#33565a",roughness:.4}),E=a(pt("runa",()=>new Rs(.26)),y);return E.scale.y=1.35,r.add(E),E}),d,p=.35,_=0,v=t,x=M=>{d&&(c.remove(d),mo(d)),d=Pr(M),c.add(d)};x(e);let g=()=>{let M=n.clientWidth||300,y=n.clientHeight||380;s.setSize(M,y,!1),o.aspect=M/y;let E=Math.max(17.5,15/Math.min(1,o.aspect*1.05));o.position.set(0,i?4.7:4.3,i?E+1.2:E),o.lookAt(0,i?2.05:2.85,0),o.updateProjectionMatrix()};new ResizeObserver(g).observe(n),g(),od(n,{gira:M=>{p+=M,_=M},toca:()=>d.userData.acena()}),n.addEventListener("pointermove",M=>{let y=n.getBoundingClientRect();d.userData.olha(((M.clientX-y.left)/y.width-.5)*2,((M.clientY-y.top)/y.height-.4)*2)});let f=(M,y)=>{_*=.94,p+=_*.4,c.rotation.y=p,d.userData.anima(M,y,Os()),h?.(Os()?0:M),u.forEach((E,O)=>{let D=O<v,P=M*(Os()?0:.35)+O*2.094;E.position.set(Math.sin(P)*2.2,1.1+Math.sin(M+O)*.12,Math.cos(P)*2.2),E.rotation.y=M*.5,E.visible=D,D&&(E.material.color.set(["#5fd0c4","#ffcf5c","#ff8a6a"][O]),E.material.emissive.set(["#1f8f84","#c98a1f","#c5351f"][O]),E.material.emissiveIntensity=1)}),s.render(r,o)};return f(0,0),vc(n,f),{troca:x,runas:M=>v=M,acena:()=>d.userData.acena(),vira:M=>{p=M,_=0}}}var on=[[-17.6,3.5,2.9,.6],[-17,3.3,3.5,-1.6],[-15,3,3.9,-2.9],[-12,2.75,4.2,-3.5],[-9.1,2.7,4.35,-3.7],[-9,.12,4.35,-3.7],[-5,0,4.5,-3.8],[0,0,4.5,-3.8],[5,0,4.5,-3.8],[9.4,.12,4.2,-3.7],[9.5,1.75,4.2,-3.7],[12,1.85,3.6,-3.4],[14.5,2.1,2.6,-2.9],[16.8,2.5,1.35,-1.9],[18.8,3,.1,-.3]],en=(n,e,t,i,s=7)=>{let r=new F(...n),o=new F(...e),l=a(S(t,t,1,s),i);return l.scale.y=r.distanceTo(o),l.position.copy(r).lerp(o,.5),l.quaternion.setFromUnitVectors(new F(0,1,0),o.sub(r).normalize()),l},so=(n,e,t,i,s="#f3e7c8",r="#14151d")=>{n.save(),n.translate(e/2,t/2),n.scale(i,i),n.strokeStyle=s,n.lineCap="round",n.lineWidth=11;for(let o of[-1,1]){n.beginPath(),n.moveTo(-68*o,58),n.lineTo(68*o,-26),n.stroke(),n.fillStyle=s;for(let[l,c]of[[-70*o,50],[-64*o,66],[70*o,-34],[64*o,-18]])n.beginPath(),n.arc(l,c,9,0,7),n.fill()}n.fillStyle=r,n.beginPath(),n.arc(0,-8,50,0,7),n.fill(),n.fillStyle=s,n.beginPath(),n.ellipse(0,-14,42,38,0,0,7),n.fill(),n.beginPath(),n.roundRect(-24,10,48,34,8),n.fill(),n.fillStyle=r;for(let o of[-1,1])n.beginPath(),n.ellipse(17*o,-8,11,12,0,0,7),n.fill(),n.fillRect(8*o-1.5,28,3,16);n.fillRect(-1.5,28,3,16),n.beginPath(),n.moveTo(0,4),n.lineTo(-6,16),n.lineTo(6,16),n.fill(),n.fillStyle="#b3201c",n.beginPath(),n.moveTo(-44,-20),n.quadraticCurveTo(0,-36,44,-20),n.quadraticCurveTo(38,-58,0,-58),n.quadraticCurveTo(-38,-58,-44,-20),n.fill(),n.restore()},v2=(n,e,t,i)=>{let s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#2a2b38"),s.addColorStop(1,"#15161f"),n.fillStyle=s,n.fillRect(0,0,e,t),n.strokeStyle="#0b0c12",n.lineWidth=3;for(let r=1;r<8;r++)n.beginPath(),n.moveTo(r*e/8,0),n.lineTo(r*e/8,t),n.stroke();n.strokeStyle="#d6a13a",n.lineWidth=8,n.strokeRect(10,10,e-20,t-20),n.lineWidth=2,n.strokeRect(22,22,e-44,t-44),i?.(n,e,t)};function ld(n){let e=new St,t=Ae("#a8703f"),i=Ae("#5a3420"),s=Ae("#3a2016"),r=V(),o=[],l=12,c=[],h=[];on.forEach(([G,Q,w,N])=>{for(let X=0;X<=l;X++){let $=X/l*I,_e=Math.cos($);c.push(G,Q-(Q-N)*Math.pow(Math.sin($),.8),w*Math.sign(_e)*Math.pow(Math.abs(_e),.55))}});for(let G=0;G<on.length-1;G++)for(let Q=0;Q<l;Q++){let w=G*(l+1)+Q,N=w+l+1;h.push(w,w+1,N,N,w+1,N+1)}let u=new wt;u.setAttribute("position",new at(c,3)),u.setIndex(h);let d=[];for(let G=1;G<l;G++)d.push(0,G+1,G);u.setIndex([...h,...d]);let p=u.toNonIndexed();p.computeVertexNormals(),e.add(a(p,new Qt({color:"#6b3d22",roughness:.8,flatShading:!0,side:Xt})));let _=[],v=[];for(let G=0;G<on.length-1;G++){let[Q,w,N]=on[G],[X,$,_e]=on[G+1];[[Q,w,N],[X,$,_e],[Q,w,-N],[Q,w,-N],[X,$,_e],[X,$,-_e]].forEach(([me,re,ce])=>{_.push(me,re-.02,ce),v.push(me/6,ce/9+.5+re%1)})}let x=new wt;x.setAttribute("position",new at(_,3)),x.setAttribute("uv",new at(v,2)),x.computeVertexNormals();let g=Pn("tabuas",(G,Q,w)=>{G.fillStyle="#a8703f",G.fillRect(0,0,Q,w);for(let N=0;N<12;N++)G.fillStyle=["#b47a46","#9c6636","#a8703f"][N%3],G.fillRect(0,N*w/12,Q,w/12-3),G.fillStyle="#6d4124",G.fillRect(0,(N+1)*w/12-3,Q,3),G.fillRect(N*97%Q,N*w/12,3,w/12)});g.wrapS=g.wrapT=Fi,e.add(a(x,new Qt({map:g,roughness:.8,side:Xt})));let f=(G,Q,w)=>{let[N,X,$,_e]=on[G],L=Math.pow(1-Math.pow(Q,2.5),.275);return[N,X-(X-_e)*Q,w*($*L+.05)]};for(let G=0;G<on.length-1;G++)for(let Q of[1,-1])e.add(en([on[G][0],on[G][1],on[G][2]*Q],[on[G+1][0],on[G+1][1],on[G+1][2]*Q],.15,r));let M=[.8,.55,.2,0,-.15,-.15,-.3,-.35,-.3,-.15,-.15,.1,.5,1.2,2.2],y=(G,Q)=>{let[w,N,X,$]=on[G],_e=Math.max(0,Math.min(1,(N-Q)/(N-$))),L=Math.asin(Math.pow(_e,1.25));return[w,Q,X*Math.pow(Math.cos(L),.55)+.04]};for(let G=0;G<on.length-1;G++)e.add(en(y(G,M[G]),y(G+1,M[G+1]),.1,"#a3271f"),en(y(G,M[G]-1.75+(G>12?.5:0)),y(G+1,M[G+1]-1.75+(G>11?.5:0)),.09,r));let E=Ae("#ffd977",{emissive:"#ffab2e",emissiveIntensity:n?1.7:.4});for(let G of[-15.4,-13.4,-11.4])e.add(Ne(be(a(m(1.25,1.35,.2,.08),r),a(m(.98,1.08,.24,.05),E),a(m(.09,1.1,.3,.02),s),a(m(1,.09,.3,.02),s)),G,1.45,G<-15?3.72:G<-13?3.95:4.12,.06,G<-15?-.12:-.08));let O=(G,Q,w,N,X)=>{e.add(en([G,w+1.25,N],[Q,w+1.25,N],.13,t));for(let $=0;$<=X;$++)e.add(a(S(.09,.13,1.2,7),i,G+(Q-G)*$/X,w+.6,N))};O(-8.6,9.1,.05,-4.25,13),O(-17,-9.4,2.85,-3.7,6),O(9.8,13.6,1.9,-3,3),e.add(en([-17.3,4.7,-3],[-17.3,4.7,2.9],.13,r));for(let G=0;G<5;G++)e.add(a(S(.09,.13,1.3,7),i,-17.3,4.05,-3+G*1.47));let D=(G,Q,w,N=1)=>Ne(be(a(m(.55,.7,.55,.1),Ae("#ffe08a",{emissive:"#ffb52e",emissiveIntensity:n?2.2:.5})),a(ae(.5,.4,4),r,0,.55,0,0,I/4),a(m(.66,.12,.66,.03),r,0,-.4,0),a(S(.07,.09,1.4,8),i,0,-1.1,0)),G,Q,w,0,0,0,N);e.add(D(-17.2,6.1,2.7),D(-17.2,6.1,-2.9),D(9.6,3.6,-3.6,.85),D(-9.2,4.6,-3.8,.85));for(let G of[-7,-3.6,-.2,3.2,6.6])e.add(Ne(be(a(m(1.3,1.2,.16,.05),r),a(m(1.02,.92,.2,.03),Ae("#0d0a0c")),a(S(.27,.36,1.5,14),Ae("#33363f",{metalness:.5,roughness:.4}),0,-.05,.55,I/2),a(Be(.27,.07),r,0,-.05,1.28),a(m(1.25,.12,1,.04),"#8c1f1a",0,.82,.42,-.35)),G,-1.25,4.25));for(let G=0;G<5;G++)e.add(a(m(.62,.16,1.7,.04),t,-8.7+G*.55,2.25-G*.5,-2.9));let P=Ne(be(a(Be(.95,.11),i),...[0,1,2,3].map(G=>a(S(.06,.06,2.6,8),i,0,0,0,0,0,G*I/4)),a(Be(.5,.06),r),a(S(.2,.2,.22,12),r,0,0,0,I/2)),-13.7,4.65,2.1,0,.35);e.add(P,a(m(.4,1.9,.4,.06),i,-13.8,3.75,1.8));let k=(G,Q,w,N=1)=>Ne(be(a(S(.62,.62,1.5,14),He,0,.75,0),a(S(.68,.68,.12,14),Re(),0,.4,0),a(S(.68,.68,.12,14),Re(),0,1.1,0)),G,Q,w,0,0,0,N);e.add(k(-5.4,0,-3.2),k(-4,0,-3.4,.85),k(6.2,0,-3.2),k(10.6,1.8,-2.2,.9)),e.add(Ne(be(a(m(2,1,1.3,.08),He,0,.5,0),a(S(.64,.64,2,14),He,0,1.05,-.45,0,0,I/2),a(m(.2,1.15,1.36,.04),r,-.6,.55,0),a(m(.2,1.15,1.36,.04),r,.6,.55,0),...Array.from({length:14},(G,Q)=>a(S(.17,.17,.07,10),r,-.75+Q%7*.25,1.1+Q%3*.07,.35+Q%2*.22,.5+Q,0,Q*.7))),2.6,0,-3.1,0,-.2));let b=(G,Q,w,N,X,$,_e)=>{let L=new An(N,X,14,8),me=new Dt(L,new Qt({map:Pn($,(re,ce,he)=>v2(re,ce,he,_e),512,Math.round(512*X/N)),side:Xt,roughness:.9}));me.position.set(G,Q,w+.25),me.castShadow=!0,e.add(me,en([G-N/2-.6,Q+X/2+.1,w],[G+N/2+.6,Q+X/2+.1,w],.17,i),en([G-N/2-.3,Q-X/2-.1,w],[G+N/2+.3,Q-X/2-.1,w],.14,i),...[-1,1].map(re=>a(B(.24,10),r,G+re*(N/2+.6),Q+X/2+.1,w))),o.push({g:L,o:L.attributes.position.array.slice(),w:N,h:X,f:G})},A=(G,Q,w,N,X)=>e.add(a(S(X*.6,X,N,12),i,G,Q+N/2,w),a(B(X*.95,10),r,G,Q+N,w),...[.12,.3].map($=>a(S(X*1.08,X*1.08,.18,12),r,G,Q+N*$,w)));A(-.4,0,-2,18.2,.46),A(8.6,0,-2,15.2,.4),A(-11.6,2.7,-2.2,11.8,.36);let z=G=>(Q,w,N)=>Cr(Q,0,w/2,N/2,N*G,"#d6a13a");b(-.4,8.6,-1.9,10,5.2,"vGrande",(G,Q,w)=>so(G,Q,w,w/190)),b(-.4,13.9,-1.9,7.4,3.7,"vAlta",z(.3)),b(8.8,7.9,-1.9,6.6,4.2,"vProa",z(.3)),b(8.8,12.1,-1.9,4.8,2.7,"vProa2"),b(-11.6,11,-2.1,6,3.7,"vPopa",z(.3)),e.add(a(S(1.15,.85,1,14),i,-.4,16.6,-2),a(Be(1.15,.09),r,-.4,17.1,-2,I/2)),e.add(en([15,2.4,0],[24.4,5.9,0],.24,i),a(B(.32,10),r,24.4,5.9,0)),((G,Q,w)=>{let N=new wt;N.setAttribute("position",new at([...G,...Q,...w],3)),N.computeVertexNormals(),e.add(a(N,Ae("#22232e",{side:Xt,roughness:.9})),en(G,Q,.06,r),en(Q,w,.06,r),en(G,w,.06,r))})([23.6,5.6,0],[9.4,14.2,-1.4],[13.6,5.3,.5]);let le=Ae("#ff5a2e",{emissive:"#ff3a10",emissiveIntensity:2});e.add(Ne(be(a(S(.42,.75,2.4,10),r,-.2,-.9,0,0,0,-.75),a(m(1.5,.95,1.05,.25),r,.95,.2,0,0,0,-.1),a(m(1.15,.5,.8,.15),r,1.85,.1,0,0,0,-.15),a(m(1,.2,.7,.08),r,1.75,-.42,0,0,0,-.4),...[-1,1].flatMap(G=>[a(ae(.2,1.3,8),ge,.35,.95,G*.42,0,0,.9),a(B(.15,8),le,1.3,.45,G*.5),a(ae(.08,.3,6),ge,2.2,-.25,G*.25,I),a(ae(.3,.8,5),"#a3271f",.35,.2,G*.75,G*1.1)])),19.2,2.7,0,0,0,.12,1.1));let U=[],W=(G,Q)=>U.push(...G,...Q);[[-.4,14.5,4.4],[8.6,12,3.6],[-11.6,12,3]].forEach(([G,Q,w],N)=>{let X=N===2?2.8:0,$=N===2?-3.8:-4.25;for(let _e=-2;_e<=2;_e++)W([G+_e*.12,Q,-2],[G+_e*w/4,X+1.2,$]);for(let _e=1;_e<9;_e++){let L=_e/10,me=w/2*(1-L);W([G-me,X+1.2+(Q-X-1.2)*L,$+(-2-$)*L],[G+me,X+1.2+(Q-X-1.2)*L,$+(-2-$)*L])}}),W([24.2,5.9,0],[8.6,15,-2]),W([8.6,15,-2],[-.4,17.8,-2]),W([-.4,17.8,-2],[-11.6,14.3,-2.2]),W([-11.6,14.3,-2.2],[-17.4,4.7,0]);let q=[[[-17.2,6.6,2.7],[-11.6,9,-1.6]],[[-11.6,9,-1.6],[-.4,6.9,-1.2]],[[-.4,6.9,-1.2],[8.6,6.9,-1.2]],[[8.6,6.9,-1.2],[18,5,0]]],K=[];q.forEach(([G,Q],w)=>{let N=G;for(let X=1;X<=9;X++){let $=X/9,_e=G.map((L,me)=>L+(Q[me]-L)*$);_e[1]-=Math.sin($*I)*.9,W(N,_e),N=_e,X<9&&K.push(_e)}});let ee=new wt;ee.setAttribute("position",new at(U,3)),e.add(new fr(ee,new ws({color:"#c9a46a",transparent:!0,opacity:.6})));let ne=new Ia(B(.15,8),Ae("#ffe9a8",{emissive:"#ffc04a",emissiveIntensity:n?2.4:.5}),K.length),oe=new _t;K.forEach((G,Q)=>ne.setMatrixAt(Q,oe.makeTranslation(G[0],G[1]-.18,G[2]))),e.add(ne),e.add(en([-17.3,3.6,0],[-19,11,0],.12,i),a(B(.22,10),r,-19,11,0));let de=new An(4.6,2.9,14,5),Se=new Dt(de,new Qt({map:Pn("jolly",(G,Q,w)=>{G.fillStyle="#14151d",G.fillRect(0,0,Q,w),so(G,Q,w,w/175)},400,252),side:Xt,roughness:.9}));Se.position.set(-21.1,9.3,0),Se.castShadow=!0,e.add(Se);let j=de.attributes.position.array.slice(),fe=new Set([...o.map(G=>G.g),de]);return P.traverse(G=>fe.add(G)),io(e,fe),{N:e,anima(G){o.forEach(({g:w,o:N,w:X,h:$,f:_e})=>{let L=w.attributes.position;for(let me=0;me<L.count;me++){let re=N[me*3]/(X/2),ce=N[me*3+1]/($/2);L.array[me*3+2]=(1-re*re)*(1-ce*ce*.9)*(1.15+Math.sin(G*.9+_e)*.18)}L.needsUpdate=!0,w.computeVertexNormals()});let Q=de.attributes.position;for(let w=0;w<Q.count;w++){let N=(2.3-j[w*3])/4.6;Q.array[w*3+2]=Math.sin(N*7-G*3.2)*.5*N,Q.array[w*3+1]=j[w*3+1]+Math.sin(N*5-G*2.4)*.16*N-N*.25,Q.array[w*3]=j[w*3]}Q.needsUpdate=!0,de.computeVertexNormals(),P.rotation.z=Math.sin(G*.3)*.5}}}var y2=n=>{let e=new ur(new As({fog:!1,map:Pn("lugar"+n,(t,i)=>{let s=n===1?["#ffd968","#b87a12"]:n===2?["#eef1f5","#8d949e"]:n===3?["#eda56c","#8f4a1c"]:["#20222d","#20222d"];t.beginPath(),t.arc(i/2,i/2,i*.47,0,7),t.fillStyle="#090b10",t.fill();let r=t.createLinearGradient(0,0,0,i);r.addColorStop(0,s[0]),r.addColorStop(1,s[1]),t.beginPath(),t.arc(i/2,i/2,i*.42,0,7),t.fillStyle=r,t.fill(),t.lineWidth=5,t.strokeStyle="#f2c14e",t.stroke(),t.fillStyle=n<4?"#1b1206":"#f2c14e",t.font=`800 ${i*.44}px "Alegreya Sans",system-ui,sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(n+"\xBA",i/2,i*.53)},128,128)}));return e.scale.setScalar(1.9),e.position.y=7.2,e};function H2(n,e,{hora:t,aoTocar:i}={}){let s=po(n,!0,!1),r=new zi,o=new Bt(30,1,.1,140),l=t??new Date().getHours()+new Date().getMinutes()/60,c=l<5.5||l>=18.7,h=!c&&(l>=16.5||l<7.5),u=c?["#090b10","#b4582a"]:h?["#e58a5c","#f4cf9a"]:["#5fb7bd","#e4efd6"];r.background=Pn("ceu"+u,(z,J,le)=>{let U=z.createLinearGradient(0,0,0,le);if(U.addColorStop(0,u[0]),U.addColorStop(1,u[1]),z.fillStyle=U,z.fillRect(0,0,J,le),c){z.fillStyle="#fff";for(let W=0;W<60;W++)z.globalAlpha=.25+W%5*.12,z.fillRect(W*83%J,W*47%(le*.4),1.4,1.4);z.globalAlpha=1}},512,512),r.fog=new cr(u[1],52,125);let d=fo(r,!0);d.position.set(9,20,17),d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-27,right:27,top:20,bottom:-16,far:62}),c?(d.color.set("#cfe2ff"),d.intensity=1.7):h&&d.color.set("#ffd0a0");let p=a(B(2.6,20),new Bi({color:c?"#f2c14e":"#fff0b8",fog:!1}),42,20,-62);p.castShadow=!1,r.add(p);let _=new An(170,120,56,40);_.rotateX(-I/2);let v=new Dt(_,new Qt({color:c?"#142a38":"#1f8f8f",flatShading:!0,roughness:.42,metalness:.08}));v.position.set(0,-3.1,-24),v.receiveShadow=!0,r.add(v);let x=_.attributes.position.array.slice(),g=(z,J,le)=>Ne(be(a(pt("il",()=>new Cs(5,3,7)),"#d9b878",0,0,0),a(pt("il2",()=>new Cs(3.6,4.6,6)),"#3f8f5c",.4,1.6,-.5),a(S(.16,.24,4,6),He,-3,2.4,1,0,0,.18),...[0,1,2,3,4].map(U=>a(m(2,.12,.5,.05),"#3a8a4a",-3.35+Math.cos(U*1.257)*.8,4.35,1+Math.sin(U*1.257)*.8,0,-U*1.257,-.3))),z,-2.8,J,0,0,0,le);r.add(g(-31,-38,1.7),g(38,-46,2.1),g(-8,-66,2.3));let f=ld(c),M=f.N;if(r.add(M),c){let z=new Ls("#ffc56b",150,34,1.6);z.position.set(-1,6.5,9),M.add(z);let J=new Ls("#ffb04a",45,16,1.6);J.position.set(-13,7,7),M.add(J)}let y=[],E=z=>{y.forEach(W=>{M.remove(W),W.traverse(q=>q.isSprite&&q.material.dispose()),mo(W)}),y=[],z=z.slice(0,9);let J=z.length,le=J>4,U=J-1-(le?1:0);z.forEach((W,q)=>{let K=Pr(W.av);K.scale.setScalar(.8),K.userData.enfeite.visible=!1;let[ee,ne,oe]=q===0?[-11.5,2.74,1.3]:le&&q===J-1?[12.1,1.85,.9]:[U>1?-6.9+14.4*(q-1)/(U-1):0,0,q%2?2.5:.5];K.position.set(ee,ne,oe),K.rotation.y=-ee*.022,W.lugar&&K.add(y2(W.lugar)),K.userData.quem=W,M.add(K),y.push(K)})};E(e);let O=0,D=0,P=()=>{let z=n.clientWidth||360,J=n.clientHeight||420;s.setSize(z,J,!1),o.aspect=z/J,o.updateProjectionMatrix()};new ResizeObserver(P).observe(n),P();let k=new Ha,b=new Ee;od(n,{gira:z=>{D=-z*(o.aspect<1.2?.012:.5)},toca:z=>{let J=n.getBoundingClientRect();b.set((z.clientX-J.left)/J.width*2-1,1-(z.clientY-J.top)/J.height*2),k.setFromCamera(b,o);let le=k.intersectObjects(y,!0)[0];if(le){let U=le.object;for(;U&&!U.userData.quem;)U=U.parent;U&&(U.userData.acena(),i?.(U.userData.quem))}}});let A=(z,J)=>{let le=Os()?0:1,U=z*le,W=_.attributes.position;for(let oe=0;oe<W.count;oe++){let de=x[oe*3],Se=x[oe*3+2];W.array[oe*3+1]=Math.sin(de*.32+U*.8)*.24+Math.sin(Se*.46-U*.6+de*.1)*.26}W.needsUpdate=!0,f.anima(U),M.rotation.z=Math.sin(U*.55)*.016,M.rotation.x=Math.sin(U*.42)*.014,M.position.y=Math.sin(U*.6)*.13;let q=Math.max(33,Math.min(o.aspect<1.5?39:46,92/o.aspect)),K=Math.max(.8,17-q*.268*o.aspect),ee=K>4;O=Math.max(-.75,Math.min(.75,O+D)),D*=.9,Math.abs(D)<(ee?5e-5:5e-4)&&(D=0);let ne=(ee?0:1.8)+Math.max(-K,Math.min(K,-Math.cos(U*(ee?.14:.1))*K+(ee?O*K*2.7:0)));o.position.set(ne+Math.sin(O)*(ee?4:14),6.6,q),o.lookAt(ne,5.7,0),y.forEach(oe=>oe.userData.anima(z,J,!le)),s.render(r,o)};return A(Os()?0:2,0),vc(n,A),{troca:E,bonecos:()=>y.length}}var x2=(n,e="#FFD36A")=>{let t=Pn("pl"+n,(s,r,o)=>{s.clearRect(0,0,r,o),s.fillStyle="#101827ee",s.beginPath(),s.roundRect(6,14,r-12,o-28,26),s.fill(),s.strokeStyle="#E5AD35",s.lineWidth=5,s.stroke(),s.fillStyle=e,s.font="800 54px Montserrat, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(n,r/2,o/2+3,r-50)},512,128),i=new ur(new As({map:t,depthWrite:!1}));return i.scale.set(4.4,1.1,1),i},M2={ranking:()=>[[0,1.5,"#eeb02c"],[-2.1,1,"#bcc6cf"],[2.1,.7,"#b5733a"]].map(([n,e,t])=>a(m(2,e,2,.18),t,n,e/2,0)).concat(Ne(be(a(S(.5,.2,.8,16),V(),0,.8,0),a(S(.12,.12,.5,8),V(),0,.25,0),a(S(.42,.5,.2,14),V(),0,.1,0)),0,1.5,0)),guerras:()=>[a(S(2.4,2.6,.4,22),"#7b4829",0,.2,0),...[-1,1].map(n=>Ne(be(a(m(.34,3.8,.14,.05),Re(),0,1.9,0),a(m(1.2,.24,.34,.08),V(),0,.1,0),a(m(.3,.8,.3,.1),Ye,0,-.4,0)),n*1.25,1.1,n*.1,0,0,n*.6))],ficha:()=>[a(m(3.2,4.2,.4,.18),He,0,2.3,0),a(m(2.7,3.6,.2,.1),"#F2E9D8",0,2.35,.18),a(B(.42,16),pe,-.6,3.3,.24),...[0,1,2,3].map(n=>a(m(n?2:.9,.13,.06,.03),"#8a5530",n?0:.6,n?2.6-n*.45:3.3,.32)),...[-1,1].map(n=>a(S(.17,.2,1,8),Ye,n*1.3,.3,0))],expedicoes:()=>[a(m(3.6,.3,2.3,.1),He,0,1.35,0),...[-1,1].flatMap(n=>[-1,1].map(e=>a(S(.14,.17,1.3,8),Ye,n*1.5,.65,e*.85))),a(m(2.8,.06,1.7,.02),"#ead6a3",0,1.54,0,0,.12),...[-1,0,1].map(n=>a(m(.36,.05,.12,.02),"#8a5530",n*.55,1.6,n*.2,0,-.35)),a(m(.5,.06,.13,.02),"#c5351f",1,1.6,.42,0,.8),a(m(.5,.06,.13,.02),"#c5351f",1,1.6,.42,0,-.8),Ne(be(a(S(.16,.16,.8,12),He),a(S(.22,.22,.8,12),V(),0,.75,0)),-1.2,1.75,-.5,0,.4,1.4)],bau:()=>[a(m(2.4,1.2,1.5,.12),He,0,.6,0),Ne(be(a(S(.75,.75,2.4,18),"#6b3f22",0,0,0,0,0,I/2)),0,1.75,-.75),...[-.8,.8].map(n=>a(m(.26,1.3,1.58,.05),V(),n,.62,0)),...Array.from({length:22},(n,e)=>a(S(.19,.19,.07,12),V(),Math.sin(e*2.4)*.13*Math.sqrt(e)*1.6,1.25+e%4*.06,Math.cos(e*2.4)*.1*Math.sqrt(e),.3*(e%3),0,.2*(e%5)))],pirata:()=>[...[-1,1].map(n=>a(S(.16,.2,4,10),He,n*2,2,0)),a(S(.14,.14,4.4,10),He,0,3.9,0,0,0,I/2),...[0,1,2].map(n=>a(m(1,1.7,.3,.14),["#c5351f","#2d4394","#663a94"][n],(n-1)*1.25,2.75,0)),a(m(1.1,2.4,.1,.05),"#bfe0ea",0,1.2,-1.4),a(m(1.4,2.7,.08,.05),V(),0,1.2,-1.46)]};function W2(n,e,{lugares:t=[],turma:i=[],aoChegar:s,aoMoeda:r}={}){let o=po(n,!0,!1),l=new zi,c=new Bt(50,1,.1,220),h=27;l.background=Pn("ceumundo",(w,N,X)=>{let $=w.createLinearGradient(0,0,0,X);$.addColorStop(0,"#3f9fd0"),$.addColorStop(.62,"#bfe6ea"),$.addColorStop(1,"#f6dfa6"),w.fillStyle=$,w.fillRect(0,0,N,X)},64,512),l.fog=new cr("#cbe7e2",55,150);let u=fo(l,!0),d=new F(14,26,16);u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:80}),l.add(u.target);let p=new An(320,320,56,56);p.rotateX(-I/2);let _=new Dt(p,new Qt({color:"#2aa3a8",flatShading:!0,roughness:.5}));_.position.y=-1.1,l.add(_);let v=p.attributes.position.array.slice(),x=new St,g=[];l.add(x),x.add(a(pt("areia",()=>new _i(h+1,h+7,2.4,56)),"#e9cd8c",0,-1.2,0),a(pt("grama",()=>new _i(15,16,.24,44)),"#79b557",0,-.02,0));let f=(w,N)=>{let X=Math.hypot(N[0]-w[0],N[1]-w[1])/1.5|0;for(let $=1;$<X;$++)x.add(a(S(.55,.6,.14,9),$%2?"#c9b48a":"#b9a276",w[0]+(N[0]-w[0])*$/X+($%2-.5)*.5,.1,w[1]+(N[1]-w[1])*$/X))},M=(w,N,X)=>{g.push([w,N,.7]),x.add(Ne(be(...[0,1,2,3,4].map($=>a(S(.3-$*.03,.36-$*.03,1.3,9),$%2?"#8a5a34":"#9b683d",Math.sin($*.25)*.5,.6+$*1.15,0,0,0,-.1-$*.03)),...Array.from({length:7},($,_e)=>Ne(be(a(m(2.4,.18,.75,.08),_e%2?"#3a8a4a":"#4a9c55",1.15,-.1,0,0,0,-.2),a(m(1.3,.16,.55,.07),_e%2?"#3a8a4a":"#4a9c55",2.7,-.75,0,0,0,-.75)),.5,6,0,0,_e*I*2/7,0)),...[0,1,2].map($=>a(B(.27,10),"#6b3f22",.5+Math.sin($*2.1)*.4,5.7,Math.cos($*2.1)*.4))),w,0,N,0,w*2,0,X))};[[-22,-9,1.1],[-20,11,1],[21,-11,1.15],[22,9,.95],[9,22,1],[-9,23,1.1],[14,-19,1],[-13,-20,1.05]].forEach(w=>M(...w)),Array.from({length:26},(w,N)=>{let X=N*2.4,$=9+N*.62;x.add(N%3?a(B(.28+N%4*.09,9),["#c5351f","#eeb02c","#ef9db2"][N%3],Math.sin(X)*$,.12,Math.cos(X)*$):a(B(.5,10),"#8f948f",Math.sin(X)*$,.1,Math.cos(X)*$))});for(let w=0;w<11;w++)x.add(a(m(5,.3,1.35,.06),w%2?"#9b683d":"#8a5a34",0,.05,-h+1-w*1.45));for(let w=0;w<5;w++)for(let N of[-1,1])x.add(a(S(.22,.26,3,9),Ye,N*2.5,-.6,-h-w*3.4));let y=ld(!1);y.N.position.set(0,3.1,-h-21.5),l.add(y.N);let E=[];t.forEach(w=>{let N=Ne(be(M2[w.id]()),w.x,.08,w.z,0,Math.atan2(-w.x,-w.z),0,1.15);x.add(N),f([0,0],[w.x,w.z]),g.push([w.x,w.z,2.3]);let X=x2(w.nome);X.position.set(w.x,6.6,w.z),l.add(X);let $=new Dt(pt("aro",()=>new Mr(3.7,.1,8,44).rotateX(I/2)),new Bi({color:"#FFD36A",transparent:!0,opacity:.6}));$.position.set(w.x,.2,w.z),l.add($),E.push([X,$])}),io(x);let O=i.map(w=>{let N=Pr(w.av);return N.scale.setScalar(.62),N.position.set(w.x,.08,w.z),N.rotation.y=Math.atan2(-w.x,-w.z),l.add(N),io(N),g.push([w.x,w.z,.8]),N}),D=Array.from({length:15},(w,N)=>{let X=N*2.4+.5,$=6+N*1.18,_e=a(S(.42,.42,.12,20),V(),Math.sin(X)*$,1.1,Math.cos(X)*$,I/2);return g.some(([L,me,re])=>Math.hypot(_e.position.x-L,_e.position.z-me)<re+.7)&&_e.position.set(Math.sin(X)*4.6,1.1,Math.cos(X)*4.6),l.add(_e),_e}),P,k=w=>{let N=P?.position.clone()??new F(0,.1,3),X=P?.rotation.y??I;P&&(l.remove(P),mo(P)),P=Pr(w),P.userData.enfeite.visible=!1,P.scale.setScalar(.62),P.position.copy(N),P.rotation.y=X,l.add(P)};k(e);let b=new Set,A={x:0,y:0},z=0,J=.34,le=0,U=!0,W=0,q=0,K=null,ee=0,ne=!1,oe=new F(0,2,3),de={ArrowUp:"f",KeyW:"f",ArrowDown:"t",KeyS:"t",ArrowLeft:"e",KeyA:"e",ArrowRight:"d",KeyD:"d"},Se=()=>{U&&!ne&&(le=9,U=!1)};addEventListener("keydown",w=>{ne||!n.offsetParent||/INPUT|TEXTAREA|SELECT/.test(w.target.tagName)||(de[w.code]?(b.add(de[w.code]),w.preventDefault()):w.code==="Space"&&w.target.tagName!=="BUTTON"&&(Se(),w.preventDefault()))}),addEventListener("keyup",w=>b.delete(de[w.code])),addEventListener("blur",()=>b.clear());let j=null;n.addEventListener("pointerdown",w=>{j=[w.pointerId,w.clientX,w.clientY];try{n.setPointerCapture(w.pointerId)}catch{}}),n.addEventListener("pointermove",w=>{j?.[0]===w.pointerId&&(z-=(w.clientX-j[1])*.007,J=Math.min(1.1,Math.max(.1,J+(w.clientY-j[2])*.004)),j[1]=w.clientX,j[2]=w.clientY)});for(let w of["pointerup","pointercancel"])n.addEventListener(w,()=>j=null);let fe=()=>{let w=n.clientWidth||360,N=n.clientHeight||480;o.setSize(w,N,!1),c.aspect=w/N,c.fov=w<N?62:50,c.updateProjectionMatrix()};new ResizeObserver(fe).observe(n),fe();let G=(w,N)=>(Math.hypot(w,N)<h-.6||Math.abs(w)<2.1&&N<0&&N>-h-13.5)&&!g.some(([X,$,_e])=>Math.hypot(w-X,N-$)<_e+.45),Q=(w,N)=>{N=Math.min(N||0,.05);let X=Os(),$=(b.has("d")?1:0)-(b.has("e")?1:0)+A.x,_e=(b.has("f")?1:0)-(b.has("t")?1:0)+A.y;ne&&($=_e=0);let L=Math.min(1,Math.hypot($,_e));if(q+=((L>.12?L*7.6:0)-q)*Math.min(1,N*10),L>.12){let ue=Math.atan2($,-_e)+z,Fe=Math.atan2(Math.sin(ue),Math.cos(ue))-P.rotation.y;Fe=Math.atan2(Math.sin(Fe),Math.cos(Fe)),P.rotation.y+=Fe*Math.min(1,N*12)}let me=Math.sin(P.rotation.y)*q*N,re=Math.cos(P.rotation.y)*q*N,ce=P.position;G(ce.x+me,ce.z+re)?(ce.x+=me,ce.z+=re):G(ce.x+me,ce.z)?ce.x+=me:G(ce.x,ce.z+re)&&(ce.z+=re),le-=24*N,ce.y+=le*N;let he=ce.z<-h+1?.22:.1;ce.y<=he&&(ce.y=he,le=0,U=!0),P.userData.anima(w,N,X);let ke=P.userData.partes;W+=q*N*1.55;let Pe=Math.min(1,q/5),C=Math.sin(W);(P.userData.av.ps!==4||Pe>.1)&&(ke.pE.rotation.x=C*.75*Pe,ke.pD.rotation.x=-C*.75*Pe),Pe>.05&&(ke.bE.rotation.x=-C*.8*Pe,ke.bD.rotation.x=C*.5*Pe-.3,ke.tr.position.y+=Math.abs(C)*.09*Pe),U||(ke.bE.rotation.x=-2.5,ke.pE.rotation.x=-.5,ke.pD.rotation.x=.4),X||O.forEach((ue,ve)=>{ue.scale.y=.62+Math.sin(w*1.8+ve)*.006,ue.rotation.z=Math.sin(w*1.1+ve*2)*.02}),y.anima(X?0:w);let T=p.attributes.position;for(let ue=0;ue<T.count;ue++)T.array[ue*3+1]=Math.sin(v[ue*3]*.2+(X?0:w)*.8)*.22+Math.sin(v[ue*3+2]*.25-(X?0:w)*.6)*.22;T.needsUpdate=!0,D.forEach((ue,ve)=>{ue.visible&&(X||(ue.rotation.z=w*2+ve),Math.hypot(ue.position.x-ce.x,ue.position.z-ce.z)<1.1&&ce.y<1.8&&(ue.visible=!1,r?.(++ee,D.length)))});let Y=null;t.forEach((ue,ve)=>{let Fe=Math.hypot(ue.x-ce.x,ue.z-ce.z)<4.5;Fe&&(Y=ue),E[ve][1].material.opacity=Fe?1:.5}),Y!==K&&(K=Y,s?.(Y)),oe.lerp(new F(ce.x,ce.y*.6+2.5,ce.z),Math.min(1,N*9||1));let ye=c.aspect<1?12.5:11.5;c.position.set(oe.x+Math.sin(z)*Math.cos(J)*ye,oe.y+Math.sin(J)*ye,oe.z+Math.cos(z)*Math.cos(J)*ye),c.lookAt(oe),u.position.copy(ce).add(d),u.target.position.copy(ce),o.render(l,c)};return Q(0,0),vc(n,Q),{troca:k,joy:(w,N)=>{A.x=w,A.y=N},pula:Se,para:w=>{ne=w,b.clear(),A.x=A.y=0},moedas:()=>D.filter(w=>w.visible).map(w=>[w.position.x,w.position.z]),onde:()=>[P.position.x,P.position.y,P.position.z],vai:(w,N)=>P.position.set(w,.1,N),acena:()=>P.userData.acena(),desenhos:()=>o.info.render}}export{_c as CAMINHOS,a2 as CATALOGO,Mi as COR,Xg as CORN,nd as ESTAGIOS,Xu as INICIAIS,D2 as LIMITE,bi as PECAS,Lr as PODERES,r2 as RARIDADES,F2 as SKIN,Si as SKINS,B2 as TOTAL,I2 as amostra,Pr as boneco,Os as calmo,H2 as conves,k2 as doNick,U2 as evolui,G2 as foto,Ir as limpa,W2 as mundo,N2 as nomeForma,s2 as nomes,l2 as origem,V2 as palco,O2 as presente,z2 as sorteia,u2 as travada};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
