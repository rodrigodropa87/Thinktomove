var OUT=(()=>{var Xo=Object.defineProperty;var ad=Object.getOwnPropertyDescriptor;var od=Object.getOwnPropertyNames;var ld=Object.prototype.hasOwnProperty;var cd=(e,t)=>{for(var n in t)Xo(e,n,{get:t[n],enumerable:!0})},fd=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of od(t))!ld.call(e,s)&&s!==n&&Xo(e,s,{get:()=>t[s],enumerable:!(i=ad(t,s))||i.enumerable});return e};var hd=e=>fd(Xo({},"__esModule",{value:!0}),e);var y_={};cd(y_,{COLAR:()=>wf,COR:()=>ms,CORN:()=>Ng,GUERRAS:()=>Ef,PECAS:()=>Ss,TOTAL:()=>c_,TRAVA:()=>Cf,boneco:()=>ca,calmo:()=>xs,conves:()=>v_,doNick:()=>h_,foto:()=>u_,limpa:()=>la,nomes:()=>l_,palco:()=>p_,palco2:()=>x_,provador:()=>nd,sorteia:()=>f_,travada:()=>Ku});var ud=0,Ff=1,dd=2;var Qh=1,nf=2,di=3,Oi=0,xn=1,tn=2,Bi=0,Js=1,Of=2,zf=3,kf=4,pd=5,ns=100,md=101,gd=102,_d=103,vd=104,xd=200,yd=201,Md=202,bd=203,Rl=204,Pl=205,Sd=206,Td=207,Ad=208,Ed=209,wd=210,Cd=211,Rd=212,Pd=213,Id=214,Il=0,Ll=1,Dl=2,Qs=3,Ul=4,Nl=5,Bl=6,Fl=7,tu=0,Ld=1,Dd=2,Fi=0,Ud=1,Nd=2,Bd=3,Fd=4,Od=5,zd=6,kd=7;var eu=300,tr=301,er=302,Ol=303,zl=304,Eo=306,Br=1e3,ss=1001,kl=1002,An=1003,Vd=1004;var ua=1005;var ti=1006,qo=1007;var rs=1008;var vi=1009,nu=1010,iu=1011,Fr=1012,sf=1013,as=1014,ei=1015,Qr=1016,rf=1017,af=1018,nr=1020,su=35902,ru=1021,au=1022,Wn=1023,ou=1024,lu=1025,$s=1026,ir=1027,of=1028,lf=1029,cu=1030,cf=1031;var ff=1033,Ha=33776,Wa=33777,Xa=33778,qa=33779,Vl=35840,Gl=35841,Hl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,Zl=37808,Jl=37809,$l=37810,Kl=37811,jl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,ac=37820,oc=37821,Ya=36492,lc=36494,cc=36495,fu=36283,fc=36284,hc=36285,uc=36286;var Za=2300,dc=2301,Yo=2302,Vf=2400,Gf=2401,Hf=2402;var Gd=3200,Hd=3201;var hu=0,Wd=1,Ui="",vn="srgb",dr="srgb-linear",wo="linear",Ae="srgb";var Cs=7680;var Wf=519,Xd=512,qd=513,Yd=514,uu=515,Zd=516,Jd=517,$d=518,Kd=519,pc=35044;var Xf="300 es",mi=2e3,Ja=2001,zi=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zo=Math.PI/180,mc=180/Math.PI;function gi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[n&63|128]+an[n>>8&255]+"-"+an[n>>16&255]+an[n>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function en(e,t,n){return Math.max(t,Math.min(n,e))}function jd(e,t){return(e%t+t)%t}function Jo(e,t,n){return(1-n)*e+n*t}function Qn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Ee(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var bt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(en(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,o=this.y-t.y;return this.x=a*i-o*s+t.x,this.y=a*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class e{constructor(t,n,i,s,a,o,l,f,u){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,o,l,f,u)}set(t,n,i,s,a,o,l,f,u){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=n,h[4]=a,h[5]=f,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,o=i[0],l=i[3],f=i[6],u=i[1],h=i[4],m=i[7],d=i[2],g=i[5],v=i[8],M=s[0],_=s[3],p=s[6],T=s[1],b=s[4],y=s[7],z=s[2],L=s[5],U=s[8];return a[0]=o*M+l*T+f*z,a[3]=o*_+l*b+f*L,a[6]=o*p+l*y+f*U,a[1]=u*M+h*T+m*z,a[4]=u*_+h*b+m*L,a[7]=u*p+h*y+m*U,a[2]=d*M+g*T+v*z,a[5]=d*_+g*b+v*L,a[8]=d*p+g*y+v*U,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],o=t[4],l=t[5],f=t[6],u=t[7],h=t[8];return n*o*h-n*l*u-i*a*h+i*l*f+s*a*u-s*o*f}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],o=t[4],l=t[5],f=t[6],u=t[7],h=t[8],m=h*o-l*u,d=l*f-h*a,g=u*a-o*f,v=n*m+i*d+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=m*M,t[1]=(s*u-h*i)*M,t[2]=(l*i-s*o)*M,t[3]=d*M,t[4]=(h*n-s*f)*M,t[5]=(s*a-l*n)*M,t[6]=g*M,t[7]=(i*f-u*n)*M,t[8]=(o*n-i*a)*M,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,o,l){let f=Math.cos(a),u=Math.sin(a);return this.set(i*f,i*u,-i*(f*o+u*l)+o+t,-s*u,s*f,-s*(-u*o+f*l)+l+n,0,0,1),this}scale(t,n){return this.premultiply($o.makeScale(t,n)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,n){return this.premultiply($o.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$o=new le;function du(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function $a(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Qd(){let e=$a("canvas");return e.style.display="block",e}var qf={};function Pr(e){e in qf||(qf[e]=!0,console.warn(e))}function t0(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}function e0(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function n0(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ve={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===Ae&&(e.r=_i(e.r),e.g=_i(e.g),e.b=_i(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Ae&&(e.r=Ks(e.r),e.g=Ks(e.g),e.b=Ks(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Ui?wo:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function _i(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ks(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Yf=[.64,.33,.3,.6,.15,.06],Zf=[.2126,.7152,.0722],Jf=[.3127,.329],$f=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[dr]:{primaries:Yf,whitePoint:Jf,transfer:wo,toXYZ:$f,fromXYZ:Kf,luminanceCoefficients:Zf,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:Yf,whitePoint:Jf,transfer:Ae,toXYZ:$f,fromXYZ:Kf,luminanceCoefficients:Zf,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});var Rs,gc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=$a("canvas")),Rs.width=t.width,Rs.height=t.height;let i=Rs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Rs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=$a("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=_i(a[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(_i(n[i]/255)*255):n[i]=_i(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},i0=0,Ka=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?a.push(Ko(s[o].image)):a.push(Ko(s[o]))}else a=Ko(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function Ko(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?gc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var s0=0,yn=class e extends zi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ss,s=ss,a=ti,o=rs,l=Wn,f=vi,u=e.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=gi(),this.name="",this.source=new Ka(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=f,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=eu;yn.DEFAULT_ANISOTROPY=1;var we=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*a,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*a,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*a,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,f=t.elements,u=f[0],h=f[4],m=f[8],d=f[1],g=f[5],v=f[9],M=f[2],_=f[6],p=f[10];if(Math.abs(h-d)<.01&&Math.abs(m-M)<.01&&Math.abs(v-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+M)<.1&&Math.abs(v+_)<.1&&Math.abs(u+g+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let b=(u+1)/2,y=(g+1)/2,z=(p+1)/2,L=(h+d)/4,U=(m+M)/4,F=(v+_)/4;return b>y&&b>z?b<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(b),s=L/i,a=U/i):y>z?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=L/s,a=F/s):z<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(z),i=U/a,s=F/a),this.set(i,s,a,n),this}let T=Math.sqrt((_-v)*(_-v)+(m-M)*(m-M)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(_-v)/T,this.y=(m-M)/T,this.z=(d-h)/T,this.w=Math.acos((u+g+p-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends zi{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new we(0,0,t,n),this.scissorTest=!1,this.viewport=new we(0,0,t,n);let s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let l=0;l<o;l++)this.textures[l]=a.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new Ka(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends _c{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},ja=class extends yn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends yn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,o,l){let f=i[s+0],u=i[s+1],h=i[s+2],m=i[s+3],d=a[o+0],g=a[o+1],v=a[o+2],M=a[o+3];if(l===0){t[n+0]=f,t[n+1]=u,t[n+2]=h,t[n+3]=m;return}if(l===1){t[n+0]=d,t[n+1]=g,t[n+2]=v,t[n+3]=M;return}if(m!==M||f!==d||u!==g||h!==v){let _=1-l,p=f*d+u*g+h*v+m*M,T=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let z=Math.sqrt(b),L=Math.atan2(z,p*T);_=Math.sin(_*L)/z,l=Math.sin(l*L)/z}let y=l*T;if(f=f*_+d*y,u=u*_+g*y,h=h*_+v*y,m=m*_+M*y,_===1-l){let z=1/Math.sqrt(f*f+u*u+h*h+m*m);f*=z,u*=z,h*=z,m*=z}}t[n]=f,t[n+1]=u,t[n+2]=h,t[n+3]=m}static multiplyQuaternionsFlat(t,n,i,s,a,o){let l=i[s],f=i[s+1],u=i[s+2],h=i[s+3],m=a[o],d=a[o+1],g=a[o+2],v=a[o+3];return t[n]=l*v+h*m+f*g-u*d,t[n+1]=f*v+h*d+u*m-l*g,t[n+2]=u*v+h*g+l*d-f*m,t[n+3]=h*v-l*m-f*d-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,o=t._order,l=Math.cos,f=Math.sin,u=l(i/2),h=l(s/2),m=l(a/2),d=f(i/2),g=f(s/2),v=f(a/2);switch(o){case"XYZ":this._x=d*h*m+u*g*v,this._y=u*g*m-d*h*v,this._z=u*h*v+d*g*m,this._w=u*h*m-d*g*v;break;case"YXZ":this._x=d*h*m+u*g*v,this._y=u*g*m-d*h*v,this._z=u*h*v-d*g*m,this._w=u*h*m+d*g*v;break;case"ZXY":this._x=d*h*m-u*g*v,this._y=u*g*m+d*h*v,this._z=u*h*v+d*g*m,this._w=u*h*m-d*g*v;break;case"ZYX":this._x=d*h*m-u*g*v,this._y=u*g*m+d*h*v,this._z=u*h*v-d*g*m,this._w=u*h*m+d*g*v;break;case"YZX":this._x=d*h*m+u*g*v,this._y=u*g*m+d*h*v,this._z=u*h*v-d*g*m,this._w=u*h*m-d*g*v;break;case"XZY":this._x=d*h*m-u*g*v,this._y=u*g*m-d*h*v,this._z=u*h*v+d*g*m,this._w=u*h*m+d*g*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],o=n[1],l=n[5],f=n[9],u=n[2],h=n[6],m=n[10],d=i+l+m;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-f)*g,this._y=(a-u)*g,this._z=(o-s)*g}else if(i>l&&i>m){let g=2*Math.sqrt(1+i-l-m);this._w=(h-f)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(a+u)/g}else if(l>m){let g=2*Math.sqrt(1+l-i-m);this._w=(a-u)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(f+h)/g}else{let g=2*Math.sqrt(1+m-i-l);this._w=(o-s)/g,this._x=(a+u)/g,this._y=(f+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,o=t._w,l=n._x,f=n._y,u=n._z,h=n._w;return this._x=i*h+o*l+s*u-a*f,this._y=s*h+o*f+a*l-i*u,this._z=a*h+o*u+i*f-s*l,this._w=o*h-i*l-s*f-a*u,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,a=this._z,o=this._w,l=o*t._w+i*t._x+s*t._y+a*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=o,this._x=i,this._y=s,this._z=a,this;let f=1-l*l;if(f<=Number.EPSILON){let g=1-n;return this._w=g*o+n*this._w,this._x=g*i+n*this._x,this._y=g*s+n*this._y,this._z=g*a+n*this._z,this.normalize(),this}let u=Math.sqrt(f),h=Math.atan2(u,l),m=Math.sin((1-n)*h)/u,d=Math.sin(n*h)/u;return this._w=o*m+this._w*d,this._x=i*m+this._x*d,this._y=s*m+this._y*d,this._z=a*m+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(jf.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(jf.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,o=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*o,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*o,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,o=t.y,l=t.z,f=t.w,u=2*(o*s-l*i),h=2*(l*n-a*s),m=2*(a*i-o*n);return this.x=n+f*u+o*m-l*h,this.y=i+f*h+l*u-a*m,this.z=s+f*m+a*h-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,o=n.x,l=n.y,f=n.z;return this.x=s*f-a*l,this.y=a*o-i*f,this.z=i*l-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jo.copy(this).projectOnVector(t),this.sub(jo)}reflect(t){return this.sub(jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(en(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new B,jf=new ki,Dn=class{constructor(t=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Vn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Vn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Vn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,l=a.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(a,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),da.copy(i.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),pa.subVectors(this.max,xr),Ps.subVectors(t.a,xr),Is.subVectors(t.b,xr),Ls.subVectors(t.c,xr),Ci.subVectors(Is,Ps),Ri.subVectors(Ls,Is),Ji.subVectors(Ps,Ls);let n=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Ji.z,Ji.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Ji.z,0,-Ji.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Ji.y,Ji.x,0];return!Qo(n,Ps,Is,Ls,pa)||(n=[1,0,0,0,1,0,0,0,1],!Qo(n,Ps,Is,Ls,pa))?!1:(ma.crossVectors(Ci,Ri),n=[ma.x,ma.y,ma.z],Qo(n,Ps,Is,Ls,pa))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},li=[new B,new B,new B,new B,new B,new B,new B,new B],Vn=new B,da=new Dn,Ps=new B,Is=new B,Ls=new B,Ci=new B,Ri=new B,Ji=new B,xr=new B,pa=new B,ma=new B,$i=new B;function Qo(e,t,n,i,s){for(let a=0,o=e.length-3;a<=o;a+=3){$i.fromArray(e,a);let l=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),f=t.dot($i),u=n.dot($i),h=i.dot($i);if(Math.max(-Math.max(f,u,h),Math.min(f,u,h))>l)return!1}return!0}var r0=new Dn,yr=new B,tl=new B,Vi=class{constructor(t=new B,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):r0.setFromPoints(t).getCenter(i);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let n=yr.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(tl)),this.expandByPoint(yr.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new B,el=new B,ga=new B,Pi=new B,nl=new B,_a=new B,il=new B,Or=class{constructor(t=new B,n=new B(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ci.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,n),ci.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){el.copy(t).add(n).multiplyScalar(.5),ga.copy(n).sub(t).normalize(),Pi.copy(this.origin).sub(el);let a=t.distanceTo(n)*.5,o=-this.direction.dot(ga),l=Pi.dot(this.direction),f=-Pi.dot(ga),u=Pi.lengthSq(),h=Math.abs(1-o*o),m,d,g,v;if(h>0)if(m=o*f-l,d=o*l-f,v=a*h,m>=0)if(d>=-v)if(d<=v){let M=1/h;m*=M,d*=M,g=m*(m+o*d+2*l)+d*(o*m+d+2*f)+u}else d=a,m=Math.max(0,-(o*d+l)),g=-m*m+d*(d+2*f)+u;else d=-a,m=Math.max(0,-(o*d+l)),g=-m*m+d*(d+2*f)+u;else d<=-v?(m=Math.max(0,-(-o*a+l)),d=m>0?-a:Math.min(Math.max(-a,-f),a),g=-m*m+d*(d+2*f)+u):d<=v?(m=0,d=Math.min(Math.max(-a,-f),a),g=d*(d+2*f)+u):(m=Math.max(0,-(o*a+l)),d=m>0?a:Math.min(Math.max(-a,-f),a),g=-m*m+d*(d+2*f)+u);else d=o>0?-a:a,m=Math.max(0,-(o*d+l)),g=-m*m+d*(d+2*f)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(el).addScaledVector(ga,d),g}intersectSphere(t,n){ci.subVectors(t.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,a=t.radius*t.radius;if(s>a)return null;let o=Math.sqrt(a-s),l=i-o,f=i+o;return f<0?null:l<0?this.at(f,n):this.at(l,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,o,l,f,u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(i=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(i=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),h>=0?(a=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||a>s||((a>i||isNaN(i))&&(i=a),(o<s||isNaN(s))&&(s=o),m>=0?(l=(t.min.z-d.z)*m,f=(t.max.z-d.z)*m):(l=(t.max.z-d.z)*m,f=(t.min.z-d.z)*m),i>f||l>s)||((l>i||i!==i)&&(i=l),(f<s||s!==s)&&(s=f),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,n,i,s,a){nl.subVectors(n,t),_a.subVectors(i,t),il.crossVectors(nl,_a);let o=this.direction.dot(il),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let f=l*this.direction.dot(_a.crossVectors(Pi,_a));if(f<0)return null;let u=l*this.direction.dot(nl.cross(Pi));if(u<0||f+u>o)return null;let h=-l*Pi.dot(il);return h<0?null:this.at(h/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class e{constructor(t,n,i,s,a,o,l,f,u,h,m,d,g,v,M,_){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,o,l,f,u,h,m,d,g,v,M,_)}set(t,n,i,s,a,o,l,f,u,h,m,d,g,v,M,_){let p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=a,p[5]=o,p[9]=l,p[13]=f,p[2]=u,p[6]=h,p[10]=m,p[14]=d,p[3]=g,p[7]=v,p[11]=M,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),a=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,o=Math.cos(i),l=Math.sin(i),f=Math.cos(s),u=Math.sin(s),h=Math.cos(a),m=Math.sin(a);if(t.order==="XYZ"){let d=o*h,g=o*m,v=l*h,M=l*m;n[0]=f*h,n[4]=-f*m,n[8]=u,n[1]=g+v*u,n[5]=d-M*u,n[9]=-l*f,n[2]=M-d*u,n[6]=v+g*u,n[10]=o*f}else if(t.order==="YXZ"){let d=f*h,g=f*m,v=u*h,M=u*m;n[0]=d+M*l,n[4]=v*l-g,n[8]=o*u,n[1]=o*m,n[5]=o*h,n[9]=-l,n[2]=g*l-v,n[6]=M+d*l,n[10]=o*f}else if(t.order==="ZXY"){let d=f*h,g=f*m,v=u*h,M=u*m;n[0]=d-M*l,n[4]=-o*m,n[8]=v+g*l,n[1]=g+v*l,n[5]=o*h,n[9]=M-d*l,n[2]=-o*u,n[6]=l,n[10]=o*f}else if(t.order==="ZYX"){let d=o*h,g=o*m,v=l*h,M=l*m;n[0]=f*h,n[4]=v*u-g,n[8]=d*u+M,n[1]=f*m,n[5]=M*u+d,n[9]=g*u-v,n[2]=-u,n[6]=l*f,n[10]=o*f}else if(t.order==="YZX"){let d=o*f,g=o*u,v=l*f,M=l*u;n[0]=f*h,n[4]=M-d*m,n[8]=v*m+g,n[1]=m,n[5]=o*h,n[9]=-l*h,n[2]=-u*h,n[6]=g*m+v,n[10]=d-M*m}else if(t.order==="XZY"){let d=o*f,g=o*u,v=l*f,M=l*u;n[0]=f*h,n[4]=-m,n[8]=u*h,n[1]=d*m+M,n[5]=o*h,n[9]=g*m-v,n[2]=v*m-g,n[6]=l*h,n[10]=M*m+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a0,t,o0)}lookAt(t,n,i){let s=this.elements;return Sn.subVectors(t,n),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ii.crossVectors(i,Sn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ii.crossVectors(i,Sn)),Ii.normalize(),va.crossVectors(Sn,Ii),s[0]=Ii.x,s[4]=va.x,s[8]=Sn.x,s[1]=Ii.y,s[5]=va.y,s[9]=Sn.y,s[2]=Ii.z,s[6]=va.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,o=i[0],l=i[4],f=i[8],u=i[12],h=i[1],m=i[5],d=i[9],g=i[13],v=i[2],M=i[6],_=i[10],p=i[14],T=i[3],b=i[7],y=i[11],z=i[15],L=s[0],U=s[4],F=s[8],R=s[12],S=s[1],I=s[5],O=s[9],G=s[13],H=s[2],$=s[6],Y=s[10],rt=s[14],Q=s[3],yt=s[7],St=s[11],K=s[15];return a[0]=o*L+l*S+f*H+u*Q,a[4]=o*U+l*I+f*$+u*yt,a[8]=o*F+l*O+f*Y+u*St,a[12]=o*R+l*G+f*rt+u*K,a[1]=h*L+m*S+d*H+g*Q,a[5]=h*U+m*I+d*$+g*yt,a[9]=h*F+m*O+d*Y+g*St,a[13]=h*R+m*G+d*rt+g*K,a[2]=v*L+M*S+_*H+p*Q,a[6]=v*U+M*I+_*$+p*yt,a[10]=v*F+M*O+_*Y+p*St,a[14]=v*R+M*G+_*rt+p*K,a[3]=T*L+b*S+y*H+z*Q,a[7]=T*U+b*I+y*$+z*yt,a[11]=T*F+b*O+y*Y+z*St,a[15]=T*R+b*G+y*rt+z*K,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],o=t[1],l=t[5],f=t[9],u=t[13],h=t[2],m=t[6],d=t[10],g=t[14],v=t[3],M=t[7],_=t[11],p=t[15];return v*(+a*f*m-s*u*m-a*l*d+i*u*d+s*l*g-i*f*g)+M*(+n*f*g-n*u*d+a*o*d-s*o*g+s*u*h-a*f*h)+_*(+n*u*m-n*l*g-a*o*m+i*o*g+a*l*h-i*u*h)+p*(-s*l*h-n*f*m+n*l*d+s*o*m-i*o*d+i*f*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],o=t[4],l=t[5],f=t[6],u=t[7],h=t[8],m=t[9],d=t[10],g=t[11],v=t[12],M=t[13],_=t[14],p=t[15],T=m*_*u-M*d*u+M*f*g-l*_*g-m*f*p+l*d*p,b=v*d*u-h*_*u-v*f*g+o*_*g+h*f*p-o*d*p,y=h*M*u-v*m*u+v*l*g-o*M*g-h*l*p+o*m*p,z=v*m*f-h*M*f-v*l*d+o*M*d+h*l*_-o*m*_,L=n*T+i*b+s*y+a*z;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=T*U,t[1]=(M*d*a-m*_*a-M*s*g+i*_*g+m*s*p-i*d*p)*U,t[2]=(l*_*a-M*f*a+M*s*u-i*_*u-l*s*p+i*f*p)*U,t[3]=(m*f*a-l*d*a-m*s*u+i*d*u+l*s*g-i*f*g)*U,t[4]=b*U,t[5]=(h*_*a-v*d*a+v*s*g-n*_*g-h*s*p+n*d*p)*U,t[6]=(v*f*a-o*_*a-v*s*u+n*_*u+o*s*p-n*f*p)*U,t[7]=(o*d*a-h*f*a+h*s*u-n*d*u-o*s*g+n*f*g)*U,t[8]=y*U,t[9]=(v*m*a-h*M*a-v*i*g+n*M*g+h*i*p-n*m*p)*U,t[10]=(o*M*a-v*l*a+v*i*u-n*M*u-o*i*p+n*l*p)*U,t[11]=(h*l*a-o*m*a-h*i*u+n*m*u+o*i*g-n*l*g)*U,t[12]=z*U,t[13]=(h*M*s-v*m*s+v*i*d-n*M*d-h*i*_+n*m*_)*U,t[14]=(v*l*s-o*M*s-v*i*f+n*M*f+o*i*_-n*l*_)*U,t[15]=(o*m*s-h*l*s+h*i*f-n*m*f-o*i*d+n*l*d)*U,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,o=t.x,l=t.y,f=t.z,u=a*o,h=a*l;return this.set(u*o+i,u*l-s*f,u*f+s*l,0,u*l+s*f,h*l+i,h*f-s*o,0,u*f-s*l,h*f+s*o,a*f*f+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,o){return this.set(1,i,a,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,o=n._y,l=n._z,f=n._w,u=a+a,h=o+o,m=l+l,d=a*u,g=a*h,v=a*m,M=o*h,_=o*m,p=l*m,T=f*u,b=f*h,y=f*m,z=i.x,L=i.y,U=i.z;return s[0]=(1-(M+p))*z,s[1]=(g+y)*z,s[2]=(v-b)*z,s[3]=0,s[4]=(g-y)*L,s[5]=(1-(d+p))*L,s[6]=(_+T)*L,s[7]=0,s[8]=(v+b)*U,s[9]=(_-T)*U,s[10]=(1-(d+M))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,a=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),l=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let u=1/a,h=1/o,m=1/l;return Gn.elements[0]*=u,Gn.elements[1]*=u,Gn.elements[2]*=u,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=m,Gn.elements[9]*=m,Gn.elements[10]*=m,n.setFromRotationMatrix(Gn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,o,l=mi){let f=this.elements,u=2*a/(n-t),h=2*a/(i-s),m=(n+t)/(n-t),d=(i+s)/(i-s),g,v;if(l===mi)g=-(o+a)/(o-a),v=-2*o*a/(o-a);else if(l===Ja)g=-o/(o-a),v=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=u,f[4]=0,f[8]=m,f[12]=0,f[1]=0,f[5]=h,f[9]=d,f[13]=0,f[2]=0,f[6]=0,f[10]=g,f[14]=v,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,n,i,s,a,o,l=mi){let f=this.elements,u=1/(n-t),h=1/(i-s),m=1/(o-a),d=(n+t)*u,g=(i+s)*h,v,M;if(l===mi)v=(o+a)*m,M=-2*m;else if(l===Ja)v=a*m,M=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=2*u,f[4]=0,f[8]=0,f[12]=-d,f[1]=0,f[5]=2*h,f[9]=0,f[13]=-g,f[2]=0,f[6]=0,f[10]=M,f[14]=-v,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Ds=new B,Gn=new Me,a0=new B(0,0,0),o0=new B(1,1,1),Ii=new B,va=new B,Sn=new B,Qf=new Me,th=new ki,ni=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],o=s[4],l=s[8],f=s[1],u=s[5],h=s[9],m=s[2],d=s[6],g=s[10];switch(n){case"XYZ":this._y=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(f,a));break;case"ZYX":this._y=Math.asin(-en(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(f,a)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l0=0,eh=new B,Us=new ki,fi=new Me,xa=new B,Mr=new B,c0=new B,f0=new ki,nh=new B(1,0,0),ih=new B(0,1,0),sh=new B(0,0,1),rh={type:"added"},h0={type:"removed"},Ns={type:"childadded",child:null},sl={type:"childremoved",child:null},nn=class e extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new ni,i=new ki,s=new B(1,1,1);function a(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new le}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Us.setFromAxisAngle(t,n),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,n){return Us.setFromAxisAngle(t,n),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,n){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?xa.copy(t):xa.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Mr,xa,this.up):fi.lookAt(xa,Mr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(fi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rh),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(h0),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rh),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,f0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(l,f){return l[f.uuid]===void 0&&(l[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let f=l.shapes;if(Array.isArray(f))for(let u=0,h=f.length;u<h;u++){let m=f[u];a(t.shapes,m)}else a(t.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let f=0,u=this.material.length;f<u;f++)l.push(a(t.materials,this.material[f]));s.material=l}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let f=this.animations[l];s.animations.push(a(t.animations,f))}}if(n){let l=o(t.geometries),f=o(t.materials),u=o(t.textures),h=o(t.images),m=o(t.shapes),d=o(t.skeletons),g=o(t.animations),v=o(t.nodes);l.length>0&&(i.geometries=l),f.length>0&&(i.materials=f),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(l){let f=[];for(let u in l){let h=l[u];delete h.metadata,f.push(h)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};nn.DEFAULT_UP=new B(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new B,hi=new B,rl=new B,ui=new B,Bs=new B,Fs=new B,ah=new B,al=new B,ol=new B,ll=new B,cl=new we,fl=new we,hl=new we,Ni=class e{constructor(t=new B,n=new B,i=new B){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Hn.subVectors(t,n),s.cross(Hn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Hn.subVectors(s,n),hi.subVectors(i,n),rl.subVectors(t,n);let o=Hn.dot(Hn),l=Hn.dot(hi),f=Hn.dot(rl),u=hi.dot(hi),h=hi.dot(rl),m=o*u-l*l;if(m===0)return a.set(0,0,0),null;let d=1/m,g=(u*f-l*h)*d,v=(o*h-l*f)*d;return a.set(1-g-v,v,g)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,n,i,s,a,o,l,f){return this.getBarycoord(t,n,i,s,ui)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(a,ui.x),f.addScaledVector(o,ui.y),f.addScaledVector(l,ui.z),f)}static getInterpolatedAttribute(t,n,i,s,a,o){return cl.setScalar(0),fl.setScalar(0),hl.setScalar(0),cl.fromBufferAttribute(t,n),fl.fromBufferAttribute(t,i),hl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cl,a.x),o.addScaledVector(fl,a.y),o.addScaledVector(hl,a.z),o}static isFrontFacing(t,n,i,s){return Hn.subVectors(i,n),hi.subVectors(t,n),Hn.cross(hi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Hn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,o,l;Bs.subVectors(s,i),Fs.subVectors(a,i),al.subVectors(t,i);let f=Bs.dot(al),u=Fs.dot(al);if(f<=0&&u<=0)return n.copy(i);ol.subVectors(t,s);let h=Bs.dot(ol),m=Fs.dot(ol);if(h>=0&&m<=h)return n.copy(s);let d=f*m-h*u;if(d<=0&&f>=0&&h<=0)return o=f/(f-h),n.copy(i).addScaledVector(Bs,o);ll.subVectors(t,a);let g=Bs.dot(ll),v=Fs.dot(ll);if(v>=0&&g<=v)return n.copy(a);let M=g*u-f*v;if(M<=0&&u>=0&&v<=0)return l=u/(u-v),n.copy(i).addScaledVector(Fs,l);let _=h*v-g*m;if(_<=0&&m-h>=0&&g-v>=0)return ah.subVectors(a,s),l=(m-h)/(m-h+(g-v)),n.copy(s).addScaledVector(ah,l);let p=1/(_+M+d);return o=M*p,l=d*p,n.copy(i).addScaledVector(Bs,o).addScaledVector(Fs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ya={h:0,s:0,l:0};function ul(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var he=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=ve.workingColorSpace){return this.r=t,this.g=n,this.b=i,ve.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=ve.workingColorSpace){if(t=jd(t,1),n=en(n,0,1),i=en(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,o=2*i-a;this.r=ul(o,a,t+1/3),this.g=ul(o,a,t),this.b=ul(o,a,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,n=vn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=vn){let i=pu[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ve.fromWorkingColorSpace(on.copy(this),t),Math.round(en(on.r*255,0,255))*65536+Math.round(en(on.g*255,0,255))*256+Math.round(en(on.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ve.workingColorSpace){ve.fromWorkingColorSpace(on.copy(this),n);let i=on.r,s=on.g,a=on.b,o=Math.max(i,s,a),l=Math.min(i,s,a),f,u,h=(l+o)/2;if(l===o)f=0,u=0;else{let m=o-l;switch(u=h<=.5?m/(o+l):m/(2-o-l),o){case i:f=(s-a)/m+(s<a?6:0);break;case s:f=(a-i)/m+2;break;case a:f=(i-s)/m+4;break}f/=6}return t.h=f,t.s=u,t.l=h,t}getRGB(t,n=ve.workingColorSpace){return ve.fromWorkingColorSpace(on.copy(this),n),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=vn){ve.fromWorkingColorSpace(on.copy(this),t);let n=on.r,i=on.g,s=on.b;return t!==vn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+n,Li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Li),t.getHSL(ya);let i=Jo(Li.h,ya.h,n),s=Jo(Li.s,ya.s,n),a=Jo(Li.l,ya.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new he;he.NAMES=pu;var u0=0,yi=class extends zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=gi(),this.name="",this.blending=Js,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Pl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rl&&(i.blendSrc=this.blendSrc),this.blendDst!==Pl&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let o=[];for(let l in a){let f=a[l];delete f.metadata,o.push(f)}return o}if(n){let a=s(t.textures),o=s(t.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},os=class extends yi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new B,Ma=new bt,ln=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=pc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ma.fromBufferAttribute(this,n),Ma.applyMatrix3(t),this.setXY(n,Ma.x,Ma.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix3(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix4(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyNormalMatrix(t),this.setXYZ(n,He.x,He.y,He.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.transformDirection(t),this.setXYZ(n,He.x,He.y,He.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Qn(n,this.array)),n}setX(t,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Qn(n,this.array)),n}setY(t,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Qn(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Qn(n,this.array)),n}setW(t,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Ee(n,this.array),i=Ee(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Ee(n,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=Ee(n,this.array),i=Ee(i,this.array),s=Ee(s,this.array),a=Ee(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pc&&(t.usage=this.usage),t}};var Qa=class extends ln{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var to=class extends ln{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var ge=class extends ln{constructor(t,n,i){super(new Float32Array(t),n,i)}},d0=0,Ln=new Me,dl=new nn,Os=new B,Tn=new Dn,br=new Dn,Qe=new B,Oe=class e extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(du(t)?to:Qa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new le().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,n,i){return Ln.makeTranslation(t,n,i),this.applyMatrix4(Ln),this}scale(t,n,i){return Ln.makeScale(t,n,i),this.applyMatrix4(Ln),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(i,3))}else{for(let i=0,s=n.count;i<s;i++){let a=t[i];n.setXYZ(i,a.x,a.y,a.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){let l=n[a];br.setFromBufferAttribute(l),this.morphTargetsRelative?(Qe.addVectors(Tn.min,br.min),Tn.expandByPoint(Qe),Qe.addVectors(Tn.max,br.max),Tn.expandByPoint(Qe)):(Tn.expandByPoint(br.min),Tn.expandByPoint(br.max))}Tn.getCenter(i);let s=0;for(let a=0,o=t.count;a<o;a++)Qe.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(Qe));if(n)for(let a=0,o=n.length;a<o;a++){let l=n[a],f=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)Qe.fromBufferAttribute(l,u),f&&(Os.fromBufferAttribute(t,u),Qe.add(Os)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),l=[],f=[];for(let F=0;F<i.count;F++)l[F]=new B,f[F]=new B;let u=new B,h=new B,m=new B,d=new bt,g=new bt,v=new bt,M=new B,_=new B;function p(F,R,S){u.fromBufferAttribute(i,F),h.fromBufferAttribute(i,R),m.fromBufferAttribute(i,S),d.fromBufferAttribute(a,F),g.fromBufferAttribute(a,R),v.fromBufferAttribute(a,S),h.sub(u),m.sub(u),g.sub(d),v.sub(d);let I=1/(g.x*v.y-v.x*g.y);isFinite(I)&&(M.copy(h).multiplyScalar(v.y).addScaledVector(m,-g.y).multiplyScalar(I),_.copy(m).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(I),l[F].add(M),l[R].add(M),l[S].add(M),f[F].add(_),f[R].add(_),f[S].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,R=T.length;F<R;++F){let S=T[F],I=S.start,O=S.count;for(let G=I,H=I+O;G<H;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new B,y=new B,z=new B,L=new B;function U(F){z.fromBufferAttribute(s,F),L.copy(z);let R=l[F];b.copy(R),b.sub(z.multiplyScalar(z.dot(R))).normalize(),y.crossVectors(L,R);let I=y.dot(f[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,I)}for(let F=0,R=T.length;F<R;++F){let S=T[F],I=S.start,O=S.count;for(let G=I,H=I+O;G<H;G+=3)U(t.getX(G+0)),U(t.getX(G+1)),U(t.getX(G+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new B,a=new B,o=new B,l=new B,f=new B,u=new B,h=new B,m=new B;if(t)for(let d=0,g=t.count;d<g;d+=3){let v=t.getX(d+0),M=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,M),o.fromBufferAttribute(n,_),h.subVectors(o,a),m.subVectors(s,a),h.cross(m),l.fromBufferAttribute(i,v),f.fromBufferAttribute(i,M),u.fromBufferAttribute(i,_),l.add(h),f.add(h),u.add(h),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(M,f.x,f.y,f.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let d=0,g=n.count;d<g;d+=3)s.fromBufferAttribute(n,d+0),a.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,a),m.subVectors(s,a),h.cross(m),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Qe.fromBufferAttribute(t,n),Qe.normalize(),t.setXYZ(n,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(l,f){let u=l.array,h=l.itemSize,m=l.normalized,d=new u.constructor(f.length*h),g=0,v=0;for(let M=0,_=f.length;M<_;M++){l.isInterleavedBufferAttribute?g=f[M]*l.data.stride+l.offset:g=f[M]*h;for(let p=0;p<h;p++)d[v++]=u[g++]}return new ln(d,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let l in s){let f=s[l],u=t(f,i);n.setAttribute(l,u)}let a=this.morphAttributes;for(let l in a){let f=[],u=a[l];for(let h=0,m=u.length;h<m;h++){let d=u[h],g=t(d,i);f.push(g)}n.morphAttributes[l]=f}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let u in f)f[u]!==void 0&&(t[u]=f[u]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let f in i){let u=i[f];t.data.attributes[f]=u.toJSON(t.data)}let s={},a=!1;for(let f in this.morphAttributes){let u=this.morphAttributes[f],h=[];for(let m=0,d=u.length;m<d;m++){let g=u[m];h.push(g.toJSON(t.data))}h.length>0&&(s[f]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(n))}let a=t.morphAttributes;for(let u in a){let h=[],m=a[u];for(let d=0,g=m.length;d<g;d++)h.push(m[d].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,h=o.length;u<h;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oh=new Me,Ki=new Or,ba=new Vi,lh=new B,Sa=new B,Ta=new B,Aa=new B,pl=new B,Ea=new B,ch=new B,wa=new B,We=class extends nn{constructor(t=new Oe,n=new os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Ea.set(0,0,0);for(let f=0,u=a.length;f<u;f++){let h=l[f],m=a[f];h!==0&&(pl.fromBufferAttribute(m,t),o?Ea.addScaledVector(pl,h):Ea.addScaledVector(pl.sub(n),h))}n.add(Ea)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(a),Ki.copy(t.ray).recast(t.near),!(ba.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(ba,lh)===null||Ki.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(oh.copy(a).invert(),Ki.copy(t.ray).applyMatrix4(oh),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ki)))}_computeIntersections(t,n,i){let s,a=this.geometry,o=this.material,l=a.index,f=a.attributes.position,u=a.attributes.uv,h=a.attributes.uv1,m=a.attributes.normal,d=a.groups,g=a.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){let _=d[v],p=o[_.materialIndex],T=Math.max(_.start,g.start),b=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let y=T,z=b;y<z;y+=3){let L=l.getX(y),U=l.getX(y+1),F=l.getX(y+2);s=Ca(this,p,t,i,u,h,m,L,U,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let v=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let _=v,p=M;_<p;_+=3){let T=l.getX(_),b=l.getX(_+1),y=l.getX(_+2);s=Ca(this,o,t,i,u,h,m,T,b,y),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}else if(f!==void 0)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){let _=d[v],p=o[_.materialIndex],T=Math.max(_.start,g.start),b=Math.min(f.count,Math.min(_.start+_.count,g.start+g.count));for(let y=T,z=b;y<z;y+=3){let L=y,U=y+1,F=y+2;s=Ca(this,p,t,i,u,h,m,L,U,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let v=Math.max(0,g.start),M=Math.min(f.count,g.start+g.count);for(let _=v,p=M;_<p;_+=3){let T=_,b=_+1,y=_+2;s=Ca(this,o,t,i,u,h,m,T,b,y),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}}};function p0(e,t,n,i,s,a,o,l){let f;if(t.side===xn?f=i.intersectTriangle(o,a,s,!0,l):f=i.intersectTriangle(s,a,o,t.side===Oi,l),f===null)return null;wa.copy(l),wa.applyMatrix4(e.matrixWorld);let u=n.ray.origin.distanceTo(wa);return u<n.near||u>n.far?null:{distance:u,point:wa.clone(),object:e}}function Ca(e,t,n,i,s,a,o,l,f,u){e.getVertexPosition(l,Sa),e.getVertexPosition(f,Ta),e.getVertexPosition(u,Aa);let h=p0(e,t,n,i,Sa,Ta,Aa,ch);if(h){let m=new B;Ni.getBarycoord(ch,Sa,Ta,Aa,m),s&&(h.uv=Ni.getInterpolatedAttribute(s,l,f,u,m,new bt)),a&&(h.uv1=Ni.getInterpolatedAttribute(a,l,f,u,m,new bt)),o&&(h.normal=Ni.getInterpolatedAttribute(o,l,f,u,m,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:f,c:u,normal:new B,materialIndex:0};Ni.getNormal(Sa,Ta,Aa,d.normal),h.face=d,h.barycoord=m}return h}var ls=class e extends Oe{constructor(t=1,n=1,i=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:o};let l=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);let f=[],u=[],h=[],m=[],d=0,g=0;v("z","y","x",-1,-1,i,n,t,o,a,0),v("z","y","x",1,-1,i,n,-t,o,a,1),v("x","z","y",1,1,t,i,n,s,o,2),v("x","z","y",1,-1,t,i,-n,s,o,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(f),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(m,2));function v(M,_,p,T,b,y,z,L,U,F,R){let S=y/U,I=z/F,O=y/2,G=z/2,H=L/2,$=U+1,Y=F+1,rt=0,Q=0,yt=new B;for(let St=0;St<Y;St++){let K=St*I-G;for(let gt=0;gt<$;gt++){let zt=gt*S-O;yt[M]=zt*T,yt[_]=K*b,yt[p]=H,u.push(yt.x,yt.y,yt.z),yt[M]=0,yt[_]=0,yt[p]=L>0?1:-1,h.push(yt.x,yt.y,yt.z),m.push(gt/U),m.push(1-St/F),rt+=1}}for(let St=0;St<F;St++)for(let K=0;K<U;K++){let gt=d+K+$*St,zt=d+K+$*(St+1),et=d+(K+1)+$*(St+1),N=d+(K+1)+$*St;f.push(gt,zt,N),f.push(zt,et,N),Q+=6}l.addGroup(g,Q,R),g+=Q,d+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function sr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function hn(e){let t={};for(let n=0;n<e.length;n++){let i=sr(e[n]);for(let s in i)t[s]=i[s]}return t}function m0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var g0={clone:sr,merge:hn},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends yi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=m0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},eo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=mi}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new B,fh=new bt,hh=new bt,Ze=class extends eo{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=mc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,n){return this.getViewBounds(t,fh,hh),n.subVectors(hh,fh)}setViewOffset(t,n,i,s,a,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Zo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let f=o.fullWidth,u=o.fullHeight;a+=o.offsetX*s/f,n-=o.offsetY*i/u,s*=o.width/f,i*=o.height/u}let l=this.filmOffset;l!==0&&(a+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},zs=-90,ks=1,xc=class extends nn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(zs,ks,t,n);s.layers=this.layers,this.add(s);let a=new Ze(zs,ks,t,n);a.layers=this.layers,this.add(a);let o=new Ze(zs,ks,t,n);o.layers=this.layers,this.add(o);let l=new Ze(zs,ks,t,n);l.layers=this.layers,this.add(l);let f=new Ze(zs,ks,t,n);f.layers=this.layers,this.add(f);let u=new Ze(zs,ks,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,o,l,f]=n;for(let u of n)this.remove(u);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===Ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,o,l,f,u,h]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,a),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,l),t.setRenderTarget(i,3,s),t.render(n,f),t.setRenderTarget(i,4,s),t.render(n,u),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(m,d,g),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},no=class extends yn{constructor(t,n,i,s,a,o,l,f,u,h){t=t!==void 0?t:[],n=n!==void 0?n:tr,super(t,n,i,s,a,o,l,f,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yc=class extends xi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new no(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ti}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),a=new ii({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Bi});a.uniforms.tEquirect.value=n;let o=new We(s,a),l=n.minFilter;return n.minFilter===rs&&(n.minFilter=ti),new xc(1,10,this).update(t,o),n.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){let a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(a)}},ml=new B,x0=new B,y0=new le,pi=class{constructor(t=new B(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=ml.subVectors(i,n).cross(x0.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(ml),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:n.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||y0.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new Vi,Ra=new B,kr=class{constructor(t=new pi,n=new pi,i=new pi,s=new pi,a=new pi,o=new pi){this.planes=[t,n,i,s,a,o]}set(t,n,i,s,a,o){let l=this.planes;return l[0].copy(t),l[1].copy(n),l[2].copy(i),l[3].copy(s),l[4].copy(a),l[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=mi){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],f=s[3],u=s[4],h=s[5],m=s[6],d=s[7],g=s[8],v=s[9],M=s[10],_=s[11],p=s[12],T=s[13],b=s[14],y=s[15];if(i[0].setComponents(f-a,d-u,_-g,y-p).normalize(),i[1].setComponents(f+a,d+u,_+g,y+p).normalize(),i[2].setComponents(f+o,d+h,_+v,y+T).normalize(),i[3].setComponents(f-o,d-h,_-v,y-T).normalize(),i[4].setComponents(f-l,d-m,_-M,y-b).normalize(),n===mi)i[5].setComponents(f+l,d+m,_+M,y+b).normalize();else if(n===Ja)i[5].setComponents(l,m,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ji.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gu(){let e=null,t=!1,n=null,i=null;function s(a,o){n(a,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function M0(e){let t=new WeakMap;function n(l,f){let u=l.array,h=l.usage,m=u.byteLength,d=e.createBuffer();e.bindBuffer(f,d),e.bufferData(f,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=e.FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=e.SHORT;else if(u instanceof Uint32Array)g=e.UNSIGNED_INT;else if(u instanceof Int32Array)g=e.INT;else if(u instanceof Int8Array)g=e.BYTE;else if(u instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,f,u){let h=f.array,m=f.updateRanges;if(e.bindBuffer(u,l),m.length===0)e.bufferSubData(u,0,h);else{m.sort((g,v)=>g.start-v.start);let d=0;for(let g=1;g<m.length;g++){let v=m[d],M=m[g];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++d,m[d]=M)}m.length=d+1;for(let g=0,v=m.length;g<v;g++){let M=m[g];e.bufferSubData(u,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=t.get(l);f&&(e.deleteBuffer(f.buffer),t.delete(l))}function o(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,f));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,f),u.version=l.version}}return{get:s,remove:a,update:o}}var Un=class e extends Oe{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,o=n/2,l=Math.floor(i),f=Math.floor(s),u=l+1,h=f+1,m=t/l,d=n/f,g=[],v=[],M=[],_=[];for(let p=0;p<h;p++){let T=p*d-o;for(let b=0;b<u;b++){let y=b*m-a;v.push(y,-T,0),M.push(0,0,1),_.push(b/l),_.push(1-p/f)}}for(let p=0;p<f;p++)for(let T=0;T<l;T++){let b=T+u*p,y=T+u*(p+1),z=T+1+u*(p+1),L=T+1+u*p;g.push(b,y,L),g.push(y,z,L)}this.setIndex(g),this.setAttribute("position",new ge(v,3)),this.setAttribute("normal",new ge(M,3)),this.setAttribute("uv",new ge(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#endif`,pp=`#ifdef USE_ENVMAP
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,yp=`struct PhysicalMaterial {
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
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Am=`varying vec3 vWorldDirection;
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
}`,wm=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Rm=`#define DISTANCE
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
}`,Pm=`#define DISTANCE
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
}`,Im=`varying vec3 vWorldDirection;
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
}`,Dm=`uniform float scale;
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
}`,Nm=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,km=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define TOON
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
}`,Zm=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,Qm=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:b0,alphahash_pars_fragment:S0,alphamap_fragment:T0,alphamap_pars_fragment:A0,alphatest_fragment:E0,alphatest_pars_fragment:w0,aomap_fragment:C0,aomap_pars_fragment:R0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:U0,iridescence_fragment:N0,bumpmap_pars_fragment:B0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:k0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:H0,color_vertex:W0,common:X0,cube_uv_reflection_fragment:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:Z0,displacementmap_vertex:J0,emissivemap_fragment:$0,emissivemap_pars_fragment:K0,colorspace_fragment:j0,colorspace_pars_fragment:Q0,envmap_fragment:tp,envmap_common_pars_fragment:ep,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:fp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:dp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:_p,lights_phong_pars_fragment:vp,lights_physical_fragment:xp,lights_physical_pars_fragment:yp,lights_fragment_begin:Mp,lights_fragment_maps:bp,lights_fragment_end:Sp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:wp,map_fragment:Cp,map_pars_fragment:Rp,map_particle_fragment:Pp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Up,morphcolor_vertex:Np,morphnormal_vertex:Bp,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:zp,normal_fragment_maps:kp,normal_pars_fragment:Vp,normal_pars_vertex:Gp,normal_vertex:Hp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Zp,opaque_fragment:Jp,packing:$p,premultiplied_alpha_fragment:Kp,project_vertex:jp,dithering_fragment:Qp,dithering_pars_fragment:tm,roughnessmap_fragment:em,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:am,skinbase_vertex:om,skinning_pars_vertex:lm,skinning_vertex:cm,skinnormal_vertex:fm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:dm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:_m,uv_pars_vertex:vm,uv_vertex:xm,worldpos_vertex:ym,background_vert:Mm,background_frag:bm,backgroundCube_vert:Sm,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Em,depth_vert:wm,depth_frag:Cm,distanceRGBA_vert:Rm,distanceRGBA_frag:Pm,equirect_vert:Im,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Um,meshbasic_vert:Nm,meshbasic_frag:Bm,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:zm,meshmatcap_frag:km,meshnormal_vert:Vm,meshnormal_frag:Gm,meshphong_vert:Hm,meshphong_frag:Wm,meshphysical_vert:Xm,meshphysical_frag:qm,meshtoon_vert:Ym,meshtoon_frag:Zm,points_vert:Jm,points_frag:$m,shadow_vert:Km,shadow_frag:jm,sprite_vert:Qm,sprite_frag:t1},Lt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},jn={basic:{uniforms:hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new he(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:hn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:hn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new he(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:hn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:hn([Lt.points,Lt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:hn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:hn([Lt.common,Lt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:hn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:hn([Lt.sprite,Lt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:hn([Lt.common,Lt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:hn([Lt.lights,Lt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};jn.physical={uniforms:hn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Pa={r:0,b:0,g:0},Qi=new ni,e1=new Me;function n1(e,t,n,i,s,a,o){let l=new he(0),f=a===!0?0:1,u,h,m=null,d=0,g=null;function v(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?n:t).get(b)),b}function M(T){let b=!1,y=v(T);y===null?p(l,f):y&&y.isColor&&(p(y,1),b=!0);let z=e.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(T,b){let y=v(b);y&&(y.isCubeTexture||y.mapping===Eo)?(h===void 0&&(h=new We(new ls(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:sr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(b.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(Qi)),h.material.toneMapped=ve.getTransfer(y.colorSpace)!==Ae,(m!==y||d!==y.version||g!==e.toneMapping)&&(h.material.needsUpdate=!0,m=y,d=y.version,g=e.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new We(new Un(2,2),new ii({name:"BackgroundMaterial",uniforms:sr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=ve.getTransfer(y.colorSpace)!==Ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(m!==y||d!==y.version||g!==e.toneMapping)&&(u.material.needsUpdate=!0,m=y,d=y.version,g=e.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null))}function p(T,b){T.getRGB(Pa,mu(e)),i.buffers.color.setClear(Pa.r,Pa.g,Pa.b,b,o)}return{getClearColor:function(){return l},setClearColor:function(T,b=1){l.set(T),f=b,p(l,f)},getClearAlpha:function(){return f},setClearAlpha:function(T){f=T,p(l,f)},render:M,addToRenderList:_}}function i1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),a=s,o=!1;function l(S,I,O,G,H){let $=!1,Y=m(G,O,I);a!==Y&&(a=Y,u(a.object)),$=g(S,G,O,H),$&&v(S,G,O,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(S,I,O,G),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function f(){return e.createVertexArray()}function u(S){return e.bindVertexArray(S)}function h(S){return e.deleteVertexArray(S)}function m(S,I,O){let G=O.wireframe===!0,H=i[S.id];H===void 0&&(H={},i[S.id]=H);let $=H[I.id];$===void 0&&($={},H[I.id]=$);let Y=$[G];return Y===void 0&&(Y=d(f()),$[G]=Y),Y}function d(S){let I=[],O=[],G=[];for(let H=0;H<n;H++)I[H]=0,O[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:G,object:S,attributes:{},index:null}}function g(S,I,O,G){let H=a.attributes,$=I.attributes,Y=0,rt=O.getAttributes();for(let Q in rt)if(rt[Q].location>=0){let St=H[Q],K=$[Q];if(K===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),St===void 0||St.attribute!==K||K&&St.data!==K.data)return!0;Y++}return a.attributesNum!==Y||a.index!==G}function v(S,I,O,G){let H={},$=I.attributes,Y=0,rt=O.getAttributes();for(let Q in rt)if(rt[Q].location>=0){let St=$[Q];St===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(St=S.instanceColor));let K={};K.attribute=St,St&&St.data&&(K.data=St.data),H[Q]=K,Y++}a.attributes=H,a.attributesNum=Y,a.index=G}function M(){let S=a.newAttributes;for(let I=0,O=S.length;I<O;I++)S[I]=0}function _(S){p(S,0)}function p(S,I){let O=a.newAttributes,G=a.enabledAttributes,H=a.attributeDivisors;O[S]=1,G[S]===0&&(e.enableVertexAttribArray(S),G[S]=1),H[S]!==I&&(e.vertexAttribDivisor(S,I),H[S]=I)}function T(){let S=a.newAttributes,I=a.enabledAttributes;for(let O=0,G=I.length;O<G;O++)I[O]!==S[O]&&(e.disableVertexAttribArray(O),I[O]=0)}function b(S,I,O,G,H,$,Y){Y===!0?e.vertexAttribIPointer(S,I,O,H,$):e.vertexAttribPointer(S,I,O,G,H,$)}function y(S,I,O,G){M();let H=G.attributes,$=O.getAttributes(),Y=I.defaultAttributeValues;for(let rt in $){let Q=$[rt];if(Q.location>=0){let yt=H[rt];if(yt===void 0&&(rt==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),rt==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor)),yt!==void 0){let St=yt.normalized,K=yt.itemSize,gt=t.get(yt);if(gt===void 0)continue;let zt=gt.buffer,et=gt.type,N=gt.bytesPerElement,j=et===e.INT||et===e.UNSIGNED_INT||yt.gpuType===sf;if(yt.isInterleavedBufferAttribute){let Z=yt.data,ot=Z.stride,Mt=yt.offset;if(Z.isInstancedInterleavedBuffer){for(let Pt=0;Pt<Q.locationSize;Pt++)p(Q.location+Pt,Z.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Pt=0;Pt<Q.locationSize;Pt++)_(Q.location+Pt);e.bindBuffer(e.ARRAY_BUFFER,zt);for(let Pt=0;Pt<Q.locationSize;Pt++)b(Q.location+Pt,K/Q.locationSize,et,St,ot*N,(Mt+K/Q.locationSize*Pt)*N,j)}else{if(yt.isInstancedBufferAttribute){for(let Z=0;Z<Q.locationSize;Z++)p(Q.location+Z,yt.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Z=0;Z<Q.locationSize;Z++)_(Q.location+Z);e.bindBuffer(e.ARRAY_BUFFER,zt);for(let Z=0;Z<Q.locationSize;Z++)b(Q.location+Z,K/Q.locationSize,et,St,K*N,K/Q.locationSize*Z*N,j)}}else if(Y!==void 0){let St=Y[rt];if(St!==void 0)switch(St.length){case 2:e.vertexAttrib2fv(Q.location,St);break;case 3:e.vertexAttrib3fv(Q.location,St);break;case 4:e.vertexAttrib4fv(Q.location,St);break;default:e.vertexAttrib1fv(Q.location,St)}}}}T()}function z(){F();for(let S in i){let I=i[S];for(let O in I){let G=I[O];for(let H in G)h(G[H].object),delete G[H];delete I[O]}delete i[S]}}function L(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let O in I){let G=I[O];for(let H in G)h(G[H].object),delete G[H];delete I[O]}delete i[S.id]}function U(S){for(let I in i){let O=i[I];if(O[S.id]===void 0)continue;let G=O[S.id];for(let H in G)h(G[H].object),delete G[H];delete O[S.id]}}function F(){R(),o=!0,a!==s&&(a=s,u(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:F,resetDefaultState:R,dispose:z,releaseStatesOfGeometry:L,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:_,disableUnusedAttributes:T}}function s1(e,t,n){let i;function s(u){i=u}function a(u,h){e.drawArrays(i,u,h),n.update(h,i,1)}function o(u,h,m){m!==0&&(e.drawArraysInstanced(i,u,h,m),n.update(h,i,m))}function l(u,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,h,0,m);let g=0;for(let v=0;v<m;v++)g+=h[v];n.update(g,i,1)}function f(u,h,m,d){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let v=0;v<u.length;v++)o(u[v],h[v],d[v]);else{g.multiDrawArraysInstancedWEBGL(i,u,0,h,0,d,0,m);let v=0;for(let M=0;M<m;M++)v+=h[M]*d[M];n.update(v,i,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=f}function r1(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==Wn&&i.convert(U)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(U){let F=U===Qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==vi&&i.convert(U)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ei&&!F)}function f(U){if(U==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp",h=f(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let m=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),z=v>0,L=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:d,maxTextures:g,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:z,maxSamples:L}}function a1(e){let t=this,n=null,i=0,s=!1,a=!1,o=new pi,l=new le,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let g=m.length!==0||d||i!==0||s;return s=d,i=m.length,g},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,d){n=h(m,d,0)},this.setState=function(m,d,g){let v=m.clippingPlanes,M=m.clipIntersection,_=m.clipShadows,p=e.get(m);if(!s||v===null||v.length===0||a&&!_)a?h(null):u();else{let T=a?0:i,b=T*4,y=p.clippingState||null;f.value=y,y=h(v,d,b,g);for(let z=0;z!==b;++z)y[z]=n[z];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function u(){f.value!==n&&(f.value=n,f.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(m,d,g,v){let M=m!==null?m.length:0,_=null;if(M!==0){if(_=f.value,v!==!0||_===null){let p=g+M*4,T=d.matrixWorldInverse;l.getNormalMatrix(T),(_===null||_.length<p)&&(_=new Float32Array(p));for(let b=0,y=g;b!==M;++b,y+=4)o.copy(m[b]).applyMatrix4(T,l),o.normal.toArray(_,y),_[y+3]=o.constant}f.value=_,f.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,_}}function o1(e){let t=new WeakMap;function n(o,l){return l===Ol?o.mapping=tr:l===zl&&(o.mapping=er),o}function i(o){if(o&&o.isTexture){let l=o.mapping;if(l===Ol||l===zl)if(t.has(o)){let f=t.get(o).texture;return n(f,o.mapping)}else{let f=o.image;if(f&&f.height>0){let u=new yc(f.height);return u.fromEquirectangularTexture(e,o),t.set(o,u),o.addEventListener("dispose",s),n(u.texture,o.mapping)}else return null}}return o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let f=t.get(l);f!==void 0&&(t.delete(l),f.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var io=class extends eo{constructor(t=-1,n=1,i=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,o=i+t,l=s+n,f=s-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,o=a+u*this.view.width,l-=h*this.view.offsetY,f=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,l,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Ys=4,uh=[.125,.215,.35,.446,.526,.582],is=20,gl=new io,dh=new he,_l=null,vl=0,xl=0,yl=!1,es=(1+Math.sqrt(5))/2,Vs=1/es,ph=[new B(-es,Vs,0),new B(es,Vs,0),new B(-Vs,0,es),new B(Vs,0,es),new B(0,es,-Vs),new B(0,es,Vs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],so=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){_l=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a),n>0&&this._blur(a,0,0,n),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_l,vl,xl),this._renderer.xr.enabled=yl,t.scissorTest=!1,Ia(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_l=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:Qr,format:Wn,colorSpace:dr,depthBuffer:!1},s=mh(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l1(a)),this._blurMaterial=c1(a,t,n)}return s}_compileMaterial(t){let n=new We(this._lodPlanes[0],t);this._renderer.compile(n,gl)}_sceneToCubeUV(t,n,i,s){let l=new Ze(90,1,n,i),f=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,d=h.toneMapping;h.getClearColor(dh),h.toneMapping=Fi,h.autoClear=!1;let g=new os({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),v=new We(new ls,g),M=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,M=!0):(g.color.copy(dh),M=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(l.up.set(0,f[p],0),l.lookAt(u[p],0,0)):T===1?(l.up.set(0,0,f[p]),l.lookAt(0,u[p],0)):(l.up.set(0,f[p],0),l.lookAt(0,0,u[p]));let b=this._cubeSize;Ia(s,T*b,p>2?b:0,b,b),h.setRenderTarget(s),M&&h.render(v,l),h.render(t,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=m,t.background=_}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===tr||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let a=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],a),l=a.uniforms;l.envMap.value=t;let f=this._cubeSize;Ia(n,0,0,3*f,2*f),i.setRenderTarget(n),i.render(o,gl)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),l=ph[(s-a-1)%ph.length];this._blur(t,a-1,a,o,l)}n.autoClear=i}_blur(t,n,i,s,a){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",a),this._halfBlur(o,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,o,l){let f=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new We(this._lodPlanes[s],u),d=u.uniforms,g=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*is-1),M=a/v,_=isFinite(a)?1+Math.floor(h*M):is;_>is&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${is}`);let p=[],T=0;for(let U=0;U<is;++U){let F=U/M,R=Math.exp(-F*F/2);p.push(R),U===0?T+=R:U<_&&(T+=2*R)}for(let U=0;U<p.length;U++)p[U]=p[U]/T;d.envMap.value=t.texture,d.samples.value=_,d.weights.value=p,d.latitudinal.value=o==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:b}=this;d.dTheta.value=v,d.mipInt.value=b-i;let y=this._sizeLods[s],z=3*y*(s>b-Ys?s-b+Ys:0),L=4*(this._cubeSize-y);Ia(n,z,L,3*y,2*y),f.setRenderTarget(n),f.render(m,gl)}};function l1(e){let t=[],n=[],i=[],s=e,a=e-Ys+1+uh.length;for(let o=0;o<a;o++){let l=Math.pow(2,s);n.push(l);let f=1/l;o>e-Ys?f=uh[o-e+Ys-1]:o===0&&(f=0),i.push(f);let u=1/(l-2),h=-u,m=1+u,d=[h,h,m,h,m,m,h,h,m,m,h,m],g=6,v=6,M=3,_=2,p=1,T=new Float32Array(M*v*g),b=new Float32Array(_*v*g),y=new Float32Array(p*v*g);for(let L=0;L<g;L++){let U=L%3*2/3-1,F=L>2?0:-1,R=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];T.set(R,M*v*L),b.set(d,_*v*L);let S=[L,L,L,L,L,L];y.set(S,p*v*L)}let z=new Oe;z.setAttribute("position",new ln(T,M)),z.setAttribute("uv",new ln(b,_)),z.setAttribute("faceIndex",new ln(y,p)),t.push(z),s>Ys&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function mh(e,t,n){let i=new xi(e,t,n);return i.texture.mapping=Eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ia(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function c1(e,t,n){let i=new Float32Array(is),s=new B(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function gh(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function _h(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function hf(){return`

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
	`}function f1(e){let t=new WeakMap,n=null;function i(l){if(l&&l.isTexture){let f=l.mapping,u=f===Ol||f===zl,h=f===tr||f===er;if(u||h){let m=t.get(l),d=m!==void 0?m.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return n===null&&(n=new so(e)),m=u?n.fromEquirectangular(l,m):n.fromCubemap(l,m),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),m.texture;if(m!==void 0)return m.texture;{let g=l.image;return u&&g&&g.height>0||h&&g&&s(g)?(n===null&&(n=new so(e)),m=u?n.fromEquirectangular(l):n.fromCubemap(l),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),l.addEventListener("dispose",a),m.texture):null}}}return l}function s(l){let f=0,u=6;for(let h=0;h<u;h++)l[h]!==void 0&&f++;return f===u}function a(l){let f=l.target;f.removeEventListener("dispose",a);let u=t.get(f);u!==void 0&&(t.delete(f),u.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function h1(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Pr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function u1(e,t,n,i){let s={},a=new WeakMap;function o(m){let d=m.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let M=d.morphAttributes[v];for(let _=0,p=M.length;_<p;_++)t.remove(M[_])}d.removeEventListener("dispose",o),delete s[d.id];let g=a.get(d);g&&(t.remove(g),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function l(m,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function f(m){let d=m.attributes;for(let v in d)t.update(d[v],e.ARRAY_BUFFER);let g=m.morphAttributes;for(let v in g){let M=g[v];for(let _=0,p=M.length;_<p;_++)t.update(M[_],e.ARRAY_BUFFER)}}function u(m){let d=[],g=m.index,v=m.attributes.position,M=0;if(g!==null){let T=g.array;M=g.version;for(let b=0,y=T.length;b<y;b+=3){let z=T[b+0],L=T[b+1],U=T[b+2];d.push(z,L,L,U,U,z)}}else if(v!==void 0){let T=v.array;M=v.version;for(let b=0,y=T.length/3-1;b<y;b+=3){let z=b+0,L=b+1,U=b+2;d.push(z,L,L,U,U,z)}}else return;let _=new(du(d)?to:Qa)(d,1);_.version=M;let p=a.get(m);p&&t.remove(p),a.set(m,_)}function h(m){let d=a.get(m);if(d){let g=m.index;g!==null&&d.version<g.version&&u(m)}else u(m);return a.get(m)}return{get:l,update:f,getWireframeAttribute:h}}function d1(e,t,n){let i;function s(d){i=d}let a,o;function l(d){a=d.type,o=d.bytesPerElement}function f(d,g){e.drawElements(i,g,a,d*o),n.update(g,i,1)}function u(d,g,v){v!==0&&(e.drawElementsInstanced(i,g,a,d*o,v),n.update(g,i,v))}function h(d,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,d,0,v);let _=0;for(let p=0;p<v;p++)_+=g[p];n.update(_,i,1)}function m(d,g,v,M){if(v===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<d.length;p++)u(d[p]/o,g[p],M[p]);else{_.multiDrawElementsInstancedWEBGL(i,g,0,a,d,0,M,0,v);let p=0;for(let T=0;T<v;T++)p+=g[T]*M[T];n.update(p,i,1)}}this.setMode=s,this.setIndex=l,this.render=f,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function p1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,l){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=l*(a/3);break;case e.LINES:n.lines+=l*(a/2);break;case e.LINE_STRIP:n.lines+=l*(a-1);break;case e.LINE_LOOP:n.lines+=l*a;break;case e.POINTS:n.points+=l*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function m1(e,t,n){let i=new WeakMap,s=new we;function a(o,l,f){let u=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0,d=i.get(l);if(d===void 0||d.count!==m){let R=function(){U.dispose(),i.delete(l),l.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let g=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],b=0;g===!0&&(b=1),v===!0&&(b=2),M===!0&&(b=3);let y=l.attributes.position.count*b,z=1;y>t.maxTextureSize&&(z=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let L=new Float32Array(y*z*4*m),U=new ja(L,y,z,m);U.type=ei,U.needsUpdate=!0;let F=b*4;for(let S=0;S<m;S++){let I=_[S],O=p[S],G=T[S],H=y*z*4*S;for(let $=0;$<I.count;$++){let Y=$*F;g===!0&&(s.fromBufferAttribute(I,$),L[H+Y+0]=s.x,L[H+Y+1]=s.y,L[H+Y+2]=s.z,L[H+Y+3]=0),v===!0&&(s.fromBufferAttribute(O,$),L[H+Y+4]=s.x,L[H+Y+5]=s.y,L[H+Y+6]=s.z,L[H+Y+7]=0),M===!0&&(s.fromBufferAttribute(G,$),L[H+Y+8]=s.x,L[H+Y+9]=s.y,L[H+Y+10]=s.z,L[H+Y+11]=G.itemSize===4?s.w:1)}}d={count:m,texture:U,size:new bt(y,z)},i.set(l,d),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let M=0;M<u.length;M++)g+=u[M];let v=l.morphTargetsRelative?1:1-g;f.getUniforms().setValue(e,"morphTargetBaseInfluence",v),f.getUniforms().setValue(e,"morphTargetInfluences",u)}f.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),f.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:a}}function g1(e,t,n,i){let s=new WeakMap;function a(f){let u=i.render.frame,h=f.geometry,m=t.get(f,h);if(s.get(m)!==u&&(t.update(m),s.set(m,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),s.get(f)!==u&&(n.update(f.instanceMatrix,e.ARRAY_BUFFER),f.instanceColor!==null&&n.update(f.instanceColor,e.ARRAY_BUFFER),s.set(f,u))),f.isSkinnedMesh){let d=f.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return m}function o(){s=new WeakMap}function l(f){let u=f.target;u.removeEventListener("dispose",l),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}var ro=class extends yn{constructor(t,n,i,s,a,o,l,f,u,h=$s){if(h!==$s&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$s&&(i=as),i===void 0&&h===ir&&(i=nr),super(null,s,a,o,l,f,h,i,u),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=l!==void 0?l:An,this.minFilter=f!==void 0?f:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},_u=new yn,vh=new ro(1,1),vu=new ja,xu=new vc,yu=new no,xh=[],yh=[],Mh=new Float32Array(16),bh=new Float32Array(9),Sh=new Float32Array(4);function pr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=xh[s];if(a===void 0&&(a=new Float32Array(s),xh[s]=a),t!==0){i.toArray(a,0);for(let o=1,l=0;o!==t;++o)l+=n,e[o].toArray(a,l)}return a}function Je(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function $e(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Co(e,t){let n=yh[t];n===void 0&&(n=new Int32Array(t),yh[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function _1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2fv(this.addr,t),$e(n,t)}}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Je(n,t))return;e.uniform3fv(this.addr,t),$e(n,t)}}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4fv(this.addr,t),$e(n,t)}}function M1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),$e(n,t)}else{if(Je(n,i))return;Sh.set(i),e.uniformMatrix2fv(this.addr,!1,Sh),$e(n,i)}}function b1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),$e(n,t)}else{if(Je(n,i))return;bh.set(i),e.uniformMatrix3fv(this.addr,!1,bh),$e(n,i)}}function S1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),$e(n,t)}else{if(Je(n,i))return;Mh.set(i),e.uniformMatrix4fv(this.addr,!1,Mh),$e(n,i)}}function T1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function A1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2iv(this.addr,t),$e(n,t)}}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Je(n,t))return;e.uniform3iv(this.addr,t),$e(n,t)}}function w1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4iv(this.addr,t),$e(n,t)}}function C1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function R1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2uiv(this.addr,t),$e(n,t)}}function P1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Je(n,t))return;e.uniform3uiv(this.addr,t),$e(n,t)}}function I1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4uiv(this.addr,t),$e(n,t)}}function L1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(vh.compareFunction=uu,a=vh):a=_u,n.setTexture2D(t||a,s)}function D1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||xu,s)}function U1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||yu,s)}function N1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||vu,s)}function B1(e){switch(e){case 5126:return _1;case 35664:return v1;case 35665:return x1;case 35666:return y1;case 35674:return M1;case 35675:return b1;case 35676:return S1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return E1;case 35669:case 35673:return w1;case 5125:return C1;case 36294:return R1;case 36295:return P1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return N1}}function F1(e,t){e.uniform1fv(this.addr,t)}function O1(e,t){let n=pr(t,this.size,2);e.uniform2fv(this.addr,n)}function z1(e,t){let n=pr(t,this.size,3);e.uniform3fv(this.addr,n)}function k1(e,t){let n=pr(t,this.size,4);e.uniform4fv(this.addr,n)}function V1(e,t){let n=pr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function G1(e,t){let n=pr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function H1(e,t){let n=pr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function W1(e,t){e.uniform1iv(this.addr,t)}function X1(e,t){e.uniform2iv(this.addr,t)}function q1(e,t){e.uniform3iv(this.addr,t)}function Y1(e,t){e.uniform4iv(this.addr,t)}function Z1(e,t){e.uniform1uiv(this.addr,t)}function J1(e,t){e.uniform2uiv(this.addr,t)}function $1(e,t){e.uniform3uiv(this.addr,t)}function K1(e,t){e.uniform4uiv(this.addr,t)}function j1(e,t,n){let i=this.cache,s=t.length,a=Co(n,s);Je(i,a)||(e.uniform1iv(this.addr,a),$e(i,a));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||_u,a[o])}function Q1(e,t,n){let i=this.cache,s=t.length,a=Co(n,s);Je(i,a)||(e.uniform1iv(this.addr,a),$e(i,a));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||xu,a[o])}function t2(e,t,n){let i=this.cache,s=t.length,a=Co(n,s);Je(i,a)||(e.uniform1iv(this.addr,a),$e(i,a));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||yu,a[o])}function e2(e,t,n){let i=this.cache,s=t.length,a=Co(n,s);Je(i,a)||(e.uniform1iv(this.addr,a),$e(i,a));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||vu,a[o])}function n2(e){switch(e){case 5126:return F1;case 35664:return O1;case 35665:return z1;case 35666:return k1;case 35674:return V1;case 35675:return G1;case 35676:return H1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return J1;case 36295:return $1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return e2}}var Mc=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=B1(n.type)}},bc=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=n2(n.type)}},Sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,o=s.length;a!==o;++a){let l=s[a];l.setValue(t,n[l.id],i)}}},Ml=/(\w+)(\])?(\[|\.)?/g;function Th(e,t){e.seq.push(t),e.map[t.id]=t}function i2(e,t,n){let i=e.name,s=i.length;for(Ml.lastIndex=0;;){let a=Ml.exec(i),o=Ml.lastIndex,l=a[1],f=a[2]==="]",u=a[3];if(f&&(l=l|0),u===void 0||u==="["&&o+2===s){Th(n,u===void 0?new Mc(l,e,t):new bc(l,e,t));break}else{let m=n.map[l];m===void 0&&(m=new Sc(l),Th(n,m)),n=m}}}var js=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(n,s),o=t.getUniformLocation(n,a.name);i2(a,o,this)}}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,o=n.length;a!==o;++a){let l=n[a],f=i[l.id];f.needsUpdate!==!1&&l.setValue(t,f.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function Ah(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var s2=37297,r2=0;function a2(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let o=s;o<a;o++){let l=o+1;i.push(`${l===t?">":" "} ${l}: ${n[o]}`)}return i.join(`
`)}var Eh=new le;function o2(e){ve._getMatrix(Eh,ve.workingColorSpace,e);let t=`mat3( ${Eh.elements.map(n=>n.toFixed(4))} )`;switch(ve.getTransfer(e)){case wo:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function wh(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+a2(e.getShaderSource(t),o)}else return s}function l2(e,t){let n=o2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function c2(e,t){let n;switch(t){case Ud:n="Linear";break;case Nd:n="Reinhard";break;case Bd:n="Cineon";break;case Fd:n="ACESFilmic";break;case zd:n="AgX";break;case kd:n="Neutral";break;case Od:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var La=new B;function f2(){ve.getLuminanceCoefficients(La);let e=La.x.toFixed(4),t=La.y.toFixed(4),n=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h2(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function u2(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function d2(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),o=a.name,l=1;a.type===e.FLOAT_MAT2&&(l=2),a.type===e.FLOAT_MAT3&&(l=3),a.type===e.FLOAT_MAT4&&(l=4),n[o]={type:a.type,location:e.getAttribLocation(t,o),locationSize:l}}return n}function Ir(e){return e!==""}function Ch(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(e){return e.replace(p2,g2)}var m2=new Map;function g2(e,t){let n=fe[t];if(n===void 0){let i=m2.get(t);if(i!==void 0)n=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Tc(n)}var _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ph(e){return e.replace(_2,v2)}function v2(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ih(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function x2(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===nf?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function y2(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case Eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M2(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===er&&(t="ENVMAP_MODE_REFRACTION"),t}function b2(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case tu:t="ENVMAP_BLENDING_MULTIPLY";break;case Ld:t="ENVMAP_BLENDING_MIX";break;case Dd:t="ENVMAP_BLENDING_ADD";break}return t}function S2(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function T2(e,t,n,i){let s=e.getContext(),a=n.defines,o=n.vertexShader,l=n.fragmentShader,f=x2(n),u=y2(n),h=M2(n),m=b2(n),d=S2(n),g=h2(n),v=u2(a),M=s.createProgram(),_,p,T=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Ir).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(_=[Ih(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+f:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[Ih(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+m:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+f:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Fi?"#define TONE_MAPPING":"",n.toneMapping!==Fi?fe.tonemapping_pars_fragment:"",n.toneMapping!==Fi?c2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,l2("linearToOutputTexel",n.outputColorSpace),f2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ir).join(`
`)),o=Tc(o),o=Ch(o,n),o=Rh(o,n),l=Tc(l),l=Ch(l,n),l=Rh(l,n),o=Ph(o),l=Ph(l),n.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",n.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=T+_+o,y=T+p+l,z=Ah(s,s.VERTEX_SHADER,b),L=Ah(s,s.FRAGMENT_SHADER,y);s.attachShader(M,z),s.attachShader(M,L),n.index0AttributeName!==void 0?s.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function U(I){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(M).trim(),G=s.getShaderInfoLog(z).trim(),H=s.getShaderInfoLog(L).trim(),$=!0,Y=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,M,z,L);else{let rt=wh(s,z,"vertex"),Q=wh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+rt+`
`+Q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(G===""||H==="")&&(Y=!1);Y&&(I.diagnostics={runnable:$,programLog:O,vertexShader:{log:G,prefix:_},fragmentShader:{log:H,prefix:p}})}s.deleteShader(z),s.deleteShader(L),F=new js(s,M),R=d2(s,M)}let F;this.getUniforms=function(){return F===void 0&&U(this),F};let R;this.getAttributes=function(){return R===void 0&&U(this),R};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(M,s2)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=r2++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=z,this.fragmentShader=L,this}var A2=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Ec(t),n.set(t,i)),i}},Ec=class{constructor(t){this.id=A2++,this.code=t,this.usedTimes=0}};function E2(e,t,n,i,s,a,o){let l=new zr,f=new Ac,u=new Set,h=[],m=s.logarithmicDepthBuffer,d=s.vertexTextures,g=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(R){return u.add(R),R===0?"uv":`uv${R}`}function _(R,S,I,O,G){let H=O.fog,$=G.geometry,Y=R.isMeshStandardMaterial?O.environment:null,rt=(R.isMeshStandardMaterial?n:t).get(R.envMap||Y),Q=rt&&rt.mapping===Eo?rt.image.height:null,yt=v[R.type];R.precision!==null&&(g=s.getMaxPrecision(R.precision),g!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",g,"instead."));let St=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,K=St!==void 0?St.length:0,gt=0;$.morphAttributes.position!==void 0&&(gt=1),$.morphAttributes.normal!==void 0&&(gt=2),$.morphAttributes.color!==void 0&&(gt=3);let zt,et,N,j;if(yt){let Te=jn[yt];zt=Te.vertexShader,et=Te.fragmentShader}else zt=R.vertexShader,et=R.fragmentShader,f.update(R),N=f.getVertexShaderID(R),j=f.getFragmentShaderID(R);let Z=e.getRenderTarget(),ot=e.state.buffers.depth.getReversed(),Mt=G.isInstancedMesh===!0,Pt=G.isBatchedMesh===!0,Yt=!!R.map,it=!!R.matcap,ut=!!rt,D=!!R.aoMap,Ht=!!R.lightMap,vt=!!R.bumpMap,Wt=!!R.normalMap,Ct=!!R.displacementMap,te=!!R.emissiveMap,Vt=!!R.metalnessMap,P=!!R.roughnessMap,A=R.anisotropy>0,J=R.clearcoat>0,lt=R.dispersion>0,mt=R.iridescence>0,ct=R.sheen>0,Zt=R.transmission>0,Dt=A&&!!R.anisotropyMap,Gt=J&&!!R.clearcoatMap,me=J&&!!R.clearcoatNormalMap,xt=J&&!!R.clearcoatRoughnessMap,Xt=mt&&!!R.iridescenceMap,ee=mt&&!!R.iridescenceThicknessMap,se=ct&&!!R.sheenColorMap,qt=ct&&!!R.sheenRoughnessMap,_e=!!R.specularMap,ce=!!R.specularColorMap,Ie=!!R.specularIntensityMap,V=Zt&&!!R.transmissionMap,Ut=Zt&&!!R.thicknessMap,st=!!R.gradientMap,ht=!!R.alphaMap,Ft=R.alphaTest>0,Nt=!!R.alphaHash,ae=!!R.extensions,ke=Fi;R.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ke=e.toneMapping);let rn={shaderID:yt,shaderType:R.type,shaderName:R.name,vertexShader:zt,fragmentShader:et,defines:R.defines,customVertexShaderID:N,customFragmentShaderID:j,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:g,batching:Pt,batchingColor:Pt&&G._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&G.instanceColor!==null,instancingMorph:Mt&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?e.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:dr,alphaToCoverage:!!R.alphaToCoverage,map:Yt,matcap:it,envMap:ut,envMapMode:ut&&rt.mapping,envMapCubeUVHeight:Q,aoMap:D,lightMap:Ht,bumpMap:vt,normalMap:Wt,displacementMap:d&&Ct,emissiveMap:te,normalMapObjectSpace:Wt&&R.normalMapType===Wd,normalMapTangentSpace:Wt&&R.normalMapType===hu,metalnessMap:Vt,roughnessMap:P,anisotropy:A,anisotropyMap:Dt,clearcoat:J,clearcoatMap:Gt,clearcoatNormalMap:me,clearcoatRoughnessMap:xt,dispersion:lt,iridescence:mt,iridescenceMap:Xt,iridescenceThicknessMap:ee,sheen:ct,sheenColorMap:se,sheenRoughnessMap:qt,specularMap:_e,specularColorMap:ce,specularIntensityMap:Ie,transmission:Zt,transmissionMap:V,thicknessMap:Ut,gradientMap:st,opaque:R.transparent===!1&&R.blending===Js&&R.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ft,alphaHash:Nt,combine:R.combine,mapUv:Yt&&M(R.map.channel),aoMapUv:D&&M(R.aoMap.channel),lightMapUv:Ht&&M(R.lightMap.channel),bumpMapUv:vt&&M(R.bumpMap.channel),normalMapUv:Wt&&M(R.normalMap.channel),displacementMapUv:Ct&&M(R.displacementMap.channel),emissiveMapUv:te&&M(R.emissiveMap.channel),metalnessMapUv:Vt&&M(R.metalnessMap.channel),roughnessMapUv:P&&M(R.roughnessMap.channel),anisotropyMapUv:Dt&&M(R.anisotropyMap.channel),clearcoatMapUv:Gt&&M(R.clearcoatMap.channel),clearcoatNormalMapUv:me&&M(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&M(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&M(R.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&M(R.iridescenceThicknessMap.channel),sheenColorMapUv:se&&M(R.sheenColorMap.channel),sheenRoughnessMapUv:qt&&M(R.sheenRoughnessMap.channel),specularMapUv:_e&&M(R.specularMap.channel),specularColorMapUv:ce&&M(R.specularColorMap.channel),specularIntensityMapUv:Ie&&M(R.specularIntensityMap.channel),transmissionMapUv:V&&M(R.transmissionMap.channel),thicknessMapUv:Ut&&M(R.thicknessMap.channel),alphaMapUv:ht&&M(R.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Wt||A),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!$.attributes.uv&&(Yt||ht),fog:!!H,useFog:R.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:ot,skinning:G.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:gt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:Yt&&R.map.isVideoTexture===!0&&ve.getTransfer(R.map.colorSpace)===Ae,decodeVideoTextureEmissive:te&&R.emissiveMap.isVideoTexture===!0&&ve.getTransfer(R.emissiveMap.colorSpace)===Ae,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===tn,flipSided:R.side===xn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ae&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&R.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return rn.vertexUv1s=u.has(1),rn.vertexUv2s=u.has(2),rn.vertexUv3s=u.has(3),u.clear(),rn}function p(R){let S=[];if(R.shaderID?S.push(R.shaderID):(S.push(R.customVertexShaderID),S.push(R.customFragmentShaderID)),R.defines!==void 0)for(let I in R.defines)S.push(I),S.push(R.defines[I]);return R.isRawShaderMaterial===!1&&(T(S,R),b(S,R),S.push(e.outputColorSpace)),S.push(R.customProgramCacheKey),S.join()}function T(R,S){R.push(S.precision),R.push(S.outputColorSpace),R.push(S.envMapMode),R.push(S.envMapCubeUVHeight),R.push(S.mapUv),R.push(S.alphaMapUv),R.push(S.lightMapUv),R.push(S.aoMapUv),R.push(S.bumpMapUv),R.push(S.normalMapUv),R.push(S.displacementMapUv),R.push(S.emissiveMapUv),R.push(S.metalnessMapUv),R.push(S.roughnessMapUv),R.push(S.anisotropyMapUv),R.push(S.clearcoatMapUv),R.push(S.clearcoatNormalMapUv),R.push(S.clearcoatRoughnessMapUv),R.push(S.iridescenceMapUv),R.push(S.iridescenceThicknessMapUv),R.push(S.sheenColorMapUv),R.push(S.sheenRoughnessMapUv),R.push(S.specularMapUv),R.push(S.specularColorMapUv),R.push(S.specularIntensityMapUv),R.push(S.transmissionMapUv),R.push(S.thicknessMapUv),R.push(S.combine),R.push(S.fogExp2),R.push(S.sizeAttenuation),R.push(S.morphTargetsCount),R.push(S.morphAttributeCount),R.push(S.numDirLights),R.push(S.numPointLights),R.push(S.numSpotLights),R.push(S.numSpotLightMaps),R.push(S.numHemiLights),R.push(S.numRectAreaLights),R.push(S.numDirLightShadows),R.push(S.numPointLightShadows),R.push(S.numSpotLightShadows),R.push(S.numSpotLightShadowsWithMaps),R.push(S.numLightProbes),R.push(S.shadowMapType),R.push(S.toneMapping),R.push(S.numClippingPlanes),R.push(S.numClipIntersection),R.push(S.depthPacking)}function b(R,S){l.disableAll(),S.supportsVertexTextures&&l.enable(0),S.instancing&&l.enable(1),S.instancingColor&&l.enable(2),S.instancingMorph&&l.enable(3),S.matcap&&l.enable(4),S.envMap&&l.enable(5),S.normalMapObjectSpace&&l.enable(6),S.normalMapTangentSpace&&l.enable(7),S.clearcoat&&l.enable(8),S.iridescence&&l.enable(9),S.alphaTest&&l.enable(10),S.vertexColors&&l.enable(11),S.vertexAlphas&&l.enable(12),S.vertexUv1s&&l.enable(13),S.vertexUv2s&&l.enable(14),S.vertexUv3s&&l.enable(15),S.vertexTangents&&l.enable(16),S.anisotropy&&l.enable(17),S.alphaHash&&l.enable(18),S.batching&&l.enable(19),S.dispersion&&l.enable(20),S.batchingColor&&l.enable(21),R.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reverseDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.decodeVideoTextureEmissive&&l.enable(20),S.alphaToCoverage&&l.enable(21),R.push(l.mask)}function y(R){let S=v[R.type],I;if(S){let O=jn[S];I=g0.clone(O.uniforms)}else I=R.uniforms;return I}function z(R,S){let I;for(let O=0,G=h.length;O<G;O++){let H=h[O];if(H.cacheKey===S){I=H,++I.usedTimes;break}}return I===void 0&&(I=new T2(e,S,R,a),h.push(I)),I}function L(R){if(--R.usedTimes===0){let S=h.indexOf(R);h[S]=h[h.length-1],h.pop(),R.destroy()}}function U(R){f.remove(R)}function F(){f.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:y,acquireProgram:z,releaseProgram:L,releaseShaderCache:U,programs:h,dispose:F}}function w2(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let l=e.get(o);return l===void 0&&(l={},e.set(o,l)),l}function i(o){e.delete(o)}function s(o,l,f){e.get(o)[l]=f}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function C2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Lh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Dh(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function o(m,d,g,v,M,_){let p=e[t];return p===void 0?(p={id:m.id,object:m,geometry:d,material:g,groupOrder:v,renderOrder:m.renderOrder,z:M,group:_},e[t]=p):(p.id=m.id,p.object=m,p.geometry=d,p.material=g,p.groupOrder=v,p.renderOrder=m.renderOrder,p.z=M,p.group=_),t++,p}function l(m,d,g,v,M,_){let p=o(m,d,g,v,M,_);g.transmission>0?i.push(p):g.transparent===!0?s.push(p):n.push(p)}function f(m,d,g,v,M,_){let p=o(m,d,g,v,M,_);g.transmission>0?i.unshift(p):g.transparent===!0?s.unshift(p):n.unshift(p)}function u(m,d){n.length>1&&n.sort(m||C2),i.length>1&&i.sort(d||Lh),s.length>1&&s.sort(d||Lh)}function h(){for(let m=t,d=e.length;m<d;m++){let g=e[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:f,finish:h,sort:u}}function R2(){let e=new WeakMap;function t(i,s){let a=e.get(i),o;return a===void 0?(o=new Dh,e.set(i,[o])):s>=a.length?(o=new Dh,a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function P2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new B,color:new he};break;case"SpotLight":n={position:new B,direction:new B,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new he,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new he,groundColor:new he};break;case"RectAreaLight":n={color:new he,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function I2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var L2=0;function D2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function U2(e){let t=new P2,n=I2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new B);let s=new B,a=new Me,o=new Me;function l(u){let h=0,m=0,d=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let g=0,v=0,M=0,_=0,p=0,T=0,b=0,y=0,z=0,L=0,U=0;u.sort(D2);for(let R=0,S=u.length;R<S;R++){let I=u[R],O=I.color,G=I.intensity,H=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*G,m+=O.g*G,d+=O.b*G;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(I.sh.coefficients[Y],G);U++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let rt=I.shadow,Q=n.get(I);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=I.shadow.matrix,T++}i.directional[g]=Y,g++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(O).multiplyScalar(G),Y.distance=H,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,i.spot[M]=Y;let rt=I.shadow;if(I.map&&(i.spotLightMap[z]=I.map,z++,rt.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[M]=rt.matrix,I.castShadow){let Q=n.get(I);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=$,y++}M++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(O).multiplyScalar(G),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),i.rectArea[_]=Y,_++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let rt=I.shadow,Q=n.get(I);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,Q.shadowCameraNear=rt.camera.near,Q.shadowCameraFar=rt.camera.far,i.pointShadow[v]=Q,i.pointShadowMap[v]=$,i.pointShadowMatrix[v]=I.shadow.matrix,b++}i.point[v]=Y,v++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(G),Y.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[p]=Y,p++}}_>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=d;let F=i.hash;(F.directionalLength!==g||F.pointLength!==v||F.spotLength!==M||F.rectAreaLength!==_||F.hemiLength!==p||F.numDirectionalShadows!==T||F.numPointShadows!==b||F.numSpotShadows!==y||F.numSpotMaps!==z||F.numLightProbes!==U)&&(i.directional.length=g,i.spot.length=M,i.rectArea.length=_,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+z-L,i.spotLightMap.length=z,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=U,F.directionalLength=g,F.pointLength=v,F.spotLength=M,F.rectAreaLength=_,F.hemiLength=p,F.numDirectionalShadows=T,F.numPointShadows=b,F.numSpotShadows=y,F.numSpotMaps=z,F.numLightProbes=U,i.version=L2++)}function f(u,h){let m=0,d=0,g=0,v=0,M=0,_=h.matrixWorldInverse;for(let p=0,T=u.length;p<T;p++){let b=u[p];if(b.isDirectionalLight){let y=i.directional[m];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),m++}else if(b.isSpotLight){let y=i.spot[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),g++}else if(b.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(_),o.identity(),a.copy(b.matrixWorld),a.premultiply(_),o.extractRotation(a),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(_),d++}else if(b.isHemisphereLight){let y=i.hemi[M];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(_),M++}}}return{setup:l,setupView:f,state:i}}function Uh(e){let t=new U2(e),n=[],i=[];function s(h){u.camera=h,n.length=0,i.length=0}function a(h){n.push(h)}function o(h){i.push(h)}function l(){t.setup(n)}function f(h){t.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o}}function N2(e){let t=new WeakMap;function n(s,a=0){let o=t.get(s),l;return o===void 0?(l=new Uh(e),t.set(s,[l])):a>=o.length?(l=new Uh(e),o.push(l)):l=o[a],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var wc=class extends yi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cc=class extends yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},B2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F2=`uniform sampler2D shadow_pass;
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
}`;function O2(e,t,n){let i=new kr,s=new bt,a=new bt,o=new we,l=new wc({depthPacking:Hd}),f=new Cc,u={},h=n.maxTextureSize,m={[Oi]:xn,[xn]:Oi,[tn]:tn},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:B2,fragmentShader:F2}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let v=new Oe;v.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new We(v,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let p=this.type;this.render=function(L,U,F){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||L.length===0)return;let R=e.getRenderTarget(),S=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Bi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=p!==di&&this.type===di,H=p===di&&this.type!==di;for(let $=0,Y=L.length;$<Y;$++){let rt=L[$],Q=rt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let yt=Q.getFrameExtents();if(s.multiply(yt),a.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/yt.x),s.x=a.x*yt.x,Q.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/yt.y),s.y=a.y*yt.y,Q.mapSize.y=a.y)),Q.map===null||G===!0||H===!0){let K=this.type!==di?{minFilter:An,magFilter:An}:{};Q.map!==null&&Q.map.dispose(),Q.map=new xi(s.x,s.y,K),Q.map.texture.name=rt.name+".shadowMap",Q.camera.updateProjectionMatrix()}e.setRenderTarget(Q.map),e.clear();let St=Q.getViewportCount();for(let K=0;K<St;K++){let gt=Q.getViewport(K);o.set(a.x*gt.x,a.y*gt.y,a.x*gt.z,a.y*gt.w),O.viewport(o),Q.updateMatrices(rt,K),i=Q.getFrustum(),y(U,F,Q.camera,rt,this.type)}Q.isPointLightShadow!==!0&&this.type===di&&T(Q,F),Q.needsUpdate=!1}p=this.type,_.needsUpdate=!1,e.setRenderTarget(R,S,I)};function T(L,U){let F=t.update(M);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,g.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new xi(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,e.setRenderTarget(L.mapPass),e.clear(),e.renderBufferDirect(U,null,F,d,M,null),g.uniforms.shadow_pass.value=L.mapPass.texture,g.uniforms.resolution.value=L.mapSize,g.uniforms.radius.value=L.radius,e.setRenderTarget(L.map),e.clear(),e.renderBufferDirect(U,null,F,g,M,null)}function b(L,U,F,R){let S=null,I=F.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(I!==void 0)S=I;else if(S=F.isPointLight===!0?f:l,e.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let O=S.uuid,G=U.uuid,H=u[O];H===void 0&&(H={},u[O]=H);let $=H[G];$===void 0&&($=S.clone(),H[G]=$,U.addEventListener("dispose",z)),S=$}if(S.visible=U.visible,S.wireframe=U.wireframe,R===di?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:m[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,F.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=e.properties.get(S);O.light=F}return S}function y(L,U,F,R,S){if(L.visible===!1)return;if(L.layers.test(U.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===di)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,L.matrixWorld);let G=t.update(L),H=L.material;if(Array.isArray(H)){let $=G.groups;for(let Y=0,rt=$.length;Y<rt;Y++){let Q=$[Y],yt=H[Q.materialIndex];if(yt&&yt.visible){let St=b(L,yt,R,S);L.onBeforeShadow(e,L,U,F,G,St,Q),e.renderBufferDirect(F,null,G,St,L,Q),L.onAfterShadow(e,L,U,F,G,St,Q)}}}else if(H.visible){let $=b(L,H,R,S);L.onBeforeShadow(e,L,U,F,G,$,null),e.renderBufferDirect(F,null,G,$,L,null),L.onAfterShadow(e,L,U,F,G,$,null)}}let O=L.children;for(let G=0,H=O.length;G<H;G++)y(O[G],U,F,R,S)}function z(L){L.target.removeEventListener("dispose",z);for(let F in u){let R=u[F],S=L.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}var z2={[Il]:Ll,[Dl]:Bl,[Ul]:Fl,[Qs]:Nl,[Ll]:Il,[Bl]:Dl,[Fl]:Ul,[Nl]:Qs};function k2(e,t){function n(){let V=!1,Ut=new we,st=null,ht=new we(0,0,0,0);return{setMask:function(Ft){st!==Ft&&!V&&(e.colorMask(Ft,Ft,Ft,Ft),st=Ft)},setLocked:function(Ft){V=Ft},setClear:function(Ft,Nt,ae,ke,rn){rn===!0&&(Ft*=ke,Nt*=ke,ae*=ke),Ut.set(Ft,Nt,ae,ke),ht.equals(Ut)===!1&&(e.clearColor(Ft,Nt,ae,ke),ht.copy(Ut))},reset:function(){V=!1,st=null,ht.set(-1,0,0,0)}}}function i(){let V=!1,Ut=!1,st=null,ht=null,Ft=null;return{setReversed:function(Nt){if(Ut!==Nt){let ae=t.get("EXT_clip_control");Ut?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);let ke=Ft;Ft=null,this.setClear(ke)}Ut=Nt},getReversed:function(){return Ut},setTest:function(Nt){Nt?Z(e.DEPTH_TEST):ot(e.DEPTH_TEST)},setMask:function(Nt){st!==Nt&&!V&&(e.depthMask(Nt),st=Nt)},setFunc:function(Nt){if(Ut&&(Nt=z2[Nt]),ht!==Nt){switch(Nt){case Il:e.depthFunc(e.NEVER);break;case Ll:e.depthFunc(e.ALWAYS);break;case Dl:e.depthFunc(e.LESS);break;case Qs:e.depthFunc(e.LEQUAL);break;case Ul:e.depthFunc(e.EQUAL);break;case Nl:e.depthFunc(e.GEQUAL);break;case Bl:e.depthFunc(e.GREATER);break;case Fl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ht=Nt}},setLocked:function(Nt){V=Nt},setClear:function(Nt){Ft!==Nt&&(Ut&&(Nt=1-Nt),e.clearDepth(Nt),Ft=Nt)},reset:function(){V=!1,st=null,ht=null,Ft=null,Ut=!1}}}function s(){let V=!1,Ut=null,st=null,ht=null,Ft=null,Nt=null,ae=null,ke=null,rn=null;return{setTest:function(Te){V||(Te?Z(e.STENCIL_TEST):ot(e.STENCIL_TEST))},setMask:function(Te){Ut!==Te&&!V&&(e.stencilMask(Te),Ut=Te)},setFunc:function(Te,zn,ai){(st!==Te||ht!==zn||Ft!==ai)&&(e.stencilFunc(Te,zn,ai),st=Te,ht=zn,Ft=ai)},setOp:function(Te,zn,ai){(Nt!==Te||ae!==zn||ke!==ai)&&(e.stencilOp(Te,zn,ai),Nt=Te,ae=zn,ke=ai)},setLocked:function(Te){V=Te},setClear:function(Te){rn!==Te&&(e.clearStencil(Te),rn=Te)},reset:function(){V=!1,Ut=null,st=null,ht=null,Ft=null,Nt=null,ae=null,ke=null,rn=null}}}let a=new n,o=new i,l=new s,f=new WeakMap,u=new WeakMap,h={},m={},d=new WeakMap,g=[],v=null,M=!1,_=null,p=null,T=null,b=null,y=null,z=null,L=null,U=new he(0,0,0),F=0,R=!1,S=null,I=null,O=null,G=null,H=null,$=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,rt=0,Q=e.getParameter(e.VERSION);Q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=rt>=1):Q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=rt>=2);let yt=null,St={},K=e.getParameter(e.SCISSOR_BOX),gt=e.getParameter(e.VIEWPORT),zt=new we().fromArray(K),et=new we().fromArray(gt);function N(V,Ut,st,ht){let Ft=new Uint8Array(4),Nt=e.createTexture();e.bindTexture(V,Nt),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ae=0;ae<st;ae++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(Ut,0,e.RGBA,1,1,ht,0,e.RGBA,e.UNSIGNED_BYTE,Ft):e.texImage2D(Ut+ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ft);return Nt}let j={};j[e.TEXTURE_2D]=N(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=N(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[e.TEXTURE_2D_ARRAY]=N(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),j[e.TEXTURE_3D]=N(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Z(e.DEPTH_TEST),o.setFunc(Qs),vt(!1),Wt(Ff),Z(e.CULL_FACE),D(Bi);function Z(V){h[V]!==!0&&(e.enable(V),h[V]=!0)}function ot(V){h[V]!==!1&&(e.disable(V),h[V]=!1)}function Mt(V,Ut){return m[V]!==Ut?(e.bindFramebuffer(V,Ut),m[V]=Ut,V===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=Ut),V===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Pt(V,Ut){let st=g,ht=!1;if(V){st=d.get(Ut),st===void 0&&(st=[],d.set(Ut,st));let Ft=V.textures;if(st.length!==Ft.length||st[0]!==e.COLOR_ATTACHMENT0){for(let Nt=0,ae=Ft.length;Nt<ae;Nt++)st[Nt]=e.COLOR_ATTACHMENT0+Nt;st.length=Ft.length,ht=!0}}else st[0]!==e.BACK&&(st[0]=e.BACK,ht=!0);ht&&e.drawBuffers(st)}function Yt(V){return v!==V?(e.useProgram(V),v=V,!0):!1}let it={[ns]:e.FUNC_ADD,[md]:e.FUNC_SUBTRACT,[gd]:e.FUNC_REVERSE_SUBTRACT};it[_d]=e.MIN,it[vd]=e.MAX;let ut={[xd]:e.ZERO,[yd]:e.ONE,[Md]:e.SRC_COLOR,[Rl]:e.SRC_ALPHA,[wd]:e.SRC_ALPHA_SATURATE,[Ad]:e.DST_COLOR,[Sd]:e.DST_ALPHA,[bd]:e.ONE_MINUS_SRC_COLOR,[Pl]:e.ONE_MINUS_SRC_ALPHA,[Ed]:e.ONE_MINUS_DST_COLOR,[Td]:e.ONE_MINUS_DST_ALPHA,[Cd]:e.CONSTANT_COLOR,[Rd]:e.ONE_MINUS_CONSTANT_COLOR,[Pd]:e.CONSTANT_ALPHA,[Id]:e.ONE_MINUS_CONSTANT_ALPHA};function D(V,Ut,st,ht,Ft,Nt,ae,ke,rn,Te){if(V===Bi){M===!0&&(ot(e.BLEND),M=!1);return}if(M===!1&&(Z(e.BLEND),M=!0),V!==pd){if(V!==_||Te!==R){if((p!==ns||y!==ns)&&(e.blendEquation(e.FUNC_ADD),p=ns,y=ns),Te)switch(V){case Js:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Of:e.blendFunc(e.ONE,e.ONE);break;case zf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case kf:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Js:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Of:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case zf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case kf:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}T=null,b=null,z=null,L=null,U.set(0,0,0),F=0,_=V,R=Te}return}Ft=Ft||Ut,Nt=Nt||st,ae=ae||ht,(Ut!==p||Ft!==y)&&(e.blendEquationSeparate(it[Ut],it[Ft]),p=Ut,y=Ft),(st!==T||ht!==b||Nt!==z||ae!==L)&&(e.blendFuncSeparate(ut[st],ut[ht],ut[Nt],ut[ae]),T=st,b=ht,z=Nt,L=ae),(ke.equals(U)===!1||rn!==F)&&(e.blendColor(ke.r,ke.g,ke.b,rn),U.copy(ke),F=rn),_=V,R=!1}function Ht(V,Ut){V.side===tn?ot(e.CULL_FACE):Z(e.CULL_FACE);let st=V.side===xn;Ut&&(st=!st),vt(st),V.blending===Js&&V.transparent===!1?D(Bi):D(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),a.setMask(V.colorWrite);let ht=V.stencilWrite;l.setTest(ht),ht&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),te(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Z(e.SAMPLE_ALPHA_TO_COVERAGE):ot(e.SAMPLE_ALPHA_TO_COVERAGE)}function vt(V){S!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),S=V)}function Wt(V){V!==ud?(Z(e.CULL_FACE),V!==I&&(V===Ff?e.cullFace(e.BACK):V===dd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ot(e.CULL_FACE),I=V}function Ct(V){V!==O&&(Y&&e.lineWidth(V),O=V)}function te(V,Ut,st){V?(Z(e.POLYGON_OFFSET_FILL),(G!==Ut||H!==st)&&(e.polygonOffset(Ut,st),G=Ut,H=st)):ot(e.POLYGON_OFFSET_FILL)}function Vt(V){V?Z(e.SCISSOR_TEST):ot(e.SCISSOR_TEST)}function P(V){V===void 0&&(V=e.TEXTURE0+$-1),yt!==V&&(e.activeTexture(V),yt=V)}function A(V,Ut,st){st===void 0&&(yt===null?st=e.TEXTURE0+$-1:st=yt);let ht=St[st];ht===void 0&&(ht={type:void 0,texture:void 0},St[st]=ht),(ht.type!==V||ht.texture!==Ut)&&(yt!==st&&(e.activeTexture(st),yt=st),e.bindTexture(V,Ut||j[V]),ht.type=V,ht.texture=Ut)}function J(){let V=St[yt];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function lt(){try{e.compressedTexImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{e.compressedTexImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{e.texSubImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Zt(){try{e.texSubImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Gt(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{e.texStorage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{e.texStorage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{e.texImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{e.texImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function se(V){zt.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),zt.copy(V))}function qt(V){et.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),et.copy(V))}function _e(V,Ut){let st=u.get(Ut);st===void 0&&(st=new WeakMap,u.set(Ut,st));let ht=st.get(V);ht===void 0&&(ht=e.getUniformBlockIndex(Ut,V.name),st.set(V,ht))}function ce(V,Ut){let ht=u.get(Ut).get(V);f.get(Ut)!==ht&&(e.uniformBlockBinding(Ut,ht,V.__bindingPointIndex),f.set(Ut,ht))}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},yt=null,St={},m={},d=new WeakMap,g=[],v=null,M=!1,_=null,p=null,T=null,b=null,y=null,z=null,L=null,U=new he(0,0,0),F=0,R=!1,S=null,I=null,O=null,G=null,H=null,zt.set(0,0,e.canvas.width,e.canvas.height),et.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),l.reset()}return{buffers:{color:a,depth:o,stencil:l},enable:Z,disable:ot,bindFramebuffer:Mt,drawBuffers:Pt,useProgram:Yt,setBlending:D,setMaterial:Ht,setFlipSided:vt,setCullFace:Wt,setLineWidth:Ct,setPolygonOffset:te,setScissorTest:Vt,activeTexture:P,bindTexture:A,unbindTexture:J,compressedTexImage2D:lt,compressedTexImage3D:mt,texImage2D:Xt,texImage3D:ee,updateUBOMapping:_e,uniformBlockBinding:ce,texStorage2D:me,texStorage3D:xt,texSubImage2D:ct,texSubImage3D:Zt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Gt,scissor:se,viewport:qt,reset:Ie}}function Nh(e,t,n,i){let s=V2(i);switch(n){case ru:return e*t;case ou:return e*t;case lu:return e*t*2;case of:return e*t/s.components*s.byteLength;case lf:return e*t/s.components*s.byteLength;case cu:return e*t*2/s.components*s.byteLength;case cf:return e*t*2/s.components*s.byteLength;case au:return e*t*3/s.components*s.byteLength;case Wn:return e*t*4/s.components*s.byteLength;case ff:return e*t*4/s.components*s.byteLength;case Ha:case Wa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Xa:case qa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Wl:return Math.max(e,16)*Math.max(t,8)/4;case Vl:case Hl:return Math.max(e,8)*Math.max(t,8)/2;case Xl:case ql:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Yl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ya:case lc:case cc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case fu:case fc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case hc:case uc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function V2(e){switch(e){case vi:case nu:return{byteLength:1,components:1};case Fr:case iu:case Qr:return{byteLength:2,components:1};case rf:case af:return{byteLength:2,components:4};case as:case sf:case ei:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function G2(e,t,n,i,s,a,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new bt,h=new WeakMap,m,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,A){return g?new OffscreenCanvas(P,A):$a("canvas")}function M(P,A,J){let lt=1,mt=Vt(P);if((mt.width>J||mt.height>J)&&(lt=J/Math.max(mt.width,mt.height)),lt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(lt*mt.width),Zt=Math.floor(lt*mt.height);m===void 0&&(m=v(ct,Zt));let Dt=A?v(ct,Zt):m;return Dt.width=ct,Dt.height=Zt,Dt.getContext("2d").drawImage(P,0,0,ct,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ct+"x"+Zt+")."),Dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function _(P){return P.generateMipmaps}function p(P){e.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(P,A,J,lt,mt=!1){if(P!==null){if(e[P]!==void 0)return e[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ct=A;if(A===e.RED&&(J===e.FLOAT&&(ct=e.R32F),J===e.HALF_FLOAT&&(ct=e.R16F),J===e.UNSIGNED_BYTE&&(ct=e.R8)),A===e.RED_INTEGER&&(J===e.UNSIGNED_BYTE&&(ct=e.R8UI),J===e.UNSIGNED_SHORT&&(ct=e.R16UI),J===e.UNSIGNED_INT&&(ct=e.R32UI),J===e.BYTE&&(ct=e.R8I),J===e.SHORT&&(ct=e.R16I),J===e.INT&&(ct=e.R32I)),A===e.RG&&(J===e.FLOAT&&(ct=e.RG32F),J===e.HALF_FLOAT&&(ct=e.RG16F),J===e.UNSIGNED_BYTE&&(ct=e.RG8)),A===e.RG_INTEGER&&(J===e.UNSIGNED_BYTE&&(ct=e.RG8UI),J===e.UNSIGNED_SHORT&&(ct=e.RG16UI),J===e.UNSIGNED_INT&&(ct=e.RG32UI),J===e.BYTE&&(ct=e.RG8I),J===e.SHORT&&(ct=e.RG16I),J===e.INT&&(ct=e.RG32I)),A===e.RGB_INTEGER&&(J===e.UNSIGNED_BYTE&&(ct=e.RGB8UI),J===e.UNSIGNED_SHORT&&(ct=e.RGB16UI),J===e.UNSIGNED_INT&&(ct=e.RGB32UI),J===e.BYTE&&(ct=e.RGB8I),J===e.SHORT&&(ct=e.RGB16I),J===e.INT&&(ct=e.RGB32I)),A===e.RGBA_INTEGER&&(J===e.UNSIGNED_BYTE&&(ct=e.RGBA8UI),J===e.UNSIGNED_SHORT&&(ct=e.RGBA16UI),J===e.UNSIGNED_INT&&(ct=e.RGBA32UI),J===e.BYTE&&(ct=e.RGBA8I),J===e.SHORT&&(ct=e.RGBA16I),J===e.INT&&(ct=e.RGBA32I)),A===e.RGB&&J===e.UNSIGNED_INT_5_9_9_9_REV&&(ct=e.RGB9_E5),A===e.RGBA){let Zt=mt?wo:ve.getTransfer(lt);J===e.FLOAT&&(ct=e.RGBA32F),J===e.HALF_FLOAT&&(ct=e.RGBA16F),J===e.UNSIGNED_BYTE&&(ct=Zt===Ae?e.SRGB8_ALPHA8:e.RGBA8),J===e.UNSIGNED_SHORT_4_4_4_4&&(ct=e.RGBA4),J===e.UNSIGNED_SHORT_5_5_5_1&&(ct=e.RGB5_A1)}return(ct===e.R16F||ct===e.R32F||ct===e.RG16F||ct===e.RG32F||ct===e.RGBA16F||ct===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(P,A){let J;return P?A===null||A===as||A===nr?J=e.DEPTH24_STENCIL8:A===ei?J=e.DEPTH32F_STENCIL8:A===Fr&&(J=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===as||A===nr?J=e.DEPTH_COMPONENT24:A===ei?J=e.DEPTH_COMPONENT32F:A===Fr&&(J=e.DEPTH_COMPONENT16),J}function z(P,A){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==An&&P.minFilter!==ti?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function L(P){let A=P.target;A.removeEventListener("dispose",L),F(A),A.isVideoTexture&&h.delete(A)}function U(P){let A=P.target;A.removeEventListener("dispose",U),S(A)}function F(P){let A=i.get(P);if(A.__webglInit===void 0)return;let J=P.source,lt=d.get(J);if(lt){let mt=lt[A.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&R(P),Object.keys(lt).length===0&&d.delete(J)}i.remove(P)}function R(P){let A=i.get(P);e.deleteTexture(A.__webglTexture);let J=P.source,lt=d.get(J);delete lt[A.__cacheKey],o.memory.textures--}function S(P){let A=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let mt=0;mt<A.__webglFramebuffer[lt].length;mt++)e.deleteFramebuffer(A.__webglFramebuffer[lt][mt]);else e.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)e.deleteFramebuffer(A.__webglFramebuffer[lt]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let J=P.textures;for(let lt=0,mt=J.length;lt<mt;lt++){let ct=i.get(J[lt]);ct.__webglTexture&&(e.deleteTexture(ct.__webglTexture),o.memory.textures--),i.remove(J[lt])}i.remove(P)}let I=0;function O(){I=0}function G(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function H(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function $(P,A){let J=i.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){let lt=P.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(J,P,A);return}}n.bindTexture(e.TEXTURE_2D,J.__webglTexture,e.TEXTURE0+A)}function Y(P,A){let J=i.get(P);if(P.version>0&&J.__version!==P.version){et(J,P,A);return}n.bindTexture(e.TEXTURE_2D_ARRAY,J.__webglTexture,e.TEXTURE0+A)}function rt(P,A){let J=i.get(P);if(P.version>0&&J.__version!==P.version){et(J,P,A);return}n.bindTexture(e.TEXTURE_3D,J.__webglTexture,e.TEXTURE0+A)}function Q(P,A){let J=i.get(P);if(P.version>0&&J.__version!==P.version){N(J,P,A);return}n.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture,e.TEXTURE0+A)}let yt={[Br]:e.REPEAT,[ss]:e.CLAMP_TO_EDGE,[kl]:e.MIRRORED_REPEAT},St={[An]:e.NEAREST,[Vd]:e.NEAREST_MIPMAP_NEAREST,[ua]:e.NEAREST_MIPMAP_LINEAR,[ti]:e.LINEAR,[qo]:e.LINEAR_MIPMAP_NEAREST,[rs]:e.LINEAR_MIPMAP_LINEAR},K={[Xd]:e.NEVER,[Kd]:e.ALWAYS,[qd]:e.LESS,[uu]:e.LEQUAL,[Yd]:e.EQUAL,[$d]:e.GEQUAL,[Zd]:e.GREATER,[Jd]:e.NOTEQUAL};function gt(P,A){if(A.type===ei&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ti||A.magFilter===qo||A.magFilter===ua||A.magFilter===rs||A.minFilter===ti||A.minFilter===qo||A.minFilter===ua||A.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,yt[A.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,yt[A.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,yt[A.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,St[A.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===An||A.minFilter!==ua&&A.minFilter!==rs||A.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function zt(P,A){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",L));let lt=A.source,mt=d.get(lt);mt===void 0&&(mt={},d.set(lt,mt));let ct=H(A);if(ct!==P.__cacheKey){mt[ct]===void 0&&(mt[ct]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,J=!0),mt[ct].usedTimes++;let Zt=mt[P.__cacheKey];Zt!==void 0&&(mt[P.__cacheKey].usedTimes--,Zt.usedTimes===0&&R(A)),P.__cacheKey=ct,P.__webglTexture=mt[ct].texture}return J}function et(P,A,J){let lt=e.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(lt=e.TEXTURE_2D_ARRAY),A.isData3DTexture&&(lt=e.TEXTURE_3D);let mt=zt(P,A),ct=A.source;n.bindTexture(lt,P.__webglTexture,e.TEXTURE0+J);let Zt=i.get(ct);if(ct.version!==Zt.__version||mt===!0){n.activeTexture(e.TEXTURE0+J);let Dt=ve.getPrimaries(ve.workingColorSpace),Gt=A.colorSpace===Ui?null:ve.getPrimaries(A.colorSpace),me=A.colorSpace===Ui||Dt===Gt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let xt=M(A.image,!1,s.maxTextureSize);xt=te(A,xt);let Xt=a.convert(A.format,A.colorSpace),ee=a.convert(A.type),se=b(A.internalFormat,Xt,ee,A.colorSpace,A.isVideoTexture);gt(lt,A);let qt,_e=A.mipmaps,ce=A.isVideoTexture!==!0,Ie=Zt.__version===void 0||mt===!0,V=ct.dataReady,Ut=z(A,xt);if(A.isDepthTexture)se=y(A.format===ir,A.type),Ie&&(ce?n.texStorage2D(e.TEXTURE_2D,1,se,xt.width,xt.height):n.texImage2D(e.TEXTURE_2D,0,se,xt.width,xt.height,0,Xt,ee,null));else if(A.isDataTexture)if(_e.length>0){ce&&Ie&&n.texStorage2D(e.TEXTURE_2D,Ut,se,_e[0].width,_e[0].height);for(let st=0,ht=_e.length;st<ht;st++)qt=_e[st],ce?V&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,qt.width,qt.height,Xt,ee,qt.data):n.texImage2D(e.TEXTURE_2D,st,se,qt.width,qt.height,0,Xt,ee,qt.data);A.generateMipmaps=!1}else ce?(Ie&&n.texStorage2D(e.TEXTURE_2D,Ut,se,xt.width,xt.height),V&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,xt.width,xt.height,Xt,ee,xt.data)):n.texImage2D(e.TEXTURE_2D,0,se,xt.width,xt.height,0,Xt,ee,xt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ce&&Ie&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ut,se,_e[0].width,_e[0].height,xt.depth);for(let st=0,ht=_e.length;st<ht;st++)if(qt=_e[st],A.format!==Wn)if(Xt!==null)if(ce){if(V)if(A.layerUpdates.size>0){let Ft=Nh(qt.width,qt.height,A.format,A.type);for(let Nt of A.layerUpdates){let ae=qt.data.subarray(Nt*Ft/qt.data.BYTES_PER_ELEMENT,(Nt+1)*Ft/qt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,Nt,qt.width,qt.height,1,Xt,ae)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,qt.width,qt.height,xt.depth,Xt,qt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,st,se,qt.width,qt.height,xt.depth,0,qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?V&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,qt.width,qt.height,xt.depth,Xt,ee,qt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,st,se,qt.width,qt.height,xt.depth,0,Xt,ee,qt.data)}else{ce&&Ie&&n.texStorage2D(e.TEXTURE_2D,Ut,se,_e[0].width,_e[0].height);for(let st=0,ht=_e.length;st<ht;st++)qt=_e[st],A.format!==Wn?Xt!==null?ce?V&&n.compressedTexSubImage2D(e.TEXTURE_2D,st,0,0,qt.width,qt.height,Xt,qt.data):n.compressedTexImage2D(e.TEXTURE_2D,st,se,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?V&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,qt.width,qt.height,Xt,ee,qt.data):n.texImage2D(e.TEXTURE_2D,st,se,qt.width,qt.height,0,Xt,ee,qt.data)}else if(A.isDataArrayTexture)if(ce){if(Ie&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ut,se,xt.width,xt.height,xt.depth),V)if(A.layerUpdates.size>0){let st=Nh(xt.width,xt.height,A.format,A.type);for(let ht of A.layerUpdates){let Ft=xt.data.subarray(ht*st/xt.data.BYTES_PER_ELEMENT,(ht+1)*st/xt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ht,xt.width,xt.height,1,Xt,ee,Ft)}A.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Xt,ee,xt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,se,xt.width,xt.height,xt.depth,0,Xt,ee,xt.data);else if(A.isData3DTexture)ce?(Ie&&n.texStorage3D(e.TEXTURE_3D,Ut,se,xt.width,xt.height,xt.depth),V&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Xt,ee,xt.data)):n.texImage3D(e.TEXTURE_3D,0,se,xt.width,xt.height,xt.depth,0,Xt,ee,xt.data);else if(A.isFramebufferTexture){if(Ie)if(ce)n.texStorage2D(e.TEXTURE_2D,Ut,se,xt.width,xt.height);else{let st=xt.width,ht=xt.height;for(let Ft=0;Ft<Ut;Ft++)n.texImage2D(e.TEXTURE_2D,Ft,se,st,ht,0,Xt,ee,null),st>>=1,ht>>=1}}else if(_e.length>0){if(ce&&Ie){let st=Vt(_e[0]);n.texStorage2D(e.TEXTURE_2D,Ut,se,st.width,st.height)}for(let st=0,ht=_e.length;st<ht;st++)qt=_e[st],ce?V&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,Xt,ee,qt):n.texImage2D(e.TEXTURE_2D,st,se,Xt,ee,qt);A.generateMipmaps=!1}else if(ce){if(Ie){let st=Vt(xt);n.texStorage2D(e.TEXTURE_2D,Ut,se,st.width,st.height)}V&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Xt,ee,xt)}else n.texImage2D(e.TEXTURE_2D,0,se,Xt,ee,xt);_(A)&&p(lt),Zt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function N(P,A,J){if(A.image.length!==6)return;let lt=zt(P,A),mt=A.source;n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+J);let ct=i.get(mt);if(mt.version!==ct.__version||lt===!0){n.activeTexture(e.TEXTURE0+J);let Zt=ve.getPrimaries(ve.workingColorSpace),Dt=A.colorSpace===Ui?null:ve.getPrimaries(A.colorSpace),Gt=A.colorSpace===Ui||Zt===Dt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let me=A.isCompressedTexture||A.image[0].isCompressedTexture,xt=A.image[0]&&A.image[0].isDataTexture,Xt=[];for(let ht=0;ht<6;ht++)!me&&!xt?Xt[ht]=M(A.image[ht],!0,s.maxCubemapSize):Xt[ht]=xt?A.image[ht].image:A.image[ht],Xt[ht]=te(A,Xt[ht]);let ee=Xt[0],se=a.convert(A.format,A.colorSpace),qt=a.convert(A.type),_e=b(A.internalFormat,se,qt,A.colorSpace),ce=A.isVideoTexture!==!0,Ie=ct.__version===void 0||lt===!0,V=mt.dataReady,Ut=z(A,ee);gt(e.TEXTURE_CUBE_MAP,A);let st;if(me){ce&&Ie&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ut,_e,ee.width,ee.height);for(let ht=0;ht<6;ht++){st=Xt[ht].mipmaps;for(let Ft=0;Ft<st.length;Ft++){let Nt=st[Ft];A.format!==Wn?se!==null?ce?V&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,0,0,Nt.width,Nt.height,se,Nt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,_e,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,0,0,Nt.width,Nt.height,se,qt,Nt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,_e,Nt.width,Nt.height,0,se,qt,Nt.data)}}}else{if(st=A.mipmaps,ce&&Ie){st.length>0&&Ut++;let ht=Vt(Xt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ut,_e,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(xt){ce?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Xt[ht].width,Xt[ht].height,se,qt,Xt[ht].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,_e,Xt[ht].width,Xt[ht].height,0,se,qt,Xt[ht].data);for(let Ft=0;Ft<st.length;Ft++){let ae=st[Ft].image[ht].image;ce?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,0,0,ae.width,ae.height,se,qt,ae.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,_e,ae.width,ae.height,0,se,qt,ae.data)}}else{ce?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,se,qt,Xt[ht]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,_e,se,qt,Xt[ht]);for(let Ft=0;Ft<st.length;Ft++){let Nt=st[Ft];ce?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,0,0,se,qt,Nt.image[ht]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,_e,se,qt,Nt.image[ht])}}}_(A)&&p(e.TEXTURE_CUBE_MAP),ct.__version=mt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function j(P,A,J,lt,mt,ct){let Zt=a.convert(J.format,J.colorSpace),Dt=a.convert(J.type),Gt=b(J.internalFormat,Zt,Dt,J.colorSpace),me=i.get(A),xt=i.get(J);if(xt.__renderTarget=A,!me.__hasExternalTextures){let Xt=Math.max(1,A.width>>ct),ee=Math.max(1,A.height>>ct);mt===e.TEXTURE_3D||mt===e.TEXTURE_2D_ARRAY?n.texImage3D(mt,ct,Gt,Xt,ee,A.depth,0,Zt,Dt,null):n.texImage2D(mt,ct,Gt,Xt,ee,0,Zt,Dt,null)}n.bindFramebuffer(e.FRAMEBUFFER,P),Wt(A)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,lt,mt,xt.__webglTexture,0,vt(A)):(mt===e.TEXTURE_2D||mt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,lt,mt,xt.__webglTexture,ct),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Z(P,A,J){if(e.bindRenderbuffer(e.RENDERBUFFER,P),A.depthBuffer){let lt=A.depthTexture,mt=lt&&lt.isDepthTexture?lt.type:null,ct=y(A.stencilBuffer,mt),Zt=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Dt=vt(A);Wt(A)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Dt,ct,A.width,A.height):J?e.renderbufferStorageMultisample(e.RENDERBUFFER,Dt,ct,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,ct,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Zt,e.RENDERBUFFER,P)}else{let lt=A.textures;for(let mt=0;mt<lt.length;mt++){let ct=lt[mt],Zt=a.convert(ct.format,ct.colorSpace),Dt=a.convert(ct.type),Gt=b(ct.internalFormat,Zt,Dt,ct.colorSpace),me=vt(A);J&&Wt(A)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,me,Gt,A.width,A.height):Wt(A)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me,Gt,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,Gt,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ot(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=i.get(A.depthTexture);lt.__renderTarget=A,(!lt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),$(A.depthTexture,0);let mt=lt.__webglTexture,ct=vt(A);if(A.depthTexture.format===$s)Wt(A)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,mt,0,ct):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,mt,0);else if(A.depthTexture.format===ir)Wt(A)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,mt,0,ct):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Mt(P){let A=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let lt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),lt){let mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,lt.removeEventListener("dispose",mt)};lt.addEventListener("dispose",mt),A.__depthDisposeCallback=mt}A.__boundDepthTexture=lt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ot(A.__webglFramebuffer,P)}else if(J){A.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[lt]),A.__webglDepthbuffer[lt]===void 0)A.__webglDepthbuffer[lt]=e.createRenderbuffer(),Z(A.__webglDepthbuffer[lt],P,!1);else{let mt=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer[lt];e.bindRenderbuffer(e.RENDERBUFFER,ct),e.framebufferRenderbuffer(e.FRAMEBUFFER,mt,e.RENDERBUFFER,ct)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),Z(A.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,mt),e.framebufferRenderbuffer(e.FRAMEBUFFER,lt,e.RENDERBUFFER,mt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Pt(P,A,J){let lt=i.get(P);A!==void 0&&j(lt.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),J!==void 0&&Mt(P)}function Yt(P){let A=P.texture,J=i.get(P),lt=i.get(A);P.addEventListener("dispose",U);let mt=P.textures,ct=P.isWebGLCubeRenderTarget===!0,Zt=mt.length>1;if(Zt||(lt.__webglTexture===void 0&&(lt.__webglTexture=e.createTexture()),lt.__version=A.version,o.memory.textures++),ct){J.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer[Dt]=[];for(let Gt=0;Gt<A.mipmaps.length;Gt++)J.__webglFramebuffer[Dt][Gt]=e.createFramebuffer()}else J.__webglFramebuffer[Dt]=e.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)J.__webglFramebuffer[Dt]=e.createFramebuffer()}else J.__webglFramebuffer=e.createFramebuffer();if(Zt)for(let Dt=0,Gt=mt.length;Dt<Gt;Dt++){let me=i.get(mt[Dt]);me.__webglTexture===void 0&&(me.__webglTexture=e.createTexture(),o.memory.textures++)}if(P.samples>0&&Wt(P)===!1){J.__webglMultisampledFramebuffer=e.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Dt=0;Dt<mt.length;Dt++){let Gt=mt[Dt];J.__webglColorRenderbuffer[Dt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,J.__webglColorRenderbuffer[Dt]);let me=a.convert(Gt.format,Gt.colorSpace),xt=a.convert(Gt.type),Xt=b(Gt.internalFormat,me,xt,Gt.colorSpace,P.isXRRenderTarget===!0),ee=vt(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,Xt,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.RENDERBUFFER,J.__webglColorRenderbuffer[Dt])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=e.createRenderbuffer(),Z(J.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ct){n.bindTexture(e.TEXTURE_CUBE_MAP,lt.__webglTexture),gt(e.TEXTURE_CUBE_MAP,A);for(let Dt=0;Dt<6;Dt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Gt=0;Gt<A.mipmaps.length;Gt++)j(J.__webglFramebuffer[Dt][Gt],P,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Gt);else j(J.__webglFramebuffer[Dt],P,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);_(A)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Zt){for(let Dt=0,Gt=mt.length;Dt<Gt;Dt++){let me=mt[Dt],xt=i.get(me);n.bindTexture(e.TEXTURE_2D,xt.__webglTexture),gt(e.TEXTURE_2D,me),j(J.__webglFramebuffer,P,me,e.COLOR_ATTACHMENT0+Dt,e.TEXTURE_2D,0),_(me)&&p(e.TEXTURE_2D)}n.unbindTexture()}else{let Dt=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Dt=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Dt,lt.__webglTexture),gt(Dt,A),A.mipmaps&&A.mipmaps.length>0)for(let Gt=0;Gt<A.mipmaps.length;Gt++)j(J.__webglFramebuffer[Gt],P,A,e.COLOR_ATTACHMENT0,Dt,Gt);else j(J.__webglFramebuffer,P,A,e.COLOR_ATTACHMENT0,Dt,0);_(A)&&p(Dt),n.unbindTexture()}P.depthBuffer&&Mt(P)}function it(P){let A=P.textures;for(let J=0,lt=A.length;J<lt;J++){let mt=A[J];if(_(mt)){let ct=T(P),Zt=i.get(mt).__webglTexture;n.bindTexture(ct,Zt),p(ct),n.unbindTexture()}}}let ut=[],D=[];function Ht(P){if(P.samples>0){if(Wt(P)===!1){let A=P.textures,J=P.width,lt=P.height,mt=e.COLOR_BUFFER_BIT,ct=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Zt=i.get(P),Dt=A.length>1;if(Dt)for(let Gt=0;Gt<A.length;Gt++)n.bindFramebuffer(e.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Gt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Zt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Gt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Gt=0;Gt<A.length;Gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=e.STENCIL_BUFFER_BIT)),Dt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Zt.__webglColorRenderbuffer[Gt]);let me=i.get(A[Gt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,J,lt,0,0,J,lt,mt,e.NEAREST),f===!0&&(ut.length=0,D.length=0,ut.push(e.COLOR_ATTACHMENT0+Gt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ut.push(ct),D.push(ct),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,D)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ut))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Dt)for(let Gt=0;Gt<A.length;Gt++){n.bindFramebuffer(e.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Gt,e.RENDERBUFFER,Zt.__webglColorRenderbuffer[Gt]);let me=i.get(A[Gt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Zt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Gt,e.TEXTURE_2D,me,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&f){let A=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function vt(P){return Math.min(s.maxSamples,P.samples)}function Wt(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(P){let A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function te(P,A){let J=P.colorSpace,lt=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==dr&&J!==Ui&&(ve.getTransfer(J)===Ae?(lt!==Wn||mt!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),A}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=G,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=Y,this.setTexture3D=rt,this.setTextureCube=Q,this.rebindTextures=Pt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Wt}function H2(e,t){function n(i,s=Ui){let a,o=ve.getTransfer(s);if(i===vi)return e.UNSIGNED_BYTE;if(i===rf)return e.UNSIGNED_SHORT_4_4_4_4;if(i===af)return e.UNSIGNED_SHORT_5_5_5_1;if(i===su)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===nu)return e.BYTE;if(i===iu)return e.SHORT;if(i===Fr)return e.UNSIGNED_SHORT;if(i===sf)return e.INT;if(i===as)return e.UNSIGNED_INT;if(i===ei)return e.FLOAT;if(i===Qr)return e.HALF_FLOAT;if(i===ru)return e.ALPHA;if(i===au)return e.RGB;if(i===Wn)return e.RGBA;if(i===ou)return e.LUMINANCE;if(i===lu)return e.LUMINANCE_ALPHA;if(i===$s)return e.DEPTH_COMPONENT;if(i===ir)return e.DEPTH_STENCIL;if(i===of)return e.RED;if(i===lf)return e.RED_INTEGER;if(i===cu)return e.RG;if(i===cf)return e.RG_INTEGER;if(i===ff)return e.RGBA_INTEGER;if(i===Ha||i===Wa||i===Xa||i===qa)if(o===Ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ha)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ha)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Gl||i===Hl||i===Wl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Vl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xl||i===ql||i===Yl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Xl||i===ql)return o===Ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Yl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zl||i===Jl||i===$l||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Zl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ya||i===lc||i===cc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ya)return o===Ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fu||i===fc||i===hc||i===uc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ya)return a.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var Rc=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Xe=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},W2={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,o=null,l=this._targetRay,f=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let M of t.hand.values()){let _=n.getJointPose(M,i),p=this._getHandJoint(u,M);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=h.position.distanceTo(m.position),g=.02,v=.005;u.inputState.pinching&&d>g+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=g-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1));l!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(W2)))}return l!==null&&(l.visible=s!==null),f!==null&&(f.visible=a!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},X2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q2=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){let s=new yn,a=t.properties.get(s);a.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new ii({vertexShader:X2,fragmentShader:q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new We(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends zi{constructor(t,n){super();let i=this,s=null,a=1,o=null,l="local-floor",f=1,u=null,h=null,m=null,d=null,g=null,v=null,M=new Pc,_=n.getContextAttributes(),p=null,T=null,b=[],y=[],z=new bt,L=null,U=new Ze;U.viewport=new we;let F=new Ze;F.viewport=new we;let R=[U,F],S=new Rc,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let N=b[et];return N===void 0&&(N=new Lr,b[et]=N),N.getTargetRaySpace()},this.getControllerGrip=function(et){let N=b[et];return N===void 0&&(N=new Lr,b[et]=N),N.getGripSpace()},this.getHand=function(et){let N=b[et];return N===void 0&&(N=new Lr,b[et]=N),N.getHandSpace()};function G(et){let N=y.indexOf(et.inputSource);if(N===-1)return;let j=b[N];j!==void 0&&(j.update(et.inputSource,et.frame,u||o),j.dispatchEvent({type:et.type,data:et.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let et=0;et<b.length;et++){let N=y[et];N!==null&&(y[et]=null,b[et].disconnect(N))}I=null,O=null,M.reset(),t.setRenderTarget(p),g=null,d=null,m=null,s=null,T=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(z.width,z.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){l=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(et){u=et},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return m},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await n.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){let N={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(s,n,N),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new xi(g.framebufferWidth,g.framebufferHeight,{format:Wn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let N=null,j=null,Z=null;_.depth&&(Z=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,N=_.stencil?ir:$s,j=_.stencil?nr:as);let ot={colorFormat:n.RGBA8,depthFormat:Z,scaleFactor:a};m=new XRWebGLBinding(s,n),d=m.createProjectionLayer(ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new xi(d.textureWidth,d.textureHeight,{format:Wn,type:vi,depthTexture:new ro(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),u=null,o=await s.requestReferenceSpace(l),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function $(et){for(let N=0;N<et.removed.length;N++){let j=et.removed[N],Z=y.indexOf(j);Z>=0&&(y[Z]=null,b[Z].disconnect(j))}for(let N=0;N<et.added.length;N++){let j=et.added[N],Z=y.indexOf(j);if(Z===-1){for(let Mt=0;Mt<b.length;Mt++)if(Mt>=y.length){y.push(j),Z=Mt;break}else if(y[Mt]===null){y[Mt]=j,Z=Mt;break}if(Z===-1)break}let ot=b[Z];ot&&ot.connect(j)}}let Y=new B,rt=new B;function Q(et,N,j){Y.setFromMatrixPosition(N.matrixWorld),rt.setFromMatrixPosition(j.matrixWorld);let Z=Y.distanceTo(rt),ot=N.projectionMatrix.elements,Mt=j.projectionMatrix.elements,Pt=ot[14]/(ot[10]-1),Yt=ot[14]/(ot[10]+1),it=(ot[9]+1)/ot[5],ut=(ot[9]-1)/ot[5],D=(ot[8]-1)/ot[0],Ht=(Mt[8]+1)/Mt[0],vt=Pt*D,Wt=Pt*Ht,Ct=Z/(-D+Ht),te=Ct*-D;if(N.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(te),et.translateZ(Ct),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),ot[10]===-1)et.projectionMatrix.copy(N.projectionMatrix),et.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let Vt=Pt+Ct,P=Yt+Ct,A=vt-te,J=Wt+(Z-te),lt=it*Yt/P*Vt,mt=ut*Yt/P*Vt;et.projectionMatrix.makePerspective(A,J,lt,mt,Vt,P),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function yt(et,N){N===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(N.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let N=et.near,j=et.far;M.texture!==null&&(M.depthNear>0&&(N=M.depthNear),M.depthFar>0&&(j=M.depthFar)),S.near=F.near=U.near=N,S.far=F.far=U.far=j,(I!==S.near||O!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,O=S.far),U.layers.mask=et.layers.mask|2,F.layers.mask=et.layers.mask|4,S.layers.mask=U.layers.mask|F.layers.mask;let Z=et.parent,ot=S.cameras;yt(S,Z);for(let Mt=0;Mt<ot.length;Mt++)yt(ot[Mt],Z);ot.length===2?Q(S,U,F):S.projectionMatrix.copy(U.projectionMatrix),St(et,S,Z)};function St(et,N,j){j===null?et.matrix.copy(N.matrixWorld):(et.matrix.copy(j.matrixWorld),et.matrix.invert(),et.matrix.multiply(N.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(N.projectionMatrix),et.projectionMatrixInverse.copy(N.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=mc*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&g===null))return f},this.setFoveation=function(et){f=et,d!==null&&(d.fixedFoveation=et),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=et)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(S)};let K=null;function gt(et,N){if(h=N.getViewerPose(u||o),v=N,h!==null){let j=h.views;g!==null&&(t.setRenderTargetFramebuffer(T,g.framebuffer),t.setRenderTarget(T));let Z=!1;j.length!==S.cameras.length&&(S.cameras.length=0,Z=!0);for(let Mt=0;Mt<j.length;Mt++){let Pt=j[Mt],Yt=null;if(g!==null)Yt=g.getViewport(Pt);else{let ut=m.getViewSubImage(d,Pt);Yt=ut.viewport,Mt===0&&(t.setRenderTargetTextures(T,ut.colorTexture,d.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(T))}let it=R[Mt];it===void 0&&(it=new Ze,it.layers.enable(Mt),it.viewport=new we,R[Mt]=it),it.matrix.fromArray(Pt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Pt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Mt===0&&(S.matrix.copy(it.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Z===!0&&S.cameras.push(it)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")){let Mt=m.getDepthInformation(j[0]);Mt&&Mt.isValid&&Mt.texture&&M.init(t,Mt,s.renderState)}}for(let j=0;j<b.length;j++){let Z=y[j],ot=b[j];Z!==null&&ot!==void 0&&ot.update(Z,N,u||o)}K&&K(et,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),v=null}let zt=new gu;zt.setAnimationLoop(gt),this.setAnimationLoop=function(et){K=et},this.dispose=function(){}}},ts=new ni,Y2=new Me;function Z2(e,t){function n(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,mu(e)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,T,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(_,p):p.isMeshToonMaterial?(a(_,p),m(_,p)):p.isMeshPhongMaterial?(a(_,p),h(_,p)):p.isMeshStandardMaterial?(a(_,p),d(_,p),p.isMeshPhysicalMaterial&&g(_,p,y)):p.isMeshMatcapMaterial?(a(_,p),v(_,p)):p.isMeshDepthMaterial?a(_,p):p.isMeshDistanceMaterial?(a(_,p),M(_,p)):p.isMeshNormalMaterial?a(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&l(_,p)):p.isPointsMaterial?f(_,p,T,b):p.isSpriteMaterial?u(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,n(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,n(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,n(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===xn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,n(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===xn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,n(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,n(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let T=t.get(p),b=T.envMap,y=T.envMapRotation;b&&(_.envMap.value=b,ts.copy(y),ts.x*=-1,ts.y*=-1,ts.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),_.envMapRotation.value.setFromMatrix4(Y2.makeRotationFromEuler(ts)),_.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,n(p.map,_.mapTransform))}function l(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function f(_,p,T,b){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*T,_.scale.value=b*.5,p.map&&(_.map.value=p.map,n(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,n(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,n(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,n(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function m(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function d(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function g(_,p,T){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=T.texture,_.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,p){p.matcap&&(_.matcap.value=p.matcap)}function M(_,p){let T=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(T.matrixWorld),_.nearDistance.value=T.shadow.camera.near,_.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function J2(e,t,n,i){let s={},a={},o=[],l=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function f(T,b){let y=b.program;i.uniformBlockBinding(T,y)}function u(T,b){let y=s[T.id];y===void 0&&(v(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",_));let z=b.program;i.updateUBOMapping(T,z);let L=t.render.frame;a[T.id]!==L&&(d(T),a[T.id]=L)}function h(T){let b=m();T.__bindingPointIndex=b;let y=e.createBuffer(),z=T.__size,L=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,z,L),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,y),y}function m(){for(let T=0;T<l;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let b=s[T.id],y=T.uniforms,z=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let L=0,U=y.length;L<U;L++){let F=Array.isArray(y[L])?y[L]:[y[L]];for(let R=0,S=F.length;R<S;R++){let I=F[R];if(g(I,L,R,z)===!0){let O=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],H=0;for(let $=0;$<G.length;$++){let Y=G[$],rt=M(Y);typeof Y=="number"||typeof Y=="boolean"?(I.__data[0]=Y,e.bufferSubData(e.UNIFORM_BUFFER,O+H,I.__data)):Y.isMatrix3?(I.__data[0]=Y.elements[0],I.__data[1]=Y.elements[1],I.__data[2]=Y.elements[2],I.__data[3]=0,I.__data[4]=Y.elements[3],I.__data[5]=Y.elements[4],I.__data[6]=Y.elements[5],I.__data[7]=0,I.__data[8]=Y.elements[6],I.__data[9]=Y.elements[7],I.__data[10]=Y.elements[8],I.__data[11]=0):(Y.toArray(I.__data,H),H+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(T,b,y,z){let L=T.value,U=b+"_"+y;if(z[U]===void 0)return typeof L=="number"||typeof L=="boolean"?z[U]=L:z[U]=L.clone(),!0;{let F=z[U];if(typeof L=="number"||typeof L=="boolean"){if(F!==L)return z[U]=L,!0}else if(F.equals(L)===!1)return F.copy(L),!0}return!1}function v(T){let b=T.uniforms,y=0,z=16;for(let U=0,F=b.length;U<F;U++){let R=Array.isArray(b[U])?b[U]:[b[U]];for(let S=0,I=R.length;S<I;S++){let O=R[S],G=Array.isArray(O.value)?O.value:[O.value];for(let H=0,$=G.length;H<$;H++){let Y=G[H],rt=M(Y),Q=y%z,yt=Q%rt.boundary,St=Q+yt;y+=yt,St!==0&&z-St<rt.storage&&(y+=z-St),O.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=rt.storage}}}let L=y%z;return L>0&&(y+=z-L),T.__size=y,T.__cache={},this}function M(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function _(T){let b=T.target;b.removeEventListener("dispose",_);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),e.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function p(){for(let T in s)e.deleteBuffer(s[T]);o=[],s={},a={}}return{bind:f,update:u,dispose:p}}var ao=class{constructor(t={}){let{canvas:n=Qd(),context:i=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=new Uint32Array(4),M=new Int32Array(4),_=null,p=null,T=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=Fi,this.toneMappingExposure=1;let y=this,z=!1,L=0,U=0,F=null,R=-1,S=null,I=new we,O=new we,G=null,H=new he(0),$=0,Y=n.width,rt=n.height,Q=1,yt=null,St=null,K=new we(0,0,Y,rt),gt=new we(0,0,Y,rt),zt=!1,et=new kr,N=!1,j=!1,Z=new Me,ot=new Me,Mt=new B,Pt=new we,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ut(){return F===null?Q:1}let D=i;function Ht(C,W){return n.getContext(C,W)}try{let C={alpha:!0,depth:s,stencil:a,antialias:l,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r170"),n.addEventListener("webglcontextlost",ht,!1),n.addEventListener("webglcontextrestored",Ft,!1),n.addEventListener("webglcontextcreationerror",Nt,!1),D===null){let W="webgl2";if(D=Ht(W,C),D===null)throw Ht(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let vt,Wt,Ct,te,Vt,P,A,J,lt,mt,ct,Zt,Dt,Gt,me,xt,Xt,ee,se,qt,_e,ce,Ie,V;function Ut(){vt=new h1(D),vt.init(),ce=new H2(D,vt),Wt=new r1(D,vt,t,ce),Ct=new k2(D,vt),Wt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),te=new p1(D),Vt=new w2,P=new G2(D,vt,Ct,Vt,Wt,ce,te),A=new o1(y),J=new f1(y),lt=new M0(D),Ie=new i1(D,lt),mt=new u1(D,lt,te,Ie),ct=new g1(D,mt,lt,te),se=new m1(D,Wt,P),xt=new a1(Vt),Zt=new E2(y,A,J,vt,Wt,Ie,xt),Dt=new Z2(y,Vt),Gt=new R2,me=new N2(vt),ee=new n1(y,A,J,Ct,ct,g,f),Xt=new O2(y,ct,Wt),V=new J2(D,te,Wt,Ct),qt=new s1(D,vt,te),_e=new d1(D,vt,te),te.programs=Zt.programs,y.capabilities=Wt,y.extensions=vt,y.properties=Vt,y.renderLists=Gt,y.shadowMap=Xt,y.state=Ct,y.info=te}Ut();let st=new Ic(y,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=vt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=vt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(Y,rt,!1))},this.getSize=function(C){return C.set(Y,rt)},this.setSize=function(C,W,tt=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=C,rt=W,n.width=Math.floor(C*Q),n.height=Math.floor(W*Q),tt===!0&&(n.style.width=C+"px",n.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(Y*Q,rt*Q).floor()},this.setDrawingBufferSize=function(C,W,tt){Y=C,rt=W,Q=tt,n.width=Math.floor(C*tt),n.height=Math.floor(W*tt),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,W,tt,nt){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,W,tt,nt),Ct.viewport(I.copy(K).multiplyScalar(Q).round())},this.getScissor=function(C){return C.copy(gt)},this.setScissor=function(C,W,tt,nt){C.isVector4?gt.set(C.x,C.y,C.z,C.w):gt.set(C,W,tt,nt),Ct.scissor(O.copy(gt).multiplyScalar(Q).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(C){Ct.setScissorTest(zt=C)},this.setOpaqueSort=function(C){yt=C},this.setTransparentSort=function(C){St=C},this.getClearColor=function(C){return C.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(C=!0,W=!0,tt=!0){let nt=0;if(C){let X=!1;if(F!==null){let Tt=F.texture.format;X=Tt===ff||Tt===cf||Tt===lf}if(X){let Tt=F.texture.type,Bt=Tt===vi||Tt===as||Tt===Fr||Tt===nr||Tt===rf||Tt===af,Jt=ee.getClearColor(),$t=ee.getClearAlpha(),re=Jt.r,oe=Jt.g,Kt=Jt.b;Bt?(v[0]=re,v[1]=oe,v[2]=Kt,v[3]=$t,D.clearBufferuiv(D.COLOR,0,v)):(M[0]=re,M[1]=oe,M[2]=Kt,M[3]=$t,D.clearBufferiv(D.COLOR,0,M))}else nt|=D.COLOR_BUFFER_BIT}W&&(nt|=D.DEPTH_BUFFER_BIT),tt&&(nt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ht,!1),n.removeEventListener("webglcontextrestored",Ft,!1),n.removeEventListener("webglcontextcreationerror",Nt,!1),Gt.dispose(),me.dispose(),Vt.dispose(),A.dispose(),J.dispose(),ct.dispose(),Ie.dispose(),V.dispose(),Zt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Rf),st.removeEventListener("sessionend",Pf),Zi.stop()};function ht(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let C=te.autoReset,W=Xt.enabled,tt=Xt.autoUpdate,nt=Xt.needsUpdate,X=Xt.type;Ut(),te.autoReset=C,Xt.enabled=W,Xt.autoUpdate=tt,Xt.needsUpdate=nt,Xt.type=X}function Nt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ae(C){let W=C.target;W.removeEventListener("dispose",ae),ke(W)}function ke(C){rn(C),Vt.remove(C)}function rn(C){let W=Vt.get(C).programs;W!==void 0&&(W.forEach(function(tt){Zt.releaseProgram(tt)}),C.isShaderMaterial&&Zt.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,tt,nt,X,Tt){W===null&&(W=Yt);let Bt=X.isMesh&&X.matrixWorld.determinant()<0,Jt=id(C,W,tt,nt,X);Ct.setMaterial(nt,Bt);let $t=tt.index,re=1;if(nt.wireframe===!0){if($t=mt.getWireframeAttribute(tt),$t===void 0)return;re=2}let oe=tt.drawRange,Kt=tt.attributes.position,xe=oe.start*re,Le=(oe.start+oe.count)*re;Tt!==null&&(xe=Math.max(xe,Tt.start*re),Le=Math.min(Le,(Tt.start+Tt.count)*re)),$t!==null?(xe=Math.max(xe,0),Le=Math.min(Le,$t.count)):Kt!=null&&(xe=Math.max(xe,0),Le=Math.min(Le,Kt.count));let Ue=Le-xe;if(Ue<0||Ue===1/0)return;Ie.setup(X,nt,Jt,tt,$t);let _n,be=qt;if($t!==null&&(_n=lt.get($t),be=_e,be.setIndex(_n)),X.isMesh)nt.wireframe===!0?(Ct.setLineWidth(nt.wireframeLinewidth*ut()),be.setMode(D.LINES)):be.setMode(D.TRIANGLES);else if(X.isLine){let jt=nt.linewidth;jt===void 0&&(jt=1),Ct.setLineWidth(jt*ut()),X.isLineSegments?be.setMode(D.LINES):X.isLineLoop?be.setMode(D.LINE_LOOP):be.setMode(D.LINE_STRIP)}else X.isPoints?be.setMode(D.POINTS):X.isSprite&&be.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)be.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))be.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let jt=X._multiDrawStarts,oi=X._multiDrawCounts,Se=X._multiDrawCount,kn=$t?lt.get($t).bytesPerElement:1,ws=Vt.get(nt).currentProgram.getUniforms();for(let bn=0;bn<Se;bn++)ws.setValue(D,"_gl_DrawID",bn),be.render(jt[bn]/kn,oi[bn])}else if(X.isInstancedMesh)be.renderInstances(xe,Ue,X.count);else if(tt.isInstancedBufferGeometry){let jt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,oi=Math.min(tt.instanceCount,jt);be.renderInstances(xe,Ue,oi)}else be.render(xe,Ue)};function Te(C,W,tt){C.transparent===!0&&C.side===tn&&C.forceSinglePass===!1?(C.side=xn,C.needsUpdate=!0,ha(C,W,tt),C.side=Oi,C.needsUpdate=!0,ha(C,W,tt),C.side=tn):ha(C,W,tt)}this.compile=function(C,W,tt=null){tt===null&&(tt=C),p=me.get(tt),p.init(W),b.push(p),tt.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),C!==tt&&C.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let nt=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Tt=X.material;if(Tt)if(Array.isArray(Tt))for(let Bt=0;Bt<Tt.length;Bt++){let Jt=Tt[Bt];Te(Jt,tt,X),nt.add(Jt)}else Te(Tt,tt,X),nt.add(Tt)}),b.pop(),p=null,nt},this.compileAsync=function(C,W,tt=null){let nt=this.compile(C,W,tt);return new Promise(X=>{function Tt(){if(nt.forEach(function(Bt){Vt.get(Bt).currentProgram.isReady()&&nt.delete(Bt)}),nt.size===0){X(C);return}setTimeout(Tt,10)}vt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let zn=null;function ai(C){zn&&zn(C)}function Rf(){Zi.stop()}function Pf(){Zi.start()}let Zi=new gu;Zi.setAnimationLoop(ai),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(C){zn=C,st.setAnimationLoop(C),C===null?Zi.stop():Zi.start()},st.addEventListener("sessionstart",Rf),st.addEventListener("sessionend",Pf),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(W),W=st.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,W,F),p=me.get(C,b.length),p.init(W),b.push(p),ot.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),et.setFromProjectionMatrix(ot),j=this.localClippingEnabled,N=xt.init(this.clippingPlanes,j),_=Gt.get(C,T.length),_.init(),T.push(_),st.enabled===!0&&st.isPresenting===!0){let Tt=y.xr.getDepthSensingMesh();Tt!==null&&Wo(Tt,W,-1/0,y.sortObjects)}Wo(C,W,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(yt,St),it=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,it&&ee.addToRenderList(_,C),this.info.render.frame++,N===!0&&xt.beginShadows();let tt=p.state.shadowsArray;Xt.render(tt,C,W),N===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=_.opaque,X=_.transmissive;if(p.setupLights(),W.isArrayCamera){let Tt=W.cameras;if(X.length>0)for(let Bt=0,Jt=Tt.length;Bt<Jt;Bt++){let $t=Tt[Bt];Lf(nt,X,C,$t)}it&&ee.render(C);for(let Bt=0,Jt=Tt.length;Bt<Jt;Bt++){let $t=Tt[Bt];If(_,C,$t,$t.viewport)}}else X.length>0&&Lf(nt,X,C,W),it&&ee.render(C),If(_,C,W);F!==null&&(P.updateMultisampleRenderTarget(F),P.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(y,C,W),Ie.resetDefaultState(),R=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],N===!0&&xt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?_=T[T.length-1]:_=null};function Wo(C,W,tt,nt){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)tt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||et.intersectsSprite(C)){nt&&Pt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ot);let Bt=ct.update(C),Jt=C.material;Jt.visible&&_.push(C,Bt,Jt,tt,Pt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||et.intersectsObject(C))){let Bt=ct.update(C),Jt=C.material;if(nt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Pt.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Pt.copy(Bt.boundingSphere.center)),Pt.applyMatrix4(C.matrixWorld).applyMatrix4(ot)),Array.isArray(Jt)){let $t=Bt.groups;for(let re=0,oe=$t.length;re<oe;re++){let Kt=$t[re],xe=Jt[Kt.materialIndex];xe&&xe.visible&&_.push(C,Bt,xe,tt,Pt.z,Kt)}}else Jt.visible&&_.push(C,Bt,Jt,tt,Pt.z,null)}}let Tt=C.children;for(let Bt=0,Jt=Tt.length;Bt<Jt;Bt++)Wo(Tt[Bt],W,tt,nt)}function If(C,W,tt,nt){let X=C.opaque,Tt=C.transmissive,Bt=C.transparent;p.setupLightsView(tt),N===!0&&xt.setGlobalState(y.clippingPlanes,tt),nt&&Ct.viewport(I.copy(nt)),X.length>0&&fa(X,W,tt),Tt.length>0&&fa(Tt,W,tt),Bt.length>0&&fa(Bt,W,tt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Lf(C,W,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new xi(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?Qr:vi,minFilter:rs,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[nt.id],Bt=nt.viewport||I;Tt.setSize(Bt.z,Bt.w);let Jt=y.getRenderTarget();y.setRenderTarget(Tt),y.getClearColor(H),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),it&&ee.render(tt);let $t=y.toneMapping;y.toneMapping=Fi;let re=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),N===!0&&xt.setGlobalState(y.clippingPlanes,nt),fa(C,tt,nt),P.updateMultisampleRenderTarget(Tt),P.updateRenderTargetMipmap(Tt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Kt=0,xe=W.length;Kt<xe;Kt++){let Le=W[Kt],Ue=Le.object,_n=Le.geometry,be=Le.material,jt=Le.group;if(be.side===tn&&Ue.layers.test(nt.layers)){let oi=be.side;be.side=xn,be.needsUpdate=!0,Df(Ue,tt,nt,_n,be,jt),be.side=oi,be.needsUpdate=!0,oe=!0}}oe===!0&&(P.updateMultisampleRenderTarget(Tt),P.updateRenderTargetMipmap(Tt))}y.setRenderTarget(Jt),y.setClearColor(H,$),re!==void 0&&(nt.viewport=re),y.toneMapping=$t}function fa(C,W,tt){let nt=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Tt=C.length;X<Tt;X++){let Bt=C[X],Jt=Bt.object,$t=Bt.geometry,re=nt===null?Bt.material:nt,oe=Bt.group;Jt.layers.test(tt.layers)&&Df(Jt,W,tt,$t,re,oe)}}function Df(C,W,tt,nt,X,Tt){C.onBeforeRender(y,W,tt,nt,X,Tt),C.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(y,W,tt,nt,C,Tt),X.transparent===!0&&X.side===tn&&X.forceSinglePass===!1?(X.side=xn,X.needsUpdate=!0,y.renderBufferDirect(tt,W,nt,X,C,Tt),X.side=Oi,X.needsUpdate=!0,y.renderBufferDirect(tt,W,nt,X,C,Tt),X.side=tn):y.renderBufferDirect(tt,W,nt,X,C,Tt),C.onAfterRender(y,W,tt,nt,X,Tt)}function ha(C,W,tt){W.isScene!==!0&&(W=Yt);let nt=Vt.get(C),X=p.state.lights,Tt=p.state.shadowsArray,Bt=X.state.version,Jt=Zt.getParameters(C,X.state,Tt,W,tt),$t=Zt.getProgramCacheKey(Jt),re=nt.programs;nt.environment=C.isMeshStandardMaterial?W.environment:null,nt.fog=W.fog,nt.envMap=(C.isMeshStandardMaterial?J:A).get(C.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,re===void 0&&(C.addEventListener("dispose",ae),re=new Map,nt.programs=re);let oe=re.get($t);if(oe!==void 0){if(nt.currentProgram===oe&&nt.lightsStateVersion===Bt)return Nf(C,Jt),oe}else Jt.uniforms=Zt.getUniforms(C),C.onBeforeCompile(Jt,y),oe=Zt.acquireProgram(Jt,$t),re.set($t,oe),nt.uniforms=Jt.uniforms;let Kt=nt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Kt.clippingPlanes=xt.uniform),Nf(C,Jt),nt.needsLights=rd(C),nt.lightsStateVersion=Bt,nt.needsLights&&(Kt.ambientLightColor.value=X.state.ambient,Kt.lightProbe.value=X.state.probe,Kt.directionalLights.value=X.state.directional,Kt.directionalLightShadows.value=X.state.directionalShadow,Kt.spotLights.value=X.state.spot,Kt.spotLightShadows.value=X.state.spotShadow,Kt.rectAreaLights.value=X.state.rectArea,Kt.ltc_1.value=X.state.rectAreaLTC1,Kt.ltc_2.value=X.state.rectAreaLTC2,Kt.pointLights.value=X.state.point,Kt.pointLightShadows.value=X.state.pointShadow,Kt.hemisphereLights.value=X.state.hemi,Kt.directionalShadowMap.value=X.state.directionalShadowMap,Kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Kt.spotShadowMap.value=X.state.spotShadowMap,Kt.spotLightMatrix.value=X.state.spotLightMatrix,Kt.spotLightMap.value=X.state.spotLightMap,Kt.pointShadowMap.value=X.state.pointShadowMap,Kt.pointShadowMatrix.value=X.state.pointShadowMatrix),nt.currentProgram=oe,nt.uniformsList=null,oe}function Uf(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=js.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Nf(C,W){let tt=Vt.get(C);tt.outputColorSpace=W.outputColorSpace,tt.batching=W.batching,tt.batchingColor=W.batchingColor,tt.instancing=W.instancing,tt.instancingColor=W.instancingColor,tt.instancingMorph=W.instancingMorph,tt.skinning=W.skinning,tt.morphTargets=W.morphTargets,tt.morphNormals=W.morphNormals,tt.morphColors=W.morphColors,tt.morphTargetsCount=W.morphTargetsCount,tt.numClippingPlanes=W.numClippingPlanes,tt.numIntersection=W.numClipIntersection,tt.vertexAlphas=W.vertexAlphas,tt.vertexTangents=W.vertexTangents,tt.toneMapping=W.toneMapping}function id(C,W,tt,nt,X){W.isScene!==!0&&(W=Yt),P.resetTextureUnits();let Tt=W.fog,Bt=nt.isMeshStandardMaterial?W.environment:null,Jt=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:dr,$t=(nt.isMeshStandardMaterial?J:A).get(nt.envMap||Bt),re=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,oe=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Kt=!!tt.morphAttributes.position,xe=!!tt.morphAttributes.normal,Le=!!tt.morphAttributes.color,Ue=Fi;nt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ue=y.toneMapping);let _n=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,be=_n!==void 0?_n.length:0,jt=Vt.get(nt),oi=p.state.lights;if(N===!0&&(j===!0||C!==S)){let In=C===S&&nt.id===R;xt.setState(nt,C,In)}let Se=!1;nt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==oi.state.version||jt.outputColorSpace!==Jt||X.isBatchedMesh&&jt.batching===!1||!X.isBatchedMesh&&jt.batching===!0||X.isBatchedMesh&&jt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&jt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&jt.instancing===!1||!X.isInstancedMesh&&jt.instancing===!0||X.isSkinnedMesh&&jt.skinning===!1||!X.isSkinnedMesh&&jt.skinning===!0||X.isInstancedMesh&&jt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&jt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&jt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&jt.instancingMorph===!1&&X.morphTexture!==null||jt.envMap!==$t||nt.fog===!0&&jt.fog!==Tt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==xt.numPlanes||jt.numIntersection!==xt.numIntersection)||jt.vertexAlphas!==re||jt.vertexTangents!==oe||jt.morphTargets!==Kt||jt.morphNormals!==xe||jt.morphColors!==Le||jt.toneMapping!==Ue||jt.morphTargetsCount!==be)&&(Se=!0):(Se=!0,jt.__version=nt.version);let kn=jt.currentProgram;Se===!0&&(kn=ha(nt,W,X));let ws=!1,bn=!1,_r=!1,Ne=kn.getUniforms(),Kn=jt.uniforms;if(Ct.useProgram(kn.program)&&(ws=!0,bn=!0,_r=!0),nt.id!==R&&(R=nt.id,bn=!0),ws||S!==C){Ct.buffers.depth.getReversed()?(Z.copy(C.projectionMatrix),e0(Z),n0(Z),Ne.setValue(D,"projectionMatrix",Z)):Ne.setValue(D,"projectionMatrix",C.projectionMatrix),Ne.setValue(D,"viewMatrix",C.matrixWorldInverse);let Ei=Ne.map.cameraPosition;Ei!==void 0&&Ei.setValue(D,Mt.setFromMatrixPosition(C.matrixWorld)),Wt.logarithmicDepthBuffer&&Ne.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ne.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,bn=!0,_r=!0)}if(X.isSkinnedMesh){Ne.setOptional(D,X,"bindMatrix"),Ne.setOptional(D,X,"bindMatrixInverse");let In=X.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Ne.setValue(D,"boneTexture",In.boneTexture,P))}X.isBatchedMesh&&(Ne.setOptional(D,X,"batchingTexture"),Ne.setValue(D,"batchingTexture",X._matricesTexture,P),Ne.setOptional(D,X,"batchingIdTexture"),Ne.setValue(D,"batchingIdTexture",X._indirectTexture,P),Ne.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Ne.setValue(D,"batchingColorTexture",X._colorsTexture,P));let vr=tt.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&se.update(X,tt,kn),(bn||jt.receiveShadow!==X.receiveShadow)&&(jt.receiveShadow=X.receiveShadow,Ne.setValue(D,"receiveShadow",X.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Kn.envMap.value=$t,Kn.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&W.environment!==null&&(Kn.envMapIntensity.value=W.environmentIntensity),bn&&(Ne.setValue(D,"toneMappingExposure",y.toneMappingExposure),jt.needsLights&&sd(Kn,_r),Tt&&nt.fog===!0&&Dt.refreshFogUniforms(Kn,Tt),Dt.refreshMaterialUniforms(Kn,nt,Q,rt,p.state.transmissionRenderTarget[C.id]),js.upload(D,Uf(jt),Kn,P)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(js.upload(D,Uf(jt),Kn,P),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ne.setValue(D,"center",X.center),Ne.setValue(D,"modelViewMatrix",X.modelViewMatrix),Ne.setValue(D,"normalMatrix",X.normalMatrix),Ne.setValue(D,"modelMatrix",X.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let In=nt.uniformsGroups;for(let Ei=0,wi=In.length;Ei<wi;Ei++){let Bf=In[Ei];V.update(Bf,kn),V.bind(Bf,kn)}}return kn}function sd(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function rd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,W,tt){Vt.get(C.texture).__webglTexture=W,Vt.get(C.depthTexture).__webglTexture=tt;let nt=Vt.get(C);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=tt===void 0,nt.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,W){let tt=Vt.get(C);tt.__webglFramebuffer=W,tt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,tt=0){F=C,L=W,U=tt;let nt=!0,X=null,Tt=!1,Bt=!1;if(C){let $t=Vt.get(C);if($t.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(D.FRAMEBUFFER,null),nt=!1;else if($t.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if($t.__hasExternalTextures)P.rebindTextures(C,Vt.get(C.texture).__webglTexture,Vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Kt=C.depthTexture;if($t.__boundDepthTexture!==Kt){if(Kt!==null&&Vt.has(Kt)&&(C.width!==Kt.image.width||C.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let re=C.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Bt=!0);let oe=Vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(oe[W])?X=oe[W][tt]:X=oe[W],Tt=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?X=Vt.get(C).__webglMultisampledFramebuffer:Array.isArray(oe)?X=oe[tt]:X=oe,I.copy(C.viewport),O.copy(C.scissor),G=C.scissorTest}else I.copy(K).multiplyScalar(Q).floor(),O.copy(gt).multiplyScalar(Q).floor(),G=zt;if(Ct.bindFramebuffer(D.FRAMEBUFFER,X)&&nt&&Ct.drawBuffers(C,X),Ct.viewport(I),Ct.scissor(O),Ct.setScissorTest(G),Tt){let $t=Vt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,$t.__webglTexture,tt)}else if(Bt){let $t=Vt.get(C.texture),re=W||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.__webglTexture,tt||0,re)}R=-1},this.readRenderTargetPixels=function(C,W,tt,nt,X,Tt,Bt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Jt=Jt[Bt]),Jt){Ct.bindFramebuffer(D.FRAMEBUFFER,Jt);try{let $t=C.texture,re=$t.format,oe=$t.type;if(!Wt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-nt&&tt>=0&&tt<=C.height-X&&D.readPixels(W,tt,nt,X,ce.convert(re),ce.convert(oe),Tt)}finally{let $t=F!==null?Vt.get(F).__webglFramebuffer:null;Ct.bindFramebuffer(D.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(C,W,tt,nt,X,Tt,Bt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Jt=Jt[Bt]),Jt){let $t=C.texture,re=$t.format,oe=$t.type;if(!Wt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=C.width-nt&&tt>=0&&tt<=C.height-X){Ct.bindFramebuffer(D.FRAMEBUFFER,Jt);let Kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.bufferData(D.PIXEL_PACK_BUFFER,Tt.byteLength,D.STREAM_READ),D.readPixels(W,tt,nt,X,ce.convert(re),ce.convert(oe),0);let xe=F!==null?Vt.get(F).__webglFramebuffer:null;Ct.bindFramebuffer(D.FRAMEBUFFER,xe);let Le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await t0(D,Le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Tt),D.deleteBuffer(Kt),D.deleteSync(Le),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,W=null,tt=0){C.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1]);let nt=Math.pow(2,-tt),X=Math.floor(C.image.width*nt),Tt=Math.floor(C.image.height*nt),Bt=W!==null?W.x:0,Jt=W!==null?W.y:0;P.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,tt,0,0,Bt,Jt,X,Tt),Ct.unbindTexture()},this.copyTextureToTexture=function(C,W,tt=null,nt=null,X=0){C.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,C=arguments[1],W=arguments[2],X=arguments[3]||0,tt=null);let Tt,Bt,Jt,$t,re,oe,Kt,xe,Le,Ue=C.isCompressedTexture?C.mipmaps[X]:C.image;tt!==null?(Tt=tt.max.x-tt.min.x,Bt=tt.max.y-tt.min.y,Jt=tt.isBox3?tt.max.z-tt.min.z:1,$t=tt.min.x,re=tt.min.y,oe=tt.isBox3?tt.min.z:0):(Tt=Ue.width,Bt=Ue.height,Jt=Ue.depth||1,$t=0,re=0,oe=0),nt!==null?(Kt=nt.x,xe=nt.y,Le=nt.z):(Kt=0,xe=0,Le=0);let _n=ce.convert(W.format),be=ce.convert(W.type),jt;W.isData3DTexture?(P.setTexture3D(W,0),jt=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),jt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),jt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let oi=D.getParameter(D.UNPACK_ROW_LENGTH),Se=D.getParameter(D.UNPACK_IMAGE_HEIGHT),kn=D.getParameter(D.UNPACK_SKIP_PIXELS),ws=D.getParameter(D.UNPACK_SKIP_ROWS),bn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,$t),D.pixelStorei(D.UNPACK_SKIP_ROWS,re),D.pixelStorei(D.UNPACK_SKIP_IMAGES,oe);let _r=C.isDataArrayTexture||C.isData3DTexture,Ne=W.isDataArrayTexture||W.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Kn=Vt.get(C),vr=Vt.get(W),In=Vt.get(Kn.__renderTarget),Ei=Vt.get(vr.__renderTarget);Ct.bindFramebuffer(D.READ_FRAMEBUFFER,In.__webglFramebuffer),Ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let wi=0;wi<Jt;wi++)_r&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Vt.get(C).__webglTexture,X,oe+wi),C.isDepthTexture?(Ne&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Vt.get(W).__webglTexture,X,Le+wi),D.blitFramebuffer($t,re,Tt,Bt,Kt,xe,Tt,Bt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Ne?D.copyTexSubImage3D(jt,X,Kt,xe,Le+wi,$t,re,Tt,Bt):D.copyTexSubImage2D(jt,X,Kt,xe,Le+wi,$t,re,Tt,Bt);Ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ne?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(jt,X,Kt,xe,Le,Tt,Bt,Jt,_n,be,Ue.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(jt,X,Kt,xe,Le,Tt,Bt,Jt,_n,Ue.data):D.texSubImage3D(jt,X,Kt,xe,Le,Tt,Bt,Jt,_n,be,Ue):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,X,Kt,xe,Tt,Bt,_n,be,Ue.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,X,Kt,xe,Ue.width,Ue.height,_n,Ue.data):D.texSubImage2D(D.TEXTURE_2D,X,Kt,xe,Tt,Bt,_n,be,Ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,oi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Se),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ws),D.pixelStorei(D.UNPACK_SKIP_IMAGES,bn),X===0&&W.generateMipmaps&&D.generateMipmap(jt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(C,W,tt=null,nt=null,X=0){return C.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,nt=arguments[1]||null,C=arguments[2],W=arguments[3],X=arguments[4]||0),Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,W,tt,nt,X)},this.initRenderTarget=function(C){Vt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Ct.unbindTexture()},this.resetState=function(){L=0,U=0,F=null,Ct.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),n.unpackColorSpace=ve._getUnpackColorSpace()}};var oo=class e{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=n,this.far=i}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},lo=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new B,Vr=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.applyMatrix4(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.applyNormalMatrix(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.transformDirection(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Qn(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Qn(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Qn(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Qn(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ee(n,this.array),i=Ee(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ee(n,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ee(n,this.array),i=Ee(i,this.array),s=Ee(s,this.array),a=Ee(a,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[s+a])}return new ln(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gr=class extends yi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gs,Sr=new B,Hs=new B,Ws=new B,Xs=new bt,Tr=new bt,Mu=new Me,Da=new B,Ar=new B,Ua=new B,Bh=new bt,bl=new bt,Fh=new bt,co=class extends nn{constructor(t=new Gr){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new Oe;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lo(n,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new Vr(i,3,0,!1)),Gs.setAttribute("uv",new Vr(i,2,3,!1))}this.geometry=Gs,this.material=t,this.center=new bt(.5,.5)}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Ws.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let o=this.center;Na(Da.set(-.5,-.5,0),Ws,o,Hs,s,a),Na(Ar.set(.5,-.5,0),Ws,o,Hs,s,a),Na(Ua.set(.5,.5,0),Ws,o,Hs,s,a),Bh.set(0,0),bl.set(1,0),Fh.set(1,1);let l=t.ray.intersectTriangle(Da,Ar,Ua,!1,Sr);if(l===null&&(Na(Ar.set(-.5,.5,0),Ws,o,Hs,s,a),bl.set(0,1),l=t.ray.intersectTriangle(Da,Ua,Ar,!1,Sr),l===null))return;let f=t.ray.origin.distanceTo(Sr);f<t.near||f>t.far||n.push({distance:f,point:Sr.clone(),uv:Ni.getInterpolation(Sr,Da,Ar,Ua,Bh,bl,Fh,new bt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Na(e,t,n,i,s,a){Xs.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(Tr.x=a*Xs.x-s*Xs.y,Tr.y=s*Xs.x+a*Xs.y):Tr.copy(Xs),e.copy(t),e.x+=Tr.x,e.y+=Tr.y,e.applyMatrix4(Mu)}var Lc=class extends yn{constructor(t=null,n=1,i=1,s,a,o,l,f,u=An,h=An,m,d){super(null,o,l,f,u,h,s,a,m,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends ln{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Me,Oh=new Me,Ba=[],zh=new Dn,$2=new Me,Er=new We,wr=new Vi,fo=class extends We{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$2)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,qs),zh.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,qs),wr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(wr)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,o=t*a+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,qs),Oh.multiplyMatrices(i,qs),Er.matrixWorld=Oh,Er.raycast(t,Ba);for(let o=0,l=Ba.length;o<l;o++){let f=Ba[o];f.instanceId=a,f.object=this,n.push(f)}Ba.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lc(new Float32Array(s*this.count),s,this.count,of,ei));let a=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let l=this.geometry.morphTargetsRelative?1:1-o,f=s*t;a[f]=l,a.set(i,f+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var rr=class extends yi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ho=new B,uo=new B,kh=new Me,Cr=new Or,Fa=new Vi,Sl=new B,Vh=new B,Dc=class extends nn{constructor(t=new Oe,n=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let s=1,a=n.count;s<a;s++)ho.fromBufferAttribute(n,s-1),uo.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=ho.distanceTo(uo);t.setAttribute("lineDistance",new ge(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=a,t.ray.intersectsSphere(Fa)===!1)return;kh.copy(s).invert(),Cr.copy(t.ray).applyMatrix4(kh);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),f=l*l,u=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let g=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let M=g,_=v-1;M<_;M+=u){let p=h.getX(M),T=h.getX(M+1),b=Oa(this,t,Cr,f,p,T);b&&n.push(b)}if(this.isLineLoop){let M=h.getX(v-1),_=h.getX(g),p=Oa(this,t,Cr,f,M,_);p&&n.push(p)}}else{let g=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let M=g,_=v-1;M<_;M+=u){let p=Oa(this,t,Cr,f,M,M+1);p&&n.push(p)}if(this.isLineLoop){let M=Oa(this,t,Cr,f,v-1,g);M&&n.push(M)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}};function Oa(e,t,n,i,s,a){let o=e.geometry.attributes.position;if(ho.fromBufferAttribute(o,s),uo.fromBufferAttribute(o,a),n.distanceSqToSegment(ho,uo,Sl,Vh)>i)return;Sl.applyMatrix4(e.matrixWorld);let f=t.ray.origin.distanceTo(Sl);if(!(f<t.near||f>t.far))return{distance:f,point:Vh.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Gh=new B,Hh=new B,Wr=class extends Dc{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[];for(let s=0,a=n.count;s<a;s+=2)Gh.fromBufferAttribute(n,s),Hh.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Gh.distanceTo(Hh);t.setAttribute("lineDistance",new ge(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var po=class extends yn{constructor(t,n,i,s,a,o,l,f,u){super(t,n,i,s,a,o,l,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),a=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),a+=i.distanceTo(s),n.push(a),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let i=this.getLengths(),s=0,a=i.length,o;n?o=n:o=t*i[a-1];let l=0,f=a-1,u;for(;l<=f;)if(s=Math.floor(l+(f-l)/2),u=i[s]-o,u<0)l=s+1;else if(u>0)f=s-1;else{f=s;break}if(s=f,i[s]===o)return s/(a-1);let h=i[s],d=i[s+1]-h,g=(o-h)/d;return(s+g)/(a-1)}getTangent(t,n){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);let o=this.getPoint(s),l=this.getPoint(a),f=n||(o.isVector2?new bt:new B);return f.copy(l).sub(o).normalize(),f}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n){let i=new B,s=[],a=[],o=[],l=new B,f=new Me;for(let g=0;g<=t;g++){let v=g/t;s[g]=this.getTangentAt(v,new B)}a[0]=new B,o[0]=new B;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=u&&(u=h,i.set(1,0,0)),m<=u&&(u=m,i.set(0,1,0)),d<=u&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],l),o[0].crossVectors(s[0],a[0]);for(let g=1;g<=t;g++){if(a[g]=a[g-1].clone(),o[g]=o[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let v=Math.acos(en(s[g-1].dot(s[g]),-1,1));a[g].applyMatrix4(f.makeRotationAxis(l,v))}o[g].crossVectors(s[g],a[g])}if(n===!0){let g=Math.acos(en(a[0].dot(a[t]),-1,1));g/=t,s[0].dot(l.crossVectors(a[0],a[t]))>0&&(g=-g);for(let v=1;v<=t;v++)a[v].applyMatrix4(f.makeRotationAxis(s[v],g*v)),o[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xr=class extends Nn{constructor(t=0,n=0,i=1,s=1,a=0,o=Math.PI*2,l=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=l,this.aRotation=f}getPoint(t,n=new bt){let i=n,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(o?a=0:a=s),this.aClockwise===!0&&!o&&(a===s?a=-s:a=a-s);let l=this.aStartAngle+t*a,f=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=f-this.aX,g=u-this.aY;f=d*h-g*m+this.aX,u=d*m+g*h+this.aY}return i.set(f,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uc=class extends Xr{constructor(t,n,i,s,a,o){super(t,n,i,i,s,a,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uf(){let e=0,t=0,n=0,i=0;function s(a,o,l,f){e=a,t=l,n=-3*a+3*o-2*l-f,i=2*a-2*o+l+f}return{initCatmullRom:function(a,o,l,f,u){s(o,l,u*(l-a),u*(f-o))},initNonuniformCatmullRom:function(a,o,l,f,u,h,m){let d=(o-a)/u-(l-a)/(u+h)+(l-o)/h,g=(l-o)/h-(f-o)/(h+m)+(f-l)/m;d*=h,g*=h,s(o,l,d,g)},calc:function(a){let o=a*a,l=o*a;return e+t*a+n*o+i*l}}}var za=new B,Tl=new uf,Al=new uf,El=new uf,Nc=class extends Nn{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new B){let i=n,s=this.points,a=s.length,o=(a-(this.closed?0:1))*t,l=Math.floor(o),f=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:f===0&&l===a-1&&(l=a-2,f=1);let u,h;this.closed||l>0?u=s[(l-1)%a]:(za.subVectors(s[0],s[1]).add(s[0]),u=za);let m=s[l%a],d=s[(l+1)%a];if(this.closed||l+2<a?h=s[(l+2)%a]:(za.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,v=Math.pow(u.distanceToSquared(m),g),M=Math.pow(m.distanceToSquared(d),g),_=Math.pow(d.distanceToSquared(h),g);M<1e-4&&(M=1),v<1e-4&&(v=M),_<1e-4&&(_=M),Tl.initNonuniformCatmullRom(u.x,m.x,d.x,h.x,v,M,_),Al.initNonuniformCatmullRom(u.y,m.y,d.y,h.y,v,M,_),El.initNonuniformCatmullRom(u.z,m.z,d.z,h.z,v,M,_)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(u.x,m.x,d.x,h.x,this.tension),Al.initCatmullRom(u.y,m.y,d.y,h.y,this.tension),El.initCatmullRom(u.z,m.z,d.z,h.z,this.tension));return i.set(Tl.calc(f),Al.calc(f),El.calc(f)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wh(e,t,n,i,s){let a=(i-t)*.5,o=(s-n)*.5,l=e*e,f=e*l;return(2*n-2*i+a+o)*f+(-3*n+3*i-2*a-o)*l+a*e+n}function K2(e,t){let n=1-e;return n*n*t}function j2(e,t){return 2*(1-e)*e*t}function Q2(e,t){return e*e*t}function Dr(e,t,n,i){return K2(e,t)+j2(e,n)+Q2(e,i)}function tg(e,t){let n=1-e;return n*n*n*t}function eg(e,t){let n=1-e;return 3*n*n*e*t}function ng(e,t){return 3*(1-e)*e*e*t}function ig(e,t){return e*e*e*t}function Ur(e,t,n,i,s){return tg(e,t)+eg(e,n)+ng(e,i)+ig(e,s)}var mo=class extends Nn{constructor(t=new bt,n=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new bt){let i=n,s=this.v0,a=this.v1,o=this.v2,l=this.v3;return i.set(Ur(t,s.x,a.x,o.x,l.x),Ur(t,s.y,a.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends Nn{constructor(t=new B,n=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new B){let i=n,s=this.v0,a=this.v1,o=this.v2,l=this.v3;return i.set(Ur(t,s.x,a.x,o.x,l.x),Ur(t,s.y,a.y,o.y,l.y),Ur(t,s.z,a.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends Nn{constructor(t=new bt,n=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new bt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new bt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fc=class extends Nn{constructor(t=new B,n=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new B){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new B){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Nn{constructor(t=new bt,n=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new bt){let i=n,s=this.v0,a=this.v1,o=this.v2;return i.set(Dr(t,s.x,a.x,o.x),Dr(t,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oc=class extends Nn{constructor(t=new B,n=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new B){let i=n,s=this.v0,a=this.v1,o=this.v2;return i.set(Dr(t,s.x,a.x,o.x),Dr(t,s.y,a.y,o.y),Dr(t,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new bt){let i=n,s=this.points,a=(s.length-1)*t,o=Math.floor(a),l=a-o,f=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return i.set(Wh(l,f.x,u.x,h.x,m.x),Wh(l,f.y,u.y,h.y,m.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new bt().fromArray(s))}return this}},zc=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:Nc,CubicBezierCurve:mo,CubicBezierCurve3:Bc,EllipseCurve:Xr,LineCurve:go,LineCurve3:Fc,QuadraticBezierCurve:_o,QuadraticBezierCurve3:Oc,SplineCurve:vo}),kc=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zc[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let o=s[a]-i,l=this.curves[a],f=l.getLength(),u=f===0?0:1-o/f;return l.getPointAt(u,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,a=this.curves;s<a.length;s++){let o=a[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,f=o.getPoints(l);for(let u=0;u<f.length;u++){let h=f[u];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new zc[s.type]().fromJSON(s))}return this}},xo=class extends kc{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new go(this.currentPoint.clone(),new bt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let a=new _o(this.currentPoint.clone(),new bt(t,n),new bt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,a,o){let l=new mo(this.currentPoint.clone(),new bt(t,n),new bt(i,s),new bt(a,o));return this.curves.push(l),this.currentPoint.set(a,o),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new vo(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,a,o){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(t+l,n+f,i,s,a,o),this}absarc(t,n,i,s,a,o){return this.absellipse(t,n,i,i,s,a,o),this}ellipse(t,n,i,s,a,o,l,f){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+u,n+h,i,s,a,o,l,f),this}absellipse(t,n,i,s,a,o,l,f){let u=new Xr(t,n,i,s,a,o,l,f);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var qr=class e extends Oe{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let a=[],o=[],l=[],f=[],u=new B,h=new bt;o.push(0,0,0),l.push(0,0,1),f.push(.5,.5);for(let m=0,d=3;m<=n;m++,d+=3){let g=i+m/n*s;u.x=t*Math.cos(g),u.y=t*Math.sin(g),o.push(u.x,u.y,u.z),l.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,f.push(h.x,h.y)}for(let m=1;m<=n;m++)a.push(m,m+1,0);this.setIndex(a),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ar=class e extends Oe{constructor(t=1,n=1,i=1,s=32,a=1,o=!1,l=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:l,thetaLength:f};let u=this;s=Math.floor(s),a=Math.floor(a);let h=[],m=[],d=[],g=[],v=0,M=[],_=i/2,p=0;T(),o===!1&&(t>0&&b(!0),n>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(g,2));function T(){let y=new B,z=new B,L=0,U=(n-t)/i;for(let F=0;F<=a;F++){let R=[],S=F/a,I=S*(n-t)+t;for(let O=0;O<=s;O++){let G=O/s,H=G*f+l,$=Math.sin(H),Y=Math.cos(H);z.x=I*$,z.y=-S*i+_,z.z=I*Y,m.push(z.x,z.y,z.z),y.set($,U,Y).normalize(),d.push(y.x,y.y,y.z),g.push(G,1-S),R.push(v++)}M.push(R)}for(let F=0;F<s;F++)for(let R=0;R<a;R++){let S=M[R][F],I=M[R+1][F],O=M[R+1][F+1],G=M[R][F+1];(t>0||R!==0)&&(h.push(S,I,G),L+=3),(n>0||R!==a-1)&&(h.push(I,O,G),L+=3)}u.addGroup(p,L,0),p+=L}function b(y){let z=v,L=new bt,U=new B,F=0,R=y===!0?t:n,S=y===!0?1:-1;for(let O=1;O<=s;O++)m.push(0,_*S,0),d.push(0,S,0),g.push(.5,.5),v++;let I=v;for(let O=0;O<=s;O++){let H=O/s*f+l,$=Math.cos(H),Y=Math.sin(H);U.x=R*Y,U.y=_*S,U.z=R*$,m.push(U.x,U.y,U.z),d.push(0,S,0),L.x=$*.5+.5,L.y=Y*.5*S+.5,g.push(L.x,L.y),v++}for(let O=0;O<s;O++){let G=z+O,H=I+O;y===!0?h.push(H,H+1,G):h.push(H+1,H,G),F+=3}u.addGroup(p,F,y===!0?1:2),p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},or=class e extends ar{constructor(t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(0,t,n,i,s,a,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yo=class e extends Oe{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let a=[],o=[];l(s),u(i),h(),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(a.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(T){let b=new B,y=new B,z=new B;for(let L=0;L<n.length;L+=3)g(n[L+0],b),g(n[L+1],y),g(n[L+2],z),f(b,y,z,T)}function f(T,b,y,z){let L=z+1,U=[];for(let F=0;F<=L;F++){U[F]=[];let R=T.clone().lerp(y,F/L),S=b.clone().lerp(y,F/L),I=L-F;for(let O=0;O<=I;O++)O===0&&F===L?U[F][O]=R:U[F][O]=R.clone().lerp(S,O/I)}for(let F=0;F<L;F++)for(let R=0;R<2*(L-F)-1;R++){let S=Math.floor(R/2);R%2===0?(d(U[F][S+1]),d(U[F+1][S]),d(U[F][S])):(d(U[F][S+1]),d(U[F+1][S+1]),d(U[F+1][S]))}}function u(T){let b=new B;for(let y=0;y<a.length;y+=3)b.x=a[y+0],b.y=a[y+1],b.z=a[y+2],b.normalize().multiplyScalar(T),a[y+0]=b.x,a[y+1]=b.y,a[y+2]=b.z}function h(){let T=new B;for(let b=0;b<a.length;b+=3){T.x=a[b+0],T.y=a[b+1],T.z=a[b+2];let y=_(T)/2/Math.PI+.5,z=p(T)/Math.PI+.5;o.push(y,1-z)}v(),m()}function m(){for(let T=0;T<o.length;T+=6){let b=o[T+0],y=o[T+2],z=o[T+4],L=Math.max(b,y,z),U=Math.min(b,y,z);L>.9&&U<.1&&(b<.2&&(o[T+0]+=1),y<.2&&(o[T+2]+=1),z<.2&&(o[T+4]+=1))}}function d(T){a.push(T.x,T.y,T.z)}function g(T,b){let y=T*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function v(){let T=new B,b=new B,y=new B,z=new B,L=new bt,U=new bt,F=new bt;for(let R=0,S=0;R<a.length;R+=9,S+=6){T.set(a[R+0],a[R+1],a[R+2]),b.set(a[R+3],a[R+4],a[R+5]),y.set(a[R+6],a[R+7],a[R+8]),L.set(o[S+0],o[S+1]),U.set(o[S+2],o[S+3]),F.set(o[S+4],o[S+5]),z.copy(T).add(b).add(y).divideScalar(3);let I=_(z);M(L,S+0,T,I),M(U,S+2,b,I),M(F,S+4,y,I)}}function M(T,b,y,z){z<0&&T.x===1&&(o[b]=T.x-1),y.x===0&&y.z===0&&(o[b]=z/2/Math.PI+.5)}function _(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Yr=class e extends yo{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,o,t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var lr=class extends xo{constructor(t){super(t),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new xo().fromJSON(s))}return this}},sg={triangulate:function(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,a=bu(e,0,s,n,!0),o=[];if(!a||a.next===a.prev)return o;let l,f,u,h,m,d,g;if(i&&(a=cg(e,t,a,n)),e.length>80*n){l=u=e[0],f=h=e[1];for(let v=n;v<s;v+=n)m=e[v],d=e[v+1],m<l&&(l=m),d<f&&(f=d),m>u&&(u=m),d>h&&(h=d);g=Math.max(u-l,h-f),g=g!==0?32767/g:0}return Zr(a,o,n,l,f,g,0),o}};function bu(e,t,n,i,s){let a,o;if(s===yg(e,t,n,i)>0)for(a=t;a<n;a+=i)o=Xh(a,e[a],e[a+1],o);else for(a=n-i;a>=t;a-=i)o=Xh(a,e[a],e[a+1],o);return o&&Ro(o,o.next)&&($r(o),o=o.next),o}function fs(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Ro(n,n.next)||Fe(n.prev,n,n.next)===0)){if($r(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Zr(e,t,n,i,s,a,o){if(!e)return;!o&&a&&pg(e,i,s,a);let l=e,f,u;for(;e.prev!==e.next;){if(f=e.prev,u=e.next,a?ag(e,i,s,a):rg(e)){t.push(f.i/n|0),t.push(e.i/n|0),t.push(u.i/n|0),$r(e),e=u.next,l=u.next;continue}if(e=u,e===l){o?o===1?(e=og(fs(e),t,n),Zr(e,t,n,i,s,a,2)):o===2&&lg(e,t,n,i,s,a):Zr(fs(e),t,n,i,s,a,1);break}}}function rg(e){let t=e.prev,n=e,i=e.next;if(Fe(t,n,i)>=0)return!1;let s=t.x,a=n.x,o=i.x,l=t.y,f=n.y,u=i.y,h=s<a?s<o?s:o:a<o?a:o,m=l<f?l<u?l:u:f<u?f:u,d=s>a?s>o?s:o:a>o?a:o,g=l>f?l>u?l:u:f>u?f:u,v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=d&&v.y>=m&&v.y<=g&&Zs(s,l,a,f,o,u,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function ag(e,t,n,i){let s=e.prev,a=e,o=e.next;if(Fe(s,a,o)>=0)return!1;let l=s.x,f=a.x,u=o.x,h=s.y,m=a.y,d=o.y,g=l<f?l<u?l:u:f<u?f:u,v=h<m?h<d?h:d:m<d?m:d,M=l>f?l>u?l:u:f>u?f:u,_=h>m?h>d?h:d:m>d?m:d,p=Vc(g,v,t,n,i),T=Vc(M,_,t,n,i),b=e.prevZ,y=e.nextZ;for(;b&&b.z>=p&&y&&y.z<=T;){if(b.x>=g&&b.x<=M&&b.y>=v&&b.y<=_&&b!==s&&b!==o&&Zs(l,h,f,m,u,d,b.x,b.y)&&Fe(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=g&&y.x<=M&&y.y>=v&&y.y<=_&&y!==s&&y!==o&&Zs(l,h,f,m,u,d,y.x,y.y)&&Fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=g&&b.x<=M&&b.y>=v&&b.y<=_&&b!==s&&b!==o&&Zs(l,h,f,m,u,d,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=T;){if(y.x>=g&&y.x<=M&&y.y>=v&&y.y<=_&&y!==s&&y!==o&&Zs(l,h,f,m,u,d,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function og(e,t,n){let i=e;do{let s=i.prev,a=i.next.next;!Ro(s,a)&&Su(s,i,i.next,a)&&Jr(s,a)&&Jr(a,s)&&(t.push(s.i/n|0),t.push(i.i/n|0),t.push(a.i/n|0),$r(i),$r(i.next),i=e=a),i=i.next}while(i!==e);return fs(i)}function lg(e,t,n,i,s,a){let o=e;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&_g(o,l)){let f=Tu(o,l);o=fs(o,o.next),f=fs(f,f.next),Zr(o,t,n,i,s,a,0),Zr(f,t,n,i,s,a,0);return}l=l.next}o=o.next}while(o!==e)}function cg(e,t,n,i){let s=[],a,o,l,f,u;for(a=0,o=t.length;a<o;a++)l=t[a]*i,f=a<o-1?t[a+1]*i:e.length,u=bu(e,l,f,i,!1),u===u.next&&(u.steiner=!0),s.push(gg(u));for(s.sort(fg),a=0;a<s.length;a++)n=hg(s[a],n);return n}function fg(e,t){return e.x-t.x}function hg(e,t){let n=ug(e,t);if(!n)return t;let i=Tu(n,e);return fs(i,i.next),fs(n,n.next)}function ug(e,t){let n=t,i=-1/0,s,a=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let d=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=a&&d>i&&(i=d,s=n.x<n.next.x?n:n.next,d===a))return s}n=n.next}while(n!==t);if(!s)return null;let l=s,f=s.x,u=s.y,h=1/0,m;n=s;do a>=n.x&&n.x>=f&&a!==n.x&&Zs(o<u?a:i,o,f,u,o<u?i:a,o,n.x,n.y)&&(m=Math.abs(o-n.y)/(a-n.x),Jr(n,e)&&(m<h||m===h&&(n.x>s.x||n.x===s.x&&dg(s,n)))&&(s=n,h=m)),n=n.next;while(n!==l);return s}function dg(e,t){return Fe(e.prev,e,t.prev)<0&&Fe(t.next,e,e.next)<0}function pg(e,t,n,i){let s=e;do s.z===0&&(s.z=Vc(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,mg(s)}function mg(e){let t,n,i,s,a,o,l,f,u=1;do{for(n=e,e=null,a=null,o=0;n;){for(o++,i=n,l=0,t=0;t<u&&(l++,i=i.nextZ,!!i);t++);for(f=u;l>0||f>0&&i;)l!==0&&(f===0||!i||n.z<=i.z)?(s=n,n=n.nextZ,l--):(s=i,i=i.nextZ,f--),a?a.nextZ=s:e=s,s.prevZ=a,a=s;n=i}a.nextZ=null,u*=2}while(o>1);return e}function Vc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function gg(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Zs(e,t,n,i,s,a,o,l){return(s-o)*(t-l)>=(e-o)*(a-l)&&(e-o)*(i-l)>=(n-o)*(t-l)&&(n-o)*(a-l)>=(s-o)*(i-l)}function _g(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!vg(e,t)&&(Jr(e,t)&&Jr(t,e)&&xg(e,t)&&(Fe(e.prev,e,t.prev)||Fe(e,t.prev,t))||Ro(e,t)&&Fe(e.prev,e,e.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ro(e,t){return e.x===t.x&&e.y===t.y}function Su(e,t,n,i){let s=Va(Fe(e,t,n)),a=Va(Fe(e,t,i)),o=Va(Fe(n,i,e)),l=Va(Fe(n,i,t));return!!(s!==a&&o!==l||s===0&&ka(e,n,t)||a===0&&ka(e,i,t)||o===0&&ka(n,e,i)||l===0&&ka(n,t,i))}function ka(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Va(e){return e>0?1:e<0?-1:0}function vg(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Su(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Jr(e,t){return Fe(e.prev,e,e.next)<0?Fe(e,t,e.next)>=0&&Fe(e,e.prev,t)>=0:Fe(e,t,e.prev)<0||Fe(e,e.next,t)<0}function xg(e,t){let n=e,i=!1,s=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function Tu(e,t){let n=new Gc(e.i,e.x,e.y),i=new Gc(t.i,t.x,t.y),s=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function Xh(e,t,n,i){let s=new Gc(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $r(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Gc(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yg(e,t,n,i){let s=0;for(let a=t,o=n-i;a<n;a+=i)s+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return s}var Nr=class e{static area(t){let n=t.length,i=0;for(let s=n-1,a=0;a<n;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],a=[];qh(t),Yh(i,t);let o=t.length;n.forEach(qh);for(let f=0;f<n.length;f++)s.push(o),o+=n[f].length,Yh(i,n[f]);let l=sg.triangulate(i,s);for(let f=0;f<l.length;f+=3)a.push(l.slice(f,f+3));return a}};function qh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Yh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Kr=class e extends Oe{constructor(t=new lr([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],a=[];for(let l=0,f=t.length;l<f;l++){let u=t[l];o(u)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(a,2)),this.computeVertexNormals();function o(l){let f=[],u=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,m=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,g=n.bevelThickness!==void 0?n.bevelThickness:.2,v=n.bevelSize!==void 0?n.bevelSize:g-.1,M=n.bevelOffset!==void 0?n.bevelOffset:0,_=n.bevelSegments!==void 0?n.bevelSegments:3,p=n.extrudePath,T=n.UVGenerator!==void 0?n.UVGenerator:Mg,b,y=!1,z,L,U,F;p&&(b=p.getSpacedPoints(h),y=!0,d=!1,z=p.computeFrenetFrames(h,!1),L=new B,U=new B,F=new B),d||(_=0,g=0,v=0,M=0);let R=l.extractPoints(u),S=R.shape,I=R.holes;if(!Nr.isClockWise(S)){S=S.reverse();for(let it=0,ut=I.length;it<ut;it++){let D=I[it];Nr.isClockWise(D)&&(I[it]=D.reverse())}}let G=Nr.triangulateShape(S,I),H=S;for(let it=0,ut=I.length;it<ut;it++){let D=I[it];S=S.concat(D)}function $(it,ut,D){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ut,D)}let Y=S.length,rt=G.length;function Q(it,ut,D){let Ht,vt,Wt,Ct=it.x-ut.x,te=it.y-ut.y,Vt=D.x-it.x,P=D.y-it.y,A=Ct*Ct+te*te,J=Ct*P-te*Vt;if(Math.abs(J)>Number.EPSILON){let lt=Math.sqrt(A),mt=Math.sqrt(Vt*Vt+P*P),ct=ut.x-te/lt,Zt=ut.y+Ct/lt,Dt=D.x-P/mt,Gt=D.y+Vt/mt,me=((Dt-ct)*P-(Gt-Zt)*Vt)/(Ct*P-te*Vt);Ht=ct+Ct*me-it.x,vt=Zt+te*me-it.y;let xt=Ht*Ht+vt*vt;if(xt<=2)return new bt(Ht,vt);Wt=Math.sqrt(xt/2)}else{let lt=!1;Ct>Number.EPSILON?Vt>Number.EPSILON&&(lt=!0):Ct<-Number.EPSILON?Vt<-Number.EPSILON&&(lt=!0):Math.sign(te)===Math.sign(P)&&(lt=!0),lt?(Ht=-te,vt=Ct,Wt=Math.sqrt(A)):(Ht=Ct,vt=te,Wt=Math.sqrt(A/2))}return new bt(Ht/Wt,vt/Wt)}let yt=[];for(let it=0,ut=H.length,D=ut-1,Ht=it+1;it<ut;it++,D++,Ht++)D===ut&&(D=0),Ht===ut&&(Ht=0),yt[it]=Q(H[it],H[D],H[Ht]);let St=[],K,gt=yt.concat();for(let it=0,ut=I.length;it<ut;it++){let D=I[it];K=[];for(let Ht=0,vt=D.length,Wt=vt-1,Ct=Ht+1;Ht<vt;Ht++,Wt++,Ct++)Wt===vt&&(Wt=0),Ct===vt&&(Ct=0),K[Ht]=Q(D[Ht],D[Wt],D[Ct]);St.push(K),gt=gt.concat(K)}for(let it=0;it<_;it++){let ut=it/_,D=g*Math.cos(ut*Math.PI/2),Ht=v*Math.sin(ut*Math.PI/2)+M;for(let vt=0,Wt=H.length;vt<Wt;vt++){let Ct=$(H[vt],yt[vt],Ht);Z(Ct.x,Ct.y,-D)}for(let vt=0,Wt=I.length;vt<Wt;vt++){let Ct=I[vt];K=St[vt];for(let te=0,Vt=Ct.length;te<Vt;te++){let P=$(Ct[te],K[te],Ht);Z(P.x,P.y,-D)}}}let zt=v+M;for(let it=0;it<Y;it++){let ut=d?$(S[it],gt[it],zt):S[it];y?(U.copy(z.normals[0]).multiplyScalar(ut.x),L.copy(z.binormals[0]).multiplyScalar(ut.y),F.copy(b[0]).add(U).add(L),Z(F.x,F.y,F.z)):Z(ut.x,ut.y,0)}for(let it=1;it<=h;it++)for(let ut=0;ut<Y;ut++){let D=d?$(S[ut],gt[ut],zt):S[ut];y?(U.copy(z.normals[it]).multiplyScalar(D.x),L.copy(z.binormals[it]).multiplyScalar(D.y),F.copy(b[it]).add(U).add(L),Z(F.x,F.y,F.z)):Z(D.x,D.y,m/h*it)}for(let it=_-1;it>=0;it--){let ut=it/_,D=g*Math.cos(ut*Math.PI/2),Ht=v*Math.sin(ut*Math.PI/2)+M;for(let vt=0,Wt=H.length;vt<Wt;vt++){let Ct=$(H[vt],yt[vt],Ht);Z(Ct.x,Ct.y,m+D)}for(let vt=0,Wt=I.length;vt<Wt;vt++){let Ct=I[vt];K=St[vt];for(let te=0,Vt=Ct.length;te<Vt;te++){let P=$(Ct[te],K[te],Ht);y?Z(P.x,P.y+b[h-1].y,b[h-1].x+D):Z(P.x,P.y,m+D)}}}et(),N();function et(){let it=s.length/3;if(d){let ut=0,D=Y*ut;for(let Ht=0;Ht<rt;Ht++){let vt=G[Ht];ot(vt[2]+D,vt[1]+D,vt[0]+D)}ut=h+_*2,D=Y*ut;for(let Ht=0;Ht<rt;Ht++){let vt=G[Ht];ot(vt[0]+D,vt[1]+D,vt[2]+D)}}else{for(let ut=0;ut<rt;ut++){let D=G[ut];ot(D[2],D[1],D[0])}for(let ut=0;ut<rt;ut++){let D=G[ut];ot(D[0]+Y*h,D[1]+Y*h,D[2]+Y*h)}}i.addGroup(it,s.length/3-it,0)}function N(){let it=s.length/3,ut=0;j(H,ut),ut+=H.length;for(let D=0,Ht=I.length;D<Ht;D++){let vt=I[D];j(vt,ut),ut+=vt.length}i.addGroup(it,s.length/3-it,1)}function j(it,ut){let D=it.length;for(;--D>=0;){let Ht=D,vt=D-1;vt<0&&(vt=it.length-1);for(let Wt=0,Ct=h+_*2;Wt<Ct;Wt++){let te=Y*Wt,Vt=Y*(Wt+1),P=ut+Ht+te,A=ut+vt+te,J=ut+vt+Vt,lt=ut+Ht+Vt;Mt(P,A,J,lt)}}}function Z(it,ut,D){f.push(it),f.push(ut),f.push(D)}function ot(it,ut,D){Pt(it),Pt(ut),Pt(D);let Ht=s.length/3,vt=T.generateTopUV(i,s,Ht-3,Ht-2,Ht-1);Yt(vt[0]),Yt(vt[1]),Yt(vt[2])}function Mt(it,ut,D,Ht){Pt(it),Pt(ut),Pt(Ht),Pt(ut),Pt(D),Pt(Ht);let vt=s.length/3,Wt=T.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);Yt(Wt[0]),Yt(Wt[1]),Yt(Wt[3]),Yt(Wt[1]),Yt(Wt[2]),Yt(Wt[3])}function Pt(it){s.push(f[it*3+0]),s.push(f[it*3+1]),s.push(f[it*3+2])}function Yt(it){a.push(it.x),a.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return bg(n,i,t)}static fromJSON(t,n){let i=[];for(let a=0,o=t.shapes.length;a<o;a++){let l=n[t.shapes[a]];i.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zc[s.type]().fromJSON(s)),new e(i,t.options)}},Mg={generateTopUV:function(e,t,n,i,s){let a=t[n*3],o=t[n*3+1],l=t[i*3],f=t[i*3+1],u=t[s*3],h=t[s*3+1];return[new bt(a,o),new bt(l,f),new bt(u,h)]},generateSideWallUV:function(e,t,n,i,s,a){let o=t[n*3],l=t[n*3+1],f=t[n*3+2],u=t[i*3],h=t[i*3+1],m=t[i*3+2],d=t[s*3],g=t[s*3+1],v=t[s*3+2],M=t[a*3],_=t[a*3+1],p=t[a*3+2];return Math.abs(l-h)<Math.abs(o-u)?[new bt(o,1-f),new bt(u,1-m),new bt(d,1-v),new bt(M,1-p)]:[new bt(l,1-f),new bt(h,1-m),new bt(g,1-v),new bt(_,1-p)]}};function bg(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var cr=class e extends yo{constructor(t=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var Mi=class e extends Oe{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:o,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let f=Math.min(o+l,Math.PI),u=0,h=[],m=new B,d=new B,g=[],v=[],M=[],_=[];for(let p=0;p<=i;p++){let T=[],b=p/i,y=0;p===0&&o===0?y=.5/n:p===i&&f===Math.PI&&(y=-.5/n);for(let z=0;z<=n;z++){let L=z/n;m.x=-t*Math.cos(s+L*a)*Math.sin(o+b*l),m.y=t*Math.cos(o+b*l),m.z=t*Math.sin(s+L*a)*Math.sin(o+b*l),v.push(m.x,m.y,m.z),d.copy(m).normalize(),M.push(d.x,d.y,d.z),_.push(L+y,1-b),T.push(u++)}h.push(T)}for(let p=0;p<i;p++)for(let T=0;T<n;T++){let b=h[p][T+1],y=h[p][T],z=h[p+1][T],L=h[p+1][T+1];(p!==0||o>0)&&g.push(b,y,L),(p!==i-1||f<Math.PI)&&g.push(y,z,L)}this.setIndex(g),this.setAttribute("position",new ge(v,3)),this.setAttribute("normal",new ge(M,3)),this.setAttribute("uv",new ge(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var En=class e extends Oe{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],f=[],u=[],h=new B,m=new B,d=new B;for(let g=0;g<=i;g++)for(let v=0;v<=s;v++){let M=v/s*a,_=g/i*Math.PI*2;m.x=(t+n*Math.cos(_))*Math.cos(M),m.y=(t+n*Math.cos(_))*Math.sin(M),m.z=n*Math.sin(_),l.push(m.x,m.y,m.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),d.subVectors(m,h).normalize(),f.push(d.x,d.y,d.z),u.push(v/s),u.push(g/i)}for(let g=1;g<=i;g++)for(let v=1;v<=s;v++){let M=(s+1)*g+v-1,_=(s+1)*(g-1)+v-1,p=(s+1)*(g-1)+v,T=(s+1)*g+v;o.push(M,_,T),o.push(_,p,T)}this.setIndex(o),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var sn=class extends yi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mo=class extends sn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ga(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Sg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var fr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(a=s,s=n[++i],t<s)break t}o=n.length;break e}if(!(t>=a)){let l=n[1];t<l&&(i=2,a=l);for(let f=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===f)break;if(s=a,a=n[--i-1],t>=a)break t}o=i,i=0;break e}break n}for(;i<o;){let l=i+o>>>1;t<n[l]?o=l:i=l+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let o=0;o!==s;++o)n[o]=i[a+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hc=class extends fr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vf,endingEnd:Vf}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,o=t+1,l=s[a],f=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Gf:a=t,l=2*n-i;break;case Hf:a=s.length-2,l=n+s[a]-s[a+1];break;default:a=t,l=i}if(f===void 0)switch(this.getSettings_().endingEnd){case Gf:o=t,f=2*i-n;break;case Hf:o=1,f=i+s[1]-s[0];break;default:o=t-1,f=n}let u=(i-n)*.5,h=this.valueSize;this._weightPrev=u/(n-l),this._weightNext=u/(f-i),this._offsetPrev=a*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,f=t*l,u=f-l,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,g=this._weightNext,v=(i-n)/(s-n),M=v*v,_=M*v,p=-d*_+2*d*M-d*v,T=(1+d)*_+(-1.5-2*d)*M+(-.5+d)*v+1,b=(-1-g)*_+(1.5+g)*M+.5*v,y=g*_-g*M;for(let z=0;z!==l;++z)a[z]=p*o[h+z]+T*o[u+z]+b*o[f+z]+y*o[m+z];return a}},Wc=class extends fr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,f=t*l,u=f-l,h=(i-n)/(s-n),m=1-h;for(let d=0;d!==l;++d)a[d]=o[u+d]*m+o[f+d]*h;return a}},Xc=class extends fr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ga(n,this.TimeBufferType),this.values=Ga(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Ga(t.times,Array),values:Ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Za:n=this.InterpolantFactoryMethodDiscrete;break;case dc:n=this.InterpolantFactoryMethodLinear;break;case Yo:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,o=s-1;for(;a!==s&&i[a]<t;)++a;for(;o!==-1&&i[o]>n;)--o;if(++o,a!==0||o!==s){a>=o&&(o=Math.max(o,1),a=o-1);let l=this.getValueSize();this.times=i.slice(a,o),this.values=this.values.slice(a*l,o*l)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==a;l++){let f=i[l];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,f),t=!1;break}if(o!==null&&o>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,f,o),t=!1;break}o=f}if(s!==void 0&&Sg(s))for(let l=0,f=s.length;l!==f;++l){let u=s[l];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yo,a=t.length-1,o=1;for(let l=1;l<a;++l){let f=!1,u=t[l],h=t[l+1];if(u!==h&&(l!==1||u!==t[0]))if(s)f=!0;else{let m=l*i,d=m-i,g=m+i;for(let v=0;v!==i;++v){let M=n[m+v];if(M!==n[d+v]||M!==n[g+v]){f=!0;break}}}if(f){if(l!==o){t[o]=t[l];let m=l*i,d=o*i;for(let g=0;g!==i;++g)n[d+g]=n[m+g]}++o}}if(a>0){t[o]=t[a];for(let l=a*i,f=o*i,u=0;u!==i;++u)n[f+u]=n[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=dc;var hs=class extends Xn{constructor(t,n,i){super(t,n,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Za;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Xn{};qc.prototype.ValueTypeName="color";var Yc=class extends Xn{};Yc.prototype.ValueTypeName="number";var Zc=class extends fr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,f=(i-n)/(s-n),u=t*l;for(let h=u+l;u!==h;u+=4)ki.slerpFlat(a,0,o,u-l,o,u,f);return a}},bo=class extends Xn{InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Xn{constructor(t,n,i){super(t,n,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Za;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Xn{};Jc.prototype.ValueTypeName="vector";var $c=class{constructor(t,n,i){let s=this,a=!1,o=0,l=0,f,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return f?f(h):h},this.setURLModifier=function(h){return f=h,this},this.addHandler=function(h,m){return u.push(h,m),this},this.removeHandler=function(h){let m=u.indexOf(h);return m!==-1&&u.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=u.length;m<d;m+=2){let g=u[m],v=u[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return v}return null}}},Tg=new $c,Kc=class{constructor(t){this.manager=t!==void 0?t:Tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends nn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},So=class extends jr{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},wl=new Me,Zh=new B,Jh=new B,To=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Zh.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zh),Jh.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Jh),n.updateMatrixWorld(),wl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $h=new Me,Rr=new B,Cl=new B,jc=class extends To{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,s=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Rr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Rr),Cl.copy(i.position),Cl.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Cl),i.updateMatrixWorld(),s.makeTranslation(-Rr.x,-Rr.y,-Rr.z),$h.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h)}},hr=class extends jr{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Qc=class extends To{constructor(){super(new io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends jr{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var df="\\[\\]\\.:\\/",Ag=new RegExp("["+df+"]","g"),pf="[^"+df+"]",Eg="[^"+df.replace("\\.","")+"]",wg=/((?:WC+[\/:])*)/.source.replace("WC",pf),Cg=/(WCOD+)?/.source.replace("WCOD",Eg),Rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pf),Pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pf),Ig=new RegExp("^"+wg+Cg+Rg+Pg+"$"),Lg=["material","materials","bones","map"],tf=class{constructor(t,n,i){let s=i||Be.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Be=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(t){let n=Ig.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);Lg.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let o=0;o<a.length;o++){let l=a[o];if(l.name===n||l.uuid===n)return l;let f=i(l.children);if(f)return f}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}f=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(f=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=tf;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b_=new Float32Array(1);var Kh=new Me,Ao=class{constructor(t,n,i=0,s=1/0){this.ray=new Or(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(t,n=!0,i=[]){return ef(t,this,i,n),i.sort(jh),i}intersectObjects(t,n=!0,i=[]){for(let s=0,a=t.length;s<a;s++)ef(t[s],this,i,n);return i.sort(jh),i}};function jh(e,t){return e.distance-t.distance}function ef(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let a=e.children;for(let o=0,l=a.length;o<l;o++)ef(a[o],t,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ta=new B;function Bn(e,t,n,i,s,a){let o=2*Math.PI*s/4,l=Math.max(a-2*s,0),f=Math.PI/4;ta.copy(t),ta[i]=0,ta.normalize();let u=.5*o/(o+l),h=1-ta.angleTo(e)/f;return Math.sign(ta[n])===1?h*u:l/(o+l)+u+u*(1-h)}var ds=class extends ls{constructor(t=1,n=1,i=1,s=2,a=.1){if(s=s*2+1,a=Math.min(t/2,n/2,i/2,a),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,f=new B,u=new B(t,n,i).divideScalar(2).subScalar(a),h=this.attributes.position.array,m=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,v=new B,M=.5/s;for(let _=0,p=0;_<h.length;_+=3,p+=2)switch(l.fromArray(h,_),f.copy(l),f.x-=Math.sign(f.x)*M,f.y-=Math.sign(f.y)*M,f.z-=Math.sign(f.z)*M,f.normalize(),h[_+0]=u.x*Math.sign(l.x)+f.x*a,h[_+1]=u.y*Math.sign(l.y)+f.y*a,h[_+2]=u.z*Math.sign(l.z)+f.z*a,m[_+0]=f.x,m[_+1]=f.y,m[_+2]=f.z,Math.floor(_/g)){case 0:v.set(1,0,0),d[p+0]=Bn(v,f,"z","y",a,i),d[p+1]=1-Bn(v,f,"y","z",a,n);break;case 1:v.set(-1,0,0),d[p+0]=1-Bn(v,f,"z","y",a,i),d[p+1]=1-Bn(v,f,"y","z",a,n);break;case 2:v.set(0,1,0),d[p+0]=1-Bn(v,f,"x","z",a,t),d[p+1]=Bn(v,f,"z","x",a,i);break;case 3:v.set(0,-1,0),d[p+0]=1-Bn(v,f,"x","z",a,t),d[p+1]=1-Bn(v,f,"z","x",a,i);break;case 4:v.set(0,0,1),d[p+0]=1-Bn(v,f,"x","y",a,t),d[p+1]=1-Bn(v,f,"y","x",a,n);break;case 5:v.set(0,0,-1),d[p+0]=Bn(v,f,"x","y",a,t),d[p+1]=1-Bn(v,f,"y","x",a,n);break}}};function Eu(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),a={},o={},l=e[0].morphTargetsRelative,f=new Oe,u=0;for(let h=0;h<e.length;++h){let m=e[h],d=0;if(n!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in m.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(m.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in m.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(m.morphAttributes[g])}if(t){let g;if(n)g=m.index.count;else if(m.attributes.position!==void 0)g=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;f.addGroup(u,g,h),u+=g}}if(n){let h=0,m=[];for(let d=0;d<e.length;++d){let g=e[d].index;for(let v=0;v<g.count;++v)m.push(g.getX(v)+h);h+=e[d].attributes.position.count}f.setIndex(m)}for(let h in a){let m=Au(a[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;f.setAttribute(h,m)}for(let h in o){let m=o[h][0].length;if(m===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[h]=[];for(let d=0;d<m;++d){let g=[];for(let M=0;M<o[h].length;++M)g.push(o[h][M][d]);let v=Au(g);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;f.morphAttributes[h].push(v)}}return f}function Au(e){let t,n,i,s=-1,a=0;for(let u=0;u<e.length;++u){let h=e[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*n}let o=new t(a),l=new ln(o,n,i),f=0;for(let u=0;u<e.length;++u){let h=e[u];if(h.isInterleavedBufferAttribute){let m=f/n;for(let d=0,g=h.count;d<g;d++)for(let v=0;v<n;v++){let M=h.getComponent(d,v);l.setComponent(d+m,v,M)}}else o.set(h.array,f);f+=h.count*n}return s!==void 0&&(l.gpuType=s),l}var Ug={},Lu={},w=Math.PI,de=(e,t)=>Ug[e]??=t(),_t=(e,t={})=>Lu[e+JSON.stringify(t)]??=new sn({color:e,roughness:.46,metalness:0,...t}),E=()=>_t("#f2b632",{metalness:.35,roughness:.35}),Rt=()=>_t("#c9d2da",{metalness:.45,roughness:.32}),It="#1d1519",Qt="#f3e7c8",Ot="#8a5530",kt="#4b2c1b",r=(e,t,n=0,i=0,s=0,a=0,o=0,l=0)=>{let f=new We(e,typeof t=="string"?_t(t):t);return f.position.set(n,i,s),f.rotation.set(a,o,l),f.castShadow=f.receiveShadow=!0,f},c=(e,t,n,i=.09)=>de(`b${e},${t},${n},${i}`,()=>new ds(e,t,n,2,Math.min(i,e/2.01,t/2.01,n/2.01))),x=(e,t,n,i=14)=>de(`c${e},${t},${n},${i}`,()=>new ar(e,t,n,i)),k=(e,t=12)=>de(`e${e},${t}`,()=>new Mi(e,t,t*.75|0)),pt=(e,t,n=w*2)=>de(`a${e},${t},${n}`,()=>new En(e,t,8,20,n)),q=(e,t,n=12)=>de(`o${e},${t},${n}`,()=>new or(e,t,n)),De=(e,t,n,i=.02)=>de("f"+e,()=>{let s=new lr;return n(s),new Kr(s,{depth:t,bevelEnabled:i>0,bevelSize:i,bevelThickness:i,bevelSegments:1,curveSegments:8})}),at=(...e)=>{let t=new Xe;return e.flat().filter(Boolean).forEach(n=>t.add(n)),t},dt=(e,t=0,n=0,i=0,s=0,a=0,o=0,l=1)=>(e.position.set(t,n,i),e.rotation.set(s,a,o),e.scale.setScalar(l),e),Gi=new Map,si=(e,t,n=256,i=256)=>{if(Gi.has(e)){let o=Gi.get(e);return Gi.delete(e),Gi.set(e,o),o}let s=document.createElement("canvas");s.width=n,s.height=i,t(s.getContext("2d"),n,i);let a=new po(s);if(a.colorSpace=vn,a.anisotropy=4,Gi.set(e,a),Gi.size>160){let[o,l]=Gi.entries().next().value;Gi.delete(o),l.dispose()}return a},Ye=(e,t,n={})=>new sn({map:si(e,t),roughness:.75,...n}),ms={pele:["#fbe0c6","#f3cfa9","#e3ab78","#cf9058","#b57343","#8a5530","#6b4127","#43281b","#8fc7a4","#9db4d8"],cabelo:["#1d1210","#3f2417","#6b3a1c","#a5652b","#d79a3a","#f0d080","#b8411f","#e9e2d3","#2f7f9f","#7a47a3","#d6568c","#3f9a5f"],roupa:["#c5351f","#e2742a","#e8b12e","#3a8a4a","#1f8f84","#2476a0","#2d4394","#663a94","#a02a55","#26222b","#6d6a70","#efe4cb","#6a3f24","#8fc4d8","#ef9db2","#17324a"]},Ng={pele:["Clara","Rosada","Bege","Mel","Canela","Castanha","Escura","\xC9bano","Maldi\xE7\xE3o do mar","Alma penada"],cabelo:["Preto","Castanho-escuro","Castanho","Cobre","Mel","Loiro","Ruivo","Branco","Azul","Roxo","Rosa","Verde"],roupa:["Vermelho","Laranja","Amarelo","Verde","Verde-mar","Azul","Azul-marinho","Roxo","Vinho","Preto","Cinza","Creme","Couro","Azul-claro","Rosa","Azul-noite"]},Du=(e,t,n,i,s,a,o)=>{e.fillStyle=i,e.fillRect(0,0,t,n),e.fillStyle=s;for(let l=0;l<a;l++)o?e.fillRect((l+.5)*t/a,0,t/a/2,n):e.fillRect(0,(l+.5)*n/a,t,n/a/2)},Uu=(e,t,n,i,s,a)=>{e.save(),e.translate(n,i),e.scale(s,s),e.fillStyle=a,e.beginPath(),t===0?(e.moveTo(0,-1),e.bezierCurveTo(1.6,.1,.9,1,.15,.5),e.lineTo(.35,1),e.lineTo(-.35,1),e.lineTo(-.15,.5),e.bezierCurveTo(-.9,1,-1.6,.1,0,-1)):t===1?(e.moveTo(0,1),e.bezierCurveTo(-1.7,-.2,-.8,-1.2,0,-.45),e.bezierCurveTo(.8,-1.2,1.7,-.2,0,1)):t===2?(e.moveTo(0,-1),e.lineTo(.72,0),e.lineTo(0,1),e.lineTo(-.72,0)):(e.arc(0,-.45,.42,0,7),e.moveTo(-.02,.25),e.arc(-.44,.25,.42,0,7),e.moveTo(.86,.25),e.arc(.44,.25,.42,0,7),e.rect(-.13,0,.26,1)),e.fill(),e.restore()},Bg=(e,t,n,i,s,a)=>{e.fillStyle=s;for(let o=0;o<5;o++)e.beginPath(),e.ellipse(t+Math.cos(o*1.257)*i*.6,n+Math.sin(o*1.257)*i*.6,i*.5,i*.5,0,0,7),e.fill();e.fillStyle=a,e.beginPath(),e.arc(t,n,i*.3,0,7),e.fill()},Nu={liso:(e,t,n,i)=>{e.fillStyle=i,e.fillRect(0,0,t,n)},lis:(e,t,n,i,s)=>Du(e,t,n,"#fff6df",i,5),naipe:(e,t,n,i,s)=>{e.fillStyle=i,e.fillRect(0,0,t,n);for(let a=0;a<16;a++)Uu(e,a*3%4,(a%4+.5+(a>>2)%2*.5)*t/4,((a>>2)+.5)*n/4,17,s)},flor:(e,t,n,i,s)=>{e.fillStyle=i,e.fillRect(0,0,t,n);for(let a=0;a<12;a++)Bg(e,(a%3+.5+(a/3|0)%2*.4)*t/3,((a/3|0)+.5)*n/4,30,s,"#ffd766")},xad:(e,t,n,i,s)=>{e.fillStyle=i,e.fillRect(0,0,t,n),e.globalAlpha=.45,e.fillStyle=s;for(let a=0;a<4;a++)e.fillRect(a*t/4+12,0,28,n),e.fillRect(0,a*n/4+12,t,28);e.globalAlpha=1},malha:(e,t,n)=>{e.fillStyle="#8b959e",e.fillRect(0,0,t,n),e.strokeStyle="#5b646c",e.lineWidth=5;for(let i=0;i<9;i++)for(let s=0;s<9;s++)e.beginPath(),e.arc(s*32+i%2*16,i*30,14,0,w),e.stroke()},esc:(e,t,n,i,s)=>{e.fillStyle=i,e.fillRect(0,0,t,n),e.strokeStyle=s,e.lineWidth=6;for(let a=0;a<7;a++)for(let o=0;o<7;o++)e.beginPath(),e.arc(o*44+a%2*22,a*40,21,0,w),e.stroke()}},Bu=(e,t,n,i="",s)=>Ye(["v",e,t,n,i].join(),(a,o,l)=>{Nu[e](a,o,l,t,n),s&&s(a,o,l)}),Po=(e,t=4,n=E())=>Array.from({length:t},(i,s)=>r(x(.055,.055,.05,10),n,e,.55-s*.32,.5,w/2)),un=(e=kt,t=E())=>[r(c(1.8,.24,1.05,.05),e,0,-.72,0),r(c(.4,.32,.08,.04),t,0,-.72,.53),r(c(.2,.14,.1,.03),e,0,-.72,.55)],qn=(e,t,n=1.1,i=.1)=>[-1,1].flatMap(s=>[r(c(.62,n,.12,.05),e,s*.62,-.85-n/2,.5,.06,0,s*i),r(c(.12,n,1,.05),e,s*.9,-.85-n/2,0,0,0,s*i)]).concat(r(c(1.72,n,.12,.05),e,0,-.85-n/2,-.5,-.06),t?[-1,1].map(s=>r(c(.07,n,.14,.03),t,s*.32,-.85-n/2,.51,.06,0,s*i)):[]),Xi=(e,t)=>[-1,1].flatMap(n=>[r(c(.5,1.72,.1,.04),e,n*.61,0,.47),r(c(.09,1.72,.12,.03),t,n*.36,0,.48),r(c(.34,.62,.1,.04),t,n*.5,.5,.52,0,0,n*-.32)]),Wi=(e,t=.32)=>[r(c(1.25,t,.14,.05),e,0,.98,-.42,-.12),...[-1,1].map(n=>r(c(.14,t,.75,.05),e,n*.6,.95,-.1,0,0,n*-.16))],ia=(e=E())=>[-1,1].flatMap(t=>[r(c(.74,.14,.82,.06),e,t*1.17,.93,0),...[-.28,0,.28].map(n=>r(c(.07,.24,.1,.03),e,t*1.52,.8,n))]),Fg=e=>[r(c(1.05,.26,.98,.1),e,0,.92,.03),r(q(.3,.5,4),e,0,.62,.5,w,w/4)],Jn=[["Camisa listrada",(e,t)=>({t:["lis",e,t],mg:["lis",e,t],p:un()})],["Camisa de linho",(e,t)=>({t:["liso",e,t],mg:["liso",e],fr:(n,i,s)=>{n.fillStyle="#00000022",n.fillRect(i/2-3,0,6,s),n.strokeStyle=Qt,n.lineWidth=6;for(let a=0;a<3;a++)n.beginPath(),n.moveTo(i/2-22,18+a*30),n.lineTo(i/2+22,42+a*30),n.moveTo(i/2+22,18+a*30),n.lineTo(i/2-22,42+a*30),n.stroke()},p:un()})],["Colete aberto",(e,t)=>({t:["lis",t,t],mg:["lis",t,t],p:[...un(),...[-1,1].map(n=>r(c(.56,1.5,.1,.04),e,n*.6,.1,.48)),r(c(1.76,1.5,.1,.04),e,0,.1,-.48),...[-1,1].map(n=>r(c(.1,1.5,.95,.04),e,n*.88,.1,0))]})],["Colete com bot\xF5es",(e,t)=>({t:["liso",e,t],mg:["liso",Qt],p:[...un(),...Po(-.16),...Po(.16),...Fg(t)]})],["Casaco de capit\xE3o",(e,t)=>({t:["liso",Qt],mg:["liso",e],pu:t,p:[...Xi(e,t),...qn(e,t),...un(),...ia(),...Wi(e),...Po(-.5,3)]})],["Casaco longo de couro",(e,t)=>({t:["liso",t],mg:["liso",e],pu:kt,p:[...Xi(e,kt),...qn(e,kt,1.45,.16),...un(kt,Rt()),...Wi(e,.55)]})],["Marinheiro",(e,t)=>({t:["liso",Qt],mg:["liso",Qt],pu:e,p:[r(c(1.85,.12,1.12,.05),e,0,.9,0),r(c(1.5,.75,.08,.04),e,0,.55,-.52),r(q(.42,.6,4),t,0,.5,.44,w,w/4),r(c(.3,.18,.14,.05),t,0,.24,.54),...un(e)]})],["Armadura",(e,t)=>({t:["malha",e],mg:["malha",e],p:[r(c(1.5,1.05,.2,.16),Rt(),0,.3,.46),r(c(1.5,1.05,.16,.1),Rt(),0,.3,-.48),r(c(.14,1.05,.24,.05),E(),0,.3,.48),...[-1,1].flatMap(n=>[r(k(.52),Rt(),n*1.17,.72,0),r(c(.7,.12,.8,.05),e,n*1.17,.42,0)]),...un(e,Rt())]})],["Regata",(e,t)=>({t:["liso",e],mg:"pele",fr:(n,i,s)=>{n.strokeStyle=t,n.lineWidth=12,n.strokeRect(6,-20,i-12,s+40),n.beginPath(),n.arc(i/2,-6,54,0,w),n.stroke()},p:un()})],["Camisa de naipes",(e,t)=>({t:["naipe",e,t],mg:["naipe",e,t],p:[...un(It),...Wi(t,.22)]})],["Traje de gala",(e,t)=>({t:["liso",Qt],mg:["liso",e],pu:Qt,p:[...[-1,1].flatMap(n=>[r(c(.56,1.72,.1,.04),e,n*.6,0,.47),r(c(.2,.95,.1,.03),It,n*.4,.36,.52,0,0,n*.2)]),r(c(.24,.2,.14,.06),t,0,.72,.52),...[-1,1].map(n=>r(q(.16,.3,4),t,n*.22,.72,.54,0,0,n*w/2)),...qn(e,null,.5,.04),...Po(0,3,_t(It))]})],["T\xFAnica com faixa",(e,t)=>({t:["liso",e],mg:["liso",e],pu:t,p:[...qn(e,t,.75,.12),r(c(1.8,.42,1.06,.1),t,0,-.62,0),r(c(.34,.95,.1,.05),t,.5,-1.15,.58,.05,0,.08),r(c(.32,1.9,.1,.04),t,-.1,.1,.47,0,0,.62)]})],["Avental da cozinha",(e,t)=>({t:["xad",e,t],mg:["xad",e,t],p:[r(c(1.2,1.2,.08,.05),Qt,0,-.05,.52),r(c(1.3,1,.08,.05),Qt,0,-1.15,.52,.05),r(c(.7,.35,.07,.04),"#e2d2ab",0,-1.05,.58,.05),r(c(1.78,.12,1.04,.04),Qt,0,-.5,0),r(c(.12,.8,.08,.03),"#c9862f",.2,-.8,.62,0,0,.2)]})],["Pele de urso",(e,t)=>({t:["liso",e],mg:["liso",e],p:[...Array.from({length:14},(n,i)=>{let s=i/14*w*2;return r(c(.52,.42,.42,.16),i%2?"#6d4a30":"#805a3b",Math.sin(s)*1,.84+i%3*.05,Math.cos(s)*.52,0,s)}),...un(kt,_t(Qt)),r(c(.12,1.7,.1,.04),kt,0,0,.48,0,0,.7)]})],["Escafandrista",(e,t)=>({t:["liso",e],mg:["liso",e],pu:_t("#b5792f",{metalness:.4,roughness:.4}),p:[r(x(.72,.86,.3,18),_t("#b5792f",{metalness:.4,roughness:.4}),0,.86,0),...[0,1,2,3,4,5].map(n=>r(k(.07,8),E(),Math.sin(n*1.047)*.8,.86,Math.cos(n*1.047)*.8*.9)),r(c(.56,.44,.16,.06),_t("#7c868f",{metalness:.4}),0,.15,.5),r(x(.1,.1,.08),t,-.12,.15,.6,w/2),r(x(.1,.1,.08),E(),.14,.15,.6,w/2),...un(It,Rt())]})],["Manto do assassino",(e,t)=>({t:["liso",e],mg:["liso",e],pu:t,p:[...qn(e,t,1.2,.14),r(c(1.9,.5,1.15,.16),e,0,.78,0),r(c(.22,1.95,.1,.04),t,0,0,.5,0,0,.62),r(c(.22,1.95,.1,.04),t,0,0,.5,0,0,-.62),r(c(1.8,.3,1.05,.06),kt,0,-.68,0),r(c(.34,.34,.12,.05),Rt(),0,-.68,.53,0,0,w/4),...[-.55,.55].map(n=>r(c(.1,.42,.1,.03),Rt(),n,-.75,.55))]})],["Camisa florida",(e,t)=>({t:["flor",e,t],mg:["flor",e,t],curta:1,p:[...Wi(e,.18),r(c(1.72,.16,.98,.05),e,0,-.8,0),...Array.from({length:9},(n,i)=>{let s=(i/8-.5)*2.6;return r(k(.11,8),i%2?"#ef9db2":"#fff6df",Math.sin(s)*.55,.78-Math.cos(s)*.38,.5)})]})],["Escamas de sereia",(e,t)=>({t:["esc",e,t],mg:"pele",p:[r(c(1.8,.22,1.05,.08),E(),0,-.72,0),r(k(.14,10),"#8fe0ee",0,-.72,.55),...[-1,1].map(n=>r(q(.24,.6,4),e,n*1.12,1.02,0,0,0,n*-1)),...Array.from({length:7},(n,i)=>r(k(.08,8),Qt,(i-3)*.17,.72-Math.cos((i-3)*.45)*.16,.51))]})],["Macac\xE3o de estaleiro",(e,t)=>({t:["lis",t,t],mg:["lis",t,t],curta:1,p:[r(c(1.2,.95,.1,.06),e,0,-.1,.49),r(c(1.78,.5,1.04,.08),e,0,-.65,0),...[-1,1].flatMap(n=>[r(c(.2,1,1.06,.04),e,n*.52,.42,0),r(x(.08,.08,.06),E(),n*.48,.28,.56,w/2)]),r(c(.5,.3,.08,.04),kt,0,-.05,.55)]})],["Realeza dos mares",(e,t)=>({t:["liso",Qt],mg:["liso",e],pu:Qt,p:[...Xi(e,E()),...qn(e,E(),1.45,.12),...un(t),...Array.from({length:12},(n,i)=>{let s=i/12*w*2;return r(c(.52,.36,.36,.16),i%3?Qt:"#2b2027",Math.sin(s)*.98,.9,Math.cos(s)*.5,0,s)}),r(x(.2,.2,.08,16),E(),0,.42,.55,w/2),r(k(.1,8),"#c5351f",0,.42,.6)]})],["Casaco pirata cl\xE1ssico",(e,t)=>({t:["liso",Qt],ld:e,mg:["liso",e],fr:(n,i,s)=>{n.fillStyle="#00000018",n.beginPath(),n.moveTo(i*.3,0),n.lineTo(i*.7,0),n.lineTo(i*.5,s*.42),n.fill(),n.strokeStyle="#b9a98a",n.lineWidth=5,n.beginPath(),n.moveTo(i*.3,0),n.lineTo(i*.5,s*.42),n.lineTo(i*.7,0),n.moveTo(i*.5,s*.42),n.lineTo(i*.5,s),n.stroke()},p:[...Xi(e,E()),...qn(e,E(),.85,.16),...Wi(e,.26),...[-1,1].flatMap(n=>[0,1,2].map(i=>r(c(.26,.07,.06,.02),E(),n*.68,.5-i*.36,.54))),r(c(.26,2.05,.1,.04),kt,-.05,.1,.56,0,0,.72),r(c(.42,.42,.08,.04),E(),.14,.3,.62,0,0,.72),r(c(.22,.22,.1,.02),kt,.14,.3,.64,0,0,.72),r(c(1.84,.46,1.08,.12),t,0,-.52,0),...un(),r(c(.34,1.05,.1,.05),t,.52,-1.2,.62,.06,0,.1),r(c(.26,.8,.1,.05),t,.78,-1.05,.58,.06,0,.2),...[-.1,0,.1].map(n=>r(c(.06,.22,.08,.02),E(),.57+n,-1.8,.66))]})],["Casaco do sobrevivente",(e,t)=>({t:["liso",t],ld:e,mg:["liso",e],pu:E(),p:[...Xi(e,E()),...qn(e,E(),1.2,.18),...Wi(e,.42),...ia(),...un(kt),...[-1,1].map(n=>r(c(.12,1.5,.1,.04),Rt(),n*.62,.05,.55,0,0,n*.5)),r(x(.24,.24,.1,8),E(),0,.3,.56,w/2),r(k(.12,8),"#1f8f84",0,.3,.62)]})]],Ts=[["Cal\xE7a",{}],["Bermuda rasgada",{curta:1,rasgo:1}],["Cal\xE7a listrada",{lis:1}],["Cal\xE7a com faixa lateral",{lado:1}],["Saia de babados",{saia:1}],["Cal\xE7a remendada",{rem:1}],["Joelheiras de a\xE7o",{joe:1}],["Perna de pau",{pau:1}],["Saiote de guerra",{kilt:1}]],$n=[["Bota de couro",(e,t)=>[r(c(.86,.62,.92,.1),kt,0,.36,0),r(c(.86,.34,1.16,.12),kt,0,.17,.12)]],["Bota alta com fivela",(e,t)=>[r(c(.88,.85,.94,.1),It,0,.48,0),r(c(1,.2,1.04,.07),kt,0,.9,0),r(c(.88,.34,1.2,.12),It,0,.17,.13),r(c(.92,.13,.98,.04),kt,0,.45,0),r(c(.26,.24,.06,.03),E(),0,.45,.5)]],["Descal\xE7o",(e,t)=>[r(c(.8,.3,1.12,.12),e,0,.15,.13),...[-.26,-.08,.1,.27].map(n=>r(c(.15,.17,.16,.07),e,n,.1,.7))]],["Sapato de fivela",(e,t)=>[r(c(.84,.36,1.18,.14),It,0,.18,.13),r(c(.34,.28,.12,.04),E(),0,.36,.6,-.5)]],["Sand\xE1lia",(e,t)=>[r(c(.8,.24,1.08,.1),e,0,.2,.12),r(c(.86,.1,1.2,.04),"#9c6a3b",0,.05,.13),r(c(.86,.1,.22,.04),kt,0,.3,.4),r(c(.86,.1,.22,.04),kt,0,.34,-.1)]],["Bota de ferro",(e,t)=>[r(c(.92,.7,.98,.08),Rt(),0,.42,0),r(c(.92,.36,1.24,.1),Rt(),0,.18,.14),r(c(.96,.1,1.02,.04),E(),0,.76,0)]],["Bota colorida",(e,t)=>[r(c(.88,.8,.94,.1),t,0,.46,0),r(c(1.02,.24,1.06,.08),Qt,0,.86,0),r(c(.88,.34,1.2,.12),t,0,.17,.13),r(c(.9,.08,1.24,.03),It,0,.04,.13)]],["Bota de cano dobrado",(e,t)=>{let n="#6b3a20";return[r(c(.9,1,.96,.1),n,0,.55,0),r(c(1.08,.4,1.12,.1),"#824a2a",0,1.12,0),r(c(1.1,.07,1.14,.03),kt,0,.94,0),r(c(.92,.38,1.3,.13),n,0,.19,.16),r(c(.94,.1,1.34,.03),kt,0,.05,.16)]}]],Fu=[["Sem cabelo",()=>[]],["Curto",e=>[r(c(1.4,.4,1.32,.14),e,0,.5,-.03),r(c(1.4,.75,.3,.12),e,0,.2,-.54),...[-1,1].map(t=>r(c(.14,.5,.8,.06),e,t*.67,.28,-.2))]],["Longo solto",e=>[r(c(1.42,.42,1.34,.16),e,0,.5,-.03),r(c(1.5,1.7,.42,.18),e,0,-.25,-.58),...[-1,1].map(t=>r(c(.26,1.45,.62,.12),e,t*.7,-.12,-.28))]],["Rabo de cavalo",e=>[r(c(1.4,.42,1.32,.15),e,0,.5,-.03),r(c(1.4,.8,.3,.12),e,0,.18,-.54),r(c(.36,.3,.34,.1),"#c5351f",0,.3,-.82),r(c(.42,1.1,.36,.16),e,0,-.25,-1,.25)]],["Cachos",e=>[...Array.from({length:9},(t,n)=>r(k(.29,8),e,(n%3-1)*.42,.68+(n===4?.08:0),((n/3|0)-1)*.4-.05)),...[.42,.1,-.22].flatMap((t,n)=>Array.from({length:9},(i,s)=>{let a=1.05+(s+n%2*.5)/9*(w*2-2.1);return r(k(.27,8),e,Math.sin(a)*.68,t,Math.cos(a)*.64-.06)})),...[-.42,0,.42].map(t=>r(k(.22,8),e,t,.56,.52))]],["Moicano",e=>[0,1,2,3,4].map(t=>r(c(.26,.62-(t>3)*.15,.34,.08),e,0,.72-(t>2)*(t-2)*.18,.5-t*.3,-.25*t+.35)).concat([r(c(1.36,.5,1.22,.1),_t(e.color?`#${e.color.getHexString()}`:"#000",{transparent:!0,opacity:.35}),0,.38,-.02)])],["Tran\xE7as duplas",e=>[r(c(1.42,.42,1.34,.16),e,0,.5,-.03),r(c(1.4,.7,.3,.12),e,0,.18,-.54),...[-1,1].flatMap(t=>[0,1,2,3].map(n=>r(c(.34-n*.03,.36,.34-n*.03,.14),e,t*.78,.05-n*.32,-.05+n*.03)).concat(r(c(.24,.12,.24,.05),E(),t*.78,-1.1,.05)))]],["Dreads",e=>[r(c(1.42,.42,1.34,.16),e,0,.5,-.03),...Array.from({length:15},(t,n)=>{let i=.75+n/14*(w*2-1.5);return r(c(.2,1.15+n%3*.2,.2,.09),n%5===2?E().clone():e,Math.sin(i)*.72,-.1-n%3*.08,Math.cos(i)*.66,0,0,Math.sin(i)*.1)})]],["Black power",e=>[r(k(1.02,14),e,0,.52,-.3)]],["Franja lateral",e=>[r(c(1.42,.42,1.34,.16),e,0,.52,-.03),r(c(.95,.34,.2,.1),e,-.24,.4,.6,0,0,.28),r(c(1.44,1,.34,.14),e,0,.08,-.54),...[-1,1].map(t=>r(c(.18,.85,.74,.08),e,t*.69,.1,-.2))]],["Coque de samurai",e=>[r(c(1.4,.36,1.3,.14),e,0,.5,-.04),r(c(1.4,.6,.26,.1),e,0,.26,-.54),r(k(.3),e,0,.86,-.35),r(c(.36,.12,.36,.05),"#c5351f",0,.7,-.35)]],["Espetado",e=>Array.from({length:16},(t,n)=>{let i=n*2.4,s=n<5?.28:.56;return r(q(.26,.62,5),e,Math.sin(i)*s,.72-(n>10?.2:0),Math.cos(i)*s-.12,Math.cos(i)*.75-.15,0,-Math.sin(i)*.75)}).concat(r(c(1.38,.4,1.28,.14),e,0,.44,-.04))],["Cachos longos",e=>[r(c(1.42,.4,1.34,.18),e,0,.5,-.04),...Array.from({length:8},(t,n)=>{let i=n/8*w*2;return r(k(.26,8),e,Math.sin(i)*.44,.72,Math.cos(i)*.4-.05)}),...[.35,.02,-.31,-.64,-.97].flatMap((t,n)=>Array.from({length:9},(i,s)=>{let a=1.12+(s+n%2*.5)/9*(w*2-2.24)+(n%2?0:.06),o=.7+n*.05;return r(k(.27-(n>3)*.04,8),e,Math.sin(a)*o,t,Math.cos(a)*(o-.06)-.08)})),...[-1,1].map(t=>r(k(.2,8),e,t*.56,.5,.5))]]],Ou=[["Sem barba",()=>[]],["Cavanhaque",e=>[r(c(.4,.34,.16,.07),e,0,-.55,.6)]],["Bigode",e=>[-1,1].map(t=>r(c(.36,.13,.12,.05),e,t*.18,-.2,.64,0,0,t*-.22))],["Bigode curvado e cavanhaque",e=>[...[-1,1].flatMap(t=>[r(c(.36,.11,.12,.05),e,t*.18,-.2,.64,0,0,t*-.16),r(c(.2,.09,.1,.04),e,t*.42,-.17,.62,0,0,t*.9)]),r(q(.17,.42,6),e,0,-.62,.6,w)]],["Barba cheia",e=>[r(c(1.36,.55,.5,.16),e,0,-.52,.42),r(c(.9,.42,.4,.16),e,0,-.84,.42),...[-1,1].map(t=>r(c(.36,.13,.14,.05),e,t*.18,-.2,.66,0,0,t*-.2)),...[-1,1].map(t=>r(c(.14,.6,.4,.06),e,t*.66,-.22,.2))]],["Barba tran\xE7ada",e=>[r(c(1.36,.5,.5,.16),e,0,-.54,.42),...[-1,1].map(t=>r(c(.36,.13,.14,.05),e,t*.18,-.2,.66,0,0,t*-.2)),...[-.34,0,.34].flatMap(t=>[r(c(.24,.6,.24,.1),e,t,-1,.52),r(c(.22,.1,.24,.04),E(),t,-1.24,.54)])]],["Barba de polvo",e=>[r(c(1.36,.46,.5,.16),e,0,-.52,.42),...[-.5,-.25,0,.25,.5].map((t,n)=>dt(at(r(x(.12,.09,.5,8),e,0,-.2,0),r(x(.09,.03,.45,8),e,0,-.62,.09,-.45)),t,-.7,.5,0,0,t*.5))]],["Por fazer",e=>[r(c(1.33,.5,1,.12),_t(e.color?`#${e.color.getHexString()}`:"#000",{transparent:!0,opacity:.38}),0,-.38,.13)]],["Barba curta desenhada",e=>[r(c(1.33,.3,.66,.14),e,0,-.52,.3),r(c(.44,.2,.12,.05),e,0,-.44,.6),...[-1,1].flatMap(t=>[r(c(.1,.6,.4,.05),e,t*.63,-.16,.28),r(c(.34,.12,.1,.05),e,t*.17,-.13,.645,0,0,t*-.14),r(c(.08,.3,.08,.03),e,t*.38,-.28,.61)])]]],wu=(e,t,n)=>{e.fillStyle=e.strokeStyle="#1b0f0c",e.lineCap="round",e.lineWidth=9;let i=(o,l)=>{e.beginPath(),e.ellipse(n,118,o,l,0,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(n+4,111,4.5,0,7),e.fill(),e.fillStyle="#1b0f0c"},s=n<128?1:-1,a=(...o)=>{e.beginPath(),e.moveTo(o[0],o[1]);for(let l=2;l<o.length;l+=2)e.lineTo(o[l],o[l+1]);e.stroke()};[()=>{i(12,16),a(n-16,86,n+16,86)},()=>{e.beginPath(),e.arc(n,124,15,w*1.05,w*1.95),e.stroke()},()=>{i(12,14),a(n-20*s,84,n+16*s,98)},()=>{e.fillStyle="#fff",e.beginPath(),e.arc(n,116,22,0,7),e.fill(),e.fillStyle="#1b0f0c",e.beginPath(),e.arc(n,118,11,0,7),e.fill(),a(n-18,76,n+18,76)},()=>{a(n-15,118,n+15,118),a(n-16,92,n+16,92)},()=>{i(13,17),a(n-22*s,104,n-30*s,96),a(n-20*s,110,n-32*s,107),a(n-14,84,n+14,82)},()=>{e.fillStyle="#fff",e.beginPath(),e.ellipse(n,116,19,14,0,0,7),e.fill(),e.fillStyle="#1f8f84",e.beginPath(),e.arc(n,116,11,0,7),e.fill(),e.fillStyle="#1b0f0c",e.beginPath(),e.arc(n,116,5,0,7),e.fill(),a(n-20,92,n+18,90)},()=>{e.fillStyle="#ffcf5c",e.shadowColor="#ffcf5c",e.shadowBlur=18,e.beginPath(),e.ellipse(n,116,16,10,s*.25,0,7),e.fill(),e.shadowBlur=0,a(n-20*s,92,n+18*s,104)},()=>{e.beginPath(),e.ellipse(n,118,13,18,0,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(n+5,110,5.5,0,7),e.fill(),e.lineWidth=12,e.beginPath(),e.moveTo(n-23*s,84),e.quadraticCurveTo(n+2*s,74,n+21*s,90),e.stroke()}][t]()},Og=["Atento","Sorridente","Bravo","Espantado","Sereno","C\xEDlios longos","Verde-mar","Amaldi\xE7oado","Confiante"].map(e=>[e]),zg=(e,t)=>{e.strokeStyle="#1b0f0c",e.lineWidth=8,e.lineCap="round";let n=(i,s,a,o,l)=>{e.beginPath(),e.arc(i,s,a,o,l),e.stroke()};[()=>n(128,158,28,.35,w-.35),()=>{e.beginPath(),e.moveTo(106,178),e.lineTo(150,178),e.stroke()},()=>{e.fillStyle="#5a1512",e.beginPath(),e.moveTo(94,166),e.lineTo(162,166),e.quadraticCurveTo(156,206,128,206),e.quadraticCurveTo(100,206,94,166),e.fill(),e.fillStyle="#fff",e.fillRect(102,166,52,11),e.fillStyle="#f2b632",e.fillRect(132,166,12,11)},()=>{e.beginPath(),e.moveTo(104,180),e.quadraticCurveTo(136,190,156,166),e.stroke()},()=>n(128,204,24,w+.4,-.4),()=>{e.fillStyle="#fff",e.strokeRect(98,166,60,20),e.fillRect(98,166,60,20),e.lineWidth=4;for(let i=1;i<5;i++)e.beginPath(),e.moveTo(98+i*12,166),e.lineTo(98+i*12,186),e.stroke()},()=>{e.fillStyle="#5a1512",e.beginPath(),e.ellipse(128,182,13,17,0,0,7),e.fill()},()=>{n(128,152,28,.45,w-.45),e.fillStyle="#d6455a",e.beginPath(),e.ellipse(142,186,10,13,.2,0,7),e.fill()},()=>{e.fillStyle="#fff",e.lineWidth=6,e.beginPath(),e.moveTo(94,164),e.quadraticCurveTo(128,176,162,164),e.quadraticCurveTo(156,200,128,200),e.quadraticCurveTo(100,200,94,164),e.closePath(),e.fill(),e.stroke()}][t]()},kg=["Sorriso","Reta","Gargalhada com dente de ouro","De canto","Emburrada","Dentes cerrados","Espanto","L\xEDngua de fora","Sorris\xE3o"].map(e=>[e]),zu=[["Nada",()=>[]],["Tapa-olho",()=>[r(c(.4,.42,.08,.1),It,-.28,.08,.64),r(c(1.36,.08,1.26,.03),It,0,.27,0,0,0,-.18)]],["Cicatriz",()=>[r(c(.05,.62,.04,.02),"#b0402f",.3,.05,.62,0,0,.18),...[-.14,.02,.18].map(e=>r(c(.2,.04,.04,.02),"#b0402f",.3-e*.18,.05+e,.63,0,0,.18))]],["\xD3culos redondos",()=>[-1,1].map(e=>r(pt(.22,.035),E(),e*.28,.07,.66)).concat(r(c(.16,.05,.05,.02),E(),0,.1,.66))],["Mon\xF3culo",()=>[r(pt(.23,.04),E(),.28,.07,.66),r(c(.03,.6,.03,.01),E(),.5,-.25,.64)]],["Pintura de guerra",()=>[-1,1].flatMap(e=>[0,1].map(t=>r(c(.32,.07,.04,.02),t?"#efe4cb":"#c5351f",e*.42,-.12-t*.12,.61,0,0,e*.15)))],["M\xE1scara de caveira",()=>[r(c(1.1,.52,.14,.12),Qt,0,-.32,.6),...[-3,-2,-1,0,1,2,3].map(e=>r(c(.04,.24,.05,.01),It,e*.13,-.34,.67)),r(q(.1,.16,3),It,0,-.08,.66)]],["Len\xE7o no rosto",()=>[r(c(1.38,.5,1.28,.1),"#7d1c0e",0,-.36,.02),r(q(.5,.6,4),"#7d1c0e",0,-.72,.32,w,w/4)]],["Argola de ouro",()=>[-1,1].map(e=>r(pt(.13,.035),E(),e*.72,-.26,.05,0,w/2))],["\xD3culos escuros",()=>[...[-1,1].map(e=>r(c(.46,.28,.08,.06),It,e*.28,.07,.64)),r(c(1.38,.07,1.2,.02),It,0,.17,.06)]],["Olho de vidro com engrenagem",()=>[r(x(.26,.26,.12,8),_t("#b5792f",{metalness:.4,roughness:.4}),-.28,.07,.64,w/2),r(x(.17,.17,.14,14),_t("#8fe0ee",{emissive:"#2476a0"}),-.28,.07,.66,w/2),r(c(1.36,.1,1.26,.03),kt,0,.2,0,0,0,-.1)]],["\xD3culos de arma\xE7\xE3o preta",()=>[...[-1,1].flatMap(e=>[r(c(.46,.07,.07,.03),It,e*.3,.25,.67),r(c(.42,.06,.07,.03),It,e*.3,-.09,.67),...[-1,1].map(t=>r(c(.06,.36,.07,.03),It,e*.3+t*.215,.08,.67)),r(c(.05,.07,.8,.02),It,e*.66,.2,.28)]),r(c(.16,.07,.07,.03),It,0,.14,.67)]],["Mon\xF3culo de rubi",()=>[r(pt(.25,.05),E(),.28,.08,.67),r(x(.21,.21,.03,18),_t("#ff3b4e",{transparent:!0,opacity:.42,roughness:.1}),.28,.08,.67,w/2),r(c(.04,.65,.04,.01),E(),.55,-.25,.62),r(k(.08,8),"#c5351f",.55,-.6,.62)]]];var gs=(e,t,n,i)=>De("plk"+e,.1,s=>{s.moveTo(-t,.1),s.quadraticCurveTo(-t*.55,n*.45,-t*.3,n*.95),s.quadraticCurveTo(0,n*1.12,t*.3,n*.95),s.quadraticCurveTo(t*.55,n*.45,t,.1),s.lineTo(t*.92,-.06),s.quadraticCurveTo(0,-.16,-t*.92,-.06)},.03),ea=(e,t)=>{let n=[];return[0,1,2].forEach(i=>{let s=i*w*2/3,a=at(r(gs("t",1.24,.72),t,0,0,-.035),r(de("plk2",()=>{let o=gs("t",1.24,.72).clone();return o.scale(.94,.9,1.25),o}),e,0,0,-.03));n.push(dt(a,Math.sin(s)*.66,.56,Math.cos(s)*.66-.05,.14*Math.cos(s)*0,s,0))}),[...n,r(x(.7,.74,.5,16),e,0,.72,-.05),r(k(.7),e,0,.9,-.05)]},ys=(e=.8,t=.8,n=E())=>dt(at(r(De("esp",.05,i=>{i.moveTo(0,.26),i.bezierCurveTo(.36,-.02,.2,-.24,.04,-.12),i.lineTo(.1,-.26),i.lineTo(-.1,-.26),i.lineTo(-.04,-.12),i.bezierCurveTo(-.2,-.24,-.36,-.02,0,.26)}),n)),0,t,e),_s=(e,t,n=1)=>dt(at(r(c(.34,.28,.1,.08),Qt,0,.05,0),r(c(.2,.14,.1,.04),Qt,0,-.12,0),r(k(.05,6),It,-.08,.05,.06),r(k(.05,6),It,.08,.05,.06)),0,t,e,0,0,0,n),qi=[["Nada",()=>[]],["Len\xE7o amarrado",e=>[r(de("lenco",()=>new ds(1.52,.52,1.46,5,.24)),e,0,.55,0),r(c(1.55,.1,1.49,.05),e,0,.36,0),r(c(.24,.22,.22,.08),e,.62,.42,-.6),r(c(.2,.62,.1,.05),e,.74,.05,-.72,.25,0,.25),r(c(.2,.5,.1,.05),e,.55,.1,-.78,.3,0,-.15)]],["Tric\xF3rnio",e=>[...ea(e,E())]],["Tric\xF3rnio com espada de ouro e len\xE7o",e=>[...ea(e,E()),ys(.77,.88),r(c(1.44,.22,1.36,.1),"#c5351f",0,.42,0),r(c(.22,.75,.1,.05),"#c5351f",.78,0,-.45,.15,0,.3)]],["Tric\xF3rnio com penas",e=>[...ea(e,Qt),...[0,1,2].map(t=>r(c(.16,.95,.34,.08),["#c5351f","#e8b12e","#1f8f84"][t],.62+t*.1,1.25-t*.05,-.1-t*.16,-.35-t*.15,0,-.35-t*.12))]],["Bic\xF3rnio com caveira",e=>[dt(at(r(gs("b",1.5,1.05),E(),0,0,-.03),r(de("plkb",()=>{let t=gs("b",1.5,1.05).clone();return t.scale(.95,.92,1.3),t}),e,0,0,-.03)),0,.56,.5,-.08),dt(at(r(gs("b",1.5,1.05),e)),0,.56,-.55,.08),r(c(1.5,.5,1.1,.2),e,0,.78,-.02),_s(.68,.98,1.35)]],["Cartola",e=>[r(x(.95,.95,.09,20),e,0,.6,0),r(x(.68,.62,.95,20),e,0,1.08,0),r(x(.67,.66,.18,20),"#c5351f",0,.74,0),dt(at(r(c(.3,.42,.03,.02),Qt),ys(0,0,_t(It))),.42,.98,.52,0,.6,-.15,.8)]],["Gorro de marujo",e=>[r(x(.74,.76,.3,18),e,0,.62,0),r(x(.72,.74,.16,18),e,0,.84,0),r(x(.77,.77,.09,18),"#2d4394",0,.56,0)]],["Chap\xE9u de aba larga",e=>[r(x(1.25,1.3,.09,22),e,0,.58,0),r(x(.52,.7,.62,16),e,0,.9,0),r(x(.71,.73,.16,16),It,0,.7,0),r(c(.12,.5,.24,.05),Qt,.72,.98,0,-.3,0,-.3)]],["Coroa",e=>[r(x(.74,.72,.34,18),E(),0,.68,0),...Array.from({length:8},(t,n)=>r(q(.17,.42,4),E(),Math.sin(n*w/4)*.66,1,Math.cos(n*w/4)*.66)),...Array.from({length:8},(t,n)=>r(k(.08,8),n%2?"#c5351f":"#2476a0",Math.sin(n*w/4)*.75,.68,Math.cos(n*w/4)*.75)),r(k(.6),e,0,.72,0)]],["Capacete com chifres",e=>[r(x(.74,.77,.3,16),Rt(),0,.56,0),r(k(.75),Rt(),0,.68,0),r(c(.18,.55,.1,.04),e,0,.34,.72),...[-1,1].flatMap(t=>[r(x(.13,.2,.45,8),Qt,t*.88,.82,0,0,0,t*-1.2),r(q(.13,.6,8),Qt,t*1.18,1.16,0,0,0,t*-.25)])]],["Capuz",e=>[r(c(1.52,.42,1.5,.18),e,0,.62,-.08),r(c(1.52,1.45,.3,.14),e,0,-.02,-.68),...[-1,1].map(t=>r(c(.18,1.4,1.3,.08),e,t*.76,0,-.08)),r(c(1.4,.2,.2,.08),e,0,.58,.66),r(q(.42,.6,4),e,0,.7,-.82,-1.9,w/4)]],["Tubar\xE3o",e=>[r(c(1.6,.6,1.6,.24),e,0,.66,.06),r(c(1.56,1.2,.3,.14),e,0,.1,-.66),r(q(.34,.75,4),e,0,1.2,-.1,-.3),...[-3,-2,-1,0,1,2,3].map(t=>r(q(.09,.2,4),"#fff",t*.2,.32,.8,w)),...[-1,1].map(t=>r(k(.1,8),It,t*.8,.72,.42))]],["Chap\xE9u da cozinha",e=>[r(x(.72,.7,.44,18),Qt,0,.7,0),...[0,1,2,3,4,5].map(t=>r(k(.42,10),"#fff6df",Math.sin(t*1.05)*.42,1.08,Math.cos(t*1.05)*.42)),r(x(.73,.72,.1,18),e,0,.54,0)]],["Polvo na cabe\xE7a",e=>[r(k(.72,14),e,0,.98,-.05),...Array.from({length:8},(t,n)=>{let i=n*w/4+.39;return dt(at(r(x(.14,.11,.5,8),e,0,-.1,0,0,0,0),r(x(.1,.04,.4,8),e,0,-.44,.1,-.7)),Math.sin(i)*.74,.52,Math.cos(i)*.72,0,i)}),...[-1,1].flatMap(t=>[r(k(.14,8),"#fff",t*.25,1.05,.62),r(k(.07,8),It,t*.25,1.05,.74)])]],["Viseira de crupi\xEA",e=>[r(x(.72,.72,.2,18),e,0,.46,0),r(x(.95,1.05,.05,20),_t("#3a8a4a",{transparent:!0,opacity:.75}),0,.42,.42)]],["Capacete de escafandro",e=>{let t=_t("#b5792f",{metalness:.45,roughness:.35});return[r(de("escaf",()=>new Mi(1.02,24,16,0,w*2,.74).rotateX(w/2)),new sn({color:"#b5792f",metalness:.45,roughness:.35,side:tn}),0,.02,0),r(pt(.7,.1),t,0,.02,.74),...[-1,1].map(n=>r(x(.3,.3,.14,14),t,n*.98,.05,0,0,0,w/2)),r(x(.14,.18,.3,10),t,0,1.08,0)]}],["Navio na garrafa",e=>[r(c(1.44,.24,1.36,.1),e,0,.5,0),r(x(.42,.42,1.2,16),_t("#bfe6ea",{transparent:!0,opacity:.35,roughness:.1}),0,1.06,0,0,0,w/2),r(x(.16,.2,.36,10),_t("#bfe6ea",{transparent:!0,opacity:.45}),.75,1.06,0,0,0,w/2),r(x(.17,.17,.18,10),"#9c6a3b",.98,1.06,0,0,0,w/2),r(c(.6,.14,.22,.06),Ot,-.05,.88,0),r(c(.03,.4,.03,.01),kt,-.05,1.1,0),r(c(.32,.26,.03,.02),Qt,-.05,1.14,.02)]],["Len\xE7o da caveira",e=>[r(de("lenco",()=>new ds(1.52,.52,1.46,5,.24)),e,0,.55,0),r(c(1.55,.1,1.49,.05),E(),0,.36,0),_s(.76,.58,1.15),r(c(.22,.7,.1,.05),e,.72,.02,-.66,.25,0,.25)]],["Chap\xE9u do Capit\xE3o",e=>[...ea(e,E()),_s(.8,.92,1.2),r(c(1.46,.16,1.38,.07),E(),0,.4,0),...[0,1,2,3].map(t=>r(c(.2,1.25-t*.12,.38,.09),t%2?E():"#fff6df",.66+t*.1,1.32-t*.07,-.08-t*.17,-.4-t*.16,0,-.32-t*.13))]]],_f=(e,t)=>[r(c(1.9,.24,1.1,.1),e,0,.88,0),dt(at(r(c(2,2.7,.12,.05),e,0,-1.3,0),t||[]),0,.95,-.6,.13)],As=[["Nada",()=>[]],["Capa",e=>_f(e,[r(c(2.02,.12,.14,.04),E(),0,-2.62,0)])],["Capa rasgada",e=>[r(c(1.9,.24,1.1,.1),e,0,.88,0),dt(at([-4,-3,-2,-1,0,1,2,3,4].map(t=>r(c(.24,[1.9,2.5,2.1,2.8,2.3,2.7,2,2.6,1.8][t+4],.1,.03),e,t*.22,-[1.9,2.5,2.1,2.8,2.3,2.7,2,2.6,1.8][t+4]/2,0))),0,.95,-.6,.13)]],["Capa da caveira",e=>_f(e,[dt(_s(0,0,3),0,-1.25,-.1,0,w,0,3)])],["Mochila de mapas",e=>[r(c(1.2,1.25,.6,.14),kt,0,.05,-.8),r(c(1.26,.42,.68,.1),e,0,.55,-.8),r(c(.2,.24,.08,.03),E(),0,.36,-1.14),...[-.3,.05,.35].map((t,n)=>r(x(.12,.12,1.1,10),"#ead6a3",t,1.15,-.8,0,0,(n-1)*.16)),...[-1,1].map(t=>r(c(.18,1.2,.1,.04),kt,t*.52,.32,.5))]],["Barril",e=>[r(x(.58,.58,1.4,16),Ot,0,.1,-1.05),r(x(.66,.66,.7,16),Ot,0,.1,-1.05),...[-.42,.42].map(t=>r(x(.64,.64,.12,16),Rt(),0,.1+t,-1.05)),r(x(.08,.08,.3,8),E(),0,-.1,-1.75,w/2)]],["Ba\xFA do tesouro",e=>[r(c(1.5,.7,.8,.06),Ot,0,-.1,-.9),r(x(.4,.4,1.5,14),Ot,0,.25,-.9,0,0,w/2),r(c(.2,1,.86,.04),E(),-.5,.02,-.9),r(c(.2,1,.86,.04),E(),.5,.02,-.9),r(c(.28,.3,.1,.04),E(),0,.15,-1.34)]],["Espadas cruzadas",e=>[-1,1].map(t=>dt(at(r(c(.2,2.3,.06,.03),Rt(),0,-.1,0),r(c(.62,.12,.16,.04),E(),0,1.1,0),r(c(.16,.42,.16,.06),e,0,1.36,0)),t*.1,.2,-.6-(t>0)*.08,0,0,t*.75))],["Asas de arraia",e=>[-1,1].map(t=>dt(at(r(De("arr",.1,n=>{n.moveTo(0,.6),n.quadraticCurveTo(1.2,1.4,2.3,1.2),n.quadraticCurveTo(1.5,.3,1.3,-.6),n.quadraticCurveTo(.7,-.2,0,-.8)}),e)),t*.2,.2,-.62,0,t>0?-.35:w+.35,0)).concat(r(x(.07,.02,2,8),e,0,-1.3,-.75,.2))],["Casco de tartaruga",e=>[dt(at(r(k(.95,12),e)),0,0,-.5,0,0,0),r(c(1.9,1.95,.18,.3),"#c9a25a",0,0,-.56),...[[0,.1],[0,.75],[0,-.6],[.6,.3],[-.6,.3],[.55,-.35],[-.55,-.35]].map(([t,n])=>r(x(.24,.24,.1,6),"#2c5a36",t,n,-.55-Math.sqrt(Math.max(0,.9-t*t-n*n))*.98,w/2))]],["Canh\xE3o",e=>[r(x(.3,.4,1.9,14),_t("#33343c",{metalness:.4,roughness:.4}),0,.35,-.95,0,0,.9),r(x(.38,.38,.16,14),E(),.72,.92,-.95,0,0,.9),r(c(1.4,.16,.2,.04),kt,0,.2,-.6)]],["Bandeira",e=>[r(x(.06,.06,3.8,8),Ot,.45,1.1,-.62),r(c(1.5,1,.06,.03),e,1.24,2.4,-.62),dt(_s(0,0,1.6),1.24,2.4,-.58,0,0,0,1.6)]],["Capa do veterano",e=>[r(c(2,.3,1.16,.12),E(),0,.88,0),dt(at(r(c(2.1,2.75,.12,.05),e,0,-1.32,0),r(c(2.14,.2,.15,.05),E(),0,-2.62,0),...[-1,1].map(t=>r(c(.12,2.6,.15,.04),E(),t*1,-1.3,0)),dt(ys(0,0),0,-1.25,-.1,0,w,0,2.6)),0,.95,-.6,.13)]],["Livro dos estudos",e=>[r(c(1.4,1.7,.5,.08),e,0,.05,-.8),r(c(1.28,1.6,.36,.04),"#f1e3bd",.08,.05,-.8),r(c(.16,1.74,.54,.04),E(),-.62,.05,-.8),r(pt(.32,.05),E(),0,.05,-1.08),...[0,1].map(t=>r(c(.1,.9,.06,.02),E(),0,.05,-1.08,0,0,t*w/2)),...[-1,1].map(t=>r(c(.16,1.5,.1,.04),kt,t*.5,.2,.5))]]],Es=[["Nada",()=>[]],["Sabre",e=>[r(c(.16,1.7,.06,.03),Rt(),0,1.05,0),r(c(.16,.5,.06,.03),Rt(),-.07,2,0,0,0,.3),r(c(.55,.12,.3,.05),E(),0,.22,0),r(pt(.25,.04,w),E(),0,0,0,0,0,-w/2),r(c(.15,.45,.15,.05),e,0,0,0)]],["Gancho",e=>[r(x(.24,.36,.42,12),kt,0,.08,0),r(pt(.32,.075,w*1.35),Rt(),.12,.62,0,0,0,-.9)]],["Luneta",e=>[r(x(.13,.13,.6,12),e,0,.3,0),r(x(.18,.18,.6,12),E(),0,.85,0),r(x(.22,.22,.2,12),It,0,1.2,0)]],["Lanterna",e=>[r(c(.5,.62,.5,.08),_t("#ffe08a",{emissive:"#ffb52e",emissiveIntensity:1.1}),0,-.62,0),r(c(.62,.12,.62,.04),e,0,-.28,0),r(c(.62,.12,.62,.04),e,0,-.96,0),r(pt(.2,.04),e,0,-.1,0)]],["Par de ases",e=>[0,1].map(t=>dt(at(r(c(.62,.88,.04,.02),"#fffaf0"),dt(ys(.03,0,_t(t?"#c5351f":It)),0,0,.03,0,0,t?w:0,.9)),-.2+t*.36,.62,t*.06,0,0,.22-t*.42))],["Ficha gigante",e=>[r(x(.62,.62,.18,24),e,0,.7,0,w/2),...Array.from({length:8},(t,n)=>r(c(.2,.14,.2,.02),"#fffaf0",Math.sin(n*w/4)*.56,.7+Math.cos(n*w/4)*.56,0,0,0,-n*w/4)),ys(.1,.7)]],["Machado",e=>[r(x(.07,.07,2.1,8),Ot,0,.55,0),r(De("mach",.1,t=>{t.moveTo(0,.34),t.quadraticCurveTo(.4,.3,.75,.62),t.quadraticCurveTo(.98,0,.75,-.62),t.quadraticCurveTo(.4,-.3,0,-.34)}),Rt(),.02,1.25,-.05)]],["Adagas",e=>[r(c(.13,.85,.06,.03),Rt(),0,.62,0),r(q(.09,.25,4),Rt(),0,1.16,0),r(c(.42,.09,.16,.04),e,0,.2,0),r(c(.13,.36,.13,.05),kt,0,0,0)],e=>[r(c(.13,.85,.06,.03),Rt(),0,.62,0),r(q(.09,.25,4),Rt(),0,1.16,0),r(c(.42,.09,.16,.04),e,0,.2,0),r(c(.13,.36,.13,.05),kt,0,0,0)]],["Leme",e=>[r(pt(.7,.09),Ot,0,.95,0),r(x(.18,.18,.16,12),E(),0,.95,0,w/2),...[0,1,2,3].map(t=>r(x(.055,.055,2.1,8),Ot,0,.95,0,0,0,t*w/4))]],["Mapa",e=>[r(c(1.05,.8,.04,.02),"#ead6a3",.1,.5,0),r(x(.08,.08,.84,8),"#c9a25a",-.42,.5,0),r(x(.08,.08,.84,8),"#c9a25a",.62,.5,0),...[0,1,2].map(t=>r(c(.12,.05,.05,.01),"#8a5530",-.2+t*.18,.35+t*.12,.01,0,0,.5)),r(c(.2,.05,.05,.01),"#c5351f",.38,.7,.01,0,0,.78),r(c(.2,.05,.05,.01),"#c5351f",.38,.7,.01,0,0,-.78)]],["\xC2ncora",e=>{let t=_t("#4a5360",{metalness:.45,roughness:.4});return[r(x(.09,.09,1.8,10),t,0,.5,0),r(pt(.18,.06),t,0,1.55,0),r(c(.8,.13,.13,.04),t,0,1.18,0),r(pt(.68,.09,w),t,0,.28,0,0,0,w),...[-1,1].map(n=>r(q(.2,.36,4),t,n*.7,.38,0))]}],["Peixe fresco",e=>[r(k(.34,10),"#7fb2c4",0,.85,0),r(q(.32,1,8),"#7fb2c4",0,.32,0,w),r(q(.3,.4,4),"#5d93a8",0,-.12,0),r(k(.06,6),It,.2,1,.22),r(c(.08,.4,.3,.03),"#e2742a",-.32,.75,0,0,0,.4)]],["Caneca",e=>[r(x(.3,.28,.66,14),Ot,0,.3,0),r(x(.32,.32,.09,14),Rt(),0,.5,0),r(pt(.18,.05),Ot,.36,.28,0),...[0,1,2,3].map(t=>r(k(.17,8),"#fffaf0",Math.sin(t*1.6)*.14,.67,Math.cos(t*1.6)*.14))]],["Tridente",e=>[r(x(.06,.06,2.8,8),E(),0,.6,0),r(c(.86,.1,.12,.04),E(),0,1.7,0),...[-.38,0,.38].map(t=>r(q(.1,.72,6),E(),t,2.05,0))]],["Ala\xFAde",e=>[dt(at(r(k(.48,12),"#c9862f")),0,.2,0),r(x(.2,.2,.04,14),It,0,.25,.46,w/2),r(c(.16,1.3,.12,.04),kt,0,1.2,.1),r(c(.3,.32,.12,.04),e,0,1.95,.05,-.4)]],["Cimitarra",e=>[r(De("cimi",.05,t=>{t.moveTo(-.12,.2),t.quadraticCurveTo(-.2,1.2,.22,2.35),t.quadraticCurveTo(.5,1.5,.3,.9),t.quadraticCurveTo(.2,.5,.16,.2)},.015),Rt(),0,0,-.02),r(c(.62,.13,.3,.05),E(),0,.2,0),r(pt(.27,.05,w),E(),.02,-.06,0,0,0,-w/2),r(c(.17,.5,.17,.05),e,0,-.06,0),r(k(.13,8),E(),0,-.36,0)]],["B\xFAssola de ouro",e=>[r(x(.55,.55,.2,24),E(),0,.62,0,w/2),r(x(.45,.45,.22,24),Qt,0,.62,.01,w/2),r(q(.09,.36,4),"#c5351f",0,.79,.14),r(q(.09,.36,4),It,0,.45,.14,0,0,w),r(x(.06,.06,.06,10),E(),0,.62,.15,w/2),r(pt(.13,.04),E(),0,1.26,0)]]],Hi=(e,t,n,i=.08)=>[-1,1].flatMap(s=>[r(k(i*1.5,8),"#fff",s*e,t,n),r(k(i,8),It,s*e,t,n+i*1)]),Zn=[["Nenhum",()=>null],["Papagaio",e=>["o",at(r(c(.42,.62,.42,.18),e,0,.32,0),r(c(.42,.4,.42,.16),e,0,.78,.02),r(q(.13,.26,6),"#e8b12e",0,.74,.3,1.9),...Hi(.15,.84,.17,.05),...[-1,1].map(t=>r(c(.1,.5,.34,.05),"#2476a0",t*.25,.34,-.04,.2)),r(c(.2,.6,.1,.04),"#c5351f",0,-.05,-.25,.35))]],["Macaco",e=>["o",at(r(c(.46,.5,.4,.16),"#6b3a1c",0,.25,0),r(c(.56,.46,.46,.18),"#6b3a1c",0,.7,.02),r(c(.4,.3,.1,.08),"#e3ab78",0,.66,.24),...Hi(.1,.74,.28,.035),...[-1,1].map(t=>r(k(.13,8),"#e3ab78",t*.32,.74,0)),r(c(.58,.14,.5,.06),e,0,.9,0),r(pt(.28,.05,w*1.3),"#6b3a1c",0,.2,-.38,0,w/2))]],["Caranguejo",e=>["c",at(r(k(.42,12),e,0,.36,0),...[-1,1].flatMap(t=>[r(x(.03,.03,.3,6),e,t*.15,.76,.15),r(k(.08,8),It,t*.15,.93,.15),r(c(.12,.4,.12,.05),e,t*.5,.45,.25,0,0,t*-.8),r(k(.2,8),e,t*.72,.66,.3),r(q(.12,.3,4),e,t*.72,.9,.3),...[-.2,0,.2].map(n=>r(c(.36,.07,.07,.02),e,t*.5,.16,n,0,0,t*-.6))]))]],["Polvo",e=>["c",at(r(k(.46,12),e,0,.72,0),...Hi(.17,.74,.38,.06),...Array.from({length:8},(t,n)=>r(x(.12,.05,.55,8),e,Math.sin(n*w/4)*.38,.22,Math.cos(n*w/4)*.38,Math.cos(n*w/4)*-.8,0,Math.sin(n*w/4)*.8)))]],["Gato do por\xE3o",e=>["c",at(r(c(.5,.48,.85,.16),e,0,.45,-.1),r(c(.56,.5,.5,.16),e,0,.85,.4),...[-1,1].flatMap(t=>[r(q(.13,.26,4),e,t*.18,1.18,.4),...[-.35,.2].map(n=>r(c(.15,.3,.15,.05),e,t*.15,.14,n))]),...Hi(.13,.9,.62,.045),r(x(.06,.05,.7,8),e,0,.85,-.55,-.4),r(c(.12,.08,.06,.03),"#ef9db2",0,.78,.66))]],["Fantasminha",e=>["v",at(r(k(.45,12),_t("#dff6ff",{transparent:!0,opacity:.82,emissive:"#6fb8d6",emissiveIntensity:.35}),0,.6,0),r(x(.45,.38,.55,12),_t("#dff6ff",{transparent:!0,opacity:.82,emissive:"#6fb8d6",emissiveIntensity:.35}),0,.3,0),...[-1,1].map(t=>r(k(.09,8),It,t*.16,.62,.4)),r(k(.07,8),It,0,.44,.42),r(c(.7,.14,.7,.05),e,0,.95,0))]],["Ba\xFA mordedor",e=>["c",at(r(c(.95,.45,.7,.06),Ot,0,.25,0),dt(at(r(x(.35,.35,.95,14),Ot,0,.05,.3,0,0,w/2),...[-.36,.36].map(t=>r(c(.1,.45,.74,.03),E(),t,.12,.3)),...Hi(.2,.3,.62,.06),...[-3,-1,1,3].map(t=>r(q(.06,.16,4),"#fff",t*.11,-.05,.62,w))),0,.62,-.3,-.45),...[-2,0,2].map(t=>r(q(.06,.16,4),"#fff",t*.14,.54,.3)),r(c(.3,.06,.45,.03),"#d6455a",0,.48,.35,.2))]],["Tubar\xE3ozinho",e=>["v",dt(at(r(k(.38,12),"#6f93a8",0,.5,.1),r(q(.36,.9,10),"#6f93a8",0,.5,-.45,-w/2),r(q(.16,.4,4),"#6f93a8",0,.92,0,-.3),r(q(.2,.4,4),"#6f93a8",0,.62,-.9,-.5),...Hi(.22,.6,.36,.045),...[-2,-1,0,1,2].map(t=>r(q(.045,.1,4),"#fff",t*.08,.36,.42,w)),r(c(.5,.1,.3,.04),e,0,.5,-.2)),0,0,0,0,.4)]],["Coruja navegadora",e=>["o",at(r(c(.52,.7,.44,.2),"#8a6a44",0,.4,0),r(c(.36,.4,.1,.08),Qt,0,.3,.2),...[-1,1].flatMap(t=>[r(x(.15,.15,.08,12),Qt,t*.14,.6,.22,w/2),r(k(.07,8),It,t*.14,.6,.27),r(q(.09,.2,4),"#8a6a44",t*.18,.82,0)]),r(q(.06,.14,4),"#e8b12e",0,.5,.28,1.7),r(c(.56,.1,.48,.04),e,0,.76,0))]],["Arara",e=>["o",at(r(c(.46,.8,.46,.2),"#cf2a1e",0,.4,0),r(c(.46,.46,.48,.2),"#cf2a1e",0,.95,.03),r(c(.3,.3,.1,.08),"#fff6df",0,.97,.24),r(q(.14,.34,8),"#1d1519",0,.88,.36,2.2),...Hi(.16,1.03,.24,.045),...[-1,1].flatMap(t=>[r(c(.12,.42,.42,.06),"#f0b92e",t*.27,.55,-.06,.2),r(c(.12,.5,.36,.06),"#2464b4",t*.28,.22,-.14,.25)]),r(c(.22,.95,.1,.04),"#cf2a1e",0,-.35,-.28,.22),r(c(.12,1.1,.08,.03),"#2464b4",.1,-.42,-.32,.22))]],["Polvo dourado",e=>["c",at(r(k(.48,14),E(),0,.74,0),...Hi(.17,.76,.4,.06),...Array.from({length:8},(t,n)=>r(x(.12,.05,.55,8),E(),Math.sin(n*w/4)*.38,.22,Math.cos(n*w/4)*.38,Math.cos(n*w/4)*-.8,0,Math.sin(n*w/4)*.8)),r(x(.26,.24,.16,10),e,0,1.22,0),...[0,1,2,3,4].map(t=>r(q(.07,.18,4),e,Math.sin(t*1.257)*.2,1.36,Math.cos(t*1.257)*.2)))]]],Vg=[["De p\xE9"],["M\xE3o na cintura"],["Bra\xE7os erguidos"],["Aceno"],["Pronto para a luta"],["Capit\xE3o"],["Punho erguido"]],Gg=[["Fino"],["M\xE9dio"],["Forte"]],Mn="#1f8f5f",ku="#125a3e",gr="#a3203a",Cu="#2b2733",sa="#6b3a20",vs=()=>Bu("esc","#2aa873","#125a3e"),ye=()=>_t("#efe0b8",{roughness:.35}),Oo=()=>_t("#d3122f",{roughness:.12,emissive:"#5a0010"}),Mf=(e,t=1)=>[[0,0,0,.34,.36],[.13,.26,0,.3,.34],[.2,.52,-.02,.25,.32],[.18,.78,-.04,.2,.3],[.08,1,-.06,.14,.26]].map(([n,i,s,a,o],l)=>r(c(a*t,o*t,a*t,.06),ye(),e*n*t,i*t,s*t,0,0,e*[-.55,-.35,-.05,.3,.6][l])),mf=(e,t,n,i,s,a=0)=>Array.from({length:e},(o,l)=>r(c(i/e*1.08,.34,.12,.05),s(l),(l-(e-1)/2)*i/e,t,n,a,0,0));qi.push(["Tric\xF3rnio do Primeiro Capit\xE3o",()=>[...ea(_t(ku),E()),...[-1,1].flatMap(e=>[dt(at(Mf(e,.95)),e*.52,.98,.12),r(c(.44,.13,.44,.04),E(),e*.54,.92,.12,0,0,e*-.5)]),r(c(.44,.44,.12,.05),E(),0,.96,.74,-.12,0,w/4),r(k(.17,10),Oo(),0,.96,.83),...[-1,1].map(e=>r(q(.09,.34,4),E(),e*.36,1.02,.74,0,0,e*-1.15)),...[0,1].map(e=>r(c(.16,.8,.3,.08),[gr,Qt][e],.2-e*.36,1.42,-.42,-.35,0,-.1+e*.25))]]);var Hg=(e,t,n)=>De(e,.1,i=>{i.moveTo(-1,0),i.lineTo(1,0),i.lineTo(1.28,-t);for(let s=0;s<4;s++){let a=1.28-s*.64;i.quadraticCurveTo(a-.32,-t+.42,a-.64,-t-(s===1||s===0?.12:0)*(s===3?0:1))}i.lineTo(-1,0)},.02);As.push(["Capa da Asa de Drag\xE3o",()=>[dt(at(r(Hg("asaD",2.55),gr,0,0,-.05),...[-1.28,-.64,0,.64,1.28].map((e,t)=>{let n=-2.5-(t===2||t===3?.12:0),i=e*.74;return r(c(.09,2.5,.12,.03),E(),(i+e)/2,n/2,-.1,0,0,Math.atan2(e-i,-n))}),...[-1.28,-.64,0,.64,1.28].map((e,t)=>r(q(.1,.3,6),ye(),e,-2.62-(t===2||t===3?.12:0),-.05,w))),0,.95,-.66,.12),r(c(1.95,.24,1.12,.1),ku,0,.88,0),...mf(7,.9,-.86,2.05,e=>e%2?Mn:E(),.1),...mf(6,.64,-.82,1.95,e=>e%2?E():Mn,.1),...mf(5,.38,-.78,1.7,e=>e%2?Mn:E(),.1),...[-1,1].flatMap(e=>[r(x(.17,.17,.1,14),E(),e*.62,.8,.6,w/2),r(k(.1,8),Oo(),e*.62,.8,.67)]),...[-2,-1,0,1,2].map(e=>r(k(.055,8),E(),e*.2,.74-(4-e*e)*.03,.62))]]);Es.push(["Lanterna da Caverna",()=>[r(c(.46,.66,.46,.08),_t("#ffc14d",{emissive:"#ff8a1f",emissiveIntensity:1.25}),0,-.66,0),r(q(.13,.4,4),_t("#fff3b0",{emissive:"#ffe27a",emissiveIntensity:1.4}),0,-.66,.17),...[-1,1].flatMap(e=>[-1,1].map(t=>r(c(.1,.84,.1,.03),E(),e*.27,-.68,t*.27))),r(c(.7,.14,.7,.05),E(),0,-.27,0),r(c(.44,.16,.44,.05),E(),0,-.15,0),r(c(.7,.14,.7,.05),E(),0,-1.05,0),...[-1,1].map(e=>dt(at(Mf(e,.42)),e*.26,-.18,0)),...[-1,1].flatMap(e=>[-1,1].map(t=>r(q(.08,.22,5),ye(),e*.27,-1.2,t*.27,w))),r(pt(.17,.045),E(),0,-.02,0)]]);var Vu=()=>[r(c(.5,.4,.1,.05),E(),0,-.72,.55),r(k(.12,8),Oo(),0,-.72,.62),...[-1,1].map(e=>r(q(.07,.24,4),E(),e*.33,-.66,.56,0,0,e*-1.1))];Jn.push(["Casaco da Primeira Tripula\xE7\xE3o",()=>({t:["liso",Qt],ld:Mn,mg:["liso",Mn],pu:vs(),fr:(e,t,n)=>{e.strokeStyle="#c9b98f",e.lineWidth=6,e.beginPath(),e.moveTo(t*.32,0),e.lineTo(t*.5,n*.4),e.lineTo(t*.68,0),e.stroke()},p:[...Xi(Mn,E()),...qn(Mn,E(),.9,.15),r(c(1.28,.44,.16,.06),vs(),0,1.02,-.42,-.12),...[-1,1].map(e=>r(c(.16,.44,.78,.06),vs(),e*.62,1,-.08,0,0,e*-.18)),...ia(),r(c(1.82,.36,1.07,.1),gr,0,-.42,0),r(c(1.82,.24,1.07,.05),kt,0,-.72,0),...Vu(),r(c(.3,.75,.1,.05),gr,.46,-1.15,.62,.06,0,.1),...[-1,1].flatMap(e=>[0,1,2].map(t=>r(k(.075,8),E(),e*.62,.42-t*.3,.55))),...[-1,1].map(e=>r(c(.76,.07,.8,.02),E(),e*1.17,-.42,0))].slice(0,-2)})]);Jn.push(["Casaco da Primeira Tripula\xE7\xE3o, corte feminino",()=>({t:["liso",sa],ld:Mn,mg:["liso",Mn],pu:vs(),fr:(e,t,n)=>{e.fillStyle="#6b3a20",e.fillRect(0,0,t,n),e.fillStyle=Qt,e.beginPath(),e.moveTo(t*.14,0),e.lineTo(t*.86,0),e.lineTo(t*.84,n*.24),e.quadraticCurveTo(t*.67,n*.34,t*.5,n*.25),e.quadraticCurveTo(t*.33,n*.34,t*.16,n*.24),e.fill(),e.strokeStyle="#f2b632",e.lineWidth=5,e.beginPath(),e.moveTo(t*.16,n*.24),e.quadraticCurveTo(t*.33,n*.34,t*.5,n*.25),e.quadraticCurveTo(t*.67,n*.34,t*.84,n*.24),e.stroke(),e.strokeStyle="#4b2c1b",e.lineWidth=4;for(let i of[.33,.67])e.beginPath(),e.moveTo(t*i,n*.32),e.lineTo(t*(i<.5?.4:.6),n),e.stroke();e.strokeStyle="#ffd766",e.lineWidth=6;for(let i=0;i<4;i++){let s=n*(.36+i*.125);e.beginPath(),e.moveTo(t*.43,s),e.lineTo(t*.57,s+n*.1),e.moveTo(t*.57,s),e.lineTo(t*.43,s+n*.1),e.stroke()}e.fillStyle="#1f8f5f";for(let i of[0,1])e.save(),i&&(e.translate(t,0),e.scale(-1,1)),e.beginPath(),e.moveTo(0,0),e.lineTo(t*.14,0),e.quadraticCurveTo(t*.12,n*.3,t*.27,n*.62),e.quadraticCurveTo(t*.25,n*.8,t*.16,n),e.lineTo(0,n),e.fill(),e.strokeStyle="#f2b632",e.lineWidth=9,e.beginPath(),e.moveTo(t*.14,0),e.quadraticCurveTo(t*.12,n*.3,t*.27,n*.62),e.quadraticCurveTo(t*.25,n*.8,t*.16,n),e.stroke(),e.restore()},p:[...[-1,1].flatMap(e=>[r(c(.14,.95,1.02,.05),Mn,e*.98,-1.27,-.1,0,0,e*.24),r(c(.09,.95,.1,.03),E(),e*.99,-1.27,.42,0,0,e*.24),r(c(.8,.5,.82,.2),Mn,e*1.17,.76,0),r(c(.74,.09,.76,.03),E(),e*1.17,.5,0)]),r(c(1.85,1.05,.14,.05),Mn,0,-1.3,-.56,.16),r(c(1.95,.09,.17,.03),E(),0,-1.82,-.65,.16),r(c(1.2,.5,.16,.06),vs(),0,1.04,-.42,-.16),...[-1,1].map(e=>r(c(.16,.5,.6,.06),vs(),e*.6,1.02,-.16,0,0,e*-.22)),r(c(1.8,.22,1.05,.05),kt,0,-.72,0),...Vu()]})]);Ts.push(["Cal\xE7a de Conv\xE9s",{drg:1}],["Cal\xE7a de Conv\xE9s, corte feminino",{drg:2}]);var Gu=(e,t)=>[r(c(1.1*t,.42,1.14*t,.1),vs(),0,e,0),r(c(1.13*t,.08,1.17*t,.03),E(),0,e+.2,0)];$n.push(["Botas de Escamas",()=>[r(c(.9,1,.96,.1),sa,0,.55,0),...Gu(.94,1),r(c(.94,.15,1,.04),kt,0,.5,0),r(c(.32,.26,.08,.04),E(),0,.5,.52),r(c(.92,.4,1.34,.14),sa,0,.2,.18),r(c(.95,.1,1.38,.03),kt,0,.05,.18),...[-.26,0,.26].map(e=>r(q(.1,.26,6),ye(),e,.16,.9,w/2))]]);$n.push(["Botas de Escamas, corte feminino",()=>[r(c(.88,.95,.94,.1),sa,0,.66,0),...Gu(1,.92),...[0,1,2].flatMap(e=>[-1,1].map(t=>r(c(.34,.055,.05,.02),"#ffd766",0,.46+e*.15,.485,0,0,t*.5))),r(c(.78,.34,1.02,.14),sa,0,.26,.26,.16),r(c(.4,.38,.34,.05),kt,0,.17,-.26),r(c(.8,.07,.72,.03),kt,0,.05,.46),...[-.2,0,.2].map(e=>r(q(.08,.2,6),ye(),e,.14,.86,w/2))]]);var aa=[["Nada",()=>[]],["Dente de Drag\xE3o",()=>[...Array.from({length:13},(e,t)=>{let n=(t-6)/6;return r(pt(.075,.028),E(),n*.52,.28+Math.abs(n)**1.7*.6,.6-Math.abs(n)**3*.06,0,t%2?.9:0,n)}),r(c(.34,.2,.22,.06),E(),0,.22,.62),r(k(.08,8),Oo(),0,.22,.74),r(c(.27,.22,.2,.07),ye(),0,.05,.62),r(c(.21,.2,.17,.06),ye(),-.03,-.11,.62,0,0,-.15),r(q(.1,.3,8),ye(),-.08,-.31,.62,0,0,w-.3)]]],Wg=()=>{let e="#f07a3c",t="#c5352f",n="#ffdc94";return at(r(c(.5,.5,.42,.14),e,0,-.2,0),r(c(.34,.4,.1,.05),n,0,-.2,.19),r(c(.62,.5,.5,.14),e,0,.2,.04),r(c(.42,.24,.22,.08),e,0,.1,.34),...[-1,1].flatMap(i=>[r(k(.095,10),"#fff",i*.17,.29,.28),r(k(.062,10),It,i*.165,.29,.345),r(k(.02,6),"#fff",i*.165+.025,.32,.4),r(k(.022,6),t,i*.08,.15,.46),r(q(.07,.24,6),ye(),i*.19,.53,-.02,-.2,0,i*-.2),r(c(.14,.26,.16,.06),e,i*.31,-.16,.1,-.7,0,i*.3),r(c(.2,.13,.3,.05),e,i*.16,-.49,.09),dt(at(r(De("asinha",.04,s=>{s.moveTo(0,0),s.quadraticCurveTo(.12,.4,.52,.42),s.quadraticCurveTo(.4,.26,.44,.1),s.quadraticCurveTo(.32,.16,.26,-.04),s.quadraticCurveTo(.16,.06,0,-.12)},.01),t)),i*.2,-.05,-.22,0,i>0?-.3:w+.3,0)]),...[0,1,2].map(i=>r(q(.05,.13,4),n,0,.48-i*.02-(i>1?.5:0),-.1-i*.1,-.5)),r(c(.2,.18,.34,.07),e,.1,-.38,-.3,0,-.4),r(c(.14,.13,.32,.05),e,.3,-.34,-.42,0,-1.2),r(q(.11,.22,4),t,.5,-.28,-.42,0,0,-.9))},Xg=new Mo({color:"#bfeaff",transparent:!0,opacity:.2,roughness:.03,clearcoat:1,depthWrite:!1});Zn.push(["Drag\xE3ozinho da Bolha",()=>{let e=(n,i,s,a)=>{let o=r(k(n,28),Xg,i,s,a);return o.castShadow=o.receiveShadow=!1,o},t=r(k(.07,8),new os({color:"#fff",transparent:!0,opacity:.85}),-.4,.48,.5,0,0,.7);return t.scale.set(1.7,.7,.4),t.castShadow=!1,["v",at(Wg(),e(.85,0,0,0),t,e(.17,.4,-1.02,.1),e(.1,.62,-1.26,.1))]}]);var qe="#c4602a",Do="#8f3f1a",On="#33241c",wn="#8d8a86",na="#6a6764",bi="#c9c3b8",ri=(e,t,n,i,s=1,a=[wn,na,bi])=>Array.from({length:e},(o,l)=>{let f=l/e*w*2;return r(c(.46*s,.42*s,.36*s,.13),a[l*7%a.length],Math.sin(f)*t,i+(l%3-1)*.05,Math.cos(f)*n,0,f,l%2?.12:-.12)}),qg=(e,t,n,i=1,s=0)=>at(r(q(.085*i,.36*i,8),ye(),e,t,n,0,0,w+s));qi.push(["Capuz da Fera",()=>[r(c(1.62,.5,1.5,.18),wn,0,.68,-.08),r(c(1.6,1.55,.36,.16),na,0,.02,-.68),...[-1,1].flatMap(e=>[r(c(.26,1.2,1,.12),wn,e*.76,.1,-.24),r(c(.3,.5,.4,.12),bi,e*.8,-.42,.12,0,0,e*.25),r(c(.28,.4,.36,.12),na,e*.84,-.1,.2,0,0,e*.3),r(q(.3,.62,4),wn,e*.52,1.16,-.2,-.12,w/4,e*-.2),r(q(.17,.4,4),"#5a2f26",e*.51,1.12,-.06,-.12,w/4,e*-.2),r(c(.32,.14,.1,.04),na,e*.33,1.02,.72,.1,0,e*-.35),r(k(.115,10),_t("#ffb52e",{emissive:"#c65b00",emissiveIntensity:.7}),e*.33,.87,.68),r(c(.045,.15,.05,.02),It,e*.33,.87,.785),...[0,1].map(t=>r(q(.075,.3-t*.08,6),ye(),e*(.3-t*.17),.4,1.02+t*.12,w)),r(c(.3,.3,.3,.1),bi,e*.3,.62,.9)]),r(c(.74,.38,.86,.14),wn,0,.72,.86),r(c(.5,.16,.7,.06),bi,0,.92,.86),r(c(.34,.24,.2,.08),It,0,.8,1.3),...[0,1,2,3,4].map(e=>r(c(.5-e*.03,.36,.26,.12),[bi,wn,na][e%3],0,.72-e*.3,-.9,.35)),r(pt(.12,.035),E(),.68,1.02,-.05,0,.5),...[-.4,0,.4].map((e,t)=>r(c(.42,.5,.24,.1),[bi,wn,bi][t],e,-.72,-.76,.2))]]);var Io=(e,t,n)=>[r(x(.03,.03,.7,6),Ot,e,t,n),r(c(.05,.34,.2,.02),qe,e,t+.3,n),r(c(.2,.34,.05,.02),Qt,e,t+.3,n)];As.push(["Arco e Aljava do Ca\xE7ador",()=>[dt(at(r(x(.34,.28,1.7,12),On,0,0,0),r(x(.37,.37,.16,12),qe,0,.78,0),r(x(.33,.33,.12,12),E(),0,.1,0),r(x(.31,.31,.14,12),qe,0,-.7,0),...ri(9,.36,.36,.62,.55),...Io(-.14,1.15,.1),...Io(.13,1.25,.08),...Io(0,1.1,-.13),...Io(.02,1.32,.12)),.3,.2,-.86,0,0,-.5),dt(at(r(de("arcoC",()=>new En(1.35,.085,8,30,w*.86)),Ot,0,0,0,0,0,w*.07),...[-1,1].flatMap(e=>[r(q(.1,.34,6),ye(),e*1.32,.24,0,0,0,e*.35+w*0),r(c(.2,.12,.2,.04),E(),e*.8,1.09,0,0,0,e*-.72)]),r(c(.42,.2,.22,.06),qe,0,1.35,0),r(x(.014,.014,2.62,5),Qt,0,.3,0,0,0,w/2)),-.35,-.1,-1.22,0,0,1.05),r(c(.2,2.1,.08,.03),On,0,.05,.55,0,0,.68),r(c(.2,2.1,.08,.03),On,0,.05,-.53,0,0,-.68),r(c(.3,.26,.08,.04),E(),.33,.45,.6,0,0,.68)]]);Es.push(["Lan\xE7a da Grande Ca\xE7a",()=>[r(x(.07,.07,4.1,8),Ot,0,.45,0),r(c(.3,.2,.16,.05),E(),0,2.36,0),r(c(.34,.5,.12,.05),ye(),0,2.66,0),r(q(.24,.62,4),ye(),0,3.18,0,0,w/4),...[-1,1].flatMap(e=>[r(q(.07,.34,6),ye(),e*.24,2.42,0,0,0,e*-2.4),r(c(.09,.5,.05,.02),e>0?qe:bi,e*.12,2.02,.08,0,0,e*.2)]),r(c(.2,.34,.2,.05),qe,0,2.12,0),r(c(.19,.5,.19,.05),On,0,0,0),r(q(.09,.26,6),E(),0,-1.7,0,w)]]);var Hu=()=>[r(c(1.82,.26,1.07,.05),On,0,-.72,0),r(c(.46,.36,.1,.06),ye(),0,-.72,.55),...[-1,1].map(e=>r(c(.1,.12,.06,.03),It,e*.1,-.68,.62)),...[-1,0,1].map(e=>r(q(.045,.14,5),ye(),e*.12,-.95,.57,w)),r(c(.4,.42,.22,.08),Do,-.68,-.95,.5),r(c(.42,.16,.24,.05),On,-.68,-.82,.51)],Yg=(e,t,n)=>{e.strokeStyle="#e7c79a",e.lineWidth=5,e.setLineDash([13,10]);for(let i of[.1,.9])e.beginPath(),e.moveTo(t*i,0),e.lineTo(t*i,n),e.stroke();e.setLineDash([])};Jn.push(["Gib\xE3o da Temporada de Ca\xE7a",()=>({t:["liso",qe],ld:qe,mg:["liso",On],pu:wn,fr:(e,t,n)=>{e.fillStyle=Qt,e.beginPath(),e.moveTo(t*.36,0),e.lineTo(t*.64,0),e.lineTo(t*.54,n*.72),e.lineTo(t*.46,n*.72),e.fill(),e.strokeStyle="#33241c",e.lineWidth=8;for(let i=0;i<5;i++){let s=n*(.12+i*.125);e.beginPath(),e.moveTo(t*.37,s),e.lineTo(t*.63,s+n*.07),e.moveTo(t*.63,s),e.lineTo(t*.37,s+n*.07),e.stroke()}Yg(e,t,n)},p:[...ri(14,1.02,.56,.88),...Hu(),...[-1,1].flatMap(e=>[r(c(.76,.36,.84,.1),Do,e*1.17,.66,0),r(c(.6,.12,.7,.04),E(),e*1.17,.46,0)]),...[-1,1].flatMap(e=>[r(c(.56,.62,.1,.05),qe,e*.6,-1.12,.52,.06),r(c(.12,.62,1,.05),qe,e*.9,-1.12,0,0,0,e*.08)]),r(c(1.72,.62,.12,.05),qe,0,-1.12,-.5,-.06)]})]);Jn.push(["Gib\xE3o da Temporada de Ca\xE7a, corte feminino",()=>({t:["liso",On],ld:qe,mg:["liso",qe],pu:wn,fr:(e,t,n)=>{e.fillStyle="#4a3226",e.fillRect(0,0,t,n),e.fillStyle=Qt,e.beginPath(),e.moveTo(t*.18,0),e.lineTo(t*.82,0),e.quadraticCurveTo(t*.7,n*.3,t*.5,n*.3),e.quadraticCurveTo(t*.3,n*.3,t*.18,0),e.fill(),e.fillStyle="#efe0b8";for(let i=0;i<4;i++)e.beginPath(),e.ellipse(t*.5,n*(.42+i*.13),t*.055,n*.03,0,0,7),e.fill();e.fillStyle=qe;for(let i of[0,1])e.save(),i&&(e.translate(t,0),e.scale(-1,1)),e.beginPath(),e.moveTo(0,0),e.lineTo(t*.18,0),e.quadraticCurveTo(t*.34,n*.3,t*.3,n*.6),e.quadraticCurveTo(t*.25,n*.82,t*.14,n),e.lineTo(0,n),e.fill(),e.strokeStyle="#e7c79a",e.lineWidth=5,e.setLineDash([13,10]),e.beginPath(),e.moveTo(t*.12,0),e.quadraticCurveTo(t*.27,n*.3,t*.23,n*.6),e.quadraticCurveTo(t*.18,n*.82,t*.07,n),e.stroke(),e.setLineDash([]),e.restore()},p:[...ri(14,.98,.54,.92,.82),...Hu(),...[-1,1].flatMap(e=>[r(c(.72,.2,.74,.08),wn,e*1.17,.66,0),r(c(.13,.85,.9,.05),qe,e*.97,-1.22,-.12,0,0,e*.24)]),r(c(1.8,.95,.14,.05),qe,0,-1.25,-.55,.16),...[-3,-2,-1,0,1,2,3].map(e=>r(c(.32,.24,.26,.1),e%2?wn:bi,e*.28,-1.7,-.62,.16))]})]);Ts.push(["Cal\xE7a do Rastro",{cac:1}],["Cal\xE7a do Rastro, corte feminino",{cac:2}]);$n.push(["Botas de Pele",()=>[r(c(.9,.95,.96,.1),"#5a3a26",0,.54,0),...ri(10,.44,.46,1,.78),...[.34,.62].map(e=>r(c(.95,.1,1.01,.03),qe,0,e,0)),r(c(.92,.4,1.32,.14),"#5a3a26",0,.2,.18),r(c(.95,.1,1.36,.03),It,0,.05,.18),r(c(.7,.2,.4,.08),wn,0,.38,.52)]]);$n.push(["Botas de Pele, corte feminino",()=>[r(c(.88,.98,.94,.1),"#5a3a26",0,.68,0),...ri(10,.42,.44,1.12,.72),...[0,1,2].map(e=>r(c(.92,.07,.98,.02),qe,0,.42+e*.2,0,0,0,(e%2?1:-1)*.1)),r(c(.78,.34,1.02,.14),"#5a3a26",0,.26,.26,.16),r(c(.4,.38,.34,.05),It,0,.17,-.26),r(c(.8,.07,.72,.03),It,0,.05,.46),r(c(.5,.16,.26,.07),wn,0,.42,.6)]]);aa.push(["Colar de Presas",()=>[...Array.from({length:15},(e,t)=>{let n=(t-7)/7;return r(k(.05,8),t%2?qe:On,n*.56,.3+Math.abs(n)**1.8*.56,.62-Math.abs(n)**3*.05)}),...[-2,-1,0,1,2].map(e=>qg(e*.17,.2+e*e*.035-(e?0:.08),.66,e?Math.abs(e)>1?.85:1.05:1.5,e*.16)),r(c(.16,.12,.14,.04),E(),0,.3,.66)]]);var Zg=()=>{let e="#7a4a30",t="#5a3422";return at(r(c(.62,.52,.74,.2),e,0,-.18,-.1),r(c(.56,.5,.5,.17),e,0,.12,.28),r(c(.32,.26,.24,.09),"#e39a86",0,.03,.56),...[-1,1].flatMap(i=>[r(c(.05,.08,.04,.02),t,i*.075,.04,.685),r(k(.085,10),"#fff",i*.17,.23,.5),r(k(.055,10),It,i*.165,.23,.56),r(k(.018,6),"#fff",i*.165+.02,.255,.61),r(q(.05,.2,6),ye(),i*.19,.04,.58,0,0,i*-.35),r(q(.12,.24,4),t,i*.22,.42,.2,0,w/4,i*-.35),...[.16,-.36].map(s=>r(c(.16,.24,.17,.05),t,i*.2,-.5,s))]),...[0,1,2,3,4].map(i=>r(q(.07,.24,4),t,0,.42-i*.06,.2-i*.16,-.45)),...[-1,1].flatMap(i=>[-.02,-.22].map(s=>r(c(.03,.09,.14,.02),"#e2b98c",i*.31,-.1,s))),r(pt(.07,.025),e,0,-.02,-.5))};Zn.push(["Javalizinho da Bolha",()=>{let e=Zn.find(n=>n[0]==="Drag\xE3ozinho da Bolha")[1](),t=e[1];return t.remove(t.children[0]),t.add(Zg()),e}]);var Cn="#2468b0",Jg="#184679",bf="#d8b980",Ms="#b08a50",Ce="#7a4a26",Pe=e=>_t(e,{roughness:.1,emissive:e,emissiveIntensity:.18}),mn=["#d3122f","#17a673","#8a45c9","#2aa7e0"],Rn=(e,t,n,i=0,s=0,a=1)=>r(x(.15*a,.15*a,.045,12),E(),e,t,n,w/2+i,0,s),Fn=(e,t,n,i,s=.13)=>r(de("oct"+s,()=>new cr(s)),Pe(e),t,n,i,.2,.5,.1),Wu=(e,t,n,i)=>{e.strokeStyle="#c5202f",e.lineWidth=i/5,e.lineCap="round",e.beginPath(),e.moveTo(t-i/2,n-i/2),e.lineTo(t+i/2,n+i/2),e.moveTo(t+i/2,n-i/2),e.lineTo(t-i/2,n+i/2),e.stroke()};qi.push(["Coroa do Ba\xFA Real",()=>[dt(at(r(c(1.5,.62,1.1,.06),Ce,0,1.02,0),...[-.55,.55].map(e=>r(c(.16,.68,1.16,.04),E(),e,1.02,0)),r(c(1.56,.1,1.16,.03),E(),0,1.3,0),r(c(1.56,.1,1.16,.03),E(),0,.74,0),r(c(.34,.38,.1,.05),E(),0,1.12,.58),r(x(.06,.06,.06,10),It,0,1.16,.64,w/2),r(c(.05,.13,.04,.01),It,0,1.07,.64),dt(at(r(c(1.5,.24,1.1,.1),Ce,0,.5,0),r(c(1.5,1.02,.14,.05),Ce,0,0,.05*0-.5+.5,0),...[-.55,.55].map(e=>r(c(.16,1.06,.34,.05),E(),e,0,-.03)),r(c(1.56,.12,.3,.04),E(),0,.52,0),r(c(1.24,.8,.05,.02),"#8c1f30",0,0,.09)),0,1.78,-.62,-.22),r(k(.5,14),E(),0,1.2,0),...Array.from({length:17},(e,t)=>{let n=t*2.4,i=.1+.52*Math.sqrt(t/17);return Rn(Math.sin(n)*i*1.05,1.44+(.5-i)*.55,Math.cos(n)*i*.72,Math.cos(t*3)*.9,Math.sin(t*5)*.9)}),Fn(mn[0],.12,1.8,.18,.2),Fn(mn[1],-.4,1.58,.26,.17),Fn(mn[2],.45,1.58,.2,.17),Fn(mn[3],-.12,1.66,-.16,.15),Rn(-.62,1.38,.5,.6,.4),Rn(.6,1.37,.52,-.5,.2),Rn(.72,1.05,.62,.2,.3),...[0,1,2,3,4,5,6].map(e=>r(k(.065,8),"#fff6df",-.42-e*.03,1.36-e*.12,.6+(e<2?e*.04:.06)))),0,.12,0,0,0,0,.8)]]);As.push(["Mochila do Tesouro",()=>[r(c(1.5,1.5,.75,.2),Ms,0,.02,-.88),r(c(1.56,.5,.84,.16),Ce,0,.62,-.88),...[-.42,.42].flatMap(e=>[r(c(.16,1.1,.88,.03),kt,e,.28,-.9),r(c(.24,.2,.08,.03),E(),e,.12,-1.36)]),r(c(.9,.6,.26,.09),Ce,0,-.35,-1.3),r(c(.22,.2,.08,.03),E(),0,-.2,-1.45),r(x(.24,.24,2,14),"#ecd9a6",0,1.06,-.88,0,0,w/2),...[-1,1].map(e=>r(x(.13,.13,.04,12),Ms,e*1.01,1.06,-.88,0,0,w/2)),...[-.45,.45].map(e=>r(x(.26,.26,.12,14),"#c5202f",e,1.06,-.88,0,0,w/2)),dt(at(r(x(.06,.06,1.9,8),Ot,0,0,0),r(c(.46,.62,.09,.06),Rt(),0,-1.2,0),r(c(.34,.09,.1,.03),Ot,0,.96,0)),.92,.1,-1,0,0,.12),...[0,1,2,3,4].map(e=>Rn(-.5+e*.24,-.76-e%2*.06,-1.2,.3*e,.4)),Fn(mn[1],-.78,-.5,-1.1,.15),Fn(mn[0],.55,-.62,-1.24,.13),...[-1,1].map(e=>r(c(.2,1.65,.09,.03),kt,e*.62,.1,.52)),...[-1,1].map(e=>r(c(.26,.2,.06,.03),E(),e*.62,.32,.57))]]);Es.push(["Mapa do X Vermelho",()=>{let e=Ye("mapaX",(n,i,s)=>{n.fillStyle="#efd9a3",n.fillRect(0,0,i,s),n.fillStyle="#c79f5e33";for(let a=0;a<9;a++)n.beginPath(),n.arc(a*97%i,a*61%s,26+a*3,0,7),n.fill();n.fillStyle="#7fb7c9",n.beginPath(),n.moveTo(0,s*.62),n.bezierCurveTo(i*.3,s*.5,i*.35,s*.9,i*.7,s*.8),n.lineTo(i,s*.9),n.lineTo(i,s),n.lineTo(0,s),n.fill(),n.fillStyle="#4f8a4a";for(let[a,o]of[[.18,.3],[.28,.24],[.24,.38]])n.beginPath(),n.moveTo(i*a-14,s*o+14),n.lineTo(i*a,s*o-18),n.lineTo(i*a+14,s*o+14),n.fill();n.strokeStyle="#5a3420",n.lineWidth=7,n.setLineDash([16,13]),n.beginPath(),n.moveTo(i*.14,s*.52),n.bezierCurveTo(i*.35,s*.35,i*.45,s*.72,i*.72,s*.4),n.stroke(),n.setLineDash([]),Wu(n,i*.77,s*.32,52),n.strokeStyle="#a87a3e",n.lineWidth=12,n.strokeRect(0,0,i,s)}),t=_t("#e3c88d");return[dt(at(r(c(1.35,1.05,.06,.02),[t,t,t,t,e,t],0,0,0),...[-1,1].flatMap(n=>[r(x(.1,.1,1.25,12),"#dcbc7c",n*.72,0,.02),...[-1,1].map(i=>r(k(.11,10),E(),n*.72,i*.66,.02))])),.1,.52,.16,-.12,-.1,.2)]}]);var Xu=()=>[r(c(1.82,.26,1.07,.05),kt,0,-.72,0),r(x(.25,.25,.1,16),E(),0,-.72,.55,w/2),Fn(mn[0],0,-.72,.62,.12),...[-1,1].flatMap(e=>[r(c(.36,.4,.24,.08),Ce,e*.66,-.9,.5),r(c(.38,.15,.26,.05),kt,e*.66,-.76,.51),Rn(e*.66,-.67,.56,.5,e*.3,.75)])];Jn.push(["Colete do Explorador",()=>({t:["liso",Qt],ld:Cn,mg:["liso",Qt],pu:Cn,fr:(e,t,n)=>{e.strokeStyle="#c9b98f",e.lineWidth=6,e.beginPath(),e.moveTo(t*.3,0),e.lineTo(t*.5,n*.4),e.lineTo(t*.7,0),e.moveTo(t*.5,n*.4),e.lineTo(t*.5,n),e.stroke()},p:[...[-1,1].flatMap(e=>[r(c(.54,1.72,.1,.04),Cn,e*.6,0,.47),r(c(.07,1.72,.12,.03),E(),e*.34,0,.48),r(c(.36,.34,.09,.04),Jg,e*.62,.02,.54),r(c(.38,.1,.1,.03),E(),e*.62,.17,.55),r(c(.7,.34,.8,.1),Cn,e*1.17,.68,0),r(c(.72,.08,.82,.02),E(),e*1.17,.5,0)]),r(c(1.2,.3,1,.12),"#c5202f",0,.94,.02),r(q(.26,.5,4),"#c5202f",0,.66,.5,w,w/4),...Xu(),...[-1,1].map(e=>r(c(.6,.42,.1,.05),Cn,e*.58,-1.03,.5,.06)),r(c(1.72,.42,.12,.05),Cn,0,-1.03,-.5,-.06)]})]);Jn.push(["Colete do Explorador, corte feminino",()=>({t:["liso",Cn],ld:Cn,mg:["liso",Qt],pu:Cn,fr:(e,t,n)=>{e.fillStyle=Cn,e.fillRect(0,0,t,n),e.fillStyle=Qt,e.beginPath(),e.moveTo(t*.08,0),e.lineTo(t*.92,0),e.quadraticCurveTo(t*.86,n*.3,t*.68,n*.31),e.quadraticCurveTo(t*.56,n*.31,t*.5,n*.22),e.quadraticCurveTo(t*.44,n*.31,t*.32,n*.31),e.quadraticCurveTo(t*.14,n*.3,t*.08,0),e.fill(),e.fillStyle="#e3ab78",e.beginPath(),e.moveTo(t*.28,0),e.lineTo(t*.72,0),e.quadraticCurveTo(t*.5,n*.16,t*.28,0),e.fill(),e.strokeStyle="#f2b632",e.lineWidth=8,e.beginPath(),e.moveTo(t*.08,0),e.quadraticCurveTo(t*.14,n*.3,t*.32,n*.31),e.quadraticCurveTo(t*.44,n*.31,t*.5,n*.22),e.quadraticCurveTo(t*.56,n*.31,t*.68,n*.31),e.quadraticCurveTo(t*.86,n*.3,t*.92,0),e.stroke(),e.fillStyle="#184679";for(let i of[0,1])e.save(),i&&(e.translate(t,0),e.scale(-1,1)),e.beginPath(),e.moveTo(0,n*.28),e.quadraticCurveTo(t*.2,n*.55,t*.13,n),e.lineTo(0,n),e.fill(),e.lineWidth=5,e.beginPath(),e.moveTo(t*.33,n*.36),e.quadraticCurveTo(t*.4,n*.65,t*.36,n),e.stroke(),e.restore();e.fillStyle="#ffd766";for(let i=0;i<4;i++)e.beginPath(),e.arc(t*.5,n*(.4+i*.14),t*.034,0,7),e.fill()},p:[...[-1,1].flatMap(e=>[r(c(.82,.52,.84,.22),Qt,e*1.17,.7,0),r(c(.74,.09,.76,.03),E(),e*1.17,.42,0)]),...Xu()]})]);Ts.push(["Cal\xE7a dos Bolsos Cheios",{tes:1}],["Cal\xE7a dos Bolsos Cheios, corte feminino",{tes:2}]);var vf=(e,t)=>[r(c(.96,.14,1.02,.04),kt,0,e,0),r(pt(.13,.04),E(),0,e,t)];$n.push(["Botas de Areia",()=>[r(c(.9,.98,.96,.1),Ms,0,.55,0),r(c(1.06,.3,1.1,.1),bf,0,.98,0),r(c(1.08,.07,1.12,.02),E(),0,.84,0),...vf(.5,.53),r(c(.92,.4,1.34,.14),Ms,0,.2,.18),r(c(.96,.12,1.38,.04),kt,0,.06,.18),r(c(.5,.22,.08,.04),E(),0,.22,.86)]]);$n.push(["Botas de Areia, corte feminino",()=>[r(c(.88,1.02,.94,.1),Ms,0,.7,0),r(c(.98,.24,1.02,.09),bf,0,1.12,0),r(c(1,.06,1.04,.02),E(),0,1,0),...vf(.72,.5),...vf(.46,.5),r(c(.78,.34,1.02,.14),Ms,0,.26,.26,.16),r(c(.4,.38,.34,.05),kt,0,.17,-.26),r(c(.8,.07,.72,.03),kt,0,.05,.46),Fn(mn[3],0,.42,.6,.1)]]);aa.push(["Chave do Ba\xFA",()=>[...Array.from({length:13},(e,t)=>{let n=(t-6)/6;return r(pt(.07,.026),E(),n*.52,.3+Math.abs(n)**1.7*.58,.6-Math.abs(n)**3*.06,0,t%2?.9:0,n)}),r(pt(.17,.055),E(),0,.12,.66),Fn(mn[2],0,.12,.67,.1),r(c(.09,.38,.09,.02),E(),0,-.2,.66),r(c(.24,.08,.08,.02),E(),.12,-.35,.66),r(c(.18,.08,.08,.02),E(),.1,-.22,.66)]]);var $g=()=>{let e="#8a5a34",t="#e8c396";return at(r(c(.46,.48,.4,.15),e,0,-.22,0),r(c(.3,.34,.08,.05),t,0,-.22,.18),r(c(.62,.54,.5,.18),e,0,.2,.02),r(c(.5,.36,.1,.08),t,0,.16,.26),r(c(.34,.2,.14,.07),t,0,.06,.31),r(c(.18,.03,.03,.01),"#5a3420",0,.03,.385),...[-1,1].flatMap(n=>[r(k(.14,12),e,n*.37,.22,.02),r(k(.09,10),t,n*.4,.22,.08),r(k(.08,10),"#fff",n*.13,.24,.29),r(k(.054,10),It,n*.125,.24,.345),r(k(.018,6),"#fff",n*.125+.02,.265,.39),r(c(.15,.36,.16,.06),e,n*.25,-.2,.16,-1.05,0,n*-.35),r(c(.18,.14,.3,.05),t,n*.15,-.5,.08)]),Rn(0,-.16,.42,0,0,1.15),r(c(.2,.12,.2,.05),e,0,.5,0),...[0,1,2,3,4,5].map(n=>r(k(.055,8),e,.12+n*.07,-.38+Math.sin(n*.9)*.1+n*.03,-.24-Math.sin(n*.6)*.08)))};Zn.push(["Macaquinho da Bolha",()=>{let e=Zn.find(n=>n[0]==="Drag\xE3ozinho da Bolha")[1](),t=e[1];return t.remove(t.children[0]),t.add($g()),e}]);var Ke="#6a3fa6",Pn="#432470",Yi="#efdcae",Kg="#c79f5e",zo="#2f9fb0",qu="#5aa65a",Sf=(e,t,n,i=1)=>{e.fillStyle=Yi,e.fillRect(0,0,t,n),e.strokeStyle="#c79f5e88",e.lineWidth=2;for(let s=1;s<6;s++)e.beginPath(),e.moveTo(s*t/6,0),e.lineTo(s*t/6,n),e.moveTo(0,s*n/6),e.lineTo(t,s*n/6),e.stroke();for(let[s,a,o]of[[.2,.24,.13],[.72,.2,.1],[.55,.6,.15],[.18,.78,.1],[.86,.8,.12]])e.fillStyle="#8fc4bd",e.beginPath(),e.ellipse(t*s,n*a,t*o*1.35,n*o,.3,0,7),e.fill(),e.fillStyle=qu,e.beginPath(),e.ellipse(t*s,n*a,t*o,n*o*.66,.3,0,7),e.fill();i&&(e.strokeStyle=Pn,e.lineWidth=t/42,e.setLineDash([t/18,t/22]),e.beginPath(),e.moveTo(t*.2,n*.24),e.bezierCurveTo(t*.4,n*.05,t*.5,n*.4,t*.72,n*.2),e.bezierCurveTo(t*.9,n*.5,t*.3,n*.45,t*.55,n*.6),e.bezierCurveTo(t*.5,n*.9,t*.3,n*.7,t*.18,n*.78),e.stroke(),e.setLineDash([]))},Tf=(e="cartaA")=>Ye(e,(t,n,i)=>Sf(t,n,i)),bs=()=>Ye("cartaB",(e,t,n)=>{e.fillStyle=Yi,e.fillRect(0,0,t,n),e.fillStyle=Kg,e.fillRect(0,0,t,n*.07),e.fillRect(0,n*.93,t,n*.07),e.strokeStyle=Pn,e.lineWidth=n*.13,e.setLineDash([t*.075,t*.05]),e.beginPath(),e.moveTo(t*.05,n*.5),e.lineTo(t*.72,n*.5),e.stroke(),e.setLineDash([]),e.strokeStyle="#c5202f",e.lineWidth=t*.035,e.beginPath(),e.moveTo(t*.8,n*.25),e.lineTo(t*.92,n*.75),e.moveTo(t*.92,n*.25),e.lineTo(t*.8,n*.75),e.stroke()}),Uo=(e,t)=>at(r(de("plu",()=>{let n=new lr;return n.moveTo(0,0),n.bezierCurveTo(-.34,.3,-.3,.85,.1,1.2),n.bezierCurveTo(.42,1.3,.5,1.08,.36,.98),n.bezierCurveTo(.34,.7,.26,.25,0,0),new Kr(n,{depth:.07,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:10})}),e,0,0,0),r(c(.03,.95,.16,.01),E(),.02,.5,.035,0,0,-.05)),cn=(e,t,n,i=4,s=.07)=>De("rosa"+e,s,a=>{for(let o=0;o<i*2;o++){let l=o*w/i+w/2,f=o%2?n:t;a[o?"lineTo":"moveTo"](Math.cos(l)*f,Math.sin(l)*f)}a.closePath()},.015),ko=(e,t,n,i=1,s=0,a=0)=>dt(at(r(cn("a",.36,.12),_t(Yi),0,0,0,0,0,w/4),r(cn("b",.52,.11),E(),0,0,.05),r(k(.1,12),Pe(mn[2]),0,0,.16)),e,t,n,s,0,a,i);qi.push(["Chap\xE9u da Rosa dos Ventos",()=>[r(x(1.24,1.24,.1,32),Ke,0,.52,0),r(pt(1.24,.06),E(),0,.52,0,w/2),r(x(.6,.74,.72,24),Ke,0,.92,0),r(x(.52,.6,.12,24),Pn,0,1.32,0),r(x(.765,.765,.2,24),Yi,0,.68,0),r(pt(.76,.035),E(),0,.79,0,w/2),r(pt(.77,.035),E(),0,.58,0,w/2),...Array.from({length:8},(e,t)=>{let n=t*w/4,i=t%2;return dt(at(r(q(i?.1:.15,i?.3:.5,4),i?_t(Yi):E(),0,0,0,w/2)),Math.sin(n)*(i?1.02:1.1),.6,Math.cos(n)*(i?1.02:1.1),0,n)}),r(pt(.5,.05),E(),0,1.02,.78,-.12),ko(0,1.02,.78,1.12,-.12),...[0,1,2].map(e=>dt(Uo([Qt,zo,Ke][e]),.6+e*.07,.74,-.1-e*.24,-.15,0,-.35-e*.22,1.05-e*.08))]]);var Yu=()=>Ye("globo",(e,t,n)=>{e.fillStyle=zo,e.fillRect(0,0,t,n),e.strokeStyle="#ffffff55",e.lineWidth=2;for(let i=0;i<8;i++)e.beginPath(),e.moveTo(i*t/8,0),e.lineTo(i*t/8,n),e.moveTo(0,i*n/8),e.lineTo(t,i*n/8),e.stroke();for(let[i,s,a,o,l]of[[.1,.36,.08,.15,.4],[.17,.66,.05,.13,-.2],[.4,.34,.1,.12,.2],[.47,.62,.06,.14,.1],[.68,.36,.13,.11,-.2],[.82,.66,.07,.08,0],[.94,.3,.05,.08,0]])e.fillStyle="#f0d48a",e.beginPath(),e.ellipse(t*i,n*s,t*a*1.12,n*o*1.12,l,0,7),e.fill(),e.fillStyle=qu,e.beginPath(),e.ellipse(t*i,n*s,t*a,n*o,l,0,7),e.fill()},{roughness:.35}),xf=(e,t,n,i,s,a=Ke)=>dt(at(r(x(.15,.15,i,12),_t(Yi),0,0,0),r(x(.17,.17,.12,12),a,0,0,0),...[-1,1].map(o=>r(k(.13,10),E(),0,o*i/2,0))),e,t,n,0,0,s);As.push(["Globo do Cart\xF3grafo",()=>[dt(at(r(de("globo",()=>new Mi(.82,28,20)),Yu(),0,0,0,0,2.2,0),r(pt(.98,.06),E(),0,0,0,0,w/2),r(pt(.95,.04),E(),0,0,0,w/2),...[-1,1].map(e=>r(k(.13,10),E(),0,e*.98,0))),0,.36,-1.62,-.1,0,.4),r(c(1.35,.5,.5,.12),kt,0,-.72,-.78),r(c(1.4,.1,.55,.03),E(),0,-.5,-.78),r(c(.26,.7,.2,.06),kt,0,-.1,-.68),r(x(.16,.3,.34,12),E(),0,-.62,-1.5),r(c(.9,.16,.9,.05),Ot,0,-.84,-1.42),xf(-.86,.2,-.78,1.9,.2),xf(.86,.2,-.78,1.9,-.2,zo),...[-1,1].flatMap(e=>[r(c(.18,1.65,.09,.03),kt,e*.62,.1,.52),r(c(.18,.09,1.05,.03),kt,e*.62,.9,0),r(c(.26,.2,.06,.03),E(),e*.62,.32,.57)])]]);Es.push(["Astrol\xE1bio do Navegador",()=>[r(x(.08,.1,.7,10),Ot,0,-.02,0),r(x(.13,.13,.1,12),E(),0,.34,0),r(x(.12,.12,.08,12),E(),0,-.38,0),dt(at(r(pt(.66,.06),E(),0,0,0),r(pt(.58,.05),E(),0,0,0,0,w/2),r(pt(.62,.04),Rt(),0,0,0,w/2.6,.3),r(pt(.5,.035),_t(Ke),0,0,0,w/2,.5),r(k(.24,16),Yu(),0,0,0),r(x(.022,.022,1.5,6),E(),0,0,0,0,0,.42),r(q(.07,.2,6),E(),-.32,.74,0,0,0,.42),...[0,1,2,3].map(e=>r(k(.07,8),Pe(mn[e]),Math.cos(e*w/2+.4)*.66,Math.sin(e*w/2+.4)*.66,.03))),0,1.05,0)]]);var Zu=()=>[r(c(1.82,.26,1.07,.05),kt,0,-.72,0),ko(0,-.72,.55,.52),xf(-.72,-.95,.55,.72,.25,zo),r(c(.34,.38,.22,.07),Pn,.66,-.92,.5),r(c(.36,.14,.24,.04),E(),.66,-.78,.51)];Jn.push(["Casaco do Cart\xF3grafo",()=>({t:["liso",Qt],ld:Ke,mg:["liso",Ke],pu:bs(),fr:(e,t,n)=>{Sf(e,t,n),e.fillStyle=Qt,e.beginPath(),e.moveTo(t*.3,0),e.lineTo(t*.7,0),e.lineTo(t*.5,n*.34),e.fill(),Wu(e,t*.5,n*.66,30)},p:[...Xi(Ke,E()),...[-1,1].map(e=>r(c(.3,.62,.1,.04),Tf(),e*.52,.5,.55,0,0,e*-.32)),...qn(Ke,E(),1.05,.12),...[-1,1].map(e=>r(c(.6,.24,.13,.04),bs(),e*.68,-1.72,.56,.06,0,e*.12)),...Wi(Pn,.42),...ia(),...Zu(),...[-1,1].flatMap(e=>[0,1,2].map(t=>r(x(.07,.07,.05,10),E(),e*.8,.1-t*.24,.54,w/2)))]})]);Jn.push(["Casaco do Cart\xF3grafo, corte feminino",()=>({t:["liso",Ke],ld:Ke,mg:["liso",Qt],pu:bs(),fr:(e,t,n)=>{Sf(e,t,n),e.fillStyle=Qt,e.beginPath(),e.moveTo(t*.1,0),e.lineTo(t*.9,0),e.quadraticCurveTo(t*.84,n*.3,t*.5,n*.27),e.quadraticCurveTo(t*.16,n*.3,t*.1,0),e.fill(),e.strokeStyle="#f2b632",e.lineWidth=8,e.beginPath(),e.moveTo(t*.13,n*.16),e.quadraticCurveTo(t*.24,n*.29,t*.5,n*.27),e.quadraticCurveTo(t*.76,n*.29,t*.87,n*.16),e.stroke();for(let i of[0,1])e.save(),i&&(e.translate(t,0),e.scale(-1,1)),e.fillStyle=Ke,e.beginPath(),e.moveTo(0,0),e.lineTo(t*.12,0),e.quadraticCurveTo(t*.14,n*.36,t*.32,n*.62),e.quadraticCurveTo(t*.28,n*.84,t*.2,n),e.lineTo(0,n),e.fill(),e.beginPath(),e.moveTo(t*.12,0),e.quadraticCurveTo(t*.14,n*.36,t*.32,n*.62),e.quadraticCurveTo(t*.28,n*.84,t*.2,n),e.stroke(),e.restore();e.fillStyle="#f2b632";for(let i=0;i<3;i++)e.beginPath(),e.arc(t*.5,n*(.4+i*.15),t*.03,0,7),e.fill()},p:[...[-1,1].flatMap(e=>[r(c(.84,.5,.86,.22),Ke,e*1.17,.7,0),r(c(.76,.09,.78,.03),E(),e*1.17,.44,0),r(c(.14,1.05,1.02,.05),Ke,e*.99,-1.3,-.12,0,0,e*.24),r(c(.1,1.05,.1,.03),E(),e*1,-1.3,.4,0,0,e*.24)]),r(c(1.85,1.1,.14,.05),Ke,0,-1.32,-.56,.16),r(c(1.95,.26,.17,.03),bs(),0,-1.8,-.64,.16),r(c(1.2,.44,.16,.06),Pn,0,1.02,-.42,-.16),...Zu()]})]);Ts.push(["Cal\xE7a das Rotas",{rot:1}],["Cal\xE7a das Rotas, corte feminino",{rot:2}]);var jg=()=>Ye("rotaP",(e,t,n)=>{e.fillStyle=Pn,e.fillRect(0,0,t,n),e.strokeStyle=Yi,e.lineWidth=9,e.setLineDash([20,15]),e.beginPath(),e.moveTo(t*.2,0),e.bezierCurveTo(t*1.05,n*.35,t*-.05,n*.55,t*.7,n*.78),e.stroke(),e.setLineDash([]),e.strokeStyle="#f2b632",e.lineWidth=12;let i=t*.72,s=n*.82;e.beginPath(),e.moveTo(i-20,s-20),e.lineTo(i+20,s+20),e.moveTo(i+20,s-20),e.lineTo(i-20,s+20),e.stroke()}),Qg=()=>[r(c(.92,.4,1.34,.14),Pn,0,.2,.18),r(c(.96,.12,1.38,.04),kt,0,.06,.18),r(c(.7,.2,.2,.06),E(),0,.18,.8)],Ju=()=>[-1,1].flatMap(e=>[0,1,2].map(t=>r(c(.06,.13,.5-t*.1,.03),t%2?_t(Yi):Qt,e*.53,.62+t*.14,-.22-t*.05,.5,e*-.25)));$n.push(["Botas de Mil L\xE9guas",()=>[r(c(.9,.98,.96,.1),Pn,0,.55,0),r(c(1.08,.3,1.12,.1),bs(),0,.98,0),r(c(1.1,.07,1.14,.02),E(),0,.83,0),r(c(.95,.13,1.01,.03),kt,0,.46,0),...Qg(),ko(0,.5,.52,.36),...Ju()]]);$n.push(["Botas de Mil L\xE9guas, corte feminino",()=>[r(c(.88,1.02,.94,.1),Pn,0,.7,0),r(c(.99,.24,1.03,.09),bs(),0,1.12,0),r(c(1.01,.06,1.05,.02),E(),0,1,0),r(c(.92,.1,.98,.03),kt,0,.5,0),ko(0,.7,.49,.34),...Ju(),r(c(.78,.34,1.02,.14),Pn,0,.26,.26,.16),r(c(.4,.38,.34,.05),kt,0,.17,-.26),r(c(.8,.07,.72,.03),kt,0,.05,.46)]]);aa.push(["B\xFAssola do Norte",()=>[...Array.from({length:13},(e,t)=>{let n=(t-6)/6;return r(pt(.07,.026),E(),n*.52,.3+Math.abs(n)**1.7*.58,.6-Math.abs(n)**3*.06,0,t%2?.9:0,n)}),r(x(.29,.29,.1,24),E(),0,0,.66,w/2),r(x(.235,.235,.04,24),_t("#fbf3dc"),0,0,.715,w/2),...[0,1,2,3].map(e=>r(c(.03,.07,.02,.005),It,Math.sin(e*w/2)*.18,Math.cos(e*w/2)*.18,.735,0,0,-e*w/2)),dt(at(r(q(.055,.19,4),"#d3122f",0,.09,0),r(q(.055,.19,4),"#33507a",0,-.09,0,w)),0,0,.76,0,0,-.5),r(k(.035,8),E(),0,0,.79),r(pt(.08,.03),E(),0,.33,.66)]]);var t_=()=>{let e="#6fbf73",t="#3f8f5c",n="#f3e2ae",i=r(de("casco",()=>new Mi(.44,20,14)),Tf("cartaA"),0,-.12,-.12);return i.scale.set(1,.82,1.02),at(i,r(pt(.43,.065),_t(Ke),0,-.2,-.1,w/2),r(c(.6,.16,.62,.08),n,0,-.32,-.08),r(c(.54,.48,.46,.19),e,0,.2,.32),...[-1,1].flatMap(s=>[r(k(.095,10),"#fff",s*.15,.27,.53),r(k(.062,10),It,s*.145,.27,.595),r(k(.02,6),"#fff",s*.145+.025,.3,.65),r(c(.08,.05,.03,.02),"#f29a8a",s*.19,.13,.545),r(c(.3,.12,.22,.06),e,s*.44,-.24,.2,0,s*-.5,s*-.35),r(c(.22,.11,.2,.05),e,s*.34,-.34,-.42,0,s*.5,s*-.2)]),r(c(.16,.03,.03,.01),t,0,.1,.56),r(q(.07,.2,6),e,0,-.28,-.6,-w/2),dt(at(r(x(.34,.34,.05,20),Ke,0,0,0),r(x(.18,.21,.2,16),Ke,0,.12,0),r(x(.215,.215,.06,16),E(),0,.05,0)),0,.46,.3,-.08,0,.1))};Zn.push(["Tartaruguinha da Bolha",()=>{let e=Zn.find(n=>n[0]==="Drag\xE3ozinho da Bolha")[1](),t=e[1];return t.remove(t.children[0]),t.add(t_()),e}]);var e_={onda:"M1 16c4 0 4-10 11-10 6 0 8 6 4 8-3 1-4-2-2-3-6-1-6 6 0 7 4 0 6-3 9-3v6H1z",raio:"M14 1 4 14h6l-2 9 12-14h-7z",gota:"M12 1c4 6 7 9 7 14a7 7 0 0 1-14 0c0-5 3-8 7-14z",lua:"M15 1a11 11 0 1 0 8 15A10 10 0 0 1 15 1z",estrela:"M12 1l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z",folha:"M21 3C9 3 3 9 3 21c12 0 18-6 18-18z",floco:"M10.5 1h3v22h-3z M1.700 7.800l1.500-2.600 19.100 11-1.500 2.600z M20.800 5.200l1.500 2.600-19.100 11-1.500-2.600z",chama:"M12 1c1 5 8 7 8 14a8 8 0 0 1-16 0c0-3 2-5 2-8 2 1 3 2 3 5 2-3 3-6 3-11z",caveira:"M12 2a9 9 0 0 0-5 16v4h10v-4A9 9 0 0 0 12 2zM8.500 9a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zm7 0a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z",ancora:"M10.500 9H7V6h2.500a3 3 0 1 1 5 0H17v3h-3.500v10c3 0 4-2 5-4h-2l3-5 3.500 5h-2c-1 5-5 8-9 8s-8-3-9-8H2l3.500-5 3 5h-2c1 2 2 4 4 4z",coracao:"M12 22C4 16 1 12 1 8a5.500 5.500 0 0 1 11-2 5.500 5.500 0 0 1 11 2c0 4-3 8-11 14z",sol:"M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 4.500 4.500 3l3 3L6 7.500zM16.500 18l1.500-1.500 3 3-1.500 1.500zM19.500 3 21 4.500l-3 3L16.500 6zM6 16.500 7.500 18l-3 3L3 19.500z",olho:"M1 12c5-9 17-9 22 0-5 9-17 9-22 0zm11-4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",cristal:"M12 1l7 8-7 14L5 9z",naipe:"M12 1c5 6 10 8 10 13a5 5 0 0 1-8.500 3c0 2 1 4 2.500 6H8c1.500-2 2.500-4 2.500-6A5 5 0 0 1 2 14C2 9 7 7 12 1z",pata:"M12 11c4 0 7 4 7 7.500s-4 4-7 2.500c-3 1.500-7 1-7-2.500S8 11 12 11zM4 6a2.300 3 0 1 0 .1 0zM9 1.500a2.300 3 0 1 0 .1 0zM15 1.500a2.300 3 0 1 0 .1 0zM20 6a2.300 3 0 1 0 .1 0z",vento:"M1 8h12a3 3 0 1 0-3-3H7a6 6 0 1 1 6 6H1zM1 14h16a4.500 4.500 0 1 1-4.500 4.500h3A1.500 1.500 0 1 0 17 17H1z",flor:"M12 2a4.500 4.500 0 0 1 4 6 4.500 4.500 0 1 1 0 8 4.500 4.500 0 1 1-8 0 4.500 4.500 0 1 1 0-8 4.500 4.500 0 0 1 4-6z",caneca:"M3 4h13v3h2.500A3.500 3.500 0 0 1 22 10.500v4a3.500 3.500 0 0 1-3.500 3.500H16v4H3zM16 10v5h3v-5z",torii:"M1 3h22v3h-3v3h1v2h-1v11h-3V11H7v11H4V11H3V9h1V6H1z",nota:"M8 4l14-3v16a4 3.500 0 1 1-3-3.300V6l-8 1.700V20a4 3.500 0 1 1-3-3.300z",cruz:"M4 1l8 8 8-8 3 3-8 8 8 8-3 3-8-8-8 8-3-3 8-8-8-8z",escama:"M2 2h20v8a10 12 0 0 1-20 0z",noz:"M4 8c0-4 4-6 7-6V0h2v2c3 0 7 2 7 6zM5 10h14c0 6-4 11-7 14-3-3-7-8-7-14z",concha:"M12 21 8 19l-7-9a11 9 0 0 1 22 0l-7 9z",espada:"M10.500 1h3v13H18v3h-4.500v6h-3v-6H6v-3h4.500z",raia:"M1 10h22v4H1z"},Si=(e,t,n,i,s,a,o=s)=>{e.save(),e.translate(n,i),e.scale(s/24,o/24),e.translate(-12,-12),e.fillStyle=a,e.fill(new Path2D(e_[t]),"evenodd"),e.restore()},Af=(e,t,n,i=4)=>Ye(["fx",e,t,n,i].join(),(s,a,o)=>{s.fillStyle=t,s.fillRect(0,0,a,o),s.fillStyle=n,s.fillRect(0,0,a,o*.07),s.fillRect(0,o*.93,a,o*.07);for(let l=0;l<i;l++)Si(s,e,(l+.5)*a/i,o/2,a*.17,n,o*.62)}),ra=(e,t,n,i=3)=>Ye(["es",e,t,n,i].join(),(s,a,o)=>{s.fillStyle=t,s.fillRect(0,0,a,o);for(let l=0;l<i;l++)for(let f=0;f<i;f++)Si(s,e,(f+(l%2?.75:.25))*a/i,(l+.5)*o/i,a/i*.5,n)}),Ti=(e,t,n)=>Ye(["di",e,t,n].join(),(i,s,a)=>{i.fillStyle=t,i.fillRect(0,0,s,a),Si(i,e,s/2,a/2,s*.62,n)}),ze=(e,t,n,i,s,a,o=.25,l=E())=>at(r(x(o,o,.08,24),l,i,s,a,w/2),r(de("ci"+o,()=>new qr(o*.9,24)),Ti(e,t,n),i,s,a+.045),r(pt(o,o*.16),l,i,s,a+.03)),wt=(e,t=.9)=>_t(e,{emissive:e,emissiveIntensity:t}),Yn=(e,t=.5)=>_t(e,{transparent:!0,opacity:t,roughness:.08}),ne=e=>_t(e,{roughness:.08,emissive:e,emissiveIntensity:.25}),ie=(e,t,n,i,s,a=1,o=0)=>{let l=r(de("oc"+e,()=>new cr(e)),t,n,i,s,0,0,o);return l.scale.y=a,l},At=(e,t,n,i,s,a=1,o=1,l=1,f=0,u=0,h=0)=>{let m=r(k(e,16),t,n,i,s,f,u,h);return m.scale.set(a,o,l),m},ft=(e,t)=>Array.from({length:e},(n,i)=>t(i,i/e*w*2)),Et=e=>[-1,1].flatMap(e),Ai=(e,t,...n)=>[r(x(.075,.085,e,10),t,0,e/2-1,0),...[0,.28].map(i=>r(x(.1,.1,.08,10),E(),0,i-.14,0)),r(k(.11,8),E(),0,-1,0),dt(at(...n),0,e-1,0)],Re=(e,t,n=.08)=>De("po"+e,n,i=>t.forEach(([s,a],o)=>i[o?"lineTo":"moveTo"](s,a)),.02),oa=(e,t,n)=>Et(i=>dt(at(r(De("as"+e,.07,s=>({morcego(){s.moveTo(0,.5),s.lineTo(1.1,1.35),s.lineTo(2,.5),s.quadraticCurveTo(1.6,.3,1.65,-.5),s.quadraticCurveTo(1.1,-.1,.95,-.9),s.quadraticCurveTo(.5,-.3,0,-.6)},borboleta(){s.moveTo(0,.1),s.bezierCurveTo(.3,1.7,1.9,1.9,1.8,.8),s.bezierCurveTo(1.75,.3,1.2,.1,.9,0),s.bezierCurveTo(1.7,-.3,1.3,-1.4,.7,-1.2),s.bezierCurveTo(.3,-1,.1,-.5,0,.1)},pena(){s.moveTo(0,.5),s.bezierCurveTo(.5,1.6,1.4,1.5,1.9,1.1),s.lineTo(1.65,.6),s.lineTo(1.75,.35),s.lineTo(1.4,.05),s.lineTo(1.45,-.25),s.lineTo(1.05,-.45),s.lineTo(1,-.75),s.lineTo(.5,-.75),s.lineTo(0,-.4)},folha(){s.moveTo(0,0),s.bezierCurveTo(.4,1.3,1.4,1.6,2,1.4),s.bezierCurveTo(1.9,.6,1.2,-.2,0,0),s.bezierCurveTo(.9,-.2,1.5,-.6,1.5,-1.2),s.bezierCurveTo(.7,-1.2,.1,-.7,0,0)}})[e](),.02),t),...n||[]),i*.25,.35,-.72,0,i>0?-.32:w+.32,0)),Ve=(e=kt)=>Et(t=>[r(c(.18,1.65,.09,.03),e,t*.62,.1,.52),r(c(.26,.2,.06,.03),E(),t*.62,.32,.57)]),n_=(e,t,n=1.2)=>[r(x(n,n,.1,30),e,0,.52,0),r(pt(n,.055),t,0,.52,0,w/2)],i_=(e=1,t=Ot)=>at(r(x(.5*e,.5*e,1*e,16),t),r(x(.56*e,.56*e,.5*e,16),t),...[-.33,.33].map(n=>r(x(.55*e,.55*e,.09*e,16),Rt(),0,n*e,0))),No=(e=1,t=Ot)=>at(r(x(.36*e,.36*e,.7*e,16),t),...[-.25,.2].map(n=>r(x(.38*e,.38*e,.08*e,16),E(),0,n*e,0)),r(pt(.22*e,.06*e),E(),.42*e,0,0),...ft(7,(n,i)=>r(k(.17*e,10),"#fff6df",Math.sin(i)*.2*e*(n?1:0),.4*e+n%2*.05,Math.cos(i)*.2*e*(n?1:0)))),ps=(e=1,t="#ffffff")=>at(...[[-.5,0,0,.32],[0,.12,0,.45],[.48,0,0,.34],[-.2,-.08,.22,.32],[.25,-.06,.22,.33],[.1,-.05,-.22,.34]].map(([n,i,s,a])=>r(k(+(a*e).toFixed(2),14),t,n*e,i*e,s*e))),s_=(e,t,n,i,s=["#ff5a1f","#ffb52e","#ffe27a"])=>ft(e,(a,o)=>r(q(.15,n*(a%2?.7:1),6),wt(s[a%s.length],.7),Math.sin(o)*t,i+n*(a%2?.35:.5),Math.cos(o)*t,Math.cos(o)*.14,0,-Math.sin(o)*.14)),je=(e=E())=>ft(13,t=>{let n=(t-6)/6;return r(pt(.07,.026),e,n*.52,.3+Math.abs(n)**1.7*.58,.6-Math.abs(n)**3*.06,0,t%2?.9:0,n)}),gn=(e,t)=>ft(15,n=>{let i=(n-7)/7;return r(k(.065,8),n%2?e:t,i*.56,.28+Math.abs(i)**1.8*.56,.63-Math.abs(i)**3*.05)}),pe=(...e)=>dt(at(...e),0,0,.68),r_=e=>{let t=e.c,n=e.d||t,i=e.b||"#fff3dc",s=e.y||It;return at(r(c(.5,.5,.44,.17),t,0,-.24,0),r(c(.34,.36,.08,.05),i,0,-.24,.2),r(c(.68,.58,.54,.2),t,0,.2,.04),...e.f==="bico"?[r(q(.12,.28,6),e.fc||"#f2a12e",0,.13,.4,w/2)]:e.f==="chato"?[r(c(.4,.13,.24,.05),e.fc||"#f2a12e",0,.1,.36)]:e.f==="nada"?[r(c(.16,.03,.03,.01),It,0,.08,.315)]:[r(c(.34,.24,.18,.08),i,0,.08,.32),r(k(.05,8),e.fc||It,0,.15,.42)],...Et(a=>[r(k(.095,10),"#fff",a*.17,.29,.28),r(k(.062,10),s,a*.165,.29,.345),r(k(.02,6),"#fff",a*.165+.025,.32,.4),r(c(.09,.05,.03,.02),"#f29a8a",a*.25,.15,.31),...({ponta:()=>[r(q(.15,.32,4),t,a*.23,.58,0,0,w/4,a*-.18),r(q(.08,.2,4),n,a*.23,.56,.07,0,w/4,a*-.18)],redonda:()=>[r(k(.14,12),t,a*.29,.5,0),r(k(.09,10),n,a*.29,.5,.08)],caida:()=>[r(c(.15,.42,.24,.07),n,a*.38,.2,.02,0,0,a*.14)],longa:()=>[r(c(.15,.56,.12,.06),t,a*.17,.7,0,0,0,a*-.12)],chifre:()=>[r(x(.03,.045,.42,6),ye(),a*.2,.66,0,0,0,a*-.3),r(x(.025,.03,.2,6),ye(),a*.34,.74,0,0,0,a*-1.1),r(c(.22,.13,.08,.04),t,a*.4,.42,0,0,0,a*.3)]}[e.o]||(()=>[]))(),...e.asa?[dt(at(r(De("asab",.05,o=>{o.moveTo(0,0),o.quadraticCurveTo(.15,.45,.55,.4),o.quadraticCurveTo(.5,.1,.35,-.05),o.quadraticCurveTo(.2,-.2,0,-.18)},.01),e.asa)),a*.22,-.1,-.12,0,a>0?-.35:w+.35,0)]:[r(c(.15,.28,.16,.06),e.p||t,a*.31,-.18,.1,-.7,0,a*.3)],...e.sp?[]:[r(c(.19,.13,.3,.05),e.p||n,a*.15,-.51,.08)]]),...({longo:()=>ft(6,a=>r(k(.06,8),t,.1+a*.075,-.4+Math.sin(a*.9)*.12+a*.03,-.26-a*.02)),peludo:()=>[At(.2,t,.18,-.2,-.38,.9,1.5,.9,-.4),At(.12,i,.22,.08,-.48,.9,1.1,.9,-.4)],curto:()=>[r(k(.1,8),i,0,-.35,-.28)],peixe:()=>[r(Re("rp",[[0,0],[.32,.24],[.24,0],[.32,-.24]],.05),n,.02,-.3,-.3,0,1)]}[e.r]||(()=>[]))(),...e.x||[])},a_=e=>()=>{let t=Zn.find(i=>i[0]==="Drag\xE3ozinho da Bolha")[1](),n=t[1];return n.remove(n.children[0]),n.add(e()),t},o_=(e,t)=>(n,i,s)=>{let a=e.l,o=f=>{for(let u of[0,1])n.save(),u&&(n.translate(i,0),n.scale(-1,1)),f(),n.restore()},l=e.mt||"#f2b632";if(e.st===3){n.fillStyle=e.c,n.fillRect(0,0,i,s),n.fillStyle=a,n.beginPath(),n.moveTo(i*.3,0),n.lineTo(i*.7,0),n.lineTo(i*.5,s*(t?.26:.34)),n.fill(),n.strokeStyle=e.a,n.lineWidth=i*.09,n.beginPath(),n.moveTo(i*.74,-4),n.lineTo(i*.3,s*.8),n.stroke(),n.beginPath(),n.moveTo(i*.26,-4),n.lineTo(i*.52,s*.4),n.stroke(),Si(n,e.ic,i*.76,s*.42,i*.2,a);return}if(e.st===2){n.fillStyle=e.c,n.fillRect(0,0,i,s),n.strokeStyle=e.d,n.lineWidth=7,n.beginPath(),t?(n.moveTo(i*.12,s*.1),n.quadraticCurveTo(i*.14,s*.44,i*.5,s*.42),n.quadraticCurveTo(i*.86,s*.44,i*.88,s*.1)):(n.moveTo(i*.08,s*.46),n.lineTo(i*.5,s*.54),n.lineTo(i*.92,s*.46),n.moveTo(i*.5,s*.54),n.lineTo(i*.5,s)),n.moveTo(i*.12,s*.7),n.lineTo(i*.88,s*.7),n.stroke(),Si(n,e.ic,i*.5,s*.25,i*.3,e.a);return}if(!t){n.fillStyle=a,n.fillRect(0,0,i,s),n.strokeStyle="#00000030",n.lineWidth=6,n.beginPath(),n.moveTo(i*.3,0),n.lineTo(i*.5,s*.36),n.lineTo(i*.7,0),n.moveTo(i*.5,s*.36),n.lineTo(i*.5,s),n.stroke(),e.st===1&&Si(n,e.ic,i*.5,s*.62,i*.24,e.a);return}n.fillStyle=e.d,n.fillRect(0,0,i,s),n.fillStyle=a,n.beginPath(),n.moveTo(i*.1,0),n.lineTo(i*.9,0),n.quadraticCurveTo(i*.84,s*.31,i*.5,s*.27),n.quadraticCurveTo(i*.16,s*.31,i*.1,0),n.fill(),n.strokeStyle=l,n.lineWidth=8,n.beginPath(),n.moveTo(i*.13,s*.16),n.quadraticCurveTo(i*.24,s*.29,i*.5,s*.27),n.quadraticCurveTo(i*.76,s*.29,i*.87,s*.16),n.stroke(),o(()=>{n.fillStyle=e.c,n.beginPath(),n.moveTo(0,0),n.lineTo(i*.12,0),n.quadraticCurveTo(i*.14,s*.36,i*.32,s*.62),n.quadraticCurveTo(i*.28,s*.84,i*.2,s),n.lineTo(0,s),n.fill(),n.strokeStyle=l,n.beginPath(),n.moveTo(i*.12,0),n.quadraticCurveTo(i*.14,s*.36,i*.32,s*.62),n.quadraticCurveTo(i*.28,s*.84,i*.2,s),n.stroke()}),Si(n,e.ic,i*.5,s*.5,i*.2,e.a)},Ru=(e,t)=>()=>{let n=e.mt?_t(e.mt,{metalness:.35,roughness:.35}):E(),i=Af(e.ic,e.l,e.d),s=e.pl||[e.l,e.a,e.l],a=[r(c(1.82,.26,1.07,.05),e.st===3?e.a:kt,0,-.72,0),ze(e.ic,e.d,e.l,0,-.72,.55,.21,n),...e.st===3?[r(c(.2,.62,.08,.03),e.a,.42,-1.1,.58,.06,0,.12)]:[r(c(.34,.38,.22,.07),e.d,.66,-.92,.5),r(c(.36,.14,.24,.04),n,.66,-.78,.51)]],o=Et(h=>t&&e.st!==2?[r(c(.84,.5,.86,.22),e.c,h*1.17,.7,0),r(c(.76,.09,.78,.03),n,h*1.17,.44,0)]:e.st===2?[r(c(.86,.4,.9,.16),e.a,h*1.19,.8,0),r(c(.78,.2,.84,.08),e.c,h*1.2,.52,0),r(c(.9,.07,.94,.02),n,h*1.19,.64,0),...t?[]:[r(q(.12,.34,6),n,h*1.3,1.1,0,0,0,h*-.4)]]:e.st===1?[r(c(.7,.34,.8,.1),e.c,h*1.17,.68,0),r(c(.72,.08,.82,.02),n,h*1.17,.5,0)]:e.st===3?[r(c(.98,.16,.92,.06),e.c,h*1.2,.9,0,0,0,h*-.14),r(c(.1,.17,.94,.03),e.a,h*1.66,.83,0)]:[]),l=t?[...Et(h=>[r(c(.14,1,1.02,.05),e.c,h*.99,-1.28,-.12,0,0,h*.24),r(c(.1,1,.1,.03),n,h*1,-1.28,.4,0,0,h*.24)]),r(c(1.85,1.05,.14,.05),e.c,0,-1.3,-.56,.16),r(c(1.95,.26,.17,.03),i,0,-1.76,-.63,.16)]:e.st===1?[...Et(h=>r(c(.6,.42,.1,.05),e.c,h*.58,-1.03,.5,.06)),r(c(1.72,.42,.12,.05),e.c,0,-1.03,-.5,-.06)]:e.st===2?[...[-1,0,1].flatMap(h=>[r(c(.52,.62,.12,.05),h?e.c:e.a,h*.57,-1.14,.53,.08),r(c(.52,.08,.14,.02),n,h*.57,-1.42,.55,.08)]),r(c(1.74,.62,.12,.05),e.c,0,-1.14,-.53,-.08),...Et(h=>r(c(.12,.62,.98,.05),e.a,h*.92,-1.14,0,0,0,h*.12))]:[...qn(e.c,n,1,.12),...Et(h=>r(c(.6,.24,.13,.04),i,h*.68,-1.68,.56,.06,0,h*.12))],f=e.st===4?ri(14,t?.98:1.02,.56,.9,t?.82:1,s):e.st===3||e.st===1?[]:Wi(e.d,.4),u=t||e.st===2||e.st===3?[]:e.st===1?Et(h=>[r(c(.5,1.72,.1,.04),e.c,h*.61,0,.47),r(c(.07,1.72,.12,.03),n,h*.36,0,.48)]):[...Xi(e.c,n),...e.st===0?ia(n):[],...Et(h=>ft(3,m=>r(x(.07,.07,.05,10),n,h*.8,.1-m*.24,.54,w/2)))];return{t:["liso",e.l],ld:e.c,mg:["liso",t&&e.st!==2&&e.st!==3||e.st===1?e.l:e.st===2?e.d:e.c],pu:e.st===2?e.a:i,fr:o_(e,t),p:[...u,...f,...o,...l,...a]}},Pu=(e,t)=>({pn:n=>{let i=E();return[r(c(.86,1.02,.92,.1),e.st%2?ra(e.ic,e.d,e.cl||e.c):e.d,0,-.51,0),r(c(.07,1,.2,.02),e.a,n*.43,-.51,0),...t?[r(c(.9,.08,.96,.02),i,0,-.94,0)]:e.st===2?[r(c(.6,.42,.16,.08),e.a,0,-.66,.45),r(c(.64,.07,.18,.02),i,0,-.46,.45)]:e.st%2?[r(c(.9,.09,.96,.02),e.a,0,-.92,0)]:[ze(e.ic,e.l,e.d,0,-.68,.47,.2),r(c(.9,.09,.96,.02),e.a,0,-.94,0)]]},te:t?()=>[r(c(1.88,.34,1.14,.12),e.c,0,-.95,0),r(c(2.06,.34,1.3,.1),Af(e.ic,e.l,e.d,5),0,-1.17,0),r(c(2.12,.07,1.36,.03),E(),0,-1.33,0),r(c(2.18,.2,1.42,.08),e.d,0,-1.42,0)]:null}),Iu=(e,t)=>()=>{let n=t?.7:.55,i=t?1.02:.98,s=t?.98:1,a=e.b||0,o=e.bc||e.d,l=t?1.12:.98,f=t?[r(c(.78,.34,1.02,.14),o,0,.26,.26,.16),r(c(.4,.38,.34,.05),kt,0,.17,-.26),r(c(.8,.07,.72,.03),kt,0,.05,.46)]:[r(c(.92,.4,1.34,.14),o,0,.2,.18),r(c(.96,.12,1.38,.04),kt,0,.06,.18)];return[r(c(.89,i,.95,.1),o,0,n,0),...a===1?ri(10,.44,.46,l,.78,e.pl||[e.l,e.a,e.l]):a===3?[0,1,2].map(u=>r(c(.93,.09,.99,.03),u%2?e.a:e.l,0,.42+u*.24,0,0,0,u%2?.08:-.08)):[r(c(1.08*s,.28,1.12*s,.09),Af(e.ic,e.l,e.d,3),0,l,0),r(c(1.1*s,.07,1.14*s,.02),E(),0,l-.15,0)],...a===2?[r(c(.6,.5,.14,.08),e.a,0,.62,.47),r(c(.7,.2,.24,.07),e.a,0,.25,.8),r(q(.09,.24,6),E(),0,.9,.52)]:a===4?Et(u=>ft(3,h=>r(c(.06,.13,.5-h*.1,.03),h%2?e.a:e.l,u*.53,.55+h*.14,-.22-h*.05,.5,u*-.25))):[r(c(.95,.12,1.01,.03),e.a,0,.46,0),ie(.12,ne(e.a),0,.47,.55)],...f]},Ef=[],$u=new Set([23]),ue=e=>{let t=e.n;$u.add(qi.length),qi.push([t[0],()=>e.ch(e)]),As.push([t[1],()=>e.cs(e)]),Jn.push([t[2],Ru(e,0)],[t[2]+", corte feminino",Ru(e,1)]),Es.push([t[3],()=>e.ma(e)]),Ts.push([t[4],Pu(e,0)],[t[4]+", corte feminino",Pu(e,1)]),$n.push([t[5],Iu(e,0)],[t[5]+", corte feminino",Iu(e,1)]),aa.push([t[6],()=>e.cl2(e)]),Zn.push([t[7],a_(()=>r_(e.pt))]),Ef.push({ch:t[0],cs:t[1],rp:t[2],ma:t[3],ca:t[4],bt:t[5],cl:t[6],pt:t[7]})};ue({n:["Galhada do Grande Cervo","Manto do Urso Pardo","Casaco da Segunda Ca\xE7a","Besta do Ca\xE7ador","Cal\xE7a da Trilha","Botas do Rastreador","Apito de Ca\xE7a","Cervinho da Bolha"],c:"#3f7a3a",d:"#27502a",a:"#d98a2b",l:"#efe0c0",ic:"pata",st:4,b:1,pl:["#6b4527","#8a5a34","#543420"],ch:()=>[r(c(1.6,.5,1.48,.18),"#6b4527",0,.66,0),r(c(1.64,.14,1.52,.05),"#3f7a3a",0,.46,0),ze("pata","#d98a2b","#27502a",0,.7,.76,.26),...Et(e=>[...Mf(e,1.35).map(t=>(t.position.x+=e*.48,t.position.y+=.95,t)),dt(at(r(q(.1,.62,7),ye())),e*1.05,1.75,0,0,0,e*-.95),dt(at(r(q(.09,.5,7),ye())),e*.45,2.05,0,0,0,e*.4),dt(at(r(q(.08,.44,7),ye())),e*.7,1.35,.25,.9,0,e*-.3),r(c(.34,.2,.12,.06),"#8a5a34",e*.9,.72,0,0,0,e*.35)])],cs:()=>[...ri(16,1.05,.6,.9,1.05,["#6b4527","#8a5a34","#543420"]),dt(at(r(c(2,2.3,.22,.1),"#6b4527",0,-1.1,0),...ft(12,e=>r(c(.44,.5,.2,.1),["#8a5a34","#543420"][e%2],-.75+e%4*.5,-.5-(e/4|0)*.62,-.14,.2)),r(c(.9,.74,.6,.24),"#6b4527",0,.3,-.2),r(c(.42,.3,.24,.1),"#b98a5c",0,.18,-.56),r(k(.08,8),It,0,.28,-.7),...Et(e=>[r(k(.17,10),"#6b4527",e*.4,.68,-.15),r(k(.06,8),wt("#ffb52e",.5),e*.2,.42,-.51)])),0,.5,-.82,.12)],ma:()=>[r(c(.2,.3,1.9,.05),Ot,0,.3,.5),r(c(.24,.12,1.3,.04),E(),0,.46,.55),...Et(e=>[r(c(1,.14,.16,.05),Ce,e*.5,.4,1.25,0,e*.35),r(q(.07,.22,6),ye(),e*1.02,.4,1.06,0,0,e*-w/2),r(x(.015,.015,1.1,5),Qt,e*.5,.42,.75,w/2,0,e*-1.05)]),r(x(.035,.035,1.7,6),Qt,0,.55,.8,w/2),r(q(.1,.3,4),Rt(),0,.55,1.75,w/2),r(c(.04,.24,.3,.02),"#d98a2b",0,.58,.05)],cl2:()=>[...gn("#d98a2b",Ot),pe(r(x(.1,.1,.46,12),ye(),0,.02,0,0,0,w/2.6),r(x(.125,.125,.08,12),E(),.12,.06,0,0,0,w/2.6),r(k(.13,10),ye(),-.2,-.05,0))],pt:{c:"#b8743c",d:"#8a5228",o:"chifre",r:"curto",x:[...[[-.12,-.1],[.1,-.2],[.02,-.38]].map(([e,t])=>r(k(.035,6),"#fff3dc",e,t,-.22)),...ft(3,e=>r(k(.03,6),"#fff3dc",-.14+e*.14,.45,.2))]}});ue({n:["Turbante do Rubi","Pilha do Tesouro","Casaco do Rei do Ouro","Picareta de Ouro","Cal\xE7a das Joias","Botas do Cofre","Medalh\xE3o do Rubi","Ratinho da Bolha"],c:"#b3202f",d:"#6d1020",a:"#f2b632",l:"#fbe9bd",ic:"cristal",st:0,ch:()=>[r(c(1.66,.5,1.56,.22),"#fbe9bd",0,.62,0),...[0,1,2].map(e=>At(.72,e%2?"#b3202f":"#fbe9bd",0,.82+e*.18,0,1.12-e*.2,.4,1.08-e*.2,0,0,e%2?.16:-.16)),ie(.3,Pe("#d3122f"),0,.82,.88,1.25),r(pt(.3,.06),E(),0,.82,.84),dt(Uo("#b3202f"),0,1,.75,-.25,0,-.1,.95),...Et(e=>ft(4,t=>r(k(.075,8),"#fff6df",e*(.42+t*.13),.72-t*.02,.84-t*.12)))],cs:()=>[r(c(1.6,1.2,.8,.1),Ce,0,-.05,-.95),...[-.6,.6].map(e=>r(c(.16,1.26,.86,.04),E(),e,-.05,-.95)),r(c(1.66,.12,.86,.03),E(),0,.5,-.95),ze("cristal","#6d1020","#f2b632",0,0,-1.32,.01),ie(.26,Pe("#d3122f"),0,-.02,-1.4),...ft(22,e=>{let t=e*2.4,n=.62*Math.sqrt(e/22);return Rn(Math.sin(t)*n*1.1,.62+(.62-n)*.75,-.95+Math.cos(t)*n*.6,Math.cos(e*3)*.8,Math.sin(e*5)*.8,1.15)}),Fn(mn[1],.3,1,-1,.2),Fn(mn[3],-.32,.9,-1.05,.18),Fn(mn[2],.05,1.18,-.9,.17),...Ve()],ma:()=>Ai(3,Ot,r(c(.3,.3,.3,.06),E(),0,-.1,0),...Et(e=>r(q(.17,1.05,4),E(),e*.62,-.18,0,0,w/4,e*-1.75)),ie(.15,Pe("#d3122f"),0,-.1,.2)),cl2:()=>[...je(),pe(r(x(.32,.32,.09,8),E(),0,-.08,0,w/2),ie(.2,Pe("#d3122f"),0,-.08,.08,1.2),...ft(8,(e,t)=>r(k(.04,6),"#fff6df",Math.sin(t)*.27,-.08+Math.cos(t)*.27,.06)))],pt:{c:"#9a9aa6",d:"#e7a9a9",o:"redonda",r:"longo",fc:"#e07a7a",x:[Rn(0,-.18,.4,0,0,1.2)]}});ue({n:["Chap\xE9u do Piloto das Mar\xE9s","Velas do Descobridor","Jaqueta da Segunda Rota","Luneta das Estrelas","Cal\xE7a do Horizonte","Botas de Conv\xE9s Alto","Ampulheta do Tempo","Gaivotinha da Bolha"],c:"#157f86",d:"#0d4a55",a:"#ef7f2d",l:"#f7ecd2",ic:"estrela",st:4,b:4,pl:["#f7ecd2","#e8d3a6","#fff8e6"],ch:()=>[r(c(1.56,.78,1.46,.3),Ce,0,.66,0),r(c(1.6,.18,1.5,.06),"#ef7f2d",0,.4,0),...Et(e=>[r(x(.32,.32,.22,18),E(),e*.36,.72,.76,w/2),r(x(.25,.25,.06,18),ne("#5fd0e0"),e*.36,.72,.88,w/2),r(c(.2,.72,.62,.09),Ce,e*.8,.12,0),r(k(.1,8),E(),e*.9,-.1,.1)]),r(c(.18,.1,.12,.03),E(),0,.74,.82),dt(at(r(Re("vela",[[0,0],[.75,.12],[0,1.05]]),"#f7ecd2"),r(Re("vel2",[[0,.1],[-.42,.15],[0,.9]]),"#ef7f2d"),r(x(.04,.04,1.35,6),Ot,0,.5,.03),At(.4,Ot,.08,-.12,.03,1.3,.4,.6)),0,1.18,0)],cs:()=>[r(x(.07,.07,3,8),Ot,0,.55,-.75),...[[1.75,1.5,"#f7ecd2"],[.55,1.9,"#ef7f2d"]].flatMap(([e,t,n])=>[r(c(t+.3,.09,.09,.03),Ce,0,e+.45,-.8),At(.6,n,0,e,-.98,t/1.2,.72,.28),r(c(t+.2,.07,.07,.02),Ce,0,e-.42,-.8)]),r(Re("flam",[[0,0],[.6,-.14],[0,-.3]],.03),"#157f86",0,2.32,-.75),...Ve()],ma:()=>[dt(at(r(x(.2,.17,.7,14),Ce,0,0,0),r(x(.15,.15,.6,14),E(),0,-.6,0),r(x(.26,.22,.6,14),E(),0,.6,0),r(x(.28,.28,.1,14),"#ef7f2d",0,.88,0),r(x(.22,.22,.05,14),ne("#5fd0e0"),0,.94,0),ie(.09,wt("#ffe27a"),0,1.2,0),ie(.07,wt("#ffe27a"),.3,1.32,.05),ie(.06,wt("#ffe27a"),-.25,1.4,0)),0,.35,.1,.5)],cl2:()=>[...je(),pe(...[.24,-.34].map(e=>r(x(.2,.2,.06,14),E(),0,e,0)),r(q(.16,.28,12),Yn("#bfeaff",.7),0,.08,0,w),r(q(.16,.28,12),_t("#f0c46a"),0,-.18,0),...Et(e=>r(x(.02,.02,.56,6),E(),e*.17,-.05,0)))],pt:{c:"#fbfbf6",d:"#8d9aa5",asa:"#9fb0bb",f:"bico",p:"#ef7f2d",x:[r(c(.5,.1,.42,.05),"#157f86",0,.5,.02),r(c(.32,.12,.3,.05),"#f7ecd2",0,.58,.02)]}});ue({n:["Bic\xF3rnio da Almirante","Bandeira da Tripula\xE7\xE3o","Farda da Segunda Tripula\xE7\xE3o","Leme do Comando","Cal\xE7a do Conv\xE9s Azul","Botas da Farda","\xC2ncora de Ouro","Polvinho da Bolha"],c:"#1d3f8f",d:"#14285c",a:"#d7263d",l:"#ffffff",ic:"ancora",st:0,ch:()=>[r(gs("alm",1.45,1.05),"#1d3f8f",0,.42,.42,-.1),r(gs("alm",1.45,1.05),"#14285c",0,.42,-.42,.1),r(c(1.4,.34,.9,.12),"#14285c",0,.56,0),...Et(e=>ft(5,t=>r(k(.09,8),E(),e*(.12+t*.27),1.42-t*t*.045-t*.03,.5))),ze("ancora","#ffffff","#1d3f8f",0,.92,.62,.32),r(c(.2,.62,.08,.03),"#d7263d",.62,.86,.6,0,0,-.2),dt(Uo("#ffffff"),0,1.4,0,0,0,-.5,1),dt(Uo("#d7263d"),-.05,1.4,-.12,0,0,-.95,.9)],cs:()=>[r(x(.06,.06,3.2,8),Ot,.6,.6,-1.2,0,0,-.12),r(k(.13,10),E(),.8,2.2,-1.2),r(c(1.7,1.15,.06,.02),[...Array(4).fill(_t("#14285c")),...Array(2).fill(Ti("caveira","#14285c","#ffffff"))],-.22,1.35,-1.2,0,0,-.1),r(c(1.75,.09,.08,.02),"#d7263d",-.27,.77,-1.2,0,0,-.1),r(c(.5,.7,.8,.1),kt,.42,-.4,-.9),...Ve()],ma:()=>[dt(at(r(pt(.62,.09),Ot),r(pt(.42,.04),E()),r(x(.18,.18,.2,14),E(),0,0,0,w/2),...ft(8,(e,t)=>r(x(.045,.045,1.7,8),Ce,0,0,0,0,0,t/2)),...ft(8,(e,t)=>r(k(.09,8),E(),Math.sin(t)*.86,Math.cos(t)*.86,0))),0,.8,.12)],cl2:()=>[...je(),pe(r(x(.045,.045,.5,8),E(),0,-.08,0),r(x(.035,.035,.34,8),E(),0,.08,0,0,0,w/2),r(pt(.09,.03),E(),0,.24,0),r(pt(.23,.045,w),E(),0,-.12,0,0,0,w),...Et(e=>r(q(.07,.15,4),E(),e*.23,-.08,0)))],pt:{c:"#d7566a",d:"#a93448",b:"#ffc9cf",f:"nada",sp:1,x:[...ft(6,(e,t)=>r(c(.15,.34,.15,.07),e%2?"#d7566a":"#a93448",Math.sin(t)*.28,-.58,Math.cos(t)*.24,Math.cos(t)*-.4,0,Math.sin(t)*.4)),r(c(.62,.12,.5,.05),"#ffffff",0,.52,.03),r(c(.4,.16,.34,.06),"#1d3f8f",0,.63,.03)]}});ue({n:["Mand\xEDbula do Tubar\xE3o","Barbatana Vermelha","Casaco da Mar\xE9 Rubra","Tridente Rubro","Cal\xE7a das Ondas","Botas do Naufr\xE1gio","Dentes do Abismo","Tubar\xE3ozinho da Bolha"],c:"#a3182b",d:"#4f0d1b",a:"#5d7d94",l:"#e9eef0",ic:"onda",st:2,b:2,bc:"#2f3f4c",ch:()=>[r(c(1.66,.62,1.6,.24),"#5d7d94",0,.78,.02),r(c(1.5,.26,.7,.12),"#5d7d94",0,.72,.86),r(c(1.4,.12,.62,.05),"#e9eef0",0,.55,.86),...ft(8,e=>r(q(.085,.26,4),"#ffffff",-.56+e*.16,.4,1.1-Math.abs(e-3.5)*.05,w)),...Et(e=>[r(c(.2,1,1.1,.09),"#5d7d94",e*.8,.12,-.1),...ft(3,t=>r(q(.08,.24,4),"#ffffff",e*.76,-.38,.3-t*.24)),r(k(.12,10),wt("#ff3b3b",.5),e*.62,.86,.9),...ft(3,t=>r(c(.04,.3,.06,.02),"#4f0d1b",e*.91,.2,-.1-t*.16,.2))]),r(Re("barb",[[-.5,0],[.5,0],[-.35,1.05]],.14),"#5d7d94",.07,1.02,-.25,0,w/2)],cs:()=>[r(c(1.5,1.7,.3,.14),"#4f0d1b",0,.05,-.66),r(Re("barG",[[-.75,-.9],[0,-.7],[1.2,-1],[.35,1.35]],.16),"#a3182b",.08,.35,-.75,0,w/2),...[0,1,2].map(e=>r(q(.13,.4,5),"#e9eef0",0,-.5+e*.62,-.98,-w/2)),...Et(e=>dt(at(r(x(.05,.05,2.5,8),Ot),r(q(.14,.46,4),Rt(),0,1.4,0)),e*.5,.4,-.82,0,0,e*-.4)),...Ve()],ma:()=>Ai(3.3,_t("#5d7d94",{metalness:.4}),r(c(1,.14,.14,.05),E()),...[-1,0,1].flatMap(e=>[r(x(.055,.055,e?.6:.85,8),E(),e*.42,e?.32:.42,0),r(q(.14,.38,4),"#c51f35",e*.42,e?.76:1,0)]),ie(.14,Pe("#d3122f"),0,0,.12)),cl2:()=>[...gn("#4f0d1b","#5d7d94"),...ft(7,e=>r(q(e===3?.1:.07,e===3?.4:.26,4),"#ffffff",(e-3)*.14,.16+(e-3)**2*.022-(e===3?.08:0),.68,w))],pt:{c:"#5d7d94",d:"#46606f",b:"#e9eef0",f:"nada",r:"peixe",x:[r(Re("bt",[[-.14,0],[.16,0],[-.12,.34]],.06),"#46606f",.03,.44,0,0,w/2),...ft(4,e=>r(q(.03,.08,4),"#fff",-.09+e*.06,.03,.33,w))]}});ue({n:["Coroa das Ladys","Asas de Borboleta","Traje da Invas\xE3o","Leque das Ladys","Cal\xE7a das Rosas","Botas da Rainha","Gargantilha da Rosa","Gatinha da Bolha"],c:"#d23b86",d:"#7d1b57",a:"#f7b7d2",l:"#fff1f6",ic:"flor",st:0,ch:()=>[r(x(.82,.74,.3,24),E(),0,.72,0),...ft(8,(e,t)=>at(r(q(.13,e%2?.42:.72,5),E(),Math.sin(t)*.76,e%2?1.05:1.2,Math.cos(t)*.76),r(k(e%2?.07:.1,8),e%2?"#fff6df":Pe("#ff4f9a"),Math.sin(t)*.77,e%2?1.27:1.58,Math.cos(t)*.77))),...ft(9,e=>{let t=(e-4)*.4;return At(.17,["#d23b86","#fff1f6","#f7b7d2"][e%3],Math.sin(t)*.86,.66,Math.cos(t)*.86,1,.8,1)}),ie(.18,Pe("#ff4f9a"),0,.98,.82,1.3)],cs:()=>[...oa("borboleta","#d23b86",[r(De("asbi",.05,e=>{e.moveTo(.25,.3),e.bezierCurveTo(.5,1.3,1.5,1.5,1.5,.8),e.bezierCurveTo(1.3,.4,.8,.3,.25,.3)},.01),"#f7b7d2",0,0,.05),r(De("asbj",.17,e=>{e.moveTo(.25,.3),e.bezierCurveTo(.5,1.3,1.5,1.5,1.5,.8),e.bezierCurveTo(1.3,.4,.8,.3,.25,.3)},.01),"#f7b7d2",0,0,-.05),r(x(.18,.18,.2,14),E(),1.15,.95,.035,w/2),r(x(.14,.14,.2,14),"#fff1f6",.8,-.7,.035,w/2)]),r(c(.26,1.5,.22,.1),"#7d1b57",0,.2,-.68)],ma:()=>[r(x(.06,.06,.6,8),E(),0,.05,0),...ft(9,e=>{let t=(e-4)*.27;return dt(at(r(c(.26,1.1,.04,.02),e%2?"#f7b7d2":"#d23b86",0,.75,0),r(c(.27,.12,.05,.02),E(),0,1.3,0),r(c(.05,1.1,.06,.02),E(),0,.7,0)),0,.25,e*.012,0,0,-t)}),ie(.11,Pe("#ff4f9a"),0,.25,.12)],cl2:()=>[...ft(13,e=>{let t=(e-6)/6;return r(k(.07,8),"#fff6df",t*.5,.5+Math.abs(t)**2*.35,.62-Math.abs(t)**3*.06)}),pe(...ft(5,(e,t)=>At(.12,"#d23b86",Math.sin(t)*.13,.18+Math.cos(t)*.13,0,1,1,.6)),r(k(.08,8),E(),0,.18,.08),ie(.08,Pe("#ff4f9a"),0,-.12,0,1.5))],pt:{c:"#ffffff",d:"#f7b7d2",b:"#fff1f6",o:"ponta",r:"longo",fc:"#e87aa8",y:"#3a6fc0",x:[...Et(e=>At(.11,"#d23b86",.2+e*.1,.5,.2,1,.75,.6,0,0,e*.4)),r(k(.05,8),E(),.2,.5,.27)]}});ue({n:["Coroa da Lua Rubra","Asas da Noite Rubra","Sobretudo do Eclipse","Foice Lunar","Cal\xE7a das Sombras Rubras","Botas do Eclipse","Gota da Lua","Morceguinho da Bolha"],c:"#241a2b",d:"#120c18",a:"#c8152c",l:"#e6d8df",cl:"#5a1626",ic:"lua",st:0,ch:()=>[r(c(1.6,.34,1.5,.14),"#241a2b",0,.56,0),r(c(1.64,.09,1.54,.03),"#c8152c",0,.44,0),r(De("luaG",.14,e=>{e.absarc(0,0,.78,.45,w-.45,!0),e.absarc(0,.3,.74,w-.05,.05,!1)},.03),wt("#e0233a",.45),0,1.42,.1),...Et(e=>r(q(.13,.62,5),"#120c18",e*.66,.98,.25,0,0,e*-.25)),r(k(.2,14),wt("#ff4a5c",.6),0,1.45,.2),ze("caveira","#c8152c","#ffffff",0,.62,.76,.22)],cs:()=>[...oa("morcego","#c8152c",[r(x(.05,.05,1.45,6),"#120c18",.55,.93,.04,0,0,-.95),r(x(.04,.04,1.9,6),"#120c18",1,.25,.05,0,0,-.15),r(q(.08,.3,6),ye(),1.12,1.48,.03)]),r(c(.8,1.3,.24,.1),"#120c18",0,.1,-.62),ie(.18,Pe("#d3122f"),0,.4,-.78)],ma:()=>Ai(3.5,_t("#2b2030"),r(De("foice",.08,e=>{e.moveTo(-.1,0),e.quadraticCurveTo(.9,.35,1.35,-.75),e.quadraticCurveTo(.75,-.1,-.1,-.32)},.02),Rt(),0,.05,-.04),r(c(.28,.4,.22,.06),"#c8152c",0,-.08,0),ie(.12,Pe("#d3122f"),0,-.08,.14),r(q(.1,.34,5),Rt(),0,.28,0)),cl2:()=>[...je(_t("#5b5160",{metalness:.4})),pe(r(pt(.26,.06,w*1.35),E(),0,0,0,0,0,w*.82),At(.12,Pe("#d3122f"),0,-.02,.02,1,1.2,1),r(q(.115,.22,12),Pe("#d3122f"),0,.16,.02))],pt:{c:"#4a3558",d:"#c8152c",b:"#8a6a9c",o:"ponta",asa:"#2b1d36",f:"nada",y:"#a3122a",sp:1,x:Et(e=>r(q(.03,.09,4),"#fff",e*.06,.03,.33,w))}});ue({n:["Nuvem da Tormenta","Mastro Para-Raios","Capa de Lona","Raio do Capit\xE3o","Cal\xE7a de Tempestade","Galochas de Trov\xE3o","Gota do Temporal","Nuvenzinha da Bolha"],c:"#3d5a80",d:"#22354f",a:"#ffd23f",l:"#dfe8ef",ic:"raio",st:3,ch:()=>[dt(ps(1.45,"#7f91a5"),0,1.15,0),dt(ps(1,"#a9b8c6"),.1,1.55,.05),...[[-.62,.5,.5],[.1,.4,.85],[.7,.5,.35]].map(([e,t,n],i)=>r(Re("ra",[[.1,.55],[-.22,-.02],[0,-.02],[-.12,-.55],[.28,.12],[.05,.12]],.08),wt("#ffd23f",.7),e,t+.25,n,0,0,(i-1)*.2)),r(c(1.5,.2,1.4,.08),"#22354f",0,.52,0)],cs:()=>[r(x(.09,.12,3.2,10),Ot,0,.7,-.85),...[0,.7,1.4].map(e=>r(x(.17,.17,.14,12),E(),0,e,-.85)),r(x(.03,.05,.9,8),Rt(),0,2.7,-.85),r(k(.17,12),wt("#ffe27a",.9),0,2.35,-.85),...Et(e=>r(Re("rb",[[.1,.55],[-.22,-.02],[0,-.02],[-.12,-.55],[.28,.12],[.05,.12]],.08),wt("#ffd23f",.7),e*.6,2.1,-.88,0,0,e*.7,1)),r(c(1.7,.1,.1,.03),Ce,0,1.5,-.85),r(c(1.3,.8,.06,.02),"#dfe8ef",0,1.03,-.9,.1),...Ve()],ma:()=>[r(x(.09,.09,.5,10),"#22354f",0,0,0),r(x(.14,.14,.1,10),E(),0,.27,0),dt(at(r(Re("rc",[[.2,1.25],[-.42,.02],[-.02,.02],[-.2,-1.1],[.5,.3],[.1,.3]],.14),wt("#ffd23f",.75),0,0,-.07)),0,1.25,0)],cl2:()=>[...gn("#ffd23f","#3d5a80"),pe(r(k(.19,14),ne("#4aa3df"),0,-.08,0),r(q(.178,.34,14),ne("#4aa3df"),0,.13,0),r(Re("rd",[[.04,.16],[-.07,0],[0,0],[-.04,-.16],[.09,.04],[.02,.04]],.03),wt("#ffd23f"),0,-.07,.18))],pt:{c:"#c3d0db",d:"#9fb0bf",b:"#e9f0f5",f:"nada",sp:1,x:[...[[-.34,.28,-.05],[.34,.28,-.05],[-.18,.52,0],[.18,.54,-.02],[0,.58,.02],[-.3,-.2,-.1],[.3,-.2,-.1],[0,-.3,-.22]].map(([e,t,n])=>r(k(.2,12),"#c3d0db",e,t,n)),...[-1,0,1].map(e=>r(Re("re",[[.04,.16],[-.07,0],[0,0],[-.04,-.16],[.09,.04],[.02,.04]],.04),wt("#ffd23f"),e*.2,-.62,.05))]}});ue({n:["Coroa do Vulc\xE3o","Meteoros nas Costas","Coura\xE7a de Brasa","Espada de Fogo","Cal\xE7a de Cinzas","Botas de Lava","Brasa Eterna","F\xEAnix da Bolha"],c:"#3a2a2a",d:"#241717",a:"#ff6a1f",l:"#ffd27a",mt:"#ff9b2e",ic:"chama",st:2,b:2,ch:()=>[r(x(.55,1.05,.9,9),"#4a3434",0,.98,0),r(x(.5,.5,.06,12),wt("#ffb52e",1),0,1.43,0),...ft(5,(e,t)=>r(c(.15,.7,.08,.05),wt("#ff5a1f",.8),Math.sin(t+.3)*.84,.98,Math.cos(t+.3)*.84,Math.cos(t+.3)*-.5,0,Math.sin(t+.3)*.5)),...s_(7,.3,.8,1.4),r(c(1.66,.18,1.56,.07),"#241717",0,.5,0)],cs:()=>[...[[-.62,.9,.36],[.55,1.35,.44],[0,.2,.5]].flatMap(([e,t,n],i)=>[r(de("met"+n,()=>new Yr(n)),"#4a3434",e,t,-1.05,i,i),r(de("mel"+n,()=>new Yr(n*.86)),wt("#ff6a1f",.9),e,t+.03,-1,i+.5,i),...[0,1,2].map(s=>r(q(n*.55-s*.06,1-s*.2,7),wt(["#ff5a1f","#ffb52e","#ffe27a"][s],.6),e+.16+s*.05,t+.62+s*.12,-1.05-s*.05,0,0,-.35))]),r(c(1.1,1.2,.2,.08),"#241717",0,.1,-.62),...Ve("#241717")],ma:()=>[r(x(.08,.08,.6,10),"#241717",0,0,0),r(c(.8,.16,.24,.05),"#ff9b2e",0,.34,0),ie(.14,Pe("#ff5a1f"),0,.34,.14),r(c(.28,1.7,.09,.04),wt("#ff8a2e",.6),0,1.25,0),r(q(.2,.5,4),wt("#ffd27a",.6),0,2.3,0,0,w/4),...ft(7,e=>r(q(.13,.44,6),wt(["#ff5a1f","#ffb52e"][e%2],.8),(e%2?1:-1)*.2,.65+e*.23,0,0,0,(e%2?-1:1)*.7))],cl2:()=>[...je(_t("#5a4a44",{metalness:.4})),pe(r(pt(.22,.05),E(),0,-.05,0),At(.15,wt("#ff5a1f",.9),0,-.08,0),r(q(.13,.34,8),wt("#ffb52e",.9),0,.12,0),r(q(.07,.2,6),wt("#ffe27a",1),0,0,.11))],pt:{c:"#ff7a2e",d:"#d63d16",b:"#ffd27a",asa:"#d63d16",f:"bico",p:"#ffb52e",x:[...[-1,0,1].map(e=>r(q(.08,.36,5),wt(["#ffb52e","#ff5a1f","#ffb52e"][e+1],.6),e*.12,.62,0,0,0,e*-.35)),...[-1,0,1].map(e=>r(q(.08,.5,5),wt("#ff5a1f",.5),e*.12,-.38,-.4,-2.2,0,e*.3))]}});ue({n:["Ilha na Cabe\xE7a","Tiki Guardi\xE3o","Colete do N\xE1ufrago","Fac\xE3o da Selva","Cal\xE7a de Folhas","Sand\xE1lias da Ilha","Colar de Conchas","Caranguejinho da Bolha"],c:"#2f9e6b",d:"#1c5c46",a:"#ff8f5a",l:"#f7e3b0",ic:"folha",st:1,b:3,bc:"#c79a5e",ch:()=>[r(x(.95,1.12,.16,24),ne("#38b6c9"),0,.56,0),At(.82,"#f0d48a",0,.62,0,1,.42,1),r(x(.08,.12,.62,8),Ot,.15,1.15,0,0,0,-.2),r(x(.07,.08,.6,8),Ot,.22,1.65,0,0,0,.02),...ft(7,(e,t)=>dt(at(r(c(.62,.06,.26,.03),e%2?"#2f9e6b":"#56c271",.34,0,0,0,0,-.2),r(c(.42,.05,.2,.02),e%2?"#2f9e6b":"#56c271",.76,-.2,0,0,0,-.75)),.22,1.98,0,0,t)),...[[.12,.1],[.32,.08],[.22,-.14]].map(([e,t])=>r(k(.11,10),Ce,e,1.85,t)),r(c(.4,.16,.24,.05),Ot,-.45,.94,.3,0,.4),r(c(.42,.06,.26,.02),E(),-.45,.98,.3,0,.4),r(q(.12,.2,5),"#ff8f5a",-.1,.95,.6)],cs:()=>[r(c(1.3,2,.5,.16),Ot,0,.35,-.85),r(c(1.36,.2,.56,.06),"#ff8f5a",0,1.2,-.85),r(c(1.36,.16,.56,.06),"#2f9e6b",0,-.5,-.85),...Et(e=>[r(c(.36,.34,.1,.08),"#f7e3b0",e*.3,.72,-1.12),r(k(.1,8),It,e*.3,.7,-1.18),r(c(.44,.12,.12,.04),"#1c5c46",e*.3,.97,-1.13,0,0,e*-.25)]),r(c(.22,.5,.2,.08),"#ff8f5a",0,.42,-1.15),r(c(.86,.36,.1,.06),It,0,-.05,-1.1),...ft(5,e=>r(c(.12,.15,.08,.02),"#fff6df",-.3+e*.15,e%2?-.15:.05,-1.15)),...ft(5,e=>r(q(.13,.7,5),e%2?"#2f9e6b":"#56c271",(e-2)*.3,1.6,-.85,0,0,(e-2)*-.25)),...Ve()],ma:()=>[r(x(.09,.09,.6,8),Ot,0,0,0),r(c(.36,.1,.2,.04),E(),0,.33,0),r(De("facao",.07,e=>{e.moveTo(-.12,0),e.lineTo(.16,0),e.quadraticCurveTo(.42,1,.3,1.85),e.quadraticCurveTo(0,1.7,-.12,1.3)},.02),Rt(),0,.36,-.035),r(c(.18,.12,.18,.04),"#ff8f5a",0,-.3,0)],cl2:()=>[...gn("#f7e3b0","#ff8f5a"),...ft(5,e=>At(.1,["#fff1dc","#ffb99a"][e%2],(e-2)*.19,.14+(e-2)**2*.03,.68,1,1.2,.5)),pe(At(.17,"#ffb99a",0,-.02,0,1.15,1,.5),...ft(3,e=>r(c(.02,.24,.02,.005),"#e07a5a",(e-1)*.08,-.01,.085,0,0,(e-1)*-.35)))],pt:{c:"#ef5a3c",d:"#c83f25",b:"#ffb08a",f:"nada",sp:1,x:[...Et(e=>[At(.17,"#ef5a3c",e*.55,.1,.15,1,1.2,.7),r(q(.07,.2,5),"#c83f25",e*.5,.34,.15,0,0,e*.3),r(q(.06,.16,5),"#c83f25",e*.64,.3,.15,0,0,e*-.3),...ft(3,t=>r(c(.26,.07,.08,.03),"#c83f25",e*.36,-.42,-.14+t*.16,0,0,e*-.5))]),r(x(.03,.03,.3,5),Ot,.05,.6,0),...ft(4,(e,t)=>r(c(.24,.03,.09,.01),"#2f9e6b",.05+Math.cos(t)*.1,.74,Math.sin(t)*.1,0,-t,-.3))]}});ue({n:["Nemes do Fara\xF3","Disco do Deus Sol","T\xFAnica do Deserto","Cajado do Rei","Cal\xE7a das Dunas","Sand\xE1lias do Fara\xF3","Escaravelho Azul","Camelinho da Bolha"],c:"#e0b45c",d:"#1f4e9c",a:"#19a3a8",l:"#fdf3d6",ic:"olho",st:3,b:3,bc:"#c99a4b",ch:()=>{let e=Ye("nemes",(t,n,i)=>{for(let s=0;s<8;s++)t.fillStyle=s%2?"#1f4e9c":"#f2b632",t.fillRect(0,s*i/8,n,i/8+1)});return[r(c(1.6,.62,1.5,.24),e,0,.72,-.04),r(c(1.64,.16,1.54,.05),E(),0,.46,0),...Et(t=>[r(c(.32,1.35,.5,.1),e,t*.86,-.1,.05,0,0,t*.16),r(c(.34,.12,.52,.03),E(),t*.96,-.72,.05,0,0,t*.16)]),r(c(1.4,1.1,.24,.1),e,0,0,-.72),...[[.7,.86],[.95,.96],[1.2,.98],[1.38,.88]].map(([t,n],i)=>r(k(.13-i*.005,10),i>2?"#19a3a8":E(),0,t,n)),At(.24,"#19a3a8",0,1.12,.9,1.1,1,.3),...Et(t=>r(k(.03,6),Pe("#d3122f"),t*.05,1.42,.98))]},cs:()=>[r(x(.78,.78,.1,32),E(),0,1.1,-.95,w/2),r(x(.55,.55,.14,32),wt("#ff9b2e",.5),0,1.1,-.95,w/2),...ft(12,(e,t)=>r(q(.13,.5,4),e%2?"#19a3a8":E(),Math.sin(t)*1.02,1.1+Math.cos(t)*1.02,-.95,0,0,-t)),...Et(e=>ft(4,t=>r(c(.95-t*.13,.13,.07,.03),["#1f4e9c",E(),"#19a3a8",E()][t],e*(.95-t*.06),.25-t*.17,-.9,0,0,e*.22))),r(c(.7,1.3,.2,.08),"#1f4e9c",0,.1,-.62)],ma:()=>Ai(3.2,_t("#1f4e9c"),r(pt(.32,.08,w*1.25),E(),.3,.05,0,0,0,-.25),...ft(5,e=>r(x(.1,.1,.12,10),E(),0,-.2-e*.42,0)),ie(.12,ne("#19a3a8"),.3,.05,0)),cl2:()=>[...[0,1,2].flatMap(e=>ft(11,t=>{let n=(t-5)/5;return r(c(.12,.11,.05,.02),[E(),"#1f4e9c","#19a3a8"][(t+e)%3],n*(.46+e*.07),.52-e*.13+Math.abs(n)**1.8*.36,.6-Math.abs(n)**3*.06)})),pe(At(.17,ne("#19a3a8"),0,-.08,0,1,1.25,.6),...Et(e=>r(c(.24,.06,.03,.01),E(),e*.22,.03,0,0,0,e*.5)))],pt:{c:"#d9a866",d:"#b98545",b:"#f3d6a4",o:"redonda",r:"longo",f:"chato",fc:"#f3d6a4",x:[At(.2,"#d9a866",0,-0,-.3,1,1.1,.9),r(c(.44,.08,.36,.03),"#1f4e9c",0,-.04,-.26,-.3),r(c(.7,.1,.56,.04),E(),0,.44,.04)]}});ue({n:["Coroa de Galhos","Asas de Folha","Manto da Floresta","Cajado da Raiz","Cal\xE7a de Musgo","Botas de Casca","Bolota M\xE1gica","Raposinha da Bolha"],c:"#4c8a3f",d:"#2d4f2a",a:"#c96b2c",l:"#eadfb4",ic:"folha",st:4,b:1,bc:"#6b4a2c",pl:["#6fb04f","#4c8a3f","#93c565"],ch:()=>[r(pt(.8,.12),Ot,0,.6,0,w/2),...ft(12,(e,t)=>dt(at(r(cn("fo",.24,.1,2,.05),["#6fb04f","#93c565","#4c8a3f"][e%3])),Math.sin(t)*.86,.66,Math.cos(t)*.86,.3,t,.5)),...Et(e=>[r(x(.05,.09,1,7),Ot,e*.6,1.15,0,0,0,e*-.35),r(x(.04,.06,.55,7),Ot,e*.95,1.45,0,0,0,e*-1.05),r(x(.04,.05,.45,7),Ot,e*.6,1.6,.05,0,0,e*.35),...[[1.18,1.6],[.5,1.85],[.82,1.75]].map(([t,n],i)=>At(.16,["#6fb04f","#93c565","#c96b2c"][i],e*t,n,.03,1,.7,.5,0,0,e*.5))]),...[[0,.9,1.1],[.42,.8,.8],[-.42,.78,.75]].map(([e,t,n])=>dt(at(r(x(.08,.1,.24,8),"#fdf0d8",0,0,0),At(.22,"#d3422f",0,.16,0,1,.65,1),...[0,1,2].map(i=>r(k(.04,6),"#fff",(i-1)*.1,.25-(i%2?0:.03),.14))),e,.78,t,0,0,0,n))],cs:()=>[...oa("folha","#6fb04f",[r(c(.05,2,.12,.02),"#2d4f2a",.95,.75,.035,0,0,-.95),r(c(.05,1.7,.12,.02),"#2d4f2a",.8,-.55,.035,0,0,.9)]),r(x(.3,.36,1.6,10),Ot,0,.1,-.78),r(x(.22,.22,.05,14),"#e3b878",0,.92,-.78),...ft(4,e=>At(.14,"#93c565",e%2?.28:-.28,-.4+e*.3,-.95,1,.6,.5))],ma:()=>Ai(3.1,Ot,...ft(4,(e,t)=>r(x(.04,.07,.7,7),Ot,Math.sin(t)*.25,.25,Math.cos(t)*.25,Math.cos(t)*.5,0,Math.sin(t)*-.5)),r(k(.27,14),wt("#a8f06a",.6),0,.42,0),...ft(4,(e,t)=>At(.15,"#6fb04f",Math.sin(t+.7)*.38,.7,Math.cos(t+.7)*.38,1,.5,.6,0,t)),At(.13,"#c96b2c",.14,-.5,.05,1,.5,.6)),cl2:()=>[...gn(Ot,"#6fb04f"),pe(At(.18,"#d9a04e",0,-.1,0,1,1.25,1),r(q(.05,.12,6),"#8a5a28",0,-.36,0,w),At(.21,"#7a4a26",0,.07,0,1,.6,1),r(x(.03,.03,.14,6),Ot,0,.22,0))],pt:{c:"#e2762c",d:"#3a241a",b:"#fff3e0",o:"ponta",r:"peludo",p:"#3a241a",x:[At(.1,"#6fb04f",.2,.52,.15,1,.4,.6,0,0,.4)]}});ue({n:["Cata-Vento do Mestre","Pipa dos Ventos","Quimono da Brisa","Leque do Tuf\xE3o","Hakama do Vento","Sand\xE1lias Aladas","Sino da Brisa","Beija-Flor da Bolha"],c:"#7fd0d6",d:"#2b7a8c",a:"#f4f7f2",l:"#fff8e2",ic:"vento",st:3,b:4,ch:()=>[r(q(1.25,.62,28),"#fff8e2",0,.84,0),r(pt(1.24,.05),"#2b7a8c",0,.54,0,w/2),r(pt(.72,.035),"#7fd0d6",0,.81,0,w/2),r(x(.05,.05,.7,8),Ot,0,1.4,0),dt(at(...ft(4,(e,t)=>dt(at(r(Re("cv",[[0,0],[.62,0],[.42,.42]],.05),["#7fd0d6","#ff8fa3","#ffd766","#2b7a8c"][e])),0,0,0,0,0,t)),r(k(.1,10),E(),0,0,.06)),0,1.78,.1)],cs:()=>[dt(at(r(Re("pipa",[[0,1.5],[1.05,.45],[0,-1.2],[-1.05,.45]],.06),"#2b7a8c"),r(Re("pip2",[[0,1.25],[.83,.43],[0,.43]],.1),"#7fd0d6",0,0,-.02),r(Re("pip3",[[0,.38],[-.83,.38],[0,-.95]],.1),"#7fd0d6",0,0,-.02),r(Re("pip4",[[0,.38],[.83,.38],[0,-.95]],.1),"#fff8e2",0,0,-.02),r(Re("pip5",[[0,1.25],[-.83,.43],[0,.43]],.1),"#fff8e2",0,0,-.02),...ft(4,e=>dt(at(...Et(t=>r(q(.12,.24,4),["#ff8fa3","#ffd766"][e%2],t*.14,0,0,0,0,t*w/2))),Math.sin(e*1.4)*.18,-1.4-e*.3,.03))),0,.45,-.8,.08)],ma:()=>[r(x(.07,.07,.7,8),Ce,0,.05,0),...ft(7,e=>{let t=(e-3)*.33;return dt(at(r(At(.3,e%2?"#fff8e2":"#7fd0d6",0,.9,0,.75,2,.14).geometry,"#fff")).clear().add(At(.3,e%2?"#fff8e2":"#7fd0d6",0,.85,0,.75,1.9,.14),r(c(.04,1.2,.1,.01),E(),0,.65,0)),0,.3,e*.02,0,0,-t)}),ie(.1,ne("#2b7a8c"),0,.3,.14)],cl2:()=>[...gn("#2b7a8c","#fff8e2"),pe(r(x(.09,.21,.28,14),E(),0,-.02,0),r(pt(.21,.035),E(),0,-.16,0,w/2),r(k(.07,8),"#2b7a8c",0,-.2,0),r(c(.14,.26,.02,.01),"#fff8e2",0,-.4,0))],pt:{c:"#2fb39a",d:"#1c7f86",b:"#fff3dc",asa:"#7fd0d6",f:"nada",p:"#2b7a8c",x:[r(q(.045,.42,6),It,0,.1,.5,w/2),r(c(.42,.12,.05,.03),"#ff5a7a",0,-.03,.24),r(q(.12,.4,4),"#1c7f86",0,-.4,-.35,-2.2)]}});ue({n:["Chap\xE9u do Xerife","Viol\xE3o da Estrada","Colete Fora da Lei","La\xE7o do Vaqueiro","Cal\xE7a de Franjas","Botas com Esporas","Estrela do Xerife","Tatuzinho da Bolha"],c:"#8a5128",d:"#54301a",a:"#c8362b",l:"#f3dfb6",ic:"estrela",st:1,ch:()=>[At(1.3,"#8a5128",0,.55,0,1.05,.07,1),...Et(e=>At(.42,"#8a5128",e*1.12,.72,0,.5,.6,2.2,0,0,e*.5)),r(x(.55,.76,.85,18),"#8a5128",0,.98,0),At(.55,"#8a5128",0,1.4,0,1,.3,1),r(c(.2,.2,.9,.08),"#54301a",0,1.53,0),r(x(.78,.79,.2,20),"#c8362b",0,.7,0),ze("estrela","#c8362b","#f2b632",0,.86,.8,.27),...Et(e=>r(x(.03,.03,.9,5),"#54301a",e*.76,.1,.1))],cs:()=>[dt(at(At(.62,"#d98f45",0,-.5,0,1.1,1,.36),At(.48,"#d98f45",0,.12,0,1,.9,.45),r(x(.2,.2,.06,18),It,0,0,-.22,w/2),r(pt(.23,.03),E(),0,0,-.23),r(c(.18,1.6,.12,.04),"#54301a",0,1.2,-.04),r(c(.3,.42,.12,.05),"#8a5128",0,2.1,-.04),...Et(e=>ft(3,t=>r(k(.06,6),E(),e*.2,1.98+t*.13,-.04))),...[-1,0,1].map(e=>r(x(.012,.012,2.4,4),"#fff6df",e*.05,.75,-.26)),r(c(.4,.1,.08,.02),"#54301a",0,-.65,-.24)),.05,.1,-.85,0,0,-.55),r(c(.18,2.1,.08,.03),"#c8362b",0,.05,.55,0,0,.68)],ma:()=>[...[0,1,2].map(e=>r(pt(.42-e*.03,.05),"#d8b27a",0,.35-e*.02,.05+e*.09,.15*e)),r(x(.07,.07,.4,8),"#d8b27a",0,0,0),r(de("laco",()=>new En(.75,.045,8,30)),"#d8b27a",0,1.75,0,1.15,.2),r(x(.04,.04,1.1,6),"#d8b27a",.1,1.05,.05,0,0,.18)],cl2:()=>[r(c(1.2,.28,1,.12),"#c8362b",0,.94,.02),r(q(.4,.7,4),ra("estrela","#c8362b","#f3dfb6",3),0,.55,.45,w,w/4),pe(r(cn("xe",.27,.12,5,.06),E(),-0,.05,.06),...ft(5,(e,t)=>r(k(.05,6),E(),-Math.sin(t)*.27,.05+Math.cos(t)*.27,.1)))],pt:{c:"#c69a72",d:"#9a6f4c",b:"#f0d8bc",o:"redonda",r:"longo",x:[...ft(4,e=>r(x(.34-Math.abs(e-1.5)*.04,.34-Math.abs(e-1.5)*.04,.12,14),e%2?"#9a6f4c":"#b5855a",0,-.2,-.06-e*.12+.06,w/2)),r(x(.36,.36,.04,16),"#54301a",0,.5,.05),r(x(.18,.22,.2,12),"#54301a",0,.6,.05)]}});ue({n:["Farol dos Imposs\xEDveis","Vigia da Torre","Casaco do Faroleiro","Lampi\xE3o Sem Fim","Cal\xE7a de Rochedo","Botas da Maresia","Chave da Torre","Vaga-Lume da Bolha"],c:"#c62f35",d:"#1f3a55",a:"#ffd766",l:"#ffffff",ic:"sol",st:0,ch:()=>[r(x(.62,.95,.5,8),"#7b8590",0,.78,0),...[0,1,2,3].map(e=>r(x(.46-e*.05,.51-e*.05,.34,18),e%2?"#ffffff":"#c62f35",0,1+e*.33,0)),r(x(.46,.46,.08,18),"#1f3a55",0,2.2,0),r(x(.25,.25,.36,14),wt("#ffe27a",1),0,2.4,0),...ft(6,(e,t)=>r(x(.02,.02,.38,5),"#1f3a55",Math.sin(t)*.29,2.4,Math.cos(t)*.29)),r(q(.38,.3,16),"#c62f35",0,2.73,0),...Et(e=>r(q(.34,1.25,16),_t("#fff2b0",{transparent:!0,opacity:.35,emissive:"#ffe27a",emissiveIntensity:.5}),e*.85,2.4,0,0,0,e*w/2)),r(c(1.56,.2,1.46,.08),"#1f3a55",0,.48,0)].map(e=>(e.position.y>.5&&(e.position.y=.5+(e.position.y-.5)*.82),e)),cs:()=>[r(x(.85,.85,.24,28),E(),0,.45,-.8,w/2),r(x(.68,.68,.28,28),ne("#4aa3c9"),0,.45,-.8,w/2),r(c(1.36,.09,.34,.02),E(),0,.45,-.8),r(c(.09,1.36,.34,.02),E(),0,.45,-.8),...ft(8,(e,t)=>r(k(.08,8),"#1f3a55",Math.sin(t)*.77,.45+Math.cos(t)*.77,-.94)),r(c(1,.5,.4,.1),kt,0,-.62,-.7),...Ve()],ma:()=>[r(pt(.2,.04),E(),0,-.02,0),r(q(.36,.26,8),"#c62f35",0,-.22,0),r(x(.26,.26,.6,14),wt("#ffe27a",.9),0,-.62,0),...ft(4,(e,t)=>r(c(.07,.64,.07,.02),"#1f3a55",Math.sin(t+.78)*.28,-.62,Math.cos(t+.78)*.28)),r(x(.36,.36,.12,14),"#c62f35",0,-.96,0),r(pt(.36,.03),E(),0,-.9,0,w/2)],cl2:()=>[...je(),pe(r(pt(.15,.05),E(),0,.1,0),r(c(.09,.42,.09,.02),E(),0,-.24,0),r(c(.2,.08,.08,.02),"#c62f35",.1,-.4,0),r(c(.16,.08,.08,.02),"#c62f35",.08,-.27,0),ie(.08,wt("#ffe27a"),0,.1,0))],pt:{c:"#54442f",d:"#3b2f20",b:"#ffe27a",asa:_t("#d8f0ff",{transparent:!0,opacity:.7}),f:"nada",x:[At(.27,wt("#d8ff5a",1),0,-.34,-.22,1,.9,1),...Et(e=>[r(x(.018,.018,.34,5),"#3b2f20",e*.14,.6,.1,.2,0,e*-.3),r(k(.055,8),wt("#ffe27a",1),e*.2,.77,.14)])]}});ue({n:["Coroa de Gelo","Cristais da Geleira","Casaco Polar","Martelo da Nevasca","Cal\xE7a de Neve","Botas de Pele Branca","Cora\xE7\xE3o de Gelo","Pinguim da Bolha"],c:"#3f8fd0",d:"#1f4f86",a:"#bfeaff",l:"#f5fbff",mt:"#dfeaf2",ic:"floco",st:4,b:1,pl:["#ffffff","#e4f2fb","#cfe6f5"],ch:()=>[r(x(.82,.78,.24,20),Rt(),0,.62,0),...ft(10,(e,t)=>ie(.2,ne(e%2?"#bfeaff":"#6fc3f0"),Math.sin(t)*.78,e%2?.95:1.2,Math.cos(t)*.78,e%2?1.9:3.1,Math.sin(t)*-.12)),ze("floco","#1f4f86","#ffffff",0,.68,.84,.24,Rt()),...ri(20,.82,.8,.5,.66,["#ffffff","#e4f2fb","#cfe6f5"])],cs:()=>[...[[0,.9,3.3,.4,0],[-.55,.55,2.6,.32,.4],[.55,.55,2.6,.32,-.4],[-.95,.1,2.1,.26,.8],[.95,.1,2.1,.26,-.8]].map(([e,t,n,i,s],a)=>ie(i,ne(a%2?"#6fc3f0":"#bfeaff"),e,t+.2,-.9,n,s)),r(c(1.3,.7,.4,.14),"#1f4f86",0,-.1,-.72),...ri(12,.98,.56,.9,.7,["#ffffff","#e4f2fb","#cfe6f5"])],ma:()=>Ai(2.9,_t("#1f4f86"),r(c(1.25,.62,.62,.12),ne("#8fd3f5"),0,.05,0),...Et(e=>[r(c(.14,.7,.7,.06),Rt(),e*.5,.05,0),ie(.2,ne("#e9f8ff"),e*.78,.05,0,1)]),...ft(4,e=>ie(.12,ne("#bfeaff"),-.36+e*.24,.42,0,1.8)),r(x(.2,.2,.1,12),Rt(),0,-.35,0)),cl2:()=>[...je(Rt()),pe(r(De("corac",.12,e=>{e.moveTo(0,-.26),e.bezierCurveTo(-.45,.05,-.25,.36,0,.15),e.bezierCurveTo(.25,.36,.45,.05,0,-.26)},.03),ne("#6fc3f0"),0,-.02,-.02),ie(.06,ne("#ffffff"),-.08,.08,.16))],pt:{c:"#27374d",d:"#1b2738",b:"#ffffff",f:"bico",p:"#f2a12e",x:[r(c(.5,.34,.04,.06),"#ffffff",0,.2,.3),...Et(e=>[r(k(.075,10),It,e*.15,.27,.33),r(k(.022,6),"#fff",e*.15+.02,.3,.395),r(c(.1,.36,.2,.05),"#27374d",e*.32,-.2,0,0,0,e*.35)]),r(c(.62,.13,.52,.06),"#d7384a",0,-.02,.02),r(c(.13,.28,.07,.03),"#d7384a",.16,-.16,.27)]}});ue({n:["C\xFApula do Pal\xE1cio","Trono Dourado","Casaca do Pal\xE1cio","Cetro do Amorim","Cal\xE7a de Gala","Sapatos do Baile","Bras\xE3o Real","Pav\xE3ozinho da Bolha"],c:"#5a2a94",d:"#321558",a:"#f2b632",l:"#fff7e6",ic:"naipe",st:0,ch:()=>[r(x(.95,1,.24,24),"#fff7e6",0,.56,0),r(pt(.97,.05),E(),0,.68,0,w/2),r(x(.6,.6,.5,18),"#fff7e6",0,.92,0),...ft(8,(e,t)=>r(c(.13,.3,.05,.05),"#321558",Math.sin(t)*.6,.92,Math.cos(t)*.6,0,t)),At(.66,E(),0,1.35,0,1,.95,1),r(q(.2,.5,12),E(),0,2.05,0),r(k(.1,10),Pe("#8a45c9"),0,2.35,0),...ft(4,(e,t)=>at(r(x(.14,.14,.62,12),"#fff7e6",Math.sin(t+.78)*.86,.94,Math.cos(t+.78)*.86),At(.19,"#5a2a94",Math.sin(t+.78)*.86,1.3,Math.cos(t+.78)*.86,1,1.1,1),r(q(.05,.24,8),E(),Math.sin(t+.78)*.86,1.58,Math.cos(t+.78)*.86)))],cs:()=>[r(c(1.7,2.5,.24,.1),E(),0,.7,-.74),r(c(1.4,2.15,.3,.12),"#5a2a94",0,.66,-.76),...ft(6,e=>r(k(.07,8),E(),-.36+e%2*.72,0+(e/2|0)*.6,-.93)),ze("naipe","#321558","#f2b632",0,2,-.86,.01),...Et(e=>[r(x(.12,.12,2.7,10),E(),e*.86,.7,-.74),r(k(.2,12),Pe("#8a45c9"),e*.86,2.14,-.74)]),r(q(.3,.5,4),E(),0,2.16,-.74,0,w/4),ie(.16,Pe("#d3122f"),0,2.1,-.95)],ma:()=>Ai(2.8,E(),r(k(.25,14),Pe("#8a45c9"),0,.2,0),r(pt(.28,.05),E(),0,.2,0),r(pt(.28,.05),E(),0,.2,0,0,w/2),...ft(5,(e,t)=>r(q(.07,.26,5),E(),Math.sin(t)*.16,.52,Math.cos(t)*.16)),r(x(.17,.1,.2,12),"#fff7e6",0,-.12,0)),cl2:()=>[...je(),pe(r(Re("bras",[[-.24,.2],[.24,.2],[.24,-.08],[0,-.34],[-.24,-.08]],.08),E(),0,0,-.03),r(Re("bra2",[[-.18,.14],[.18,.14],[.18,-.06],[0,-.25],[-.18,-.06]],.05),"#5a2a94",0,0,.05),ys(.09,-.03).clear().add(r(cn("br",.13,.05),E(),0,-.03,.12)))],pt:{c:"#2a6fc4",d:"#1b4c92",b:"#7fd0f0",asa:"#1b4c92",f:"bico",p:"#f2a12e",x:[...ft(7,e=>{let t=(e-3)*.36;return dt(at(At(.17,"#1f9c78",0,.72,0,.8,1.5,.25),r(x(.09,.09,.1,12),"#f2b632",0,.8,0,w/2),r(x(.05,.05,.13,12),"#2a3f9c",0,.8,0,w/2)),0,-.2,-.3,0,0,-t)}),...[-1,0,1].map(e=>r(x(.015,.015,.2,4),"#1b4c92",e*.07,.58,0,0,0,e*-.3))]}});ue({n:["Chap\xE9u do Feiticeiro","Livro dos Encantos","Manto da Magia","Varinha das Mar\xE9s","Cal\xE7a de Estrelas","Botas do Bruxo","Po\xE7\xE3o do Capit\xE3o","Sapinho da Bolha"],c:"#6b3fb0",d:"#33206a",a:"#4fd6b8",l:"#f1e6ff",cl:"#ffd766",ic:"estrela",st:3,b:0,ch:()=>[r(x(1.28,1.28,.1,28),"#33206a",0,.52,0),r(pt(1.28,.05),"#4fd6b8",0,.52,0,w/2),r(x(.52,.78,.62,18),"#6b3fb0",0,.86,0),r(x(.3,.52,.55,18),"#6b3fb0",.06,1.42,0,0,0,-.14),r(q(.31,.75,18),"#6b3fb0",.32,1.95,0,0,0,-.62),r(x(.79,.8,.18,20),"#4fd6b8",0,.65,0),ze("lua","#33206a","#ffd766",0,.74,.8,.25),...[[.35,1.1,.5],[-.35,1.25,.4],[.05,1.62,.36],[-.45,.98,.45]].map(([e,t,n],i)=>r(cn("mg",.12,.05,5,.03),wt("#ffd766",.6),e,t,n)),r(k(.11,10),wt("#ffd766",.8),.62,2.2,0)],cs:()=>[dt(at(r(c(1.5,1.9,.5,.08),"#33206a"),r(c(1.42,1.8,.36,.03),"#f7ecd2",.07,0,0),r(c(.12,1.92,.52,.04),E(),-.72,0,0),...Et(e=>Et(t=>r(c(.26,.26,.56,.05),E(),e*.62,t*.82,0))),ze("olho","#6b3fb0","#4fd6b8",0,.05,0,.01),r(x(.42,.42,.56,24),E(),0,.05,0,w/2),r(x(.33,.33,.6,24),ne("#4fd6b8"),0,.05,0,w/2),r(c(.3,.2,.6,.04),kt,.72,0,0)),0,.35,-.88,0,0,.08),...[[-.9,1.5],[.95,1.3],[.9,-.3]].map(([e,t])=>ie(.12,wt("#4fd6b8",.8),e,t,-.95,1.4)),...Ve("#33206a")],ma:()=>[r(x(.06,.09,1.3,8),Ce,0,.45,0),r(x(.1,.1,.1,10),E(),0,1.05,0),r(cn("va",.36,.15,5,.1),wt("#ffd766",.7),0,1.45,-.05),...[[.45,1.75],[-.42,1.8],[.38,1.1],[-.4,1.15]].map(([e,t],n)=>ie(.07+n%2*.03,wt(n%2?"#4fd6b8":"#ff9be0",.8),e,t,.05,1.4))],cl2:()=>[...gn("#6b3fb0","#ffd766"),pe(r(k(.23,16),Yn("#dff7ff",.45),0,-.1,0),At(.19,wt("#4fd6b8",.5),0,-.15,0,1,.7,1),r(x(.07,.09,.18,10),Yn("#dff7ff",.6),0,.14,0),r(x(.085,.085,.1,10),Ot,0,.25,0))],pt:{c:"#6cc04a",d:"#4a9a30",b:"#dff2b4",f:"nada",x:[...Et(e=>[r(k(.16,12),"#6cc04a",e*.2,.46,.12),r(k(.11,10),"#fff",e*.2,.49,.22),r(k(.065,10),It,e*.2,.49,.305)]),r(q(.2,.42,12),"#6b3fb0",0,.72,-.02),r(x(.3,.3,.04,16),"#33206a",0,.53,-.02),r(c(.36,.03,.03,.01),It,0,.07,.32)]}});ue({n:["Caneco na Cabe\xE7a","Barril da Taberna","Colete do Taberneiro","Caneca Transbordando","Cal\xE7a de Festa","Botas de Balc\xE3o","Osso da Sorte","Caramelo da Bolha"],c:"#c17a2e",d:"#6b3f1a",a:"#f2c14e",l:"#fff1d2",ic:"caneca",st:1,ch:()=>[dt(No(1.75),0,1.12,0),r(c(1.56,.2,1.46,.08),"#6b3f1a",0,.5,0),ze("pata","#6b3f1a","#f2c14e",0,1.05,.66,.25),...[[.5,1.3,.45],[-.45,1.2,.5],[.2,1.35,.6]].map(([e,t,n])=>At(.1,"#fff6df",e,t,n,1,1.6,1))],cs:()=>[dt(i_(1.5),0,.35,-1.1,0,0,w/2),r(x(.1,.1,.24,10),E(),0,-.1,-1.85,w/2),r(c(.08,.26,.08,.02),E(),0,.06,-1.92),...Et(e=>r(c(.14,.9,1.1,.05),"#6b3f1a",e*.62,-.4,-.95)),At(.13,"#fff6df",0,-.4,-1.92,1,1.3,1),...Ve()],ma:()=>[dt(No(1.25,"#a9642a"),-.05,.45,.15),...[[.2,1.35],[-.25,1.45],[.02,1.6]].map(([e,t],n)=>r(k(.09-n*.015,8),"#fff6df",e,t,.15))],cl2:()=>[r(c(1.24,.18,1.02,.07),"#c8362b",0,.96,.02),...gn("#6b3f1a","#f2c14e"),pe(r(c(.34,.12,.1,.05),Qt,0,.02,0),...Et(e=>Et(t=>r(k(.09,10),Qt,e*.2,.02+t*.07,0))))],pt:{c:"#d2914a",d:"#a8682c",b:"#f6dcae",o:"caida",r:"longo",x:[r(c(.56,.1,.48,.04),"#c8362b",0,-.05,0),r(x(.07,.07,.04,12),E(),0,-.13,.27,w/2),r(c(.1,.13,.05,.03),"#f07a8a",.03,-0,.42)]}});ue({n:["Capuz da Ilha Dark","Tent\xE1culos do Abismo","Manto das Trevas","Lanterna das Almas","Cal\xE7a da Escurid\xE3o","Botas Sombrias","Caveira Verde","Fantasminha da Bolha"],c:"#23262e",d:"#111318",a:"#46e07a",l:"#c9d3cf",cl:"#2f7a4a",mt:"#8d97a3",ic:"caveira",st:3,b:2,ch:()=>[r(c(1.66,.56,1.6,.24),"#23262e",0,.7,-.02),r(c(1.62,1.6,.34,.14),"#111318",0,0,-.7),...Et(e=>[r(c(.26,1.5,1.3,.12),"#23262e",e*.78,0,-.08,0,0,e*.03),ie(.09,wt("#46e07a",1),e*.3,.72,.8,1),r(q(.12,.6,5),"#111318",e*.62,1.2,-.1,0,0,e*-.3)]),r(q(.5,.75,4),"#23262e",0,1.2,-.35,-.6,w/4),r(c(1.5,.12,.2,.05),"#46e07a",0,.45,.74),dt(_s(0,0,1.5),0,.92,.8)],cs:()=>[...ft(6,e=>{let t=e%2?1:-1,n=e/2|0;return at(...ft(8,i=>r(k(+(.24-i*.024).toFixed(3),10),i%2?"#23262e":"#3a4150",t*(.35+i*.17+n*.05),.8-n*.65+Math.sin(i*.8+n)*.25+i*.06*(1-n),-.75-i*.06)),r(k(.09,8),wt("#46e07a",.9),t*(1.75+n*.05),.8-n*.65+Math.sin(8*.8+n)*.25+.48*(1-n),-1.25))}),r(c(1,1.6,.3,.12),"#111318",0,.1,-.65),At(.26,wt("#46e07a",.8),0,.4,-.84,1,.6,.4),r(c(.06,.26,.1,.02),It,0,.4,-.93)],ma:()=>Ai(2.9,_t("#23262e"),r(pt(.4,.05,w),Rt(),.4,-.05,0),r(x(.02,.02,.2,5),Rt(),.8,-.15,0),r(q(.3,.2,6),"#111318",.8,-.32,0),r(x(.2,.2,.42,10),wt("#46e07a",.9),.8,-.62,0),...ft(4,(e,t)=>r(x(.025,.025,.44,5),"#111318",.8+Math.sin(t)*.23,-.62,Math.cos(t)*.23)),r(x(.28,.28,.09,10),"#111318",.8,-.87,0),_s(.02,.12,1.1)),cl2:()=>[...je(_t("#6b7480",{metalness:.4})),pe(r(c(.36,.3,.2,.1),wt("#46e07a",.35),0,.04,0),r(c(.22,.15,.16,.04),wt("#46e07a",.35),0,-.16,0),...Et(e=>r(k(.055,8),It,e*.085,.04,.1)),...[-1,0,1].map(e=>r(c(.02,.1,.02,.005),It,e*.06,-.18,.085)))],pt:{c:"#f2f7f5",d:"#cfe0da",b:"#ffffff",f:"nada",sp:1,y:"#1d7a42",x:[...ft(6,(e,t)=>r(q(.13,.32,8),"#f2f7f5",Math.sin(t)*.17,-.56,Math.cos(t)*.14,w)),r(c(.14,.13,.03,.05),It,0,.07,.32)]}});ue({n:["Navio Fantasma","\xC2ncora Esquecida","Casaco do Naufr\xE1gio","Garrafa Perdida","Cal\xE7a das Profundezas","Botas de Coral","Rel\xF3gio Parado","\xC1gua-Viva da Bolha"],c:"#2f6f73",d:"#1b3f47",a:"#8fe3cf",l:"#d8e6df",mt:"#a88a4e",ic:"ancora",st:0,ch:()=>[r(c(1.5,.2,1.4,.08),"#1b3f47",0,.52,0),At(.8,"#4a5a50",0,.86,0,1.35,.42,.72),r(c(1.7,.12,.9,.04),"#64766a",0,1.02,0),r(x(.06,.07,1.35,7),"#4a5a50",.1,1.6,0,0,0,.12),r(Re("vr1",[[-.55,.9],[.55,.9],[.5,.1],[.3,.25],[.15,0],[-.1,.22],[-.3,.02],[-.5,.2]],.04),wt("#8fe3cf",.35),.05,1.2,.06),r(x(.04,.05,.7,6),"#4a5a50",-.65,1.35,0,0,0,-.25),ze("caveira","#1b3f47","#8fe3cf",0,.86,.62,.22,_t("#a88a4e")),...[[-.9,.7],[.9,.72],[.6,.62]].map(([e,t],n)=>r(q(.09,.4,5),["#ff8f7a","#ffb39c"][n%2],e,t+.1,.3,0,0,-e*.4))],cs:()=>[dt(at(r(c(.2,2.1,.2,.06),"#6b5a48",0,0,0),r(c(1,.16,.16,.05),"#8a6a48",0,.75,0),r(pt(.22,.06),"#6b5a48",0,1.2,0),r(pt(.68,.12,w),"#6b5a48",0,-.35,0,0,0,w),...Et(e=>r(q(.2,.4,4),"#8a6a48",e*.68,-.28,0)),...ft(5,e=>At(.13,e%2?"#3f9c7a":"#ff8f7a",(e-2)*.24,-.9+Math.abs(e-2)*.16,-.12,1,.7,.6))),0,.35,-.88,0,0,.2),...ft(7,e=>r(pt(.13,.04),"#6b5a48",.1+e*.12,1.55-e*e*.03,-.9,0,e%2?1.2:0,e*.3)),...Ve("#1b3f47")],ma:()=>[r(x(.3,.3,.75,16),Yn("#a8f0dc",.45),0,.35,.1),At(.3,Yn("#a8f0dc",.45),0,.72,.1,1,.6,1),r(x(.1,.12,.36,12),Yn("#a8f0dc",.55),0,1,.1),r(x(.11,.1,.16,10),Ot,0,1.23,.1),r(x(.1,.1,.6,10),"#efdcae",0,.38,.1,0,0,.25),r(x(.115,.115,.08,10),"#c5202f",0,.38,.1,0,0,.25)],cl2:()=>[...je(_t("#a88a4e",{metalness:.4})),pe(r(x(.29,.29,.1,20),_t("#a88a4e",{metalness:.4}),0,-.06,0,w/2),r(x(.23,.23,.04,20),"#efe6cf",0,-.06,.05,w/2),r(c(.03,.17,.02,.005),It,0,0,.08),r(c(.03,.12,.02,.005),It,.05,-.08,.08,0,0,1.2),r(c(.015,.3,.02,.004),"#8a8a80",-.06,-.08,.085,0,0,.5),r(pt(.07,.03),_t("#a88a4e"),0,.27,0))],pt:{c:"#8fe3cf",d:"#5fc4b4",b:"#d6fff3",f:"nada",sp:1,x:[At(.4,ne("#8fe3cf"),0,.42,.02,1,.6,.9),...ft(7,(e,t)=>r(c(.06,.5,.06,.02),e%2?"#5fc4b4":"#c7fff0",Math.sin(t)*.22,-.6,Math.cos(t)*.17,Math.cos(t)*-.2,0,Math.sin(t)*.2))]}});ue({n:["Coroa das Constela\xE7\xF5es","Capa do C\xE9u Estrelado","Casaco da Meia-Noite","Lampi\xE3o de Estrelas","Cal\xE7a Noturna","Botas Silenciosas","Eclipse de Prata","Gatinho Preto da Bolha"],c:"#1c2350",d:"#0f1433",a:"#cfd8ff",l:"#e8ecff",mt:"#cfd6e6",cl:"#8f9be8",ic:"estrela",st:0,ch:()=>[r(c(1.6,.42,1.5,.18),"#1c2350",0,.62,0),r(c(1.64,.1,1.54,.03),Rt(),0,.46,0),r(x(.62,.7,.6,20),ra("estrela","#0f1433","#cfd8ff",5),0,1.05,0),r(de("orb1",()=>new En(1.15,.03,6,40)),Rt(),0,1.15,0,w/2-.3,.25),r(de("orb2",()=>new En(1,.03,6,40)),Rt(),0,1.15,0,w/2+.35,-.3),...[[1.05,1.4,.4,.2],[-1,1.1,.5,.24],[.2,.95,1.08,.2],[-.55,1.5,.75,.16],[.6,1.7,-.2,.17]].map(([e,t,n,i],s)=>r(cn("ct"+i,i,i*.42,5,.06),wt("#fff3b0",.8),e,t,n,0,0,s)),r(cn("ctg",.36,.15,5,.08),wt("#fff3b0",.8),0,1.72,0)],cs:()=>[..._f(ra("estrela","#1c2350","#cfd8ff",4),[r(c(2.04,.14,.16,.04),Rt(),0,-2.62,0),...[[-.6,-.5],[-.1,-1],[.5,-.7],[.65,-1.6],[-.35,-1.9]].map(([e,t],n)=>r(cn("cp",.17,.07,5,.04),wt("#fff3b0",.8),e,t,-.12)),...[[-.35,-.75,.72,-.8],[.2,-.85,.7,.46],[.57,-1.15,.92,.17],[.15,-1.75,1.05,-.3]].map(([e,t,n,i])=>r(x(.012,.012,n,4),"#cfd8ff",e,t,-.1,0,0,i+w/2))])],ma:()=>[r(pt(.2,.04),Rt(),0,-.02,0),r(q(.3,.26,8),"#1c2350",0,-.22,0),r(x(.29,.29,.64,16),Yn("#cfd8ff",.35),0,-.64,0),...[[0,-.62,0,.2],[.1,-.42,.08,.1],[-.1,-.82,.08,.11]].map(([e,t,n,i])=>r(cn("lt"+i,i,i*.42,5,.05),wt("#fff3b0",1),e,t,n)),r(x(.33,.33,.12,14),"#1c2350",0,-.98,0),r(pt(.33,.03),Rt(),0,-.92,0,w/2)],cl2:()=>[...je(Rt()),pe(r(x(.27,.27,.09,24),Rt(),0,-.05,0,w/2),r(x(.22,.22,.12,24),"#0f1433",.05,-.05,0,w/2),r(cn("ec",.07,.03,5,.02),wt("#fff3b0"),-.17,-.05,.05))],pt:{c:"#23273c",d:"#11131f",b:"#3a4060",o:"ponta",r:"longo",fc:"#e79ab8",y:"#caa62a",x:[r(cn("gt",.12,.05,5,.03),wt("#fff3b0",.8),0,.42,.27)]}});ue({n:["Cabe\xE7a de Drag\xE3o Rubro","Asas do Drag\xE3o Rubro","Armadura do Vale","Espada do Drag\xE3o","Cal\xE7a de Garras","Botas de Garras","Ovo de Drag\xE3o","Drag\xE3o Azul da Bolha"],c:"#a3201f",d:"#54100f",a:"#e39a2d",l:"#f7dfae",ic:"escama",st:2,b:2,ch:()=>[r(c(1.6,.56,1.5,.2),"#a3201f",0,.74,-.05),r(c(1.05,.34,.8,.14),"#a3201f",0,.78,.85),r(c(1,.12,.72,.04),"#e39a2d",0,.56,.84),...Et(e=>[r(q(.18,.95,7),ye(),e*.5,1.35,-.45,-.7,0,e*-.25),r(q(.11,.5,6),ye(),e*.8,.95,-.3,-.7,0,e*-.7),r(k(.15,12),wt("#ffd23f",.8),e*.5,1,.55),r(c(.05,.2,.06,.02),It,e*.5,1,.68),r(c(.42,.12,.2,.05),"#54100f",e*.48,1.15,.55,0,0,e*.3),r(k(.07,8),"#54100f",e*.22,.93,1.22),r(c(.22,1,.95,.1),"#a3201f",e*.8,.1,-.15),...ft(3,t=>r(q(.07,.22,5),"#fff6df",e*(.42-t*.02),.42,1.1-t*.24,w))]),...ft(4,e=>r(q(.13,.42-e*.04,4),"#e39a2d",0,1.15-e*.14,-.1-e*.24,-.5))],cs:()=>[...oa("morcego","#c5372c",[...[[.55,.93,1.45,-.95],[1,.25,1.9,-.15],[.6,-.1,1.6,.5]].map(([e,t,n,i])=>r(x(.05,.05,n,6),"#e39a2d",e,t,.035,0,0,i)),r(q(.1,.36,6),ye(),1.12,1.5,.03)]),...ft(5,e=>r(q(.15,.42,4),"#e39a2d",0,.8-e*.36,-.72,-w/2-.3)),r(c(.6,1.7,.2,.08),"#54100f",0,.1,-.58)],ma:()=>[r(x(.08,.08,.6,10),"#54100f",0,0,0),ie(.13,Pe("#d3122f"),0,-.38,0),...Et(e=>r(q(.13,.6,6),E(),e*.32,.42,0,0,0,e*-1.2)),r(c(.34,.3,.24,.08),E(),0,.38,0),ie(.13,Pe("#2aa7e0"),0,.38,.14),r(c(.3,1.7,.09,.04),Rt(),0,1.35,0),r(q(.21,.5,4),Rt(),0,2.4,0,0,w/4),r(c(.08,1.5,.11,.02),"#c5372c",0,1.3,0)],cl2:()=>[...je(),pe(At(.2,"#e8693a",0,-.06,0,1,1.3,1),...[[-.08,.05],[.08,-.02],[-.03,-.16],[.1,.12]].map(([e,t])=>r(x(.04,.04,.03,8),"#f7dfae",e,t-.04,.18,w/2)),r(pt(.19,.04),E(),0,-.2,0,w/2))],pt:{c:"#2f86d6",d:"#1b4f96",b:"#bfe4ff",asa:"#1b4f96",r:"longo",f:"nada",x:[r(c(.4,.22,.2,.08),"#2f86d6",0,.1,.34),...Et(e=>[r(q(.06,.26,6),ye(),e*.2,.58,-.02,-.2,0,e*-.2),r(k(.022,6),It,e*.08,.15,.45)]),...ft(3,e=>r(q(.05,.14,4),"#bfe4ff",0,.5-e*.03-(e>1?.5:0),-.1-e*.1,-.5))]}});ue({n:["Cartola das 22 Nozes","Balc\xE3o da Taberna","Colete do Crupi\xEA","Bandeja da Casa","Cal\xE7a do Sal\xE3o","Botas do Sal\xE3o","Noz Dourada","Esquilinho da Bolha"],c:"#1f6b45",d:"#3b2415",a:"#d9a441",l:"#fbf3dd",ic:"noz",st:1,ch:()=>[...n_("#3b2415",E(),1.12),r(x(.8,.7,1,24),"#3b2415",0,1.04,0),r(x(.735,.72,.24,24),"#1f6b45",0,.72,0),...[[-.16,.18],[.12,-.12]].map(([e,t],n)=>r(c(.36,.5,.03,.02),[...Array(4).fill(_t("#fff")),Ti("naipe","#ffffff",n?"#1a1a1a":"#c5202f"),_t("#fff")],e+.05,.98,.78+n*.04,-.05,0,t)),...ft(9,e=>{let t=e*2.4,n=.55*Math.sqrt(e/9);return at(At(.17,"#c98a45",Math.sin(t)*n,1.6+(.5-n)*.4,Math.cos(t)*n,1,1.2,1),At(.18,"#7a4a26",Math.sin(t)*n,1.72+(.5-n)*.4,Math.cos(t)*n,1,.55,1))})],cs:()=>[r(c(1.7,.14,.8,.05),Ot,0,.55,-.95),r(c(1.6,1,.66,.06),"#3b2415",0,-.02,-.92),...[-.5,0,.5].map(e=>r(c(.4,.76,.7,.04),Ce,e,-.02,-.92)),dt(No(.72),-.5,.88,-.95),...[["#2f7a4a",.05],["#a3202f",.32]].map(([e,t])=>at(r(x(.12,.12,.5,12),Yn(e,.8),t,.88,-.95),r(x(.05,.1,.26,10),Yn(e,.8),t,1.25,-.95),r(x(.05,.05,.08,8),Ot,t,1.4,-.95))),r(k(.13,10),"#c98a45",.62,.75,-.95),ze("noz","#1f6b45","#d9a441",0,0,-1.28,.01),...Ve()],ma:()=>[r(x(.72,.66,.09,28),Rt(),0,.42,.15),r(pt(.72,.035),E(),0,.47,.15,w/2),dt(No(.75),-.28,.76,.15),...ft(4,e=>r(x(.17,.17,.07,16),["#c5202f","#ffffff","#1f6b45","#1a1a1a"][e],.3,.5+e*.075,.3)),...ft(3,e=>r(x(.17,.17,.07,16),["#1a1a1a","#d9a441","#c5202f"][e],.3,.5+e*.075,-.12))],cl2:()=>[r(c(1.2,.2,1,.07),"#fbf3dd",0,.93,.02),...Et(e=>r(q(.15,.3,4),"#c5202f",e*.16,.82,.56,0,0,e*w/2)),r(k(.08,8),"#8c1f30",0,.82,.6),pe(At(.18,E(),0,0,0,1,1.25,1),At(.2,"#7a4a26",0,.17,0,1,.6,1),r(x(.03,.03,.12,6),Ot,0,.32,0))],pt:{c:"#b5652b",d:"#84421a",b:"#f7dfb8",o:"ponta",r:"peludo",x:[At(.1,"#c98a45",0,-.17,.36,1,1.2,1),At(.11,"#7a4a26",0,-.08,.36,1,.55,1)]}});ue({n:["Placa da Rota 27","Mochila de Estrada","Jaqueta do Viajante","Volante do Navio","Cal\xE7a do Asfalto","Botas de Quilometragem","Placa 27","Caracol da Bolha"],c:"#e0762b",d:"#2f3b46",a:"#ffffff",l:"#f3ede0",ic:"raia",st:4,b:0,pl:["#f3ede0","#d8cdb8","#ffffff"],ch:()=>{let e=Ye("p27",(n,i,s)=>{n.fillStyle="#1f7a55",n.fillRect(0,0,i,s),n.strokeStyle="#fff",n.lineWidth=12,n.strokeRect(14,14,i-28,s-28),n.fillStyle="#fff",n.font="800 118px system-ui,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("27\xBA",i*.52,s*.56)}),t=_t("#dfe6e3");return[r(c(1.56,.5,1.46,.2),"#e0762b",0,.64,0),r(c(1.3,.1,.62,.05),"#2f3b46",0,.5,.95),r(c(1.6,.1,1.5,.03),"#2f3b46",0,.46,0),r(x(.05,.05,1.1,8),Rt(),0,1.35,0),r(c(1.35,.95,.09,.03),[t,t,t,t,e,e],0,1.62,.06),dt(at(r(c(.95,.26,.07,.02),"#ffd23f"),r(q(.19,.24,4),"#ffd23f",.56,0,0,0,0,-w/2)),.2,1.03,.08,0,0,-.05)]},cs:()=>[r(c(1.4,1.6,.75,.2),"#2f3b46",0,0,-.9),r(c(1.46,.5,.8,.16),"#e0762b",0,.65,-.9),r(c(.95,.6,.24,.08),"#465664",0,-.35,-1.32),r(x(.26,.26,1.7,14),"#4a9a8a",0,1.12,-.88,0,0,w/2),...[-.5,.5].map(e=>r(x(.275,.275,.1,14),kt,e,1.12,-.88,0,0,w/2)),r(c(.12,1.5,.05,.02),"#ffffff",0,0,-1.3),...ft(3,e=>r(c(.16,.24,.06,.02),"#ffd23f",0,.5-e*.4,-1.31)),r(x(.16,.16,.5,12),ne("#4aa3df"),.88,-.3,-.9),r(x(.08,.08,.12,10),Rt(),.88,0,-.9),...Ve("#2f3b46")],ma:()=>[dt(at(r(pt(.66,.1),"#2f3b46"),r(x(.2,.2,.14,18),"#e0762b",0,0,0,w/2),ze("estrela","#2f3b46","#ffffff",0,0,.08,.16,Rt()),...[0,2.09,4.19].map(e=>r(c(.14,.5,.08,.03),Rt(),Math.sin(e)*.38,Math.cos(e)*.38,0,0,0,-e)),...ft(4,(e,t)=>r(x(.115,.115,.2,12),"#e0762b",Math.sin(t+.78)*.66,Math.cos(t+.78)*.66,0,0,0,-t-.78+w/2))),0,.78,.12)],cl2:()=>[...je(Rt()),pe(r(Re("pl27",[[-.28,.2],[.28,.2],[.28,-.12],[0,-.34],[-.28,-.12]],.08),"#1f7a55",0,-.02,-.03),r(de("pl",()=>new Un(.44,.3)),Ye("p27b",(e,t,n)=>{e.fillStyle="#1f7a55",e.fillRect(0,0,t,n),e.fillStyle="#fff",e.font="800 200px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("27",t/2,n*.55)}),0,0,.09))],pt:{c:"#f0c78a",d:"#d9a55c",b:"#fdeccb",f:"nada",sp:1,x:[...[.34,.24,.14].map((e,t)=>r(x(e,e,.34+t*.05,18),["#e0762b","#ffd9a0","#2f3b46"][t],0,-.12,-.3,0,0,w/2)),r(c(.44,.14,.75,.06),"#f0c78a",0,-.52,-.05),...Et(e=>[r(x(.025,.025,.3,5),"#f0c78a",e*.15,.6,.1,0,0,e*-.2),r(k(.05,8),It,e*.18,.76,.1)])]}});ue({n:["Olho do Destino","Roda da Fortuna","T\xFAnica do Or\xE1culo","Ampulheta do Or\xE1culo","Cal\xE7a dos Press\xE1gios","Botas do Press\xE1gio","Olho que Tudo V\xEA","Corvinho da Bolha"],c:"#7a1f3d",d:"#3b0f24",a:"#e7bd5a",l:"#f6e7c6",ic:"olho",st:3,ch:()=>[r(x(.84,.8,.26,24),E(),0,.64,0),r(x(.76,.78,.5,24),"#7a1f3d",0,.86,0),...ft(9,(e,t)=>e%3?r(q(.08,.44,5),E(),Math.sin(t)*.78,1.02,Math.cos(t)*.78):r(cn("dq",.16,.07,4,.04),wt("#ffe9a8",.6),Math.sin(t)*.84,1.1,Math.cos(t)*.84,0,t)),At(.52,"#ffffff",0,1.42,0,1.3,.8,.5),r(x(.27,.27,.1,20),ne("#17a673"),0,1.42,.24,w/2),r(x(.13,.13,.12,16),It,0,1.42,.27,w/2),r(de("orO",()=>new En(.62,.07,8,30)),E(),0,1.42,0).translateZ(0),...ft(7,e=>{let t=(e-3)*.42;return r(q(.07,.42,5),E(),Math.sin(t)*.86,1.42+Math.cos(t)*.86,0,0,0,-t)})],cs:()=>[dt(at(r(x(1,1,.16,32),"#3b0f24",0,0,0,w/2),r(pt(1,.1),E()),r(pt(.62,.05),E(),0,0,-.09),...ft(8,(e,t)=>at(r(c(.07,1.9,.12,.02),E(),0,0,-.05,0,0,t/2),ie(.12,Pe(mn[e%4]),Math.sin(t+.39)*.8,Math.cos(t+.39)*.8,-.12),r(k(.11,8),E(),Math.sin(t)*1.12,Math.cos(t)*1.12,0))),ze("olho","#7a1f3d","#e7bd5a",0,0,-.1,.01),r(x(.24,.24,.2,18),E(),0,0,-.06,w/2),r(k(.14,12),ne("#17a673"),0,0,-.18)),0,.6,-.85),...Ve("#3b0f24")],ma:()=>[...[-.05,1.25].map(e=>r(x(.4,.4,.12,18),E(),0,e+.1,.1)),r(q(.32,.56,16),Yn("#dff3ff",.5),0,1,.1,w),r(q(.32,.56,16),Yn("#dff3ff",.5),0,.44,.1),r(q(.26,.3,16),wt("#e7bd5a",.4),0,.34,.1),r(q(.2,.3,16),wt("#e7bd5a",.4),0,.95,.1,w),...ft(3,(e,t)=>r(x(.035,.035,1.25,8),"#7a1f3d",Math.sin(t)*.34,.7,.1+Math.cos(t)*.34))],cl2:()=>[...je(),pe(r(Re("tri",[[-.32,-.26],[.32,-.26],[0,.3]],.08),E(),0,-.02,-.03),At(.15,"#fff",0,-.1,.08,1.25,.75,.3),r(x(.065,.065,.05,12),ne("#17a673"),0,-.1,.12,w/2),r(x(.03,.03,.06,10),It,0,-.1,.13,w/2))],pt:{c:"#2b2a3a",d:"#17161f",b:"#4a4862",asa:"#17161f",f:"bico",fc:"#6b6b78",p:"#6b6b78",y:"#a3202f",x:[ie(.07,Pe("#d3122f"),0,.44,.27),...[-1,0,1].map(e=>r(q(.05,.22,4),"#17161f",e*.08,.55,-.05,-.4,0,e*-.3))]}});ue({n:["An\xE9is do Planeta","Foguete do Al\xE9m","Traje das Estrelas","Bandeira do Al\xE9m","Cal\xE7a Orbital","Botas de Gravidade","Pequeno Planeta","Marcianinho da Bolha"],c:"#e8edf5",d:"#2a2f66",a:"#ff7b3a",l:"#8fd8ff",ic:"estrela",st:2,b:2,bc:"#c9d2e0",ch:()=>[r(c(1.62,.34,1.52,.14),"#e8edf5",0,.58,0),r(c(1.66,.1,1.56,.03),"#ff7b3a",0,.46,0),r(x(.2,.3,.3,14),Rt(),0,.82,0),r(k(.6,22),Ye("jup",(e,t,n)=>{["#f0a860","#e07b3f","#f7cf96","#c95f35","#f0a860","#f7dcb0","#d97a45","#f0a860"].forEach((i,s)=>{e.fillStyle=i,e.fillRect(0,s*n/8,t,n/8+1)}),e.fillStyle="#b84a2a",e.beginPath(),e.ellipse(t*.75,n*.6,26,14,0,0,7),e.fill()}),0,1.45,0,.2,0,-.3),...[[.95,.09,"#8fd8ff"],[1.12,.05,"#ffffff"]].map(([e,t,n])=>{let i=r(de("an"+e,()=>new En(e,t,6,44)),n,0,1.45,0,w/2-.25,.3);return i.scale.z=.35,i}),...Et(e=>r(x(.17,.17,.5,14),"#ff7b3a",e*.82,.35,0,0,0,w/2)),r(k(.1,8),"#d9dbe6",1.1,1.95,.3)],cs:()=>[r(x(.44,.5,1.7,18),"#ffffff",0,.4,-1.1),r(q(.44,.75,18),"#ff7b3a",0,1.62,-1.1),r(x(.455,.455,.14,18),"#2a2f66",0,.95,-1.1),r(x(.2,.2,.1,18),E(),0,.6,-1.56,w/2),r(x(.15,.15,.12,18),ne("#4fc3f7"),0,.6,-1.58,w/2),...Et(e=>[r(Re("aleta",[[0,.5],[.5,-.35],[.5,-.7],[0,-.3]],.08),"#ff7b3a",e*.42,-.1,-1.1-e*.04,0,e>0?0:w)]),r(x(.3,.42,.2,16),"#2a2f66",0,-.52,-1.1),...[["#ff8a2e",.3,.6],["#ffe27a",.18,.42]].map(([e,t,n])=>r(q(t,n,10),wt(e,.9),0,-.6-n/2,-1.1,w)),...Ve("#2a2f66")],ma:()=>[r(x(.05,.05,3,8),Rt(),0,.75,0),r(k(.1,10),wt("#ffe27a"),0,2.3,0),r(c(1.25,.8,.05,.02),[...Array(4).fill(_t("#2a2f66")),Ti("estrela","#2a2f66","#ffffff"),Ti("estrela","#2a2f66","#ffffff")],.66,1.82,0),r(c(1.27,.09,.07,.02),"#ff7b3a",.66,1.42,0)],cl2:()=>[...gn("#2a2f66","#8fd8ff"),pe(r(k(.2,16),ne("#4aa3df"),0,-.08,0),At(.1,"#5aa65a",-.06,-.03,.12,1.2,.8,.7),(e=>(e.scale.z=.35,e))(r(de("anp",()=>new En(.31,.04,6,30)),"#ff7b3a",0,-.08,0,w/2-.4,.3)))],pt:{c:"#8be04e",d:"#5fb02c",b:"#dcffc0",f:"nada",x:[...Et(e=>[At(.14,It,e*.17,.25,.29,1,1.3,.5),r(k(.035,6),"#fff",e*.17+.04,.32,.36)]),r(x(.02,.02,.3,5),"#5fb02c",0,.62,0),r(k(.08,10),wt("#ff7b3a",.9),0,.8,0),r(c(.52,.1,.46,.04),"#e8edf5",0,-.05,0)]}});ue({n:["Louros da Mem\xF3ria","Asas da Homenagem","Casaca da Homenagem","Vela Acesa","Cal\xE7a de Cerim\xF4nia","Botas de Cerim\xF4nia","Medalha 0808","Pombinha da Bolha"],c:"#f4f1e8",d:"#2c3e63",a:"#c9a24a",l:"#ffffff",ic:"estrela",st:0,ch:()=>[r(pt(.8,.06),E(),0,.62,0,w/2),...Et(e=>ft(9,t=>{let n=e*(.32+t*.3);return dt(at(At(.17,E(),0,.1,0,.55,1.3,.3,0,0,e*-.55),At(.15,_t("#e3c46f",{metalness:.3}),0,-.06,.05,.5,1.2,.3,0,0,e*.4)),Math.sin(n)*.86,.74+t*.035,Math.cos(n)*.86,0,n)})),ie(.17,ne("#8fb8e8"),0,.76,.88,1.3)],cs:()=>[...oa("pena","#ffffff",[...[[.5,.75,1,-1],[.55,.35,1.15,-1.25],[.5,-.05,.95,-1.35]].map(([e,t,n,i])=>r(c(.09,n,.13,.03),"#dfe6f2",e+.35,t,.035,0,0,i)),r(c(1.5,.09,.14,.03),E(),.95,1.15,.035,0,0,.3)]),r(c(.5,1.3,.2,.08),"#f4f1e8",0,.15,-.6),ze("estrela","#2c3e63","#c9a24a",0,.35,-.72,.01),ie(.16,ne("#8fb8e8"),0,.35,-.76,1.3)],ma:()=>[r(x(.36,.28,.12,18),E(),0,.2,.05),r(x(.07,.07,.5,10),E(),0,-.05,.05),r(x(.17,.17,.85,16),"#fffaf0",0,.68,.05),...[[.14,.95],[-.12,.85]].map(([e,t])=>At(.05,"#fffaf0",e,t,.12,1,2.2,1)),r(x(.012,.012,.12,4),It,0,1.15,.05),At(.1,wt("#ffd766",1),0,1.32,.05,1,1.8,1),At(.24,_t("#ffe9a8",{transparent:!0,opacity:.3,emissive:"#ffd766",emissiveIntensity:.5}),0,1.32,.05,1,1.3,1)],cl2:()=>[...je(),pe(r(x(.32,.32,.09,24),E(),0,-.06,0,w/2),r(de("m08",()=>new qr(.27,24)),Ye("0808",(e,t,n)=>{e.fillStyle="#2c3e63",e.fillRect(0,0,t,n),e.fillStyle="#f2d488",e.font="800 92px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("0808",t/2,n*.52)}),0,-.06,.05))],pt:{c:"#ffffff",d:"#dfe6f2",b:"#f7f9fd",asa:"#dfe6f2",f:"bico",fc:"#f2b98a",p:"#f2a58a",x:[r(x(.02,.02,.3,5),"#5aa65a",.12,.1,.5,0,0,1.2),...ft(3,e=>At(.05,"#5aa65a",.05+e*.09,.1+(e%2?.05:-.02),.5,1.3,.6,.4))]}});ue({n:["Caravela dos Mares","Concha Gigante","Casaco das Correntes","B\xFAzio do Chamado","Cal\xE7a de Coral","Botas do Recife","P\xE9rola do Oriente","Golfinho da Bolha"],c:"#14a0a5",d:"#0b5a6b",a:"#ff7f66",l:"#fdf4e3",ic:"concha",st:0,ch:()=>[r(x(1.05,1.15,.2,24),ne("#38b6c9"),0,.56,0),...ft(10,(e,t)=>At(.16,"#ffffff",Math.sin(t)*1.06,.68,Math.cos(t)*1.06,1,.5,1)),At(.72,Ot,0,.92,0,1.3,.5,.62),r(c(1.55,.1,.75,.04),Ce,0,1.1,0),r(c(.3,.4,.7,.05),Ce,-.72,1.25,0),...[[-.38,.95],[.12,1.25],[.55,.85]].flatMap(([e,t],n)=>[r(x(.035,.035,t+.2,6),Ce,e,1.1+t/2,0),At(.34,["#fdf4e3","#ff7f66","#fdf4e3"][n],e+.06,1.2+t*.55,0,.45,t*.95,.95)]),r(Re("fmar",[[0,0],[.34,-.1],[0,-.2]],.03),"#ff7f66",.12,2.52,0)],cs:()=>[dt(at(...ft(9,e=>{let t=(e-4)*.32;return dt(at(At(.24,e%2?"#ffb9a6":"#ff7f66",0,.95,0,.9,3.1,.6)),0,0,0,0,0,-t)}),r(c(.7,.34,.3,.12),"#ff7f66",0,.12,0),r(k(.26,16),_t("#ffffff",{roughness:.1}),0,.5,-.22)),0,-.55,-.85),...Ve("#0b5a6b")],ma:()=>[dt(at(...ft(7,e=>r(q(.34-e*.04,.3,12),e%2?"#ffe3c7":"#ffb58a",Math.sin(e*.5)*.05,-.4+e*.21,0)),r(x(.26,.12,.3,14),"#ff8f7a",.24,-.42,.1,0,0,1.1),r(pt(.35,.05),E(),0,-.5,0,w/2)),0,.75,.12,.1,0,-.35)],cl2:()=>[...gn("#ffffff","#fdf4e3"),pe(r(pt(.24,.05),E(),0,-.06,0),r(k(.17,16),_t("#ffffff",{roughness:.08}),0,-.06,.02),r(q(.05,.18,6),"#ff7f66",0,-.38,0,w))],pt:{c:"#5aa9d6",d:"#3d85b3",b:"#eaf6ff",f:"chato",fc:"#7cc0e6",r:"peixe",x:[r(Re("gf",[[-.12,0],[.16,0],[-.16,.3]],.06),"#3d85b3",.03,.46,0,0,w/2)]}});ue({n:["Cesto da G\xE1vea","Corda e Roldana","Camisa do Vigia","Sino de Bordo","Cal\xE7a de Marinheiro","Botas de G\xE1vea","N\xF3 de Marinheiro","Tucaninho da Bolha"],c:"#2f7d4f",d:"#23405c",a:"#f0a531",l:"#fff6e0",ic:"ancora",st:1,ch:()=>[r(c(1.56,.16,1.46,.06),"#23405c",0,.5,0),r(x(.95,.68,.72,16),Ot,0,.94,0),...[.72,1,1.26].map((e,t)=>r(x(.8+t*.095,.77+t*.095,.08,16),E(),0,e,0)),r(x(.82,.82,.04,16),"#3b2415",0,1.29,0),r(x(.06,.06,1.2,8),Ce,0,1.7,0),r(c(.8,.5,.05,.02),[...Array(4).fill(_t("#2f7d4f")),Ti("sol","#2f7d4f","#ffd766"),Ti("sol","#2f7d4f","#ffd766")],.42,2.05,0),r(k(.1,8),E(),0,2.32,0),r(x(.07,.05,.42,10),E(),-.5,1.5,.45,1.1,0,.5)],cs:()=>[...ft(4,e=>r(pt(.62-e*.05,.09),e%2?"#e2c08a":"#c79a5e",0,.25,-.68-e*.13)),r(c(.62,.9,.26,.12),Ce,0,.95,-.72),r(x(.24,.24,.3,16),E(),0,.95,-.75,w/2),r(x(.08,.08,.36,10),Rt(),0,.95,-.75,w/2),r(pt(.16,.05),Rt(),0,1.5,-.72),r(x(.05,.05,1,6),"#c79a5e",.3,-.6,-.85,0,0,.15),r(q(.1,.24,6),"#e2c08a",.38,-1.15,-.85),...Ve()],ma:()=>[r(x(.07,.07,.34,8),Ot,0,0,0),r(pt(.13,.04),E(),0,-.2,0),r(x(.16,.4,.5,18),E(),0,-.55,0),At(.17,E(),0,-.32,0,1,.7,1),r(pt(.4,.06),E(),0,-.8,0,w/2),r(x(.34,.36,.07,18),"#23405c",0,-.62,0),r(k(.1,10),Ot,0,-.88,0)],cl2:()=>[...ft(17,e=>{let t=(e-8)/8;return r(x(.055,.055,.15,8),e%2?"#e2c08a":"#c79a5e",t*.54,.26+Math.abs(t)**1.8*.56,.63-Math.abs(t)**3*.05,0,0,t*-1.1+w/2)}),pe(...[[-.09,.06,.5],[.09,.06,-.5]].map(([e,t,n],i)=>r(pt(.13,.05),i?"#e2c08a":"#c79a5e",e,t,i*.05,0,0,n)),...Et(e=>r(x(.04,.04,.3,6),"#c79a5e",e*.09,-.2,0,0,0,e*.2)))],pt:{c:"#20232b",d:"#14161b",b:"#fff6e0",asa:"#14161b",f:"nada",p:"#4a7fb0",x:[r(c(.2,.24,.5,.09),"#f0a531",0,.1,.52),r(c(.19,.2,.14,.06),"#1a1a1a",0,.08,.78),...Et(e=>r(c(.2,.24,.03,.03),"#fff6e0",e*.18,.28,.275))]}});ue({n:["Globo do Baile","Caixa de Som do Conv\xE9s","Jaqueta da Festa Sem Fim","Microfone de Ouro","Cal\xE7a de Brilho","Botas de Pista","Corrente do Tempo","Flaminguinho da Bolha"],c:"#7a2be0",d:"#1a1030",a:"#22e0d0",l:"#ffd9f4",cl:"#ff4fb4",ic:"nota",st:0,ch:()=>{let e=Ye("disco",(t,n,i)=>{for(let s=0;s<14;s++)for(let a=0;a<20;a++)t.fillStyle=["#eef3ff","#b9c6e6","#ff9be0","#8fe9e0","#d7dffa","#a99bf0"][(a*7+s*5+a*s)%6],t.fillRect(a*n/20+1,s*i/14+1,n/20-2,i/14-2)},{metalness:.3,roughness:.2});return[r(c(1.6,.34,1.5,.14),"#1a1030",0,.58,0),r(c(1.64,.1,1.54,.03),wt("#22e0d0",.7),0,.46,0),r(x(.2,.3,.2,12),Rt(),0,.82,0),r(k(.72,24),e,0,1.5,0),...[[.85,1.95],[-.88,1.85],[-.7,1.05],[.92,1.2]].map(([t,n],i)=>r(cn("br",.17,.04,4,.03),wt(["#ff4fb4","#22e0d0","#ffe27a","#ffffff"][i],.9),t,n,.3)),...Et(t=>[r(x(.3,.3,.2,16),"#7a2be0",t*.86,.1,0,0,0,w/2),r(x(.2,.2,.24,16),wt("#ff4fb4",.6),t*.88,.1,0,0,0,w/2)])]},cs:()=>[r(c(1.55,2,.7,.08),"#1a1030",0,.35,-.92),...[[0,0,.46],[-.32,.95,.24],[.32,.95,.24]].flatMap(([e,t,n],i)=>[r(x(n,n,.1,22),i?"#22e0d0":"#ff4fb4",e,t,-1.27,w/2),r(x(n*.82,n*.6,.12,22),"#3a3350",e,t,-1.29,w/2),r(k(+(n*.4).toFixed(3),12),Rt(),e,t,-1.33)]),...Et(e=>ft(5,t=>r(c(.09,.26,.06,.02),wt(["#22e0d0","#ff4fb4","#ffe27a"][t%3],.8),e*.68,-.45+t*.34,-1.28))),r(c(.7,.12,.2,.05),Rt(),0,1.42,-.92),...Ve("#1a1030")],ma:()=>[r(x(.12,.08,.95,12),"#1a1030",0,.2,.05),r(x(.15,.15,.1,14),wt("#22e0d0",.7),0,.7,.05),r(k(.28,16),E(),0,.95,.05),r(pt(.285,.035),"#1a1030",0,.95,.05,w/2),...[[.45,1.25],[-.42,1.4]].map(([e,t],n)=>at(r(k(.1,8),wt(n?"#ff4fb4":"#22e0d0",.8),e,t,.1),r(c(.035,.36,.04,.01),wt(n?"#ff4fb4":"#22e0d0",.8),e+.09,t+.18,.1)))],cl2:()=>[...je(),pe(r(x(.3,.3,.1,22),E(),0,-.06,0,w/2),r(x(.24,.24,.05,22),"#1a1030",0,-.06,.05,w/2),...ft(4,(e,t)=>r(c(.03,.06,.02,.005),wt("#22e0d0"),Math.sin(t)*.18,-.06+Math.cos(t)*.18,.085)),r(c(.025,.17,.02,.005),"#ff4fb4",0,.02,.09),r(c(.025,.13,.02,.005),"#ff4fb4",-.03,-0,.092,0,0,.5))],pt:{c:"#ff8fc0",d:"#f0609f",b:"#ffd6e8",asa:"#f0609f",f:"bico",fc:"#33273a",sp:1,x:[...Et(e=>[r(c(.26,.17,.05,.05),"#1a1030",e*.16,.29,.36),r(c(.2,.11,.06,.03),wt("#22e0d0",.6),e*.16,.29,.365)]),r(c(.12,.04,.05,.02),"#1a1030",0,.31,.36),r(x(.03,.03,.36,6),"#f0609f",0,-.6,.02),r(c(.16,.05,.22,.02),"#f0609f",0,-.79,.06)]}});ue({n:["Escafandro das Profundezas","Tanque do Mergulhador","Traje de Mergulho","Arp\xE3o Abissal","Cal\xE7a de Press\xE3o","Botas de Chumbo","Estrela do Mar","Baiacuzinho da Bolha"],c:"#2b3f9e",d:"#17225c",a:"#d99a3a",l:"#cfe8f5",mt:"#c98a3a",ic:"onda",st:2,b:2,ch:()=>{let e=_t("#c98a3a",{metalness:.45,roughness:.35});return[r(c(1.72,.66,1.62,.3),e,0,.72,-.02),r(c(1.7,1.6,.36,.16),e,0,.05,-.66),...Et(t=>[r(c(.26,1.5,1.3,.12),e,t*.78,0,-.08),r(x(.32,.32,.12,18),e,t*.92,.05,.05,0,0,w/2),r(x(.23,.23,.15,18),ne("#5fd0e0"),t*.93,.05,.05,0,0,w/2)]),r(pt(.76,.1),e,0,-.02,.72),...ft(10,(t,n)=>r(k(.065,8),E(),Math.sin(n)*.77,-.02+Math.cos(n)*.77,.82)),r(x(.2,.26,.3,14),e,0,1.18,0),r(x(.26,.26,.1,14),E(),0,1.36,0),r(c(1.75,.16,1.5,.06),e,0,-.66,0)]},cs:()=>[...Et(e=>[r(x(.32,.32,1.6,16),"#d99a3a",e*.38,.1,-.88),r(de("dt",()=>new Mi(.32,16,10)),"#d99a3a",e*.38,.9,-.88),r(x(.335,.335,.12,16),"#17225c",e*.38,.45,-.88),r(x(.335,.335,.12,16),"#17225c",e*.38,-.3,-.88),r(x(.08,.08,.22,10),Rt(),e*.38,1.28,-.88)]),r(x(.06,.06,.8,8),Rt(),0,1.32,-.88,0,0,w/2),ze("onda","#17225c","#cfe8f5",0,.1,-1.18,.01),r(pt(.42,.06,w),"#23262e",.5,1.4,-.6,0,.8),...Ve("#17225c")],ma:()=>Ai(3.2,_t("#8d97a3",{metalness:.4}),r(q(.17,.7,4),Rt(),0,.4,0),...Et(e=>r(q(.07,.42,4),Rt(),e*.17,.05,0,0,0,e*2.5)),r(x(.13,.13,.24,12),"#d99a3a",0,-.15,0),...ft(5,e=>r(pt(.1,.03),"#e2c08a",0,-1.1-e*.07,0,w/2))),cl2:()=>[...gn("#cfe8f5","#2b3f9e"),pe(r(cn("em",.32,.15,5,.08),"#ff8f5a",0,-.05,-.03),...ft(5,(e,t)=>r(k(.035,6),"#ffd9b0",-Math.sin(t)*.15,-.05+Math.cos(t)*.15,.08)),r(k(.05,8),"#ffd9b0",0,-.05,.08))],pt:{c:"#f2c14e",d:"#c98a2a",b:"#fff6d8",f:"nada",sp:1,r:"peixe",x:[At(.5,"#f2c14e",0,-.04,-.04,1,.95,.8),At(.4,"#fff6d8",0,-.22,.06,1,.7,.8),...ft(14,e=>{let t=e*2.4,n=-.35+e*.058,i=Math.sqrt(Math.max(.02,.25-(n+.04)**2));return r(q(.035,.16,5),"#c98a2a",Math.sin(t)*i*1.05,n,-.04+Math.cos(t)*i*.82,w/2*Math.cos(t),0,-w/2*Math.sin(t))}).filter(e=>e.position.z<.22),r(c(.12,.1,.05,.04),"#e07a5a",0,.09,.4)]}});ue({n:["Kabuto do Samuray","Duas L\xE2minas e Estandarte","Armadura do Templo","Katana do Templo","Hakama do Guerreiro","Sand\xE1lias do Dojo","Magatama de Jade","Pandinha da Bolha"],c:"#b3202a",d:"#1d1a20",a:"#d9a93a",l:"#f7ecd9",ic:"torii",st:2,b:3,bc:"#2a252c",ch:()=>[r(x(.6,.9,.62,18),"#1d1a20",0,.82,0),At(.6,"#1d1a20",0,1.1,0,1,.5,1),...ft(8,(e,t)=>r(c(.05,.62,.05,.01),E(),Math.sin(t)*.74,.85,Math.cos(t)*.74,Math.cos(t)*-.42,0,Math.sin(t)*.42)),r(c(1.5,.1,.5,.04),"#b3202a",0,.54,.72,.25),...[0,1,2].map(e=>r(x(1+e*.13,1.08+e*.13,.15,20),e%2?"#1d1a20":"#b3202a",0,.45-e*.17,-.12).clone()).map((e,t)=>{let n=de("shik"+t,()=>new ar(.95+t*.12,1.05+t*.12,.15,20,1,!1,w*.3,w*1.4));return e.geometry=n,e.material=_t(t%2?"#1d1a20":"#b3202a",{side:tn}),e}),...Et(e=>r(De("kuw",.07,t=>{t.moveTo(0,0),t.quadraticCurveTo(.75,.2,.8,1.25),t.quadraticCurveTo(.45,.55,0,.28)},.02),E(),0,.85,.76,0,e>0?0:w)),ze("sol","#b3202a","#f7ecd9",0,.92,.82,.24)],cs:()=>[...Et(e=>dt(at(r(c(.18,1.7,.12,.05),"#1d1a20"),r(x(.17,.17,.05,14),E(),0,.9,0),r(c(.14,.6,.12,.04),"#b3202a",0,1.22,0),...[0,1].map(t=>ie(.05,E(),0,1.1+t*.22,-.07)),r(c(.2,.14,.14,.04),E(),0,-.85,0)),0,.2,-.7-e*.09,0,0,e*.75)),r(x(.04,.04,2.6,6),Ce,0,.55,-1.4),r(c(.85,.06,.06,.02),Ce,.36,1.8,-1.4),r(c(.3,.3,.8,.06),"#1d1a20",0,.1,-1.05),r(c(.75,1.5,.05,.02),[...Array(4).fill(_t("#f7ecd9")),Ti("torii","#f7ecd9","#b3202a"),Ti("torii","#f7ecd9","#b3202a")],.42,1.03,-1.42)],ma:()=>[r(c(.13,.8,.13,.05),"#1d1a20",0,-.05,0),...ft(4,e=>ie(.07,"#b3202a",0,-.32+e*.18,.06)),r(x(.24,.24,.06,18),E(),0,.38,0),r(De("katana",.05,e=>{e.moveTo(-.09,0),e.lineTo(.09,0),e.quadraticCurveTo(.12,1.2,.34,2.2),e.lineTo(.2,2.12),e.quadraticCurveTo(-.04,1.2,-.09,0)},.015),Rt(),0,.42,-.025)],cl2:()=>[...gn("#1d1a20","#b3202a"),pe(r(De("maga",.1,e=>{e.absarc(0,.02,.2,-.4,w,!1),e.quadraticCurveTo(-.2,-.32,.12,-.38),e.quadraticCurveTo(-.02,-.22,.18,-.06)},.02),ne("#17a673"),0,-0,-.04),r(x(.05,.05,.16,10),It,-.02,.06,.02,w/2))],pt:{c:"#ffffff",d:"#23222a",b:"#ffffff",o:"redonda",p:"#23222a",x:[...Et(e=>[At(.15,"#23222a",e*.18,.27,.26,1,1.15,.4),r(k(.075,10),"#fff",e*.165,.29,.31),r(k(.048,8),It,e*.16,.29,.36),r(k(.15,12),"#23222a",e*.29,.5,0)]),r(c(.7,.1,.57,.04),"#b3202a",0,.42,.04),r(c(.1,.26,.05,.02),"#b3202a",.36,.36,-.2,0,0,.4)]}});ue({n:["Castelo na Coroa","Asas de Cristal","Traje do Castelo","Espada de Cristal","Cal\xE7a de Vidro","Botas de Cristal","Cora\xE7\xE3o Lapidado","Unic\xF3rnio da Bolha"],c:"#9a7be0",d:"#4a3a94",a:"#ffd0ee",l:"#f7f2ff",mt:"#dfe4f2",ic:"cristal",st:0,ch:()=>[r(x(.86,.82,.34,20),ne("#c9b8ff"),0,.64,0),r(pt(.86,.04),Rt(),0,.8,0,w/2),...[[0,0,.34,1.05],[-.55,.3,.2,.7],[.55,.3,.2,.7],[-.45,-.42,.2,.85],[.45,-.42,.2,.85]].flatMap(([e,t,n,i],s)=>[r(x(n,n*1.1,i,8),ne(s%2?"#d9ccff":"#ffd0ee"),e,.8+i/2,t),r(x(n*1.2,n*1.1,.1,8),Rt(),e,.8+i,t),r(q(n*1.25,n*2.3,8),ne("#7f62d6"),e,.85+i+n*1.15,t),r(k(.05,6),"#ffffff",e,.88+i+n*2.3,t)]),r(c(.24,.34,.1,.08),"#4a3a94",0,1,.34),...ft(6,(e,t)=>ie(.12,ne("#ffffff"),Math.sin(t+.5)*.86,.66,Math.cos(t+.5)*.86,1.5))],cs:()=>Et(e=>[[.55,1.25,3.6,.26,.75],[.95,.75,3.7,.25,1.15],[.95,.2,3.2,.23,1.55],[.7,-.3,2.6,.2,2]].map(([t,n,i,s,a],o)=>ie(s,_t(["#c9b8ff","#ffd0ee","#a8d8ff","#e9e0ff"][o],{roughness:.05,transparent:!0,opacity:.88,emissive:"#8a6be0",emissiveIntensity:.2}),e*t,n,-.88,i,-e*a))).concat([r(c(.5,1.1,.24,.1),"#4a3a94",0,.35,-.62),ie(.22,ne("#ffd0ee"),0,.4,-.8,1.4)]),ma:()=>[r(x(.07,.07,.55,10),"#4a3a94",0,0,0),ie(.12,ne("#ffd0ee"),0,-.36,0),...Et(e=>ie(.17,ne("#c9b8ff"),e*.28,.36,0,.7)),ie(.15,ne("#ffd0ee"),0,.36,.05),ie(.3,_t("#d9ccff",{roughness:.05,transparent:!0,opacity:.9,emissive:"#8a6be0",emissiveIntensity:.3}),0,1.5,0,4),ie(.12,ne("#ffffff"),0,1.5,0,8)],cl2:()=>[...je(Rt()),pe(r(De("corac",.12,e=>{e.moveTo(0,-.26),e.bezierCurveTo(-.45,.05,-.25,.36,0,.15),e.bezierCurveTo(.25,.36,.45,.05,0,-.26)},.03),ne("#ff9bd8"),0,-.02,-.02),ie(.07,ne("#ffffff"),-.08,.08,.16),...Et(e=>ie(.07,ne("#c9b8ff"),e*.3,.02,0,1.5)))],pt:{c:"#ffffff",d:"#ffd0ee",b:"#fdf6ff",o:"ponta",r:"peludo",y:"#6b4fc0",x:[r(q(.07,.42,8),_t("#f2c14e",{metalness:.3}),0,.68,.16,.25),...[["#c9b8ff",.5,-.05],["#ffd0ee",.42,-.2],["#a8d8ff",.24,-.29]].map(([e,t,n])=>r(k(.13,10),e,0,t,n))]}});ue({n:["Sol Nascente","Bal\xE3o da Partida","Casaco do Entardecer","Biruta do Viajante","Cal\xE7a do Poente","Botas da Longa Estrada","Sol de Bolso","Borboletinha da Bolha"],c:"#f0803c",d:"#8a2f5f",a:"#ffd166",l:"#fff0d9",ic:"sol",st:4,b:4,pl:["#fff0d9","#ffd9b0","#ffffff"],ch:()=>[r(x(1.1,1.2,.16,26),ne("#e0588a"),0,.54,0),...ft(3,e=>r(pt(.85-e*.18,.025),"#ffd9b0",0,.63,0,w/2)),r(de("meio",()=>new Mi(.74,24,14,0,w*2,0,w/2)),wt("#ffb52e",.55),0,.62,0),...ft(9,e=>{let t=(e-4)*.36;return r(q(e%2?.09:.13,e%2?.4:.62,5),wt(e%2?"#ff8a4a":"#ffd166",.6),Math.sin(t)*(e%2?.98:1.06),.68+Math.cos(t)*(e%2?.98:1.06),0,0,0,-t)}),...Et(e=>dt(ps(.55,"#fff3e6"),e*.72,.78,.55)),...[[-.45,1.55],[.5,1.7]].map(([e,t])=>at(...Et(n=>r(c(.2,.04,.05,.02),"#5a2040",e+n*.08,t,.6,0,0,n*.4))))],cs:()=>[At(.85,Ye("balao",(e,t,n)=>{for(let i=0;i<8;i++)e.fillStyle=["#f0803c","#fff0d9","#c74a7a","#ffd166"][i%4],e.fillRect(i*t/8,0,t/8+1,n)}),0,1.35,-1.35,1,1.12,1),r(x(.5,.2,.4,14),"#c74a7a",0,.45,-1.35),r(pt(.8,.05),E(),0,1.1,-1.35,w/2),...ft(4,(e,t)=>r(x(.018,.018,.6,4),Ot,Math.sin(t+.78)*.24,.05,-1.35+Math.cos(t+.78)*.24)),r(c(.62,.46,.55,.08),Ce,0,-.4,-1.3),r(c(.68,.1,.6,.04),E(),0,-.2,-1.3),r(c(.4,.5,.5,.06),kt,0,-.4,-.8),...Ve()],ma:()=>[r(x(.05,.05,2.8,8),Ot,0,.65,0),r(k(.1,8),E(),0,2.1,0),...ft(5,e=>r(x(.3-e*.035,.265-e*.035,.36,14),e%2?"#fff0d9":"#f0803c",.36+e*.34,1.9-e*e*.035,0,0,0,w/2-.08-e*.06)),r(pt(.3,.03),E(),.19,1.9,0,0,w/2)],cl2:()=>[...gn("#f0803c","#ffd166"),pe(r(x(.2,.2,.09,20),wt("#ffb52e",.5),0,-.06,0,w/2),...ft(8,(e,t)=>r(q(.055,.17,4),E(),Math.sin(t)*.29,-.06+Math.cos(t)*.29,0,0,0,-t)),...Et(e=>r(k(.025,6),It,e*.07,-.02,.05)),r(pt(.07,.014,w),It,0,-.08,.05,0,0,w))],pt:{c:"#5a2f55",d:"#3a1c38",b:"#ffd9b0",f:"nada",sp:1,x:[...Et(e=>[At(.3,"#f0803c",e*.48,.16,-.14,1,1.15,.18,0,e*-.3),At(.2,"#ffd166",e*.48,.17,-.09,1,1.15,.18,0,e*-.3),At(.21,"#c74a7a",e*.42,-.3,-.14,1,1.1,.18,0,e*-.3),r(x(.016,.016,.32,5),"#3a1c38",e*.13,.62,.05,0,0,e*-.35),r(k(.045,8),"#ffd166",e*.19,.78,.05)])]}});ue({n:["Chap\xE9u de Bolo","Presente da Amizade","Casaco da Turma","Bal\xF5es da VanVan","Cal\xE7a de Confete","Botas de La\xE7o","Cora\xE7\xE3o da Amizade","Ursinho da Bolha"],c:"#ff6fa3",d:"#6b3fa0",a:"#ffd84d",l:"#fff5fa",cl:"#ffd84d",ic:"coracao",st:0,ch:()=>[r(x(1.05,1.05,.08,26),Rt(),0,.52,0),r(x(.86,.86,.46,24),"#ffd9b0",0,.79,0),r(x(.88,.88,.16,24),"#ff6fa3",0,1,0),...ft(12,(e,t)=>At(.12,"#ff6fa3",Math.sin(t)*.83,.9-e%2*.06,Math.cos(t)*.83,.9,1.4,.6)),r(x(.55,.55,.4,22),"#fff5fa",0,1.27,0),r(x(.57,.57,.12,22),"#6b3fa0",0,1.44,0),...ft(8,(e,t)=>r(k(.09,8),e%2?"#d3122f":"#ffffff",Math.sin(t)*.46,1.54,Math.cos(t)*.46)),...[-.2,0,.2].map((e,t)=>at(r(x(.045,.045,.36,8),["#ffd84d","#4fc3f7","#7ed957"][t],e,1.7,0),At(.055,wt("#ffb52e",1),e,1.96,0,1,1.6,1))),...ft(14,(e,t)=>r(c(.05,.12,.04,.01),["#4fc3f7","#7ed957","#ffd84d","#6b3fa0"][e%4],Math.sin(t*1.1)*.87,.68+e%3*.06,Math.cos(t*1.1)*.87,0,t*1.1,e))],cs:()=>[r(c(1.45,1.35,.85,.08),"#6b3fa0",0,.05,-.98),r(c(1.55,.34,.95,.08),"#8a5cc4",0,.78,-.98),r(c(.26,1.75,.98,.03),"#ffd84d",0,.13,-.98),r(c(1.58,.22,.98,.03),"#ffd84d",0,.2,-.98),...Et(e=>[At(.3,"#ffd84d",e*.3,1.14,-.98,1.1,.65,.5,0,0,e*.5),At(.16,"#e8b92a",e*.3,1.14,-1.06,1.1,.6,.4,0,0,e*.5)]),r(k(.14,10),"#ffd84d",0,1.04,-1),...[[-.45,-.25],[.45,-.25],[-.45,.45],[.45,.45]].map(([e,t])=>ze("coracao","#8a5cc4","#fff5fa",e,t,-1.42,.01)),...Ve("#6b3fa0")],ma:()=>[...[[-.45,2,.05,"#ff6fa3"],[.4,2.1,0,"#ffd84d"],[0,2.45,-.05,"#4fc3f7"],[.05,1.85,.3,"#7ed957"]].flatMap(([e,t,n,i])=>{let s=Math.hypot(e,t-.1);return[At(.36,_t(i,{roughness:.15}),e,t,n,1,1.18,1),r(q(.07,.1,6),i,e,t-.46,n),r(k(.05,6),"#fff",e-.13,t+.17,n+.3),r(x(.013,.013,s-.4,4),"#ffffff",e*.4,(t-.4)/2,n*.5,0,0,-Math.atan2(e,t)*.9)]}),r(x(.06,.06,.3,8),"#6b3fa0",0,0,0)],cl2:()=>[...gn("#ffd84d","#4fc3f7"),pe(r(De("corac",.12,e=>{e.moveTo(0,-.26),e.bezierCurveTo(-.45,.05,-.25,.36,0,.15),e.bezierCurveTo(.25,.36,.45,.05,0,-.26)},.03),"#ff4f8a",0,-.02,-.02),r(de("vv",()=>new Un(.26,.16)),new sn({transparent:!0,map:si("vvt",(e,t,n)=>{e.fillStyle="#fff",e.font="800 170px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("VV",t/2,n*.55)})}),0,.03,.155))],pt:{c:"#b9824f",d:"#e3b98a",b:"#f3dcbd",o:"redonda",r:"curto",x:[r(De("corp",.06,e=>{e.moveTo(0,-.15),e.bezierCurveTo(-.26,.03,-.14,.2,0,.09),e.bezierCurveTo(.14,.2,.26,.03,0,-.15)},.02),"#ff4f8a",0,-.2,.3),r(q(.13,.3,10),"#ffd84d",0,.64,.02),r(k(.05,8),"#ff6fa3",0,.8,.02)]}});ue({n:["Coroa de Fichas","\xC1s do Estudo","Jaqueta ThinkToMove","Pe\xE7a do Rei","Cal\xE7a do Drill","Botas do Grind","Naipe Roxo","Robozinho da Bolha"],c:"#6d28d9",d:"#1e1338",a:"#f2b632",l:"#f4efff",cl:"#7c3aed",ic:"naipe",st:0,ch:()=>{let e=(t,n,i,s,a=.46)=>at(r(x(a,a,.15,22),t,n,i,s),r(x(a*.62,a*.62,.16,20),"#ffffff",n,i,s),...ft(6,(o,l)=>r(c(.16,.16,.08,.02),"#ffffff",n+Math.sin(l)*(a-.02),i,s+Math.cos(l)*(a-.02),0,l)));return[r(c(1.62,.38,1.52,.16),"#1e1338",0,.6,0),r(c(1.66,.1,1.56,.03),E(),0,.46,0),...[0,1,2,3,4].map(t=>e(["#6d28d9","#1e1338","#f2b632","#6d28d9","#d3122f"][t],0,.88+t*.165,0,.55)),...[0,1,2].map(t=>e(["#f2b632","#6d28d9","#1e1338"][t],-.62,.86+t*.165,.2,.36)),...[0,1].map(t=>e(["#d3122f","#6d28d9"][t],.64,.86+t*.165,.2,.36)),dt(ys(0,0),0,1.98,0,0,0,0,1.25),ze("naipe","#6d28d9","#ffffff",0,.62,.78,.22)]},cs:()=>{let e=(i,s)=>Ye("carta"+i+s,(a,o,l)=>{a.fillStyle="#fff",a.fillRect(0,0,o,l),a.fillStyle=s,a.font="800 62px Georgia,serif",a.textAlign="center",a.fillText(i,34,62),Si(a,"naipe",34,92,34,s,26),Si(a,"naipe",o/2,l*.56,120,s,90),a.save(),a.translate(o,l),a.rotate(w),a.fillText(i,34,62),a.restore()}),t=_t("#ffffff"),n=ra("naipe","#6d28d9","#a78bfa",4);return[[-.42,.35,.28,"R"],[.42,.35,-.28,"A"]].map(([i,s,a,o],l)=>dt(at(r(c(1.35,1.95,.07,.05),[t,t,t,t,n,e(o,l?"#1e1338":"#6d28d9")]),r(c(1.41,2.01,.05,.06),l?E():"#6d28d9",0,0,.02)),i,s,-.72-l*.1,0,0,a)).concat(Ve("#1e1338"))},ma:()=>{let e=_t("#6d28d9",{roughness:.25});return[r(x(.3,.38,.2,20),e,0,.2,.1),r(x(.26,.3,.1,20),E(),0,.35,.1),r(x(.14,.25,.75,18),e,0,.74,.1),r(x(.25,.16,.12,18),E(),0,1.15,.1),r(x(.29,.18,.34,18),e,0,1.37,.1),At(.28,e,0,1.55,.1,1,.45,1),r(c(.09,.42,.09,.03),E(),0,1.85,.1),r(c(.28,.09,.09,.03),E(),0,1.9,.1)]},cl2:()=>[...je(),pe(dt(at(r(De("esp",.05,e=>{e.moveTo(0,.26),e.bezierCurveTo(.36,-.02,.2,-.24,.04,-.12),e.lineTo(.1,-.26),e.lineTo(-.1,-.26),e.lineTo(-.04,-.12),e.bezierCurveTo(-.2,-.24,-.36,-.02,0,.26)}),ne("#7c3aed"))),0,-.05,0,0,0,0,1.3),r(pt(.38,.035),E(),0,-.05,0))],pt:{c:"#8b5cf6",d:"#5b21b6",b:"#ede9fe",f:"nada",x:[r(c(.56,.3,.05,.07),"#1e1338",0,.24,.3),...Et(e=>[r(c(.12,.15,.04,.03),wt("#5ef0d0",1),e*.14,.26,.34),r(x(.09,.09,.1,12),"#f2b632",e*.38,.2,.02,0,0,w/2)]),r(pt(.07,.015,w),wt("#5ef0d0",1),0,.16,.335,0,0,w),r(x(.02,.02,.24,5),Rt(),0,.6,.02),r(k(.07,10),wt("#f2b632",.9),0,.74,.02),ze("naipe","#5b21b6","#ffffff",0,-.22,.25,.13)]}});ue({n:["Ilha Flutuante","Asas de Nuvem","Manto Celeste","Harpa dos C\xE9us","Cal\xE7a das Alturas","Botas de Nuvem","Gota de Arco-\xCDris","Ovelhinha da Bolha"],c:"#8ec9f5",d:"#3f7fc0",a:"#ffd766",l:"#ffffff",ic:"vento",st:4,b:1,bc:"#cfe8fb",pl:["#ffffff","#f3f9ff","#e4f1fc"],ch:()=>[dt(ps(1.35),0,.92,-.08),r(q(.72,.7,9),"#8a6a4c",0,1.25,0,w),r(x(.78,.72,.2,16),"#6cbf5a",0,1.62,0),r(q(.36,.62,5),"#a3b2bf",-.28,1.98,-.12),r(q(.17,.24,5),"#ffffff",-.28,2.18,-.12),...[[.35,.1],[.12,.32]].map(([e,t])=>at(r(x(.04,.05,.2,6),Ot,e,1.8,t),r(q(.17,.4,7),"#3f8f4a",e,2.05,t))),r(c(.2,.72,.06,.03),ne("#8fdcff"),.05,1.32,.66),r(c(.2,.06,.4,.03),ne("#8fdcff"),.05,1.73,.5),dt(ps(.35),.85,1.7,.1),dt(ps(.3),-.92,1.45,.2)],cs:()=>[...Et(e=>[[.5,.75,.42],[.95,1.05,.4],[1.35,1.3,.32],[1,.6,.36],[1.4,.8,.28],[.8,.15,.32],[1.2,.3,.24]].map(([t,n,i],s)=>r(k(i,14),s%3===2?"#e4f1fc":"#ffffff",e*t,n,-.85-s%2*.1))),r(pt(.42,.06),wt("#ffd766",.5),0,.45,-.85),dt(ps(.7),0,-.3,-.82),...["#ff7b7b","#ffd766","#7ed98a","#6fb6ff"].map((e,t)=>r(de("arco"+t,()=>new En(.95-t*.1,.05,6,24,w)),e,0,.5,-1.2))],ma:()=>[dt(at(r(De("harpa",.12,e=>{e.moveTo(-.4,-.6),e.lineTo(-.26,-.6),e.lineTo(-.26,.75),e.quadraticCurveTo(.1,.95,.55,.55),e.lineTo(.62,.68),e.quadraticCurveTo(.1,1.15,-.4,.9)},.03),E(),0,0,-.06),r(c(.12,1.45,.16,.05),E(),.12,-.02,0,0,0,-.66),...ft(6,e=>r(x(.012,.012,1.2-e*.2,4),"#ffffff",-.16+e*.12,.15+e*.055,0)),ie(.1,Pe("#2aa7e0"),-.33,.98,.05)),0,.85,.1)],cl2:()=>[...gn("#ffffff","#8ec9f5"),pe(...["#ff7b7b","#ffd766","#7ed98a","#6fb6ff"].map((e,t)=>r(de("arq"+t,()=>new En(.28-t*.05,.028,6,18,w)),e,0,-.08,0)),...Et(e=>r(k(.1,10),"#ffffff",e*.2,-.1,.02)),At(.07,ne("#4aa3df"),0,-.24,0,1,1.4,1))],pt:{c:"#f3d9bd",d:"#d9b48f",b:"#ffffff",o:"caida",p:"#5a4638",x:[...ft(12,e=>{let t=e*2.4;return r(k(.17,10),"#ffffff",Math.sin(t)*.27,-.36+e*.022,-.05+Math.cos(t)*.22)}).filter(e=>e.position.z<.2),...[[-.2,.52,.1],[0,.58,.12],[.2,.52,.1],[-.1,.55,-.1],[.12,.55,-.1]].map(([e,t,n])=>r(k(.15,10),"#ffffff",e,t,n)),r(pt(.2,.022),wt("#ffd766",.8),0,.86,.02,w/2)]}});ue({n:["Crista da \xDAltima Onda","Prancha da Despedida","Casaco da \xDAltima Mar\xE9","Fogos da Virada","Cal\xE7a da Espuma","Botas da Areia Final","Concha Espiral","Foquinha da Bolha"],c:"#1669a8",d:"#0c3157",a:"#e6edf5",l:"#ffffff",mt:"#d5dde8",ic:"onda",st:0,ch:()=>[r(x(1,1.1,.2,24),ne("#38a6d9"),0,.56,0),...[[0,"#1669a8",.5],[.13,"#38a6d9",.38],[-.13,"#0c3157",.38]].map(([e,t,n])=>r(De("ondaC"+n,n,i=>{i.moveTo(-.95,0),i.bezierCurveTo(-.7,1.1,.2,1.75,.95,1.15),i.bezierCurveTo(1.2,.85,1,.5,.7,.6),i.bezierCurveTo(.85,.8,.55,1,.3,.75),i.bezierCurveTo(.05,.5,.35,.15,.9,0)},.03),t,0,.6,e-n/2,0,0,0)),...[[.95,1.75],[.7,1.95],[.35,2.08],[0,2.02],[-.32,1.84],[-.6,1.55],[1.1,1.5]].map(([e,t],n)=>r(k(.13+n%2*.03,10),"#ffffff",e,t,(n%3-1)*.12)),...ft(10,(e,t)=>At(.17,"#ffffff",Math.sin(t)*1.02,.66,Math.cos(t)*1.02,1,.55,1))],cs:()=>[dt(at(At(.56,"#ffffff",0,0,0,1,2.9,.16),At(.5,"#1669a8",0,0,-.03,1,2.8,.16),r(c(.1,2.6,.06,.02),"#ffffff",0,0,-.1),...[-.55,.55].map(e=>r(c(.8,.13,.05,.02),"#ff8f5a",0,e,-.1)),ze("estrela","#0c3157","#ffffff",0,0,-.12,.01),r(Re("quil",[[0,0],[.3,-.1],[.1,.4]],.05),"#0c3157",0,-1.3,-.12,0,w/2)),0,.55,-.85,0,0,.3),r(c(.18,2.1,.08,.03),"#0c3157",0,.05,.55,0,0,.68)],ma:()=>[r(x(.03,.03,1.5,6),Ot,0,.4,0),r(x(.17,.17,.75,14),"#1669a8",0,1.05,.08),r(x(.18,.18,.1,14),"#ffffff",0,1.2,.08),r(q(.24,.36,14),"#ff8f5a",0,1.6,.08),...ft(10,(e,t)=>at(r(c(.04,.32,.04,.01),wt(["#ffd766","#ff7bb0","#6fe0ff"][e%3],.9),Math.sin(t)*.48,2.25+Math.cos(t)*.48,.05,0,0,-t),r(k(.06,6),wt(["#ffd766","#ff7bb0","#6fe0ff"][e%3],.9),Math.sin(t)*.74,2.25+Math.cos(t)*.74,.05))),ie(.12,wt("#ffffff",1),0,2.25,.05)],cl2:()=>[...je(Rt()),pe(...ft(10,e=>{let t=e*.75,n=.05+e*.024;return r(k(+(.05+e*.009).toFixed(3),8),e%2?"#ffd9c2":"#ffb99a",Math.cos(t)*n,-.05+Math.sin(t)*n,0)}))],pt:{c:"#9fb0bf",d:"#7f909f",b:"#e6edf3",r:"peixe",x:[...Et(e=>ft(3,t=>r(c(.22,.012,.012,.003),It,e*.24,.03+t*.045,.4,0,0,e*(t-1)*.15))),r(c(.6,.12,.5,.05),"#d7384a",0,-.03,.02),r(k(.17,14),Ye("bola",(e,t,n)=>{for(let i=0;i<6;i++)e.fillStyle=["#ff6b6b","#ffffff","#4fa8ff"][i%3],e.fillRect(i*t/6,0,t/6+1,n)}),0,.68,.06)]}});var Ge=(e,t)=>([t].flat(9).forEach(n=>n?.traverse?.(i=>i.userData.k=e)),t),wf=aa,Ss={cl:["Colar",wf],co:["Corpo",Gg,"p","pele"],cb:["Cabelo",Fu,"c1","cabelo"],ol:["Olhos",Og],bo:["Boca",kg],ba:["Barba",Ou,"c1","cabelo"],ro:["Rosto",zu],ch:["Chap\xE9u",qi,"c2","roupa"],rp:["Roupa",Jn,"c3","roupa","c4"],ca:["Cal\xE7a",Ts,"c5","roupa"],bt:["Bota",$n,"c4","roupa"],cs:["Costas",As,"c6","roupa"],ma:["M\xE3o",Es,"c4","roupa"],pt:["Companhia",Zn,"c7","roupa"],ps:["Pose",Vg]},l_=e=>Ss[e][1].map(t=>t[0]),c_=Object.values(Ss).reduce((e,t)=>e+t[1].length,0),Bo={p:2,co:1,cb:1,c1:1,ol:0,bo:0,ba:0,ro:0,ch:1,c2:0,rp:0,c3:0,c4:11,ca:0,c5:12,bt:0,cs:0,c6:0,ma:0,pt:0,c7:3,ps:0,cl:0},Fo=e=>Ss[e]?Ss[e][1].length:(e==="p"?ms.pele:e==="c1"?ms.cabelo:ms.roupa).length,la=e=>Object.fromEntries(Object.keys(Bo).map(t=>{let n=Number(e?.[t]);return[t,Number.isInteger(n)&&n>=0&&n<Fo(t)?n:Bo[t]]})),Cf={ch:["Len\xE7o da caveira","Chap\xE9u do Capit\xE3o"],rp:["Casaco do sobrevivente"],cs:["Capa do veterano","Livro dos estudos"],ro:["Mon\xF3culo de rubi"],ma:["B\xFAssola de ouro"],pt:["Polvo dourado"]},Ku=(e,t)=>!!Cf[e]?.includes(Ss[e][1][t][0]),ju=e=>{for(let t in Cf)Ku(t,e[t])&&(e[t]=t==="ch"||t==="rp"||t==="ma"?1:0);return e},f_=()=>ju(la(Object.fromEntries(Object.keys(Bo).map(e=>[e,e==="p"?Math.random()*8|0:(e==="cs"||e==="pt"||e==="ro"||e==="ba")&&Math.random()<.4?0:Math.random()*Fo(e)|0])))),h_=e=>{let t=2166136261;for(let i of String(e).trim().toLowerCase())t^=i.codePointAt(0),t=Math.imul(t,16777619);let n=()=>(t=Math.imul(t^t>>>15,2246822507),t^=t>>>13,(t>>>0)/4294967296);return ju(la(Object.fromEntries(Object.keys(Bo).map(i=>[i,i==="p"?n()*8|0:(i==="cs"||i==="pt")&&n()<.6?0:n()*Fo(i)|0]))))},Lo=1.64;function ca(e){let t=la(e),n=new Xe,i=new Xe;n.add(i);let s=ms.pele[t.p],a=_t(s),o=K=>ms.roupa[t[K]],l=K=>_t(o(K)),f=_t(ms.cabelo[t.c1]),u=[.88,1,1.14][t.co],h=Jn[t.rp][1](o("c3"),o("c4")),m=K=>{let[gt,zt,et]=K;return gt==="liso"?_t(zt):Bu(gt,zt,et??zt)},d=Ts[t.ca][1],g=d.lis?Ye("pl"+o("c5"),(K,gt,zt)=>Du(K,gt,zt,o("c5"),"#ffffff99",6,1)):l("c5"),v=K=>{let gt=new Xe;if(gt.position.set(K*.46,Lo,0),gt.scale.y=Lo/1.9,d.pau&&K>0)gt.add(r(c(.8,.8,.86,.1),g,0,-.4,0),r(x(.2,.13,1.2,10),Ot,0,-1.3,0),r(x(.26,.26,.14,10),E(),0,-.82,0));else{let et=d.curta||d.saia||d.kilt?1:1.6;gt.add(r(c(.78,1.75,.84,.1),a,0,-.92,0),Ge("ca",r(c(.84,d.drg||d.cac||d.tes||d.rot||d.pn?1.02:et,.9,.1),d.drg?_t(Cu):d.rot||d.pn?_t(Pn):g,0,d.drg||d.cac||d.tes||d.rot||d.pn?-.51:-et/2,0))),d.drg&&gt.add(...Ge("ca",[r(c(.07,1,.2,.02),E(),K*.42,-.51,0),...d.drg===1?[r(c(.6,.2,.12,.05),Mn,0,-.42,.46),r(c(.48,.2,.14,.05),E(),0,-.58,.47),r(c(.34,.18,.16,.05),Mn,0,-.73,.47)]:[]])),d.rasgo&&[-.26,0,.26].forEach((j,Z)=>gt.add(r(q(.16,.34,4),g,j,-1.05,.3-Z%2*.1,w),r(q(.16,.3,4),g,j,-1.03,-.3,w))),d.lado&&gt.add(r(c(.06,et,.24,.02),E(),K*.42,-et/2,0)),d.rem&&gt.add(r(c(.36,.36,.05,.02),"#c9862f",.05*K,-.7,.45,0,0,.2*K),r(c(.3,.26,.05,.02),"#1f8f84",-.1,-1.2,.45,0,0,-.15)),d.joe&&gt.add(r(k(.36,10),Rt(),0,-.85,.24)),d.pn&&gt.add(...Ge("ca",d.pn(K))),d.rot&&gt.add(...Ge("ca",[r(c(.86,1.02,.92,.1),jg(),0,-.51,0),r(c(.07,1,.2,.02),E(),K*.43,-.51,0),...d.rot===1?[r(c(.5,.34,.12,.06),Tf(),0,-.76,.44),r(c(.54,.06,.13,.02),E(),0,-.58,.45),r(c(.54,.06,.13,.02),E(),0,-.94,.45)]:[r(c(.9,.08,.96,.02),E(),0,-.94,0)]])),d.tes&&gt.add(...Ge("ca",[r(c(.86,1.02,.92,.1),bf,0,-.51,0),...d.tes===1?[r(c(.16,.46,.5,.06),Ms,K*.46,-.62,.02),r(c(.18,.12,.54,.04),Ce,K*.47,-.42,.02),Rn(K*.5,-.32,.12,0,w/2,.8),Rn(K*.5,-.33,-.1,.3,w/2,.8),r(c(.34,.3,.06,.03),Cn,.1*K,-.72,.47,0,0,.15*K)]:[]])),d.cac&&gt.add(...Ge("ca",[r(c(.86,1.02,.92,.1),"#4d4a3a",0,-.51,0),...d.cac===1?[r(c(.62,.36,.12,.06),Do,0,-.66,.46),r(c(.9,.07,.96,.02),On,0,-.5,0),r(c(.9,.07,.96,.02),On,0,-.84,0),...K>0?[r(c(.14,.5,.3,.05),On,.49,-.62,.05),r(c(.12,.26,.12,.04),ye(),.5,-.28,.05)]:[]]:[r(c(.9,.07,.96,.02),qe,0,-.92,0)]]));let N=Ge("bt",at($n[t.bt][1](a,l("c4"))));N.position.y=-1.9,gt.add(N)}return gt},M=v(-1),_=v(1);i.add(M,_);let p=new Xe;p.position.y=Lo,i.add(p);let T=new Xe;T.position.y=.85,T.scale.x=u,p.add(T);let b=m(h.t),y=h.fr?Ye(["fr",t.rp,o("c3"),o("c4")].join(),(K,gt,zt)=>{Nu[h.t[0]](K,gt,zt,h.t[1],h.t[2]??h.t[1]),h.fr(K,gt,zt)}):b;T.add(Ge("rp",r(c(1.7,1.7,.95,.12),h.ld?[h.ld,h.ld,h.ld,h.ld,y,h.ld].map(K=>typeof K=="string"?_t(K):K):[b,b,b,b,y,b])),...Ge("rp",h.p),...Ge("cs",As[t.cs][1](l("c6"))),...Ge("cl",wf[t.cl][1]())),d.te&&T.add(...Ge("ca",d.te())),d.rot===2&&T.add(...Ge("ca",[r(c(1.88,.34,1.14,.12),Ke,0,-.95,0),r(c(2.06,.34,1.3,.1),bs(),0,-1.17,0),r(c(2.12,.07,1.36,.03),E(),0,-1.33,0),r(c(2.18,.2,1.42,.08),Pn,0,-1.42,0)])),d.tes===2&&T.add(...Ge("ca",[r(c(1.88,.36,1.14,.12),Cn,0,-.96,0),r(c(2.06,.3,1.3,.1),"#efe4cb",0,-1.17,0),r(c(2.16,.2,1.4,.08),Cn,0,-1.34,0),...Array.from({length:13},(K,gt)=>Rn(-.9+gt*.15,-1.1-Math.cos((gt-6)/6*1.4)*.14,.68,0,0,.6)),...[-1,1].flatMap(K=>[0,1,2,3].map(gt=>{let zt=Rn(K*1.07,-1.12,-.45+gt*.3,0,w/2,.6);return zt.rotation.set(0,0,w/2),zt}))])),d.cac===2&&T.add(...Ge("ca",Array.from({length:14},(K,gt)=>{let zt=gt/14*w*2,et=.52+gt%2*.1;return r(c(.4,et,.1,.04),gt%2?Do:"#5a3a26",Math.sin(zt)*1.02,-.82-et/2,Math.cos(zt)*.63,0,zt)}))),d.drg===2&&T.add(...Ge("ca",[r(c(1.86,.34,1.12,.12),gr,0,-.95,0),r(c(2.04,.28,1.28,.1),gr,0,-1.13,0),r(c(2.1,.07,1.34,.03),E(),0,-1.27,0),r(c(2.16,.18,1.4,.07),Cu,0,-1.36,0),...[-3,-2,-1,0,1,2,3].map(K=>r(c(.05,.42,.05,.02),"#7d1529",K*.29,-1.03,.62+(Math.abs(K)>2,0),-.08,0,K*.035))])),d.saia&&[0,1,2].forEach(K=>T.add(r(x(.88+K*.12,1+K*.14,.36,14),K%2?_t(Qt):l("c5"),0,-.98-K*.28,0))),d.kilt&&Array.from({length:12},(K,gt)=>{let zt=gt/12*w*2;T.add(r(c(.46,.95,.1,.04),gt%2?kt:l("c5"),Math.sin(zt)*.88,-1.25,Math.cos(zt)*.56,0,zt))});let z=K=>{let gt=new Xe;gt.position.set(K*(.85*u+.31),1.55,0);let zt=[.54,.64,.76][t.co];gt.add(r(c(zt,1.7,zt,.12),a,0,-.68,0)),h.mg!=="pele"&&gt.add(Ge("rp",r(c(zt+.1,h.curta?.7:1.35,zt+.1,.12),m(h.mg),0,h.curta?-.2:-.5,0))),h.pu&&gt.add(Ge("rp",r(c(zt+.2,.34,zt+.2,.08),h.pu,0,-1.1,0))),gt.add(r(c(zt+.06,.56,zt+.12,.2),a,0,-1.46,.03),r(c(.2,.3,.22,.08),a,-K*(zt/2+.02),-1.4,.18));let et=new Xe;return et.position.set(0,-1.46,.1),gt.add(et),gt.userData.mao=et,gt},L=z(-1),U=z(1);p.add(L,U);let F=Es[t.ma],R=Ge("ma",at(F[1](l("c4")))),S=t.ma&&![2,3,4].includes(t.ps);if(R.rotation.set(S?t.ma===4||t.ma===18?.62:.72:.2,0,t.ma===4||t.ma===18?0:-.24),R.position.z=.12,U.userData.mao.add(R),F[2]){let K=at(F[2](l("c4")));K.rotation.set(.3,0,.24),K.position.z=.12,L.userData.mao.add(K)}let I=new Xe;I.position.y=2.5,I.scale.setScalar(1.2),p.add(I);let O=new sn({roughness:.46,map:si(["c",t.p,t.ol,t.bo].join(),K=>{K.scale(2,2),K.fillStyle=s,K.fillRect(0,0,256,256),K.fillStyle="#e0503c",K.globalAlpha=.16,[62,194].forEach(gt=>{K.beginPath(),K.arc(gt,156,20,0,7),K.fill()}),K.globalAlpha=1,wu(K,t.ol,76),wu(K,t.ol,180),zg(K,t.bo)},512,512)});I.add(r(de("cabeca",()=>new ds(1.3,1.22,1.22,6,.3)),[a,a,a,a,O,a]),r(x(.4,.44,.3,18),a,0,-.68,0));let G=[2,3,4,5,6,8,10,11,12,13,14,16,19,20,21].includes(t.ch)||$u.has(t.ch),H=at(Fu[t.cb][1](f));G&&([5,11,8,4,10].includes(t.cb)?(H.scale.set(.96,.72,.96),H.position.y=-.12):H.position.y=-.06),t.ch===16||t.ch===11&&[4,8].includes(t.cb)||I.add(H),I.add(at(Ou[t.ba][1](f),zu[t.ro][1](),Ge("ch",qi[t.ch][1](l("c2")))));let $=Zn[t.pt][1](l("c7")),Y=null;if($){Y=Ge("pt",$[1]);let K=new Xe;K.add(Y),$[0]==="o"?(K.position.set((t.ps===6?1.16:-1.16)*u,1.78,0),p.add(K)):(K.position.set(-1.9,$[0]==="v"?2.4:0,.5),i.add(K)),Y.userData.v=$[0]}let rt=Math.random()*6,Q=0,yt=[0,0],St=[[0,0,.08,.08],[0,-.35,.08,.55],[-2.7,-2.7,.3,.3],[0,-2.75,.08,.35],[-.9,-1.35,.15,.1],[-.35,-.2,.35,.3],[-2.75,-.35,.42,.35]][t.ps].slice();return S&&(St[1]=-.62),n.userData={av:t,partes:{cb:I,tr:p,bE:L,bD:U,pE:M,pD:_,pet:Y},acena:()=>Q=1.8,olha:(K,gt)=>yt=[K,gt],anima(K,gt=0,zt=!1){let et=zt?0:1,N=K*1.5+rt;if(p.position.y=Lo+Math.sin(N)*.03*et,I.rotation.y+=(yt[0]*.5+Math.sin(N*.37)*.14*et-I.rotation.y)*.12,I.rotation.x+=(yt[1]*.25-I.rotation.x)*.12,I.rotation.z=Math.sin(N*.5)*.025*et,L.rotation.set(St[0]+Math.sin(N)*.05*et,0,-St[2]-Math.sin(N*.8)*.025*et),U.rotation.set(St[1]-Math.sin(N)*.05*et,0,St[3]+Math.sin(N*.8)*.025*et),t.ps===1&&(L.rotation.z=-.62,L.rotation.y=.5),t.ps===4&&(M.rotation.x=.22,_.rotation.x=-.28,p.rotation.y=.18),t.ps===3&&(U.rotation.z=.3+Math.sin(N*3)*.22*et),Q>0){Q-=gt;let j=Math.min(1,Q*2,(1.8-Q)*4);L.rotation.x+=(-2.75-L.rotation.x)*j,L.rotation.z=-.25*j-Math.sin(K*11)*.3*j-.08,i.position.y=Math.abs(Math.sin(K*6))*.16*j}else i.position.y=0;if(Y){let j=Y.userData.v;Y.position.y=(j==="v"?Math.sin(N*1.2)*.18:Math.abs(Math.sin(N*1.7))*.05)*et,Y.rotation.y=(j==="o"?.2:.5)+Math.sin(N*.6)*.25*et}}},n.userData.anima(0),n}var Vo=(e,t)=>{e.add(new So("#fff3dc","#1d5a60",1.7));let n=new ur("#fff0cf",2.6);n.position.set(5,9,7),t&&(n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:32}),n.shadow.bias=-.002,n.shadow.normalBias=.03),e.add(n);let i=new ur("#7fd4d0",1.1);return i.position.set(-6,3,-6),e.add(i),n},Go=(e,t,n=!0)=>{let i=new ao({canvas:e,antialias:!0,alpha:n,powerPreference:"low-power"});return i.setPixelRatio(Math.min(devicePixelRatio||1,2)),i.shadowMap.enabled=t,i.shadowMap.type=nf,i},xs=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Ho=e=>e.traverse(t=>{t.isMesh&&[t.material].flat().forEach(n=>{n.map&&!Object.values(Lu).includes(n)&&n.dispose()})}),gf=null,mr=new Map;function u_(e,{w:t=240,h:n=300,close:i=!1}={}){let s=JSON.stringify([la(e),t,n,i]);if(mr.has(s))return mr.get(s);if(!gf){let d=document.createElement("canvas"),g=Go(d,!1);g.setPixelRatio(1);let v=new cs;Vo(v,!1),gf={r:g,s:v,cv:d,c:new Ze(24,1,.1,60)}}let{r:a,s:o,c:l,cv:f}=gf,u=ca(e);u.rotation.y=.32,o.add(u),a.setSize(t,n,!1),l.aspect=t/n;let h=i==="costas"?[0,2.9,0,15]:i==="pes"?[0,1.05,0,8.4]:i==="cara"?[0,4.1,0,5.4]:i==="topo"?[0,4.35,0,8]:i==="meio"?[0,2.7,0,11.5]:i?[0,4.3,0,9.8]:[0,3,0,16.6];i==="costas"&&(u.rotation.y=w-.5),l.position.set(0,h[1]+.7,h[3]),l.lookAt(...h.slice(0,3)),l.updateProjectionMatrix(),a.render(o,l);let m=f.toDataURL("image/webp",.86);return o.remove(u),Ho(u),mr.size>400&&mr.delete(mr.keys().next().value),mr.set(s,m),m}var Qu=(e,t)=>{let n=!1,i=0,s=0,a=!1,o=f=>{i=requestAnimationFrame(o);let u=Math.min(.05,(f-s)/1e3||0);s=f,t(f/1e3,u)},l=()=>{let f=a&&!document.hidden;f&&!n?(n=!0,s=performance.now(),i=requestAnimationFrame(o)):!f&&n&&(n=!1,cancelAnimationFrame(i))};new IntersectionObserver(f=>{a=f.at(-1).isIntersecting,l()}).observe(e),document.addEventListener("visibilitychange",l)},td=(e,t)=>{let n=null,i=0;e.style.touchAction="pan-y",e.addEventListener("pointerdown",s=>{n=[s.clientX,s.clientY],i=0}),addEventListener("pointermove",s=>{if(!n)return;let a=s.clientX-n[0];i+=Math.abs(a)+Math.abs(s.clientY-n[1]),n=[s.clientX,s.clientY],t.gira(a*.01)}),addEventListener("pointerup",s=>{n&&i<8&&s.target===e&&t.toca?.(s),n=null}),addEventListener("pointercancel",()=>n=null)},ed=(e,t=new Set)=>{e.updateMatrixWorld(!0);let n=e.matrixWorld.clone().invert(),i=new Map,s=[];e.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||t.has(a)||t.has(a.geometry))return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&!(l==="uv"&&a.material.map)&&o.deleteAttribute(l);o.clearGroups(),o.applyMatrix4(a.matrixWorld.clone().premultiply(n)),i.has(a.material)||i.set(a.material,[]),i.get(a.material).push(o),s.push(a)}),s.forEach(a=>a.parent.remove(a)),i.forEach((a,o)=>e.add(r(Eu(a),o)))};function d_(e,t){t.visible=!1;let n=new Xe,i=_t("#5a3420"),s=_t("#8a5530"),a=E();e.add(n),e.background=si("poente",(_,p,T)=>{let b=_.createLinearGradient(0,0,0,T);[[0,"#232a4a"],[.3,"#5b4468"],[.5,"#c9703f"],[.62,"#f7b758"],[.7,"#e58a45"],[1,"#2a2030"]].forEach(z=>b.addColorStop(...z)),_.fillStyle=b,_.fillRect(0,0,p,T);let y=_.createRadialGradient(p*.36,T*.56,4,p*.36,T*.56,T*.4);y.addColorStop(0,"#fff2c0ee"),y.addColorStop(.25,"#ffd06a88"),y.addColorStop(1,"#ffb04a00"),_.fillStyle=y,_.fillRect(0,0,p,T),_.fillStyle="#2b2745";for(let[z,L,U]of[[.02,.2,.13],[.24,.13,.08],[.88,.26,.12]])_.globalAlpha=.55,_.beginPath(),_.ellipse(p*z,T*.13,p*L,T*U*.35,0,0,7),_.fill();_.globalAlpha=1},512,512);let o=new Un(120,60,40,20);o.rotateX(-w/2);let l=new We(o,new sn({color:"#2c4a66",flatShading:!0,roughness:.35,metalness:.1}));l.position.set(0,-3.4,-42),e.add(l);let f=o.attributes.position.array.slice();for(let _=0;_<15;_++)n.add(r(c(1.72,.3,17,.04),_%3?_%3>1?"#7b4829":"#6e3f24":s,(_-7)*1.75,-1.32,-2));n.add(pn([-14,1.25,-8.6],[14,1.25,-8.6],.2,s),pn([-14,-.95,-8.6],[14,-.95,-8.6],.16,i),...Array.from({length:15},(_,p)=>r(x(.13,.2,2.2,8),i,(p-7)*1.75,.1,-8.6))),n.add(r(x(.5,.6,26,14),i,-6.3,8,-7),r(x(.62,.62,.35,14),a,-6.3,2.2,-7),r(x(.2,.2,12,10),i,-6.3,9.2,-6.7,0,0,w/2),pn([4.6,-1,-7.4],[4.9,12,-7.4],.2,i),r(x(.3,.3,.3,12),a,4.7,3,-7.4));let u=[],h=(_,p)=>u.push(..._,...p);for(let _=0;_<5;_++)h([-11+_*1.1,1.2,-8.4],[-6.6+_*.12,14,-7]);for(let _=1;_<11;_++){let p=_/13;h([-11+4.4*p,1.2+12.8*p,-8.4+1.4*p],[-6.6+.48*p,1.2+12.8*p,-8.4+1.4*p])}h([5,11.5,-7.4],[12,1.2,-8.4]),h([5,11.5,-7.4],[10,1.2,-8.4]);let m=new Oe;m.setAttribute("position",new ge(u,3)),n.add(new Wr(m,new rr({color:"#3a2418"}))),n.add(dt(at(r(c(2.5,1.15,1.6,.08),Ot,0,.58,0),r(x(.8,.8,2.5,14),"#6e3f24",0,1.75,-.95,0,0,w/2),...[-.95,.95].flatMap(_=>[r(c(.2,1.22,1.68,.04),a,_,.6,0),r(x(.84,.84,.2,14),a,_,1.75,-.95,0,0,w/2)]),r(c(2.56,.14,1.66,.04),a,0,1.16,0),r(c(.5,.56,.12,.06),a,0,.85,.84),...Array.from({length:44},(_,p)=>r(x(.17,.17,.07,10),a,Math.sin(p*2.4)*Math.sqrt(p/44)*1.02,1.42-p*.006,Math.cos(p*2.4)*Math.sqrt(p/44)*.62,.4+p%3*.4,0,p*.9)),...Array.from({length:12},(_,p)=>r(x(.18,.18,.07,10),a,-1.5+p*.31+p%2*.1,.05,1.15+p%3*.25,p%2*.25))),-3.7,-1.15,-3.2,0,.45)),n.add(r(x(2.35,2.5,.42,40),"#6e3f24",0,-.24,0),r(x(2.2,2.2,.06,40),"#a8703f",0,-.01,0),r(pt(2.38,.07),a,0,-.05,0,w/2),r(x(2.85,3,.5,40),i,0,-.7,0),r(pt(2.9,.08),a,0,-.46,0,w/2),r(pt(3,.07),a,0,-.95,0,w/2),...Array.from({length:7},(_,p)=>r(c(.03,.02,3.7,.01),kt,(p-3)*.58,.025,0)));let d=new Un(4.6,3.1,14,6),g=new We(d,new sn({map:si("jolly",(_,p,T)=>{_.fillStyle="#14151d",_.fillRect(0,0,p,T),yf(_,p,T,T/175)},400,252),side:tn,roughness:.9}));g.position.set(2.5,6.1,-7.2),n.add(g);let v=d.attributes.position.array.slice();ed(n,new Set([g]));let M=new hr("#ffb45a",30,14,1.6);return M.position.set(-4,4,3),e.add(M),_=>{let p=d.attributes.position;for(let b=0;b<p.count;b++){let y=(2.3-v[b*3])/4.6;p.array[b*3+2]=Math.sin(y*7-_*3)*.4*y,p.array[b*3+1]=v[b*3+1]+Math.sin(y*5-_*2.2)*.15*y}p.needsUpdate=!0,d.computeVertexNormals();let T=o.attributes.position;for(let b=0;b<T.count;b++)T.array[b*3+1]=Math.sin(f[b*3]*.4+_*.8)*.2+Math.sin(f[b*3+2]*.6-_*.6)*.2;T.needsUpdate=!0}}function p_(e,t,{runas:n=0,cena:i=!1}={}){let s=Go(e,!0),a=new cs,o=new Ze(26,1,.1,60);Vo(a,!0);let l=at(r(x(2.1,2.3,.3,28),Ot,0,-.15,0),r(x(2.12,2.12,.08,28),"#a8703f",0,0,0),...Array.from({length:7},(T,b)=>r(c(.03,.02,3.9,.01),kt,(b-3)*.58,.045,0)));a.add(l);let f=new Xe;a.add(f);let u=i?d_(a,l):null,h=[0,1,2].map(T=>{let b=new sn({color:"#33565a",roughness:.4}),y=r(de("runa",()=>new cr(.26)),b);return y.scale.y=1.35,a.add(y),y}),m,d=.35,g=0,v=n,M=T=>{m&&(f.remove(m),Ho(m)),m=ca(T),f.add(m)};M(t);let _=()=>{let T=e.clientWidth||300,b=e.clientHeight||380;s.setSize(T,b,!1),o.aspect=T/b;let y=Math.max(17.5,15/Math.min(1,o.aspect*1.05));o.position.set(0,i?4.7:4.3,i?y+1.2:y),o.lookAt(0,i?2.05:2.85,0),o.updateProjectionMatrix()};new ResizeObserver(_).observe(e),_(),td(e,{gira:T=>{d+=T,g=T},toca:()=>m.userData.acena()}),e.addEventListener("pointermove",T=>{let b=e.getBoundingClientRect();m.userData.olha(((T.clientX-b.left)/b.width-.5)*2,((T.clientY-b.top)/b.height-.4)*2)});let p=(T,b)=>{g*=.94,d+=g*.4,f.rotation.y=d,m.userData.anima(T,b,xs()),u?.(xs()?0:T),h.forEach((y,z)=>{let L=z<v,U=T*(xs()?0:.35)+z*2.094;y.position.set(Math.sin(U)*2.2,1.1+Math.sin(T+z)*.12,Math.cos(U)*2.2),y.rotation.y=T*.5,y.visible=L,L&&(y.material.color.set(["#5fd0c4","#ffcf5c","#ff8a6a"][z]),y.material.emissive.set(["#1f8f84","#c98a1f","#c5351f"][z]),y.material.emissiveIntensity=1)}),s.render(a,o)};return p(0,0),Qu(e,p),{troca:M,runas:T=>v=T,acena:()=>m.userData.acena(),vira:T=>{d=T,g=0}}}var dn=[[-17.6,3.5,2.9,.6],[-17,3.3,3.5,-1.6],[-15,3,3.9,-2.9],[-12,2.75,4.2,-3.5],[-9.1,2.7,4.35,-3.7],[-9,.12,4.35,-3.7],[-5,0,4.5,-3.8],[0,0,4.5,-3.8],[5,0,4.5,-3.8],[9.4,.12,4.2,-3.7],[9.5,1.75,4.2,-3.7],[12,1.85,3.6,-3.4],[14.5,2.1,2.6,-2.9],[16.8,2.5,1.35,-1.9],[18.8,3,.1,-.3]],pn=(e,t,n,i,s=7)=>{let a=new B(...e),o=new B(...t),l=r(x(n,n,1,s),i);return l.scale.y=a.distanceTo(o),l.position.copy(a).lerp(o,.5),l.quaternion.setFromUnitVectors(new B(0,1,0),o.sub(a).normalize()),l},yf=(e,t,n,i,s="#f3e7c8",a="#14151d")=>{e.save(),e.translate(t/2,n/2),e.scale(i,i),e.strokeStyle=s,e.lineCap="round",e.lineWidth=11;for(let o of[-1,1]){e.beginPath(),e.moveTo(-68*o,58),e.lineTo(68*o,-26),e.stroke(),e.fillStyle=s;for(let[l,f]of[[-70*o,50],[-64*o,66],[70*o,-34],[64*o,-18]])e.beginPath(),e.arc(l,f,9,0,7),e.fill()}e.fillStyle=a,e.beginPath(),e.arc(0,-8,50,0,7),e.fill(),e.fillStyle=s,e.beginPath(),e.ellipse(0,-14,42,38,0,0,7),e.fill(),e.beginPath(),e.roundRect(-24,10,48,34,8),e.fill(),e.fillStyle=a;for(let o of[-1,1])e.beginPath(),e.ellipse(17*o,-8,11,12,0,0,7),e.fill(),e.fillRect(8*o-1.5,28,3,16);e.fillRect(-1.5,28,3,16),e.beginPath(),e.moveTo(0,4),e.lineTo(-6,16),e.lineTo(6,16),e.fill(),e.fillStyle="#b3201c",e.beginPath(),e.moveTo(-44,-20),e.quadraticCurveTo(0,-36,44,-20),e.quadraticCurveTo(38,-58,0,-58),e.quadraticCurveTo(-38,-58,-44,-20),e.fill(),e.restore()},m_=(e,t,n,i)=>{let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#2a2b38"),s.addColorStop(1,"#15161f"),e.fillStyle=s,e.fillRect(0,0,t,n),e.strokeStyle="#0b0c12",e.lineWidth=3;for(let a=1;a<8;a++)e.beginPath(),e.moveTo(a*t/8,0),e.lineTo(a*t/8,n),e.stroke();e.strokeStyle="#d6a13a",e.lineWidth=8,e.strokeRect(10,10,t-20,n-20),e.lineWidth=2,e.strokeRect(22,22,t-44,n-44),i?.(e,t,n)};function g_(e){let t=new Xe,n=_t("#a8703f"),i=_t("#5a3420"),s=_t("#3a2016"),a=E(),o=[],l=12,f=[],u=[];dn.forEach(([N,j,Z,ot])=>{for(let Mt=0;Mt<=l;Mt++){let Pt=Mt/l*w,Yt=Math.cos(Pt);f.push(N,j-(j-ot)*Math.pow(Math.sin(Pt),.8),Z*Math.sign(Yt)*Math.pow(Math.abs(Yt),.55))}});for(let N=0;N<dn.length-1;N++)for(let j=0;j<l;j++){let Z=N*(l+1)+j,ot=Z+l+1;u.push(Z,Z+1,ot,ot,Z+1,ot+1)}let h=new Oe;h.setAttribute("position",new ge(f,3)),h.setIndex(u);let m=[];for(let N=1;N<l;N++)m.push(0,N+1,N);h.setIndex([...u,...m]);let d=h.toNonIndexed();d.computeVertexNormals(),t.add(r(d,new sn({color:"#6b3d22",roughness:.8,flatShading:!0,side:tn})));let g=[],v=[];for(let N=0;N<dn.length-1;N++){let[j,Z,ot]=dn[N],[Mt,Pt,Yt]=dn[N+1];[[j,Z,ot],[Mt,Pt,Yt],[j,Z,-ot],[j,Z,-ot],[Mt,Pt,Yt],[Mt,Pt,-Yt]].forEach(([ut,D,Ht])=>{g.push(ut,D-.02,Ht),v.push(ut/6,Ht/9+.5+D%1)})}let M=new Oe;M.setAttribute("position",new ge(g,3)),M.setAttribute("uv",new ge(v,2)),M.computeVertexNormals();let _=si("tabuas",(N,j,Z)=>{N.fillStyle="#a8703f",N.fillRect(0,0,j,Z);for(let ot=0;ot<12;ot++)N.fillStyle=["#b47a46","#9c6636","#a8703f"][ot%3],N.fillRect(0,ot*Z/12,j,Z/12-3),N.fillStyle="#6d4124",N.fillRect(0,(ot+1)*Z/12-3,j,3),N.fillRect(ot*97%j,ot*Z/12,3,Z/12)});_.wrapS=_.wrapT=Br,t.add(r(M,new sn({map:_,roughness:.8,side:tn})));let p=(N,j,Z)=>{let[ot,Mt,Pt,Yt]=dn[N],it=Math.pow(1-Math.pow(j,2.5),.275);return[ot,Mt-(Mt-Yt)*j,Z*(Pt*it+.05)]};for(let N=0;N<dn.length-1;N++)for(let j of[1,-1])t.add(pn([dn[N][0],dn[N][1],dn[N][2]*j],[dn[N+1][0],dn[N+1][1],dn[N+1][2]*j],.15,a));let T=[.8,.55,.2,0,-.15,-.15,-.3,-.35,-.3,-.15,-.15,.1,.5,1.2,2.2],b=(N,j)=>{let[Z,ot,Mt,Pt]=dn[N],Yt=Math.max(0,Math.min(1,(ot-j)/(ot-Pt))),it=Math.asin(Math.pow(Yt,1.25));return[Z,j,Mt*Math.pow(Math.cos(it),.55)+.04]};for(let N=0;N<dn.length-1;N++)t.add(pn(b(N,T[N]),b(N+1,T[N+1]),.1,"#a3271f"),pn(b(N,T[N]-1.75+(N>12?.5:0)),b(N+1,T[N+1]-1.75+(N>11?.5:0)),.09,a));let y=_t("#ffd977",{emissive:"#ffab2e",emissiveIntensity:e?1.7:.4});for(let N of[-15.4,-13.4,-11.4])t.add(dt(at(r(c(1.25,1.35,.2,.08),a),r(c(.98,1.08,.24,.05),y),r(c(.09,1.1,.3,.02),s),r(c(1,.09,.3,.02),s)),N,1.45,N<-15?3.72:N<-13?3.95:4.12,.06,N<-15?-.12:-.08));let z=(N,j,Z,ot,Mt)=>{t.add(pn([N,Z+1.25,ot],[j,Z+1.25,ot],.13,n));for(let Pt=0;Pt<=Mt;Pt++)t.add(r(x(.09,.13,1.2,7),i,N+(j-N)*Pt/Mt,Z+.6,ot))};z(-8.6,9.1,.05,-4.25,13),z(-17,-9.4,2.85,-3.7,6),z(9.8,13.6,1.9,-3,3),t.add(pn([-17.3,4.7,-3],[-17.3,4.7,2.9],.13,a));for(let N=0;N<5;N++)t.add(r(x(.09,.13,1.3,7),i,-17.3,4.05,-3+N*1.47));let L=(N,j,Z,ot=1)=>dt(at(r(c(.55,.7,.55,.1),_t("#ffe08a",{emissive:"#ffb52e",emissiveIntensity:e?2.2:.5})),r(q(.5,.4,4),a,0,.55,0,0,w/4),r(c(.66,.12,.66,.03),a,0,-.4,0),r(x(.07,.09,1.4,8),i,0,-1.1,0)),N,j,Z,0,0,0,ot);t.add(L(-17.2,6.1,2.7),L(-17.2,6.1,-2.9),L(9.6,3.6,-3.6,.85),L(-9.2,4.6,-3.8,.85));for(let N of[-7,-3.6,-.2,3.2,6.6])t.add(dt(at(r(c(1.3,1.2,.16,.05),a),r(c(1.02,.92,.2,.03),_t("#0d0a0c")),r(x(.27,.36,1.5,14),_t("#33363f",{metalness:.5,roughness:.4}),0,-.05,.55,w/2),r(pt(.27,.07),a,0,-.05,1.28),r(c(1.25,.12,1,.04),"#8c1f1a",0,.82,.42,-.35)),N,-1.25,4.25));for(let N=0;N<5;N++)t.add(r(c(.62,.16,1.7,.04),n,-8.7+N*.55,2.25-N*.5,-2.9));let U=dt(at(r(pt(.95,.11),i),...[0,1,2,3].map(N=>r(x(.06,.06,2.6,8),i,0,0,0,0,0,N*w/4)),r(pt(.5,.06),a),r(x(.2,.2,.22,12),a,0,0,0,w/2)),-13.7,4.65,2.1,0,.35);t.add(U,r(c(.4,1.9,.4,.06),i,-13.8,3.75,1.8));let F=(N,j,Z,ot=1)=>dt(at(r(x(.62,.62,1.5,14),Ot,0,.75,0),r(x(.68,.68,.12,14),Rt(),0,.4,0),r(x(.68,.68,.12,14),Rt(),0,1.1,0)),N,j,Z,0,0,0,ot);t.add(F(-5.4,0,-3.2),F(-4,0,-3.4,.85),F(6.2,0,-3.2),F(10.6,1.8,-2.2,.9)),t.add(dt(at(r(c(2,1,1.3,.08),Ot,0,.5,0),r(x(.64,.64,2,14),Ot,0,1.05,-.45,0,0,w/2),r(c(.2,1.15,1.36,.04),a,-.6,.55,0),r(c(.2,1.15,1.36,.04),a,.6,.55,0),...Array.from({length:14},(N,j)=>r(x(.17,.17,.07,10),a,-.75+j%7*.25,1.1+j%3*.07,.35+j%2*.22,.5+j,0,j*.7))),2.6,0,-3.1,0,-.2));let R=(N,j,Z,ot,Mt,Pt,Yt)=>{let it=new Un(ot,Mt,14,8),ut=new We(it,new sn({map:si(Pt,(D,Ht,vt)=>m_(D,Ht,vt,Yt),512,Math.round(512*Mt/ot)),side:tn,roughness:.9}));ut.position.set(N,j,Z+.25),ut.castShadow=!0,t.add(ut,pn([N-ot/2-.6,j+Mt/2+.1,Z],[N+ot/2+.6,j+Mt/2+.1,Z],.17,i),pn([N-ot/2-.3,j-Mt/2-.1,Z],[N+ot/2+.3,j-Mt/2-.1,Z],.14,i),...[-1,1].map(D=>r(k(.24,10),a,N+D*(ot/2+.6),j+Mt/2+.1,Z))),o.push({g:it,o:it.attributes.position.array.slice(),w:ot,h:Mt,f:N})},S=(N,j,Z,ot,Mt)=>t.add(r(x(Mt*.6,Mt,ot,12),i,N,j+ot/2,Z),r(k(Mt*.95,10),a,N,j+ot,Z),...[.12,.3].map(Pt=>r(x(Mt*1.08,Mt*1.08,.18,12),a,N,j+ot*Pt,Z)));S(-.4,0,-2,18.2,.46),S(8.6,0,-2,15.2,.4),S(-11.6,2.7,-2.2,11.8,.36);let I=N=>(j,Z,ot)=>Uu(j,0,Z/2,ot/2,ot*N,"#d6a13a");R(-.4,8.6,-1.9,10,5.2,"vGrande",(N,j,Z)=>yf(N,j,Z,Z/190)),R(-.4,13.9,-1.9,7.4,3.7,"vAlta",I(.3)),R(8.8,7.9,-1.9,6.6,4.2,"vProa",I(.3)),R(8.8,12.1,-1.9,4.8,2.7,"vProa2"),R(-11.6,11,-2.1,6,3.7,"vPopa",I(.3)),t.add(r(x(1.15,.85,1,14),i,-.4,16.6,-2),r(pt(1.15,.09),a,-.4,17.1,-2,w/2)),t.add(pn([15,2.4,0],[24.4,5.9,0],.24,i),r(k(.32,10),a,24.4,5.9,0)),((N,j,Z)=>{let ot=new Oe;ot.setAttribute("position",new ge([...N,...j,...Z],3)),ot.computeVertexNormals(),t.add(r(ot,_t("#22232e",{side:tn,roughness:.9})),pn(N,j,.06,a),pn(j,Z,.06,a),pn(N,Z,.06,a))})([23.6,5.6,0],[9.4,14.2,-1.4],[13.6,5.3,.5]);let G=_t("#ff5a2e",{emissive:"#ff3a10",emissiveIntensity:2});t.add(dt(at(r(x(.42,.75,2.4,10),a,-.2,-.9,0,0,0,-.75),r(c(1.5,.95,1.05,.25),a,.95,.2,0,0,0,-.1),r(c(1.15,.5,.8,.15),a,1.85,.1,0,0,0,-.15),r(c(1,.2,.7,.08),a,1.75,-.42,0,0,0,-.4),...[-1,1].flatMap(N=>[r(q(.2,1.3,8),Qt,.35,.95,N*.42,0,0,.9),r(k(.15,8),G,1.3,.45,N*.5),r(q(.08,.3,6),Qt,2.2,-.25,N*.25,w),r(q(.3,.8,5),"#a3271f",.35,.2,N*.75,N*1.1)])),19.2,2.7,0,0,0,.12,1.1));let H=[],$=(N,j)=>H.push(...N,...j);[[-.4,14.5,4.4],[8.6,12,3.6],[-11.6,12,3]].forEach(([N,j,Z],ot)=>{let Mt=ot===2?2.8:0,Pt=ot===2?-3.8:-4.25;for(let Yt=-2;Yt<=2;Yt++)$([N+Yt*.12,j,-2],[N+Yt*Z/4,Mt+1.2,Pt]);for(let Yt=1;Yt<9;Yt++){let it=Yt/10,ut=Z/2*(1-it);$([N-ut,Mt+1.2+(j-Mt-1.2)*it,Pt+(-2-Pt)*it],[N+ut,Mt+1.2+(j-Mt-1.2)*it,Pt+(-2-Pt)*it])}}),$([24.2,5.9,0],[8.6,15,-2]),$([8.6,15,-2],[-.4,17.8,-2]),$([-.4,17.8,-2],[-11.6,14.3,-2.2]),$([-11.6,14.3,-2.2],[-17.4,4.7,0]);let Y=[[[-17.2,6.6,2.7],[-11.6,9,-1.6]],[[-11.6,9,-1.6],[-.4,6.9,-1.2]],[[-.4,6.9,-1.2],[8.6,6.9,-1.2]],[[8.6,6.9,-1.2],[18,5,0]]],rt=[];Y.forEach(([N,j],Z)=>{let ot=N;for(let Mt=1;Mt<=9;Mt++){let Pt=Mt/9,Yt=N.map((it,ut)=>it+(j[ut]-it)*Pt);Yt[1]-=Math.sin(Pt*w)*.9,$(ot,Yt),ot=Yt,Mt<9&&rt.push(Yt)}});let Q=new Oe;Q.setAttribute("position",new ge(H,3)),t.add(new Wr(Q,new rr({color:"#c9a46a",transparent:!0,opacity:.6})));let yt=new fo(k(.15,8),_t("#ffe9a8",{emissive:"#ffc04a",emissiveIntensity:e?2.4:.5}),rt.length),St=new Me;rt.forEach((N,j)=>yt.setMatrixAt(j,St.makeTranslation(N[0],N[1]-.18,N[2]))),t.add(yt),t.add(pn([-17.3,3.6,0],[-19,11,0],.12,i),r(k(.22,10),a,-19,11,0));let K=new Un(4.6,2.9,14,5),gt=new We(K,new sn({map:si("jolly",(N,j,Z)=>{N.fillStyle="#14151d",N.fillRect(0,0,j,Z),yf(N,j,Z,Z/175)},400,252),side:tn,roughness:.9}));gt.position.set(-21.1,9.3,0),gt.castShadow=!0,t.add(gt);let zt=K.attributes.position.array.slice(),et=new Set([...o.map(N=>N.g),K]);return U.traverse(N=>et.add(N)),ed(t,et),{N:t,anima(N){o.forEach(({g:Z,o:ot,w:Mt,h:Pt,f:Yt})=>{let it=Z.attributes.position;for(let ut=0;ut<it.count;ut++){let D=ot[ut*3]/(Mt/2),Ht=ot[ut*3+1]/(Pt/2);it.array[ut*3+2]=(1-D*D)*(1-Ht*Ht*.9)*(1.15+Math.sin(N*.9+Yt)*.18)}it.needsUpdate=!0,Z.computeVertexNormals()});let j=K.attributes.position;for(let Z=0;Z<j.count;Z++){let ot=(2.3-zt[Z*3])/4.6;j.array[Z*3+2]=Math.sin(ot*7-N*3.2)*.5*ot,j.array[Z*3+1]=zt[Z*3+1]+Math.sin(ot*5-N*2.4)*.16*ot-ot*.25,j.array[Z*3]=zt[Z*3]}j.needsUpdate=!0,K.computeVertexNormals(),U.rotation.z=Math.sin(N*.3)*.5}}}var __=e=>{let t=new co(new Gr({fog:!1,map:si("lugar"+e,(n,i)=>{let s=e===1?["#ffd968","#b87a12"]:e===2?["#eef1f5","#8d949e"]:e===3?["#eda56c","#8f4a1c"]:["#20222d","#20222d"];n.beginPath(),n.arc(i/2,i/2,i*.47,0,7),n.fillStyle="#090b10",n.fill();let a=n.createLinearGradient(0,0,0,i);a.addColorStop(0,s[0]),a.addColorStop(1,s[1]),n.beginPath(),n.arc(i/2,i/2,i*.42,0,7),n.fillStyle=a,n.fill(),n.lineWidth=5,n.strokeStyle="#f2c14e",n.stroke(),n.fillStyle=e<4?"#1b1206":"#f2c14e",n.font=`800 ${i*.44}px "Alegreya Sans",system-ui,sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(e+"\xBA",i/2,i*.53)},128,128)}));return t.scale.setScalar(1.9),t.position.y=7.2,t};function v_(e,t,{hora:n,aoTocar:i}={}){let s=Go(e,!0,!1),a=new cs,o=new Ze(30,1,.1,140),l=n??new Date().getHours()+new Date().getMinutes()/60,f=l<5.5||l>=18.7,u=!f&&(l>=16.5||l<7.5),h=f?["#090b10","#b4582a"]:u?["#e58a5c","#f4cf9a"]:["#5fb7bd","#e4efd6"];a.background=si("ceu"+h,(I,O,G)=>{let H=I.createLinearGradient(0,0,0,G);if(H.addColorStop(0,h[0]),H.addColorStop(1,h[1]),I.fillStyle=H,I.fillRect(0,0,O,G),f){I.fillStyle="#fff";for(let $=0;$<60;$++)I.globalAlpha=.25+$%5*.12,I.fillRect($*83%O,$*47%(G*.4),1.4,1.4);I.globalAlpha=1}},512,512),a.fog=new oo(h[1],52,125);let m=Vo(a,!0);m.position.set(9,20,17),m.shadow.mapSize.set(2048,2048),Object.assign(m.shadow.camera,{left:-27,right:27,top:20,bottom:-16,far:62}),f?(m.color.set("#cfe2ff"),m.intensity=1.7):u&&m.color.set("#ffd0a0");let d=r(k(2.6,20),new os({color:f?"#f2c14e":"#fff0b8",fog:!1}),42,20,-62);d.castShadow=!1,a.add(d);let g=new Un(170,120,56,40);g.rotateX(-w/2);let v=new We(g,new sn({color:f?"#142a38":"#1f8f8f",flatShading:!0,roughness:.42,metalness:.08}));v.position.set(0,-3.1,-24),v.receiveShadow=!0,a.add(v);let M=g.attributes.position.array.slice(),_=(I,O,G)=>dt(at(r(de("il",()=>new or(5,3,7)),"#d9b878",0,0,0),r(de("il2",()=>new or(3.6,4.6,6)),"#3f8f5c",.4,1.6,-.5),r(x(.16,.24,4,6),Ot,-3,2.4,1,0,0,.18),...[0,1,2,3,4].map(H=>r(c(2,.12,.5,.05),"#3a8a4a",-3.35+Math.cos(H*1.257)*.8,4.35,1+Math.sin(H*1.257)*.8,0,-H*1.257,-.3))),I,-2.8,O,0,0,0,G);a.add(_(-31,-38,1.7),_(38,-46,2.1),_(-8,-66,2.3));let p=g_(f),T=p.N;if(a.add(T),f){let I=new hr("#ffc56b",150,34,1.6);I.position.set(-1,6.5,9),T.add(I);let O=new hr("#ffb04a",45,16,1.6);O.position.set(-13,7,7),T.add(O)}let b=[],y=I=>{b.forEach($=>{T.remove($),$.traverse(Y=>Y.isSprite&&Y.material.dispose()),Ho($)}),b=[],I=I.slice(0,9);let O=I.length,G=O>4,H=O-1-(G?1:0);I.forEach(($,Y)=>{let rt=ca($.av);rt.scale.setScalar(.8);let[Q,yt,St]=Y===0?[-11.5,2.74,1.3]:G&&Y===O-1?[12.1,1.85,.9]:[H>1?-6.9+14.4*(Y-1)/(H-1):0,0,Y%2?2.5:.5];rt.position.set(Q,yt,St),rt.rotation.y=-Q*.022,$.lugar&&rt.add(__($.lugar)),rt.userData.quem=$,T.add(rt),b.push(rt)})};y(t);let z=0,L=0,U=()=>{let I=e.clientWidth||360,O=e.clientHeight||420;s.setSize(I,O,!1),o.aspect=I/O,o.updateProjectionMatrix()};new ResizeObserver(U).observe(e),U();let F=new Ao,R=new bt;td(e,{gira:I=>{L=-I*(o.aspect<1.2?.012:.5)},toca:I=>{let O=e.getBoundingClientRect();R.set((I.clientX-O.left)/O.width*2-1,1-(I.clientY-O.top)/O.height*2),F.setFromCamera(R,o);let G=F.intersectObjects(b,!0)[0];if(G){let H=G.object;for(;H&&!H.userData.quem;)H=H.parent;H&&(H.userData.acena(),i?.(H.userData.quem))}}});let S=(I,O)=>{let G=xs()?0:1,H=I*G,$=g.attributes.position;for(let St=0;St<$.count;St++){let K=M[St*3],gt=M[St*3+2];$.array[St*3+1]=Math.sin(K*.32+H*.8)*.24+Math.sin(gt*.46-H*.6+K*.1)*.26}$.needsUpdate=!0,p.anima(H),T.rotation.z=Math.sin(H*.55)*.016,T.rotation.x=Math.sin(H*.42)*.014,T.position.y=Math.sin(H*.6)*.13;let Y=Math.max(33,Math.min(o.aspect<1.5?39:46,92/o.aspect)),rt=Math.max(.8,17-Y*.268*o.aspect),Q=rt>4;z=Math.max(-.75,Math.min(.75,z+L)),L*=.9,Math.abs(L)<(Q?5e-5:5e-4)&&(L=0);let yt=(Q?0:1.8)+Math.max(-rt,Math.min(rt,-Math.cos(H*(Q?.14:.1))*rt+(Q?z*rt*2.7:0)));o.position.set(yt+Math.sin(z)*(Q?4:14),6.6,Y),o.lookAt(yt,5.7,0),b.forEach(St=>St.userData.anima(I,O,!G)),s.render(a,o)};return S(xs()?0:2,0),Qu(e,S),{troca:y,bonecos:()=>b.length}}function nd(e){let t=document.createElement("canvas");e.appendChild(t);let n=Go(t,!0);n.setClearColor(0,0);let i=new cs;Vo(i,!0);let s=new ur("#fff",.9);i.add(s,s.target);let a=new Ze(26,1,.1,90),o=at(r(x(2.7,2.85,.3,48),"#8a5530",0,-.15,0),...[-4,-3,-2,-1,0,1,2,3,4].map(O=>r(c(.03,.012,2*Math.sqrt(2.6**2-(O*.55)**2),.004),"#5a3420",O*.55,.004,0)),r(pt(2.72,.07),E(),0,0,0,w/2));i.add(o);let l=(O,G)=>Ss[O][1].findIndex(H=>H[0]===G),f={rp:1,ca:1,bt:1},u=[{ch:"Tric\xF3rnio do Primeiro Capit\xE3o",cs:"Capa da Asa de Drag\xE3o",ma:"Lanterna da Caverna",rp:"Casaco da Primeira Tripula\xE7\xE3o",ca:"Cal\xE7a de Conv\xE9s",bt:"Botas de Escamas",cl:"Dente de Drag\xE3o",pt:"Drag\xE3ozinho da Bolha"},{ch:"Capuz da Fera",cs:"Arco e Aljava do Ca\xE7ador",ma:"Lan\xE7a da Grande Ca\xE7a",rp:"Gib\xE3o da Temporada de Ca\xE7a",ca:"Cal\xE7a do Rastro",bt:"Botas de Pele",cl:"Colar de Presas",pt:"Javalizinho da Bolha"},{ch:"Coroa do Ba\xFA Real",cs:"Mochila do Tesouro",ma:"Mapa do X Vermelho",rp:"Colete do Explorador",ca:"Cal\xE7a dos Bolsos Cheios",bt:"Botas de Areia",cl:"Chave do Ba\xFA",pt:"Macaquinho da Bolha"},{ch:"Chap\xE9u da Rosa dos Ventos",cs:"Globo do Cart\xF3grafo",ma:"Astrol\xE1bio do Navegador",rp:"Casaco do Cart\xF3grafo",ca:"Cal\xE7a das Rotas",bt:"Botas de Mil L\xE9guas",cl:"B\xFAssola do Norte",pt:"Tartaruguinha da Bolha"},...Ef],h=null,m="",d={corte:"m",uso:[],so:null,rosto:0},g=.32,v=.32,M=!1,_=!0,p=z(),T=z(0,3.1,0),b=22,y=22;function z(O=0,G=0,H=0){return new B(O,G,H)}let L=new Dn,U=new Dn,F=()=>{let O=d.corte==="f",G=JSON.stringify([O,d.g||0,[...d.uso].sort(),d.so]);if(G!==m){m=G,h&&(i.remove(h),Ho(h));let $={p:2,co:O?0:1,cb:O?2:1,c1:O?6:1,ol:O?5:0,bo:0,ba:O?0:2,ch:0,rp:1,c3:11,c4:12,ca:0,c5:12,bt:3,cl:0};for(let rt of d.so?[d.so]:d.uso)$[rt]=l(rt,u[d.g||0][rt]+(O&&f[rt]?", corte feminino":""));h=ca($),h.position.y=0,i.add(h);let Y=h.userData.partes.pet;Y&&!d.so&&Y.parent.position.set(-2.15,4.7,.1),d.so&&h.traverse(rt=>{rt.isMesh&&(rt.visible=rt.userData.k===d.so)})}o.visible=!d.so;let H=(e.clientWidth||1)/(e.clientHeight||1);if(d.so){h.updateMatrixWorld(!0),L.makeEmpty(),h.traverse(rt=>{rt.isMesh&&rt.visible&&(rt.geometry.boundingBox||rt.geometry.computeBoundingBox(),L.union(U.copy(rt.geometry.boundingBox).applyMatrix4(rt.matrixWorld)))});let $=L.getSize(z());L.getCenter(p);let Y=Math.hypot($.x,$.z);b=Math.max($.y,Y/H)*2.5+Y*.4}else if(d.rosto)p.set(0,4.55,0),b=11/Math.min(1,H*1.15);else{p.set(0,3.05,0),b=Math.max(17.2,12.6/H),h.updateMatrixWorld(!0);let $=0;if(h.traverse(Y=>{Y.isMesh&&Y.userData.k==="ch"&&(Y.geometry.boundingBox||Y.geometry.computeBoundingBox(),$=Math.max($,U.copy(Y.geometry.boundingBox).applyMatrix4(Y.matrixWorld).max.y))}),$>6.55){let Y=($+1.45)/2;p.y=Y-.95,b=Math.max(b,Y/Math.tan(13*w/180))}}},R=()=>{let O=e.clientWidth,G=e.clientHeight;!O||!G||(n.setSize(O,G,!1),a.aspect=O/G,a.position.set(T.x+Math.sin(g)*y,T.y+y*.075,T.z+Math.cos(g)*y),a.lookAt(T),a.updateProjectionMatrix(),s.position.copy(a.position),s.target.position.copy(T),n.render(i,a))},S=()=>{M||(M=!0,requestAnimationFrame(()=>{M=!1;let O=xs()?1:.2;g+=(v-g)*O,T.lerp(p,O),y+=(b-y)*O,R(),(Math.abs(v-g)>.002||Math.abs(b-y)>.01||T.distanceTo(p)>.005)&&S()}))},I=null;e.addEventListener("pointerdown",O=>{I=O.clientX,e.setPointerCapture(O.pointerId)}),e.addEventListener("pointermove",O=>{I!==null&&(v+=(O.clientX-I)*.012,I=O.clientX,S())});for(let O of["pointerup","pointercancel"])e.addEventListener(O,()=>I=null);return new ResizeObserver(()=>{F(),S()}).observe(e),{mostra:O=>{d={g:O.g??d.g,corte:O.corte??d.corte,uso:O.uso??d.uso,so:O.so??null,rosto:O.rosto||0},O.ang!=null&&(v=O.ang),F(),O.ja?(g=v,T.copy(p),y=b,R()):S()},gira:O=>{v+=O,S()},foto:()=>(R(),t.toDataURL("image/webp",.9))}}var x_=nd;return hd(y_);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
