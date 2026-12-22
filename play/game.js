var YX="188";var WX=0,ZK=1,XX=2;var V9=1,HX=2,O7=3,Q9=0,kJ=1,o8=2,h6=0,e7=1,JQ=2,$K=3,KK=4,UX=5;var D7=100,GX=101,EX=102,NX=103,FX=104,OX=200,DX=201,qX=202,MX=203,RX=204,LX=205,BX=206,IX=207,_X=208,zX=209,CX=210,VX=211,AX=212,PX=213,kX=214,TX=0,wX=1,SX=2,YK=3,jX=4,vX=5,yX=6,fX=7,bX=0,hX=1,xX=2,tJ=0,WK=1,XK=2,HK=3,UK=4,GK=5,EK=6,NK=7;var A9=301,Z9=302,QQ=303,ZQ=304,$Q=1000,BZ=1001,gX=1002,dJ=1003,IZ=1004;var FK=1005;var eJ=1006,pX=1007;var q7=1008;var F6=1009,mX=1010,lX=1011,KQ=1012,OK=1013,$9=1014,z6=1015,YJ=1016,DK=1017,qK=1018,P9=1020,uX=35902,dX=35899,cX=1021,nX=1022,x6=1023,k9=1026,g6=1027,sX=1028,MK=1029,T9=1030,RK=1031;var LK=1033,_Z=33776,zZ=33777,CZ=33778,VZ=33779,BK=35840,IK=35841,_K=35842,zK=35843,CK=36196,VK=37492,AK=37496,PK=37488,kK=37489,AZ=37490,TK=37491,wK=37808,SK=37809,jK=37810,vK=37811,yK=37812,fK=37813,bK=37814,hK=37815,xK=37816,gK=37817,pK=37818,mK=37819,lK=37820,uK=37821,dK=36492,cK=36494,nK=36495,sK=36283,iK=36284,PZ=36285,oK=36286;var aK=0,iX=1,w9="",K9="srgb",rK="srgb-linear",tK="linear",g8="srgb";var oX=512,aX=513,rX=514,eK=515,tX=516,eX=517,JY=518,QY=519;var ZY="300 es",$Y=2000;function WG(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var XG={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")XG.Float16Array=Float16Array;function HG(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function o7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function JH(){let J=o7("canvas");return J.style.display="block",J}var _W={},E7=null;function KY(...J){let Q="THREE."+J.shift();if(E7)E7("log",Q,...J);else console.log(Q,...J)}function QH(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let Z=J[1];if(Z&&Z.isStackTrace)J[0]+=" "+Z.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function Y8(...J){J=QH(J);let Q="THREE."+J.shift();if(E7)E7("warn",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.warn(Z.getError(Q));else console.warn(Q,...J)}}function K8(...J){J=QH(J);let Q="THREE."+J.shift();if(E7)E7("error",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.error(Z.getError(Q));else console.error(Q,...J)}}function rJ(...J){let Q=J.join(" ");if(Q in _W)return;_W[Q]=!0,Y8(...J)}function ZH(J,Q,Z){return new Promise(function($,K){function Y(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,Z);break;default:$()}}setTimeout(Y,Z)})}var $H={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class p6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let $=Z[J];if($!==void 0){let K=$.indexOf(Q);if(K!==-1)$.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let $=Z.slice(0);for(let K=0,Y=$.length;K<Y;K++)$[K].call(this,J);J.target=null}}}var AJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zW=1234567,c7=Math.PI/180,N7=180/Math.PI;function S9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(AJ[J&255]+AJ[J>>8&255]+AJ[J>>16&255]+AJ[J>>24&255]+"-"+AJ[Q&255]+AJ[Q>>8&255]+"-"+AJ[Q>>16&15|64]+AJ[Q>>24&255]+"-"+AJ[Z&63|128]+AJ[Z>>8&255]+"-"+AJ[Z>>16&255]+AJ[Z>>24&255]+AJ[$&255]+AJ[$>>8&255]+AJ[$>>16&255]+AJ[$>>24&255]).toLowerCase()}function D8(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function YY(J,Q){return(J%Q+Q)%Q}function UG(J,Q,Z,$,K){return $+(J-Q)*(K-$)/(Z-Q)}function GG(J,Q,Z){if(J!==Q)return(Z-J)/(Q-J);else return 0}function n7(J,Q,Z){return(1-Z)*J+Z*Q}function EG(J,Q,Z,$){return n7(J,Q,1-Math.exp(-Z*$))}function NG(J,Q=1){return Q-Math.abs(YY(J,Q*2)-Q)}function FG(J,Q,Z){if(J<=Q)return 0;if(J>=Z)return 1;return J=(J-Q)/(Z-Q),J*J*(3-2*J)}function OG(J,Q,Z){if(J<=Q)return 0;if(J>=Z)return 1;return J=(J-Q)/(Z-Q),J*J*J*(J*(J*6-15)+10)}function DG(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function qG(J,Q){return J+Math.random()*(Q-J)}function MG(J){return J*(0.5-Math.random())}function RG(J){if(J!==void 0)zW=J;let Q=zW+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function LG(J){return J*c7}function BG(J){return J*N7}function IG(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function _G(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function YQ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function zG(J,Q,Z,$,K){let{cos:Y,sin:W}=Math,X=Y(Z/2),H=W(Z/2),U=Y((Q+$)/2),G=W((Q+$)/2),E=Y((Q-$)/2),N=W((Q-$)/2),F=Y(($-Q)/2),D=W(($-Q)/2);switch(K){case"XYX":J.set(X*G,H*E,H*N,X*U);break;case"YZY":J.set(H*N,X*G,H*E,X*U);break;case"ZXZ":J.set(H*E,H*N,X*G,X*U);break;case"XZX":J.set(X*G,H*D,H*F,X*U);break;case"YXY":J.set(H*F,X*G,H*D,X*U);break;case"ZYZ":J.set(H*D,H*F,X*G,X*U);break;default:Y8("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function WY(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function KH(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let Z=WY(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/Z,-1)}function YH(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let Z=WY(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*Z)}var WQ={DEG2RAD:c7,RAD2DEG:N7,generateUUID:S9,clamp:D8,euclideanModulo:YY,mapLinear:UG,inverseLerp:GG,lerp:n7,damp:EG,pingpong:NG,smoothstep:FG,smootherstep:OG,randInt:DG,randFloat:qG,randFloatSpread:MG,seededRandom:RG,degToRad:LG,radToDeg:BG,isPowerOfTwo:IG,ceilPowerOfTwo:_G,floorPowerOfTwo:YQ,setQuaternionFromProperEuler:zG,normalize:YH,denormalize:KH};class F0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,$=J.elements;return this.x=$[0]*Q+$[3]*Z+$[6],this.y=$[1]*Q+$[4]*Z+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=D8(this.x,J.x,Q.x),this.y=D8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=D8(this.x,J,Q),this.y=D8(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(D8(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(D8(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),$=Math.sin(Q),K=this.x-J.x,Y=this.y-J.y;return this.x=K*Z-Y*$+J.x,this.y=K*$+Y*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class O6{constructor(J=0,Q=0,Z=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=$}static slerpFlat(J,Q,Z,$,K,Y,W){let X=Z[$+0],H=Z[$+1],U=Z[$+2],G=Z[$+3],E=K[Y+0],N=K[Y+1],F=K[Y+2],D=K[Y+3];if(G!==D||X!==E||H!==N||U!==F){let L=X*E+H*N+U*F+G*D;if(L<0)E=-E,N=-N,F=-F,D=-D,L=-L;let O=1-W;if(L<0.9995){let q=Math.acos(L),V=Math.sin(q);O=Math.sin(O*q)/V,W=Math.sin(W*q)/V,X=X*O+E*W,H=H*O+N*W,U=U*O+F*W,G=G*O+D*W}else{X=X*O+E*W,H=H*O+N*W,U=U*O+F*W,G=G*O+D*W;let q=1/Math.sqrt(X*X+H*H+U*U+G*G);X*=q,H*=q,U*=q,G*=q}}J[Q]=X,J[Q+1]=H,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,Z,$,K,Y){let W=Z[$],X=Z[$+1],H=Z[$+2],U=Z[$+3],G=K[Y],E=K[Y+1],N=K[Y+2],F=K[Y+3];return J[Q]=W*F+U*G+X*N-H*E,J[Q+1]=X*F+U*E+H*G-W*N,J[Q+2]=H*F+U*N+W*E-X*G,J[Q+3]=U*F-W*G-X*E-H*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,$){return this._x=J,this._y=Q,this._z=Z,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:$,_z:K,_order:Y}=J,W=Math.cos,X=Math.sin,H=W(Z/2),U=W($/2),G=W(K/2),E=X(Z/2),N=X($/2),F=X(K/2);switch(Y){case"XYZ":this._x=E*U*G+H*N*F,this._y=H*N*G-E*U*F,this._z=H*U*F+E*N*G,this._w=H*U*G-E*N*F;break;case"YXZ":this._x=E*U*G+H*N*F,this._y=H*N*G-E*U*F,this._z=H*U*F-E*N*G,this._w=H*U*G+E*N*F;break;case"ZXY":this._x=E*U*G-H*N*F,this._y=H*N*G+E*U*F,this._z=H*U*F+E*N*G,this._w=H*U*G-E*N*F;break;case"ZYX":this._x=E*U*G-H*N*F,this._y=H*N*G+E*U*F,this._z=H*U*F-E*N*G,this._w=H*U*G+E*N*F;break;case"YZX":this._x=E*U*G+H*N*F,this._y=H*N*G+E*U*F,this._z=H*U*F-E*N*G,this._w=H*U*G-E*N*F;break;case"XZY":this._x=E*U*G-H*N*F,this._y=H*N*G-E*U*F,this._z=H*U*F+E*N*G,this._w=H*U*G+E*N*F;break;default:Y8("Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,$=Math.sin(Z);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],$=Q[4],K=Q[8],Y=Q[1],W=Q[5],X=Q[9],H=Q[2],U=Q[6],G=Q[10],E=Z+W+G;if(E>0){let N=0.5/Math.sqrt(E+1);this._w=0.25/N,this._x=(U-X)*N,this._y=(K-H)*N,this._z=(Y-$)*N}else if(Z>W&&Z>G){let N=2*Math.sqrt(1+Z-W-G);this._w=(U-X)/N,this._x=0.25*N,this._y=($+Y)/N,this._z=(K+H)/N}else if(W>G){let N=2*Math.sqrt(1+W-Z-G);this._w=(K-H)/N,this._x=($+Y)/N,this._y=0.25*N,this._z=(X+U)/N}else{let N=2*Math.sqrt(1+G-Z-W);this._w=(Y-$)/N,this._x=(K+H)/N,this._y=(X+U)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(D8(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let $=Math.min(1,Q/Z);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:$,_z:K,_w:Y}=J,W=Q._x,X=Q._y,H=Q._z,U=Q._w;return this._x=Z*U+Y*W+$*H-K*X,this._y=$*U+Y*X+K*W-Z*H,this._z=K*U+Y*H+Z*X-$*W,this._w=Y*U-Z*W-$*X-K*H,this._onChangeCallback(),this}slerp(J,Q){let{_x:Z,_y:$,_z:K,_w:Y}=J,W=this.dot(J);if(W<0)Z=-Z,$=-$,K=-K,Y=-Y,W=-W;let X=1-Q;if(W<0.9995){let H=Math.acos(W),U=Math.sin(H);X=Math.sin(X*H)/U,Q=Math.sin(Q*H)/U,this._x=this._x*X+Z*Q,this._y=this._y*X+$*Q,this._z=this._z*X+K*Q,this._w=this._w*X+Y*Q,this._onChangeCallback()}else this._x=this._x*X+Z*Q,this._y=this._y*X+$*Q,this._z=this._z*X+K*Q,this._w=this._w*X+Y*Q,this.normalize();return this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),$=Math.sqrt(1-Z),K=Math.sqrt(Z);return this.set($*Math.sin(J),$*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class u{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,Z=0){this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(CW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(CW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,$=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*Z+K[6]*$,this.y=K[1]*Q+K[4]*Z+K[7]*$,this.z=K[2]*Q+K[5]*Z+K[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,$=this.z,K=J.elements,Y=1/(K[3]*Q+K[7]*Z+K[11]*$+K[15]);return this.x=(K[0]*Q+K[4]*Z+K[8]*$+K[12])*Y,this.y=(K[1]*Q+K[5]*Z+K[9]*$+K[13])*Y,this.z=(K[2]*Q+K[6]*Z+K[10]*$+K[14])*Y,this}applyQuaternion(J){let Q=this.x,Z=this.y,$=this.z,K=J.x,Y=J.y,W=J.z,X=J.w,H=2*(Y*$-W*Z),U=2*(W*Q-K*$),G=2*(K*Z-Y*Q);return this.x=Q+X*H+Y*G-W*U,this.y=Z+X*U+W*H-K*G,this.z=$+X*G+K*U-Y*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,$=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*Z+K[8]*$,this.y=K[1]*Q+K[5]*Z+K[9]*$,this.z=K[2]*Q+K[6]*Z+K[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=D8(this.x,J.x,Q.x),this.y=D8(this.y,J.y,Q.y),this.z=D8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=D8(this.x,J,Q),this.y=D8(this.y,J,Q),this.z=D8(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(D8(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:$,z:K}=J,Y=Q.x,W=Q.y,X=Q.z;return this.x=$*X-K*W,this.y=K*Y-Z*X,this.z=Z*W-$*Y,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return k$.copy(this).projectOnVector(J),this.sub(k$)}reflect(J){return this.sub(k$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(D8(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,$=this.z-J.z;return Q*Q+Z*Z+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let $=Math.sin(Q)*J;return this.x=$*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=$*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=$,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var k$=new u,CW=new O6;class E8{static{this.prototype.isMatrix3=!0}constructor(J,Q,Z,$,K,Y,W,X,H){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,$,K,Y,W,X,H)}set(J,Q,Z,$,K,Y,W,X,H){let U=this.elements;return U[0]=J,U[1]=$,U[2]=W,U[3]=Q,U[4]=K,U[5]=X,U[6]=Z,U[7]=Y,U[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,$=Q.elements,K=this.elements,Y=Z[0],W=Z[3],X=Z[6],H=Z[1],U=Z[4],G=Z[7],E=Z[2],N=Z[5],F=Z[8],D=$[0],L=$[3],O=$[6],q=$[1],V=$[4],I=$[7],C=$[2],A=$[5],P=$[8];return K[0]=Y*D+W*q+X*C,K[3]=Y*L+W*V+X*A,K[6]=Y*O+W*I+X*P,K[1]=H*D+U*q+G*C,K[4]=H*L+U*V+G*A,K[7]=H*O+U*I+G*P,K[2]=E*D+N*q+F*C,K[5]=E*L+N*V+F*A,K[8]=E*O+N*I+F*P,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],K=J[3],Y=J[4],W=J[5],X=J[6],H=J[7],U=J[8];return Q*Y*U-Q*W*H-Z*K*U+Z*W*X+$*K*H-$*Y*X}invert(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],K=J[3],Y=J[4],W=J[5],X=J[6],H=J[7],U=J[8],G=U*Y-W*H,E=W*X-U*K,N=H*K-Y*X,F=Q*G+Z*E+$*N;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/F;return J[0]=G*D,J[1]=($*H-U*Z)*D,J[2]=(W*Z-$*Y)*D,J[3]=E*D,J[4]=(U*Q-$*X)*D,J[5]=($*K-W*Q)*D,J[6]=N*D,J[7]=(Z*X-H*Q)*D,J[8]=(Y*Q-Z*K)*D,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,$,K,Y,W){let X=Math.cos(K),H=Math.sin(K);return this.set(Z*X,Z*H,-Z*(X*Y+H*W)+Y+J,-$*H,$*X,-$*(-H*Y+X*W)+W+Q,0,0,1),this}scale(J,Q){return rJ("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(T$.makeScale(J,Q)),this}rotate(J){return rJ("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(T$.makeRotation(-J)),this}translate(J,Q){return rJ("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(T$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let $=0;$<9;$++)if(Q[$]!==Z[$])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var T$=new E8,VW=new E8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),AW=new E8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function CG(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,Y,W){if(this.enabled===!1||Y===W||!Y||!W)return K;if(this.spaces[Y].transfer==="srgb")K.r=f6(K.r),K.g=f6(K.g),K.b=f6(K.b);if(this.spaces[Y].primaries!==this.spaces[W].primaries)K.applyMatrix3(this.spaces[Y].toXYZ),K.applyMatrix3(this.spaces[W].fromXYZ);if(this.spaces[W].transfer==="srgb")K.r=G7(K.r),K.g=G7(K.g),K.b=G7(K.b);return K},workingToColorSpace:function(K,Y){return this.convert(K,this.workingColorSpace,Y)},colorSpaceToWorking:function(K,Y){return this.convert(K,Y,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,Y=this.workingColorSpace){return K.fromArray(this.spaces[Y].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,Y,W){return K.copy(this.spaces[W].fromXYZ).multiply(this.spaces[Y].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],$=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:$,transfer:"linear",toXYZ:VW,fromXYZ:AW,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:$,transfer:"srgb",toXYZ:VW,fromXYZ:AW,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var I8=CG();function f6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function G7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var a9;class XY{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(a9===void 0)a9=o7("canvas");a9.width=J.width,a9.height=J.height;let $=a9.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Z=a9}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=o7("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let $=Z.getImageData(0,0,J.width,J.height),K=$.data;for(let Y=0;Y<K.length;Y++)K[Y]=f6(K[Y]/255)*255;return Z.putImageData($,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(f6(Q[Z]/255)*255);else Q[Z]=f6(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return Y8("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var VG=0;class XQ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:VG++}),this.uuid=S9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},$=this.data;if($!==null){let K;if(Array.isArray($)){K=[];for(let Y=0,W=$.length;Y<W;Y++)if($[Y].isDataTexture)K.push(w$($[Y].image));else K.push(w$($[Y]))}else K=w$($);Z.url=K}if(!Q)J.images[this.uuid]=Z;return Z}}function w$(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return XY.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return Y8("Texture: Unable to serialize Texture."),{}}var AG=0,S$=new u;class LJ extends p6{constructor(J=LJ.DEFAULT_IMAGE,Q=LJ.DEFAULT_MAPPING,Z=1001,$=1001,K=1006,Y=1008,W=1023,X=1009,H=LJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:AG++}),this.uuid=S9(),this.name="",this.source=new XQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=$,this.magFilter=K,this.minFilter=Y,this.anisotropy=H,this.format=W,this.internalFormat=null,this.type=X,this.offset=new F0(0,0),this.repeat=new F0(1,1),this.center=new F0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new E8,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(S$).x}get height(){return this.source.getSize(S$).y}get depth(){return this.source.getSize(S$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){Y8(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){Y8(`Texture.setValues(): property '${Q}' does not exist.`);continue}if($&&Z&&($.isVector2&&Z.isVector2))$.copy(Z);else if($&&Z&&($.isVector3&&Z.isVector3))$.copy(Z);else if($&&Z&&($.isMatrix3&&Z.isMatrix3))$.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}LJ.DEFAULT_IMAGE=null;LJ.DEFAULT_MAPPING=300;LJ.DEFAULT_ANISOTROPY=1;class f8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,Z=0,$=1){this.x=J,this.y=Q,this.z=Z,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,$){return this.x=J,this.y=Q,this.z=Z,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,$=this.z,K=this.w,Y=J.elements;return this.x=Y[0]*Q+Y[4]*Z+Y[8]*$+Y[12]*K,this.y=Y[1]*Q+Y[5]*Z+Y[9]*$+Y[13]*K,this.z=Y[2]*Q+Y[6]*Z+Y[10]*$+Y[14]*K,this.w=Y[3]*Q+Y[7]*Z+Y[11]*$+Y[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=D8(J.w,-1,1);this.w=2*Math.acos(Q);let Z=Math.sqrt(1-Q*Q);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,$,K,Y=0.01,W=0.1,X=J.elements,H=X[0],U=X[4],G=X[8],E=X[1],N=X[5],F=X[9],D=X[2],L=X[6],O=X[10];if(Math.abs(U-E)<0.01&&Math.abs(G-D)<0.01&&Math.abs(F-L)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(G+D)<0.1&&Math.abs(F+L)<0.1&&Math.abs(H+N+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let V=(H+1)/2,I=(N+1)/2,C=(O+1)/2,A=(U+E)/4,P=(G+D)/4,M=(F+L)/4;if(V>I&&V>C)if(V<0.01)Z=0,$=0.707106781,K=0.707106781;else Z=Math.sqrt(V),$=A/Z,K=P/Z;else if(I>C)if(I<0.01)Z=0.707106781,$=0,K=0.707106781;else $=Math.sqrt(I),Z=A/$,K=M/$;else if(C<0.01)Z=0.707106781,$=0.707106781,K=0;else K=Math.sqrt(C),Z=P/K,$=M/K;return this.set(Z,$,K,Q),this}let q=Math.sqrt((L-F)*(L-F)+(G-D)*(G-D)+(E-U)*(E-U));if(Math.abs(q)<0.001)q=1;return this.x=(L-F)/q,this.y=(G-D)/q,this.z=(E-U)/q,this.w=Math.acos((H+N+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=D8(this.x,J.x,Q.x),this.y=D8(this.y,J.y,Q.y),this.z=D8(this.z,J.z,Q.z),this.w=D8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=D8(this.x,J,Q),this.y=D8(this.y,J,Q),this.z=D8(this.z,J,Q),this.w=D8(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(D8(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class HY extends p6{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new f8(0,0,J,Q),this.scissorTest=!1,this.viewport=new f8(0,0,J,Q),this.textures=[];let $=Z.count;for(let K=0;K<$;K++)this.textures[K]=new LJ({width:J,height:Q,depth:Z.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveColorBuffer=Z.resolveColorBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this.storeMultisampledColorBuffer=Z.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Z.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Z.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview,this.useArrayDepthTexture=Z.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let K=0,Y=this.textures.length;K<Y;K++){let W=this.textures[K],X=W.images?W.images[0]:W.image;if(X.width=J,X.height=Q,X.depth=Z,W.isData3DTexture!==!0)W.isArrayTexture=X.depth>1}let $=this._depthTexture;if(this.textures.length===0&&$!==null&&$.renderTarget===this)$.image.width=J,$.image.height=Q,$.image.depth=Z;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let $=Object.assign({},J.textures[Q].image);this.textures[Q].source=new XQ($)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class t8 extends HY{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class kZ extends LJ{constructor(J=null,Q=1,Z=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class UY extends LJ{constructor(J=null,Q=1,Z=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class w8{static{this.prototype.isMatrix4=!0}constructor(J,Q,Z,$,K,Y,W,X,H,U,G,E,N,F,D,L){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,$,K,Y,W,X,H,U,G,E,N,F,D,L)}set(J,Q,Z,$,K,Y,W,X,H,U,G,E,N,F,D,L){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=Z,O[12]=$,O[1]=K,O[5]=Y,O[9]=W,O[13]=X,O[2]=H,O[6]=U,O[10]=G,O[14]=E,O[3]=N,O[7]=F,O[11]=D,O[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new w8().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),Z.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,Z=J.elements,$=1/r9.setFromMatrixColumn(J,0).length(),K=1/r9.setFromMatrixColumn(J,1).length(),Y=1/r9.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*$,Q[1]=Z[1]*$,Q[2]=Z[2]*$,Q[3]=0,Q[4]=Z[4]*K,Q[5]=Z[5]*K,Q[6]=Z[6]*K,Q[7]=0,Q[8]=Z[8]*Y,Q[9]=Z[9]*Y,Q[10]=Z[10]*Y,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,$=J.y,K=J.z,Y=Math.cos(Z),W=Math.sin(Z),X=Math.cos($),H=Math.sin($),U=Math.cos(K),G=Math.sin(K);if(J.order==="XYZ"){let E=Y*U,N=Y*G,F=W*U,D=W*G;Q[0]=X*U,Q[4]=-X*G,Q[8]=H,Q[1]=N+F*H,Q[5]=E-D*H,Q[9]=-W*X,Q[2]=D-E*H,Q[6]=F+N*H,Q[10]=Y*X}else if(J.order==="YXZ"){let E=X*U,N=X*G,F=H*U,D=H*G;Q[0]=E+D*W,Q[4]=F*W-N,Q[8]=Y*H,Q[1]=Y*G,Q[5]=Y*U,Q[9]=-W,Q[2]=N*W-F,Q[6]=D+E*W,Q[10]=Y*X}else if(J.order==="ZXY"){let E=X*U,N=X*G,F=H*U,D=H*G;Q[0]=E-D*W,Q[4]=-Y*G,Q[8]=F+N*W,Q[1]=N+F*W,Q[5]=Y*U,Q[9]=D-E*W,Q[2]=-Y*H,Q[6]=W,Q[10]=Y*X}else if(J.order==="ZYX"){let E=Y*U,N=Y*G,F=W*U,D=W*G;Q[0]=X*U,Q[4]=F*H-N,Q[8]=E*H+D,Q[1]=X*G,Q[5]=D*H+E,Q[9]=N*H-F,Q[2]=-H,Q[6]=W*X,Q[10]=Y*X}else if(J.order==="YZX"){let E=Y*X,N=Y*H,F=W*X,D=W*H;Q[0]=X*U,Q[4]=D-E*G,Q[8]=F*G+N,Q[1]=G,Q[5]=Y*U,Q[9]=-W*U,Q[2]=-H*U,Q[6]=N*G+F,Q[10]=E-D*G}else if(J.order==="XZY"){let E=Y*X,N=Y*H,F=W*X,D=W*H;Q[0]=X*U,Q[4]=-G,Q[8]=H*U,Q[1]=E*G+D,Q[5]=Y*U,Q[9]=N*G-F,Q[2]=F*G-N,Q[6]=W*U,Q[10]=D*G+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(PG,J,kG)}lookAt(J,Q,Z){let $=this.elements;if(lJ.subVectors(J,Q),lJ.lengthSq()===0)lJ.z=1;if(lJ.normalize(),r6.crossVectors(Z,lJ),r6.lengthSq()===0){if(Math.abs(Z.z)===1)lJ.x+=0.0001;else lJ.z+=0.0001;lJ.normalize(),r6.crossVectors(Z,lJ)}return r6.normalize(),lQ.crossVectors(lJ,r6),$[0]=r6.x,$[4]=lQ.x,$[8]=lJ.x,$[1]=r6.y,$[5]=lQ.y,$[9]=lJ.y,$[2]=r6.z,$[6]=lQ.z,$[10]=lJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,$=Q.elements,K=this.elements,Y=Z[0],W=Z[4],X=Z[8],H=Z[12],U=Z[1],G=Z[5],E=Z[9],N=Z[13],F=Z[2],D=Z[6],L=Z[10],O=Z[14],q=Z[3],V=Z[7],I=Z[11],C=Z[15],A=$[0],P=$[4],M=$[8],B=$[12],S=$[1],f=$[5],j=$[9],l=$[13],h=$[2],d=$[6],Z0=$[10],U0=$[14],c=$[3],W0=$[7],Q0=$[11],O0=$[15];return K[0]=Y*A+W*S+X*h+H*c,K[4]=Y*P+W*f+X*d+H*W0,K[8]=Y*M+W*j+X*Z0+H*Q0,K[12]=Y*B+W*l+X*U0+H*O0,K[1]=U*A+G*S+E*h+N*c,K[5]=U*P+G*f+E*d+N*W0,K[9]=U*M+G*j+E*Z0+N*Q0,K[13]=U*B+G*l+E*U0+N*O0,K[2]=F*A+D*S+L*h+O*c,K[6]=F*P+D*f+L*d+O*W0,K[10]=F*M+D*j+L*Z0+O*Q0,K[14]=F*B+D*l+L*U0+O*O0,K[3]=q*A+V*S+I*h+C*c,K[7]=q*P+V*f+I*d+C*W0,K[11]=q*M+V*j+I*Z0+C*Q0,K[15]=q*B+V*l+I*U0+C*O0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],$=J[8],K=J[12],Y=J[1],W=J[5],X=J[9],H=J[13],U=J[2],G=J[6],E=J[10],N=J[14],F=J[3],D=J[7],L=J[11],O=J[15],q=X*N-H*E,V=W*N-H*G,I=W*E-X*G,C=Y*N-H*U,A=Y*E-X*U,P=Y*G-W*U;return Q*(D*q-L*V+O*I)-Z*(F*q-L*C+O*A)+$*(F*V-D*C+O*P)-K*(F*I-D*A+L*P)}determinantAffine(){let J=this.elements,Q=J[0],Z=J[4],$=J[8],K=J[1],Y=J[5],W=J[9],X=J[2],H=J[6],U=J[10];return Q*(Y*U-W*H)-Z*(K*U-W*X)+$*(K*H-Y*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Q,$[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],K=J[3],Y=J[4],W=J[5],X=J[6],H=J[7],U=J[8],G=J[9],E=J[10],N=J[11],F=J[12],D=J[13],L=J[14],O=J[15],q=Q*W-Z*Y,V=Q*X-$*Y,I=Q*H-K*Y,C=Z*X-$*W,A=Z*H-K*W,P=$*H-K*X,M=U*D-G*F,B=U*L-E*F,S=U*O-N*F,f=G*L-E*D,j=G*O-N*D,l=E*O-N*L,h=q*l-V*j+I*f+C*S-A*B+P*M;if(h===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let d=1/h;return J[0]=(W*l-X*j+H*f)*d,J[1]=($*j-Z*l-K*f)*d,J[2]=(D*P-L*A+O*C)*d,J[3]=(E*A-G*P-N*C)*d,J[4]=(X*S-Y*l-H*B)*d,J[5]=(Q*l-$*S+K*B)*d,J[6]=(L*I-F*P-O*V)*d,J[7]=(U*P-E*I+N*V)*d,J[8]=(Y*j-W*S+H*M)*d,J[9]=(Z*S-Q*j-K*M)*d,J[10]=(F*A-D*I+O*q)*d,J[11]=(G*I-U*A-N*q)*d,J[12]=(W*B-Y*f-X*M)*d,J[13]=(Q*f-Z*B+$*M)*d,J[14]=(D*V-F*C-L*q)*d,J[15]=(U*C-G*V+E*q)*d,this}scale(J){let Q=this.elements,Z=J.x,$=J.y,K=J.z;return Q[0]*=Z,Q[4]*=$,Q[8]*=K,Q[1]*=Z,Q[5]*=$,Q[9]*=K,Q[2]*=Z,Q[6]*=$,Q[10]*=K,Q[3]*=Z,Q[7]*=$,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,$))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),$=Math.sin(Q),K=1-Z,Y=J.x,W=J.y,X=J.z,H=K*Y,U=K*W;return this.set(H*Y+Z,H*W-$*X,H*X+$*W,0,H*W+$*X,U*W+Z,U*X-$*Y,0,H*X-$*W,U*X+$*Y,K*X*X+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,$,K,Y){return this.set(1,Z,K,0,J,1,Y,0,Q,$,1,0,0,0,0,1),this}compose(J,Q,Z){let $=this.elements,K=Q._x,Y=Q._y,W=Q._z,X=Q._w,H=K+K,U=Y+Y,G=W+W,E=K*H,N=K*U,F=K*G,D=Y*U,L=Y*G,O=W*G,q=X*H,V=X*U,I=X*G,C=Z.x,A=Z.y,P=Z.z;return $[0]=(1-(D+O))*C,$[1]=(N+I)*C,$[2]=(F-V)*C,$[3]=0,$[4]=(N-I)*A,$[5]=(1-(E+O))*A,$[6]=(L+q)*A,$[7]=0,$[8]=(F+V)*P,$[9]=(L-q)*P,$[10]=(1-(E+D))*P,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Q,Z){let $=this.elements;J.x=$[12],J.y=$[13],J.z=$[14];let K=this.determinantAffine();if(K===0)return Z.set(1,1,1),Q.identity(),this;let Y=r9.set($[0],$[1],$[2]).length(),W=r9.set($[4],$[5],$[6]).length(),X=r9.set($[8],$[9],$[10]).length();if(K<0)Y=-Y;H6.copy(this);let H=1/Y,U=1/W,G=1/X;return H6.elements[0]*=H,H6.elements[1]*=H,H6.elements[2]*=H,H6.elements[4]*=U,H6.elements[5]*=U,H6.elements[6]*=U,H6.elements[8]*=G,H6.elements[9]*=G,H6.elements[10]*=G,Q.setFromRotationMatrix(H6),Z.x=Y,Z.y=W,Z.z=X,this}makePerspective(J,Q,Z,$,K,Y,W=2000,X=!1){let H=this.elements,U=2*K/(Q-J),G=2*K/(Z-$),E=(Q+J)/(Q-J),N=(Z+$)/(Z-$),F,D;if(X)F=K/(Y-K),D=Y*K/(Y-K);else if(W===2000)F=-(Y+K)/(Y-K),D=-2*Y*K/(Y-K);else if(W===2001)F=-Y/(Y-K),D=-Y*K/(Y-K);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return H[0]=U,H[4]=0,H[8]=E,H[12]=0,H[1]=0,H[5]=G,H[9]=N,H[13]=0,H[2]=0,H[6]=0,H[10]=F,H[14]=D,H[3]=0,H[7]=0,H[11]=-1,H[15]=0,this}makeOrthographic(J,Q,Z,$,K,Y,W=2000,X=!1){let H=this.elements,U=2/(Q-J),G=2/(Z-$),E=-(Q+J)/(Q-J),N=-(Z+$)/(Z-$),F,D;if(X)F=1/(Y-K),D=Y/(Y-K);else if(W===2000)F=-2/(Y-K),D=-(Y+K)/(Y-K);else if(W===2001)F=-1/(Y-K),D=-K/(Y-K);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return H[0]=U,H[4]=0,H[8]=0,H[12]=E,H[1]=0,H[5]=G,H[9]=0,H[13]=N,H[2]=0,H[6]=0,H[10]=F,H[14]=D,H[3]=0,H[7]=0,H[11]=0,H[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let $=0;$<16;$++)if(Q[$]!==Z[$])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var r9=new u,H6=new w8,PG=new u(0,0,0),kG=new u(1,1,1),r6=new u,lQ=new u,lJ=new u,PW=new w8,kW=new O6;class N6{constructor(J=0,Q=0,Z=0,$=N6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,$=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let $=J.elements,K=$[0],Y=$[4],W=$[8],X=$[1],H=$[5],U=$[9],G=$[2],E=$[6],N=$[10];switch(Q){case"XYZ":if(this._y=Math.asin(D8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-U,N),this._z=Math.atan2(-Y,K);else this._x=Math.atan2(E,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-D8(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(W,N),this._z=Math.atan2(X,H);else this._y=Math.atan2(-G,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(D8(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,N),this._z=Math.atan2(-Y,H);else this._y=0,this._z=Math.atan2(X,K);break;case"ZYX":if(this._y=Math.asin(-D8(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,N),this._z=Math.atan2(X,K);else this._x=0,this._z=Math.atan2(-Y,H);break;case"YZX":if(this._z=Math.asin(D8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,H),this._y=Math.atan2(-G,K);else this._x=0,this._y=Math.atan2(W,N);break;case"XZY":if(this._z=Math.asin(-D8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(E,H),this._y=Math.atan2(W,K);else this._x=Math.atan2(-U,N),this._y=0;break;default:Y8("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return PW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(PW,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return kW.setFromEuler(this),this.setFromQuaternion(kW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}N6.DEFAULT_ORDER="XYZ";class TZ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var TG=0,TW=new u,t9=new O6,T6=new w8,uQ=new u,x7=new u,wG=new u,SG=new O6,wW=new u(1,0,0),SW=new u(0,1,0),jW=new u(0,0,1),vW={type:"added"},jG={type:"removed"},e9={type:"childadded",child:null},j$={type:"childremoved",child:null},v$=!0,y$=!0;class fJ extends p6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:TG++}),this.uuid=S9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fJ.DEFAULT_UP.clone();let J=new u,Q=new N6,Z=new O6,$=new u(1,1,1);function K(){Z.setFromEuler(Q,!1)}function Y(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange(K),Z._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new w8},normalMatrix:{value:new E8}}),this.matrix=new w8,this.matrixWorld=new w8,this.matrixAutoUpdate=v$,this.matrixWorldAutoUpdate=y$,this.matrixWorldNeedsUpdate=!1,this.layers=new TZ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return t9.setFromAxisAngle(J,Q),this.quaternion.multiply(t9),this}rotateOnWorldAxis(J,Q){return t9.setFromAxisAngle(J,Q),this.quaternion.premultiply(t9),this}rotateX(J){return this.rotateOnAxis(wW,J)}rotateY(J){return this.rotateOnAxis(SW,J)}rotateZ(J){return this.rotateOnAxis(jW,J)}translateOnAxis(J,Q){return TW.copy(J).applyQuaternion(this.quaternion),this.position.add(TW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(wW,J)}translateY(J){return this.translateOnAxis(SW,J)}translateZ(J){return this.translateOnAxis(jW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(T6.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)uQ.copy(J);else uQ.set(J,Q,Z);let $=this.parent;if(this.updateWorldMatrix(!0,!1),x7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)T6.lookAt(x7,uQ,this.up);else T6.lookAt(uQ,x7,this.up);if(this.quaternion.setFromRotationMatrix(T6),$)T6.extractRotation($.matrixWorld),t9.setFromRotationMatrix(T6),this.quaternion.premultiply(t9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return K8("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(vW),e9.child=J,this.dispatchEvent(e9),e9.child=null;else K8("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(jG),j$.child=J,this.dispatchEvent(j$),j$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),T6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),T6.multiply(J.parent.matrixWorld);return J.applyMatrix4(T6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(vW),e9.child=J,this.dispatchEvent(e9),e9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,$=this.children.length;Z<$;Z++){let Y=this.children[Z].getObjectByProperty(J,Q);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let $=this.children;for(let K=0,Y=$.length;K<Y;K++)$[K].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x7,J,wG),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x7,SG,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:Z,z:$}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*Z-K[8]*$,K[13]+=Z-K[1]*Q-K[5]*Z-K[9]*$,K[14]+=$-K[2]*Q-K[6]*Z-K[10]*$}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q,Z=!1){let $=this.parent;if(J===!0&&$!==null){if($.updateWorldMatrix(!0,!1)===!0)Z=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Z){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Z=!0}if(Q===!0){let K=this.children;for(let Y=0,W=K.length;Y<W;Y++)K[Y].updateWorldMatrix(!1,!0,Z)}return Z}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,$.name=this.name,$.castShadow=this.castShadow,$.receiveShadow=this.receiveShadow,$.visible=this.visible,$.frustumCulled=this.frustumCulled,$.renderOrder=this.renderOrder,$.static=this.static,$.matrixAutoUpdate=this.matrixAutoUpdate,$.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.pivot!==null)$.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)$.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)$.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)$.count=this.count;if(this.isInstancedMesh){if($.type="InstancedMesh",$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)$.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.geometryInfo=this._geometryInfo.map((W)=>({...W,boundingBox:W.boundingBox?W.boundingBox.toJSON():void 0,boundingSphere:W.boundingSphere?W.boundingSphere.toJSON():void 0})),$.instanceInfo=this._instanceInfo.map((W)=>({...W})),$.availableInstanceIds=this._availableInstanceIds.slice(),$.availableGeometryIds=this._availableGeometryIds.slice(),$.nextIndexStart=this._nextIndexStart,$.nextVertexStart=this._nextVertexStart,$.geometryCount=this._geometryCount,$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.matricesTexture=this._matricesTexture.toJSON(J),$.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)$.boundingBox=this.boundingBox.toJSON()}function K(W,X){if(W[X.uuid]===void 0)W[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=K(J.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let X=W.shapes;if(Array.isArray(X))for(let H=0,U=X.length;H<U;H++){let G=X[H];K(J.shapes,G)}else K(J.shapes,X)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let X=0,H=this.material.length;X<H;X++)W.push(K(J.materials,this.material[X]));$.material=W}else $.material=K(J.materials,this.material);if(this.children.length>0){$.children=[];for(let W=0;W<this.children.length;W++)$.children.push(this.children[W].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let W=0;W<this.animations.length;W++){let X=this.animations[W];$.animations.push(K(J.animations,X))}}if(Q){let W=Y(J.geometries),X=Y(J.materials),H=Y(J.textures),U=Y(J.images),G=Y(J.shapes),E=Y(J.skeletons),N=Y(J.animations),F=Y(J.nodes);if(W.length>0)Z.geometries=W;if(X.length>0)Z.materials=X;if(H.length>0)Z.textures=H;if(U.length>0)Z.images=U;if(G.length>0)Z.shapes=G;if(E.length>0)Z.skeletons=E;if(N.length>0)Z.animations=N;if(F.length>0)Z.nodes=F}return Z.object=$,Z;function Y(W){let X=[];for(let H in W){let U=W[H];delete U.metadata,X.push(U)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let $=J.children[Z];this.add($.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rJ('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),v$}static set DEFAULT_MATRIX_AUTO_UPDATE(J){rJ('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),v$=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rJ('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),y$}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){rJ('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),y$=J}}fJ.DEFAULT_UP=new u(0,1,0);class i8 extends fJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var vG={type:"move"};class HQ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new i8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new i8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new u,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new u;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new i8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new u,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new u,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let $=null,K=null,Y=null,W=this._targetRay,X=this._grip,H=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(H&&J.hand){Y=!0;for(let D of J.hand.values()){let L=Q.getJointPose(D,Z),O=this._getHandJoint(H,D);if(L!==null)O.matrix.fromArray(L.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=L.radius;O.visible=L!==null}let U=H.joints["index-finger-tip"],G=H.joints["thumb-tip"],E=U.position.distanceTo(G.position),N=0.02,F=0.005;if(H.inputState.pinching&&E>N+F)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&E<=N-F)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,Z),K!==null){if(X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,K.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(K.linearVelocity);else X.hasLinearVelocity=!1;if(K.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(K.angularVelocity);else X.hasAngularVelocity=!1;if(X.eventsEnabled)X.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(W!==null){if($=Q.getPose(J.targetRaySpace,Z),$===null&&K!==null)$=K;if($!==null){if(W.matrix.fromArray($.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,$.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy($.linearVelocity);else W.hasLinearVelocity=!1;if($.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy($.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(vG)}}}if(W!==null)W.visible=$!==null;if(X!==null)X.visible=K!==null;if(H!==null)H.visible=Y!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new i8;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}var WH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},U6={h:0,s:0,l:0},R9={h:0,s:0,l:0};function f$(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class u0{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,I8.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,$=I8.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,I8.colorSpaceToWorking(this,$),this}setHSL(J,Q,Z,$=I8.workingColorSpace){if(J=YY(J,1),Q=D8(Q,0,1),Z=D8(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let K=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,Y=2*Z-K;this.r=f$(Y,K,J+0.3333333333333333),this.g=f$(Y,K,J),this.b=f$(Y,K,J-0.3333333333333333)}return I8.colorSpaceToWorking(this,$),this}setStyle(J,Q="srgb"){function Z(K){if(K===void 0)return;if(parseFloat(K)<1)Y8("Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,Y=$[1],W=$[2];switch(Y){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return Z(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return Z(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return Z(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:Y8("Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=$[1],Y=K.length;if(Y===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(Y===6)return this.setHex(parseInt(K,16),Q);else Y8("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=WH[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else Y8("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=f6(J.r),this.g=f6(J.g),this.b=f6(J.b),this}copyLinearToSRGB(J){return this.r=G7(J.r),this.g=G7(J.g),this.b=G7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return I8.workingToColorSpace(PJ.copy(this),J),Math.round(D8(PJ.r*255,0,255))*65536+Math.round(D8(PJ.g*255,0,255))*256+Math.round(D8(PJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=I8.workingColorSpace){I8.workingToColorSpace(PJ.copy(this),Q);let{r:Z,g:$,b:K}=PJ,Y=Math.max(Z,$,K),W=Math.min(Z,$,K),X,H,U=(W+Y)/2;if(W===Y)X=0,H=0;else{let G=Y-W;switch(H=U<=0.5?G/(Y+W):G/(2-Y-W),Y){case Z:X=($-K)/G+($<K?6:0);break;case $:X=(K-Z)/G+2;break;case K:X=(Z-$)/G+4;break}X/=6}return J.h=X,J.s=H,J.l=U,J}getRGB(J,Q=I8.workingColorSpace){return I8.workingToColorSpace(PJ.copy(this),Q),J.r=PJ.r,J.g=PJ.g,J.b=PJ.b,J}getStyle(J="srgb"){I8.workingToColorSpace(PJ.copy(this),J);let{r:Q,g:Z,b:$}=PJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round($*255)})`}offsetHSL(J,Q,Z){return this.getHSL(U6),this.setHSL(U6.h+J,U6.s+Q,U6.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){if(this.getHSL(U6),J.getHSL(R9),U6.s===0)U6.h=R9.h;if(R9.s===0)R9.h=U6.h;let Z=n7(U6.h,R9.h,Q),$=n7(U6.s,R9.s,Q),K=n7(U6.l,R9.l,Q);return this.setHSL(Z,$,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,$=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*Z+K[6]*$,this.g=K[1]*Q+K[4]*Z+K[7]*$,this.b=K[2]*Q+K[5]*Z+K[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var PJ=new u0;u0.NAMES=WH;class M7 extends fJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new N6,this.environmentIntensity=1,this.environmentRotation=new N6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var G6=new u,w6=new u,b$=new u,S6=new u,J7=new u,Q7=new u,yW=new u,h$=new u,x$=new u,g$=new u,p$=new f8,m$=new f8,l$=new f8;class y6{constructor(J=new u,Q=new u,Z=new u){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,$){$.subVectors(Z,Q),G6.subVectors(J,Q),$.cross(G6);let K=$.lengthSq();if(K>0)return $.multiplyScalar(1/Math.sqrt(K));return $.set(0,0,0)}static getBarycoord(J,Q,Z,$,K){G6.subVectors($,Q),w6.subVectors(Z,Q),b$.subVectors(J,Q);let Y=G6.dot(G6),W=G6.dot(w6),X=G6.dot(b$),H=w6.dot(w6),U=w6.dot(b$),G=Y*H-W*W;if(G===0)return K.set(0,0,0),null;let E=1/G,N=(H*X-W*U)*E,F=(Y*U-W*X)*E;return K.set(1-N-F,F,N)}static containsPoint(J,Q,Z,$){if(this.getBarycoord(J,Q,Z,$,S6)===null)return!1;return S6.x>=0&&S6.y>=0&&S6.x+S6.y<=1}static getInterpolation(J,Q,Z,$,K,Y,W,X){if(this.getBarycoord(J,Q,Z,$,S6)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(K,S6.x),X.addScaledVector(Y,S6.y),X.addScaledVector(W,S6.z),X}static getInterpolatedAttribute(J,Q,Z,$,K,Y){return p$.setScalar(0),m$.setScalar(0),l$.setScalar(0),p$.fromBufferAttribute(J,Q),m$.fromBufferAttribute(J,Z),l$.fromBufferAttribute(J,$),Y.setScalar(0),Y.addScaledVector(p$,K.x),Y.addScaledVector(m$,K.y),Y.addScaledVector(l$,K.z),Y}static isFrontFacing(J,Q,Z,$){return G6.subVectors(Z,Q),w6.subVectors(J,Q),G6.cross(w6).dot($)<0}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,$){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Q,Z,$){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return G6.subVectors(this.c,this.b),w6.subVectors(this.a,this.b),G6.cross(w6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return y6.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return y6.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,$,K){return y6.getInterpolation(J,this.a,this.b,this.c,Q,Z,$,K)}containsPoint(J){return y6.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return y6.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,$=this.b,K=this.c,Y,W;J7.subVectors($,Z),Q7.subVectors(K,Z),h$.subVectors(J,Z);let X=J7.dot(h$),H=Q7.dot(h$);if(X<=0&&H<=0)return Q.copy(Z);x$.subVectors(J,$);let U=J7.dot(x$),G=Q7.dot(x$);if(U>=0&&G<=U)return Q.copy($);let E=X*G-U*H;if(E<=0&&X>=0&&U<=0&&X-U>0)return Y=X/(X-U),Q.copy(Z).addScaledVector(J7,Y);g$.subVectors(J,K);let N=J7.dot(g$),F=Q7.dot(g$);if(F>=0&&N<=F)return Q.copy(K);let D=N*H-X*F;if(D<=0&&H>=0&&F<=0)return W=H/(H-F),Q.copy(Z).addScaledVector(Q7,W);let L=U*F-N*G;if(L<=0&&G-U>=0&&N-F>=0)return yW.subVectors(K,$),W=(G-U)/(G-U+(N-F)),Q.copy($).addScaledVector(yW,W);let O=1/(L+D+E);return Y=D*O,W=E*O,Q.copy(Z).addScaledVector(J7,Y).addScaledVector(Q7,W)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class m6{constructor(J=new u(1/0,1/0,1/0),Q=new u(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(E6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(E6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=E6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let K=Z.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let Y=0,W=K.count;Y<W;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,E6);else E6.fromBufferAttribute(K,Y);E6.applyMatrix4(J.matrixWorld),this.expandByPoint(E6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();dQ.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();dQ.copy(Z.boundingBox)}dQ.applyMatrix4(J.matrixWorld),this.union(dQ)}}let $=J.children;for(let K=0,Y=$.length;K<Y;K++)this.expandByObject($[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,E6),E6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(g7),cQ.subVectors(this.max,g7),Z7.subVectors(J.a,g7),$7.subVectors(J.b,g7),K7.subVectors(J.c,g7),!u$(yG,Z7,$7,K7,cQ))return!1;t6.subVectors($7,Z7),e6.subVectors(K7,$7),L9.subVectors(Z7,K7);let Q=[0,-t6.z,t6.y,0,-e6.z,e6.y,0,-L9.z,L9.y,t6.z,0,-t6.x,e6.z,0,-e6.x,L9.z,0,-L9.x,-t6.y,t6.x,0,-e6.y,e6.x,0,-L9.y,L9.x,0];if(!u$(Q,Z7,$7,K7,cQ))return!1;return nQ.crossVectors(t6,e6),Q=[nQ.x,nQ.y,nQ.z],u$(Q,Z7,$7,K7,cQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,E6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(E6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return j6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),j6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),j6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),j6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),j6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),j6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),j6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),j6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(j6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var j6=[new u,new u,new u,new u,new u,new u,new u,new u],E6=new u,dQ=new m6,Z7=new u,$7=new u,K7=new u,t6=new u,e6=new u,L9=new u,g7=new u,cQ=new u,nQ=new u,B9=new u,yG=[1,0,0,0,1,0,0,0,1];function u$(J,Q,Z,$,K){for(let Y=0,W=J.length-3;Y<=W;Y+=3){B9.fromArray(J,Y);let X=K.x*Math.abs(B9.x)+K.y*Math.abs(B9.y)+K.z*Math.abs(B9.z),H=Q.dot(B9),U=Z.dot(B9),G=$.dot(B9);if(Math.max(-Math.max(H,U,G),Math.min(H,U,G))>X)return!1}return!0}var $J=new u,sQ=new F0,fG=0;class KJ extends p6{constructor(J,Q,Z=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fG++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?WY(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let $=0,K=this.itemSize;$<K;$++)this.array[J+$]=Q.array[Z+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)sQ.fromBufferAttribute(this,Q),sQ.applyMatrix3(J),this.setXY(Q,sQ.x,sQ.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)$J.fromBufferAttribute(this,Q),$J.applyMatrix3(J),this.setXYZ(Q,$J.x,$J.y,$J.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)$J.fromBufferAttribute(this,Q),$J.applyMatrix4(J),this.setXYZ(Q,$J.x,$J.y,$J.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)$J.fromBufferAttribute(this,Q),$J.applyNormalMatrix(J),this.setXYZ(Q,$J.x,$J.y,$J.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)$J.fromBufferAttribute(this,Q),$J.transformDirection(J),this.setXYZ(Q,$J.x,$J.y,$J.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(J,Q,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=$,this}setXYZW(J,Q,Z,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=$,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):KH(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):YH(J,this.array)}}class wZ extends KJ{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class SZ extends KJ{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class q8 extends KJ{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var bG=new m6,p7=new u,d$=new u;class Y9{constructor(J=new u,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else bG.setFromPoints(J).getCenter(Z);let $=0;for(let K=0,Y=J.length;K<Y;K++)$=Math.max($,Z.distanceToSquared(J[K]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;p7.subVectors(J,this.center);let Q=p7.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),$=(Z-this.radius)*0.5;this.center.addScaledVector(p7,$/Z),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else d$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(p7.copy(J.center).add(d$)),this.expandByPoint(p7.copy(J.center).sub(d$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var hG=0,aJ=new w8,c$=new fJ,Y7=new u,uJ=new m6,m7=new m6,L6=new u,iQ=new u,oQ=new u;class p8 extends p6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hG++}),this.uuid=S9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((WG(J))?SZ:wZ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let K=new E8().getNormalMatrix(J);Z.applyNormalMatrix(K),Z.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return aJ.makeRotationFromQuaternion(J),this.applyMatrix4(aJ),this}rotateX(J){return aJ.makeRotationX(J),this.applyMatrix4(aJ),this}rotateY(J){return aJ.makeRotationY(J),this.applyMatrix4(aJ),this}rotateZ(J){return aJ.makeRotationZ(J),this.applyMatrix4(aJ),this}translate(J,Q,Z){return aJ.makeTranslation(J,Q,Z),this.applyMatrix4(aJ),this}scale(J,Q,Z){return aJ.makeScale(J,Q,Z),this.applyMatrix4(aJ),this}lookAt(J){return c$.lookAt(J),c$.updateMatrix(),this.applyMatrix4(c$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Y7).negate(),this.translate(Y7.x,Y7.y,Y7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let $=0,K=J.length;$<K;$++){let Y=J[$];Z.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new q8(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let $=0;$<Z;$++){let K=J[$];Q.setXYZ($,K.x,K.y,K.z||0)}if(J.length>Q.count)Y8("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new m6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){K8("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new u(-1/0,-1/0,-1/0),new u(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,$=Q.length;Z<$;Z++){let K=Q[Z];if(uJ.setFromBufferAttribute(K),this.morphTargetsRelative)iQ.addVectors(this.boundingBox.min,uJ.min),oQ.addVectors(this.boundingBox.max,uJ.max),this.boundingBox.expandByPoint(iQ),this.boundingBox.expandByPoint(oQ);else this.boundingBox.expandByPoint(uJ.min),this.boundingBox.expandByPoint(uJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))K8('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Y9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){K8("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new u,1/0);return}if(J){let Z=this.boundingSphere.center;if(uJ.setFromBufferAttribute(J),Q)for(let K=0,Y=Q.length;K<Y;K++){let W=Q[K];if(m7.setFromBufferAttribute(W),this.morphTargetsRelative)iQ.addVectors(uJ.min,m7.min),oQ.addVectors(uJ.max,m7.max),uJ.expandByPoint(iQ),uJ.expandByPoint(oQ);else uJ.expandByPoint(m7.min),uJ.expandByPoint(m7.max)}uJ.getCenter(Z);let $=0;for(let K=0,Y=J.count;K<Y;K++)L6.fromBufferAttribute(J,K),$=Math.max($,Z.distanceToSquared(L6));if(Q)for(let K=0,Y=Q.length;K<Y;K++){let W=Q[K],X=this.morphTargetsRelative;for(let H=0,U=W.count;H<U;H++){if(L6.fromBufferAttribute(W,H),X)Y7.fromBufferAttribute(J,H),L6.add(Y7);$=Math.max($,Z.distanceToSquared(L6))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))K8('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){K8("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:$,uv:K}=Q,Y=this.getAttribute("tangent");if(Y===void 0||Y.count!==Z.count)Y=new KJ(new Float32Array(4*Z.count),4),this.setAttribute("tangent",Y);let W=[],X=[],H=new Uint8Array(Z.count);for(let B=0;B<Z.count;B++)W[B]=new u,X[B]=new u;let U=new u,G=new u,E=new u,N=new F0,F=new F0,D=new F0,L=new u,O=new u;function q(B,S,f){H[B]=H[S]=H[f]=1,U.fromBufferAttribute(Z,B),G.fromBufferAttribute(Z,S),E.fromBufferAttribute(Z,f),N.fromBufferAttribute(K,B),F.fromBufferAttribute(K,S),D.fromBufferAttribute(K,f),G.sub(U),E.sub(U),F.sub(N),D.sub(N);let j=1/(F.x*D.y-D.x*F.y);if(!isFinite(j))return;L.copy(G).multiplyScalar(D.y).addScaledVector(E,-F.y).multiplyScalar(j),O.copy(E).multiplyScalar(F.x).addScaledVector(G,-D.x).multiplyScalar(j),W[B].add(L),W[S].add(L),W[f].add(L),X[B].add(O),X[S].add(O),X[f].add(O)}let V=this.groups;if(V.length===0)V=[{start:0,count:J.count}];for(let B=0,S=V.length;B<S;++B){let f=V[B],j=f.start,l=f.count;for(let h=j,d=Math.min(J.count,j+l);h<d;h+=3)q(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let I=new u,C=new u,A=new u,P=new u;function M(B){A.fromBufferAttribute($,B),P.copy(A);let S=W[B];if(I.copy(S),I.sub(A.multiplyScalar(A.dot(S))).normalize(),I.lengthSq()===0){if(Math.abs(P.x)<0.9)I.set(1,0,0);else I.set(0,1,0);I.crossVectors(P,I).normalize()}C.crossVectors(P,S);let j=C.dot(X[B])<0?-1:1;Y.setXYZW(B,I.x,I.y,I.z,j)}for(let B=0,S=Z.count;B<S;++B)if(H[B])M(B);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0||Z.count!==Q.count)Z=new KJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let E=0,N=Z.count;E<N;E++)Z.setXYZ(E,0,0,0);let $=new u,K=new u,Y=new u,W=new u,X=new u,H=new u,U=new u,G=new u;if(J)for(let E=0,N=J.count;E<N;E+=3){let F=J.getX(E+0),D=J.getX(E+1),L=J.getX(E+2);$.fromBufferAttribute(Q,F),K.fromBufferAttribute(Q,D),Y.fromBufferAttribute(Q,L),U.subVectors(Y,K),G.subVectors($,K),U.cross(G),W.fromBufferAttribute(Z,F),X.fromBufferAttribute(Z,D),H.fromBufferAttribute(Z,L),W.add(U),X.add(U),H.add(U),Z.setXYZ(F,W.x,W.y,W.z),Z.setXYZ(D,X.x,X.y,X.z),Z.setXYZ(L,H.x,H.y,H.z)}else for(let E=0,N=Q.count;E<N;E+=3)$.fromBufferAttribute(Q,E+0),K.fromBufferAttribute(Q,E+1),Y.fromBufferAttribute(Q,E+2),U.subVectors(Y,K),G.subVectors($,K),U.cross(G),Z.setXYZ(E+0,U.x,U.y,U.z),Z.setXYZ(E+1,U.x,U.y,U.z),Z.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)L6.fromBufferAttribute(J,Q),L6.normalize(),J.setXYZ(Q,L6.x,L6.y,L6.z)}toNonIndexed(){function J(W,X){let{array:H,itemSize:U,normalized:G}=W,E=new H.constructor(X.length*U),N=0,F=0;for(let D=0,L=X.length;D<L;D++){if(W.isInterleavedBufferAttribute)N=X[D]*W.data.stride+W.offset;else N=X[D]*U;for(let O=0;O<U;O++)E[F++]=H[N++]}return new KJ(E,U,G)}if(this.index===null)return Y8("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new p8,Z=this.index.array,$=this.attributes;for(let W in $){let X=$[W],H=J(X,Z);Q.setAttribute(W,H)}let K=this.morphAttributes;for(let W in K){let X=[],H=K[W];for(let U=0,G=H.length;U<G;U++){let E=H[U],N=J(E,Z);X.push(N)}Q.morphAttributes[W]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let W=0,X=Y.length;W<X;W++){let H=Y[W];Q.addGroup(H.start,H.count,H.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let X=this.parameters;for(let H in X)if(X[H]!==void 0)J[H]=X[H];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let X in Z){let H=Z[X];J.data.attributes[X]=H.toJSON(J.data)}let $={},K=!1;for(let X in this.morphAttributes){let H=this.morphAttributes[X],U=[];for(let G=0,E=H.length;G<E;G++){let N=H[G];U.push(N.toJSON(J.data))}if(U.length>0)$[X]=U,K=!0}if(K)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let W=this.boundingSphere;if(W!==null)J.data.boundingSphere=W.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let $=J.attributes;for(let H in $){let U=$[H];this.setAttribute(H,U.clone(Q))}let K=J.morphAttributes;for(let H in K){let U=[],G=K[H];for(let E=0,N=G.length;E<N;E++)U.push(G[E].clone(Q));this.morphAttributes[H]=U}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let H=0,U=Y.length;H<U;H++){let G=Y[H];this.addGroup(G.start,G.count,G.materialIndex)}let W=J.boundingBox;if(W!==null)this.boundingBox=W.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var n$=new u,xG=new u,gG=new E8;class I6{constructor(J=new u(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,$){return this.normal.set(J,Q,Z),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let $=n$.subVectors(Z,Q).cross(xG.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,Z=!0){let $=J.delta(n$),K=this.normal.dot($);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let Y=-(J.start.dot(this.normal)+this.constant)/K;if(Z===!0&&(Y<0||Y>1))return null;return Q.copy(J.start).addScaledVector($,Y)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||gG.getNormalMatrix(J),$=this.coplanarPoint(n$).applyMatrix4(J),K=this.normal.applyMatrix3(Z).normalize();return this.constant=-$.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var pG=0;class W9 extends p6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:pG++}),this.uuid=S9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new u0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){Y8(`Material: parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){Y8(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Z);else if($&&$.isVector2&&(Z&&Z.isVector2)||$&&$.isEuler&&(Z&&Z.isEuler)||$&&$.isVector3&&(Z&&Z.isVector3))$.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,Z.blending=this.blending,Z.side=this.side,Z.shadowSide=this.shadowSide,Z.vertexColors=this.vertexColors,Z.opacity=this.opacity,Z.transparent=this.transparent,Z.blendSrc=this.blendSrc,Z.blendDst=this.blendDst,Z.blendEquation=this.blendEquation,Z.blendSrcAlpha=this.blendSrcAlpha,Z.blendDstAlpha=this.blendDstAlpha,Z.blendEquationAlpha=this.blendEquationAlpha,Z.blendColor=this.blendColor.getHex(),Z.blendAlpha=this.blendAlpha,Z.depthFunc=this.depthFunc,Z.depthTest=this.depthTest,Z.depthWrite=this.depthWrite,Z.colorWrite=this.colorWrite,Z.clipIntersection=this.clipIntersection,Z.clipShadows=this.clipShadows,Z.stencilWriteMask=this.stencilWriteMask,Z.stencilFunc=this.stencilFunc,Z.stencilRef=this.stencilRef,Z.stencilFuncMask=this.stencilFuncMask,Z.stencilFail=this.stencilFail,Z.stencilZFail=this.stencilZFail,Z.stencilZPass=this.stencilZPass,Z.stencilWrite=this.stencilWrite,Z.polygonOffset=this.polygonOffset,Z.polygonOffsetFactor=this.polygonOffsetFactor,Z.polygonOffsetUnits=this.polygonOffsetUnits,Z.dithering=this.dithering,Z.alphaTest=this.alphaTest,Z.alphaHash=this.alphaHash,Z.alphaToCoverage=this.alphaToCoverage,Z.premultipliedAlpha=this.premultipliedAlpha,Z.forceSinglePass=this.forceSinglePass,Z.allowOverride=this.allowOverride,Z.visible=this.visible,Z.toneMapped=this.toneMapped,Z.name=this.name,this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Z.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Z.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Z.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Z.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Z.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Z.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)Z.rotation=this.rotation;if(this.depthPacking!==void 0)Z.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Z.linewidth=this.linewidth;if(this.linecap!==void 0)Z.linecap=this.linecap;if(this.linejoin!==void 0)Z.linejoin=this.linejoin;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.wireframe!==void 0)Z.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Z.flatShading=this.flatShading;if(this.fog!==void 0)Z.fog=this.fog;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function $(K){let Y=[];for(let W in K){let X=K[W];delete X.metadata,Y.push(X)}return Y}if(Q){let K=$(J.textures),Y=$(J.images);if(K.length>0)Z.textures=K;if(Y.length>0)Z.images=Y}return Z}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new u0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((Z)=>new I6().fromJSON(Z));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let Z=J.normalScale;if(Array.isArray(Z)===!1)Z=[Z,Z];this.normalScale=new F0().fromArray(Z)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new F0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let $=Q.length;Z=Array($);for(let K=0;K!==$;++K)Z[K]=Q[K].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var v6=new u,s$=new u,aQ=new u,rQ=new u;class jZ{constructor(J=new u,Q=new u(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,v6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=v6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return v6.copy(this.origin).addScaledVector(this.direction,Q),v6.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,$){s$.copy(J).add(Q).multiplyScalar(0.5),aQ.copy(Q).sub(J).normalize(),rQ.copy(this.origin).sub(s$);let K=J.distanceTo(Q)*0.5,Y=-this.direction.dot(aQ),W=rQ.dot(this.direction),X=-rQ.dot(aQ),H=rQ.lengthSq(),U=Math.abs(1-Y*Y),G,E,N,F;if(U>0)if(G=Y*X-W,E=Y*W-X,F=K*U,G>=0)if(E>=-F)if(E<=F){let D=1/U;G*=D,E*=D,N=G*(G+Y*E+2*W)+E*(Y*G+E+2*X)+H}else E=K,G=Math.max(0,-(Y*E+W)),N=-G*G+E*(E+2*X)+H;else E=-K,G=Math.max(0,-(Y*E+W)),N=-G*G+E*(E+2*X)+H;else if(E<=-F)G=Math.max(0,-(-Y*K+W)),E=G>0?-K:Math.min(Math.max(-K,-X),K),N=-G*G+E*(E+2*X)+H;else if(E<=F)G=0,E=Math.min(Math.max(-K,-X),K),N=E*(E+2*X)+H;else G=Math.max(0,-(Y*K+W)),E=G>0?K:Math.min(Math.max(-K,-X),K),N=-G*G+E*(E+2*X)+H;else E=Y>0?-K:K,G=Math.max(0,-(Y*E+W)),N=-G*G+E*(E+2*X)+H;if(Z)Z.copy(this.origin).addScaledVector(this.direction,G);if($)$.copy(s$).addScaledVector(aQ,E);return N}intersectSphere(J,Q){if(J.radius<0)return null;v6.subVectors(J.center,this.origin);let Z=v6.dot(this.direction),$=v6.dot(v6)-Z*Z,K=J.radius*J.radius;if($>K)return null;let Y=Math.sqrt(K-$),W=Z-Y,X=Z+Y;if(X<0)return null;if(W<0)return this.at(X,Q);return this.at(W,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,$,K,Y,W,X,H=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(H>=0)Z=(J.min.x-E.x)*H,$=(J.max.x-E.x)*H;else Z=(J.max.x-E.x)*H,$=(J.min.x-E.x)*H;if(U>=0)K=(J.min.y-E.y)*U,Y=(J.max.y-E.y)*U;else K=(J.max.y-E.y)*U,Y=(J.min.y-E.y)*U;if(Z>Y||K>$)return null;if(K>Z||isNaN(Z))Z=K;if(Y<$||isNaN($))$=Y;if(G>=0)W=(J.min.z-E.z)*G,X=(J.max.z-E.z)*G;else W=(J.max.z-E.z)*G,X=(J.min.z-E.z)*G;if(Z>X||W>$)return null;if(W>Z||Z!==Z)Z=W;if(X<$||$!==$)$=X;if($<0)return null;return this.at(Z>=0?Z:$,Q)}intersectsBox(J){return this.intersectBox(J,v6)!==null}intersectTriangle(J,Q,Z,$,K){let Y=this.origin,W=this.direction,X=W.x,H=W.y,U=W.z,G=J.x-Y.x,E=J.y-Y.y,N=J.z-Y.z,F=Q.x-Y.x,D=Q.y-Y.y,L=Q.z-Y.z,O=Z.x-Y.x,q=Z.y-Y.y,V=Z.z-Y.z,I=Math.abs(X),C=Math.abs(H),A=Math.abs(U),P,M,B,S,f,j,l,h,d,Z0,U0,c;if(I>=C&&I>=A)if(B=X,j=G,d=F,c=O,X>=0)P=H,M=U,S=E,f=N,l=D,h=L,Z0=q,U0=V;else P=U,M=H,S=N,f=E,l=L,h=D,Z0=V,U0=q;else if(C>=A)if(B=H,j=E,d=D,c=q,H>=0)P=U,M=X,S=N,f=G,l=L,h=F,Z0=V,U0=O;else P=X,M=U,S=G,f=N,l=F,h=L,Z0=O,U0=V;else if(B=U,j=N,d=L,c=V,U>=0)P=X,M=H,S=G,f=E,l=F,h=D,Z0=O,U0=q;else P=H,M=X,S=E,f=G,l=D,h=F,Z0=q,U0=O;if(B===0)return null;let W0=P/B,Q0=M/B,O0=1/B,w0=S-W0*j,k0=f-Q0*j,G0=l-W0*d,q0=h-Q0*d,b0=Z0-W0*c,x0=U0-Q0*c,c0=b0*q0-x0*G0,$0=w0*x0-k0*b0,Z8=G0*k0-q0*w0;if($){if(c0<0||$0<0||Z8<0)return null}else if((c0<0||$0<0||Z8<0)&&(c0>0||$0>0||Z8>0))return null;let _0=c0+$0+Z8;if(_0===0)return null;let s=O0*(c0*j+$0*d+Z8*c);if(_0>0?s<0:s>0)return null;return this.at(s/_0,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class GJ extends W9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new u0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new N6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var fW=new w8,I9=new jZ,tQ=new Y9,bW=new u,eQ=new u,JZ=new u,QZ=new u,hW=new u,xW=new u,gW=new u,ZZ=new F0,$Z=new F0,KZ=new F0,i$=new f8,YZ=new f8,pW=new u,WZ=new u;class e8 extends fJ{constructor(J=new p8,Q=new GJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let $=Q[Z[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,Y=$.length;K<Y;K++){let W=$[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,Z){let $=this.geometry,K=$.attributes[J],Y=$.morphAttributes[J],W=$.morphTargetsRelative;Z.fromBufferAttribute(K,Q);let X=this.morphTargetInfluences;if(Y&&X){YZ.setScalar(0);for(let H=0,U=Y.length;H<U;H++){let G=X[H];if(G===0)continue;if(i$.fromBufferAttribute(Y[H],Q),W)YZ.addScaledVector(i$,G);else YZ.addScaledVector(i$.sub(Z),G)}Z.add(YZ)}return Z}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,$=this.material,K=this.matrixWorld;if($===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(tQ.copy(Z.boundingSphere),tQ.applyMatrix4(K),I9.copy(J.ray).recast(J.near),tQ.containsPoint(I9.origin)===!1){if(I9.intersectSphere(tQ,bW)===null)return;if(I9.origin.distanceToSquared(bW)>(J.far-J.near)**2)return}if(fW.copy(K).invert(),I9.copy(J.ray).applyMatrix4(fW),Z.boundingBox!==null){if(I9.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,I9)}_computeIntersections(J,Q,Z){let $,K=this.geometry,Y=this.material,W=K.index,X=K.attributes.position,H=K.attributes.uv,U=K.attributes.uv1,G=K.attributes.normal,E=K.groups,N=K.drawRange;if(W!==null)if(Array.isArray(Y))for(let F=0,D=E.length;F<D;F++){let L=E[F],O=Y[L.materialIndex],q=Math.max(L.start,N.start),V=Math.min(W.count,Math.min(L.start+L.count,N.start+N.count));for(let I=q,C=V;I<C;I+=3){let A=W.getX(I),P=W.getX(I+1),M=W.getX(I+2);if($=XZ(this,O,J,Z,H,U,G,A,P,M),$)$.faceIndex=Math.floor(I/3),$.face.materialIndex=L.materialIndex,Q.push($)}}else{let F=Math.max(0,N.start),D=Math.min(W.count,N.start+N.count);for(let L=F,O=D;L<O;L+=3){let q=W.getX(L),V=W.getX(L+1),I=W.getX(L+2);if($=XZ(this,Y,J,Z,H,U,G,q,V,I),$)$.faceIndex=Math.floor(L/3),Q.push($)}}else if(X!==void 0)if(Array.isArray(Y))for(let F=0,D=E.length;F<D;F++){let L=E[F],O=Y[L.materialIndex],q=Math.max(L.start,N.start),V=Math.min(X.count,Math.min(L.start+L.count,N.start+N.count));for(let I=q,C=V;I<C;I+=3){let A=I,P=I+1,M=I+2;if($=XZ(this,O,J,Z,H,U,G,A,P,M),$)$.faceIndex=Math.floor(I/3),$.face.materialIndex=L.materialIndex,Q.push($)}}else{let F=Math.max(0,N.start),D=Math.min(X.count,N.start+N.count);for(let L=F,O=D;L<O;L+=3){let q=L,V=L+1,I=L+2;if($=XZ(this,Y,J,Z,H,U,G,q,V,I),$)$.faceIndex=Math.floor(L/3),Q.push($)}}}}function mG(J,Q,Z,$,K,Y,W,X){let H;if(Q.side===1)H=$.intersectTriangle(W,Y,K,!0,X);else H=$.intersectTriangle(K,Y,W,Q.side===0,X);if(H===null)return null;WZ.copy(X),WZ.applyMatrix4(J.matrixWorld);let U=Z.ray.origin.distanceTo(WZ);if(U<Z.near||U>Z.far)return null;return{distance:U,point:WZ.clone(),object:J}}function XZ(J,Q,Z,$,K,Y,W,X,H,U){J.getVertexAttribute("position",X,eQ),J.getVertexAttribute("position",H,JZ),J.getVertexAttribute("position",U,QZ);let G=mG(J,Q,Z,$,eQ,JZ,QZ,pW);if(G){let E=new u;if(y6.getBarycoord(pW,eQ,JZ,QZ,E),K)J.getVertexAttribute("uv",X,ZZ),J.getVertexAttribute("uv",H,$Z),J.getVertexAttribute("uv",U,KZ),G.uv=new F0().addScaledVector(ZZ,E.x).addScaledVector($Z,E.y).addScaledVector(KZ,E.z);if(Y)J.getVertexAttribute("uv1",X,ZZ),J.getVertexAttribute("uv1",H,$Z),J.getVertexAttribute("uv1",U,KZ),G.uv1=new F0().addScaledVector(ZZ,E.x).addScaledVector($Z,E.y).addScaledVector(KZ,E.z);if(W){if(J.getVertexAttribute("normal",X,hW),J.getVertexAttribute("normal",H,xW),J.getVertexAttribute("normal",U,gW),G.normal=new u().addScaledVector(hW,E.x).addScaledVector(xW,E.y).addScaledVector(gW,E.z),G.normal.dot($.direction)>0)G.normal.multiplyScalar(-1)}let N={a:X,b:H,c:U,normal:new u,materialIndex:0};y6.getNormal(eQ,JZ,QZ,N.normal),G.face=N,G.barycoord=E}return G}class vZ extends LJ{constructor(J=null,Q=1,Z=1,$,K,Y,W,X,H=1003,U=1003,G,E){super(null,Y,W,X,H,U,$,K,G,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class RZ extends KJ{constructor(J,Q,Z,$=1){super(J,Q,Z);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var W7=new w8,mW=new w8,HZ=[],lW=new m6,lG=new w8,l7=new e8,u7=new Y9;class R7 extends e8{constructor(J,Q,Z){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new RZ(new Float32Array(Z*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=Z,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<Z;$++)this.setMatrixAt($,lG)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new m6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,W7),lW.copy(J.boundingBox).applyMatrix4(W7),this.boundingBox.union(lW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new Y9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,W7),u7.copy(J.boundingSphere).applyMatrix4(W7),this.boundingSphere.union(u7)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let Z=Q.morphTargetInfluences,$=this.morphTexture.source.data.data,K=Z.length+1,Y=J*K+1;for(let W=0;W<Z.length;W++)Z[W]=$[Y+W]}raycast(J,Q){let Z=this.matrixWorld,$=this.count;if(l7.geometry=this.geometry,l7.material=this.material,l7.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(u7.copy(this.boundingSphere),u7.applyMatrix4(Z),J.ray.intersectsSphere(u7)===!1)return;for(let K=0;K<$;K++){this.getMatrixAt(K,W7),mW.multiplyMatrices(Z,W7),l7.matrixWorld=mW,l7.raycast(J,HZ);for(let Y=0,W=HZ.length;Y<W;Y++){let X=HZ[Y];X.instanceId=K,X.object=this,Q.push(X)}HZ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new RZ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let Z=Q.morphTargetInfluences,$=Z.length+1;if(this.morphTexture===null)this.morphTexture=new vZ(new Float32Array($*this.count),$,this.count,1028,1015);let K=this.morphTexture.source.data.data,Y=0;for(let H=0;H<Z.length;H++)Y+=Z[H];let W=this.geometry.morphTargetsRelative?1:1-Y,X=$*J;return K[X]=W,K.set(Z,X+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var _9=new Y9,uG=new F0(0.5,0.5),UZ=new u;class z9{constructor(J=new I6,Q=new I6,Z=new I6,$=new I6,K=new I6,Y=new I6){this.planes=[J,Q,Z,$,K,Y]}set(J,Q,Z,$,K,Y){let W=this.planes;return W[0].copy(J),W[1].copy(Q),W[2].copy(Z),W[3].copy($),W[4].copy(K),W[5].copy(Y),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let $=this.planes,K=J.elements,Y=K[0],W=K[1],X=K[2],H=K[3],U=K[4],G=K[5],E=K[6],N=K[7],F=K[8],D=K[9],L=K[10],O=K[11],q=K[12],V=K[13],I=K[14],C=K[15];if($[0].setComponents(H-Y,N-U,O-F,C-q).normalize(),$[1].setComponents(H+Y,N+U,O+F,C+q).normalize(),$[2].setComponents(H+W,N+G,O+D,C+V).normalize(),$[3].setComponents(H-W,N-G,O-D,C-V).normalize(),Z)$[4].setComponents(X,E,L,I).normalize(),$[5].setComponents(H-X,N-E,O-L,C-I).normalize();else if($[4].setComponents(H-X,N-E,O-L,C-I).normalize(),Q===2000)$[5].setComponents(H+X,N+E,O+L,C+I).normalize();else if(Q===2001)$[5].setComponents(X,E,L,I).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();_9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();_9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(_9)}intersectsSprite(J){_9.center.set(0,0,0);let Q=uG.distanceTo(J.center);return _9.radius=0.7071067811865476+Q,_9.applyMatrix4(J.matrixWorld),this.intersectsSphere(_9)}intersectsSphere(J){let Q=this.planes,Z=J.center,$=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint(Z)<$)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let $=Q[Z];if(UZ.x=$.normal.x>0?J.max.x:J.min.x,UZ.y=$.normal.y>0?J.max.y:J.min.y,UZ.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(UZ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var uW=new w8;class yZ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,Z=this._frustums;for(let $=0;$<Q.length;$++){let K=Q[$];if(uW.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Z[$]===void 0)Z[$]=new z9;Z[$].setFromProjectionMatrix(uW,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,Z=J._frustums;for(let $=0;$<J._count;$++){if(Q[$]===void 0)Q[$]=new z9;Q[$].copy(Z[$])}return this._count=J._count,this}clone(){return new yZ().copy(this)}}class UQ extends W9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new u0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var dW=new w8,e$=new jZ,GZ=new Y9,EZ=new u;class fZ extends fJ{constructor(J=new p8,Q=new UQ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,$=this.matrixWorld,K=J.params.Points.threshold,Y=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(GZ.copy(Z.boundingSphere),GZ.applyMatrix4($),GZ.radius+=K,J.ray.intersectsSphere(GZ)===!1)return;dW.copy($).invert(),e$.copy(J.ray).applyMatrix4(dW);let W=K/$.getMaxScaleOnAxis(),X=W*W,H=Z.index,G=Z.attributes.position;if(H!==null){let E=Math.max(0,Y.start),N=Math.min(H.count,Y.start+Y.count);for(let F=E,D=N;F<D;F++){let L=H.getX(F);EZ.fromBufferAttribute(G,L),cW(EZ,L,X,$,J,Q,this)}}else{let E=Math.max(0,Y.start),N=Math.min(G.count,Y.start+Y.count);for(let F=E,D=N;F<D;F++)EZ.fromBufferAttribute(G,F),cW(EZ,F,X,$,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let $=Q[Z[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,Y=$.length;K<Y;K++){let W=$[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}}function cW(J,Q,Z,$,K,Y,W){let X=e$.distanceSqToPoint(J);if(X<Z){let H=new u;e$.closestPointToPoint(J,H),H.applyMatrix4($);let U=K.ray.origin.distanceTo(H);if(U<K.near||U>K.far)return;Y.push({distance:U,distanceToRay:Math.sqrt(X),point:H,index:Q,face:null,faceIndex:null,barycoord:null,object:W})}}class bZ extends LJ{constructor(J=[],Q=301,Z,$,K,Y,W,X,H,U){super(J,Q,Z,$,K,Y,W,X,H,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class l6 extends LJ{constructor(J,Q,Z,$,K,Y,W,X,H){super(J,Q,Z,$,K,Y,W,X,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class C6 extends LJ{constructor(J,Q,Z=1014,$,K,Y,W=1003,X=1003,H,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:G};super(E,$,K,Y,W,X,U,Z,H);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new XQ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class hZ extends C6{constructor(J,Q=1014,Z=301,$,K,Y=1003,W=1003,X,H=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Q,Z,$,K,Y,W,X,H);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class xZ extends LJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class EJ extends p8{constructor(J=1,Q=1,Z=1,$=1,K=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:$,heightSegments:K,depthSegments:Y};let W=this;$=Math.floor($),K=Math.floor(K),Y=Math.floor(Y);let X=[],H=[],U=[],G=[],E=0,N=0;F("z","y","x",-1,-1,Z,Q,J,Y,K,0),F("z","y","x",1,-1,Z,Q,-J,Y,K,1),F("x","z","y",1,1,J,Z,Q,$,Y,2),F("x","z","y",1,-1,J,Z,-Q,$,Y,3),F("x","y","z",1,-1,J,Q,Z,$,K,4),F("x","y","z",-1,-1,J,Q,-Z,$,K,5),this.setIndex(X),this.setAttribute("position",new q8(H,3)),this.setAttribute("normal",new q8(U,3)),this.setAttribute("uv",new q8(G,2));function F(D,L,O,q,V,I,C,A,P,M,B){let S=I/P,f=C/M,j=I/2,l=C/2,h=A/2,d=P+1,Z0=M+1,U0=0,c=0,W0=new u;for(let Q0=0;Q0<Z0;Q0++){let O0=Q0*f-l;for(let w0=0;w0<d;w0++){let k0=w0*S-j;W0[D]=k0*q,W0[L]=O0*V,W0[O]=h,H.push(W0.x,W0.y,W0.z),W0[D]=0,W0[L]=0,W0[O]=A>0?1:-1,U.push(W0.x,W0.y,W0.z),G.push(w0/P),G.push(1-Q0/M),U0+=1}}for(let Q0=0;Q0<M;Q0++)for(let O0=0;O0<P;O0++){let w0=E+O0+d*Q0,k0=E+O0+d*(Q0+1),G0=E+(O0+1)+d*(Q0+1),q0=E+(O0+1)+d*Q0;X.push(w0,k0,q0),X.push(k0,G0,q0),c+=6}W.addGroup(N,c,B),N+=c,E+=U0}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new EJ(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class GQ extends p8{constructor(J=1,Q=1,Z=4,$=8,K=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:Z,radialSegments:$,heightSegments:K},Q=Math.max(0,Q),Z=Math.max(1,Math.floor(Z)),$=Math.max(3,Math.floor($)),K=Math.max(1,Math.floor(K));let Y=[],W=[],X=[],H=[],U=Q/2,G=Math.PI/2*J,E=Q,N=2*G+E,F=Z*2+K,D=$+1,L=new u,O=new u;for(let q=0;q<=F;q++){let V=0,I=0,C=0,A=0;if(q<=Z){let B=q/Z,S=B*Math.PI/2;I=-U-J*Math.cos(S),C=J*Math.sin(S),A=-J*Math.cos(S),V=B*G}else if(q<=Z+K){let B=(q-Z)/K;I=-U+B*Q,C=J,A=0,V=G+B*E}else{let B=(q-Z-K)/Z,S=B*Math.PI/2;I=U+J*Math.sin(S),C=J*Math.cos(S),A=J*Math.sin(S),V=G+E+B*G}let P=Math.max(0,Math.min(1,V/N)),M=0;if(q===0)M=-0.5/$;else if(q===F)M=0.5/$;for(let B=0;B<=$;B++){let S=B/$,f=S*Math.PI*2,j=Math.sin(f),l=Math.cos(f);O.x=-C*l,O.y=I,O.z=C*j,W.push(O.x,O.y,O.z),L.set(-C*l,A,C*j),L.normalize(),X.push(L.x,L.y,L.z),H.push(S+M,P)}if(q>0){let B=(q-1)*D;for(let S=0;S<$;S++){let f=B+S,j=B+S+1,l=q*D+S,h=q*D+S+1;Y.push(f,j,l),Y.push(j,h,l)}}}this.setIndex(Y),this.setAttribute("position",new q8(W,3)),this.setAttribute("normal",new q8(X,3)),this.setAttribute("uv",new q8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new GQ(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class EQ extends p8{constructor(J=1,Q=32,Z=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:Z,thetaLength:$},Q=Math.max(3,Q);let K=[],Y=[],W=[],X=[],H=new u,U=new F0;Y.push(0,0,0),W.push(0,0,1),X.push(0.5,0.5);for(let G=0,E=3;G<=Q;G++,E+=3){let N=Z+G/Q*$;H.x=J*Math.cos(N),H.y=J*Math.sin(N),Y.push(H.x,H.y,H.z),W.push(0,0,1),U.x=(Y[E]/J+1)/2,U.y=(Y[E+1]/J+1)/2,X.push(U.x,U.y)}for(let G=1;G<=Q;G++)K.push(G,G+1,0);this.setIndex(K),this.setAttribute("position",new q8(Y,3)),this.setAttribute("normal",new q8(W,3)),this.setAttribute("uv",new q8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new EQ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class d8 extends p8{constructor(J=1,Q=1,Z=1,$=32,K=1,Y=!1,W=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:Z,radialSegments:$,heightSegments:K,openEnded:Y,thetaStart:W,thetaLength:X};let H=this;$=Math.floor($),K=Math.floor(K);let U=[],G=[],E=[],N=[],F=0,D=[],L=Z/2,O=0;if(q(),Y===!1){if(J>0)V(!0);if(Q>0)V(!1)}this.setIndex(U),this.setAttribute("position",new q8(G,3)),this.setAttribute("normal",new q8(E,3)),this.setAttribute("uv",new q8(N,2));function q(){let I=new u,C=new u,A=0,P=(Q-J)/Z;for(let M=0;M<=K;M++){let B=[],S=M/K,f=S*(Q-J)+J;for(let j=0;j<=$;j++){let l=j/$,h=l*X+W,d=Math.sin(h),Z0=Math.cos(h);C.x=f*d,C.y=-S*Z+L,C.z=f*Z0,G.push(C.x,C.y,C.z),I.set(d,P,Z0).normalize(),E.push(I.x,I.y,I.z),N.push(l,1-S),B.push(F++)}D.push(B)}for(let M=0;M<$;M++)for(let B=0;B<K;B++){let S=D[B][M],f=D[B+1][M],j=D[B+1][M+1],l=D[B][M+1];if(J>0||B!==0)U.push(S,f,l),A+=3;if(Q>0||B!==K-1)U.push(f,j,l),A+=3}H.addGroup(O,A,0),O+=A}function V(I){let C=F,A=new F0,P=new u,M=0,B=I===!0?J:Q,S=I===!0?1:-1;for(let j=1;j<=$;j++)G.push(0,L*S,0),E.push(0,S,0),N.push(0.5,0.5),F++;let f=F;for(let j=0;j<=$;j++){let h=j/$*X+W,d=Math.cos(h),Z0=Math.sin(h);P.x=B*Z0,P.y=L*S,P.z=B*d,G.push(P.x,P.y,P.z),E.push(0,S,0),A.x=d*0.5+0.5,A.y=Z0*0.5*S+0.5,N.push(A.x,A.y),F++}for(let j=0;j<$;j++){let l=C+j,h=f+j;if(I===!0)U.push(h,h+1,l);else U.push(h+1,h,l);M+=3}H.addGroup(O,M,I===!0?1:2),O+=M}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new d8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class j9 extends d8{constructor(J=1,Q=1,Z=32,$=1,K=!1,Y=0,W=Math.PI*2){super(0,J,Q,Z,$,K,Y,W);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:Z,heightSegments:$,openEnded:K,thetaStart:Y,thetaLength:W}}static fromJSON(J){return new j9(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class J6{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Y8("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let Z=this.getUtoTmapping(J);return this.getPoint(Z,Q)}getPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));return Q}getSpacedPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPointAt(Z/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],Z,$=this.getPoint(0),K=0;Q.push(0);for(let Y=1;Y<=J;Y++)Z=this.getPoint(Y/J),K+=Z.distanceTo($),Q.push(K),$=Z;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let Z=this.getLengths(),$=0,K=Z.length,Y;if(Q)Y=Q;else Y=J*Z[K-1];let W=0,X=K-1,H;while(W<=X)if($=Math.floor(W+(X-W)/2),H=Z[$]-Y,H<0)W=$+1;else if(H>0)X=$-1;else{X=$;break}if($=X,Z[$]===Y)return $/(K-1);let U=Z[$],E=Z[$+1]-U,N=(Y-U)/E;return($+N)/(K-1)}getTangent(J,Q){let $=J-0.0001,K=J+0.0001;if($<0)$=0;if(K>1)K=1;let Y=this.getPoint($),W=this.getPoint(K),X=Q||(Y.isVector2?new F0:new u);return X.copy(W).sub(Y).normalize(),X}getTangentAt(J,Q){let Z=this.getUtoTmapping(J);return this.getTangent(Z,Q)}computeFrenetFrames(J,Q=!1){let Z=new u,$=[],K=[],Y=[],W=new u,X=new w8;for(let N=0;N<=J;N++){let F=N/J;$[N]=this.getTangentAt(F,new u)}K[0]=new u,Y[0]=new u;let H=Number.MAX_VALUE,U=Math.abs($[0].x),G=Math.abs($[0].y),E=Math.abs($[0].z);if(U<=H)H=U,Z.set(1,0,0);if(G<=H)H=G,Z.set(0,1,0);if(E<=H)Z.set(0,0,1);W.crossVectors($[0],Z).normalize(),K[0].crossVectors($[0],W),Y[0].crossVectors($[0],K[0]);for(let N=1;N<=J;N++){if(K[N]=K[N-1].clone(),Y[N]=Y[N-1].clone(),W.crossVectors($[N-1],$[N]),W.length()>Number.EPSILON){W.normalize();let F=Math.acos(D8($[N-1].dot($[N]),-1,1));K[N].applyMatrix4(X.makeRotationAxis(W,F))}Y[N].crossVectors($[N],K[N])}if(Q===!0){let N=Math.acos(D8(K[0].dot(K[J]),-1,1));if(N/=J,$[0].dot(W.crossVectors(K[0],K[J]))>0)N=-N;for(let F=1;F<=J;F++)K[F].applyMatrix4(X.makeRotationAxis($[F],N*F)),Y[F].crossVectors($[F],K[F])}return{tangents:$,normals:K,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class NQ extends J6{constructor(J=0,Q=0,Z=1,$=1,K=0,Y=Math.PI*2,W=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=Z,this.yRadius=$,this.aStartAngle=K,this.aEndAngle=Y,this.aClockwise=W,this.aRotation=X}getPoint(J,Q=new F0){let Z=Q,$=Math.PI*2,K=this.aEndAngle-this.aStartAngle,Y=Math.abs(K)<Number.EPSILON;while(K<0)K+=$;while(K>$)K-=$;if(K<Number.EPSILON)if(Y)K=0;else K=$;if(this.aClockwise===!0&&!Y)if(K===$)K=-$;else K=K-$;let W=this.aStartAngle+J*K,X=this.aX+this.xRadius*Math.cos(W),H=this.aY+this.yRadius*Math.sin(W);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),E=X-this.aX,N=H-this.aY;X=E*U-N*G+this.aX,H=E*G+N*U+this.aY}return Z.set(X,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class GY extends NQ{constructor(J,Q,Z,$,K,Y){super(J,Q,Z,Z,$,K,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function EY(){let J=0,Q=0,Z=0,$=0;function K(Y,W,X,H){J=Y,Q=X,Z=-3*Y+3*W-2*X-H,$=2*Y-2*W+X+H}return{initCatmullRom:function(Y,W,X,H,U){K(W,X,U*(X-Y),U*(H-W))},initNonuniformCatmullRom:function(Y,W,X,H,U,G,E){let N=(W-Y)/U-(X-Y)/(U+G)+(X-W)/G,F=(X-W)/G-(H-W)/(G+E)+(H-X)/E;N*=G,F*=G,K(W,X,N,F)},calc:function(Y){let W=Y*Y,X=W*Y;return J+Q*Y+Z*W+$*X}}}var nW=new u,sW=new u,o$=new EY,a$=new EY,r$=new EY;class u6 extends J6{constructor(J=[],Q=!1,Z="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=Z,this.tension=$}getPoint(J,Q=new u){let Z=Q,$=this.points,K=$.length,Y=(K-(this.closed?0:1))*J,W=Math.floor(Y),X=Y-W;if(this.closed)W+=W>0?0:(Math.floor(Math.abs(W)/K)+1)*K;else if(X===0&&W===K-1)W=K-2,X=1;let H,U;if(this.closed||W>0)H=$[(W-1)%K];else sW.subVectors($[0],$[1]).add($[0]),H=sW;let G=$[W%K],E=$[(W+1)%K];if(this.closed||W+2<K)U=$[(W+2)%K];else nW.subVectors($[K-1],$[K-2]).add($[K-1]),U=nW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let N=this.curveType==="chordal"?0.5:0.25,F=Math.pow(H.distanceToSquared(G),N),D=Math.pow(G.distanceToSquared(E),N),L=Math.pow(E.distanceToSquared(U),N);if(D<0.0001)D=1;if(F<0.0001)F=D;if(L<0.0001)L=D;o$.initNonuniformCatmullRom(H.x,G.x,E.x,U.x,F,D,L),a$.initNonuniformCatmullRom(H.y,G.y,E.y,U.y,F,D,L),r$.initNonuniformCatmullRom(H.z,G.z,E.z,U.z,F,D,L)}else if(this.curveType==="catmullrom")o$.initCatmullRom(H.x,G.x,E.x,U.x,this.tension),a$.initCatmullRom(H.y,G.y,E.y,U.y,this.tension),r$.initCatmullRom(H.z,G.z,E.z,U.z,this.tension);return Z.set(o$.calc(X),a$.calc(X),r$.calc(X)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let $=this.points[Q];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push(new u().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function iW(J,Q,Z,$,K){let Y=($-Q)*0.5,W=(K-Z)*0.5,X=J*J,H=J*X;return(2*Z-2*$+Y+W)*H+(-3*Z+3*$-2*Y-W)*X+Y*J+Z}function dG(J,Q){let Z=1-J;return Z*Z*Q}function cG(J,Q){return 2*(1-J)*J*Q}function nG(J,Q){return J*J*Q}function s7(J,Q,Z,$){return dG(J,Q)+cG(J,Z)+nG(J,$)}function sG(J,Q){let Z=1-J;return Z*Z*Z*Q}function iG(J,Q){let Z=1-J;return 3*Z*Z*J*Q}function oG(J,Q){return 3*(1-J)*J*J*Q}function aG(J,Q){return J*J*J*Q}function i7(J,Q,Z,$,K){return sG(J,Q)+iG(J,Z)+oG(J,$)+aG(J,K)}class gZ extends J6{constructor(J=new F0,Q=new F0,Z=new F0,$=new F0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=Z,this.v3=$}getPoint(J,Q=new F0){let Z=Q,$=this.v0,K=this.v1,Y=this.v2,W=this.v3;return Z.set(i7(J,$.x,K.x,Y.x,W.x),i7(J,$.y,K.y,Y.y,W.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class NY extends J6{constructor(J=new u,Q=new u,Z=new u,$=new u){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z,this.v3=$}getPoint(J,Q=new u){let Z=Q,$=this.v0,K=this.v1,Y=this.v2,W=this.v3;return Z.set(i7(J,$.x,K.x,Y.x,W.x),i7(J,$.y,K.y,Y.y,W.y),i7(J,$.z,K.z,Y.z,W.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class pZ extends J6{constructor(J=new F0,Q=new F0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new F0){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new F0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class FY extends J6{constructor(J=new u,Q=new u){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new u){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new u){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class mZ extends J6{constructor(J=new F0,Q=new F0,Z=new F0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new F0){let Z=Q,$=this.v0,K=this.v1,Y=this.v2;return Z.set(s7(J,$.x,K.x,Y.x),s7(J,$.y,K.y,Y.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class X9 extends J6{constructor(J=new u,Q=new u,Z=new u){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new u){let Z=Q,$=this.v0,K=this.v1,Y=this.v2;return Z.set(s7(J,$.x,K.x,Y.x),s7(J,$.y,K.y,Y.y),s7(J,$.z,K.z,Y.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class v9 extends J6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new F0){let Z=Q,$=this.points,K=($.length-1)*J,Y=Math.floor(K),W=K-Y,X=$[Y===0?Y:Y-1],H=$[Y],U=$[Y>$.length-2?$.length-1:Y+1],G=$[Y>$.length-3?$.length-1:Y+2];return Z.set(iW(W,X.x,H.x,U.x,G.x),iW(W,X.y,H.y,U.y,G.y)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let $=this.points[Q];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push(new F0().fromArray($))}return this}}var LZ=Object.freeze({__proto__:null,ArcCurve:GY,CatmullRomCurve3:u6,CubicBezierCurve:gZ,CubicBezierCurve3:NY,EllipseCurve:NQ,LineCurve:pZ,LineCurve3:FY,QuadraticBezierCurve:mZ,QuadraticBezierCurve3:X9,SplineCurve:v9});class OY extends J6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let Z=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new LZ[Z](Q,J))}return this}getPoint(J,Q){let Z=J*this.getLength(),$=this.getCurveLengths(),K=0;while(K<$.length){if($[K]>=Z){let Y=$[K]-Z,W=this.curves[K],X=W.getLength(),H=X===0?0:1-Y/X;return W.getPointAt(H,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let Z=0,$=this.curves.length;Z<$;Z++)Q+=this.curves[Z].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],Z;for(let $=0,K=this.curves;$<K.length;$++){let Y=K[$],W=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,X=Y.getPoints(W);for(let H=0;H<X.length;H++){let U=X[H];if(Z&&Z.equals(U))continue;Q.push(U),Z=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,Z=J.curves.length;Q<Z;Q++){let $=J.curves[Q];this.curves.push($.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,Z=this.curves.length;Q<Z;Q++){let $=this.curves[Q];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,Z=J.curves.length;Q<Z;Q++){let $=J.curves[Q];this.curves.push(new LZ[$.type]().fromJSON($))}return this.cacheLengths=null,this}}class b6 extends OY{constructor(J){super();if(this.type="Path",this.currentPoint=new F0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,Z=J.length;Q<Z;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let Z=new pZ(this.currentPoint.clone(),new F0(J,Q));return this.curves.push(Z),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,Z,$){let K=new mZ(this.currentPoint.clone(),new F0(J,Q),new F0(Z,$));return this.curves.push(K),this.currentPoint.set(Z,$),this}bezierCurveTo(J,Q,Z,$,K,Y){let W=new gZ(this.currentPoint.clone(),new F0(J,Q),new F0(Z,$),new F0(K,Y));return this.curves.push(W),this.currentPoint.set(K,Y),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),Z=new v9(Q);return this.curves.push(Z),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,Z,$,K,Y){let W=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+W,Q+X,Z,$,K,Y),this}absarc(J,Q,Z,$,K,Y){return this.absellipse(J,Q,Z,Z,$,K,Y),this}ellipse(J,Q,Z,$,K,Y,W,X){let H=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+H,Q+U,Z,$,K,Y,W,X),this}absellipse(J,Q,Z,$,K,Y,W,X){let H=new NQ(J,Q,Z,$,K,Y,W,X);if(this.curves.length>0){let G=H.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(H);let U=H.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class cJ extends b6{constructor(J){super(J);this.uuid=S9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let Z=0,$=this.holes.length;Z<$;Z++)Q[Z]=this.holes[Z].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,Z=J.holes.length;Q<Z;Q++){let $=J.holes[Q];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,Z=this.holes.length;Q<Z;Q++){let $=this.holes[Q];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,Z=J.holes.length;Q<Z;Q++){let $=J.holes[Q];this.holes.push(new b6().fromJSON($))}return this}}function rG(J,Q,Z=2){let $=Q&&Q.length,K=$?Q[0]*Z:J.length,Y=XH(J,0,K,Z,!0),W=[];if(!Y||Y.next===Y.prev)return W;let X,H,U;if($)Y=Z5(J,Q,Y,Z);if(J.length>80*Z){X=J[0],H=J[1];let G=X,E=H;for(let N=Z;N<K;N+=Z){let F=J[N],D=J[N+1];if(F<X)X=F;if(D<H)H=D;if(F>G)G=F;if(D>E)E=D}U=Math.max(G-X,E-H),U=U!==0?32767/U:0}return a7(Y,W,Z,X,H,U,0),W}function XH(J,Q,Z,$,K){let Y;if(K===F5(J,Q,Z,$)>0)for(let W=Q;W<Z;W+=$)Y=oW(W/$|0,J[W],J[W+1],Y);else for(let W=Z-$;W>=Q;W-=$)Y=oW(W/$|0,J[W],J[W+1],Y);if(Y&&F7(Y,Y.next))t7(Y),Y=Y.next;return Y}function C9(J,Q){if(!J)return J;if(!Q)Q=J;let Z=J,$;do if($=!1,!Z.steiner&&(F7(Z,Z.next)||s8(Z.prev,Z,Z.next)===0)){if(t7(Z),Z=Q=Z.prev,Z===Z.next)break;$=!0}else Z=Z.next;while($||Z!==Q);return Q}function a7(J,Q,Z,$,K,Y,W){if(!J)return;if(!W&&Y)X5(J,$,K,Y);let X=J;while(J.prev!==J.next){let{prev:H,next:U}=J;if(Y?eG(J,$,K,Y):tG(J)){Q.push(H.i,J.i,U.i),t7(J),J=U.next,X=U.next;continue}if(J=U,J===X){if(!W)a7(C9(J),Q,Z,$,K,Y,1);else if(W===1)J=J5(C9(J),Q),a7(J,Q,Z,$,K,Y,2);else if(W===2)Q5(J,Q,Z,$,K,Y);break}}}function tG(J){let Q=J.prev,Z=J,$=J.next;if(s8(Q,Z,$)>=0)return!1;let K=Q.x,Y=Z.x,W=$.x,X=Q.y,H=Z.y,U=$.y,G=Math.min(K,Y,W),E=Math.min(X,H,U),N=Math.max(K,Y,W),F=Math.max(X,H,U),D=$.next;while(D!==Q){if(D.x>=G&&D.x<=N&&D.y>=E&&D.y<=F&&d7(K,X,Y,H,W,U,D.x,D.y)&&s8(D.prev,D,D.next)>=0)return!1;D=D.next}return!0}function eG(J,Q,Z,$){let K=J.prev,Y=J,W=J.next;if(s8(K,Y,W)>=0)return!1;let X=K.x,H=Y.x,U=W.x,G=K.y,E=Y.y,N=W.y,F=Math.min(X,H,U),D=Math.min(G,E,N),L=Math.max(X,H,U),O=Math.max(G,E,N),q=JK(F,D,Q,Z,$),V=JK(L,O,Q,Z,$),I=J.prevZ,C=J.nextZ;while(I&&I.z>=q&&C&&C.z<=V){if(I.x>=F&&I.x<=L&&I.y>=D&&I.y<=O&&I!==K&&I!==W&&d7(X,G,H,E,U,N,I.x,I.y)&&s8(I.prev,I,I.next)>=0)return!1;if(I=I.prevZ,C.x>=F&&C.x<=L&&C.y>=D&&C.y<=O&&C!==K&&C!==W&&d7(X,G,H,E,U,N,C.x,C.y)&&s8(C.prev,C,C.next)>=0)return!1;C=C.nextZ}while(I&&I.z>=q){if(I.x>=F&&I.x<=L&&I.y>=D&&I.y<=O&&I!==K&&I!==W&&d7(X,G,H,E,U,N,I.x,I.y)&&s8(I.prev,I,I.next)>=0)return!1;I=I.prevZ}while(C&&C.z<=V){if(C.x>=F&&C.x<=L&&C.y>=D&&C.y<=O&&C!==K&&C!==W&&d7(X,G,H,E,U,N,C.x,C.y)&&s8(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function J5(J,Q){let Z=J;do{let $=Z.prev,K=Z.next.next;if(!F7($,K)&&UH($,Z,Z.next,K)&&r7($,K)&&r7(K,$))Q.push($.i,Z.i,K.i),t7(Z),t7(Z.next),Z=J=K;Z=Z.next}while(Z!==J);return C9(Z)}function Q5(J,Q,Z,$,K,Y){let W=J;do{let X=W.next.next;while(X!==W.prev){if(W.i!==X.i&&G5(W,X)){let H=GH(W,X);W=C9(W,W.next),H=C9(H,H.next),a7(W,Q,Z,$,K,Y,0),a7(H,Q,Z,$,K,Y,0);return}X=X.next}W=W.next}while(W!==J)}function Z5(J,Q,Z,$){let K=[];for(let Y=0,W=Q.length;Y<W;Y++){let X=Q[Y]*$,H=Y<W-1?Q[Y+1]*$:J.length,U=XH(J,X,H,$,!1);if(U===U.next)U.steiner=!0;K.push(U5(U))}K.sort($5);for(let Y=0;Y<K.length;Y++)Z=K5(K[Y],Z);return Z}function $5(J,Q){let Z=J.x-Q.x;if(Z===0){if(Z=J.y-Q.y,Z===0){let $=(J.next.y-J.y)/(J.next.x-J.x),K=(Q.next.y-Q.y)/(Q.next.x-Q.x);Z=$-K}}return Z}function K5(J,Q){let Z=Y5(J,Q);if(!Z)return Q;let $=GH(Z,J);return C9($,$.next),C9(Z,Z.next)}function Y5(J,Q){let Z=Q,$=J.x,K=J.y,Y=-1/0,W;if(F7(J,Z))return Z;do{if(F7(J,Z.next))return Z.next;else if(K<=Z.y&&K>=Z.next.y&&Z.next.y!==Z.y){let E=Z.x+(K-Z.y)*(Z.next.x-Z.x)/(Z.next.y-Z.y);if(E<=$&&E>Y){if(Y=E,W=Z.x<Z.next.x?Z:Z.next,E===$)return W}}Z=Z.next}while(Z!==Q);if(!W)return null;let X=W,H=W.x,U=W.y,G=1/0;Z=W;do{if($>=Z.x&&Z.x>=H&&$!==Z.x&&HH(K<U?$:Y,K,H,U,K<U?Y:$,K,Z.x,Z.y)){let E=Math.abs(K-Z.y)/($-Z.x);if(r7(Z,J)&&(E<G||E===G&&(Z.x>W.x||Z.x===W.x&&W5(W,Z))))W=Z,G=E}Z=Z.next}while(Z!==X);return W}function W5(J,Q){return s8(J.prev,J,Q.prev)<0&&s8(Q.next,J,J.next)<0}function X5(J,Q,Z,$){let K=J;do{if(K.z===0)K.z=JK(K.x,K.y,Q,Z,$);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,H5(K)}function H5(J){let Q,Z=1;do{let $=J,K;J=null;let Y=null;Q=0;while($){Q++;let W=$,X=0;for(let U=0;U<Z;U++)if(X++,W=W.nextZ,!W)break;let H=Z;while(X>0||H>0&&W){if(X!==0&&(H===0||!W||$.z<=W.z))K=$,$=$.nextZ,X--;else K=W,W=W.nextZ,H--;if(Y)Y.nextZ=K;else J=K;K.prevZ=Y,Y=K}$=W}Y.nextZ=null,Z*=2}while(Q>1);return J}function JK(J,Q,Z,$,K){return J=(J-Z)*K|0,Q=(Q-$)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function U5(J){let Q=J,Z=J;do{if(Q.x<Z.x||Q.x===Z.x&&Q.y<Z.y)Z=Q;Q=Q.next}while(Q!==J);return Z}function HH(J,Q,Z,$,K,Y,W,X){return(K-W)*(Q-X)>=(J-W)*(Y-X)&&(J-W)*($-X)>=(Z-W)*(Q-X)&&(Z-W)*(Y-X)>=(K-W)*($-X)}function d7(J,Q,Z,$,K,Y,W,X){return!(J===W&&Q===X)&&HH(J,Q,Z,$,K,Y,W,X)}function G5(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!E5(J,Q)&&(r7(J,Q)&&r7(Q,J)&&N5(J,Q)&&(s8(J.prev,J,Q.prev)||s8(J,Q.prev,Q))||F7(J,Q)&&s8(J.prev,J,J.next)>0&&s8(Q.prev,Q,Q.next)>0)}function s8(J,Q,Z){return(Q.y-J.y)*(Z.x-Q.x)-(Q.x-J.x)*(Z.y-Q.y)}function F7(J,Q){return J.x===Q.x&&J.y===Q.y}function UH(J,Q,Z,$){let K=FZ(s8(J,Q,Z)),Y=FZ(s8(J,Q,$)),W=FZ(s8(Z,$,J)),X=FZ(s8(Z,$,Q));if(K!==Y&&W!==X)return!0;if(K===0&&NZ(J,Z,Q))return!0;if(Y===0&&NZ(J,$,Q))return!0;if(W===0&&NZ(Z,J,$))return!0;if(X===0&&NZ(Z,Q,$))return!0;return!1}function NZ(J,Q,Z){return Q.x<=Math.max(J.x,Z.x)&&Q.x>=Math.min(J.x,Z.x)&&Q.y<=Math.max(J.y,Z.y)&&Q.y>=Math.min(J.y,Z.y)}function FZ(J){return J>0?1:J<0?-1:0}function E5(J,Q){let Z=J;do{if(Z.i!==J.i&&Z.next.i!==J.i&&Z.i!==Q.i&&Z.next.i!==Q.i&&UH(Z,Z.next,J,Q))return!0;Z=Z.next}while(Z!==J);return!1}function r7(J,Q){return s8(J.prev,J,J.next)<0?s8(J,Q,J.next)>=0&&s8(J,J.prev,Q)>=0:s8(J,Q,J.prev)<0||s8(J,J.next,Q)<0}function N5(J,Q){let Z=J,$=!1,K=(J.x+Q.x)/2,Y=(J.y+Q.y)/2;do{if(Z.y>Y!==Z.next.y>Y&&Z.next.y!==Z.y&&K<(Z.next.x-Z.x)*(Y-Z.y)/(Z.next.y-Z.y)+Z.x)$=!$;Z=Z.next}while(Z!==J);return $}function GH(J,Q){let Z=QK(J.i,J.x,J.y),$=QK(Q.i,Q.x,Q.y),K=J.next,Y=Q.prev;return J.next=Q,Q.prev=J,Z.next=K,K.prev=Z,$.next=Z,Z.prev=$,Y.next=$,$.prev=Y,$}function oW(J,Q,Z,$){let K=QK(J,Q,Z);if(!$)K.prev=K,K.next=K;else K.next=$.next,K.prev=$,$.next.prev=K,$.next=K;return K}function t7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function QK(J,Q,Z){return{i:J,x:Q,y:Z,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F5(J,Q,Z,$){let K=0;for(let Y=Q,W=Z-$;Y<Z;Y+=$)K+=(J[W]-J[Y])*(J[Y+1]+J[W+1]),W=Y;return K}class EH{static triangulate(J,Q,Z=2){return rG(J,Q,Z)}}class _6{static area(J){let Q=J.length,Z=0;for(let $=Q-1,K=0;K<Q;$=K++)Z+=J[$].x*J[K].y-J[K].x*J[$].y;return Z*0.5}static isClockWise(J){return _6.area(J)<0}static triangulateShape(J,Q){let Z=[],$=[],K=[];aW(J),rW(Z,J);let Y=J.length;Q.forEach(aW);for(let X=0;X<Q.length;X++)$.push(Y),Y+=Q[X].length,rW(Z,Q[X]);let W=EH.triangulate(Z,$);for(let X=0;X<W.length;X+=3)K.push(W.slice(X,X+3));return K}}function aW(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function rW(J,Q){for(let Z=0;Z<Q.length;Z++)J.push(Q[Z].x),J.push(Q[Z].y)}class D6 extends p8{constructor(J=new cJ([new F0(0.5,0.5),new F0(-0.5,0.5),new F0(-0.5,-0.5),new F0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let Z=this,$=[],K=[];for(let W=0,X=J.length;W<X;W++){let H=J[W];Y(H)}this.setAttribute("position",new q8($,3)),this.setAttribute("uv",new q8(K,2)),this.computeVertexNormals();function Y(W){let X=[],H=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,G=Q.depth!==void 0?Q.depth:1,E=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,N=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,F=Q.bevelSize!==void 0?Q.bevelSize:N-0.1,D=Q.bevelOffset!==void 0?Q.bevelOffset:0,L=Q.bevelSegments!==void 0?Q.bevelSegments:3,O=Q.extrudePath,q=Q.UVGenerator!==void 0?Q.UVGenerator:O5,V,I=!1,C,A,P,M;if(O){V=O.getSpacedPoints(U),I=!0,E=!1;let a=O.isCatmullRomCurve3?O.closed:!1;C=O.computeFrenetFrames(U,a),A=new u,P=new u,M=new u}if(!E)L=0,N=0,F=0,D=0;let B=W.extractPoints(H),S=B.shape,f=B.holes;if(!_6.isClockWise(S))S=S.reverse();for(let a=0,E0=f.length;a<E0;a++){let y=f[a];if(_6.isClockWise(y))f[a]=y.reverse()}function l(a){let w=a[0];for(let g=1;g<=a.length;g++){let o=g%a.length,Y0=a[o],N0=Y0.x-w.x,L0=Y0.y-w.y,T0=N0*N0+L0*L0,T=Math.max(Math.abs(Y0.x),Math.abs(Y0.y),Math.abs(w.x),Math.abs(w.y)),J8=0.000000000000000000010000000000000001*T*T;if(T0<=J8){a.splice(o,1),g--;continue}w=Y0}}l(S),f.forEach(l);let h=f.length,d=S;for(let a=0;a<h;a++){let E0=f[a];S=S.concat(E0)}function Z0(a,E0,y){if(!E0)K8("ExtrudeGeometry: vec does not exist");return a.clone().addScaledVector(E0,y)}let U0=S.length;function c(a,E0,y){let w,g,o,Y0=a.x-E0.x,N0=a.y-E0.y,L0=y.x-a.x,T0=y.y-a.y,T=Y0*Y0+N0*N0,J8=Y0*T0-N0*L0;if(Math.abs(J8)>Number.EPSILON){let l0=Math.sqrt(T),F8=Math.sqrt(L0*L0+T0*T0),M0=E0.x-N0/l0,G8=E0.y+Y0/l0,r0=y.x-T0/F8,x=y.y+L0/F8,z0=((r0-M0)*T0-(x-G8)*L0)/(Y0*T0-N0*L0);w=M0+Y0*z0-a.x,g=G8+N0*z0-a.y;let _=w*w+g*g;if(_<=2)return new F0(w,g);else o=Math.sqrt(_/2)}else{let l0=!1;if(Y0>Number.EPSILON){if(L0>Number.EPSILON)l0=!0}else if(Y0<-Number.EPSILON){if(L0<-Number.EPSILON)l0=!0}else if(Math.sign(N0)===Math.sign(T0))l0=!0;if(l0)w=-N0,g=Y0,o=Math.sqrt(T);else w=Y0,g=N0,o=Math.sqrt(T/2)}return new F0(w/o,g/o)}let W0=[];for(let a=0,E0=d.length,y=E0-1,w=a+1;a<E0;a++,y++,w++){if(y===E0)y=0;if(w===E0)w=0;W0[a]=c(d[a],d[y],d[w])}let Q0=[],O0,w0=W0.concat();for(let a=0,E0=h;a<E0;a++){let y=f[a];O0=[];for(let w=0,g=y.length,o=g-1,Y0=w+1;w<g;w++,o++,Y0++){if(o===g)o=0;if(Y0===g)Y0=0;O0[w]=c(y[w],y[o],y[Y0])}Q0.push(O0),w0=w0.concat(O0)}let k0;if(L===0)k0=_6.triangulateShape(d,f);else{let a=[],E0=[];for(let y=0;y<L;y++){let w=y/L,g=N*Math.cos(w*Math.PI/2),o=F*Math.sin(w*Math.PI/2)+D;for(let Y0=0,N0=d.length;Y0<N0;Y0++){let L0=Z0(d[Y0],W0[Y0],o);if($0(L0.x,L0.y,-g),w===0)a.push(L0)}for(let Y0=0,N0=h;Y0<N0;Y0++){let L0=f[Y0];O0=Q0[Y0];let T0=[];for(let T=0,J8=L0.length;T<J8;T++){let l0=Z0(L0[T],O0[T],o);if($0(l0.x,l0.y,-g),w===0)T0.push(l0)}if(w===0)E0.push(T0)}}k0=_6.triangulateShape(a,E0)}let G0=k0.length,q0=F+D;for(let a=0;a<U0;a++){let E0=E?Z0(S[a],w0[a],q0):S[a];if(!I)$0(E0.x,E0.y,0);else P.copy(C.normals[0]).multiplyScalar(E0.x),A.copy(C.binormals[0]).multiplyScalar(E0.y),M.copy(V[0]).add(P).add(A),$0(M.x,M.y,M.z)}for(let a=1;a<=U;a++)for(let E0=0;E0<U0;E0++){let y=E?Z0(S[E0],w0[E0],q0):S[E0];if(!I)$0(y.x,y.y,G/U*a);else P.copy(C.normals[a]).multiplyScalar(y.x),A.copy(C.binormals[a]).multiplyScalar(y.y),M.copy(V[a]).add(P).add(A),$0(M.x,M.y,M.z)}for(let a=L-1;a>=0;a--){let E0=a/L,y=N*Math.cos(E0*Math.PI/2),w=F*Math.sin(E0*Math.PI/2)+D;for(let g=0,o=d.length;g<o;g++){let Y0=Z0(d[g],W0[g],w);$0(Y0.x,Y0.y,G+y)}for(let g=0,o=f.length;g<o;g++){let Y0=f[g];O0=Q0[g];for(let N0=0,L0=Y0.length;N0<L0;N0++){let T0=Z0(Y0[N0],O0[N0],w);if(!I)$0(T0.x,T0.y,G+y);else $0(T0.x,T0.y+V[U-1].y,V[U-1].x+y)}}}b0(),x0();function b0(){let a=$.length/3;if(E){let E0=0,y=U0*E0;for(let w=0;w<G0;w++){let g=k0[w];Z8(g[2]+y,g[1]+y,g[0]+y)}E0=U+L*2,y=U0*E0;for(let w=0;w<G0;w++){let g=k0[w];Z8(g[0]+y,g[1]+y,g[2]+y)}}else{for(let E0=0;E0<G0;E0++){let y=k0[E0];Z8(y[2],y[1],y[0])}for(let E0=0;E0<G0;E0++){let y=k0[E0];Z8(y[0]+U0*U,y[1]+U0*U,y[2]+U0*U)}}Z.addGroup(a,$.length/3-a,0)}function x0(){let a=$.length/3,E0=0;c0(d,E0),E0+=d.length;for(let y=0,w=f.length;y<w;y++){let g=f[y];c0(g,E0),E0+=g.length}Z.addGroup(a,$.length/3-a,1)}function c0(a,E0){let y=a.length;while(--y>=0){let w=y,g=y-1;if(g<0)g=a.length-1;for(let o=0,Y0=U+L*2;o<Y0;o++){let N0=U0*o,L0=U0*(o+1),T0=E0+w+N0,T=E0+g+N0,J8=E0+g+L0,l0=E0+w+L0;_0(T0,T,J8,l0)}}}function $0(a,E0,y){X.push(a),X.push(E0),X.push(y)}function Z8(a,E0,y){s(a),s(E0),s(y);let w=$.length/3,g=q.generateTopUV(Z,$,w-3,w-2,w-1);I0(g[0]),I0(g[1]),I0(g[2])}function _0(a,E0,y,w){s(a),s(E0),s(w),s(E0),s(y),s(w);let g=$.length/3,o=q.generateSideWallUV(Z,$,g-6,g-3,g-2,g-1);I0(o[0]),I0(o[1]),I0(o[3]),I0(o[1]),I0(o[2]),I0(o[3])}function s(a){$.push(X[a*3+0]),$.push(X[a*3+1]),$.push(X[a*3+2])}function I0(a){K.push(a.x),K.push(a.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,Z=this.parameters.options;return D5(Q,Z,J)}static fromJSON(J,Q){let Z=[];for(let K=0,Y=J.shapes.length;K<Y;K++){let W=Q[J.shapes[K]];Z.push(W)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new LZ[$.type]().fromJSON($);return new D6(Z,J.options)}}var O5={generateTopUV:function(J,Q,Z,$,K){let Y=Q[Z*3],W=Q[Z*3+1],X=Q[$*3],H=Q[$*3+1],U=Q[K*3],G=Q[K*3+1];return[new F0(Y,W),new F0(X,H),new F0(U,G)]},generateSideWallUV:function(J,Q,Z,$,K,Y){let W=Q[Z*3],X=Q[Z*3+1],H=Q[Z*3+2],U=Q[$*3],G=Q[$*3+1],E=Q[$*3+2],N=Q[K*3],F=Q[K*3+1],D=Q[K*3+2],L=Q[Y*3],O=Q[Y*3+1],q=Q[Y*3+2];if(Math.abs(X-G)<Math.abs(W-U))return[new F0(W,1-H),new F0(U,1-E),new F0(N,1-D),new F0(L,1-q)];else return[new F0(X,1-H),new F0(G,1-E),new F0(F,1-D),new F0(O,1-q)]}};function D5(J,Q,Z){if(Z.shapes=[],Array.isArray(J))for(let $=0,K=J.length;$<K;$++){let Y=J[$];Z.shapes.push(Y.uuid)}else Z.shapes.push(J.uuid);if(Z.options=Object.assign({},Q),Q.extrudePath!==void 0)Z.options.extrudePath=Q.extrudePath.toJSON();return Z}class Q6 extends p8{constructor(J=[new F0(0,-0.5),new F0(0.5,0),new F0(0,0.5)],Q=12,Z=0,$=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:Z,phiLength:$},Q=Math.floor(Q),$=D8($,0,Math.PI*2);let K=[],Y=[],W=[],X=[],H=[],U=1/Q,G=new u,E=new F0,N=new u,F=new u,D=new u,L=0,O=0;for(let q=0;q<=J.length-1;q++)switch(q){case 0:L=J[q+1].x-J[q].x,O=J[q+1].y-J[q].y,N.x=O*1,N.y=-L,N.z=O*0,D.copy(N),N.normalize(),X.push(N.x,N.y,N.z);break;case J.length-1:D.normalize(),X.push(D.x,D.y,D.z);break;default:L=J[q+1].x-J[q].x,O=J[q+1].y-J[q].y,N.x=O*1,N.y=-L,N.z=O*0,F.copy(N),N.x+=D.x,N.y+=D.y,N.z+=D.z,N.normalize(),X.push(N.x,N.y,N.z),D.copy(F)}for(let q=0;q<=Q;q++){let V=Z+q*U*$,I=Math.sin(V),C=Math.cos(V);for(let A=0;A<=J.length-1;A++){G.x=J[A].x*I,G.y=J[A].y,G.z=J[A].x*C,Y.push(G.x,G.y,G.z),E.x=q/Q,E.y=A/(J.length-1),W.push(E.x,E.y);let P=X[3*A+0]*I,M=X[3*A+1],B=X[3*A+0]*C;H.push(P,M,B)}}for(let q=0;q<Q;q++)for(let V=0;V<J.length-1;V++){let I=V+q*J.length,C=I,A=I+J.length,P=I+J.length+1,M=I+1;K.push(C,A,M),K.push(P,M,A)}this.setIndex(K),this.setAttribute("position",new q8(Y,3)),this.setAttribute("uv",new q8(W,2)),this.setAttribute("normal",new q8(H,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Q6(J.points,J.segments,J.phiStart,J.phiLength)}}class JJ extends p8{constructor(J=1,Q=1,Z=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:$};let K=J/2,Y=Q/2,W=Math.floor(Z),X=Math.floor($),H=W+1,U=X+1,G=J/W,E=Q/X,N=[],F=[],D=[],L=[];for(let O=0;O<U;O++){let q=O*E-Y;for(let V=0;V<H;V++){let I=V*G-K;F.push(I,-q,0),D.push(0,0,1),L.push(V/W),L.push(1-O/X)}}for(let O=0;O<X;O++)for(let q=0;q<W;q++){let V=q+H*O,I=q+H*(O+1),C=q+1+H*(O+1),A=q+1+H*O;N.push(V,I,A),N.push(I,C,A)}this.setIndex(N),this.setAttribute("position",new q8(F,3)),this.setAttribute("normal",new q8(D,3)),this.setAttribute("uv",new q8(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new JJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class FQ extends p8{constructor(J=new cJ([new F0(0,0.5),new F0(-0.5,-0.5),new F0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let Z=[],$=[],K=[],Y=[],W=0,X=0;if(Array.isArray(J)===!1)H(J);else for(let U=0;U<J.length;U++)H(J[U]),this.addGroup(W,X,U),W+=X,X=0;this.setIndex(Z),this.setAttribute("position",new q8($,3)),this.setAttribute("normal",new q8(K,3)),this.setAttribute("uv",new q8(Y,2));function H(U){let G=$.length/3,E=U.extractPoints(Q),N=E.shape,F=E.holes;if(_6.isClockWise(N)===!1)N=N.reverse();for(let L=0,O=F.length;L<O;L++){let q=F[L];if(_6.isClockWise(q)===!0)F[L]=q.reverse()}let D=_6.triangulateShape(N,F);for(let L=0,O=F.length;L<O;L++){let q=F[L];N=N.concat(q)}for(let L=0,O=N.length;L<O;L++){let q=N[L];$.push(q.x,q.y,0),K.push(0,0,1),Y.push(q.x,q.y)}for(let L=0,O=D.length;L<O;L++){let q=D[L],V=q[0]+G,I=q[1]+G,C=q[2]+G;Z.push(V,I,C),X+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return q5(Q,J)}static fromJSON(J,Q){let Z=[];for(let $=0,K=J.shapes.length;$<K;$++){let Y=Q[J.shapes[$]];Z.push(Y)}return new FQ(Z,J.curveSegments)}}function q5(J,Q){if(Q.shapes=[],Array.isArray(J))for(let Z=0,$=J.length;Z<$;Z++){let K=J[Z];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class c8 extends p8{constructor(J=1,Q=32,Z=16,$=0,K=Math.PI*2,Y=0,W=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:Z,phiStart:$,phiLength:K,thetaStart:Y,thetaLength:W},Q=Math.max(3,Math.floor(Q)),Z=Math.max(2,Math.floor(Z));let X=Math.min(Y+W,Math.PI),H=0,U=[],G=new u,E=new u,N=[],F=[],D=[],L=[];for(let O=0;O<=Z;O++){let q=[],V=O/Z,I=Y+V*W,C=J*Math.cos(I),A=Math.sqrt(J*J-C*C),P=0;if(O===0&&Y===0)P=0.5/Q;else if(O===Z&&X===Math.PI)P=-0.5/Q;for(let M=0;M<=Q;M++){let B=M/Q,S=$+B*K;G.x=-A*Math.cos(S),G.y=C,G.z=A*Math.sin(S),F.push(G.x,G.y,G.z),E.copy(G).normalize(),D.push(E.x,E.y,E.z),L.push(B+P,1-V),q.push(H++)}U.push(q)}for(let O=0;O<Z;O++)for(let q=0;q<Q;q++){let V=U[O][q+1],I=U[O][q],C=U[O+1][q],A=U[O+1][q+1];if(O!==0||Y>0)N.push(V,I,A);if(O!==Z-1||X<Math.PI)N.push(I,C,A)}this.setIndex(N),this.setAttribute("position",new q8(F,3)),this.setAttribute("normal",new q8(D,3)),this.setAttribute("uv",new q8(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new c8(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class WJ extends p8{constructor(J=1,Q=0.4,Z=12,$=48,K=Math.PI*2,Y=0,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:Z,tubularSegments:$,arc:K,thetaStart:Y,thetaLength:W},Z=Math.floor(Z),$=Math.floor($);let X=[],H=[],U=[],G=[],E=new u,N=new u,F=new u;for(let D=0;D<=Z;D++){let L=Y+D/Z*W;for(let O=0;O<=$;O++){let q=O/$*K;N.x=(J+Q*Math.cos(L))*Math.cos(q),N.y=(J+Q*Math.cos(L))*Math.sin(q),N.z=Q*Math.sin(L),H.push(N.x,N.y,N.z),E.x=J*Math.cos(q),E.y=J*Math.sin(q),F.subVectors(N,E).normalize(),U.push(F.x,F.y,F.z),G.push(O/$),G.push(D/Z)}}for(let D=1;D<=Z;D++)for(let L=1;L<=$;L++){let O=($+1)*D+L-1,q=($+1)*(D-1)+L-1,V=($+1)*(D-1)+L,I=($+1)*D+L;X.push(O,q,I),X.push(q,V,I)}this.setIndex(X),this.setAttribute("position",new q8(H,3)),this.setAttribute("normal",new q8(U,3)),this.setAttribute("uv",new q8(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new WJ(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class OQ extends p8{constructor(J=new X9(new u(-1,-1,0),new u(-1,1,0),new u(1,1,0)),Q=64,Z=1,$=8,K=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:Z,radialSegments:$,closed:K};let Y=J.computeFrenetFrames(Q,K);this.tangents=Y.tangents,this.normals=Y.normals,this.binormals=Y.binormals;let W=new u,X=new u,H=new F0,U=new u,G=[],E=[],N=[],F=[];D(),this.setIndex(F),this.setAttribute("position",new q8(G,3)),this.setAttribute("normal",new q8(E,3)),this.setAttribute("uv",new q8(N,2));function D(){for(let V=0;V<Q;V++)L(V);L(K===!1?Q:0),q(),O()}function L(V){U=J.getPointAt(V/Q,U);let I=Y.normals[V],C=Y.binormals[V];for(let A=0;A<=$;A++){let P=A/$*Math.PI*2,M=Math.sin(P),B=-Math.cos(P);X.x=B*I.x+M*C.x,X.y=B*I.y+M*C.y,X.z=B*I.z+M*C.z,X.normalize(),E.push(X.x,X.y,X.z),W.x=U.x+Z*X.x,W.y=U.y+Z*X.y,W.z=U.z+Z*X.z,G.push(W.x,W.y,W.z)}}function O(){for(let V=1;V<=Q;V++)for(let I=1;I<=$;I++){let C=($+1)*(V-1)+(I-1),A=($+1)*V+(I-1),P=($+1)*V+I,M=($+1)*(V-1)+I;F.push(C,A,M),F.push(A,P,M)}}function q(){for(let V=0;V<=Q;V++)for(let I=0;I<=$;I++)H.x=V/Q,H.y=I/$,N.push(H.x,H.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this.tangents=J.tangents,this.normals=J.normals,this.binormals=J.binormals,this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new OQ(new LZ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function y9(J){let Q={};for(let Z in J){Q[Z]={};for(let $ in J[Z]){let K=J[Z][$];if(tW(K))if(K.isRenderTargetTexture)Y8("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][$]=null;else Q[Z][$]=K.clone();else if(Array.isArray(K))if(tW(K[0])){let Y=[];for(let W=0,X=K.length;W<X;W++)Y[W]=K[W].clone();Q[Z][$]=Y}else Q[Z][$]=K.slice();else Q[Z][$]=K}}return Q}function TJ(J){let Q={};for(let Z=0;Z<J.length;Z++){let $=y9(J[Z]);for(let K in $)Q[K]=$[K]}return Q}function tW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function M5(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function DY(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return I8.workingColorSpace}var f9={clone:y9,merge:TJ},R5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class QJ extends W9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R5,this.fragmentShader=L5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=y9(J.uniforms),this.uniformsGroups=M5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let $ in this.uniforms){let Y=this.uniforms[$].value;if(Y&&Y.isTexture)Q.uniforms[$]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Q.uniforms[$]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Q.uniforms[$]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Q.uniforms[$]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Q.uniforms[$]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Q.uniforms[$]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Q.uniforms[$]={type:"m4",value:Y.toArray()};else Q.uniforms[$]={value:Y}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let $ in this.extensions)if(this.extensions[$]===!0)Z[$]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let Z in J.uniforms){let $=J.uniforms[Z];switch(this.uniforms[Z]={},$.type){case"t":this.uniforms[Z].value=Q[$.value]||null;break;case"c":this.uniforms[Z].value=new u0().setHex($.value);break;case"v2":this.uniforms[Z].value=new F0().fromArray($.value);break;case"v3":this.uniforms[Z].value=new u().fromArray($.value);break;case"v4":this.uniforms[Z].value=new f8().fromArray($.value);break;case"m3":this.uniforms[Z].value=new E8().fromArray($.value);break;case"m4":this.uniforms[Z].value=new w8().fromArray($.value);break;default:this.uniforms[Z].value=$.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let Z in J.extensions)this.extensions[Z]=J.extensions[Z];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class qY extends QJ{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class MY extends W9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new u0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new u0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new N6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class Z6 extends MY{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new F0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new u0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new u0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new u0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return D8(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return rJ('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){rJ('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class RY extends W9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class LY extends W9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function X7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function OZ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class b9{constructor(J,Q,Z,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,$=Q[Z],K=Q[Z-1];Z:{J:{let Y;Q:{$:if(!(J<$)){for(let W=Z+2;;){if($===void 0){if(J<K)break $;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===W)break;if(K=$,$=Q[++Z],J<$)break J}Y=Q.length;break Q}if(!(J>=K)){let W=Q[1];if(J<W)Z=2,K=W;for(let X=Z-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===X)break;if($=K,K=Q[--Z-1],J>=K)break J}Y=Z,Z=0;break Q}break Z}while(Z<Y){let W=Z+Y>>>1;if(J<Q[W])Y=W;else Z=W+1}if($=Q[Z],K=Q[Z-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,K,$)}return this.interpolate_(Z,K,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,$=this.valueSize,K=J*$;for(let Y=0;Y!==$;++Y)Q[Y]=Z[K+Y];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class BY extends b9{constructor(J,Q,Z,$){super(J,Q,Z,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let $=this.parameterPositions,K=J-2,Y=J+1,W=$[K],X=$[Y];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,W=2*Q-Z;break;case 2402:K=$.length-2,W=Q+$[K]-$[K+1];break;default:K=J,W=Z}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,X=2*Z-Q;break;case 2402:Y=1,X=Z+$[1]-$[0];break;default:Y=J-1,X=Q}let H=(Z-Q)*0.5,U=this.valueSize;this._weightPrev=H/(Q-W),this._weightNext=H/(X-Z),this._offsetPrev=K*U,this._offsetNext=Y*U}interpolate_(J,Q,Z,$){let K=this.resultBuffer,Y=this.sampleValues,W=this.valueSize,X=J*W,H=X-W,U=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,N=this._weightNext,F=(Z-Q)/($-Q),D=F*F,L=D*F,O=-E*L+2*E*D-E*F,q=(1+E)*L+(-1.5-2*E)*D+(-0.5+E)*F+1,V=(-1-N)*L+(1.5+N)*D+0.5*F,I=N*L-N*D;for(let C=0;C!==W;++C)K[C]=O*Y[U+C]+q*Y[H+C]+V*Y[X+C]+I*Y[G+C];return K}}class IY extends b9{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J,Q,Z,$){let K=this.resultBuffer,Y=this.sampleValues,W=this.valueSize,X=J*W,H=X-W,U=(Z-Q)/($-Q),G=1-U;for(let E=0;E!==W;++E)K[E]=Y[H+E]*G+Y[X+E]*U;return K}}class _Y extends b9{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class zY extends b9{interpolate_(J,Q,Z,$){let K=this.resultBuffer,Y=this.sampleValues,W=this.valueSize,X=J*W,H=X-W,U=this.inTangents,G=this.outTangents;if(!U||!G){let F=(Z-Q)/($-Q),D=1-F;for(let L=0;L!==W;++L)K[L]=Y[H+L]*D+Y[X+L]*F;return K}let E=W*2,N=J-1;for(let F=0;F!==W;++F){let D=Y[H+F],L=Y[X+F],O=N*E+F*2,q=G[O],V=G[O+1],I=J*E+F*2,C=U[I],A=U[I+1],P=I5(Z,Q,q,C,$);K[F]=NH(P,D,V,A,L)}return K}}function NH(J,Q,Z,$,K){let Y=1-J;return Y*Y*Y*Q+3*Y*Y*J*Z+3*Y*J*J*$+J*J*J*K}function B5(J,Q,Z,$,K){let Y=1-J;return 3*Y*Y*(Z-Q)+6*Y*J*($-Z)+3*J*J*(K-$)}function I5(J,Q,Z,$,K){let Y=(J-Q)/(K-Q);for(let W=0;W<8;W++){let X=NH(Y,Q,Z,$,K)-J;if(Math.abs(X)<0.0000000001)break;let H=B5(Y,Q,Z,$,K);if(Math.abs(H)<0.0000000001)break;Y=Math.max(0,Math.min(1,Y-X/H))}return Y}class $6{constructor(J,Q,Z,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=X7(Q,this.TimeBufferType),this.values=X7(Z,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:X7(J.times,Array),values:X7(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Z.interpolation=$;if(OZ(J.settings))Z.settings={inTangents:X7(J.settings.inTangents,Array),outTangents:X7(J.settings.outTangents,Array)}}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new _Y(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new IY(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new BY(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new zY(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return Y8("KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,$=Q.length;Z!==$;++Z)Q[Z]+=J;if(OZ(this.settings))eW(this.settings.inTangents,J),eW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,$=Q.length;Z!==$;++Z)Q[Z]*=J;if(OZ(this.settings))JX(this.settings.inTangents,J),JX(this.settings.outTangents,J)}return this}trim(J,Q){let Z=this.times,$=Z.length,K=0,Y=$-1;while(K!==$&&Z[K]<J)++K;while(Y!==-1&&Z[Y]>Q)--Y;if(++Y,K!==0||Y!==$){if(K>=Y)Y=Math.max(Y,1),K=Y-1;let W=this.getValueSize();this.times=Z.slice(K,Y),this.values=this.values.slice(K*W,Y*W)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)K8("KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,$=this.values,K=Z.length;if(K===0)K8("KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let W=0;W!==K;W++){let X=Z[W];if(typeof X==="number"&&isNaN(X)){K8("KeyframeTrack: Time is not a valid number.",this,W,X),J=!1;break}if(Y!==null&&Y>X){K8("KeyframeTrack: Out of order keys.",this,W,X,Y),J=!1;break}Y=X}if($!==void 0){if(HG($))for(let W=0,X=$.length;W!==X;++W){let H=$[W];if(isNaN(H)){K8("KeyframeTrack: Value is not a valid number.",this,W,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),$=this.getInterpolation()===2302,K=J.length-1,Y=1;for(let W=1;W<K;++W){let X=!1,H=J[W],U=J[W+1];if(H!==U&&(W!==1||H!==J[0]))if(!$){let G=W*Z,E=G-Z,N=G+Z;for(let F=0;F!==Z;++F){let D=Q[G+F];if(D!==Q[E+F]||D!==Q[N+F]){X=!0;break}}}else X=!0;if(X){if(W!==Y){J[Y]=J[W];let G=W*Z,E=Y*Z;for(let N=0;N!==Z;++N)Q[E+N]=Q[G+N]}++Y}}if(K>0){J[Y]=J[K];for(let W=K*Z,X=Y*Z,H=0;H!==Z;++H)Q[X+H]=Q[W+H];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Q.slice(0,Y*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),$=new this.constructor(this.name,J,Q);if($.createInterpolant=this.createInterpolant,OZ(this.settings))$.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return $}}function eW(J,Q){for(let Z=0,$=J.length;Z!==$;Z+=2)J[Z]+=Q}function JX(J,Q){for(let Z=0,$=J.length;Z!==$;Z+=2)J[Z]*=Q}$6.prototype.ValueTypeName="";$6.prototype.TimeBufferType=Float32Array;$6.prototype.ValueBufferType=Float32Array;$6.prototype.DefaultInterpolation=2301;class h9 extends $6{constructor(J,Q,Z){super(J,Q,Z)}}h9.prototype.ValueTypeName="bool";h9.prototype.ValueBufferType=Array;h9.prototype.DefaultInterpolation=2300;h9.prototype.InterpolantFactoryMethodLinear=void 0;h9.prototype.InterpolantFactoryMethodSmooth=void 0;class CY extends $6{constructor(J,Q,Z,$){super(J,Q,Z,$)}}CY.prototype.ValueTypeName="color";class VY extends $6{constructor(J,Q,Z,$){super(J,Q,Z,$)}}VY.prototype.ValueTypeName="number";class AY extends b9{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J,Q,Z,$){let K=this.resultBuffer,Y=this.sampleValues,W=this.valueSize,X=(Z-Q)/($-Q),H=J*W;for(let U=H+W;H!==U;H+=4)O6.slerpFlat(K,0,Y,H-W,Y,H,X);return K}}class lZ extends $6{constructor(J,Q,Z,$){super(J,Q,Z,$)}InterpolantFactoryMethodLinear(J){return new AY(this.times,this.values,this.getValueSize(),J)}}lZ.prototype.ValueTypeName="quaternion";lZ.prototype.InterpolantFactoryMethodSmooth=void 0;class x9 extends $6{constructor(J,Q,Z){super(J,Q,Z)}}x9.prototype.ValueTypeName="string";x9.prototype.ValueBufferType=Array;x9.prototype.DefaultInterpolation=2300;x9.prototype.InterpolantFactoryMethodLinear=void 0;x9.prototype.InterpolantFactoryMethodSmooth=void 0;class PY extends $6{constructor(J,Q,Z,$){super(J,Q,Z,$)}}PY.prototype.ValueTypeName="vector";class kY{constructor(J,Q,Z){let $=this,K=!1,Y=0,W=0,X=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this._abortController=null,this.itemStart=function(U){if(W++,K===!1){if($.onStart!==void 0)$.onStart(U,Y,W)}K=!0},this.itemEnd=function(U){if(Y++,$.onProgress!==void 0)$.onProgress(U,Y,W);if(Y===W){if(K=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(U){if($.onError!==void 0)$.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),X)return X(U);return U},this.setURLModifier=function(U){return X=U,this},this.addHandler=function(U,G){return H.push(U,G),this},this.removeHandler=function(U){let G=H.indexOf(U);if(G!==-1)H.splice(G,2);return this},this.getHandler=function(U){for(let G=0,E=H.length;G<E;G+=2){let N=H[G],F=H[G+1];if(N.global)N.lastIndex=0;if(N.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var FH=new kY;class TY{constructor(J){if(this.manager=J!==void 0?J:FH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let Z=this;return new Promise(function($,K){Z.load(J,$,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}TY.DEFAULT_MATERIAL_NAME="__DEFAULT";class DQ extends fJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new u0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class uZ extends DQ{constructor(J,Q,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new u0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var t$=new w8,QX=new u,ZX=new u;class dZ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new w8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new z9,this._frameExtents=new F0(1,1),this._viewportCount=1,this._viewports=[new f8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;QX.setFromMatrixPosition(J.matrixWorld),Q.position.copy(QX),ZX.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(ZX),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,Z,$){t$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.setFromProjectionMatrix(t$,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,Y=$?$.z/K.x:1,W=$?$.w/K.y:1,X=$?$.x/K.x:0,H=$?$.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*Y,0,0,0.5*Y+X,0,0.5*W,0,0.5*W+H,0,0,1,0,0,0,0,1);else Q.set(0.5*Y,0,0,0.5*Y+X,0,0.5*W,0,0.5*W+H,0,0,0.5,0.5,0,0,0,1);Q.multiply(t$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var DZ=new u,qZ=new O6,B6=new u;class cZ extends fJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new w8,this.projectionMatrix=new w8,this.projectionMatrixInverse=new w8,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(DZ,qZ,B6),B6.x===1&&B6.y===1&&B6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(DZ,qZ,B6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,Z=!1){let $=super.updateWorldMatrix(J,Q,Z);if(this.matrixWorld.decompose(DZ,qZ,B6),B6.x===1&&B6.y===1&&B6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(DZ,qZ,B6.set(1,1,1)).invert();return $}clone(){return new this.constructor().copy(this)}}var J9=new u,$X=new F0,KX=new F0;class yJ extends cZ{constructor(J=50,Q=1,Z=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=$,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=N7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(c7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return N7*2*Math.atan(Math.tan(c7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){J9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(J9.x,J9.y).multiplyScalar(-J/J9.z),J9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(J9.x,J9.y).multiplyScalar(-J/J9.z)}getViewSize(J,Q){return this.getViewBounds(J,$X,KX),Q.subVectors(KX,$X)}setViewOffset(J,Q,Z,$,K,Y){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=$,this.view.width=K,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(c7*0.5*this.fov)/this.zoom,Z=2*Q,$=this.aspect*Z,K=-0.5*$,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:H}=Y;K+=Y.offsetX*$/X,Q-=Y.offsetY*Z/H,$*=Y.width/X,Z*=Y.height/H}let W=this.filmOffset;if(W!==0)K+=J*W/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+$,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class OH extends dZ{constructor(){super(new yJ(90,1,0.5,500));this.isPointLightShadow=!0}}class g9 extends DQ{constructor(J,Q,Z=0,$=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=Z,this.decay=$,this.shadow=new OH}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class L7 extends cZ{constructor(J=-1,Q=1,Z=1,$=-1,K=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=$,this.near=K,this.far=Y,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,$,K,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=$,this.view.width=K,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,$=(this.top+this.bottom)/2,K=Z-J,Y=Z+J,W=$+Q,X=$-Q;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=H*this.view.offsetX,Y=K+H*this.view.width,W-=U*this.view.offsetY,X=W-U*this.view.height}this.projectionMatrix.makeOrthographic(K,Y,W,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class DH extends dZ{constructor(){super(new L7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class qQ extends DQ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fJ.DEFAULT_UP),this.updateMatrix(),this.target=new fJ,this.shadow=new DH}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var H7=-90,U7=1;class MQ extends fJ{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new yJ(H7,U7,J,Q);$.layers=this.layers,this.add($);let K=new yJ(H7,U7,J,Q);K.layers=this.layers,this.add(K);let Y=new yJ(H7,U7,J,Q);Y.layers=this.layers,this.add(Y);let W=new yJ(H7,U7,J,Q);W.layers=this.layers,this.add(W);let X=new yJ(H7,U7,J,Q);X.layers=this.layers,this.add(X);let H=new yJ(H7,U7,J,Q);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,$,K,Y,W,X]=Q;for(let H of Q)this.remove(H);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Q)this.add(H),H.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,Y,W,X,H,U]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let D=Z.texture.mipmapsAutoUpdate;Z.texture.mipmapsAutoUpdate=!1;let L=!1;if(J.isWebGLRenderer===!0)L=J.state.buffers.depth.getReversed();else L=J.reversedDepthBuffer;if(J.setRenderTarget(Z,0,$),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget(Z,1,$),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget(Z,2,$),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget(Z,3,$),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget(Z,4,$),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),Z.texture.mipmapsAutoUpdate=D,J.setRenderTarget(Z,5,$),L&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(G,E,N),J.xr.enabled=F,Z.texture.needsPMREMUpdate=!0}}class wY extends yJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}class nZ{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(J){if(this._document=J,J.hidden!==void 0)this._pageVisibilityHandler=_5.bind(this),J.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(J){return this._timescale=J,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(J){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(J!==void 0?J:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function _5(){if(this._document.hidden===!1)this.reset()}var SY="\\[\\]\\.:\\/",z5=new RegExp("["+SY+"]","g"),jY="[^"+SY+"]",C5="[^"+SY.replace("\\.","")+"]",V5=/((?:WC+[\/:])*)/.source.replace("WC",jY),A5=/(WCOD+)?/.source.replace("WCOD",C5),P5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jY),k5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jY),T5=new RegExp("^"+V5+A5+P5+k5+"$"),w5=["material","materials","bones","map"],MZ=["__proto__","constructor","prototype"];class qH{constructor(J,Q,Z){let $=Z||v8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,$)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,$=this._bindings[Z];if($!==void 0)$.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let $=this._targetGroup.nCachedObjects_,K=Z.length;$!==K;++$)Z[$].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class v8{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||v8.parseTrackName(Q),this.node=v8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new v8(J,Q,Z);else return new v8.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(z5,"")}static parseTrackName(J){let Q=T5.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},$=Z.nodeName&&Z.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let K=Z.nodeName.substring($+1);if(w5.indexOf(K)!==-1)Z.nodeName=Z.nodeName.substring(0,$),Z.objectName=K}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function(K){for(let Y=0;Y<K.length;Y++){let W=K[Y];if(W.name===Q||W.uuid===Q)return W;let X=Z(W.children);if(X)return X}return null},$=Z(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let $=0,K=Z.length;$!==K;++$)J[Q++]=Z[$]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let $=0,K=Z.length;$!==K;++$)Z[$]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let $=0,K=Z.length;$!==K;++$)Z[$]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let $=0,K=Z.length;$!==K;++$)Z[$]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,$=Q.propertyName,K=Q.propertyIndex;if(!J)J=v8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){Y8("PropertyBinding: No target node found for track: "+this.path+".");return}if(MZ.includes(Z)||MZ.includes(Q.objectIndex)||MZ.includes($)||MZ.includes(K)){K8("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(Z){let H=Q.objectIndex;switch(Z){case"materials":if(!J.material){K8("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){K8("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){K8("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===H){H=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){K8("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){K8("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){K8("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(H!==void 0){if(J[H]===void 0){K8("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let Y=J[$];if(Y===void 0){let H=Q.nodeName;K8("PropertyBinding: Trying to update property for track: "+H+"."+$+" but it wasn't found.",J);return}let W=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)W=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)W=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(K!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){K8("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){K8("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(Y[K]===void 0){K8("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}X=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=K}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))X=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=$;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}v8.Composite=qH;v8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};v8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};v8.prototype.GetterByBindingType=[v8.prototype._getValue_direct,v8.prototype._getValue_array,v8.prototype._getValue_arrayElement,v8.prototype._getValue_toArray];v8.prototype.SetterByBindingTypeAndVersioning=[[v8.prototype._setValue_direct,v8.prototype._setValue_direct_setNeedsUpdate,v8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[v8.prototype._setValue_array,v8.prototype._setValue_array_setNeedsUpdate,v8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[v8.prototype._setValue_arrayElement,v8.prototype._setValue_arrayElement_setNeedsUpdate,v8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[v8.prototype._setValue_fromArray,v8.prototype._setValue_fromArray_setNeedsUpdate,v8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UD=new Float32Array(1);class MH{static{this.prototype.isMatrix2=!0}constructor(J,Q,Z,$){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,Z,$)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let Z=0;Z<4;Z++)this.elements[Z]=J[Z+Q];return this}set(J,Q,Z,$){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=Z,K[3]=$,this}}function vY(J,Q,Z,$){let K=S5($);switch(Z){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function S5(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Y8("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function gH(){let J=null,Q=!1,Z=null,$=null;function K(Y,W){$=J.requestAnimationFrame(K),Z(Y,W)}return{start:function(){if(Q===!0)return;if(Z===null)return;if(J===null)return;$=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame($);Q=!1},setAnimationLoop:function(Y){Z=Y},setContext:function(Y){J=Y}}}function j5(J){let Q=new WeakMap;function Z(H,U){let{array:G,usage:E}=H,N=G.byteLength,F=J.createBuffer();J.bindBuffer(U,F),J.bufferData(U,G,E),H.onUploadCallback();let D;if(G instanceof Float32Array)D=J.FLOAT;else if(typeof Float16Array<"u"&&G instanceof Float16Array)D=J.HALF_FLOAT;else if(G instanceof Uint16Array)D=J.UNSIGNED_SHORT;else if(G instanceof Int16Array)D=J.SHORT;else if(G instanceof Uint32Array)D=J.UNSIGNED_INT;else if(G instanceof Int32Array)D=J.INT;else if(G instanceof Int8Array)D=J.BYTE;else if(G instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:F,type:D,bytesPerElement:G.BYTES_PER_ELEMENT,version:H.version,size:N}}function $(H,U,G){let{array:E,updateRanges:N}=U;if(J.bindBuffer(G,H),N.length===0)J.bufferSubData(G,0,E);else{N.sort(K);let F=0;for(let D=1;D<N.length;D++){let L=N[F],O=N[D];if(O.start<=L.start+L.count+1)L.count=Math.max(L.count,O.start+O.count-L.start);else++F,N[F]=O}N.length=F+1;for(let D=0,L=N.length;D<L;D++){let O=N[D];J.bufferSubData(G,O.start*E.BYTES_PER_ELEMENT,E,O.start,O.count)}U.clearUpdateRanges()}U.onUploadCallback()}function K(H,U){return H.start-U.start}function Y(H){if(H.isInterleavedBufferAttribute)H=H.data;return Q.get(H)}function W(H){if(H.isInterleavedBufferAttribute)H=H.data;let U=Q.get(H);if(U)J.deleteBuffer(U.buffer),Q.delete(H)}function X(H,U){if(H.isInterleavedBufferAttribute)H=H.data;if(H.isGLBufferAttribute){let E=Q.get(H);if(!E||E.version<H.version)Q.set(H,{buffer:H.buffer,type:H.type,bytesPerElement:H.elementSize,version:H.version});return}let G=Q.get(H);if(G===void 0)Q.set(H,Z(H,U));else if(G.version<H.version){if(G.size!==H.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(G.buffer,H,U),G.version=H.version}}return{get:Y,remove:W,update:X}}var v5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y5=`#ifdef USE_ALPHAHASH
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
#endif`,b5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g5=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,p5=`#ifdef USE_AOMAP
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,l5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n5=`#ifdef USE_IRIDESCENCE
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
#endif`,s5=`#ifdef USE_BUMPMAP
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
#endif`,i5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,JE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,QE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ZE=`#define PI 3.141592653589793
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
} // validated`,$E=`vec3 transformedNormal = objectNormal;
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
#endif`,KE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,WE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,HE="gl_FragColor = linearToOutputTexel( gl_FragColor );",UE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GE=`#ifdef USE_ENVMAP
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
#endif`,EE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,NE=`#ifdef USE_ENVMAP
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
#endif`,FE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,OE=`#ifdef USE_ENVMAP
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
#endif`,DE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ME=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,BE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_E=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,CE=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,VE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,TE=`PhysicalMaterial material;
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
#endif`,wE=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,SE=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,vE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,fE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lE=`#if defined( USE_POINTS_UV )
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
#endif`,uE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nE=`#if defined( USE_MORPHCOLORS )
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
#endif`,sE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iE=`#ifdef USE_MORPHTARGETS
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
#endif`,oE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,QN=`#ifdef USE_NORMALMAP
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
#endif`,ZN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$N=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,WN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,UN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ON=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,DN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,MN=`float getShadowMask() {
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
}`,RN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LN=`#ifdef USE_SKINNING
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
#endif`,BN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,IN=`#ifdef USE_SKINNING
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
#endif`,_N=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,VN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AN=`#ifdef USE_TRANSMISSION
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
#endif`,PN=`#ifdef USE_TRANSMISSION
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
#endif`,kN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vN=`uniform sampler2D t2D;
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
}`,yN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fN=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xN=`#include <common>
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
}`,gN=`#if DEPTH_PACKING == 3200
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
}`,pN=`#define DISTANCE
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
}`,mN=`#define DISTANCE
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
}`,lN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dN=`uniform float scale;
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
}`,cN=`uniform vec3 diffuse;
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
}`,nN=`#include <common>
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
}`,sN=`uniform vec3 diffuse;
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
}`,iN=`#define LAMBERT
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
}`,oN=`#define LAMBERT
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
}`,aN=`#define MATCAP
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
}`,rN=`#define MATCAP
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
}`,tN=`#define NORMAL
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
}`,eN=`#define NORMAL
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
}`,J1=`#define PHONG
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
}`,Q1=`#define PHONG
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
}`,Z1=`#define STANDARD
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
}`,$1=`#define STANDARD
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
}`,K1=`#define TOON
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
}`,Y1=`#define TOON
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
}`,W1=`uniform float size;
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
}`,X1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,U1=`uniform vec3 color;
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
}`,G1=`uniform float rotation;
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
}`,E1=`uniform vec3 diffuse;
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
}`,M8={alphahash_fragment:v5,alphahash_pars_fragment:y5,alphamap_fragment:f5,alphamap_pars_fragment:b5,alphatest_fragment:h5,alphatest_pars_fragment:x5,aomap_fragment:g5,aomap_pars_fragment:p5,batching_pars_vertex:m5,batching_vertex:l5,begin_vertex:u5,beginnormal_vertex:d5,bsdfs:c5,iridescence_fragment:n5,bumpmap_pars_fragment:s5,clipping_planes_fragment:i5,clipping_planes_pars_fragment:o5,clipping_planes_pars_vertex:a5,clipping_planes_vertex:r5,color_fragment:t5,color_pars_fragment:e5,color_pars_vertex:JE,color_vertex:QE,common:ZE,defaultnormal_vertex:$E,displacementmap_pars_vertex:KE,displacementmap_vertex:YE,emissivemap_fragment:WE,emissivemap_pars_fragment:XE,colorspace_fragment:HE,colorspace_pars_fragment:UE,envmap_fragment:GE,envmap_common_pars_fragment:EE,envmap_pars_fragment:NE,envmap_pars_vertex:FE,envmap_physical_pars_fragment:CE,envmap_vertex:OE,fog_vertex:DE,fog_pars_vertex:qE,fog_fragment:ME,fog_pars_fragment:RE,gradientmap_pars_fragment:LE,lightmap_pars_fragment:BE,lights_lambert_fragment:IE,lights_lambert_pars_fragment:_E,lights_pars_begin:zE,lights_toon_fragment:VE,lights_toon_pars_fragment:AE,lights_phong_fragment:PE,lights_phong_pars_fragment:kE,lights_physical_fragment:TE,lights_physical_pars_fragment:wE,lights_fragment_begin:SE,lights_fragment_maps:jE,lights_fragment_end:vE,lightprobes_pars_fragment:yE,logdepthbuf_fragment:fE,logdepthbuf_pars_fragment:bE,logdepthbuf_pars_vertex:hE,logdepthbuf_vertex:xE,map_fragment:gE,map_pars_fragment:pE,map_particle_fragment:mE,map_particle_pars_fragment:lE,metalnessmap_fragment:uE,metalnessmap_pars_fragment:dE,morphinstance_vertex:cE,morphcolor_vertex:nE,morphnormal_vertex:sE,morphtarget_pars_vertex:iE,morphtarget_vertex:oE,normal_fragment_begin:aE,normal_fragment_maps:rE,normal_pars_fragment:tE,normal_pars_vertex:eE,normal_vertex:JN,normalmap_pars_fragment:QN,clearcoat_normal_fragment_begin:ZN,clearcoat_normal_fragment_maps:$N,clearcoat_pars_fragment:KN,iridescence_pars_fragment:YN,opaque_fragment:WN,packing:XN,premultiplied_alpha_fragment:HN,project_vertex:UN,dithering_fragment:GN,dithering_pars_fragment:EN,roughnessmap_fragment:NN,roughnessmap_pars_fragment:FN,shadowmap_pars_fragment:ON,shadowmap_pars_vertex:DN,shadowmap_vertex:qN,shadowmask_pars_fragment:MN,skinbase_vertex:RN,skinning_pars_vertex:LN,skinning_vertex:BN,skinnormal_vertex:IN,specularmap_fragment:_N,specularmap_pars_fragment:zN,tonemapping_fragment:CN,tonemapping_pars_fragment:VN,transmission_fragment:AN,transmission_pars_fragment:PN,uv_pars_fragment:kN,uv_pars_vertex:TN,uv_vertex:wN,worldpos_vertex:SN,background_vert:jN,background_frag:vN,backgroundCube_vert:yN,backgroundCube_frag:fN,cube_vert:bN,cube_frag:hN,depth_vert:xN,depth_frag:gN,distance_vert:pN,distance_frag:mN,equirect_vert:lN,equirect_frag:uN,linedashed_vert:dN,linedashed_frag:cN,meshbasic_vert:nN,meshbasic_frag:sN,meshlambert_vert:iN,meshlambert_frag:oN,meshmatcap_vert:aN,meshmatcap_frag:rN,meshnormal_vert:tN,meshnormal_frag:eN,meshphong_vert:J1,meshphong_frag:Q1,meshphysical_vert:Z1,meshphysical_frag:$1,meshtoon_vert:K1,meshtoon_frag:Y1,points_vert:W1,points_frag:X1,shadow_vert:H1,shadow_frag:U1,sprite_vert:G1,sprite_frag:E1};class aZ extends t8{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},$=[Z,Z,Z,Z,Z,Z];this.texture=new bZ($),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new EJ(5,5,5),K=new QJ({name:"CubemapFromEquirect",uniforms:y9(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:kJ,blending:h6});K.uniforms.tEquirect.value=Q;let Y=new e8($,K),W=Q.minFilter;if(Q.minFilter===q7)Q.minFilter=eJ;return new MQ(1,10,this).update(J,Y),Q.minFilter=W,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Q=!0,Z=!0,$=!0){let K=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Q,Z,$);J.setRenderTarget(K)}}class hY{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new MQ(1,10,null),this._boxMesh=new e8(new EJ(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let Z;if(J.mapping===A9||J.mapping===Z9){if(this._cubemapMaterial===null)this._cubemapMaterial=LH(this._name);Z=this._cubemapMaterial,Z.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=RH(this._name);Z=this._equirectMaterial}return Z.uniforms.envMap.value=J,this.render(Q,0,Z),Q}render(J,Q,Z){let $=this._boxMesh,K=this._cubeCamera;$.material=Z,K.renderTarget=J,K.activeMipmapLevel=Q;let Y=J.width>>Q;J.viewport.set(0,0,Y,Y),K.update(this._renderer,$),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=LH(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=RH(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function oZ(J,Q,Z){return new aZ(J,{minFilter:q7,generateMipmaps:Q,type:YJ,colorSpace:rK,depthBuffer:Z})}function I7(J,Q,Z){return new QJ({name:J,uniforms:Q,vertexShader:M8.cube_vert,fragmentShader:Z,side:kJ,blending:h6,depthTest:!1,depthWrite:!1})}function RH(J){return I7(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function LH(J){return I7(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N1=256,BH=256,F1=512;class pH{constructor(J){this._cubeMapGenerator=new hY(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,Z=null){let $=Q*9-1,K=($<0?Math.max($+1,0):Math.pow(2,$))/64,Y=Math.min(Math.max(YQ(6/K),16),N1),W=Math.min(2*Y,BH),X=2/W,H=2/Y,U=Math.max(Math.sqrt(Math.max(K*K-H*H/3-X*X/6,0)),0.25*H);if(Z!==null&&Z.width!==Y)Z.dispose(),Z=null;if(Z===null)Z=oZ(Y,!1,!1),Z.texture.minFilter=eJ;let G=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=O1();let E=this._blurMaterial.uniforms;return E.envMap.value=G.texture,E.falloff.value=-0.5/(U*U),E.level.value=Math.log2(G.width/W),E.sourceSize.value=W,E.radius.value=Y>16?Math.ceil(4*U/X):0,this._cubeMapGenerator.render(Z,0,this._blurMaterial),Z}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,$=J.mapping===A9||J.mapping===Z9?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(YQ($),BH),F1);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=oZ(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function O1(){return I7("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var h0={common:{diffuse:{value:new u0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new E8},alphaMap:{value:null},alphaMapTransform:{value:new E8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new E8}},envmap:{envMap:{value:null},envMapRotation:{value:new E8},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new E8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new E8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new E8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new E8},normalScale:{value:new F0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new E8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new E8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new E8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new E8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new u0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new u0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new E8},alphaTest:{value:0},uvTransform:{value:new E8}},sprite:{diffuse:{value:new u0(16777215)},opacity:{value:1},center:{value:new F0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new E8},alphaMap:{value:null},alphaMapTransform:{value:new E8},alphaTest:{value:0}}},A6={basic:{uniforms:TJ([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.fog]),vertexShader:M8.meshbasic_vert,fragmentShader:M8.meshbasic_frag},lambert:{uniforms:TJ([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,h0.lights,{emissive:{value:new u0(0)},envMapIntensity:{value:1}}]),vertexShader:M8.meshlambert_vert,fragmentShader:M8.meshlambert_frag},phong:{uniforms:TJ([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,h0.lights,{emissive:{value:new u0(0)},specular:{value:new u0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:M8.meshphong_vert,fragmentShader:M8.meshphong_frag},standard:{uniforms:TJ([h0.common,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.roughnessmap,h0.metalnessmap,h0.fog,h0.lights,{emissive:{value:new u0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:M8.meshphysical_vert,fragmentShader:M8.meshphysical_frag},toon:{uniforms:TJ([h0.common,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.gradientmap,h0.fog,h0.lights,{emissive:{value:new u0(0)}}]),vertexShader:M8.meshtoon_vert,fragmentShader:M8.meshtoon_frag},matcap:{uniforms:TJ([h0.common,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,{matcap:{value:null}}]),vertexShader:M8.meshmatcap_vert,fragmentShader:M8.meshmatcap_frag},points:{uniforms:TJ([h0.points,h0.fog]),vertexShader:M8.points_vert,fragmentShader:M8.points_frag},dashed:{uniforms:TJ([h0.common,h0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:M8.linedashed_vert,fragmentShader:M8.linedashed_frag},depth:{uniforms:TJ([h0.common,h0.displacementmap]),vertexShader:M8.depth_vert,fragmentShader:M8.depth_frag},normal:{uniforms:TJ([h0.common,h0.bumpmap,h0.normalmap,h0.displacementmap,{opacity:{value:1}}]),vertexShader:M8.meshnormal_vert,fragmentShader:M8.meshnormal_frag},sprite:{uniforms:TJ([h0.sprite,h0.fog]),vertexShader:M8.sprite_vert,fragmentShader:M8.sprite_frag},background:{uniforms:{uvTransform:{value:new E8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:M8.background_vert,fragmentShader:M8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new E8}},vertexShader:M8.backgroundCube_vert,fragmentShader:M8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:M8.cube_vert,fragmentShader:M8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:M8.equirect_vert,fragmentShader:M8.equirect_frag},distance:{uniforms:TJ([h0.common,h0.displacementmap,{referencePosition:{value:new u},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:M8.distance_vert,fragmentShader:M8.distance_frag},shadow:{uniforms:TJ([h0.lights,h0.fog,{color:{value:new u0(0)},opacity:{value:1}}]),vertexShader:M8.shadow_vert,fragmentShader:M8.shadow_frag}};A6.physical={uniforms:TJ([A6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new E8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new E8},clearcoatNormalScale:{value:new F0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new E8},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new E8},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new E8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new E8},sheen:{value:0},sheenColor:{value:new u0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new E8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new E8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new E8},transmissionSamplerSize:{value:new F0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new E8},attenuationDistance:{value:0},attenuationColor:{value:new u0(0)},specularColor:{value:new u0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new E8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new E8},anisotropyVector:{value:new F0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new E8}}]),vertexShader:M8.meshphysical_vert,fragmentShader:M8.meshphysical_frag};var sZ={r:0,b:0,g:0},D1=new w8,mH=new E8;mH.set(-1,0,0,0,1,0,0,0,1);function q1(J,Q,Z,$,K,Y){let W=new u0(0),X=K===!0?0:1,H,U,G=null,E=0,N=null,F=new WeakMap,D=null;function L(A){let P=A.isScene===!0?A.background:null;if(P&&P.isTexture){let M=P.mapping;if((M===A9||M===Z9||M===QQ||M===ZQ)&&A.backgroundBlurriness>0&&P.isPMREMTexture===!1)P=O(A);else P=Q.get(P)}return P}function O(A){let P=A.background,M=F.get(A);if(M===void 0)M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},F.set(A,M);let B=A.backgroundBlurriness;if(M.texture!==P||M.version!==P.pmremVersion||M.blurriness!==B){let S=P.image;if(!(S&&(P.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;if(D===null)D=new pH(J);if(M.renderTarget=D.fromTexture(P,B,M.renderTarget),M.texture!==P){if(M.texture!==null)M.texture.removeEventListener("dispose",M.onTextureDispose);P.addEventListener("dispose",M.onTextureDispose),M.texture=P}M.version=P.pmremVersion,M.blurriness=B}return M.renderTarget.texture}function q(A){let P=!1,M=L(A);if(M===null)I(W,X);else if(M&&M.isColor)I(M,1),P=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(B==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||P)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function V(A,P){let M=L(P);if(M&&M.isCubeTexture){if(U===void 0)U=new e8(new EJ(1,1,1),new QJ({name:"BackgroundCubeMaterial",uniforms:y9(A6.backgroundCube.uniforms),vertexShader:A6.backgroundCube.vertexShader,fragmentShader:A6.backgroundCube.fragmentShader,side:kJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(B,S,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(U);if(U.material.uniforms.envMap.value=M,U.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(mH);if(U.material.toneMapped=I8.getTransfer(M.colorSpace)!==g8,G!==M||E!==M.version||N!==J.toneMapping)U.material.needsUpdate=!0,G=M,E=M.version,N=J.toneMapping;U.layers.enableAll(),A.unshift(U,U.geometry,U.material,0,0,null)}else if(M&&M.isTexture){if(H===void 0)H=new e8(new JJ(2,2),new QJ({name:"BackgroundMaterial",uniforms:y9(A6.background.uniforms),vertexShader:A6.background.vertexShader,fragmentShader:A6.background.fragmentShader,side:Q9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(H);if(H.material.uniforms.t2D.value=M,H.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,H.material.toneMapped=I8.getTransfer(M.colorSpace)!==g8,M.matrixAutoUpdate===!0)M.updateMatrix();if(H.material.uniforms.uvTransform.value.copy(M.matrix),G!==M||E!==M.version||N!==J.toneMapping)H.material.needsUpdate=!0,G=M,E=M.version,N=J.toneMapping;H.layers.enableAll(),A.unshift(H,H.geometry,H.material,0,0,null)}}function I(A,P){A.getRGB(sZ,DY(J)),Z.buffers.color.setClear(sZ.r,sZ.g,sZ.b,P,Y)}function C(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(H!==void 0)H.geometry.dispose(),H.material.dispose(),H=void 0;if(F=new WeakMap,D!==null)D.dispose(),D=null}return{getClearColor:function(){return W},setClearColor:function(A,P=1){W.set(A),X=P,I(W,X)},getClearAlpha:function(){return X},setClearAlpha:function(A){X=A,I(W,X)},render:q,addToRenderList:V,dispose:C}}function M1(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},K=N(null),Y=K,W=!1;function X(j,l,h,d,Z0){let U0=!1,c=E(j,d,h,l);if(Y!==c)Y=c,U(Y.object);if(U0=F(j,d,h,Z0),U0)D(j,d,h,Z0);if(Z0!==null)Q.update(Z0,J.ELEMENT_ARRAY_BUFFER);if(U0||W){if(W=!1,C(j,l,h,d),Z0!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(Z0).buffer)}}function H(){return J.createVertexArray()}function U(j){return J.bindVertexArray(j)}function G(j){return J.deleteVertexArray(j)}function E(j,l,h,d){let Z0=d.wireframe===!0,U0=$[l.id];if(U0===void 0)U0={},$[l.id]=U0;let c=j.isInstancedMesh===!0?j.id:0,W0=U0[c];if(W0===void 0)W0={},U0[c]=W0;let Q0=W0[h.id];if(Q0===void 0)Q0={},W0[h.id]=Q0;let O0=Q0[Z0];if(O0===void 0)O0=N(H()),Q0[Z0]=O0;return O0}function N(j){let l=[],h=[],d=[];for(let Z0=0;Z0<Z;Z0++)l[Z0]=0,h[Z0]=0,d[Z0]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:l,enabledAttributes:h,attributeDivisors:d,object:j,attributes:{},index:null}}function F(j,l,h,d){let Z0=Y.attributes,U0=l.attributes,c=0,W0=h.getAttributes();for(let Q0 in W0)if(W0[Q0].location>=0){let w0=Z0[Q0],k0=U0[Q0];if(k0===void 0){if(Q0==="instanceMatrix"&&j.instanceMatrix)k0=j.instanceMatrix;if(Q0==="instanceColor"&&j.instanceColor)k0=j.instanceColor}if(w0===void 0)return!0;if(w0.attribute!==k0)return!0;if(k0&&w0.data!==k0.data)return!0;c++}if(Y.attributesNum!==c)return!0;if(Y.index!==d)return!0;return!1}function D(j,l,h,d){let Z0={},U0=l.attributes,c=0,W0=h.getAttributes();for(let Q0 in W0)if(W0[Q0].location>=0){let w0=U0[Q0];if(w0===void 0){if(Q0==="instanceMatrix"&&j.instanceMatrix)w0=j.instanceMatrix;if(Q0==="instanceColor"&&j.instanceColor)w0=j.instanceColor}let k0={};if(k0.attribute=w0,w0&&w0.data)k0.data=w0.data;Z0[Q0]=k0,c++}Y.attributes=Z0,Y.attributesNum=c,Y.index=d}function L(){let j=Y.newAttributes;for(let l=0,h=j.length;l<h;l++)j[l]=0}function O(j){q(j,0)}function q(j,l){let{newAttributes:h,enabledAttributes:d,attributeDivisors:Z0}=Y;if(h[j]=1,d[j]===0)J.enableVertexAttribArray(j),d[j]=1;if(Z0[j]!==l)J.vertexAttribDivisor(j,l),Z0[j]=l}function V(){let{newAttributes:j,enabledAttributes:l}=Y;for(let h=0,d=l.length;h<d;h++)if(l[h]!==j[h])J.disableVertexAttribArray(h),l[h]=0}function I(j,l,h,d,Z0,U0,c){if(c===!0)J.vertexAttribIPointer(j,l,h,Z0,U0);else J.vertexAttribPointer(j,l,h,d,Z0,U0)}function C(j,l,h,d){L();let Z0=d.attributes,U0=h.getAttributes(),c=l.defaultAttributeValues;for(let W0 in U0){let Q0=U0[W0];if(Q0.location>=0){let O0=Z0[W0];if(O0===void 0){if(W0==="instanceMatrix"&&j.instanceMatrix)O0=j.instanceMatrix;if(W0==="instanceColor"&&j.instanceColor)O0=j.instanceColor}if(O0!==void 0){let{normalized:w0,itemSize:k0}=O0,G0=Q.get(O0);if(G0===void 0)continue;let{buffer:q0,type:b0,bytesPerElement:x0}=G0,c0=b0===J.INT||b0===J.UNSIGNED_INT||O0.gpuType===OK;if(O0.isInterleavedBufferAttribute){let $0=O0.data,Z8=$0.isInterleavedBuffer===!0?$0.stride:$0.itemSize,_0=O0.offset;if($0.isInstancedInterleavedBuffer||$0.isInstancedBufferAttribute){for(let s=0;s<Q0.locationSize;s++)q(Q0.location+s,$0.meshPerAttribute);if(j.isInstancedMesh!==!0&&d._maxInstanceCount===void 0)d._maxInstanceCount=$0.meshPerAttribute*$0.count}else for(let s=0;s<Q0.locationSize;s++)O(Q0.location+s);J.bindBuffer(J.ARRAY_BUFFER,q0);for(let s=0;s<Q0.locationSize;s++)I(Q0.location+s,k0/Q0.locationSize,b0,w0,Z8*x0,(_0+k0/Q0.locationSize*s)*x0,c0)}else{if(O0.isInstancedBufferAttribute){for(let $0=0;$0<Q0.locationSize;$0++)q(Q0.location+$0,O0.meshPerAttribute);if(j.isInstancedMesh!==!0&&d._maxInstanceCount===void 0)d._maxInstanceCount=O0.meshPerAttribute*O0.count}else for(let $0=0;$0<Q0.locationSize;$0++)O(Q0.location+$0);J.bindBuffer(J.ARRAY_BUFFER,q0);for(let $0=0;$0<Q0.locationSize;$0++)I(Q0.location+$0,k0/Q0.locationSize,b0,w0,k0*x0,k0/Q0.locationSize*$0*x0,c0)}}else if(c!==void 0){let w0=c[W0];if(w0!==void 0)switch(w0.length){case 2:J.vertexAttrib2fv(Q0.location,w0);break;case 3:J.vertexAttrib3fv(Q0.location,w0);break;case 4:J.vertexAttrib4fv(Q0.location,w0);break;default:J.vertexAttrib1fv(Q0.location,w0)}}}}V()}function A(){S();for(let j in $){let l=$[j];for(let h in l){let d=l[h];for(let Z0 in d){let U0=d[Z0];for(let c in U0)G(U0[c].object),delete U0[c];delete d[Z0]}}delete $[j]}}function P(j){if($[j.id]===void 0)return;let l=$[j.id];for(let h in l){let d=l[h];for(let Z0 in d){let U0=d[Z0];for(let c in U0)G(U0[c].object),delete U0[c];delete d[Z0]}}delete $[j.id]}function M(j){for(let l in $){let h=$[l];for(let d in h){let Z0=h[d];if(Z0[j.id]===void 0)continue;let U0=Z0[j.id];for(let c in U0)G(U0[c].object),delete U0[c];delete Z0[j.id]}}}function B(j){for(let l in $){let h=$[l],d=j.isInstancedMesh===!0?j.id:0,Z0=h[d];if(Z0===void 0)continue;for(let U0 in Z0){let c=Z0[U0];for(let W0 in c)G(c[W0].object),delete c[W0];delete Z0[U0]}if(delete h[d],Object.keys(h).length===0)delete $[l]}}function S(){if(f(),W=!0,Y===K)return;Y=K,U(Y.object)}function f(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:X,reset:S,resetDefaultState:f,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfObject:B,releaseStatesOfProgram:M,initAttributes:L,enableAttribute:O,disableUnusedAttributes:V}}function R1(J,Q,Z){let $;function K(H){$=H}function Y(H,U){J.drawArrays($,H,U),Z.update(U,$,1)}function W(H,U,G){if(G===0)return;J.drawArraysInstanced($,H,U,G),Z.update(U,$,G)}function X(H,U,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,H,0,U,0,G);let N=0;for(let F=0;F<G;F++)N+=U[F];Z.update(N,$,1)}this.setMode=K,this.render=Y,this.renderInstances=W,this.renderMultiDraw=X}function L1(J,Q,Z,$){let K;function Y(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let M=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function W(M){if(M!==x6&&$.convert(M)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(M){let B=M===YJ&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(M!==F6&&M!==z6&&!B&&$.convert(M)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function H(M){if(M==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";M="mediump"}if(M==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=Z.precision!==void 0?Z.precision:"highp",G=H(U);if(G!==U)Y8("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let E=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=Z.logarithmicDepthBuffer===!0&&E===!1;if(Z.reversedDepthBuffer===!0&&E===!1)Y8("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Z.logarithmicDepthBuffer===!0&&E===!0)Y8("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),D=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),q=J.getParameter(J.MAX_VERTEX_ATTRIBS),V=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),I=J.getParameter(J.MAX_VARYING_VECTORS),C=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=J.getParameter(J.MAX_SAMPLES),P=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:H,textureFormatReadable:W,textureTypeReadable:X,precision:U,logarithmicDepthBuffer:N,reversedDepthBuffer:E,maxTextures:F,maxVertexTextures:D,maxTextureSize:L,maxCubemapSize:O,maxAttributes:q,maxVertexUniforms:V,maxVaryings:I,maxFragmentUniforms:C,maxSamples:A,samples:P}}function B1(J){let Q=this,Z=null,$=0,K=!1,Y=!1,W=new I6,X=new E8,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(E,N){let F=E.length!==0||N||$!==0||K;return K=N,$=E.length,F},this.beginShadows=function(){Y=!0,G(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(E,N){Z=G(E,N,0)},this.setState=function(E,N,F){let{clippingPlanes:D,clipIntersection:L,clipShadows:O}=E,q=J.get(E);if(!K||D===null||D.length===0||Y&&!O)if(Y)G(null);else U();else{let V=Y?0:$,I=V*4,C=q.clippingState||null;H.value=C,C=G(D,N,I,F);for(let A=0;A!==I;++A)C[A]=Z[A];q.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=V}};function U(){if(H.value!==Z)H.value=Z,H.needsUpdate=$>0;Q.numPlanes=$,Q.numIntersection=0}function G(E,N,F,D){let L=E!==null?E.length:0,O=null;if(L!==0){if(O=H.value,D!==!0||O===null){let q=F+L*4,V=N.matrixWorldInverse;if(X.getNormalMatrix(V),O===null||O.length<q)O=new Float32Array(q);for(let I=0,C=F;I!==L;++I,C+=4)W.copy(E[I]).applyMatrix4(V,X),W.normal.toArray(O,C),O[C+3]=W.constant}H.value=O,H.needsUpdate=!0}return Q.numPlanes=L,Q.numIntersection=0,O}}var IH=256,I1=3,_1=20,lH=256,uH=16,z1=3,C1=new u,V1=new u0;class B7{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hY(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,Z=0.1,$=100,K={}){let{size:Y=256,position:W=C1}=K,X=this._renderer;this._setSize(Y);let H=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:E,autoClearDepth:N,autoClearStencil:F}=X,D=J.background;if(X.autoClear=!0,X.autoClearColor=!0,X.autoClearDepth=!0,X.autoClearStencil=!0,D===null)J.background=X.getClearColor(V1);let L=new MQ(Z,$,U);if(L.position.copy(W),L.update(X,J),X.autoClear=G,X.autoClearColor=E,X.autoClearDepth=N,X.autoClearStencil=F,J.background=D,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(H,Q);return this._applyPMREM(H),H}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(IH,YQ(J))}_fromTexture(J,Q){if(J.mapping===A9||J.mapping===Z9)this._setSize(J.image.length===0?IH:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let Z=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM(Z),Z}_allocateTarget(){let J=this._cubeSize,Q=oZ(J,!1,!1),Z=Math.log2(J)-I1;for(let $=0;$<=Z;$++)Q.texture.mipmaps.push({width:J>>$,height:J>>$});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,Z=this._sourceTarget;if(Z===null||Z.width!==Q||J&&Z.depthBuffer===!1){if(Z!==null)Z.dispose();this._sourceTarget=oZ(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=A1(),this._integrationMaterial=P1();let Q=this._cubeSize,Z=J.texture.mipmaps.length-1,$=this._ggxMaterial.uniforms;$.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/uH);for(let Y=0;Y<=Z;Y++){let W=B7.lodToRoughness(Y,Z);if(Y>Z-z1)K.roughness.value=W,this._cubeMapGenerator.render(J,Y,this._integrationMaterial);else{let X=W>0?Math.log2(Q)+0.5*Math.log2(6/(lH*Math.pow(W,4)))+0.5:0;$.roughness.value=W,$.lodBias.value=X,this._cubeMapGenerator.render(J,Y,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=k1();let Z=this._blurMaterial,$=Z.uniforms,K=this._sourceTarget;$.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,$.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,Z),$.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,Z)}}function A1(){return I7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lH}u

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
	`)}function P1(){return I7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uH}},`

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
	`)}function k1(){return I7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_1}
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
	`)}function T1(J){let Q=new WeakMap,Z=new WeakMap,$=null;function K(N,F=!1){if(N===null||N===void 0)return null;if(F)return W(N);return Y(N)}function Y(N){if(N&&N.isTexture){let F=N.mapping;if(F===QQ||F===ZQ)if(Q.has(N)){let D=Q.get(N).texture;return X(D,N.mapping)}else{let D=N.image;if(D&&D.height>0){let L=new aZ(D.height);return L.fromEquirectangularTexture(J,N),Q.set(N,L),N.addEventListener("dispose",U),X(L.texture,N.mapping)}else return null}}return N}function W(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let F=N.mapping,D=F===QQ||F===ZQ,L=F===A9||F===Z9;if(D||L){let O=Z.get(N),q=O!==void 0?O.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==q){if($===null)$=new B7(J);return O=D?$.fromEquirectangular(N,O):$.fromCubemap(N,O),O.texture.pmremVersion=N.pmremVersion,Z.set(N,O),O.texture}else if(O!==void 0)return O.texture;else{let V=N.image;if(D&&V&&V.height>0||L&&V&&H(V)){if($===null)$=new B7(J);return O=D?$.fromEquirectangular(N):$.fromCubemap(N),O.texture.pmremVersion=N.pmremVersion,Z.set(N,O),N.addEventListener("dispose",G),O.texture}else return null}}}return N}function X(N,F){if(F===QQ)N.mapping=A9;else if(F===ZQ)N.mapping=Z9;return N}function H(N){let F=0,D=6;for(let L=0;L<D;L++)if(N[L]!==void 0)F++;return F===D}function U(N){let F=N.target;F.removeEventListener("dispose",U);let D=Q.get(F);if(D!==void 0)Q.delete(F),D.dispose()}function G(N){let F=N.target;F.removeEventListener("dispose",G);let D=Z.get(F);if(D!==void 0)Z.delete(F),D.dispose()}function E(){if(Q=new WeakMap,Z=new WeakMap,$!==null)$.dispose(),$=null}return{get:K,dispose:E}}function w1(J){let Q={};function Z($){if(Q[$]!==void 0)return Q[$];let K=J.getExtension($);return Q[$]=K,K}return{has:function($){return Z($)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function($){let K=Z($);if(K===null)rJ("WebGLRenderer: "+$+" extension not supported.");return K}}}function S1(J,Q,Z,$){let K={},Y=new WeakMap,W=new FinalizationRegistry((D)=>delete K[D]);function X(D){H(D.target)}function H(D){if(D.index!==null)Q.remove(D.index);for(let O in D.attributes)Q.remove(D.attributes[O]);D.removeEventListener("dispose",X),delete K[D.id],W.unregister(D);let L=Y.get(D);if(L)Q.remove(L),Y.delete(D);if($.releaseStatesOfGeometry(D),D.isInstancedBufferGeometry===!0)delete D._maxInstanceCount;Z.memory.geometries--}function U(D,L){if(K[L.id]!==void 0)return L;return L.addEventListener("dispose",X),K[L.id]=new WeakRef(L),W.register(L,L.id,L),Z.memory.geometries++,L}function G(D){let L=D.attributes;for(let O in L)Q.update(L[O],J.ARRAY_BUFFER)}function E(D){let L=D.index,O=D.attributes.position,q=0;if(O===void 0)return;let V=L!==null?L.count:O.count-1,C=new(O.count>=65535?SZ:wZ)(Math.ceil(V/3)*6,1),A=C.array;if(L!==null){let M=L.array;q=L.version;for(let B=0,S=0;B<V;B+=3){let f=M[B+0],j=M[B+1],l=M[B+2];A[S++]=f,A[S++]=j,A[S++]=j,A[S++]=l,A[S++]=l,A[S++]=f}}else{q=O.version;for(let M=0,B=0;M<V;M+=3){let S=M+0,f=M+1,j=M+2;A[B++]=S,A[B++]=f,A[B++]=f,A[B++]=j,A[B++]=j,A[B++]=S}}C.version=q;let P=Y.get(D);if(P)Q.remove(P);Y.set(D,C)}function N(D){let L=Y.get(D);if(L){let O=D.index;if(O!==null){if(L.version<O.version)E(D)}}else E(D);return Y.get(D)}function F(){for(let D in K){let L=K[D].deref();if(L!==void 0)H(L)}}return{get:U,update:G,getWireframeAttribute:N,dispose:F}}function j1(J,Q,Z){let $;function K(E){$=E}let Y,W;function X(E){Y=E.type,W=E.bytesPerElement}function H(E,N){J.drawElements($,N,Y,E*W),Z.update(N,$,1)}function U(E,N,F){if(F===0)return;J.drawElementsInstanced($,N,Y,E*W,F),Z.update(N,$,F)}function G(E,N,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,N,0,Y,E,0,F);let L=0;for(let O=0;O<F;O++)L+=N[O];Z.update(L,$,1)}this.setMode=K,this.setIndex=X,this.render=H,this.renderInstances=U,this.renderMultiDraw=G}function v1(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function $(Y,W,X){switch(Z.calls++,W){case J.TRIANGLES:Z.triangles+=X*(Y/3);break;case J.LINES:Z.lines+=X*(Y/2);break;case J.LINE_STRIP:Z.lines+=X*(Y-1);break;case J.LINE_LOOP:Z.lines+=X*Y;break;case J.POINTS:Z.points+=X*Y;break;default:K8("WebGLInfo: Unknown draw mode:",W);break}}function K(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:K,update:$}}function y1(J,Q,Z){let $=new WeakMap,K=new f8;function Y(W,X,H){let U=W.morphTargetInfluences,G=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,E=G!==void 0?G.length:0,N=$.get(X);if(N===void 0||N.count!==E){let S=function(){M.dispose(),$.delete(X),X.removeEventListener("dispose",S)};if(N!==void 0)N.texture.dispose();let F=X.morphAttributes.position!==void 0,D=X.morphAttributes.normal!==void 0,L=X.morphAttributes.color!==void 0,O=X.morphAttributes.position||[],q=X.morphAttributes.normal||[],V=X.morphAttributes.color||[],I=0;if(F===!0)I=1;if(D===!0)I=2;if(L===!0)I=3;let C=X.attributes.position.count*I,A=1;if(C>Q.maxTextureSize)A=Math.ceil(C/Q.maxTextureSize),C=Q.maxTextureSize;let P=new Float32Array(C*A*4*E),M=new kZ(P,C,A,E);M.type=z6,M.needsUpdate=!0;let B=I*4;for(let f=0;f<E;f++){let j=O[f],l=q[f],h=V[f],d=C*A*4*f;for(let Z0=0;Z0<j.count;Z0++){let U0=Z0*B;if(F===!0)K.fromBufferAttribute(j,Z0),P[d+U0+0]=K.x,P[d+U0+1]=K.y,P[d+U0+2]=K.z,P[d+U0+3]=0;if(D===!0)K.fromBufferAttribute(l,Z0),P[d+U0+4]=K.x,P[d+U0+5]=K.y,P[d+U0+6]=K.z,P[d+U0+7]=0;if(L===!0)K.fromBufferAttribute(h,Z0),P[d+U0+8]=K.x,P[d+U0+9]=K.y,P[d+U0+10]=K.z,P[d+U0+11]=h.itemSize===4?K.w:1}}N={count:E,texture:M,size:new F0(C,A)},$.set(X,N),X.addEventListener("dispose",S)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",W.morphTexture,Z);else{let F=0;for(let L=0;L<U.length;L++)F+=U[L];let D=X.morphTargetsRelative?1:1-F;H.getUniforms().setValue(J,"morphTargetBaseInfluence",D),H.getUniforms().setValue(J,"morphTargetInfluences",U)}H.getUniforms().setValue(J,"morphTargetsTexture",N.texture,Z),H.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:Y}}function f1(J,Q,Z,$,K){let Y=new WeakMap;function W(U){let G=K.render.frame,E=U.geometry,N=Q.get(U,E);if(Y.get(N)!==G)Q.update(N),Y.set(N,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",H)===!1)U.addEventListener("dispose",H);if(Y.get(U)!==G){if(Z.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)Z.update(U.instanceColor,J.ARRAY_BUFFER);Y.set(U,G)}}if(U.isSkinnedMesh){let F=U.skeleton;if(Y.get(F)!==G)F.update(),Y.set(F,G)}return N}function X(){Y=new WeakMap}function H(U){let G=U.target;if(G.removeEventListener("dispose",H),$.releaseStatesOfObject(G),Z.remove(G.instanceMatrix),G.instanceColor!==null)Z.remove(G.instanceColor)}return{update:W,dispose:X}}var b1={[WK]:"LINEAR_TONE_MAPPING",[XK]:"REINHARD_TONE_MAPPING",[HK]:"CINEON_TONE_MAPPING",[UK]:"ACES_FILMIC_TONE_MAPPING",[EK]:"AGX_TONE_MAPPING",[NK]:"NEUTRAL_TONE_MAPPING",[GK]:"CUSTOM_TONE_MAPPING"};function h1(J,Q,Z,$,K,Y){let W=new t8(Q,Z,{type:J,depthBuffer:K,stencilBuffer:Y,samples:$?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),X=null,H=null,U=null,G=new p8;G.setAttribute("position",new q8([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new q8([0,2,0,0,2,0],2));let E=new qY({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new e8(G,E),F=new L7(-1,1,1,-1,0,1),D=null,L=null,O=!1,q,V=null,I=[],C=!1,A=performance.now();this.setSize=function(P,M){if(W.setSize(P,M),X!==null)X.setSize(P,M);if(H!==null)H.setSize(P,M);for(let B=0;B<I.length;B++){let S=I[B];if(S.setSize)S.setSize(P,M)}},this.setEffects=function(P){I=P,C=I.length>0&&I[0].isRenderPass===!0;let{width:M,height:B}=W;if(I.length>0&&X===null)X=new t8(M,B,{type:YJ,depthBuffer:!1,stencilBuffer:!1}),H=new t8(M,B,{type:YJ,depthBuffer:!1,stencilBuffer:!1});let S=K===!0&&I.some((f)=>f.needsDepthTexture===!0);if(S!==(W.depthTexture!==null)){if(S===!0&&U===null){if(U=new C6(M,B),Y===!0)U.format=g6,U.type=P9}W.dispose(),W.depthTexture=S?U:null,W.resolveDepthBuffer=S,W.storeMultisampledDepthBuffer=S}for(let f=0;f<I.length;f++){let j=I[f];if(j.setSize)j.setSize(M,B);if(S&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(U)}},this.begin=function(P,M){if(O)return!1;if(P.toneMapping===tJ&&I.length===0)return!1;if(V=M,M!==null){let{width:B,height:S}=M;if(W.width!==B||W.height!==S)this.setSize(B,S)}if(C===!1)P.setRenderTarget(W);return q=P.toneMapping,P.toneMapping=tJ,!0},this.hasRenderPass=function(){return C},this.end=function(P){P.toneMapping=q,O=!0;let M=performance.now(),B=(M-A)/1000;A=M;let S=W,f=X;for(let j=0;j<I.length;j++){let l=I[j];if(l.enabled===!1)continue;if(l.render(P,f,S,B),l.needsSwap!==!1)S=f,f=f===X?H:X}if(D!==P.outputColorSpace||L!==P.toneMapping){if(D=P.outputColorSpace,L=P.toneMapping,E.defines={},I8.getTransfer(D)===g8)E.defines.SRGB_TRANSFER="";let j=b1[L];if(j)E.defines[j]="";E.needsUpdate=!0}E.uniforms.tDiffuse.value=S.texture,P.setRenderTarget(V),P.render(N,F),V=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(W.dispose(),X!==null)X.dispose();if(H!==null)H.dispose();if(U!==null)U.dispose();G.dispose(),E.dispose()}}var dH=new LJ,cH=new C6(1,1),nH=new hZ(1),sH=new kZ,iH=new UY,oH=new bZ,_H=[],zH=[],CH=new Float32Array(16),VH=new Float32Array(9),AH=new Float32Array(4);function _7(J,Q,Z){let $=J[0];if($<=0||$>0)return J;let K=Q*Z,Y=_H[K];if(Y===void 0)Y=new Float32Array(K),_H[K]=Y;if(Q!==0){$.toArray(Y,0);for(let W=1,X=0;W!==Q;++W)X+=Z,J[W].toArray(Y,X)}return Y}function NJ(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,$=J.length;Z<$;Z++)if(J[Z]!==Q[Z])return!1;return!0}function FJ(J,Q){for(let Z=0,$=Q.length;Z<$;Z++)J[Z]=Q[Z]}function rZ(J,Q){let Z=zH[Q];if(Z===void 0)Z=new Int32Array(Q),zH[Q]=Z;for(let $=0;$!==Q;++$)Z[$]=J.allocateTextureUnit();return Z}function x1(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function g1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(NJ(Z,Q))return;J.uniform2fv(this.addr,Q),FJ(Z,Q)}}function p1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(NJ(Z,Q))return;J.uniform3fv(this.addr,Q),FJ(Z,Q)}}function m1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(NJ(Z,Q))return;J.uniform4fv(this.addr,Q),FJ(Z,Q)}}function l1(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(NJ(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),FJ(Z,Q)}else{if(NJ(Z,$))return;AH.set($),J.uniformMatrix2fv(this.addr,!1,AH),FJ(Z,$)}}function u1(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(NJ(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),FJ(Z,Q)}else{if(NJ(Z,$))return;VH.set($),J.uniformMatrix3fv(this.addr,!1,VH),FJ(Z,$)}}function d1(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(NJ(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),FJ(Z,Q)}else{if(NJ(Z,$))return;CH.set($),J.uniformMatrix4fv(this.addr,!1,CH),FJ(Z,$)}}function c1(J,Q){let Z=this.cache;if(Q=Number(Q),Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function n1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(NJ(Z,Q))return;J.uniform2iv(this.addr,Q),FJ(Z,Q)}}function s1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(NJ(Z,Q))return;J.uniform3iv(this.addr,Q),FJ(Z,Q)}}function i1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(NJ(Z,Q))return;J.uniform4iv(this.addr,Q),FJ(Z,Q)}}function o1(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function a1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(NJ(Z,Q))return;J.uniform2uiv(this.addr,Q),FJ(Z,Q)}}function r1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(NJ(Z,Q))return;J.uniform3uiv(this.addr,Q),FJ(Z,Q)}}function t1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(NJ(Z,Q))return;J.uniform4uiv(this.addr,Q),FJ(Z,Q)}}function tZ(J){if(J.version===0)J.compareFunction=QY,J.needsUpdate=!0;return J}function e1(J,Q,Z){let $=this.cache,K=Z.allocateTextureUnit();if($[0]!==K)J.uniform1i(this.addr,K),$[0]=K;let Y;if(this.type===J.SAMPLER_2D_SHADOW)Y=tZ(cH);else Y=dH;Z.setTexture2D(Q||Y,K)}function JF(J,Q,Z){let $=this.cache,K=Z.allocateTextureUnit();if($[0]!==K)J.uniform1i(this.addr,K),$[0]=K;Z.setTexture3D(Q||iH,K)}function QF(J,Q,Z){let $=this.cache,K=Z.allocateTextureUnit();if($[0]!==K)J.uniform1i(this.addr,K),$[0]=K;let Y;if(this.type===J.SAMPLER_CUBE_SHADOW)Y=tZ(nH);else Y=oH;Z.setTextureCube(Q||Y,K)}function ZF(J,Q,Z){let $=this.cache,K=Z.allocateTextureUnit();if($[0]!==K)J.uniform1i(this.addr,K),$[0]=K;Z.setTexture2DArray(Q||sH,K)}function $F(J){switch(J){case 5126:return x1;case 35664:return g1;case 35665:return p1;case 35666:return m1;case 35674:return l1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return c1;case 35667:case 35671:return n1;case 35668:case 35672:return s1;case 35669:case 35673:return i1;case 5125:return o1;case 36294:return a1;case 36295:return r1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return JF;case 35680:case 36300:case 36308:case 36293:return QF;case 36289:case 36303:case 36311:case 36292:return ZF}}function KF(J,Q){J.uniform1fv(this.addr,Q)}function YF(J,Q){let Z=_7(Q,this.size,2);J.uniform2fv(this.addr,Z)}function WF(J,Q){let Z=_7(Q,this.size,3);J.uniform3fv(this.addr,Z)}function XF(J,Q){let Z=_7(Q,this.size,4);J.uniform4fv(this.addr,Z)}function HF(J,Q){let Z=_7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function UF(J,Q){let Z=_7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function GF(J,Q){let Z=_7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function EF(J,Q){J.uniform1iv(this.addr,Q)}function NF(J,Q){J.uniform2iv(this.addr,Q)}function FF(J,Q){J.uniform3iv(this.addr,Q)}function OF(J,Q){J.uniform4iv(this.addr,Q)}function DF(J,Q){J.uniform1uiv(this.addr,Q)}function qF(J,Q){J.uniform2uiv(this.addr,Q)}function MF(J,Q){J.uniform3uiv(this.addr,Q)}function RF(J,Q){J.uniform4uiv(this.addr,Q)}function LF(J,Q,Z){let $=this.cache,K=Q.length,Y=rZ(Z,K);if(!NJ($,Y))J.uniform1iv(this.addr,Y),FJ($,Y);let W;if(this.type===J.SAMPLER_2D_SHADOW)W=tZ(cH);else W=dH;for(let X=0;X!==K;++X)Z.setTexture2D(Q[X]||W,Y[X])}function BF(J,Q,Z){let $=this.cache,K=Q.length,Y=rZ(Z,K);if(!NJ($,Y))J.uniform1iv(this.addr,Y),FJ($,Y);for(let W=0;W!==K;++W)Z.setTexture3D(Q[W]||iH,Y[W])}function IF(J,Q,Z){let $=this.cache,K=Q.length,Y=rZ(Z,K);if(!NJ($,Y))J.uniform1iv(this.addr,Y),FJ($,Y);let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=tZ(nH);else W=oH;for(let X=0;X!==K;++X)Z.setTextureCube(Q[X]||W,Y[X])}function _F(J,Q,Z){let $=this.cache,K=Q.length,Y=rZ(Z,K);if(!NJ($,Y))J.uniform1iv(this.addr,Y),FJ($,Y);for(let W=0;W!==K;++W)Z.setTexture2DArray(Q[W]||sH,Y[W])}function zF(J){switch(J){case 5126:return KF;case 35664:return YF;case 35665:return WF;case 35666:return XF;case 35674:return HF;case 35675:return UF;case 35676:return GF;case 5124:case 35670:return EF;case 35667:case 35671:return NF;case 35668:case 35672:return FF;case 35669:case 35673:return OF;case 5125:return DF;case 36294:return qF;case 36295:return MF;case 36296:return RF;case 35678:case 36198:case 36298:case 36306:case 35682:return LF;case 35679:case 36299:case 36307:return BF;case 35680:case 36300:case 36308:case 36293:return IF;case 36289:case 36303:case 36311:case 36292:return _F}}class aH{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=$F(Q.type)}}class rH{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=zF(Q.type)}}class tH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let $=this.seq;for(let K=0,Y=$.length;K!==Y;++K){let W=$[K];W.setValue(J,Q[W.id],Z)}}}var yY=/(\w+)(\])?(\[|\.)?/g;function PH(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function CF(J,Q,Z){let $=J.name,K=$.length;yY.lastIndex=0;while(!0){let Y=yY.exec($),W=yY.lastIndex,X=Y[1],H=Y[2]==="]",U=Y[3];if(H)X=X|0;if(U===void 0||U==="["&&W+2===K){PH(Z,U===void 0?new aH(X,J,Q):new rH(X,J,Q));break}else{let E=Z.map[X];if(E===void 0)E=new tH(X),PH(Z,E);Z=E}}}class BQ{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Y=0;Y<Z;++Y){let W=J.getActiveUniform(Q,Y),X=J.getUniformLocation(Q,W.name);CF(W,X,this)}let $=[],K=[];for(let Y of this.seq)if(Y.type===J.SAMPLER_2D_SHADOW||Y.type===J.SAMPLER_CUBE_SHADOW||Y.type===J.SAMPLER_2D_ARRAY_SHADOW)$.push(Y);else K.push(Y);if($.length>0)this.seq=$.concat(K)}setValue(J,Q,Z,$){let K=this.map[Q];if(K!==void 0)K.setValue(J,Z,$)}setOptional(J,Q,Z){let $=Q[Z];if($!==void 0)this.setValue(J,Z,$)}static upload(J,Q,Z,$){for(let K=0,Y=Q.length;K!==Y;++K){let W=Q[K],X=Z[W.id];if(X.needsUpdate!==!1)W.setValue(J,X.value,$)}}static seqWithValue(J,Q){let Z=[];for(let $=0,K=J.length;$!==K;++$){let Y=J[$];if(Y.id in Q)Z.push(Y)}return Z}}function kH(J,Q,Z){let $=J.createShader(Q);return J.shaderSource($,Z),J.compileShader($),$}var VF=37297,AF=0;function PF(J,Q){let Z=J.split(`
`),$=[],K=Math.max(Q-6,0),Y=Math.min(Q+6,Z.length);for(let W=K;W<Y;W++){let X=W+1;$.push(`${X===Q?">":" "} ${X}: ${Z[W]}`)}return $.join(`
`)}var TH=new E8;function kF(J){I8._getMatrix(TH,I8.workingColorSpace,J);let Q=`mat3( ${TH.elements.map((Z)=>Z.toFixed(4))} )`;switch(I8.getTransfer(J)){case tK:return[Q,"LinearTransferOETF"];case g8:return[Q,"sRGBTransferOETF"];default:return Y8("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function wH(J,Q,Z){let $=J.getShaderParameter(Q,J.COMPILE_STATUS),Y=(J.getShaderInfoLog(Q)||"").trim();if($&&Y==="")return"";let W=/ERROR: 0:(\d+)/.exec(Y);if(W){let X=parseInt(W[1]);return Z.toUpperCase()+`

`+Y+`

`+PF(J.getShaderSource(Q),X)}else return Y}function TF(J,Q){let Z=kF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( ${Z[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wF={[WK]:"Linear",[XK]:"Reinhard",[HK]:"Cineon",[UK]:"ACESFilmic",[EK]:"AgX",[NK]:"Neutral",[GK]:"Custom"};function SF(J,Q){let Z=wF[Q];if(Z===void 0)return Y8("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var iZ=new u;function jF(){I8.getLuminanceCoefficients(iZ);let J=iZ.x.toFixed(4),Q=iZ.y.toFixed(4),Z=iZ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function vF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(LQ).join(`
`)}function yF(J){let Q=[];for(let Z in J){let $=J[Z];if($===!1)continue;Q.push("#define "+Z+" "+$)}return Q.join(`
`)}function fF(J,Q){let Z={},$=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<$;K++){let Y=J.getActiveAttrib(Q,K),W=Y.name,X=1;if(Y.type===J.FLOAT_MAT2)X=2;if(Y.type===J.FLOAT_MAT3)X=3;if(Y.type===J.FLOAT_MAT4)X=4;Z[W]={type:Y.type,location:J.getAttribLocation(Q,W),locationSize:X}}return Z}function LQ(J){return J!==""}function SH(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function jH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var bF=/^[ \t]*#include +<([\w\d./]+)>/gm;function bY(J){return J.replace(bF,hF)}function hF(J,Q){let Z=M8[Q];if(Z===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return bY(Z)}var xF=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vH(J){return J.replace(xF,gF)}function gF(J,Q,Z,$){let K="";for(let Y=parseInt(Q);Y<parseInt(Z);Y++)K+=$.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return K}function yH(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var pF={[V9]:"SHADOWMAP_TYPE_PCF",[O7]:"SHADOWMAP_TYPE_VSM"};function mF(J){return pF[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lF={[Z9]:"ENVMAP_MODE_REFRACTION"};function uF(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return lF[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dF={[bX]:"ENVMAP_BLENDING_MULTIPLY",[hX]:"ENVMAP_BLENDING_MIX",[xX]:"ENVMAP_BLENDING_ADD"};function cF(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return dF[J.combine]||"ENVMAP_BLENDING_NONE"}function nF(J,Q,Z,$){let K=J.getContext(),Y=Z.defines,W=Z.vertexShader,X=Z.fragmentShader,H=mF(Z),U=Z.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=uF(Z),E=cF(Z),N=vF(Z),F=yF(Y),D=K.createProgram(),L,O,q=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F].filter(LQ).join(`
`),L.length>0)L+=`
`;if(O=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F].filter(LQ).join(`
`),O.length>0)O+=`
`}else L=[yH(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+G:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Z.diffuseRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexNormals?"#define HAS_NORMAL":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+H:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(LQ).join(`
`),O=[yH(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+U:"",Z.envMap?"#define "+G:"",Z.envMap?"#define "+E:"",Z.envMapPMREM?"#define ENVMAP_MAX_LOD "+Z.envMapMaxLod+".0":"",Z.envMapPMREM?"#define ENVMAP_SIZE "+Z.envMapSize+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.retroreflection?"#define USE_RETROREFLECTION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor?"#define USE_COLOR":"",Z.vertexAlphas||Z.batchingColor?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+H:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==tJ?"#define TONE_MAPPING":"",Z.toneMapping!==tJ?M8.tonemapping_pars_fragment:"",Z.toneMapping!==tJ?SF("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",M8.colorspace_pars_fragment,TF("linearToOutputTexel",Z.outputColorSpace),jF(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(LQ).join(`
`);if(W=bY(W),W=SH(W,Z),W=jH(W,Z),X=bY(X),X=SH(X,Z),X=jH(X,Z),W=vH(W),X=vH(X),Z.isRawShaderMaterial!==!0)q=`#version 300 es
`,L=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,O=["#define varying in",Z.glslVersion===ZY?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===ZY?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let V=q+L+W,I=q+O+X,C=kH(K,K.VERTEX_SHADER,V),A=kH(K,K.FRAGMENT_SHADER,I);if(K.attachShader(D,C),K.attachShader(D,A),Z.index0AttributeName!==void 0)K.bindAttribLocation(D,0,Z.index0AttributeName);else if(Z.hasPositionAttribute===!0)K.bindAttribLocation(D,0,"position");K.linkProgram(D);function P(f){if(J.debug.checkShaderErrors){let j=K.getProgramInfoLog(D)||"",l=K.getShaderInfoLog(C)||"",h=K.getShaderInfoLog(A)||"",d=j.trim(),Z0=l.trim(),U0=h.trim(),c=!0,W0=!0;if(K.getProgramParameter(D,K.LINK_STATUS)===!1)if(c=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,D,C,A);else{let Q0=wH(K,C,"vertex"),O0=wH(K,A,"fragment");K8("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(D,K.VALIDATE_STATUS)+`

Material Name: `+f.name+`
Material Type: `+f.type+`

Program Info Log: `+d+`
`+Q0+`
`+O0)}else if(d!=="")Y8("WebGLProgram: Program Info Log:",d);else if(Z0===""||U0==="")W0=!1;if(W0)f.diagnostics={runnable:c,programLog:d,vertexShader:{log:Z0,prefix:L},fragmentShader:{log:U0,prefix:O}}}K.deleteShader(C),K.deleteShader(A),M=new BQ(K,D),B=fF(K,D)}let M;this.getUniforms=function(){if(M===void 0)P(this);return M};let B;this.getAttributes=function(){if(B===void 0)P(this);return B};let S=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=K.getProgramParameter(D,VF);return S},this.destroy=function(){$.releaseStatesOfProgram(this),K.deleteProgram(D),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=AF++,this.cacheKey=Q,this.usedTimes=1,this.program=D,this.vertexShader=C,this.fragmentShader=A,this}var sF=0;class eH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,Z){let $=this._getShaderCacheForMaterial(J);if($.has(Q)===!1)$.add(Q),Q.usedTimes++;if($.has(Z)===!1)$.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new JU(J),Q.set(J,Z);return Z}}class JU{constructor(J){this.id=sF++,this.code=J,this.usedTimes=0}}function iF(J){return J===T9||J===AZ||J===PZ}function oF(J,Q,Z,$,K,Y){let W=new TZ,X=new eH,H=new Set,U=[],G=new Map,E=$.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(M){if(H.add(M),M===0)return"uv";return`uv${M}`}function D(M,B,S,f,j,l){let h=f.fog,d=j.geometry,Z0=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?f.environment:null,U0=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,c=Q.get(M.envMap||Z0,U0),W0=N[M.type],Q0=$.precision;if(M.precision!==null){if(Q0=$.getMaxPrecision(M.precision),Q0!==M.precision)Y8("WebGLProgram.getParameters:",M.precision,"not supported, using",Q0,"instead.")}let O0=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,w0=O0!==void 0?O0.length:0,k0=0;if(d.morphAttributes.position!==void 0)k0=1;if(d.morphAttributes.normal!==void 0)k0=2;if(d.morphAttributes.color!==void 0)k0=3;let G0,q0,b0,x0;if(W0){let y0=A6[W0];G0=y0.vertexShader,q0=y0.fragmentShader}else{G0=M.vertexShader,q0=M.fragmentShader;let y0=X.getVertexShaderStage(M),O8=X.getFragmentShaderStage(M);X.update(M,y0,O8),b0=y0.id,x0=O8.id}let c0=J.getRenderTarget(),$0=J.state.buffers.depth.getReversed(),Z8=j.isInstancedMesh===!0,_0=j.isBatchedMesh===!0,s=!!M.map,I0=!!M.matcap,a=!!c,E0=a&&c.isPMREMTexture===!0,y=!!M.aoMap,w=!!M.lightMap,g=!!M.bumpMap&&M.wireframe===!1,o=!!M.normalMap,Y0=!!M.displacementMap,N0=!!M.emissiveMap,L0=!!M.metalnessMap,T0=!!M.roughnessMap,T=M.anisotropy>0,J8=M.clearcoat>0,l0=M.diffuseRoughness>0,F8=M.dispersion>0,M0=M.retroreflectivity>0,G8=M.iridescence>0,r0=M.sheen>0,x=M.transmission>0,z0=T&&!!M.anisotropyMap,_=J8&&!!M.clearcoatMap,R=J8&&!!M.clearcoatNormalMap,v=J8&&!!M.clearcoatRoughnessMap,i=l0&&!!M.diffuseRoughnessMap,r=G8&&!!M.iridescenceMap,H0=G8&&!!M.iridescenceThicknessMap,R0=r0&&!!M.sheenColorMap,n=r0&&!!M.sheenRoughnessMap,m=!!M.specularMap,X0=!!M.specularColorMap,B0=!!M.specularIntensityMap,k=x&&!!M.transmissionMap,J0=x&&!!M.thicknessMap,D0=!!M.gradientMap,V0=!!M.alphaMap,f0=M.alphaTest>0,S0=!!M.alphaHash,m0=!!M.extensions,P0=tJ;if(M.toneMapped){if(c0===null||c0.isXRRenderTarget===!0)P0=J.toneMapping}let X8=E0?c.isCompressedCubeTexture?c.image[0].mipmaps:c.mipmaps:null,s0={shaderID:W0,shaderType:M.type,shaderName:M.name,vertexShader:G0,fragmentShader:q0,defines:M.defines,customVertexShaderID:b0,customFragmentShaderID:x0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Q0,batching:_0,batchingColor:_0&&j._colorsTexture!==null,instancing:Z8,instancingColor:Z8&&j.instanceColor!==null,instancingMorph:Z8&&j.morphTexture!==null,outputColorSpace:c0===null?J.outputColorSpace:c0.isXRRenderTarget===!0?c0.texture.colorSpace:I8.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:s,matcap:I0,envMap:a,envMapMode:a&&c.mapping,envMapPMREM:E0,envMapMaxLod:E0?X8.length-1:null,envMapSize:E0?X8[0].width:null,aoMap:y,lightMap:w,bumpMap:g,normalMap:o,displacementMap:Y0,emissiveMap:N0,normalMapObjectSpace:o&&M.normalMapType===iX,normalMapTangentSpace:o&&M.normalMapType===aK,packedNormalMap:o&&M.normalMapType===aK&&iF(M.normalMap.format),metalnessMap:L0,roughnessMap:T0,anisotropy:T,anisotropyMap:z0,clearcoat:J8,clearcoatMap:_,clearcoatNormalMap:R,clearcoatRoughnessMap:v,diffuseRoughness:l0,diffuseRoughnessMap:i,dispersion:F8,retroreflection:M0,iridescence:G8,iridescenceMap:r,iridescenceThicknessMap:H0,sheen:r0,sheenColorMap:R0,sheenRoughnessMap:n,specularMap:m,specularColorMap:X0,specularIntensityMap:B0,transmission:x,transmissionMap:k,thicknessMap:J0,gradientMap:D0,opaque:M.transparent===!1&&M.blending===e7&&M.alphaToCoverage===!1,alphaMap:V0,alphaTest:f0,alphaHash:S0,combine:M.combine,mapUv:s&&F(M.map.channel),aoMapUv:y&&F(M.aoMap.channel),lightMapUv:w&&F(M.lightMap.channel),bumpMapUv:g&&F(M.bumpMap.channel),normalMapUv:o&&F(M.normalMap.channel),displacementMapUv:Y0&&F(M.displacementMap.channel),emissiveMapUv:N0&&F(M.emissiveMap.channel),metalnessMapUv:L0&&F(M.metalnessMap.channel),roughnessMapUv:T0&&F(M.roughnessMap.channel),anisotropyMapUv:z0&&F(M.anisotropyMap.channel),clearcoatMapUv:_&&F(M.clearcoatMap.channel),clearcoatNormalMapUv:R&&F(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&F(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:i&&F(M.diffuseRoughnessMap.channel),iridescenceMapUv:r&&F(M.iridescenceMap.channel),iridescenceThicknessMapUv:H0&&F(M.iridescenceThicknessMap.channel),sheenColorMapUv:R0&&F(M.sheenColorMap.channel),sheenRoughnessMapUv:n&&F(M.sheenRoughnessMap.channel),specularMapUv:m&&F(M.specularMap.channel),specularColorMapUv:X0&&F(M.specularColorMap.channel),specularIntensityMapUv:B0&&F(M.specularIntensityMap.channel),transmissionMapUv:k&&F(M.transmissionMap.channel),thicknessMapUv:J0&&F(M.thicknessMap.channel),alphaMapUv:V0&&F(M.alphaMap.channel),vertexTangents:!!d.attributes.tangent&&(o||T),vertexNormals:!!d.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!d.attributes.color&&d.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!d.attributes.uv&&(s||V0),fog:!!h,useFog:M.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||d.attributes.normal===void 0&&o===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:$0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:d.attributes.position!==void 0,morphTargets:d.morphAttributes.position!==void 0,morphNormals:d.morphAttributes.normal!==void 0,morphColors:d.morphAttributes.color!==void 0,morphTargetsCount:w0,morphTextureStride:k0,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:l.filter((y0)=>y0.texture!==null).length,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:M.dithering,shadowMapEnabled:J.shadowMap.enabled&&S.length>0,shadowMapType:J.shadowMap.type,toneMapping:P0,decodeVideoTexture:s&&M.map.isVideoTexture===!0&&I8.getTransfer(M.map.colorSpace)===g8,decodeVideoTextureEmissive:N0&&M.emissiveMap.isVideoTexture===!0&&I8.getTransfer(M.emissiveMap.colorSpace)===g8,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===o8,flipSided:M.side===kJ,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:m0&&M.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(m0&&M.extensions.multiDraw===!0||_0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return s0.vertexUv1s=H.has(1),s0.vertexUv2s=H.has(2),s0.vertexUv3s=H.has(3),H.clear(),s0}function L(M){let B=[];if(M.shaderID)B.push(M.shaderID);else B.push(M.customVertexShaderID),B.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let S in M.defines)B.push(S),B.push(M.defines[S]);if(M.isRawShaderMaterial===!1)O(B,M),q(B,M);return B.push(M.customProgramCacheKey),B.join()}function O(M,B){M.push(B.precision),M.push(B.outputColorSpace),M.push(B.envMapMode),M.push(B.envMapPMREM),M.push(B.envMapMaxLod),M.push(B.envMapSize),M.push(B.mapUv),M.push(B.alphaMapUv),M.push(B.lightMapUv),M.push(B.aoMapUv),M.push(B.bumpMapUv),M.push(B.normalMapUv),M.push(B.displacementMapUv),M.push(B.emissiveMapUv),M.push(B.metalnessMapUv),M.push(B.roughnessMapUv),M.push(B.anisotropyMapUv),M.push(B.clearcoatMapUv),M.push(B.clearcoatNormalMapUv),M.push(B.clearcoatRoughnessMapUv),M.push(B.diffuseRoughnessMapUv),M.push(B.iridescenceMapUv),M.push(B.iridescenceThicknessMapUv),M.push(B.sheenColorMapUv),M.push(B.sheenRoughnessMapUv),M.push(B.specularMapUv),M.push(B.specularColorMapUv),M.push(B.specularIntensityMapUv),M.push(B.transmissionMapUv),M.push(B.thicknessMapUv),M.push(B.combine),M.push(B.fogExp2),M.push(B.sizeAttenuation),M.push(B.morphTargetsCount),M.push(B.numSunLights),M.push(B.numDirLights),M.push(B.numPointLights),M.push(B.numSpotLights),M.push(B.numSpotLightMaps),M.push(B.numHemiLights),M.push(B.numRectAreaLights),M.push(B.numSunLightShadows),M.push(B.numDirLightShadows),M.push(B.numPointLightShadows),M.push(B.numSpotLightShadows),M.push(B.numSpotLightShadowsWithMaps),M.push(B.numLightProbeGrids),M.push(B.shadowMapType),M.push(B.toneMapping),M.push(B.numClippingPlanes),M.push(B.numClipIntersection),M.push(B.depthPacking)}function q(M,B){if(W.disableAll(),B.instancing)W.enable(0);if(B.instancingColor)W.enable(1);if(B.instancingMorph)W.enable(2);if(B.matcap)W.enable(3);if(B.envMap)W.enable(4);if(B.normalMapObjectSpace)W.enable(5);if(B.normalMapTangentSpace)W.enable(6);if(B.clearcoat)W.enable(7);if(B.iridescence)W.enable(8);if(B.alphaTest)W.enable(9);if(B.vertexColors)W.enable(10);if(B.vertexAlphas)W.enable(11);if(B.vertexUv1s)W.enable(12);if(B.vertexUv2s)W.enable(13);if(B.vertexUv3s)W.enable(14);if(B.vertexTangents)W.enable(15);if(B.anisotropy)W.enable(16);if(B.alphaHash)W.enable(17);if(B.batching)W.enable(18);if(B.dispersion)W.enable(19);if(B.retroreflection)W.enable(24);if(B.diffuseRoughness)W.enable(25);if(B.batchingColor)W.enable(20);if(B.gradientMap)W.enable(21);if(B.packedNormalMap)W.enable(22);if(B.vertexNormals)W.enable(23);if(M.push(W.mask),W.disableAll(),B.fog)W.enable(0);if(B.useFog)W.enable(1);if(B.flatShading)W.enable(2);if(B.logarithmicDepthBuffer)W.enable(3);if(B.reversedDepthBuffer)W.enable(4);if(B.skinning)W.enable(5);if(B.morphTargets)W.enable(6);if(B.morphNormals)W.enable(7);if(B.morphColors)W.enable(8);if(B.premultipliedAlpha)W.enable(9);if(B.shadowMapEnabled)W.enable(10);if(B.doubleSided)W.enable(11);if(B.flipSided)W.enable(12);if(B.useDepthPacking)W.enable(13);if(B.dithering)W.enable(14);if(B.transmission)W.enable(15);if(B.sheen)W.enable(16);if(B.opaque)W.enable(17);if(B.pointsUvs)W.enable(18);if(B.decodeVideoTexture)W.enable(19);if(B.decodeVideoTextureEmissive)W.enable(20);if(B.alphaToCoverage)W.enable(21);if(B.numLightProbeGrids>0)W.enable(22);if(B.hasPositionAttribute)W.enable(23);M.push(W.mask)}function V(M){let B=N[M.type],S;if(B){let f=A6[B];S=f9.clone(f.uniforms)}else S=M.uniforms;return S}function I(M,B){let S=G.get(B);if(S!==void 0)++S.usedTimes;else S=new nF(J,B,M,K),U.push(S),G.set(B,S);return S}function C(M){if(--M.usedTimes===0){let B=U.indexOf(M);U[B]=U[U.length-1],U.pop(),G.delete(M.cacheKey),M.destroy()}}function A(M){X.remove(M)}function P(){X.dispose()}return{getParameters:D,getProgramCacheKey:L,getUniforms:V,acquireProgram:I,releaseProgram:C,releaseShaderCache:A,programs:U,dispose:P}}function aF(){let J=new WeakMap;function Q(W){return J.has(W)}function Z(W){let X=J.get(W);if(X===void 0)X={},J.set(W,X);return X}function $(W){J.delete(W)}function K(W,X,H){J.get(W)[X]=H}function Y(){J=new WeakMap}return{has:Q,get:Z,remove:$,update:K,dispose:Y}}function rF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function fH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function bH(){let J=[],Q=0,Z=[],$=[],K=[];function Y(){Q=0,Z.length=0,$.length=0,K.length=0}function W(N){let F=0;if(N.isInstancedMesh)F+=2;if(N.isSkinnedMesh)F+=1;return F}function X(N,F,D,L,O,q){let V=J[Q];if(V===void 0)V={id:N.id,object:N,geometry:F,material:D,materialVariant:W(N),groupOrder:L,renderOrder:N.renderOrder,z:O,group:q},J[Q]=V;else V.id=N.id,V.object=N,V.geometry=F,V.material=D,V.materialVariant=W(N),V.groupOrder=L,V.renderOrder=N.renderOrder,V.z=O,V.group=q;return Q++,V}function H(N,F,D,L,O,q,V){if(V.reversedDepth===!0)O=-O;let I=X(N,F,D,L,O,q);if(D.transmission>0)$.push(I);else if(D.transparent===!0)K.push(I);else Z.push(I)}function U(N,F,D,L,O,q){let V=X(N,F,D,L,O,q);if(D.transmission>0)$.unshift(V);else if(D.transparent===!0)K.unshift(V);else Z.unshift(V)}function G(N,F){if(Z.length>1)Z.sort(N||rF);if($.length>1)$.sort(F||fH);if(K.length>1)K.sort(F||fH)}function E(){for(let N=Q,F=J.length;N<F;N++){let D=J[N];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:Z,transmissive:$,transparent:K,init:Y,push:H,unshift:U,finish:E,sort:G}}function tF(){let J=new WeakMap;function Q($,K){let Y=J.get($),W;if(Y===void 0)W=new bH,J.set($,[W]);else if(K>=Y.length)W=new bH,Y.push(W);else W=Y[K];return W}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function eF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={direction:new u,color:new u0};break;case"SpotLight":Z={position:new u,direction:new u,color:new u0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new u,color:new u0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new u,skyColor:new u0,groundColor:new u0};break;case"RectAreaLight":Z={color:new u0,position:new u,halfWidth:new u,halfHeight:new u};break}return J[Q.id]=Z,Z}}}function JO(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var QO=0;function ZO(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function $O(J){let Q=new eF,Z=JO(),$={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new u,Y=new w8,W=new w8;function X(U){let G=0,E=0,N=0,F=0,D=0,L=0,O=0,q=0,V=0,I=0,C=0,A=0,P=0,M=0,B=0,S=0;U.sort(ZO);for(let j=0,l=U.length;j<l;j++){let h=U[j],d=h.color,Z0=h.intensity,U0=h.distance,c=null;if(h.shadow&&h.shadow.map)if(h.shadow.map.texture.format===T9)c=h.shadow.map.texture;else c=h.shadow.map.depthTexture||h.shadow.map.texture;if(h.isAmbientLight)G+=d.r*Z0,E+=d.g*Z0,N+=d.b*Z0;else if(h.isSunLight){let W0=Q.get(h);if(W0.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let Q0=h.shadow,O0=Z.get(h);O0.shadowIntensity=Q0.intensity,O0.shadowBias=Q0.bias,O0.shadowNormalBias=Q0.normalBias,O0.shadowRadius=Q0.radius,O0.shadowMapSize.copy(Q0.mapSize).multiply(Q0.getFrameExtents()),$.sunShadow[D]=O0,$.sunShadowMap[D]=c;let w0=Q0.getViewportCount();for(let k0=0;k0<w0;k0++)$.sunShadowMatrix[L+k0]=Q0.getMatrix(k0),$.sunShadowCascade[L+k0]=Q0._cascadeData[k0];L+=w0,D++}$.sun[F]=W0,F++}else if(h.isDirectionalLight){let W0=Q.get(h);if(W0.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let Q0=h.shadow,O0=Z.get(h);O0.shadowIntensity=Q0.intensity,O0.shadowBias=Q0.bias,O0.shadowNormalBias=Q0.normalBias,O0.shadowRadius=Q0.radius,O0.shadowMapSize=Q0.mapSize,$.directionalShadow[O]=O0,$.directionalShadowMap[O]=c,$.directionalShadowMatrix[O]=h.shadow.matrix,A++}$.directional[O]=W0,O++}else if(h.isSpotLight){let W0=Q.get(h);W0.position.setFromMatrixPosition(h.matrixWorld),W0.color.copy(d).multiplyScalar(Z0),W0.distance=U0,W0.coneCos=Math.cos(h.angle),W0.penumbraCos=Math.cos(h.angle*(1-h.penumbra)),W0.decay=h.decay,$.spot[V]=W0;let Q0=h.shadow;if(h.map){if($.spotLightMap[B]=h.map,B++,Q0.updateMatrices(h),h.castShadow)S++}if($.spotLightMatrix[V]=Q0.matrix,h.castShadow){let O0=Z.get(h);O0.shadowIntensity=Q0.intensity,O0.shadowBias=Q0.bias,O0.shadowNormalBias=Q0.normalBias,O0.shadowRadius=Q0.radius,O0.shadowMapSize=Q0.mapSize,$.spotShadow[V]=O0,$.spotShadowMap[V]=c,M++}V++}else if(h.isRectAreaLight){let W0=Q.get(h);W0.color.copy(d).multiplyScalar(Z0),W0.halfWidth.set(h.width*0.5,0,0),W0.halfHeight.set(0,h.height*0.5,0),$.rectArea[I]=W0,I++}else if(h.isPointLight){let W0=Q.get(h);if(W0.color.copy(h.color).multiplyScalar(h.intensity),W0.distance=h.distance,W0.decay=h.decay,h.castShadow){let Q0=h.shadow,O0=Z.get(h);O0.shadowIntensity=Q0.intensity,O0.shadowBias=Q0.bias,O0.shadowNormalBias=Q0.normalBias,O0.shadowRadius=Q0.radius,O0.shadowMapSize=Q0.mapSize,O0.shadowCameraNear=Q0.camera.near,O0.shadowCameraFar=Q0.camera.far,$.pointShadow[q]=O0,$.pointShadowMap[q]=c,$.pointShadowMatrix[q]=h.shadow.matrix,P++}$.point[q]=W0,q++}else if(h.isHemisphereLight){let W0=Q.get(h);W0.skyColor.copy(h.color).multiplyScalar(Z0),W0.groundColor.copy(h.groundColor).multiplyScalar(Z0),$.hemi[C]=W0,C++}}if(I>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=h0.LTC_FLOAT_1,$.rectAreaLTC2=h0.LTC_FLOAT_2;else $.rectAreaLTC1=h0.LTC_HALF_1,$.rectAreaLTC2=h0.LTC_HALF_2;$.ambient[0]=G,$.ambient[1]=E,$.ambient[2]=N;let f=$.hash;if(f.sunLength!==F||f.directionalLength!==O||f.pointLength!==q||f.spotLength!==V||f.rectAreaLength!==I||f.hemiLength!==C||f.numSunShadows!==D||f.numDirectionalShadows!==A||f.numPointShadows!==P||f.numSpotShadows!==M||f.numSpotMaps!==B)$.sun.length=F,$.directional.length=O,$.spot.length=V,$.rectArea.length=I,$.point.length=q,$.hemi.length=C,$.sunShadow.length=D,$.sunShadowMap.length=D,$.sunShadowMatrix.length=L,$.sunShadowCascade.length=L,$.directionalShadow.length=A,$.directionalShadowMap.length=A,$.directionalShadowMatrix.length=A,$.pointShadow.length=P,$.pointShadowMap.length=P,$.pointShadowMatrix.length=P,$.spotShadow.length=M,$.spotShadowMap.length=M,$.spotLightMatrix.length=M+B-S,$.spotLightMap.length=B,$.numSpotLightShadowsWithMaps=S,f.sunLength=F,f.directionalLength=O,f.pointLength=q,f.spotLength=V,f.rectAreaLength=I,f.hemiLength=C,f.numSunShadows=D,f.numDirectionalShadows=A,f.numPointShadows=P,f.numSpotShadows=M,f.numSpotMaps=B,$.version=QO++}function H(U,G){let E=0,N=0,F=0,D=0,L=0,O=0,q=G.matrixWorldInverse;for(let V=0,I=U.length;V<I;V++){let C=U[V];if(C.isSunLight){let A=$.sun[E];A.direction.setFromMatrixPosition(C.matrixWorld),A.direction.transformDirection(q),E++}else if(C.isDirectionalLight){let A=$.directional[N];A.direction.setFromMatrixPosition(C.matrixWorld),K.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(K),A.direction.transformDirection(q),N++}else if(C.isSpotLight){let A=$.spot[D];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(q),A.direction.setFromMatrixPosition(C.matrixWorld),K.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(K),A.direction.transformDirection(q),D++}else if(C.isRectAreaLight){let A=$.rectArea[L];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(q),W.identity(),Y.copy(C.matrixWorld),Y.premultiply(q),W.extractRotation(Y),A.halfWidth.set(C.width*0.5,0,0),A.halfHeight.set(0,C.height*0.5,0),A.halfWidth.applyMatrix4(W),A.halfHeight.applyMatrix4(W),L++}else if(C.isPointLight){let A=$.point[F];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(q),F++}else if(C.isHemisphereLight){let A=$.hemi[O];A.direction.setFromMatrixPosition(C.matrixWorld),A.direction.transformDirection(q),O++}}}return{setup:X,setupView:H,state:$}}function hH(J){let Q=new $O(J),Z=[],$=[],K=[];function Y(E){G.camera=E,Z.length=0,$.length=0,K.length=0}function W(E){if(E.isLightProbeGrid)K.push(E);else Z.push(E)}function X(E){$.push(E)}function H(){Q.setup(Z),K.sort((E,N)=>E.priority-N.priority||E.id-N.id)}function U(E){Q.setupView(Z,E)}let G={lightsArray:Z,shadowsArray:$,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:Y,state:G,setupLights:H,setupLightsView:U,pushLight:W,pushShadow:X}}function KO(J){let Q=new WeakMap;function Z(K,Y=0){let W=Q.get(K),X;if(W===void 0)X=new hH(J),Q.set(K,[X]);else if(Y>=W.length)X=new hH(J),W.push(X);else X=W[Y];return X}function $(){Q=new WeakMap}return{get:Z,dispose:$}}var YO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WO=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,XO=[new u(1,0,0),new u(-1,0,0),new u(0,1,0),new u(0,-1,0),new u(0,0,1),new u(0,0,-1)],HO=[new u(0,-1,0),new u(0,-1,0),new u(0,0,1),new u(0,0,-1),new u(0,-1,0),new u(0,-1,0)],xH=new w8,RQ=new u,fY=new u;function UO(J,Q,Z){let $=new z9,K=new F0,Y=new F0,W=new f8,X=new RY,H=new LY,U={},G=Z.maxTextureSize,E={[Q9]:kJ,[kJ]:Q9,[o8]:o8},N=new QJ({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F0},radius:{value:4}},vertexShader:YO,fragmentShader:WO}),F=N.clone();F.defines.HORIZONTAL_PASS=1;let D=new p8;D.setAttribute("position",new KJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new e8(D,N),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=V9;let q=this.type;this.render=function(P,M,B){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(P.length===0)return;if(this.type===HX)Y8("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=V9;let S=J.getRenderTarget(),f=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),l=J.state;if(l.setBlending(h6),l.buffers.depth.getReversed()===!0)l.buffers.color.setClear(0,0,0,0);else l.buffers.color.setClear(1,1,1,1);l.buffers.depth.setTest(!0),l.setScissorTest(!1);let h=q!==this.type;if(h)M.traverse(function(d){if(d.material)if(Array.isArray(d.material))d.material.forEach((Z0)=>Z0.needsUpdate=!0);else d.material.needsUpdate=!0});for(let d=0,Z0=P.length;d<Z0;d++){let U0=P[d],c=U0.shadow;if(c===void 0){Y8("WebGLShadowMap:",U0,"has no shadow.");continue}if(c.autoUpdate===!1&&c.needsUpdate===!1)continue;K.copy(c.mapSize);let W0=c.getFrameExtents();if(K.multiply(W0),Y.copy(c.mapSize),K.x>G||K.y>G){if(K.x>G)Y.x=Math.floor(G/W0.x),K.x=Y.x*W0.x,c.mapSize.x=Y.x;if(K.y>G)Y.y=Math.floor(G/W0.y),K.y=Y.y*W0.y,c.mapSize.y=Y.y}let Q0=J.state.buffers.depth.getReversed();if(c.camera._reversedDepth=Q0,c.map===null||h===!0){if(c.map!==null){if(c.map.depthTexture!==null)c.map.depthTexture.dispose(),c.map.depthTexture=null;c.map.dispose()}if(this.type===O7){if(U0.isPointLight){Y8("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}c.map=new t8(K.x,K.y,{format:T9,type:YJ,minFilter:eJ,magFilter:eJ,generateMipmaps:!1}),c.map.texture.name=U0.name+".shadowMap",c.map.depthTexture=new C6(K.x,K.y,z6),c.map.depthTexture.name=U0.name+".shadowMapDepth",c.map.depthTexture.format=k9,c.map.depthTexture.compareFunction=null,c.map.depthTexture.minFilter=dJ,c.map.depthTexture.magFilter=dJ}else{if(U0.isPointLight)c.map=new aZ(K.x),c.map.depthTexture=new hZ(K.x,$9);else c.map=new t8(K.x,K.y),c.map.depthTexture=new C6(K.x,K.y,$9);if(c.map.depthTexture.name=U0.name+".shadowMap",c.map.depthTexture.format=k9,this.type===V9)c.map.depthTexture.compareFunction=Q0?JY:eK,c.map.depthTexture.minFilter=eJ,c.map.depthTexture.magFilter=eJ;else c.map.depthTexture.compareFunction=null,c.map.depthTexture.minFilter=dJ,c.map.depthTexture.magFilter=dJ}c.camera.updateProjectionMatrix()}if(c.map.isWebGLCubeRenderTarget!==!0&&(c.map.width!==K.x||c.map.height!==K.y))c.map.setSize(K.x,K.y);let O0=c.map.isWebGLCubeRenderTarget?6:c.getViewportCount();if(U0.isPointLight!==!0)c.updateMatrices(U0,B);let w0=(c.camera.layers.mask&4294967294)!==0?c.camera.layers:B.layers;for(let k0=0;k0<O0;k0++){let G0=c.getCamera(k0);if(U0.isPointLight){let{camera:q0,matrix:b0}=c,x0=U0.distance||q0.far;if(x0!==q0.far)q0.far=x0,q0.updateProjectionMatrix();RQ.setFromMatrixPosition(U0.matrixWorld),q0.position.copy(RQ),fY.copy(q0.position),fY.add(XO[k0]),q0.up.copy(HO[k0]),q0.lookAt(fY),q0.updateMatrixWorld(),b0.makeTranslation(-RQ.x,-RQ.y,-RQ.z),xH.multiplyMatrices(q0.projectionMatrix,q0.matrixWorldInverse),c._frustum.setFromProjectionMatrix(xH,q0.coordinateSystem,q0.reversedDepth)}if(c.map.isWebGLCubeRenderTarget)J.setRenderTarget(c.map,k0),J.clear();else{if(k0===0)J.setRenderTarget(c.map),J.clear();let q0=c.getViewport(k0);W.set(Y.x*q0.x,Y.y*q0.y,Y.x*q0.z,Y.y*q0.w),l.viewport(W)}$=c.getFrustum(k0),C(M,B,G0,U0,w0,this.type)}if(c.isPointLightShadow!==!0&&this.type===O7)V(c,B);c.needsUpdate=!1}q=this.type,O.needsUpdate=!1,J.setRenderTarget(S,f,j)};function V(P,M){let B=Q.update(L);if(N.defines.VSM_SAMPLES!==P.blurSamples)N.defines.VSM_SAMPLES=P.blurSamples,F.defines.VSM_SAMPLES=P.blurSamples,N.needsUpdate=!0,F.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new t8(K.x,K.y,{format:T9,type:YJ});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);N.uniforms.shadow_pass.value=P.map.depthTexture,N.uniforms.resolution.value.set(P.map.width,P.map.height),N.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(M,null,B,N,L,null),F.uniforms.shadow_pass.value=P.mapPass.texture,F.uniforms.resolution.value.set(P.map.width,P.map.height),F.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(M,null,B,F,L,null)}function I(P,M,B,S){let f=null,j=B.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(j!==void 0)f=j;else if(f=B.isPointLight===!0?H:X,J.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let l=f.uuid,h=M.uuid,d=U[l];if(d===void 0)d={},U[l]=d;let Z0=d[h];if(Z0===void 0)Z0=f.clone(),d[h]=Z0,M.addEventListener("dispose",A);f=Z0}if(f.visible=M.visible,f.wireframe=M.wireframe,S===O7)f.side=M.shadowSide!==null?M.shadowSide:M.side;else f.side=M.shadowSide!==null?M.shadowSide:E[M.side];if(f.alphaMap=M.alphaMap,f.alphaTest=M.alphaToCoverage===!0?0.5:M.alphaTest,f.map=M.map,f.clipShadows=M.clipShadows,f.clippingPlanes=M.clippingPlanes,f.clipIntersection=M.clipIntersection,f.displacementMap=M.displacementMap,f.displacementScale=M.displacementScale,f.displacementBias=M.displacementBias,f.wireframeLinewidth=M.wireframeLinewidth,f.linewidth=M.linewidth,B.isPointLight===!0&&f.isMeshDistanceMaterial===!0){let l=J.properties.get(f);l.light=B}return f}function C(P,M,B,S,f,j){if(P.visible===!1)return;if(P.layers.test(f)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&j===O7)&&(!P.frustumCulled||P.intersectsFrustum($))){P.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,P.matrixWorld);let d=Q.update(P),Z0=P.material;if(Array.isArray(Z0)){let U0=d.groups;for(let c=0,W0=U0.length;c<W0;c++){let Q0=U0[c],O0=Z0[Q0.materialIndex];if(O0&&O0.visible){let w0=I(P,O0,S,j);P.onBeforeShadow(J,P,M,B,d,w0,Q0),J.renderBufferDirect(B,null,d,w0,P,Q0),P.onAfterShadow(J,P,M,B,d,w0,Q0)}}}else if(Z0.visible){let U0=I(P,Z0,S,j);P.onBeforeShadow(J,P,M,B,d,U0,null),J.renderBufferDirect(B,null,d,U0,P,null),P.onAfterShadow(J,P,M,B,d,U0,null)}}}let h=P.children;for(let d=0,Z0=h.length;d<Z0;d++)C(h[d],M,B,S,f,j)}function A(P){P.target.removeEventListener("dispose",A);for(let B in U){let S=U[B],f=P.target.uuid;if(f in S)S[f].dispose(),delete S[f]}}}function GO(J,Q){function Z(){let k=!1,J0=new f8,D0=null,V0=new f8(0,0,0,0);return{setMask:function(f0){if(D0!==f0&&!k)J.colorMask(f0,f0,f0,f0),D0=f0},setLocked:function(f0){k=f0},setClear:function(f0,S0,m0,P0,X8){if(X8===!0)f0*=P0,S0*=P0,m0*=P0;if(J0.set(f0,S0,m0,P0),V0.equals(J0)===!1)J.clearColor(f0,S0,m0,P0),V0.copy(J0)},reset:function(){k=!1,D0=null,V0.set(-1,0,0,0)}}}function $(){let k=!1,J0=!1,D0=null,V0=null,f0=null;return{setReversed:function(S0){if(J0!==S0){let m0=Q.get("EXT_clip_control");if(S0)m0.clipControlEXT(m0.LOWER_LEFT_EXT,m0.ZERO_TO_ONE_EXT);else m0.clipControlEXT(m0.LOWER_LEFT_EXT,m0.NEGATIVE_ONE_TO_ONE_EXT);J0=S0;let P0=f0;f0=null,this.setClear(P0)}},getReversed:function(){return J0},setTest:function(S0){if(S0)$0(J.DEPTH_TEST);else Z8(J.DEPTH_TEST)},setMask:function(S0){if(D0!==S0&&!k)J.depthMask(S0),D0=S0},setFunc:function(S0){if(J0)S0=$H[S0];if(V0!==S0){switch(S0){case TX:J.depthFunc(J.NEVER);break;case wX:J.depthFunc(J.ALWAYS);break;case SX:J.depthFunc(J.LESS);break;case YK:J.depthFunc(J.LEQUAL);break;case jX:J.depthFunc(J.EQUAL);break;case vX:J.depthFunc(J.GEQUAL);break;case yX:J.depthFunc(J.GREATER);break;case fX:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}V0=S0}},setLocked:function(S0){k=S0},setClear:function(S0){if(f0!==S0){if(f0=S0,J0)S0=1-S0;J.clearDepth(S0)}},reset:function(){k=!1,D0=null,V0=null,f0=null,J0=!1}}}function K(){let k=!1,J0=null,D0=null,V0=null,f0=null,S0=null,m0=null,P0=null,X8=null;return{setTest:function(s0){if(!k)if(s0)$0(J.STENCIL_TEST);else Z8(J.STENCIL_TEST)},setMask:function(s0){if(J0!==s0&&!k)J.stencilMask(s0),J0=s0},setFunc:function(s0,y0,O8){if(D0!==s0||V0!==y0||f0!==O8)J.stencilFunc(s0,y0,O8),D0=s0,V0=y0,f0=O8},setOp:function(s0,y0,O8){if(S0!==s0||m0!==y0||P0!==O8)J.stencilOp(s0,y0,O8),S0=s0,m0=y0,P0=O8},setLocked:function(s0){k=s0},setClear:function(s0){if(X8!==s0)J.clearStencil(s0),X8=s0},reset:function(){k=!1,J0=null,D0=null,V0=null,f0=null,S0=null,m0=null,P0=null,X8=null}}}let Y=new Z,W=new $,X=new K,H={},U=new WeakMap,G={},E={},N={},F=new WeakMap,D=[],L=null,O=!1,q=null,V=null,I=null,C=null,A=null,P=null,M=null,B=new u0(0,0,0),S=0,f=!1,j=null,l=null,h=null,d=null,Z0=null,U0=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),c=!1,W0=0,Q0=J.getParameter(J.VERSION);if(Q0.indexOf("WebGL")!==-1)W0=parseFloat(/^WebGL (\d)/.exec(Q0)[1]),c=W0>=1;else if(Q0.indexOf("OpenGL ES")!==-1)W0=parseFloat(/^OpenGL ES (\d)/.exec(Q0)[1]),c=W0>=2;let O0=null,w0={},k0=J.getParameter(J.SCISSOR_BOX),G0=J.getParameter(J.VIEWPORT),q0=new f8().fromArray(k0),b0=new f8().fromArray(G0);function x0(k,J0,D0,V0){let f0=new Uint8Array(4),S0=J.createTexture();J.bindTexture(k,S0),J.texParameteri(k,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(k,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let m0=0;m0<D0;m0++)if(k===J.TEXTURE_3D||k===J.TEXTURE_2D_ARRAY)J.texImage3D(J0,0,J.RGBA,1,1,V0,0,J.RGBA,J.UNSIGNED_BYTE,f0);else J.texImage2D(J0+m0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,f0);return S0}let c0={};c0[J.TEXTURE_2D]=x0(J.TEXTURE_2D,J.TEXTURE_2D,1),c0[J.TEXTURE_CUBE_MAP]=x0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),c0[J.TEXTURE_2D_ARRAY]=x0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),c0[J.TEXTURE_3D]=x0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),W.setClear(1),X.setClear(0),$0(J.DEPTH_TEST),W.setFunc(YK),o(!1),Y0(ZK),$0(J.CULL_FACE),w(h6);function $0(k){if(G[k]!==!0)J.enable(k),G[k]=!0}function Z8(k){if(G[k]!==!1)J.disable(k),G[k]=!1}function _0(k,J0){if(k===J.FRAMEBUFFER){if(N[J.DRAW_FRAMEBUFFER]===J0&&N[J.READ_FRAMEBUFFER]===J0)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,J0),N[J.DRAW_FRAMEBUFFER]=J0,N[J.READ_FRAMEBUFFER]=J0,!0}if(N[k]===J0)return!1;return J.bindFramebuffer(k,J0),N[k]=J0,!0}function s(k){if(k===J.FRAMEBUFFER)k=J.DRAW_FRAMEBUFFER;return N[k]||null}function I0(k,J0){let D0=D,V0=!1;if(k){if(D0=F.get(J0),D0===void 0)D0=[],F.set(J0,D0);let f0=k.textures;if(D0.length!==f0.length||D0[0]!==J.COLOR_ATTACHMENT0){for(let S0=0,m0=f0.length;S0<m0;S0++)D0[S0]=J.COLOR_ATTACHMENT0+S0;D0.length=f0.length,V0=!0}}else if(D0[0]!==J.BACK)D0[0]=J.BACK,V0=!0;if(V0)J.drawBuffers(D0)}function a(k){if(L!==k)return J.useProgram(k),L=k,!0;return!1}let E0={[D7]:J.FUNC_ADD,[GX]:J.FUNC_SUBTRACT,[EX]:J.FUNC_REVERSE_SUBTRACT};E0[NX]=J.MIN,E0[FX]=J.MAX;let y={[OX]:J.ZERO,[DX]:J.ONE,[qX]:J.SRC_COLOR,[RX]:J.SRC_ALPHA,[CX]:J.SRC_ALPHA_SATURATE,[_X]:J.DST_COLOR,[BX]:J.DST_ALPHA,[MX]:J.ONE_MINUS_SRC_COLOR,[LX]:J.ONE_MINUS_SRC_ALPHA,[zX]:J.ONE_MINUS_DST_COLOR,[IX]:J.ONE_MINUS_DST_ALPHA,[VX]:J.CONSTANT_COLOR,[AX]:J.ONE_MINUS_CONSTANT_COLOR,[PX]:J.CONSTANT_ALPHA,[kX]:J.ONE_MINUS_CONSTANT_ALPHA};function w(k,J0,D0,V0,f0,S0,m0,P0,X8,s0){if(k===h6){if(O===!0)Z8(J.BLEND),O=!1;return}if(O===!1)$0(J.BLEND),O=!0;if(k!==UX){if(k!==q||s0!==f){if(V!==D7||A!==D7)J.blendEquation(J.FUNC_ADD),V=D7,A=D7;if(s0)switch(k){case e7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case JQ:J.blendFunc(J.ONE,J.ONE);break;case $K:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case KK:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:K8("WebGLState: Invalid blending: ",k);break}else switch(k){case e7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case JQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case $K:K8("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case KK:K8("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:K8("WebGLState: Invalid blending: ",k);break}I=null,C=null,P=null,M=null,B.set(0,0,0),S=0,q=k,f=s0}return}if(f0=f0||J0,S0=S0||D0,m0=m0||V0,J0!==V||f0!==A)J.blendEquationSeparate(E0[J0],E0[f0]),V=J0,A=f0;if(D0!==I||V0!==C||S0!==P||m0!==M)J.blendFuncSeparate(y[D0],y[V0],y[S0],y[m0]),I=D0,C=V0,P=S0,M=m0;if(P0.equals(B)===!1||X8!==S)J.blendColor(P0.r,P0.g,P0.b,X8),B.copy(P0),S=X8;q=k,f=!1}function g(k,J0){k.side===o8?Z8(J.CULL_FACE):$0(J.CULL_FACE);let D0=k.side===kJ;if(J0)D0=!D0;o(D0),k.blending===e7&&k.transparent===!1?w(h6):w(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),W.setFunc(k.depthFunc),W.setTest(k.depthTest),W.setMask(k.depthWrite),Y.setMask(k.colorWrite);let V0=k.stencilWrite;if(X.setTest(V0),V0)X.setMask(k.stencilWriteMask),X.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),X.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass);L0(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$0(J.SAMPLE_ALPHA_TO_COVERAGE):Z8(J.SAMPLE_ALPHA_TO_COVERAGE)}function o(k){if(j!==k){if(k)J.frontFace(J.CW);else J.frontFace(J.CCW);j=k}}function Y0(k){if(k!==WX){if($0(J.CULL_FACE),k!==l)if(k===ZK)J.cullFace(J.BACK);else if(k===XX)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else Z8(J.CULL_FACE);l=k}function N0(k){if(k!==h){if(c)J.lineWidth(k);h=k}}function L0(k,J0,D0){if(k){if($0(J.POLYGON_OFFSET_FILL),d!==J0||Z0!==D0){if(d=J0,Z0=D0,W.getReversed())J0=-J0,D0=-D0;J.polygonOffset(J0,D0)}}else Z8(J.POLYGON_OFFSET_FILL)}function T0(k){if(k)$0(J.SCISSOR_TEST);else Z8(J.SCISSOR_TEST)}function T(k){if(k===void 0)k=J.TEXTURE0+U0-1;if(O0!==k)J.activeTexture(k),O0=k}function J8(k,J0,D0){if(D0===void 0)if(O0===null)D0=J.TEXTURE0+U0-1;else D0=O0;let V0=w0[D0];if(V0===void 0)V0={type:void 0,texture:void 0},w0[D0]=V0;if(V0.type!==k||V0.texture!==J0){if(O0!==D0)J.activeTexture(D0),O0=D0;J.bindTexture(k,J0||c0[k]),V0.type=k,V0.texture=J0}}function l0(){let k=w0[O0];if(k!==void 0&&k.type!==void 0)J.bindTexture(k.type,null),k.type=void 0,k.texture=void 0}function F8(){try{J.compressedTexImage2D(...arguments)}catch(k){K8("WebGLState:",k)}}function M0(){try{J.compressedTexImage3D(...arguments)}catch(k){K8("WebGLState:",k)}}function G8(){try{J.texSubImage2D(...arguments)}catch(k){K8("WebGLState:",k)}}function r0(){try{J.texSubImage3D(...arguments)}catch(k){K8("WebGLState:",k)}}function x(){try{J.compressedTexSubImage2D(...arguments)}catch(k){K8("WebGLState:",k)}}function z0(){try{J.compressedTexSubImage3D(...arguments)}catch(k){K8("WebGLState:",k)}}function _(){try{J.texStorage2D(...arguments)}catch(k){K8("WebGLState:",k)}}function R(){try{J.texStorage3D(...arguments)}catch(k){K8("WebGLState:",k)}}function v(){try{J.texImage2D(...arguments)}catch(k){K8("WebGLState:",k)}}function i(){try{J.texImage3D(...arguments)}catch(k){K8("WebGLState:",k)}}function r(k){if(E[k]!==void 0)return E[k];else return J.getParameter(k)}function H0(k,J0){if(E[k]!==J0)J.pixelStorei(k,J0),E[k]=J0}function R0(k){if(q0.equals(k)===!1)J.scissor(k.x,k.y,k.z,k.w),q0.copy(k)}function n(k){if(b0.equals(k)===!1)J.viewport(k.x,k.y,k.z,k.w),b0.copy(k)}function m(k,J0){let D0=U.get(J0);if(D0===void 0)D0=new WeakMap,U.set(J0,D0);let V0=D0.get(k);if(V0===void 0)V0=J.getUniformBlockIndex(J0,k.name),J.uniformBlockBinding(J0,V0,V0),D0.set(k,V0)}function X0(k,J0,D0){let f0=U.get(J0).get(k);if(H[f0]!==D0)J.bindBufferBase(J.UNIFORM_BUFFER,f0,D0),H[f0]=D0}function B0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),W.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},E={},O0=null,w0={},N={},H={},F=new WeakMap,D=[],L=null,O=!1,q=null,V=null,I=null,C=null,A=null,P=null,M=null,B=new u0(0,0,0),S=0,f=!1,j=null,l=null,h=null,d=null,Z0=null,q0.set(0,0,J.canvas.width,J.canvas.height),b0.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),W.reset(),X.reset()}return{buffers:{color:Y,depth:W,stencil:X},enable:$0,disable:Z8,bindFramebuffer:_0,getBoundFramebuffer:s,drawBuffers:I0,useProgram:a,setBlending:w,setMaterial:g,setFlipSided:o,setCullFace:Y0,setLineWidth:N0,setPolygonOffset:L0,setScissorTest:T0,activeTexture:T,bindTexture:J8,unbindTexture:l0,compressedTexImage2D:F8,compressedTexImage3D:M0,texImage2D:v,texImage3D:i,pixelStorei:H0,getParameter:r,updateUBOMapping:m,uniformBlockBinding:X0,texStorage2D:_,texStorage3D:R,texSubImage2D:G8,texSubImage3D:r0,compressedTexSubImage2D:x,compressedTexSubImage3D:z0,scissor:R0,viewport:n,reset:B0}}function EO(J,Q,Z,$,K,Y,W){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new F0,G=new WeakMap,E=new Set,N,F=new WeakMap,D=new Set,L=new FinalizationRegistry((_)=>D.delete(_)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(_){}function q(_,R){return O?new OffscreenCanvas(_,R):o7("canvas")}function V(_,R,v){let i=1,r=z0(_);if(r.width>v||r.height>v)i=v/Math.max(r.width,r.height);if(i<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let H0=Math.floor(i*r.width),R0=Math.floor(i*r.height);if(N===void 0)N=q(H0,R0);let n=R?q(H0,R0):N;return n.width=H0,n.height=R0,n.getContext("2d").drawImage(_,0,0,H0,R0),Y8("WebGLRenderer: Texture has been resized from ("+r.width+"x"+r.height+") to ("+H0+"x"+R0+")."),n}else{if("data"in _)Y8("WebGLRenderer: Image in DataTexture is too big ("+r.width+"x"+r.height+").");return _}return _}function I(_){if(_.type===z6&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return _.generateMipmaps}function C(_){J.generateMipmap(_)}function A(_){if(_.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(_.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function P(_,R,v,i,r,H0=!1){if(_!==null){if(J[_]!==void 0)return J[_];Y8("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let R0;if(i){if(R0=Q.get("EXT_texture_norm16"),!R0)Y8("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let n=R;if(R===J.RED){if(v===J.FLOAT)n=J.R32F;if(v===J.HALF_FLOAT)n=J.R16F;if(v===J.UNSIGNED_BYTE)n=J.R8;if(v===J.UNSIGNED_SHORT&&R0)n=R0.R16_EXT;if(v===J.SHORT&&R0)n=R0.R16_SNORM_EXT}if(R===J.RED_INTEGER){if(v===J.UNSIGNED_BYTE)n=J.R8UI;if(v===J.UNSIGNED_SHORT)n=J.R16UI;if(v===J.UNSIGNED_INT)n=J.R32UI;if(v===J.BYTE)n=J.R8I;if(v===J.SHORT)n=J.R16I;if(v===J.INT)n=J.R32I}if(R===J.RG){if(v===J.FLOAT)n=J.RG32F;if(v===J.HALF_FLOAT)n=J.RG16F;if(v===J.UNSIGNED_BYTE)n=J.RG8;if(v===J.UNSIGNED_SHORT&&R0)n=R0.RG16_EXT;if(v===J.SHORT&&R0)n=R0.RG16_SNORM_EXT}if(R===J.RG_INTEGER){if(v===J.UNSIGNED_BYTE)n=J.RG8UI;if(v===J.UNSIGNED_SHORT)n=J.RG16UI;if(v===J.UNSIGNED_INT)n=J.RG32UI;if(v===J.BYTE)n=J.RG8I;if(v===J.SHORT)n=J.RG16I;if(v===J.INT)n=J.RG32I}if(R===J.RGB_INTEGER){if(v===J.UNSIGNED_BYTE)n=J.RGB8UI;if(v===J.UNSIGNED_SHORT)n=J.RGB16UI;if(v===J.UNSIGNED_INT)n=J.RGB32UI;if(v===J.BYTE)n=J.RGB8I;if(v===J.SHORT)n=J.RGB16I;if(v===J.INT)n=J.RGB32I}if(R===J.RGBA_INTEGER){if(v===J.UNSIGNED_BYTE)n=J.RGBA8UI;if(v===J.UNSIGNED_SHORT)n=J.RGBA16UI;if(v===J.UNSIGNED_INT)n=J.RGBA32UI;if(v===J.BYTE)n=J.RGBA8I;if(v===J.SHORT)n=J.RGBA16I;if(v===J.INT)n=J.RGBA32I}if(R===J.RGB){if(v===J.UNSIGNED_SHORT&&R0)n=R0.RGB16_EXT;if(v===J.SHORT&&R0)n=R0.RGB16_SNORM_EXT;if(v===J.UNSIGNED_INT_5_9_9_9_REV)n=J.RGB9_E5;if(v===J.UNSIGNED_INT_10F_11F_11F_REV)n=J.R11F_G11F_B10F}if(R===J.RGBA){let m=H0?tK:I8.getTransfer(r);if(v===J.FLOAT)n=J.RGBA32F;if(v===J.HALF_FLOAT)n=J.RGBA16F;if(v===J.UNSIGNED_BYTE)n=m===g8?J.SRGB8_ALPHA8:J.RGBA8;if(v===J.UNSIGNED_SHORT&&R0)n=R0.RGBA16_EXT;if(v===J.SHORT&&R0)n=R0.RGBA16_SNORM_EXT;if(v===J.UNSIGNED_SHORT_4_4_4_4)n=J.RGBA4;if(v===J.UNSIGNED_SHORT_5_5_5_1)n=J.RGB5_A1}if(n===J.R16F||n===J.R32F||n===J.RG16F||n===J.RG32F||n===J.RGBA16F||n===J.RGBA32F)Q.get("EXT_color_buffer_float");return n}function M(_,R){let v;if(_){if(R===null||R===$9||R===P9)v=J.DEPTH24_STENCIL8;else if(R===z6)v=J.DEPTH32F_STENCIL8;else if(R===KQ)v=J.DEPTH24_STENCIL8,Y8("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===$9||R===P9)v=J.DEPTH_COMPONENT24;else if(R===z6)v=J.DEPTH_COMPONENT32F;else if(R===KQ)v=J.DEPTH_COMPONENT16;return v}function B(_,R){if(I(_)===!0||_.isFramebufferTexture&&_.minFilter!==dJ&&_.minFilter!==eJ)return Math.log2(Math.max(R.width,R.height))+1;else if(_.mipmaps.length>0)return _.mipmaps.length;else if(_.isCompressedTexture&&Array.isArray(_.image))return R.mipmaps.length;else return 1}function S(_){let R=new WeakRef(_);$.get(_).__ref=R,D.add(R),L.register(_,R,R)}function f(_){let R=$.get(_).__ref;if(R===void 0)return;D.delete(R),L.unregister(R)}function j(_){h(_.target)}function l(_){d(_.target)}function h(_){if(_.removeEventListener("dispose",j),f(_),U0(_),_.isVideoTexture)G.delete(_);if(_.isHTMLTexture)E.delete(_)}function d(_){_.removeEventListener("dispose",l),f(_),W0(_)}function Z0(){for(let _ of D){let R=_.deref();if(R===void 0)continue;if(R.isRenderTarget===!0)d(R);else h(R)}D.clear(),E.clear()}function U0(_){let R=$.get(_);if(R.__webglInit===void 0)return;let v=_.source,i=F.get(v);if(i){let r=i[R.__cacheKey];if(r.usedTimes--,r.usedTimes===0)c(_);if(Object.keys(i).length===0)F.delete(v)}$.remove(_)}function c(_){let R=$.get(_);J.deleteTexture(R.__webglTexture);let v=_.source,i=F.get(v);delete i[R.__cacheKey],W.memory.textures--}function W0(_){let R=$.get(_);if(R.__depthDisposeCallback)R.__depthDisposeCallback();let v=_.depthTexture;if(v&&v.renderTarget===_)h(v);if(_.isWebGLCubeRenderTarget)for(let r=0;r<6;r++){if(Array.isArray(R.__webglFramebuffer[r]))for(let H0=0;H0<R.__webglFramebuffer[r].length;H0++)J.deleteFramebuffer(R.__webglFramebuffer[r][H0]);else J.deleteFramebuffer(R.__webglFramebuffer[r]);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer[r])}else{if(Array.isArray(R.__webglFramebuffer))for(let r=0;r<R.__webglFramebuffer.length;r++)J.deleteFramebuffer(R.__webglFramebuffer[r]);else J.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)J.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let r=0;r<R.__webglColorRenderbuffer.length;r++)if(R.__webglColorRenderbuffer[r])J.deleteRenderbuffer(R.__webglColorRenderbuffer[r])}if(R.__webglDepthRenderbuffer)J.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let i=_.textures;for(let r=0,H0=i.length;r<H0;r++){let R0=$.get(i[r]);if(R0.__webglTexture)J.deleteTexture(R0.__webglTexture),W.memory.textures--;$.remove(i[r])}$.remove(_)}let Q0=0;function O0(){Q0=0}function w0(){return Q0}function k0(_){Q0=_}function G0(){let _=Q0;if(_>=K.maxTextures)Y8("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+K.maxTextures);return Q0+=1,_}function q0(_){let R=[];return R.push(_.wrapS),R.push(_.wrapT),R.push(_.wrapR||0),R.push(_.magFilter),R.push(_.minFilter),R.push(_.anisotropy),R.push(_.internalFormat),R.push(_.format),R.push(_.type),R.push(_.generateMipmaps),R.push(_.mipmapsAutoUpdate),R.push(_.premultiplyAlpha),R.push(_.flipY),R.push(_.unpackAlignment),R.push(_.colorSpace),R.join()}function b0(_,R){let v=$.get(_);if(_.isVideoTexture)r0(_);if(_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&v.__version!==_.version){let i=_.image;if(i===null)Y8("WebGLRenderer: Texture marked for update but no image data found.");else if(i.complete===!1)Y8("WebGLRenderer: Texture marked for update but image is incomplete");else{w(v,_,R);return}}else if(_.isExternalTexture)v.__webglTexture=_.sourceTexture?_.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,v.__webglTexture,J.TEXTURE0+R)}function x0(_,R){let v=$.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&v.__version!==_.version){w(v,_,R);return}else if(_.isExternalTexture)v.__webglTexture=_.sourceTexture?_.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D_ARRAY,v.__webglTexture,J.TEXTURE0+R)}function c0(_,R){let v=$.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&v.__version!==_.version){w(v,_,R);return}Z.bindTexture(J.TEXTURE_3D,v.__webglTexture,J.TEXTURE0+R)}function $0(_,R){let v=$.get(_);if(_.version>0&&v.__version!==_.version){g(v,_,R);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,v.__webglTexture,J.TEXTURE0+R)}let Z8={[$Q]:J.REPEAT,[BZ]:J.CLAMP_TO_EDGE,[gX]:J.MIRRORED_REPEAT},_0={[dJ]:J.NEAREST,[IZ]:J.NEAREST_MIPMAP_NEAREST,[FK]:J.NEAREST_MIPMAP_LINEAR,[eJ]:J.LINEAR,[pX]:J.LINEAR_MIPMAP_NEAREST,[q7]:J.LINEAR_MIPMAP_LINEAR},s={[oX]:J.NEVER,[QY]:J.ALWAYS,[aX]:J.LESS,[eK]:J.LEQUAL,[rX]:J.EQUAL,[JY]:J.GEQUAL,[tX]:J.GREATER,[eX]:J.NOTEQUAL};function I0(_,R){let{magFilter:v,minFilter:i}=R;if(R.type===z6&&R.format!==k9&&R.format!==g6&&Q.has("OES_texture_float_linear")===!1){if(v!==dJ||i!==dJ&&i!==IZ)rJ("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");v=dJ,i=i!==dJ&&i!==eJ&&R.mipmaps.length>0?IZ:dJ}if(J.texParameteri(_,J.TEXTURE_WRAP_S,Z8[R.wrapS]),J.texParameteri(_,J.TEXTURE_WRAP_T,Z8[R.wrapT]),_===J.TEXTURE_3D||_===J.TEXTURE_2D_ARRAY)J.texParameteri(_,J.TEXTURE_WRAP_R,Z8[R.wrapR]);if(J.texParameteri(_,J.TEXTURE_MAG_FILTER,_0[v]),J.texParameteri(_,J.TEXTURE_MIN_FILTER,_0[i]),R.compareFunction)J.texParameteri(_,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(_,J.TEXTURE_COMPARE_FUNC,s[R.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===dJ)return;if(R.minFilter!==FK&&R.minFilter!==q7)return;if(R.type===z6&&Q.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||$.get(R).__currentAnisotropy){let r=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(_,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,K.getMaxAnisotropy())),$.get(R).__currentAnisotropy=R.anisotropy}}}function a(_,R){let v=!1;if(_.__webglInit===void 0)_.__webglInit=!0,R.addEventListener("dispose",j),S(R);let i=R.source,r=F.get(i);if(r===void 0)r={},F.set(i,r);let H0=q0(R);if(H0!==_.__cacheKey){if(r[H0]===void 0)r[H0]={texture:J.createTexture(),usedTimes:0},W.memory.textures++,v=!0;r[H0].usedTimes++;let R0=r[_.__cacheKey];if(R0!==void 0){if(r[_.__cacheKey].usedTimes--,R0.usedTimes===0)c(R)}_.__cacheKey=H0,_.__webglTexture=r[H0].texture}return v}function E0(_,R,v){return Math.floor(Math.floor(_/v)/R)}function y(_,R,v,i){let H0=_.updateRanges;if(H0.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,R.width,R.height,v,i,R.data);else{H0.sort((B0,k)=>B0.start-k.start);let R0=0;for(let B0=1;B0<H0.length;B0++){let k=H0[R0],J0=H0[B0],D0=k.start+k.count,V0=E0(J0.start,R.width,4),f0=E0(k.start,R.width,4);if(J0.start<=D0+1&&V0===f0&&E0(J0.start+J0.count-1,R.width,4)===V0)k.count=Math.max(k.count,J0.start+J0.count-k.start);else++R0,H0[R0]=J0}H0.length=R0+1;let n=Z.getParameter(J.UNPACK_ROW_LENGTH),m=Z.getParameter(J.UNPACK_SKIP_PIXELS),X0=Z.getParameter(J.UNPACK_SKIP_ROWS);Z.pixelStorei(J.UNPACK_ROW_LENGTH,R.width);for(let B0=0,k=H0.length;B0<k;B0++){let J0=H0[B0],D0=Math.floor(J0.start/4),V0=Math.ceil(J0.count/4),f0=D0%R.width,S0=Math.floor(D0/R.width),m0=V0,P0=1;Z.pixelStorei(J.UNPACK_SKIP_PIXELS,f0),Z.pixelStorei(J.UNPACK_SKIP_ROWS,S0),Z.texSubImage2D(J.TEXTURE_2D,0,f0,S0,m0,1,v,i,R.data)}_.clearUpdateRanges(),Z.pixelStorei(J.UNPACK_ROW_LENGTH,n),Z.pixelStorei(J.UNPACK_SKIP_PIXELS,m),Z.pixelStorei(J.UNPACK_SKIP_ROWS,X0)}}function w(_,R,v){let i=J.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)i=J.TEXTURE_2D_ARRAY;if(R.isData3DTexture)i=J.TEXTURE_3D;let r=a(_,R),H0=R.source;Z.bindTexture(i,_.__webglTexture,J.TEXTURE0+v);let R0=$.get(H0);if(H0.version!==R0.__version||r===!0){if(Z.activeTexture(J.TEXTURE0+v),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let P0=I8.getPrimaries(I8.workingColorSpace),X8=R.colorSpace===w9?null:I8.getPrimaries(R.colorSpace),s0=R.colorSpace===w9||P0===X8?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s0)}Z.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment);let m=V(R.image,!1,K.maxTextureSize);m=x(R,m);let X0=Y.convert(R.format,R.colorSpace),B0=Y.convert(R.type),k=P(R.internalFormat,X0,B0,R.normalized,R.colorSpace,R.isVideoTexture);I0(i,R);let J0,D0=R.mipmaps,V0=R.isVideoTexture!==!0,f0=R0.__version===void 0||r===!0,S0=H0.dataReady,m0=B(R,m);if(R.isDepthTexture){if(k=M(R.format===g6,R.type),f0)if(V0)Z.texStorage2D(J.TEXTURE_2D,1,k,m.width,m.height);else Z.texImage2D(J.TEXTURE_2D,0,k,m.width,m.height,0,X0,B0,null)}else if(R.isDataTexture)if(D0.length>0){if(V0&&f0)Z.texStorage2D(J.TEXTURE_2D,m0,k,D0[0].width,D0[0].height);for(let P0=0,X8=D0.length;P0<X8;P0++)if(J0=D0[P0],V0){if(S0)Z.texSubImage2D(J.TEXTURE_2D,P0,0,0,J0.width,J0.height,X0,B0,J0.data)}else Z.texImage2D(J.TEXTURE_2D,P0,k,J0.width,J0.height,0,X0,B0,J0.data);R.generateMipmaps=!1}else if(V0){if(f0)Z.texStorage2D(J.TEXTURE_2D,m0,k,m.width,m.height);if(S0)y(R,m,X0,B0)}else Z.texImage2D(J.TEXTURE_2D,0,k,m.width,m.height,0,X0,B0,m.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(V0&&f0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,m0,k,D0[0].width,D0[0].height,m.depth);for(let P0=0,X8=D0.length;P0<X8;P0++)if(J0=D0[P0],R.format!==x6)if(X0!==null)if(V0){if(S0)if(R.layerUpdates.size>0){let s0=vY(J0.width,J0.height,R.format,R.type);for(let y0 of R.layerUpdates){let O8=J0.data.subarray(y0*s0/J0.data.BYTES_PER_ELEMENT,(y0+1)*s0/J0.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,P0,0,0,y0,J0.width,J0.height,1,X0,O8)}}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,P0,0,0,0,J0.width,J0.height,m.depth,X0,J0.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,P0,k,J0.width,J0.height,m.depth,0,J0.data,0,0);else Y8("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(V0){if(S0)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,P0,0,0,0,J0.width,J0.height,m.depth,X0,B0,J0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,P0,k,J0.width,J0.height,m.depth,0,X0,B0,J0.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if(V0&&f0)Z.texStorage2D(J.TEXTURE_2D,m0,k,D0[0].width,D0[0].height);for(let P0=0,X8=D0.length;P0<X8;P0++)if(J0=D0[P0],R.format!==x6)if(X0!==null)if(V0){if(S0)Z.compressedTexSubImage2D(J.TEXTURE_2D,P0,0,0,J0.width,J0.height,X0,J0.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,P0,k,J0.width,J0.height,0,J0.data);else Y8("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(V0){if(S0)Z.texSubImage2D(J.TEXTURE_2D,P0,0,0,J0.width,J0.height,X0,B0,J0.data)}else Z.texImage2D(J.TEXTURE_2D,P0,k,J0.width,J0.height,0,X0,B0,J0.data)}else if(R.isDataArrayTexture)if(V0){if(f0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,m0,k,m.width,m.height,m.depth);if(S0)if(R.layerUpdates.size>0){let P0=vY(m.width,m.height,R.format,R.type);for(let X8 of R.layerUpdates){let s0=m.data.subarray(X8*P0/m.data.BYTES_PER_ELEMENT,(X8+1)*P0/m.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,X8,m.width,m.height,1,X0,B0,s0)}R.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,m.width,m.height,m.depth,X0,B0,m.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,k,m.width,m.height,m.depth,0,X0,B0,m.data);else if(R.isData3DTexture)if(V0){if(f0)Z.texStorage3D(J.TEXTURE_3D,m0,k,m.width,m.height,m.depth);if(S0)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,m.width,m.height,m.depth,X0,B0,m.data)}else Z.texImage3D(J.TEXTURE_3D,0,k,m.width,m.height,m.depth,0,X0,B0,m.data);else if(R.isFramebufferTexture){if(f0)if(V0)Z.texStorage2D(J.TEXTURE_2D,m0,k,m.width,m.height);else{let{width:P0,height:X8}=m;for(let s0=0;s0<m0;s0++)Z.texImage2D(J.TEXTURE_2D,s0,k,P0,X8,0,X0,B0,null),P0>>=1,X8>>=1}}else if(R.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let P0=J.canvas;if(P0.getAttribute("content")!=="drawable")P0.setAttribute("content","drawable");if(!m.hasAttribute("drawable"))m.setAttribute("drawable","");if(m.parentNode!==P0){P0.appendChild(m),E.add(R),P0.onpaint=(O8)=>{let a8=O8.changedElements;for(let R8 of E)if(a8.includes(R8.image))R8.needsUpdate=!0},P0.requestPaint();return}let X8;try{X8=P0.getElementImageDefaultSize(m)}catch(O8){if(O8.name!=="InvalidStateError")throw O8;P0.requestPaint();return}let s0=Math.ceil(X8.width),y0=Math.ceil(X8.height);if(s0===0||y0===0)return;if(f0||_.__width!==s0||_.__height!==y0)Z.texImage2D(J.TEXTURE_2D,0,J.RGBA8,s0,y0,0,J.RGBA,J.UNSIGNED_BYTE,null),_.__width=s0,_.__height=y0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,m,{width:s0,height:y0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(D0.length>0){if(V0&&f0){let P0=z0(D0[0]);Z.texStorage2D(J.TEXTURE_2D,m0,k,P0.width,P0.height)}for(let P0=0,X8=D0.length;P0<X8;P0++)if(J0=D0[P0],V0){if(S0)Z.texSubImage2D(J.TEXTURE_2D,P0,0,0,X0,B0,J0)}else Z.texImage2D(J.TEXTURE_2D,P0,k,X0,B0,J0);R.generateMipmaps=!1}else if(V0){if(f0){let P0=z0(m);Z.texStorage2D(J.TEXTURE_2D,m0,k,P0.width,P0.height)}if(S0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,X0,B0,m)}else Z.texImage2D(J.TEXTURE_2D,0,k,X0,B0,m);if(I(R)&&R.mipmapsAutoUpdate===!0)C(i);if(R0.__version=H0.version,R.onUpdate)R.onUpdate(R)}_.__version=R.version}function g(_,R,v){if(R.image.length!==6)return;let i=a(_,R),r=R.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,_.__webglTexture,J.TEXTURE0+v);let H0=$.get(r);if(r.version!==H0.__version||i===!0){Z.activeTexture(J.TEXTURE0+v);let R0=I8.getPrimaries(I8.workingColorSpace),n=R.colorSpace===w9?null:I8.getPrimaries(R.colorSpace),m=R.colorSpace===w9||R0===n?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),Z.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,m);let X0=R.isCompressedTexture||R.image[0].isCompressedTexture,B0=R.image[0]&&R.image[0].isDataTexture,k=[];for(let y0=0;y0<6;y0++){if(!X0&&!B0)k[y0]=V(R.image[y0],!0,K.maxCubemapSize);else k[y0]=B0?R.image[y0].image:R.image[y0];k[y0]=x(R,k[y0])}let J0=k[0],D0=Y.convert(R.format,R.colorSpace),V0=Y.convert(R.type),f0=P(R.internalFormat,D0,V0,R.normalized,R.colorSpace),S0=R.isVideoTexture!==!0,m0=H0.__version===void 0||i===!0,P0=r.dataReady,X8=B(R,J0);I0(J.TEXTURE_CUBE_MAP,R);let s0;if(R.isDepthTexture){if(f0=M(R.format===g6,R.type),m0)if(S0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,1,f0,J0.width,J0.height);else for(let y0=0;y0<6;y0++)Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,0,f0,J0.width,J0.height,0,D0,V0,null)}else if(X0){if(S0&&m0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,X8,f0,J0.width,J0.height);for(let y0=0;y0<6;y0++){s0=k[y0].mipmaps;for(let O8=0;O8<s0.length;O8++){let a8=s0[O8];if(R.format!==x6)if(D0!==null)if(S0){if(P0)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,O8,0,0,a8.width,a8.height,D0,a8.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,O8,f0,a8.width,a8.height,0,a8.data);else Y8("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(S0){if(P0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,O8,0,0,a8.width,a8.height,D0,V0,a8.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,O8,f0,a8.width,a8.height,0,D0,V0,a8.data)}}}else{if(s0=R.mipmaps,S0&&m0){if(s0.length>0)X8++;let y0=z0(k[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,X8,f0,y0.width,y0.height)}for(let y0=0;y0<6;y0++)if(B0){if(S0){if(P0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,0,0,0,k[y0].width,k[y0].height,D0,V0,k[y0].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,0,f0,k[y0].width,k[y0].height,0,D0,V0,k[y0].data);for(let O8=0;O8<s0.length;O8++){let R8=s0[O8].image[y0].image;if(S0){if(P0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,O8+1,0,0,R8.width,R8.height,D0,V0,R8.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,O8+1,f0,R8.width,R8.height,0,D0,V0,R8.data)}}else{if(S0){if(P0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,0,0,0,D0,V0,k[y0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,0,f0,D0,V0,k[y0]);for(let O8=0;O8<s0.length;O8++){let a8=s0[O8];if(S0){if(P0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,O8+1,0,0,D0,V0,a8.image[y0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+y0,O8+1,f0,D0,V0,a8.image[y0])}}}if(I(R)&&R.mipmapsAutoUpdate===!0)C(J.TEXTURE_CUBE_MAP);if(H0.__version=r.version,R.onUpdate)R.onUpdate(R)}_.__version=R.version}function o(_,R,v,i,r,H0){let R0=Y.convert(v.format,v.colorSpace),n=Y.convert(v.type),m=P(v.internalFormat,R0,n,v.normalized,v.colorSpace),X0=$.get(R),B0=$.get(v);if(B0.__renderTarget=R,!X0.__hasExternalTextures){let k=Math.max(1,R.width>>H0),J0=Math.max(1,R.height>>H0);if(r===J.TEXTURE_3D||r===J.TEXTURE_2D_ARRAY)Z.texImage3D(r,H0,m,k,J0,R.depth,0,R0,n,null);else Z.texImage2D(r,H0,m,k,J0,0,R0,n,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,_),G8(R))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,i,r,B0.__webglTexture,0,M0(R));else if(r===J.TEXTURE_2D||r>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&r<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,i,r,B0.__webglTexture,H0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function Y0(_,R,v){if(J.bindRenderbuffer(J.RENDERBUFFER,_),R.depthBuffer){let i=R.depthTexture,r=i&&i.isDepthTexture?i.type:null,H0=M(R.stencilBuffer,r),R0=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(G8(R))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,M0(R),H0,R.width,R.height);else if(v)J.renderbufferStorageMultisample(J.RENDERBUFFER,M0(R),H0,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,H0,R.width,R.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,R0,J.RENDERBUFFER,_)}else{let i=R.textures;for(let r=0;r<i.length;r++){let H0=i[r],R0=Y.convert(H0.format,H0.colorSpace),n=Y.convert(H0.type),m=P(H0.internalFormat,R0,n,H0.normalized,H0.colorSpace);if(G8(R))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,M0(R),m,R.width,R.height);else if(v)J.renderbufferStorageMultisample(J.RENDERBUFFER,M0(R),m,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,m,R.width,R.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function N0(_,R,v){let i=R.isWebGLCubeRenderTarget===!0;if(Z.bindFramebuffer(J.FRAMEBUFFER,_),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let r=$.get(R.depthTexture);r.__renderTarget=R;let H0=i?R.depthTexture.image[0]:R.depthTexture.image;if(!r.__webglTexture||H0.width!==R.width||H0.height!==R.height)H0.width=R.width,H0.height=R.height,R.depthTexture.needsUpdate=!0;if(i)$0(R.depthTexture,0);else b0(R.depthTexture,0);let R0=r.__webglTexture,n=M0(R),m=i?J.TEXTURE_CUBE_MAP_POSITIVE_X+v:J.TEXTURE_2D,X0=R.depthTexture.format===g6?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(R.depthTexture.format===k9)if(G8(R))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,m,R0,0,n);else J.framebufferTexture2D(J.FRAMEBUFFER,X0,m,R0,0);else if(R.depthTexture.format===g6)if(G8(R))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,m,R0,0,n);else J.framebufferTexture2D(J.FRAMEBUFFER,X0,m,R0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function L0(_){let R=$.get(_),v=_.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==_.depthTexture){let i=_.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(i){let r=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,i.removeEventListener("dispose",r)};i.addEventListener("dispose",r),R.__depthDisposeCallback=r}R.__boundDepthTexture=i}if(_.depthTexture&&!R.__autoAllocateDepthBuffer)if(v)for(let i=0;i<6;i++)N0(R.__webglFramebuffer[i],_,i);else if(_.texture.mipmaps.length>0)N0(R.__webglFramebuffer[0],_,0);else N0(R.__webglFramebuffer,_,0);else if(v){R.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(Z.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[i]),R.__webglDepthbuffer[i]===void 0)R.__webglDepthbuffer[i]=J.createRenderbuffer(),Y0(R.__webglDepthbuffer[i],_,!1);else{let r=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=R.__webglDepthbuffer[i];J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,H0)}}else{if(_.texture.mipmaps.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=J.createRenderbuffer(),Y0(R.__webglDepthbuffer,_,!1);else{let r=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=R.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,H0)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function T0(_,R,v){let i=$.get(_);if(R!==void 0)o(i.__webglFramebuffer,_,_.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(v!==void 0)L0(_)}function T(_){let R=_.texture,v=$.get(_),i=$.get(R);_.addEventListener("dispose",l),S(_);let r=_.textures,H0=_.isWebGLCubeRenderTarget===!0,R0=r.length>1;if(!R0){if(i.__webglTexture===void 0)i.__webglTexture=J.createTexture();i.__version=R.version,W.memory.textures++}if(H0){v.__webglFramebuffer=[];for(let n=0;n<6;n++)if(R.mipmaps.length>0){v.__webglFramebuffer[n]=[];for(let m=0;m<R.mipmaps.length;m++)v.__webglFramebuffer[n][m]=J.createFramebuffer()}else v.__webglFramebuffer[n]=J.createFramebuffer()}else{if(R.mipmaps.length>0){v.__webglFramebuffer=[];for(let n=0;n<R.mipmaps.length;n++)v.__webglFramebuffer[n]=J.createFramebuffer()}else v.__webglFramebuffer=J.createFramebuffer();if(R0)for(let n=0,m=r.length;n<m;n++){let X0=$.get(r[n]);if(X0.__webglTexture===void 0)X0.__webglTexture=J.createTexture(),W.memory.textures++}if(_.samples>0&&G8(_)===!1){v.__webglMultisampledFramebuffer=J.createFramebuffer(),v.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let n=0;n<r.length;n++){let m=r[n];v.__webglColorRenderbuffer[n]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,v.__webglColorRenderbuffer[n]);let X0=Y.convert(m.format,m.colorSpace),B0=Y.convert(m.type),k=P(m.internalFormat,X0,B0,m.normalized,m.colorSpace,_.isXRRenderTarget===!0),J0=M0(_);J.renderbufferStorageMultisample(J.RENDERBUFFER,J0,k,_.width,_.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+n,J.RENDERBUFFER,v.__webglColorRenderbuffer[n])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),_.depthBuffer)v.__webglDepthRenderbuffer=J.createRenderbuffer(),Y0(v.__webglDepthRenderbuffer,_,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(H0){Z.bindTexture(J.TEXTURE_CUBE_MAP,i.__webglTexture),I0(J.TEXTURE_CUBE_MAP,R);for(let n=0;n<6;n++)if(R.mipmaps.length>0)for(let m=0;m<R.mipmaps.length;m++)o(v.__webglFramebuffer[n][m],_,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+n,m);else o(v.__webglFramebuffer[n],_,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);if(I(R))C(J.TEXTURE_CUBE_MAP);else if(R.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);Z.unbindTexture()}else if(R0){for(let n=0,m=r.length;n<m;n++){let X0=r[n],B0=$.get(X0),k=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)k=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(k,B0.__webglTexture),I0(k,X0),o(v.__webglFramebuffer,_,X0,J.COLOR_ATTACHMENT0+n,k,0),I(X0))C(k)}Z.unbindTexture()}else{let n=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)n=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(n,i.__webglTexture),I0(n,R),R.mipmaps.length>0)for(let m=0;m<R.mipmaps.length;m++)o(v.__webglFramebuffer[m],_,R,J.COLOR_ATTACHMENT0,n,m);else o(v.__webglFramebuffer,_,R,J.COLOR_ATTACHMENT0,n,0);if(I(R))C(n);else if(R.mipmaps.length>0)J.texParameteri(n,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);Z.unbindTexture()}if(_.depthBuffer)L0(_)}function J8(_){let R=_.textures;for(let v=0,i=R.length;v<i;v++){let r=R[v];if(I(r)&&r.mipmapsAutoUpdate===!0){let H0=A(_),R0=$.get(r).__webglTexture;Z.bindTexture(H0,R0),C(H0),Z.unbindTexture()}}}let l0=[];function F8(_){if(_.samples>0){if(G8(_)===!1){let{textures:R,width:v,height:i}=_,r=J.COLOR_BUFFER_BIT,H0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,R0=$.get(_),n=R.length>1;if(n)for(let X0=0;X0<R.length;X0++)Z.bindFramebuffer(J.FRAMEBUFFER,R0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,R0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,null,0);if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,R0.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,R0.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,R0.__webglFramebuffer);for(let X0=0;X0<R.length;X0++){if(_.resolveDepthBuffer){if(_.depthBuffer)r|=J.DEPTH_BUFFER_BIT;if(_.stencilBuffer&&_.resolveStencilBuffer)r|=J.STENCIL_BUFFER_BIT}if(n){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,R0.__webglColorRenderbuffer[X0]);let B0=$.get(R[X0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,B0,0)}if(J.blitFramebuffer(0,0,v,i,0,0,v,i,r,J.NEAREST),H===!0){if(l0.length=0,l0.push(J.COLOR_ATTACHMENT0+X0),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1)l0.push(H0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,l0)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),n)for(let X0=0;X0<R.length;X0++){Z.bindFramebuffer(J.FRAMEBUFFER,R0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,R0.__webglColorRenderbuffer[X0]);let B0=$.get(R[X0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,R0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,B0,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,R0.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&H){let R=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[R])}}}function M0(_){return Math.min(K.maxSamples,_.samples)}function G8(_){let R=$.get(_);return _.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function r0(_){let R=W.render.frame;if(G.get(_)!==R)G.set(_,R),_.update()}function x(_,R){let{colorSpace:v,format:i,type:r}=_;if(_.isCompressedTexture===!0||_.isVideoTexture===!0)return R;if(v!==rK&&v!==w9)if(I8.getTransfer(v)===g8){if(i!==x6||r!==F6)Y8("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else K8("WebGLTextures: Unsupported texture color space:",v);return R}function z0(_){if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement)U.width=_.naturalWidth||_.width,U.height=_.naturalHeight||_.height;else if(typeof VideoFrame<"u"&&_ instanceof VideoFrame)U.width=_.displayWidth,U.height=_.displayHeight;else U.width=_.width,U.height=_.height;return U}this.allocateTextureUnit=G0,this.resetTextureUnits=O0,this.getTextureUnits=w0,this.setTextureUnits=k0,this.setTexture2D=b0,this.setTexture2DArray=x0,this.setTexture3D=c0,this.setTextureCube=$0,this.rebindTextures=T0,this.setupRenderTarget=T,this.updateRenderTargetMipmap=J8,this.updateMultisampleRenderTarget=F8,this.setupDepthRenderbuffer=L0,this.setupFrameBufferTexture=o,this.useMultisampledRTT=G8,this.dispose=Z0}function NO(J,Q){function Z($,K=w9){let Y,W=I8.getTransfer(K);if($===F6)return J.UNSIGNED_BYTE;if($===DK)return J.UNSIGNED_SHORT_4_4_4_4;if($===qK)return J.UNSIGNED_SHORT_5_5_5_1;if($===uX)return J.UNSIGNED_INT_5_9_9_9_REV;if($===dX)return J.UNSIGNED_INT_10F_11F_11F_REV;if($===mX)return J.BYTE;if($===lX)return J.SHORT;if($===KQ)return J.UNSIGNED_SHORT;if($===OK)return J.INT;if($===$9)return J.UNSIGNED_INT;if($===z6)return J.FLOAT;if($===YJ)return J.HALF_FLOAT;if($===cX)return J.ALPHA;if($===nX)return J.RGB;if($===x6)return J.RGBA;if($===k9)return J.DEPTH_COMPONENT;if($===g6)return J.DEPTH_STENCIL;if($===sX)return J.RED;if($===MK)return J.RED_INTEGER;if($===T9)return J.RG;if($===RK)return J.RG_INTEGER;if($===LK)return J.RGBA_INTEGER;if($===_Z||$===zZ||$===CZ||$===VZ)if(W===g8)if(Y=Q.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if($===_Z)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===zZ)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===CZ)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===VZ)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Q.get("WEBGL_compressed_texture_s3tc"),Y!==null){if($===_Z)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===zZ)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===CZ)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===VZ)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===BK||$===IK||$===_K||$===zK)if(Y=Q.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if($===BK)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===IK)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===_K)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===zK)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===CK||$===VK||$===AK||$===PK||$===kK||$===AZ||$===TK)if(Y=Q.get("WEBGL_compressed_texture_etc"),Y!==null){if($===CK||$===VK)return W===g8?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if($===AK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC;if($===PK)return Y.COMPRESSED_R11_EAC;if($===kK)return Y.COMPRESSED_SIGNED_R11_EAC;if($===AZ)return Y.COMPRESSED_RG11_EAC;if($===TK)return Y.COMPRESSED_SIGNED_RG11_EAC}else return null;if($===wK||$===SK||$===jK||$===vK||$===yK||$===fK||$===bK||$===hK||$===xK||$===gK||$===pK||$===mK||$===lK||$===uK)if(Y=Q.get("WEBGL_compressed_texture_astc"),Y!==null){if($===wK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===SK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===jK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===vK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===yK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===fK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===bK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===hK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===xK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===gK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===pK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===mK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===lK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===uK)return W===g8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===dK||$===cK||$===nK)if(Y=Q.get("EXT_texture_compression_bptc"),Y!==null){if($===dK)return W===g8?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===cK)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===nK)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===sK||$===iK||$===PZ||$===oK)if(Y=Q.get("EXT_texture_compression_rgtc"),Y!==null){if($===sK)return Y.COMPRESSED_RED_RGTC1_EXT;if($===iK)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===PZ)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===oK)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===P9)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Z}}var FO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OO=`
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

}`;class QU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new xZ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new QJ({vertexShader:FO,fragmentShader:OO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new e8(new JJ(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ZU extends p6{constructor(J,Q){super();let Z=this,$=null,K=1,Y=null,W="local-floor",X=1,H=null,U=null,G=null,E=null,N=null,F=null,D=typeof XRWebGLBinding<"u",L=new QU,O={},q=Q.getContextAttributes(),V=null,I=null,C=[],A=[],P=new F0,M=null,B=null,S=new yJ;S.viewport=new f8;let f=new yJ;f.viewport=new f8;let j=[S,f],l=new wY,h=null,d=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G0){let q0=C[G0];if(q0===void 0)q0=new HQ,C[G0]=q0;return q0.getTargetRaySpace()},this.getControllerGrip=function(G0){let q0=C[G0];if(q0===void 0)q0=new HQ,C[G0]=q0;return q0.getGripSpace()},this.getHand=function(G0){let q0=C[G0];if(q0===void 0)q0=new HQ,C[G0]=q0;return q0.getHandSpace()};function Z0(G0){let q0=A.indexOf(G0.inputSource);if(q0===-1)return;let b0=C[q0];if(b0!==void 0)b0.update(G0.inputSource,G0.frame,H||Y),b0.dispatchEvent({type:G0.type,data:G0.inputSource})}function U0(){$.removeEventListener("select",Z0),$.removeEventListener("selectstart",Z0),$.removeEventListener("selectend",Z0),$.removeEventListener("squeeze",Z0),$.removeEventListener("squeezestart",Z0),$.removeEventListener("squeezeend",Z0),$.removeEventListener("end",U0),$.removeEventListener("inputsourceschange",c);for(let G0=0;G0<C.length;G0++){let q0=A[G0];if(q0===null)continue;A[G0]=null,C[G0].disconnect(q0)}h=null,d=null,L.reset();for(let G0 in O)delete O[G0];if(J.setRenderTarget(V),N=null,E=null,G=null,$=null,I=null,k0.stop(),Z.isPresenting=!1,J.setPixelRatio(M),J.setSize(P.width,P.height,!1),B!==null){let G0=B.camera;G0.fov=B.fov,G0.zoom=B.zoom,G0.updateProjectionMatrix(),B=null}Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G0){if(K=G0,Z.isPresenting===!0)Y8("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G0){if(W=G0,Z.isPresenting===!0)Y8("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||Y},this.setReferenceSpace=function(G0){H=G0},this.getBaseLayer=function(){return E!==null?E:N},this.getBinding=function(){if(G===null&&D)G=new XRWebGLBinding($,Q);return G},this.getFrame=function(){return F},this.getSession=function(){return $},this.setSession=async function(G0){if($=G0,$!==null){if(V=J.getRenderTarget(),$.addEventListener("select",Z0),$.addEventListener("selectstart",Z0),$.addEventListener("selectend",Z0),$.addEventListener("squeeze",Z0),$.addEventListener("squeezestart",Z0),$.addEventListener("squeezeend",Z0),$.addEventListener("end",U0),$.addEventListener("inputsourceschange",c),q.xrCompatible!==!0)await Q.makeXRCompatible();if(M=J.getPixelRatio(),J.getSize(P),!(D&&("createProjectionLayer"in XRWebGLBinding.prototype))){let b0={antialias:q.antialias,alpha:!0,depth:q.depth,stencil:q.stencil,framebufferScaleFactor:K};N=new XRWebGLLayer($,Q,b0),$.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),I=new t8(N.framebufferWidth,N.framebufferHeight,{format:x6,type:F6,colorSpace:J.outputColorSpace,stencilBuffer:q.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let b0=null,x0=null,c0=null;if(q.depth)c0=q.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,b0=q.stencil?g6:k9,x0=q.stencil?P9:$9;let $0={colorFormat:Q.RGBA8,depthFormat:c0,scaleFactor:K};G=this.getBinding(),E=G.createProjectionLayer($0),$.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),I=new t8(E.textureWidth,E.textureHeight,{format:x6,type:F6,depthTexture:new C6(E.textureWidth,E.textureHeight,x0,void 0,void 0,void 0,void 0,void 0,void 0,b0),stencilBuffer:q.stencil,colorSpace:J.outputColorSpace,samples:q.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(X),H=null,Y=await $.requestReferenceSpace(W),k0.setContext($),k0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function c(G0){for(let q0=0;q0<G0.removed.length;q0++){let b0=G0.removed[q0],x0=A.indexOf(b0);if(x0>=0)A[x0]=null,C[x0].disconnect(b0)}for(let q0=0;q0<G0.added.length;q0++){let b0=G0.added[q0],x0=A.indexOf(b0);if(x0===-1){for(let $0=0;$0<C.length;$0++)if($0>=A.length){A.push(b0),x0=$0;break}else if(A[$0]===null){A[$0]=b0,x0=$0;break}if(x0===-1)break}let c0=C[x0];if(c0)c0.connect(b0)}}function W0(G0,q0){if(q0===null)G0.matrixWorld.copy(G0.matrix);else G0.matrixWorld.multiplyMatrices(q0.matrixWorld,G0.matrix);G0.matrixWorldInverse.copy(G0.matrixWorld).invert()}this.updateCamera=function(G0){if($===null)return;let{near:q0,far:b0}=G0;if(L.texture!==null){if(L.depthNear>0)q0=L.depthNear;if(L.depthFar>0)b0=L.depthFar}if(l.near=f.near=S.near=q0,l.far=f.far=S.far=b0,h!==l.near||d!==l.far)$.updateRenderState({depthNear:l.near,depthFar:l.far}),h=l.near,d=l.far;l.layers.mask=G0.layers.mask|6,S.layers.mask=l.layers.mask&-5,f.layers.mask=l.layers.mask&-3;let x0=G0.parent,c0=l.cameras;W0(l,x0);for(let $0=0;$0<c0.length;$0++)W0(c0[$0],x0);if(l.projectionMatrix.copy(S.projectionMatrix),l.projectionMatrixInverse.copy(S.projectionMatrixInverse),B===null&&G0.isPerspectiveCamera)B={camera:G0,fov:G0.fov,zoom:G0.zoom};Q0(G0,l,x0)};function Q0(G0,q0,b0){if(b0===null)G0.matrix.copy(q0.matrixWorld);else G0.matrix.copy(b0.matrixWorld),G0.matrix.invert(),G0.matrix.multiply(q0.matrixWorld);if(G0.matrix.decompose(G0.position,G0.quaternion,G0.scale),G0.updateMatrixWorld(!0),G0.projectionMatrix.copy(q0.projectionMatrix),G0.projectionMatrixInverse.copy(q0.projectionMatrixInverse),G0.isPerspectiveCamera)G0.fov=N7*2*Math.atan(1/G0.projectionMatrix.elements[5]),G0.zoom=1}this.getCamera=function(){return l},this.getFoveation=function(){if(E===null&&N===null)return;return X},this.setFoveation=function(G0){if(X=G0,E!==null)E.fixedFoveation=G0;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=G0},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(l)},this.getCameraTexture=function(G0){return O[G0]};let O0=null;function w0(G0,q0){if(U=q0.getViewerPose(H||Y),F=q0,U!==null){let b0=U.views;if(N!==null)J.setRenderTargetFramebuffer(I,N.framebuffer),J.setRenderTarget(I);let x0=!1;if(b0.length!==l.cameras.length)l.cameras.length=0,x0=!0;for(let _0=0;_0<b0.length;_0++){let s=b0[_0],I0=null;if(N!==null)I0=N.getViewport(s);else{let E0=G.getViewSubImage(E,s);if(I0=E0.viewport,_0===0)J.setRenderTargetTextures(I,E0.colorTexture,E0.depthStencilTexture),J.setRenderTarget(I)}let a=j[_0];if(a===void 0)a=new yJ,a.layers.enable(_0),a.viewport=new f8,j[_0]=a;if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.projectionMatrix.fromArray(s.projectionMatrix),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.viewport.set(I0.x,I0.y,I0.width,I0.height),_0===0)l.matrix.copy(a.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale);if(x0===!0)l.cameras.push(a)}let c0=$.enabledFeatures;if(c0&&c0.includes("depth-sensing")&&$.depthUsage=="gpu-optimized"&&D){G=Z.getBinding();let _0=G.getDepthInformation(b0[0]);if(_0&&_0.isValid&&_0.texture)L.init(_0,$.renderState)}if(c0&&c0.includes("camera-access")&&D){J.state.unbindTexture(),G=Z.getBinding();for(let _0=0;_0<b0.length;_0++){let s=b0[_0].camera;if(s){let I0=O[s];if(!I0)I0=new xZ,O[s]=I0;let a=G.getCameraImage(s);I0.sourceTexture=a}}}}for(let b0=0;b0<C.length;b0++){let x0=A[b0],c0=C[b0];if(x0!==null&&c0!==void 0)c0.update(x0,q0,H||Y)}if(O0)O0(G0,q0);if(q0.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:q0});F=null}let k0=new gH;k0.setAnimationLoop(w0),this.setAnimationLoop=function(G0){O0=G0},this.dispose=function(){}}}var DO=new w8,$U=new E8;$U.set(-1,0,0,0,1,0,0,0,1);function qO(J,Q){function Z(O,q){if(O.matrixAutoUpdate===!0)O.updateMatrix();q.value.copy(O.matrix)}function $(O,q){if(q.color.getRGB(O.fogColor.value,DY(J)),q.isFog)O.fogNear.value=q.near,O.fogFar.value=q.far;else if(q.isFogExp2)O.fogDensity.value=q.density}function K(O,q,V,I,C){if(q.isNodeMaterial)q.uniformsNeedUpdate=!1;else if(q.isMeshBasicMaterial)Y(O,q);else if(q.isMeshLambertMaterial){if(Y(O,q),q.envMap)O.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshToonMaterial)Y(O,q),E(O,q);else if(q.isMeshPhongMaterial){if(Y(O,q),G(O,q),q.envMap)O.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshStandardMaterial){if(Y(O,q),N(O,q),q.isMeshPhysicalMaterial)F(O,q,C)}else if(q.isMeshMatcapMaterial)Y(O,q),D(O,q);else if(q.isMeshDepthMaterial)Y(O,q);else if(q.isMeshDistanceMaterial)Y(O,q),L(O,q);else if(q.isMeshNormalMaterial)Y(O,q);else if(q.isLineBasicMaterial){if(W(O,q),q.isLineDashedMaterial)X(O,q)}else if(q.isPointsMaterial)H(O,q,V,I);else if(q.isSpriteMaterial)U(O,q);else if(q.isShadowMaterial)O.color.value.copy(q.color),O.opacity.value=q.opacity;else if(q.isShaderMaterial)q.uniformsNeedUpdate=!1}function Y(O,q){if(O.opacity.value=q.opacity,q.color)O.diffuse.value.copy(q.color);if(q.emissive)O.emissive.value.copy(q.emissive).multiplyScalar(q.emissiveIntensity);if(q.map)O.map.value=q.map,Z(q.map,O.mapTransform);if(q.alphaMap)O.alphaMap.value=q.alphaMap,Z(q.alphaMap,O.alphaMapTransform);if(q.bumpMap){if(O.bumpMap.value=q.bumpMap,Z(q.bumpMap,O.bumpMapTransform),O.bumpScale.value=q.bumpScale,q.side===kJ)O.bumpScale.value*=-1}if(q.normalMap){if(O.normalMap.value=q.normalMap,Z(q.normalMap,O.normalMapTransform),O.normalScale.value.copy(q.normalScale),q.side===kJ)O.normalScale.value.negate()}if(q.displacementMap)O.displacementMap.value=q.displacementMap,Z(q.displacementMap,O.displacementMapTransform),O.displacementScale.value=q.displacementScale,O.displacementBias.value=q.displacementBias;if(q.emissiveMap)O.emissiveMap.value=q.emissiveMap,Z(q.emissiveMap,O.emissiveMapTransform);if(q.specularMap)O.specularMap.value=q.specularMap,Z(q.specularMap,O.specularMapTransform);if(q.alphaTest>0)O.alphaTest.value=q.alphaTest;let V=Q.get(q),I=V.envMap,C=V.envMapRotation;if(I){if(O.envMap.value=I,O.envMapRotation.value.setFromMatrix4(DO.makeRotationFromEuler(C)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply($U);O.reflectivity.value=q.reflectivity,O.ior.value=q.ior,O.refractionRatio.value=q.refractionRatio}if(q.lightMap)O.lightMap.value=q.lightMap,O.lightMapIntensity.value=q.lightMapIntensity,Z(q.lightMap,O.lightMapTransform);if(q.aoMap)O.aoMap.value=q.aoMap,O.aoMapIntensity.value=q.aoMapIntensity,Z(q.aoMap,O.aoMapTransform)}function W(O,q){if(O.diffuse.value.copy(q.color),O.opacity.value=q.opacity,q.map)O.map.value=q.map,Z(q.map,O.mapTransform)}function X(O,q){O.dashSize.value=q.dashSize,O.totalSize.value=q.dashSize+q.gapSize,O.scale.value=q.scale}function H(O,q,V,I){if(O.diffuse.value.copy(q.color),O.opacity.value=q.opacity,O.size.value=q.size*V,O.scale.value=I*0.5,q.map)O.map.value=q.map,Z(q.map,O.uvTransform);if(q.alphaMap)O.alphaMap.value=q.alphaMap,Z(q.alphaMap,O.alphaMapTransform);if(q.alphaTest>0)O.alphaTest.value=q.alphaTest}function U(O,q){if(O.diffuse.value.copy(q.color),O.opacity.value=q.opacity,O.rotation.value=q.rotation,q.map)O.map.value=q.map,Z(q.map,O.mapTransform);if(q.alphaMap)O.alphaMap.value=q.alphaMap,Z(q.alphaMap,O.alphaMapTransform);if(q.alphaTest>0)O.alphaTest.value=q.alphaTest}function G(O,q){O.specular.value.copy(q.specular),O.shininess.value=Math.max(q.shininess,0.0001)}function E(O,q){if(q.gradientMap)O.gradientMap.value=q.gradientMap}function N(O,q){if(O.metalness.value=q.metalness,q.metalnessMap)O.metalnessMap.value=q.metalnessMap,Z(q.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=q.roughness,q.roughnessMap)O.roughnessMap.value=q.roughnessMap,Z(q.roughnessMap,O.roughnessMapTransform);if(q.envMap)O.envMapIntensity.value=q.envMapIntensity}function F(O,q,V){if(O.ior.value=q.ior,q.diffuseRoughness>0){if(O.diffuseRoughness.value=q.diffuseRoughness,q.diffuseRoughnessMap)O.diffuseRoughnessMap.value=q.diffuseRoughnessMap,Z(q.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(q.sheen>0){if(O.sheenColor.value.copy(q.sheenColor).multiplyScalar(q.sheen),O.sheenRoughness.value=q.sheenRoughness,q.sheenColorMap)O.sheenColorMap.value=q.sheenColorMap,Z(q.sheenColorMap,O.sheenColorMapTransform);if(q.sheenRoughnessMap)O.sheenRoughnessMap.value=q.sheenRoughnessMap,Z(q.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(q.clearcoat>0){if(O.clearcoat.value=q.clearcoat,O.clearcoatRoughness.value=q.clearcoatRoughness,q.clearcoatMap)O.clearcoatMap.value=q.clearcoatMap,Z(q.clearcoatMap,O.clearcoatMapTransform);if(q.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=q.clearcoatRoughnessMap,Z(q.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(q.clearcoatNormalMap){if(O.clearcoatNormalMap.value=q.clearcoatNormalMap,Z(q.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(q.clearcoatNormalScale),q.side===kJ)O.clearcoatNormalScale.value.negate()}}if(q.dispersion>0)O.dispersion.value=q.dispersion;if(q.retroreflectivity>0)O.retroreflectivity.value=q.retroreflectivity;if(q.iridescence>0){if(O.iridescence.value=q.iridescence,O.iridescenceIOR.value=q.iridescenceIOR,O.iridescenceThicknessMinimum.value=q.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=q.iridescenceThicknessMaximum,q.iridescenceMap)O.iridescenceMap.value=q.iridescenceMap,Z(q.iridescenceMap,O.iridescenceMapTransform);if(q.iridescenceThicknessMap)O.iridescenceThicknessMap.value=q.iridescenceThicknessMap,Z(q.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(q.transmission>0){if(O.transmission.value=q.transmission,O.transmissionSamplerMap.value=V.texture,O.transmissionSamplerSize.value.set(V.width,V.height),q.transmissionMap)O.transmissionMap.value=q.transmissionMap,Z(q.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=q.thickness,q.thicknessMap)O.thicknessMap.value=q.thicknessMap,Z(q.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=q.attenuationDistance,O.attenuationColor.value.copy(q.attenuationColor)}if(q.anisotropy>0){if(O.anisotropyVector.value.set(q.anisotropy*Math.cos(q.anisotropyRotation),q.anisotropy*Math.sin(q.anisotropyRotation)),q.anisotropyMap)O.anisotropyMap.value=q.anisotropyMap,Z(q.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=q.specularIntensity,O.specularColor.value.copy(q.specularColor),q.specularColorMap)O.specularColorMap.value=q.specularColorMap,Z(q.specularColorMap,O.specularColorMapTransform);if(q.specularIntensityMap)O.specularIntensityMap.value=q.specularIntensityMap,Z(q.specularIntensityMap,O.specularIntensityMapTransform)}function D(O,q){if(q.matcap)O.matcap.value=q.matcap}function L(O,q){let V=Q.get(q).light;O.referencePosition.value.setFromMatrixPosition(V.matrixWorld),O.nearDistance.value=V.shadow.camera.near,O.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:K}}function MO(J,Q,Z,$){let K={},Y={};function W(V,I){let C=I.program;$.uniformBlockBinding(V,C,K[V.id])}function X(V,I){let C=K[V.id];if(C===void 0)D(V),C=H(V),K[V.id]=C,V.addEventListener("dispose",O);let A=I.program;$.updateUBOMapping(V,A);let P=Q.render.frame;if(Y[V.id]!==P)U(V),Y[V.id]=P}function H(V){let I=J.createBuffer(),C=V.__size,A=V.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,C,A),J.bindBuffer(J.UNIFORM_BUFFER,null),I}function U(V){let I=K[V.id],C=V.uniforms,A=V.__cache;J.bindBuffer(J.UNIFORM_BUFFER,I);for(let P=0,M=C.length;P<M;P++){let B=C[P];if(Array.isArray(B))for(let S=0,f=B.length;S<f;S++)G(B[S],P,S,A);else G(B,P,0,A)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(V,I,C,A){if(N(V,I,C,A)===!0){let{__offset:P,value:M}=V;if(Array.isArray(M)){let B=0;for(let S=0;S<M.length;S++){let f=M[S],j=L(f,!0);E(f,V.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else E(M,V.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,P,V.__data)}}function E(V,I,C){if(typeof V==="number"||typeof V==="boolean")I[C]=V;else if(V.isMatrix3)I[C]=V.elements[0],I[C+1]=V.elements[1],I[C+2]=V.elements[2],I[C+3]=0,I[C+4]=V.elements[3],I[C+5]=V.elements[4],I[C+6]=V.elements[5],I[C+7]=0,I[C+8]=V.elements[6],I[C+9]=V.elements[7],I[C+10]=V.elements[8],I[C+11]=0;else if(ArrayBuffer.isView(V))I.set(V.subarray(0,I.length-C),C);else V.toArray(I,C)}function N(V,I,C,A){let P=V.value,M=I+"_"+C;if(Array.isArray(P)){if(A[M]===void 0)A[M]=[];let B=A[M],S=!1;for(let f=0;f<P.length;f++)if(F(P[f],B,f)===!0)S=!0;return S}return F(P,A,M)}function F(V,I,C){if(I[C]===void 0){if(typeof V==="number"||typeof V==="boolean")I[C]=V;else if(ArrayBuffer.isView(V))I[C]=V.slice();else I[C]=V.clone();return!0}else{let A=I[C];if(typeof V==="number"||typeof V==="boolean"){if(A!==V)return I[C]=V,!0}else if(ArrayBuffer.isView(V))return!0;else if(A.equals(V)===!1)return A.copy(V),!0}return!1}function D(V){let I=V.uniforms,C=0,A=16;for(let M=0,B=I.length;M<B;M++){let S=Array.isArray(I[M])?I[M]:[I[M]];for(let f=0,j=S.length;f<j;f++){let l=S[f],h=Array.isArray(l.value)?l.value:[l.value],d=Array.isArray(I[M])||Array.isArray(l.value),Z0=C;for(let c=0,W0=h.length;c<W0;c++){let Q0=h[c],O0=L(Q0,d),w0=C%A,k0=w0%O0.boundary,G0=w0+k0;if(C+=k0,G0!==0&&A-G0<O0.storage)C+=A-G0;if(c===0)Z0=C;C+=O0.storage}let U0=l.type==="int"?Int32Array:l.type==="uint"?Uint32Array:Float32Array;l.__data=new U0((C-Z0)/Float32Array.BYTES_PER_ELEMENT),l.__offset=Z0}}let P=C%A;if(P>0)C+=A-P;return V.__size=C,V.__cache={},this}function L(V,I){let C={boundary:0,storage:0};if(typeof V==="number"||typeof V==="boolean")C.boundary=4,C.storage=4;else if(V.isVector2)C.boundary=8,C.storage=8;else if(V.isVector3||V.isColor)C.boundary=16,C.storage=12;else if(V.isVector4)C.boundary=16,C.storage=16;else if(V.isMatrix3)C.boundary=16,C.storage=48;else if(V.isMatrix4)C.boundary=16,C.storage=64;else if(V.isTexture)Y8("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(V))C.boundary=16,C.storage=V.byteLength;else Y8("WebGLRenderer: Unsupported uniform value type.",V);if(I===!0)C.boundary=16,C.storage=Math.ceil(C.storage/16)*16;return C}function O(V){let I=V.target;I.removeEventListener("dispose",O),J.deleteBuffer(K[I.id]),delete K[I.id],delete Y[I.id]}function q(){for(let V in K)J.deleteBuffer(K[V]);K={},Y={}}return{bind:W,update:X,dispose:q}}var RO=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),V6=null;function LO(){if(V6===null)V6=new vZ(RO,16,16,T9,YJ),V6.name="DFG_LUT",V6.minFilter=eJ,V6.magFilter=eJ,V6.wrapS=BZ,V6.wrapT=BZ,V6.generateMipmaps=!1,V6.needsUpdate=!0;return V6}class xY{constructor(J={}){let{canvas:Q=JH(),context:Z=null,depth:$=!0,stencil:K=!1,alpha:Y=!1,antialias:W=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:H=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1,outputBufferType:N=F6}=J;this.isWebGLRenderer=!0;let F;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=Z.getContextAttributes().alpha}else F=Y;let D=N,L=new Set([LK,RK,MK]),O=new Set([F6,$9,KQ,P9,DK,qK]),q=new Uint32Array(4),V=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,A=null,P=[],M=[],B=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tJ,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,f=!1,j=null,l=null,h=null,d=null;this._outputColorSpace=K9;let Z0=0,U0=0,c=null,W0=-1,Q0=null,O0=new f8,w0=new f8,k0=null,G0=new u0(0),q0=0,b0=Q.width,x0=Q.height,c0=1,$0=null,Z8=null,_0=new f8(0,0,b0,x0),s=new f8(0,0,b0,x0),I0=!1,a=new z9,E0=new yZ,y=!1,w=!1,g=new w8,o=new u,Y0=new f8,N0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L0=!1;function T0(){return c===null?c0:1}let T=Z;function J8(z,p){return Q.getContext(z,p)}let l0,F8,M0,G8,r0,x,z0,_,R,v,i,r,H0,R0,n,m,X0,B0,k,J0,D0,V0,f0;try{let z={alpha:!0,depth:$,stencil:K,antialias:W,premultipliedAlpha:X,preserveDrawingBuffer:H,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${YX}`);if(Q.addEventListener("webglcontextlost",P0,!1),Q.addEventListener("webglcontextrestored",X8,!1),Q.addEventListener("webglcontextcreationerror",s0,!1),T===null){if(T=J8("webgl2",z),T===null)if(J8("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}S0()}catch(z){throw Q.removeEventListener("webglcontextlost",P0,!1),Q.removeEventListener("webglcontextrestored",X8,!1),Q.removeEventListener("webglcontextcreationerror",s0,!1),K8("WebGLRenderer: "+z.message),z}function S0(){if(l0=new w1(T),l0.init(),D0=new NO(T,l0),F8=new L1(T,l0,J,D0),M0=new GO(T,l0),F8.reversedDepthBuffer&&E)M0.buffers.depth.setReversed(!0);l=T.createFramebuffer(),h=T.createFramebuffer(),d=T.createFramebuffer(),G8=new v1(T),r0=new aF,x=new EO(T,l0,M0,r0,F8,D0,G8),z0=new T1(S),_=new j5(T),V0=new M1(T,_),R=new S1(T,_,G8,V0),v=new f1(T,R,_,V0,G8),B0=new y1(T,F8,x),n=new B1(r0),i=new oF(S,z0,l0,F8,V0,n),r=new qO(S,r0),H0=new tF,R0=new KO(l0),X0=new q1(S,z0,M0,v,F,X),m=new UO(S,v,F8),f0=new MO(T,G8,F8,M0),k=new R1(T,l0,G8),J0=new j1(T,l0,G8),G8.programs=i.programs,S.capabilities=F8,S.extensions=l0,S.properties=r0,S.renderLists=H0,S.shadowMap=m,S.state=M0,S.info=G8}if(D!==F6)B=new h1(D,Q.width,Q.height,W,$,K);let m0=new ZU(S,T);this.xr=m0,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let z=l0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=l0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return c0},this.setPixelRatio=function(z){if(z===void 0||z===c0)return;c0=z,this.setSize(b0,x0,!1)},this.getSize=function(z){return z.set(b0,x0)},this.setSize=function(z,p,K0=!0){if(m0.isPresenting){Y8("WebGLRenderer: Can't change size while VR device is presenting.");return}if(b0=z,x0=p,Q.width=Math.floor(z*c0),Q.height=Math.floor(p*c0),K0===!0)Q.style.width=z+"px",Q.style.height=p+"px";if(B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,z,p)},this.getDrawingBufferSize=function(z){return z.set(b0*c0,x0*c0).floor()},this.setDrawingBufferSize=function(z,p,K0){if(b0=z,x0=p,c0=K0,Q.width=Math.floor(z*K0),Q.height=Math.floor(p*K0),B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,z,p)},this.setEffects=function(z){if(D===F6){K8("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let p=0;p<z.length;p++)if(z[p].isOutputPass===!0){Y8("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(O0)},this.getViewport=function(z){return z.copy(_0)},this.setViewport=function(z,p,K0,t){if(z.isVector4)_0.set(z.x,z.y,z.z,z.w);else _0.set(z,p,K0,t);M0.viewport(O0.copy(_0).multiplyScalar(T0()).round())},this.getScissor=function(z){return z.copy(s)},this.setScissor=function(z,p,K0,t){if(z.isVector4)s.set(z.x,z.y,z.z,z.w);else s.set(z,p,K0,t);M0.scissor(w0.copy(s).multiplyScalar(T0()).round())},this.getScissorTest=function(){return I0},this.setScissorTest=function(z){M0.setScissorTest(I0=z)},this.setOpaqueSort=function(z){$0=z},this.setTransparentSort=function(z){Z8=z},this.getClearColor=function(z){return z.copy(X0.getClearColor())},this.setClearColor=function(){X0.setClearColor(...arguments)},this.getClearAlpha=function(){return X0.getClearAlpha()},this.setClearAlpha=function(){X0.setClearAlpha(...arguments)},this.clear=function(z=!0,p=!0,K0=!0){let t=0;if(z){let e=!1;if(c!==null){let j0=c.texture.format;e=L.has(j0)}if(e){let j0=c.texture.type,i0=O.has(j0),v0=X0.getClearColor(),p0=X0.getClearAlpha(),Q8=v0.r,H8=v0.g,B8=v0.b;if(i0)q[0]=Q8,q[1]=H8,q[2]=B8,q[3]=p0,T.clearBufferuiv(T.COLOR,0,q);else V[0]=Q8,V[1]=H8,V[2]=B8,V[3]=p0,T.clearBufferiv(T.COLOR,0,V)}else t|=T.COLOR_BUFFER_BIT}if(p)t|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(K0)t|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(t!==0)T.clear(t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),j=z},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",P0,!1),Q.removeEventListener("webglcontextrestored",X8,!1),Q.removeEventListener("webglcontextcreationerror",s0,!1),B!==null)B.dispose();X0.dispose(),H0.dispose(),R0.dispose(),x.dispose(),r0.dispose(),z0.dispose(),v.dispose(),R.dispose(),V0.dispose(),f0.dispose(),i.dispose(),m0.dispose(),m0.removeEventListener("sessionstart",mJ),m0.removeEventListener("sessionend",oJ),zJ.stop()};function P0(z){z.preventDefault(),KY("WebGLRenderer: Context Lost."),f=!0}function X8(){KY("WebGLRenderer: Context Restored."),f=!1;let z=G8.autoReset,p=m.enabled,K0=m.autoUpdate,t=m.needsUpdate,e=m.type;S0(),G8.autoReset=z,m.enabled=p,m.autoUpdate=K0,m.needsUpdate=t,m.type=e}function s0(z){K8("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function y0(z){let p=z.target;p.removeEventListener("dispose",y0),O8(p)}function O8(z){a8(z),r0.remove(z)}function a8(z){let p=r0.get(z).programs;if(p!==void 0){if(p.forEach(function(K0){i.releaseProgram(K0)}),z.isShaderMaterial||z.isNodeMaterial)i.releaseShaderCache(z)}}this.renderBufferDirect=function(z,p,K0,t,e,j0){if(p===null)p=N0;let i0=e.isMesh&&e.matrixWorld.determinantAffine()<0,v0=$G(z,p,K0,t,e);M0.setMaterial(t,i0);let p0=K0.index,Q8=1;if(t.wireframe===!0){if(p0=R.getWireframeAttribute(K0),p0===void 0)return;Q8=2}let H8=K0.drawRange,B8=K0.attributes.position,t0=H8.start*Q8,L8=(H8.start+H8.count)*Q8;if(j0!==null)t0=Math.max(t0,j0.start*Q8),L8=Math.min(L8,(j0.start+j0.count)*Q8);if(p0!==null)t0=Math.max(t0,0),L8=Math.min(L8,p0.count);else if(B8!==void 0&&B8!==null)t0=Math.max(t0,0),L8=Math.min(L8,B8.count);let r8=L8-t0;if(r8<0||r8===1/0)return;V0.setup(e,t,v0,K0,p0);let l8,x8=k;if(p0!==null)l8=_.get(p0),x8=J0,x8.setIndex(l8);if(e.isMesh)if(t.wireframe===!0)M0.setLineWidth(t.wireframeLinewidth*T0()),x8.setMode(T.LINES);else x8.setMode(T.TRIANGLES);else if(e.isLine){let CJ=t.linewidth;if(CJ===void 0)CJ=1;if(M0.setLineWidth(CJ*T0()),e.isLineSegments)x8.setMode(T.LINES);else if(e.isLineLoop)x8.setMode(T.LINE_LOOP);else x8.setMode(T.LINE_STRIP)}else if(e.isPoints)x8.setMode(T.POINTS);else if(e.isSprite)x8.setMode(T.TRIANGLES);if(e.isBatchedMesh)if(!l0.get("WEBGL_multi_draw")){let{_multiDrawStarts:CJ,_multiDrawCounts:o0,_multiDrawCount:vJ}=e,T8=p0?_.get(p0).bytesPerElement:1,q9=r0.get(t).currentProgram.getUniforms();for(let VJ=0;VJ<vJ;VJ++)q9.setValue(T,"_gl_DrawID",VJ),x8.render(CJ[VJ]/T8,o0[VJ])}else x8.renderMultiDraw(e._multiDrawStarts,e._multiDrawCounts,e._multiDrawCount);else if(e.isInstancedMesh)x8.renderInstances(t0,r8,e.count);else if(K0.isInstancedBufferGeometry){let CJ=K0._maxInstanceCount!==void 0?K0._maxInstanceCount:1/0,o0=Math.min(K0.instanceCount,CJ);x8.renderInstances(t0,r8,o0)}else x8.render(t0,r8)};function R8(z,p,K0,t){if(j!==null&&z.isNodeMaterial)j.setObject(t,z);if(y===!0)n.setState(z,K0,!1);if(z.transparent===!0&&z.side===o8&&z.forceSinglePass===!1)z.side=kJ,z.needsUpdate=!0,h7(z,p,t),z.side=Q9,z.needsUpdate=!0,h7(z,p,t),z.side=o8;else h7(z,p,t)}this.compile=function(z,p,K0=null){if(K0===null)K0=z;if(j!==null)j.renderStart(z,p,K0);if(A=R0.get(K0),A.init(p),M.push(A),K0.traverseVisible(function(e){if(e.isLight&&e.layers.test(p.layers)){if(A.pushLight(e),e.castShadow)A.pushShadow(e)}}),z!==K0)z.traverseVisible(function(e){if(e.isLight&&e.layers.test(p.layers)){if(A.pushLight(e),e.castShadow)A.pushShadow(e)}});if(A.setupLights(),j!==null)j.updateLights(A.state.lightsArray);if(w=this.localClippingEnabled,y=n.init(this.clippingPlanes,w),y===!0)n.setGlobalState(this.clippingPlanes,p);if(j!==null)m.render(A.state.shadowsArray,K0,p);let t=new Set;if(z.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let j0=e.material;if(j0)if(Array.isArray(j0))for(let i0=0;i0<j0.length;i0++){let v0=j0[i0];R8(v0,K0,p,e),t.add(v0)}else R8(j0,K0,p,e),t.add(j0)}),A=M.pop(),j!==null)j.renderEnd();return t},this.compileAsync=function(z,p,K0=null){let t=this.compile(z,p,K0);return new Promise((e)=>{function j0(){if(t.forEach(function(i0){let p0=r0.get(i0).currentProgram;if(p0===void 0||p0.isReady())t.delete(i0)}),t.size===0){e(z);return}setTimeout(j0,10)}if(l0.get("KHR_parallel_shader_compile")!==null)j0();else setTimeout(j0,10)})};let P8=null;function jJ(z){if(P8)P8(z)}function mJ(){zJ.stop()}function oJ(){zJ.start()}let zJ=new gH;if(zJ.setAnimationLoop(jJ),typeof self<"u")zJ.setContext(self);this.setAnimationLoop=function(z){P8=z,m0.setAnimationLoop(z),z===null?zJ.stop():zJ.start()},m0.addEventListener("sessionstart",mJ),m0.addEventListener("sessionend",oJ),this.render=function(z,p){if(p!==void 0&&p.isCamera!==!0){K8("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;if(j!==null)j.renderStart(z,p);let K0=m0.enabled===!0&&m0.isPresenting===!0,t=B!==null&&(c===null||K0)&&B.begin(S,c);if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(p.parent===null&&p.matrixWorldAutoUpdate===!0)p.updateMatrixWorld();if(m0.enabled===!0&&m0.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(m0.cameraAutoUpdate===!0)m0.updateCamera(p);p=m0.getCamera()}if(z.isScene===!0)z.onBeforeRender(S,z,p,c);if(A=R0.get(z,M.length),A.init(p),A.state.textureUnits=x.getTextureUnits(),M.push(A),g.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),p.isArrayCamera)E0.setFromArrayCamera(p);else a.setFromProjectionMatrix(g,$Y,p.reversedDepth);if(w=this.localClippingEnabled,y=n.init(this.clippingPlanes,w),C=H0.get(z,P.length),C.init(),P.push(C),this.info.render.frame++,m0.enabled===!0&&m0.isPresenting===!0){let i0=S.xr.getDepthSensingMesh();if(i0!==null)k6(i0,p,-1/0,S.sortObjects)}if(k6(z,p,0,S.sortObjects),C.finish(),j!==null)j.updateLights(A.state.lightsArray);if(S.sortObjects===!0)C.sort($0,Z8);if(L0=m0.enabled===!1||m0.isPresenting===!1||m0.hasDepthSensing()===!1,L0)X0.addToRenderList(C,z);if(this.info.autoReset===!0)this.info.reset();if(y===!0)n.beginShadows();let e=A.state.shadowsArray;if(m.render(e,z,p),y===!0)n.endShadows();if((t&&B.hasRenderPass())===!1){let{opaque:i0,transmissive:v0}=C;if(A.setupLights(),p.isArrayCamera){let p0=p.cameras;if(v0.length>0)for(let Q8=0,H8=p0.length;Q8<H8;Q8++){let B8=p0[Q8];pQ(i0,v0,z,B8)}if(L0)X0.render(z);for(let Q8=0,H8=p0.length;Q8<H8;Q8++){let B8=p0[Q8];gQ(C,z,B8,B8.viewport)}}else{if(v0.length>0)pQ(i0,v0,z,p);if(L0)X0.render(z);gQ(C,z,p)}}if(c!==null&&U0===0)x.updateMultisampleRenderTarget(c),x.updateRenderTargetMipmap(c);if(t)B.end(S);if(z.isScene===!0)z.onAfterRender(S,z,p);if(V0.resetDefaultState(),W0=-1,Q0=null,M.pop(),M.length>0){if(A=M[M.length-1],x.setTextureUnits(A.state.textureUnits),y===!0)n.setGlobalState(S.clippingPlanes,A.state.camera)}else A=null;if(P.pop(),P.length>0)C=P[P.length-1];else C=null;if(j!==null)j.renderEnd()};function k6(z,p,K0,t){if(z.visible===!1)return;if(z.layers.test(p.layers)){if(z.isGroup)K0=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(p)}else if(z.isLight){if(A.pushLight(z),z.castShadow)A.pushShadow(z)}else if(z.isSprite){let i0=p.isArrayCamera?E0:a;if(!z.frustumCulled||z.intersectsFrustum(i0)){if(t)Y0.setFromMatrixPosition(z.matrixWorld).applyMatrix4(g);let v0=v.update(z),p0=z.material;if(p0.visible)C.push(z,v0,p0,K0,Y0.z,null,p)}}else if(z.isMesh||z.isLine||z.isPoints){let i0=p.isArrayCamera?E0:a;if(!z.frustumCulled||z.intersectsFrustum(i0)){let v0=v.update(z),p0=z.material;if(t){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();Y0.copy(z.boundingSphere.center)}else{if(v0.boundingSphere===null)v0.computeBoundingSphere();Y0.copy(v0.boundingSphere.center)}Y0.applyMatrix4(z.matrixWorld).applyMatrix4(g)}if(Array.isArray(p0)){let Q8=v0.groups;for(let H8=0,B8=Q8.length;H8<B8;H8++){let t0=Q8[H8],L8=p0[t0.materialIndex];if(L8&&L8.visible)C.push(z,v0,L8,K0,Y0.z,t0,p)}}else if(p0.visible)C.push(z,v0,p0,K0,Y0.z,null,p)}}}let j0=z.children;for(let i0=0,v0=j0.length;i0<v0;i0++)k6(j0[i0],p,K0,t)}function gQ(z,p,K0,t){let{opaque:e,transmissive:j0,transparent:i0}=z;if(A.setupLightsView(K0),y===!0)n.setGlobalState(S.clippingPlanes,K0);if(t)M0.viewport(O0.copy(t));if(e.length>0)i9(e,p,K0);if(j0.length>0)i9(j0,p,K0);if(i0.length>0)i9(i0,p,K0);M0.buffers.depth.setTest(!0),M0.buffers.depth.setMask(!0),M0.buffers.color.setMask(!0),M0.setPolygonOffset(!1)}function pQ(z,p,K0,t){if((K0.isScene===!0?K0.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[t.id]===void 0){let t0=l0.has("EXT_color_buffer_half_float")||l0.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[t.id]=new t8(1,1,{generateMipmaps:!0,type:t0?YJ:F6,minFilter:q7,samples:Math.max(4,F8.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:I8.workingColorSpace})}let j0=A.state.transmissionRenderTarget[t.id],i0=t.viewport||O0;j0.setSize(i0.z*S.transmissionResolutionScale,i0.w*S.transmissionResolutionScale);let v0=S.getRenderTarget(),p0=S.getActiveCubeFace(),Q8=S.getActiveMipmapLevel();if(S.setRenderTarget(j0),S.getClearColor(G0),q0=S.getClearAlpha(),q0<1)S.setClearColor(16777215,0.5);if(S.clear(),L0)X0.render(K0);let H8=S.toneMapping;S.toneMapping=tJ;let B8=t.viewport;if(t.viewport!==void 0)t.viewport=void 0;if(A.setupLightsView(t),y===!0)n.setGlobalState(S.clippingPlanes,t);if(i9(z,K0,t),x.updateMultisampleRenderTarget(j0),x.updateRenderTargetMipmap(j0),l0.has("WEBGL_multisampled_render_to_texture")===!1){let t0=!1;for(let L8=0,r8=p.length;L8<r8;L8++){let l8=p[L8],{object:x8,geometry:CJ,material:o0,group:vJ}=l8;if(o0.side===o8&&x8.layers.test(t.layers)){let T8=o0.side;o0.side=kJ,o0.needsUpdate=!0,o9(x8,K0,t,CJ,o0,vJ),o0.side=T8,o0.needsUpdate=!0,t0=!0}}if(t0===!0)x.updateMultisampleRenderTarget(j0),x.updateRenderTargetMipmap(j0)}if(S.setRenderTarget(v0,p0,Q8),S.setClearColor(G0,q0),B8!==void 0)t.viewport=B8;S.toneMapping=H8}function i9(z,p,K0){let t=p.isScene===!0?p.overrideMaterial:null;for(let e=0,j0=z.length;e<j0;e++){let i0=z[e],{object:v0,geometry:p0,group:Q8}=i0,H8=i0.material;if(H8.allowOverride===!0&&t!==null)H8=t;if(v0.layers.test(K0.layers))o9(v0,p,K0,p0,H8,Q8)}}function o9(z,p,K0,t,e,j0){if(j!==null&&e.isNodeMaterial)j.setObject(z,e);if(z.onBeforeRender(S,p,K0,t,e,j0),z.modelViewMatrix.multiplyMatrices(K0.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),e.onBeforeRender(S,p,K0,t,z,j0),e.transparent===!0&&e.side===o8&&e.forceSinglePass===!1)e.side=kJ,e.needsUpdate=!0,S.renderBufferDirect(K0,p,t,e,z,j0),e.side=Q9,e.needsUpdate=!0,S.renderBufferDirect(K0,p,t,e,z,j0),e.side=o8;else S.renderBufferDirect(K0,p,t,e,z,j0);z.onAfterRender(S,p,K0,t,e,j0)}function MW(z){let p=0;for(let K0 of z)if(K0.texture!==null)p++;return p}function h7(z,p,K0){if(p.isScene!==!0)p=N0;let t=r0.get(z),e=A.state.lights,j0=A.state.shadowsArray,i0=e.state.version,v0=i.getParameters(z,e.state,j0,p,K0,A.state.lightProbeGridArray),p0=i.getProgramCacheKey(v0),Q8=t.programs;t.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?p.environment:null,t.fog=p.fog;let H8=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;if(t.envMap=z0.get(z.envMap||t.environment,H8),t.envMapRotation=t.environment!==null&&z.envMap===null?p.environmentRotation:z.envMapRotation,Q8===void 0)z.addEventListener("dispose",y0),Q8=new Map,t.programs=Q8,t.programVariants=new Map;let B8=Q8.get(p0);if(B8!==void 0){if(t.currentProgram===B8&&t.lightsStateVersion===i0)return LW(z,v0),B8}else{if(v0.uniforms=i.getUniforms(z),j!==null&&z.isNodeMaterial)j.build(z,K0,v0);z.onBeforeCompile(v0,S),B8=i.acquireProgram(v0,p0),Q8.set(p0,B8),t.uniforms=v0.uniforms}let t0=t.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)t0.clippingPlanes=n.uniform;if(LW(z,v0),t.needsLights=YG(z),t.lightsStateVersion=i0,t.needsLights)t0.ambientLightColor.value=e.state.ambient,t0.sunLights.value=e.state.sun,t0.sunLightShadows.value=e.state.sunShadow,t0.directionalLights.value=e.state.directional,t0.directionalLightShadows.value=e.state.directionalShadow,t0.spotLights.value=e.state.spot,t0.spotLightShadows.value=e.state.spotShadow,t0.rectAreaLights.value=e.state.rectArea,t0.ltc_1.value=e.state.rectAreaLTC1,t0.ltc_2.value=e.state.rectAreaLTC2,t0.pointLights.value=e.state.point,t0.pointLightShadows.value=e.state.pointShadow,t0.hemisphereLights.value=e.state.hemi,t0.sunShadowMatrix.value=e.state.sunShadowMatrix,t0.sunShadowCascade.value=e.state.sunShadowCascade,t0.directionalShadowMatrix.value=e.state.directionalShadowMatrix,t0.spotLightMatrix.value=e.state.spotLightMatrix,t0.spotLightMap.value=e.state.spotLightMap,t0.pointShadowMatrix.value=e.state.pointShadowMatrix;return t.numLightProbeGrids=MW(A.state.lightProbeGridArray),t.currentProgram=B8,t.uniformsList=null,B8}function ZG(z,p,K0,t,e){let j0=r0.get(z),i0=j0.currentProgram.id+","+t+","+e,v0=j0.programVariants.get(i0);if(v0===void 0)v0=h7(z,p,K0),j0.programVariants.set(i0,v0);else j0.currentProgram=v0,j0.uniformsList=null,j0.outputColorSpace=t,j0.toneMapping=e;return v0}function RW(z){if(z.uniformsList===null){let p=z.currentProgram.getUniforms();z.uniformsList=BQ.seqWithValue(p.seq,z.uniforms)}return z.uniformsList}function LW(z,p){let K0=r0.get(z);K0.outputColorSpace=p.outputColorSpace,K0.batching=p.batching,K0.batchingColor=p.batchingColor,K0.instancing=p.instancing,K0.instancingColor=p.instancingColor,K0.instancingMorph=p.instancingMorph,K0.skinning=p.skinning,K0.morphTargets=p.morphTargets,K0.morphNormals=p.morphNormals,K0.morphColors=p.morphColors,K0.morphTargetsCount=p.morphTargetsCount,K0.numClippingPlanes=p.numClippingPlanes,K0.numIntersection=p.numClipIntersection,K0.vertexAlphas=p.vertexAlphas,K0.vertexTangents=p.vertexTangents,K0.toneMapping=p.toneMapping}function $G(z,p,K0,t,e){if(p.isScene!==!0)p=N0;x.resetTextureUnits();let j0=p.fog,i0=t.isMeshStandardMaterial||t.isMeshLambertMaterial||t.isMeshPhongMaterial?p.environment:null,v0=c===null?S.outputColorSpace:c.isXRRenderTarget===!0?c.texture.colorSpace:I8.workingColorSpace,p0=t.isMeshStandardMaterial||t.isMeshLambertMaterial&&!t.envMap||t.isMeshPhongMaterial&&!t.envMap,Q8=z0.get(t.envMap||i0,p0),H8=t.vertexColors===!0&&!!K0.attributes.color&&K0.attributes.color.itemSize===4,B8=!!K0.attributes.tangent&&(!!t.normalMap||t.anisotropy>0),t0=!!K0.morphAttributes.position,L8=!!K0.morphAttributes.normal,r8=!!K0.morphAttributes.color,l8=tJ;if(t.toneMapped){if(c===null||c.isXRRenderTarget===!0)l8=S.toneMapping}let x8=K0.morphAttributes.position||K0.morphAttributes.normal||K0.morphAttributes.color,CJ=x8!==void 0?x8.length:0,o0=r0.get(t),vJ=A.state.lights;if(y===!0){if(w===!0||z!==Q0){let u8=z===Q0&&t.id===W0;n.setState(t,z,u8)}}let T8=!1,q9=!1;if(t.version===o0.__version){if(o0.needsLights&&o0.lightsStateVersion!==vJ.state.version)T8=!0;else if(e.isBatchedMesh&&o0.batching===!1)T8=!0;else if(!e.isBatchedMesh&&o0.batching===!0)T8=!0;else if(e.isBatchedMesh&&o0.batchingColor===!0&&e._colorsTexture===null)T8=!0;else if(e.isBatchedMesh&&o0.batchingColor===!1&&e._colorsTexture!==null)T8=!0;else if(e.isInstancedMesh&&o0.instancing===!1)T8=!0;else if(!e.isInstancedMesh&&o0.instancing===!0)T8=!0;else if(e.isSkinnedMesh&&o0.skinning===!1)T8=!0;else if(!e.isSkinnedMesh&&o0.skinning===!0)T8=!0;else if(e.isInstancedMesh&&o0.instancingColor===!0&&e.instanceColor===null)T8=!0;else if(e.isInstancedMesh&&o0.instancingColor===!1&&e.instanceColor!==null)T8=!0;else if(e.isInstancedMesh&&o0.instancingMorph===!0&&e.morphTexture===null)T8=!0;else if(e.isInstancedMesh&&o0.instancingMorph===!1&&e.morphTexture!==null)T8=!0;else if(o0.envMap!==Q8)T8=!0;else if(t.fog===!0&&o0.fog!==j0)T8=!0;else if(o0.numClippingPlanes!==void 0&&(o0.numClippingPlanes!==n.numPlanes||o0.numIntersection!==n.numIntersection))T8=!0;else if(o0.vertexAlphas!==H8)T8=!0;else if(o0.vertexTangents!==B8)T8=!0;else if(o0.morphTargets!==t0)T8=!0;else if(o0.morphNormals!==L8)T8=!0;else if(o0.morphColors!==r8)T8=!0;else if(o0.morphTargetsCount!==CJ)T8=!0;else if(o0.numLightProbeGrids!==MW(A.state.lightProbeGridArray))T8=!0;else if(o0.outputColorSpace!==v0||o0.toneMapping!==l8)q9=!0}else T8=!0,o0.__version=t.version;let VJ=o0.currentProgram;if(T8===!0||q9===!0){if(VJ=q9===!0?ZG(t,p,e,v0,l8):h7(t,p,e),j&&t.isNodeMaterial)j.onUpdateProgram(t,VJ,o0)}let mQ=!1,a6=!1,M9=!1,C8=VJ.getUniforms(),DJ=o0.uniforms;if(M0.useProgram(VJ.program))mQ=!0,a6=!0,M9=!0;if(t.id!==W0)W0=t.id,a6=!0;if(mQ||Q0!==z){if(M0.buffers.depth.getReversed()&&z.reversedDepth!==!0)z._reversedDepth=!0,z.updateProjectionMatrix();C8.setValue(T,"projectionMatrix",z.projectionMatrix),C8.setValue(T,"viewMatrix",z.matrixWorldInverse);let UJ=C8.map.cameraPosition;if(UJ!==void 0)UJ.setValue(T,o.setFromMatrixPosition(z.matrixWorld));if(F8.logarithmicDepthBuffer)C8.setValue(T,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(t.isMeshPhongMaterial||t.isMeshToonMaterial||t.isMeshLambertMaterial||t.isMeshBasicMaterial||t.isMeshStandardMaterial||t.isShaderMaterial)C8.setValue(T,"isOrthographic",z.isOrthographicCamera===!0);if(Q0!==z)Q0=z,a6=!0,M9=!0}if(o0.needsLights){if(vJ.state.sunShadowMap.length>0)C8.setValue(T,"sunShadowMap",vJ.state.sunShadowMap,x);if(vJ.state.directionalShadowMap.length>0)C8.setValue(T,"directionalShadowMap",vJ.state.directionalShadowMap,x);if(vJ.state.spotShadowMap.length>0)C8.setValue(T,"spotShadowMap",vJ.state.spotShadowMap,x);if(vJ.state.pointShadowMap.length>0)C8.setValue(T,"pointShadowMap",vJ.state.pointShadowMap,x)}if(e.isSkinnedMesh){C8.setOptional(T,e,"bindMatrix"),C8.setOptional(T,e,"bindMatrixInverse");let u8=e.skeleton;if(u8){if(u8.boneTexture===null)u8.computeBoneTexture();C8.setValue(T,"boneTexture",u8.boneTexture,x)}}if(e.isBatchedMesh){if(C8.setOptional(T,e,"batchingTexture"),C8.setValue(T,"batchingTexture",e._matricesTexture,x),C8.setOptional(T,e,"batchingIdTexture"),C8.setValue(T,"batchingIdTexture",e._indirectTexture,x),C8.setOptional(T,e,"batchingColorTexture"),e._colorsTexture!==null)C8.setValue(T,"batchingColorTexture",e._colorsTexture,x)}let X6=K0.morphAttributes;if(X6.position!==void 0||X6.normal!==void 0||X6.color!==void 0)B0.update(e,K0,VJ);if(a6||o0.receiveShadow!==e.receiveShadow)o0.receiveShadow=e.receiveShadow,C8.setValue(T,"receiveShadow",e.receiveShadow);if((t.isMeshStandardMaterial||t.isMeshLambertMaterial||t.isMeshPhongMaterial)&&t.envMap===null&&p.environment!==null)DJ.envMapIntensity.value=p.environmentIntensity;if(DJ.dfgLUT!==void 0)DJ.dfgLUT.value=LO();if(a6){if(C8.setValue(T,"toneMappingExposure",S.toneMappingExposure),o0.needsLights)KG(DJ,M9);if(j0&&t.fog===!0)r.refreshFogUniforms(DJ,j0);if(r.refreshMaterialUniforms(DJ,t,c0,x0,A.state.transmissionRenderTarget[z.id]),o0.needsLights&&o0.numLightProbeGrids>0){let u8=I,UJ=0;for(let R6 of A.state.lightProbeGridArray){if(R6.texture===null)continue;u8.textures[UJ]=R6.texture,u8.min[UJ]=R6.boundingBox.min,u8.max[UJ]=R6.boundingBox.max,u8.resolution[UJ]=R6.resolution,u8.intensity[UJ]=R6.intensity,UJ++}for(let R6 in u8)u8[R6].length=UJ;DJ.probesSH.value=u8.textures,DJ.probesMin.value=u8.min,DJ.probesMax.value=u8.max,DJ.probesResolution.value=u8.resolution,DJ.probesIntensity.value=u8.intensity}BQ.upload(T,RW(o0),DJ,x)}if(t.isShaderMaterial&&t.uniformsNeedUpdate===!0)BQ.upload(T,RW(o0),DJ,x),t.uniformsNeedUpdate=!1;if(t.isSpriteMaterial)C8.setValue(T,"center",e.center);if(C8.setValue(T,"modelViewMatrix",e.modelViewMatrix),C8.setValue(T,"normalMatrix",e.normalMatrix),C8.setValue(T,"modelMatrix",e.matrixWorld),t.uniformsGroups!==void 0){let u8=t.uniformsGroups;for(let UJ=0,R6=u8.length;UJ<R6;UJ++){let IW=u8[UJ];f0.update(IW,VJ),f0.bind(IW,VJ)}}return VJ}function KG(z,p){z.ambientLightColor.needsUpdate=p,z.sunLights.needsUpdate=p,z.sunLightShadows.needsUpdate=p,z.directionalLights.needsUpdate=p,z.directionalLightShadows.needsUpdate=p,z.pointLights.needsUpdate=p,z.pointLightShadows.needsUpdate=p,z.spotLights.needsUpdate=p,z.spotLightShadows.needsUpdate=p,z.rectAreaLights.needsUpdate=p,z.hemisphereLights.needsUpdate=p}function YG(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return Z0},this.getActiveMipmapLevel=function(){return U0},this.getRenderTarget=function(){return c},this.setRenderTargetTextures=function(z,p,K0){let t=r0.get(z);if(t.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,t.__autoAllocateDepthBuffer===!1)t.__useRenderToTexture=!1;r0.get(z.texture).__webglTexture=p,r0.get(z.depthTexture).__webglTexture=t.__autoAllocateDepthBuffer?void 0:K0,t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,p){let K0=r0.get(z);K0.__webglFramebuffer=p,K0.__useDefaultFramebuffer=p===void 0},this.setRenderTarget=function(z,p=0,K0=0){c=z,Z0=p,U0=K0;let t=null,e=!1,j0=!1;if(z){let v0=r0.get(z);if(v0.__useDefaultFramebuffer!==void 0){M0.bindFramebuffer(T.FRAMEBUFFER,v0.__webglFramebuffer),O0.copy(z.viewport),w0.copy(z.scissor),k0=z.scissorTest,M0.viewport(O0),M0.scissor(w0),M0.setScissorTest(k0),W0=-1;return}else if(v0.__webglFramebuffer===void 0)x.setupRenderTarget(z);else if(v0.__hasExternalTextures)x.rebindTextures(z,r0.get(z.texture).__webglTexture,r0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let H8=z.depthTexture;if(v0.__boundDepthTexture!==H8){if(H8!==null&&r0.has(H8)&&(z.width!==H8.image.width||z.height!==H8.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(z)}}let p0=z.texture;if(p0.isData3DTexture||p0.isDataArrayTexture||p0.isCompressedArrayTexture)j0=!0;let Q8=r0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(Q8[p]))t=Q8[p][K0];else t=Q8[p];e=!0}else if(z.samples>0&&x.useMultisampledRTT(z)===!1)t=r0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(Q8))t=Q8[K0];else t=Q8;O0.copy(z.viewport),w0.copy(z.scissor),k0=z.scissorTest}else O0.copy(_0).multiplyScalar(c0).round(),w0.copy(s).multiplyScalar(c0).round(),k0=I0;if(K0!==0)t=l;if(M0.bindFramebuffer(T.FRAMEBUFFER,t))M0.drawBuffers(z,t);if(M0.viewport(O0),M0.scissor(w0),M0.setScissorTest(k0),e){let v0=r0.get(z.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+p,v0.__webglTexture,K0)}else if(j0){let v0=p;for(let p0=0;p0<z.textures.length;p0++){let Q8=r0.get(z.textures[p0]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+p0,Q8.__webglTexture,K0,v0)}}else if(z!==null&&K0!==0){let v0=r0.get(z.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,v0.__webglTexture,K0)}W0=-1};function BW(z){let p=r0.get(z);if(p.__readFormat!==z.format||p.__readType!==z.type)p.__readFormat=z.format,p.__readType=z.type,p.__formatReadable=F8.textureFormatReadable(z.format),p.__typeReadable=F8.textureTypeReadable(z.type);return p}if(this.readRenderTargetPixels=function(z,p,K0,t,e,j0,i0,v0=0){if(!(z&&z.isWebGLRenderTarget)){K8("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let p0=r0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&i0!==void 0)p0=p0[i0];if(Array.isArray(p0))p0=p0[0];if(p0){let Q8=M0.getBoundFramebuffer(T.READ_FRAMEBUFFER);M0.bindFramebuffer(T.READ_FRAMEBUFFER,p0);try{let H8=z.textures[v0],B8=H8.format,t0=H8.type;if(z.textures.length>1)T.readBuffer(T.COLOR_ATTACHMENT0+v0);let L8=BW(H8);if(L8.__formatReadable===!1){K8("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(L8.__typeReadable===!1){K8("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(p>=0&&p<=z.width-t&&(K0>=0&&K0<=z.height-e))T.readPixels(p,K0,t,e,D0.convert(B8),D0.convert(t0),j0)}finally{M0.bindFramebuffer(T.READ_FRAMEBUFFER,Q8)}}},this.readRenderTargetPixelsAsync=async function(z,p,K0,t,e,j0,i0,v0=0){if(!(z&&z.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let p0=r0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&i0!==void 0)p0=p0[i0];if(Array.isArray(p0))p0=p0[0];if(p0)if(p>=0&&p<=z.width-t&&(K0>=0&&K0<=z.height-e)){let Q8=M0.getBoundFramebuffer(T.READ_FRAMEBUFFER);M0.bindFramebuffer(T.READ_FRAMEBUFFER,p0);let H8=z.textures[v0],B8=H8.format,t0=H8.type;if(z.textures.length>1)T.readBuffer(T.COLOR_ATTACHMENT0+v0);let L8=BW(H8);if(L8.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(L8.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let r8=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,r8),T.bufferData(T.PIXEL_PACK_BUFFER,j0.byteLength,T.STREAM_READ),T.readPixels(p,K0,t,e,D0.convert(B8),D0.convert(t0),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),M0.bindFramebuffer(T.READ_FRAMEBUFFER,Q8);let l8=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await ZH(T,l8,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,r8),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,j0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(r8),T.deleteSync(l8),j0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,p=null,K0=0){let t=Math.pow(2,-K0),e=Math.floor(z.image.width*t),j0=Math.floor(z.image.height*t),i0=p!==null?p.x:0,v0=p!==null?p.y:0;x.setTexture2D(z,0),M0.activeTexture(T.TEXTURE0),T.copyTexSubImage2D(T.TEXTURE_2D,K0,0,0,i0,v0,e,j0),M0.unbindTexture()},this.copyTextureToTexture=function(z,p,K0=null,t=null,e=0,j0=0){let i0,v0,p0,Q8,H8,B8,t0,L8,r8,l8=z.isCompressedTexture?z.mipmaps[j0]:z.image;if(K0!==null)i0=K0.max.x-K0.min.x,v0=K0.max.y-K0.min.y,p0=K0.isBox3?K0.max.z-K0.min.z:1,Q8=K0.min.x,H8=K0.min.y,B8=K0.isBox3?K0.min.z:0;else{let C8=Math.pow(2,-e);if(i0=Math.floor(z.width*C8),v0=Math.floor(z.height*C8),z.isDataArrayTexture)p0=l8.depth;else if(z.isData3DTexture)p0=Math.floor(l8.depth*C8);else p0=1;Q8=0,H8=0,B8=0}if(t!==null)t0=t.x,L8=t.y,r8=t.z;else t0=0,L8=0,r8=0;let x8=D0.convert(p.format),CJ=D0.convert(p.type),o0;if(p.isData3DTexture)x.setTexture3D(p,0),o0=T.TEXTURE_3D;else if(p.isDataArrayTexture||p.isCompressedArrayTexture)x.setTexture2DArray(p,0),o0=T.TEXTURE_2D_ARRAY;else x.setTexture2D(p,0),o0=T.TEXTURE_2D;M0.activeTexture(T.TEXTURE0),M0.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,p.flipY),M0.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),M0.pixelStorei(T.UNPACK_ALIGNMENT,p.unpackAlignment);let vJ=M0.getParameter(T.UNPACK_ROW_LENGTH),T8=M0.getParameter(T.UNPACK_IMAGE_HEIGHT),q9=M0.getParameter(T.UNPACK_SKIP_PIXELS),VJ=M0.getParameter(T.UNPACK_SKIP_ROWS),mQ=M0.getParameter(T.UNPACK_SKIP_IMAGES);M0.pixelStorei(T.UNPACK_ROW_LENGTH,l8.width),M0.pixelStorei(T.UNPACK_IMAGE_HEIGHT,l8.height),M0.pixelStorei(T.UNPACK_SKIP_PIXELS,Q8),M0.pixelStorei(T.UNPACK_SKIP_ROWS,H8),M0.pixelStorei(T.UNPACK_SKIP_IMAGES,B8);let a6=z.isDataArrayTexture||z.isData3DTexture,M9=p.isDataArrayTexture||p.isData3DTexture;if(z.isDepthTexture){let C8=r0.get(z),DJ=r0.get(p),X6=r0.get(C8.__renderTarget),u8=r0.get(DJ.__renderTarget);M0.bindFramebuffer(T.READ_FRAMEBUFFER,X6.__webglFramebuffer),M0.bindFramebuffer(T.DRAW_FRAMEBUFFER,u8.__webglFramebuffer);for(let UJ=0;UJ<p0;UJ++){if(a6)T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,r0.get(z).__webglTexture,e,B8+UJ),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,r0.get(p).__webglTexture,j0,r8+UJ);T.blitFramebuffer(Q8,H8,Q8+i0,H8+v0,t0,L8,t0+i0,L8+v0,T.DEPTH_BUFFER_BIT,T.NEAREST)}M0.bindFramebuffer(T.READ_FRAMEBUFFER,null),M0.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(e!==0||z.isRenderTargetTexture||r0.has(z)){let C8=r0.get(z),DJ=r0.get(p);M0.bindFramebuffer(T.READ_FRAMEBUFFER,h),M0.bindFramebuffer(T.DRAW_FRAMEBUFFER,d);for(let X6=0;X6<p0;X6++){if(a6)T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,C8.__webglTexture,e,B8+X6);else T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,C8.__webglTexture,e);if(M9)T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,DJ.__webglTexture,j0,r8+X6);else T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,DJ.__webglTexture,j0);if(e!==0)T.blitFramebuffer(Q8,H8,Q8+i0,H8+v0,t0,L8,t0+i0,L8+v0,T.COLOR_BUFFER_BIT,T.NEAREST);else if(M9)T.copyTexSubImage3D(o0,j0,t0,L8,r8+X6,Q8,H8,i0,v0);else T.copyTexSubImage2D(o0,j0,t0,L8,Q8,H8,i0,v0)}M0.bindFramebuffer(T.READ_FRAMEBUFFER,null),M0.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(M9)if(z.isDataTexture||z.isData3DTexture)T.texSubImage3D(o0,j0,t0,L8,r8,i0,v0,p0,x8,CJ,l8.data);else if(p.isCompressedArrayTexture)T.compressedTexSubImage3D(o0,j0,t0,L8,r8,l8.width,l8.height,p0,x8,l8.data);else T.texSubImage3D(o0,j0,t0,L8,r8,i0,v0,p0,x8,CJ,l8);else if(z.isDataTexture)T.texSubImage2D(T.TEXTURE_2D,j0,t0,L8,i0,v0,x8,CJ,l8.data);else if(z.isCompressedTexture)T.compressedTexSubImage2D(T.TEXTURE_2D,j0,t0,L8,l8.width,l8.height,x8,l8.data);else T.texSubImage2D(T.TEXTURE_2D,j0,t0,L8,i0,v0,x8,CJ,l8);if(M0.pixelStorei(T.UNPACK_ROW_LENGTH,vJ),M0.pixelStorei(T.UNPACK_IMAGE_HEIGHT,T8),M0.pixelStorei(T.UNPACK_SKIP_PIXELS,q9),M0.pixelStorei(T.UNPACK_SKIP_ROWS,VJ),M0.pixelStorei(T.UNPACK_SKIP_IMAGES,mQ),j0===0&&p.generateMipmaps===!0&&p.mipmapsAutoUpdate===!0)T.generateMipmap(o0);M0.unbindTexture()},this.initRenderTarget=function(z){if(r0.get(z).__webglFramebuffer===void 0)x.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)x.setTextureCube(z,0);else if(z.isData3DTexture)x.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)x.setTexture2DArray(z,0);else x.setTexture2D(z,0);M0.unbindTexture()},this.resetState=function(){Z0=0,U0=0,c=null,M0.reset(),V0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $Y}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=I8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=I8._getUnpackColorSpace()}}var e0=WQ.lerp,W8=WQ.clamp,m8=WQ.smoothstep,b=(J=0,Q=0,Z=0)=>new u(J,Q,Z),KU=7,a0=()=>(KU=KU*16807%2147483647)/2147483647,eZ=(J,Q)=>{let Z=Math.sin(J*127.1+Q*311.7)*43758.5453;return Z-Math.floor(Z)};function nJ(J,Q){let Z=Math.floor(J),$=Math.floor(Q),K=J-Z,Y=Q-$,W=K*K*(3-2*K),X=Y*Y*(3-2*Y);return e0(e0(eZ(Z,$),eZ(Z+1,$),W),e0(eZ(Z,$+1),eZ(Z+1,$+1),W),X)*2-1}var K6=(J,Q,Z=4)=>{let $=0,K=0.5;for(let Y=0;Y<Z;Y++)$+=K*nJ(J,Q),J=J*2.03+17,Q=Q*2.03+5,K*=0.5;return $};function IQ(J,Q){J-=Math.floor(J),Q-=Math.floor(Q);let Z=0;for(let $ of[-1,1])for(let K of[-1,0,1]){let Y=Q+K-0.5,W=0.5+$*(0.235+0.17*Y),X=Math.abs(J-W)/0.235,H=Math.abs(Y)/0.86;if(X<1&&H<1)Z=Math.max(Z,Math.sqrt(1-X*X)*Math.sqrt(1-H*H*H*H)*(0.8+0.2*Math.cos(Y*3)))}return Z}function J$(J,Q,Z){let $=new Float32Array(J*J);for(let U=0;U<J;U++)for(let G=0;G<J;G++)$[U*J+G]=Q(G/J,1-U/J);let K=document.createElement("canvas");K.width=K.height=J;let Y=K.getContext("2d"),W=Y.createImageData(J,J),X=(U,G)=>$[(G+J)%J*J+(U+J)%J];for(let U=0;U<J;U++)for(let G=0;G<J;G++){let E=(X(G-1,U)-X(G+1,U))*Z,N=(X(G,U+1)-X(G,U-1))*Z,F=Math.hypot(E,N,1),D=(U*J+G)*4;W.data[D]=(E/F*0.5+0.5)*255,W.data[D+1]=(N/F*0.5+0.5)*255,W.data[D+2]=(1/F*0.5+0.5)*255,W.data[D+3]=255}Y.putImageData(W,0,0);let H=new l6(K);return H.wrapS=H.wrapT=$Q,H.anisotropy=8,{normal:H,H:$}}function sJ(J,Q,Z,$=!0){let K=document.createElement("canvas");K.width=J,K.height=Q,Z(K.getContext("2d"),J,Q);let Y=new l6(K);if($)Y.colorSpace=K9;return Y.wrapS=Y.wrapT=$Q,Y.anisotropy=8,Y}var BO=J$(512,(J,Q)=>IQ(J*8,Q*8),9).normal,YU=J$(256,(J,Q)=>{let Z=J*24,$=Q*24;return(Math.floor(Z)+Math.floor($))%2?Math.sin(Z%1*Math.PI):Math.sin($%1*Math.PI)},2.2).normal,IO=sJ(512,512,(J,Q)=>{let Z=J.createImageData(Q,Q);for(let $=0;$<Q;$++)for(let K=0;K<Q;K++){let Y=0.52+0.48*IQ(K/64,(Q-$)/64),W=0.94+0.06*nJ(K*0.7,$*0.7),X=255*Math.min(1,Y*W),H=($*Q+K)*4;Z.data[H]=X,Z.data[H+1]=X*0.985,Z.data[H+2]=X*0.97,Z.data[H+3]=255}J.putImageData(Z,0,0)}),C7=(J,Q,Z)=>{return J=J.clone(),J.repeat.set(Q,Z),J.needsUpdate=!0,J},q6=(J,Q=3,Z=3,$={})=>new Z6({color:J,map:C7(IO,Q,Z),normalMap:C7(BO,Q,Z),normalScale:new F0(1.3,1.3),roughness:0.95,sheen:0.8,sheenRoughness:0.5,sheenColor:new u0(J).lerp(new u0("#fff"),0.35),side:o8,...$}),Q$=(J,Q=6,Z=6,$={})=>new Z6({color:J,normalMap:C7(YU,Q,Z),normalScale:new F0(0.5,0.5),roughness:0.92,sheen:0.5,sheenRoughness:0.6,sheenColor:new u0(J).lerp(new u0("#fff"),0.4),side:o8,...$}),g0=(J,Q=0.6,Z={})=>new Z6({color:J,roughness:Q,...Z});function A0(J,Q,Z=0,$=0,K=0,Y){let W=new e8(J,Q);return W.position.set(Z,$,K),W.castShadow=W.receiveShadow=!0,Y&&Y.add(W),W}function Y6(J,Q,Z,$=0.1,K=5){let Y=Math.min($,J/2-0.001,Q/2-0.001),W=new cJ,X=J/2-Y,H=Q/2-Y;W.absarc(X,H,Y,0,Math.PI/2),W.absarc(-X,H,Y,Math.PI/2,Math.PI),W.absarc(-X,-H,Y,Math.PI,Math.PI*1.5),W.absarc(X,-H,Y,Math.PI*1.5,Math.PI*2);let U=Math.min(0.06,Z/3,Y*0.8),G=new D6(W,{depth:Z-2*U,bevelEnabled:!0,bevelSize:U,bevelThickness:U,bevelOffset:-U,bevelSegments:3,curveSegments:K*2});return G.translate(0,0,-(Z/2-U)),G}function _Q(J,Q,Z,$,K,Y=1,W=0){let X=Q*9,H=Z*8,U=new JJ(1,1,X,H),G=U.attributes.position,E=new Float32Array(G.count*3),N=new u0,F=b();for(let D=0;D<=H;D++)for(let L=0;L<=X;L++){let O=L/X,q=1-D/H,[V,I]=J(q),C=W/2+O*(Math.PI*2-W),[A,P]=J(Math.min(1,q+0.01)),[M,B]=J(Math.max(0,q-0.01)),S=IQ(O*Q,q*Z);F.set(P-B,-(A-M),0).normalize();let f=$*(S-0.5)*Math.min(1,V*8),j=V+F.x*f,l=D*(X+1)+L;G.setXYZ(l,Math.sin(C)*j,I+F.y*f,Math.cos(C)*j*Y),K(N,C,q,O*Q,q*Z);let h=0.42+0.58*S;E[l*3]=N.r*h,E[l*3+1]=N.g*h*0.99,E[l*3+2]=N.b*h*0.98}return U.setAttribute("color",new KJ(E,3)),U.computeVertexNormals(),U}var gY=()=>new Z6({vertexColors:!0,roughness:0.95,sheen:0.55,sheenRoughness:0.45,sheenColor:new u0("#ffd9a0"),side:o8});function _8(J,Q=0.035,Z=48){let $=new p8,Y=new Float32Array((Z+1)*6*3),W=new Float32Array(Y.length),X=[];for(let F=0;F<Z;F++)for(let D=0;D<6;D++){let L=F*6+D,O=F*6+(D+1)%6;X.push(L,O,L+6,O,O+6,L+6)}$.setIndex(X),$.setAttribute("position",new KJ(Y,3)),$.setAttribute("normal",new KJ(W,3));let H=new e8($,g0(J,0.95));H.castShadow=!0,H.frustumCulled=!1;let U=b(),G=b(),E=b(),N=b();return H.lay=(F,D=Q)=>{let L=new u6(F);for(let O=0;O<=Z;O++){if(L.getPoint(O/Z,N),L.getTangent(O/Z,U),!O){if(G.set(0.12,0.35,0.93).cross(U),G.lengthSq()<0.02)G.set(1,0,0).cross(U)}else G.addScaledVector(U,-G.dot(U));G.normalize(),E.crossVectors(U,G);let q=(typeof D==="function"?D(O/Z):D)*(1+0.16*Math.sin(O*2.1));for(let V=0;V<6;V++){let I=V/6*Math.PI*2,C=Math.cos(I),A=Math.sin(I),P=(O*6+V)*3;for(let M=0;M<3;M++){let B=G.getComponent(M)*C+E.getComponent(M)*A;W[P+M]=B,Y[P+M]=N.getComponent(M)+B*q}}}$.attributes.position.needsUpdate=$.attributes.normal.needsUpdate=!0},H}function V7(J,Q,Z=22,$=14,K=0){let Y=new p8,W=(Z+1)*($+1),X=new Float32Array(W*3),H=new Float32Array(W*3),U=new Float32Array(W*2),G=[];for(let q=0;q<=Z;q++)for(let V=0;V<=$;V++){let I=q*($+1)+V;if(U[I*2]=V/$,U[I*2+1]=q/Z,q<Z&&V<$){let C=I+$+1;G.push(I,I+1,C,I+1,C+1,C)}}Y.setIndex(G),Y.setAttribute("position",new KJ(X,3)),Y.setAttribute("normal",new KJ(H,3)),Y.setAttribute("uv",new KJ(U,2));let E=new e8(Y,J);E.castShadow=E.receiveShadow=!0,E.frustumCulled=!1;let N=b(),F=b(),D=b(),L=b(),O=b(0,0,1);return E.lay=(q,V,I,C)=>{let A=q.distanceTo(V),P=Math.sqrt(Math.max(0,I*I-A*A))*0.5,M=q.clone().lerp(V,0.5).addScaledVector(C,P),B=new X9(q,M.addScaledVector(C,P*0.6),V);for(let S=0;S<=Z;S++){B.getPoint(S/Z,L),B.getTangent(S/Z,N),F.crossVectors(O,N).normalize(),D.crossVectors(N,F);for(let f=0;f<=$;f++){let j=f/$*Math.PI*2,l=Math.cos(j),h=Math.sin(j),d=(typeof Q==="function"?Q(S/Z):Q)*(1+(K?0.24*Math.max(0,Math.sin(j*2+S*K)):0)),Z0=(S*($+1)+f)*3;for(let U0=0;U0<3;U0++){let c=F.getComponent(U0)*l+D.getComponent(U0)*h;H[Z0+U0]=c,X[Z0+U0]=L.getComponent(U0)+c*d}}}Y.attributes.position.needsUpdate=Y.attributes.normal.needsUpdate=!0},E}function pY(J,Q,Z=132,$=100){let K=new c8(1,Z,$,-Math.PI/2,Math.PI*2),Y=K.attributes.position,W=new Float32Array(Y.count*3),X=new u0,H=b();for(let E=0;E<Y.count;E++){H.fromBufferAttribute(Y,E).normalize();let N=J(H,X);Y.setXYZ(E,H.x*N,H.y*N,H.z*N),X.toArray(W,E*3)}K.setAttribute("color",new KJ(W,3)),K.computeVertexNormals();let U=K.attributes.normal;for(let E=0;E<=$;E++){let N=E*(Z+1),F=N+Z,D=b().fromBufferAttribute(U,N).add(b().fromBufferAttribute(U,F)).normalize();U.setXYZ(N,D.x,D.y,D.z),U.setXYZ(F,D.x,D.y,D.z)}let G=new e8(K,Q);return G.castShadow=G.receiveShadow=!0,G.at=(E,N,F,D=0)=>{let L=b(E,N,F).normalize();return L.multiplyScalar(J(L,X)+D)},G}var V8=(J,Q,Z,$,K,Y)=>{let W=Math.hypot(Q,Z,$),X=W8((J.x*Q+J.y*Z+J.z*$)/W,-1,1),H=Math.acos(X)/K;return Y*Math.exp(-H*H)},_O=J$(256,(J,Q)=>Math.pow(Math.abs(Math.sin(J*Math.PI*16)),0.7)+0.12*nJ(J*90,Q*90),2.6).normal,WU=J$(256,(J,Q)=>K6(J*26,Q*26,3)*0.9+0.5*nJ(J*110,Q*40),1.5).normal,zO=sJ(256,256,(J,Q)=>{let Z=J.createImageData(Q,Q);for(let $=0;$<Q;$++)for(let K=0;K<Q;K++){let Y=K/Q,W=K6(K/34,$/34)*(1-Math.abs(2*Y-1))+K6((K-Q)/34+0,$/34)*Math.abs(2*Y-1)*0.5,X=W8(214+58*W+16*nJ(K*0.9,$*0.9),90,255),H=($*Q+K)*4;Z.data[H]=Z.data[H+1]=Z.data[H+2]=X,Z.data[H+3]=255}J.putImageData(Z,0,0)}),qJ=(J,Q,Z=1,$=1,K={})=>new Z6({color:Q,map:C7(zO,Z,$),normalMap:C7(J==="cord"?_O:J==="felt"?WU:YU,Z*(J==="weave"?1.6:1),$*(J==="weave"?1.6:1)),normalScale:new F0(0.9,0.9),roughness:0.95,sheen:0.35,sheenRoughness:0.6,sheenColor:new u0(Q).lerp(new u0("#fff"),0.3),side:o8,...K}),mY=(J={})=>new Z6({vertexColors:!0,normalMap:C7(WU,3,2),normalScale:new F0(0.45,0.45),roughness:0.88,...J});var Z$=["#1b2136","#ff8b72","#9fd8a4","#f2c064","#8fa6ff","#d6a4ff","#7fd6dd","#e4e6f2","#6c7390","#ff8b72","#9fd8a4","#f2c064","#8fa6ff","#d6a4ff","#7fd6dd","#ffffff"],CO=(J)=>J<16?Z$[J]:J>231?`rgb(${[8+(J-232)*10,8+(J-232)*10,8+(J-232)*10]})`:(J-=16,`rgb(${[J/36|0,(J/6|0)%6,J%6].map((Q)=>Q?55+Q*40:0)})`);function XU(J=1600,Q=1000,Z=27){let $=document.createElement("canvas");$.width=J,$.height=Q;let K=$.getContext("2d"),Y=new l6($);Y.colorSpace=K9,Y.anisotropy=8;function W(X){K.fillStyle="#0e1220",K.fillRect(0,0,J,Q);let H=X.replace(/\x1b\][^\x07]*\x07/g,"").split(`
`);while(H.length&&!H.at(-1).replace(/\x1b\[[\d;:]*m/g,"").trim())H.pop();let U=Math.max(80,...H.map((L)=>[...L.replace(/\x1b\[[\d;:]*m/g,"").trimEnd()].length)),G=Math.min(Q/(Math.max(18,H.length)+1.4),J/((U+3)*0.462)),E=G*0.77,N=(L)=>`${L?700:500} ${E}px "JetBrains Mono",Menlo,monospace`;K.font=N(0);let F=K.measureText("M").width,D=G*0.8;H.forEach((L,O)=>{let q=0,V=null,I=null,C=0,A=0,P=0,M=G*(O+0.6);for(let B of L.split(/(\x1b\[[\d;:]*m)/)){let S=B.match(/^\x1b\[([\d;:]*)m$/);if(S){let f=(S[1]||"0").split(/[;:]/).map(Number);for(let j=0;j<f.length;j++){let l=f[j];if(!l)V=I=null,C=A=P=0;else if(l===1)C=1;else if(l===2)A=1;else if(l===22)C=A=0;else if(l===7)P=1;else if(l===27)P=0;else if(l===39)V=null;else if(l===49)I=null;else if(l>=30&&l<38)V=Z$[l-30];else if(l>=90&&l<98)V=Z$[l-82];else if(l>=40&&l<48)I=Z$[l-40];else if(l===38||l===48){let h;if(f[j+1]===2)h=`rgb(${f.slice(j+2,j+5)})`,j+=4;else h=CO(f[j+2]),j+=2;l===38?V=h:I=h}}continue}for(let f of B){let j=D+q*F,l=V||"#dfe3f4",h=I;if(P)[l,h]=[h||"#0e1220",l];if(h)K.fillStyle=h,K.fillRect(j,M,F+0.6,G);if(f!==" ")K.globalAlpha=A?0.6:1,K.fillStyle=l,K.font=N(C),K.fillText(f,j,M+G*0.76),K.globalAlpha=1;q++}}}),Y.needsUpdate=!0}return W(""),{tex:Y,draw:W}}var HU=(J)=>{return J.onBeforeCompile=(Q)=>{Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=0.;`)},J},$$=b(-1,0.56,0.42).normalize(),H9=-19,j8={y0:4.5,y1:15.5,z0:-3,z1:12},S8={x0:-6.5,x1:14,z0:-15,z1:-4,y:4};function UU(J){let Q={hooks:{},tick:[]},Z=(...x)=>A0(...x,J),$=sJ(2048,2048,(x,z0)=>{for(let _=0;_<8;_++){let R=-a0()*900;while(R<z0){let v=700+a0()*700,i=30+a0()*11,r=38+a0()*12;x.fillStyle=`hsl(${22+a0()*7} ${r}% ${i}%)`,x.fillRect(_*256,R,256,v);for(let H0=0;H0<60;H0++){x.strokeStyle=`hsla(18 50% ${a0()<0.5?14:52}% / ${0.05+a0()*0.12})`,x.lineWidth=0.6+a0()*2.4;let R0=_*256+a0()*256,n=a0()*6;x.beginPath();for(let m=0;m<=20;m++){let X0=R+v*m/20;x.lineTo(W8(R0+Math.sin(m*0.5+n)*8+nJ(m*0.3,H0)*9,_*256+2,_*256+254),X0)}x.stroke()}if(a0()<0.5){let H0=_*256+50+a0()*150,R0=R+a0()*v;for(let n=22;n>1;n-=3)x.strokeStyle="hsla(16 50% 15% / .28)",x.lineWidth=1.5,x.beginPath(),x.ellipse(H0,R0,n*0.6,n*1.5,0.1,0,7),x.stroke()}x.fillStyle="rgba(20,8,8,.85)",x.fillRect(_*256,R,256,3),R+=v}x.fillStyle="rgba(20,8,8,.9)",x.fillRect(_*256,0,4,z0)}});$.repeat.set(1.5,1.2);let K=sJ(512,512,(x,z0)=>{let _=x.createImageData(z0,z0);for(let R=0;R<z0;R++)for(let v=0;v<z0;v++){let i=120+70*K6(v/60,R/60)+20*nJ(v/3,R/40),r=(R*z0+v)*4;_.data[r]=_.data[r+1]=_.data[r+2]=i,_.data[r+3]=255}x.putImageData(_,0,0)},!1);K.repeat.set(3,2);let Y=Z(new JJ(46,36),g0("#fff",0.72,{map:$,roughnessMap:K,bumpMap:$,bumpScale:1.2,clearcoat:0.22,clearcoatRoughness:0.42}),0,0,0);Y.rotation.x=-Math.PI/2,Y.castShadow=!1;let W=g0("#76827c",0.95,{map:sJ(1024,1024,(x,z0)=>{x.fillStyle="#fff",x.fillRect(0,0,z0,z0);for(let _=0;_<8;_++)for(let R=-1;R<9;R++){let v=R*128+_%2*64+32,i=_*128+64;x.save(),x.translate(v,i),x.rotate(((R+8)%8+_)%2*0.5-0.25),x.fillStyle="rgba(30,50,45,.24)";for(let r=0;r<5;r++)x.rotate(Math.PI*2/5),x.beginPath(),x.ellipse(0,-15,8,14,0,0,7),x.fill();x.fillStyle="rgba(255,210,150,.6)",x.beginPath(),x.arc(0,0,5,0,7),x.fill(),x.restore()}})});W.map.repeat.set(5,3),Z(new JJ(60,30),W,0,15,-15.2);let X=g0("#f6e6da",0.5);Z(new EJ(46,1.7,0.3),X,0,0.85,-15);let H=new cJ;H.moveTo(-26,0),H.lineTo(26,0),H.lineTo(26,30),H.lineTo(-26,30);let U=new b6;U.moveTo(j8.z0,j8.y0),U.lineTo(j8.z1,j8.y0),U.lineTo(j8.z1,j8.y1),U.lineTo(j8.z0,j8.y1),H.holes.push(U);let G=new D6(H,{depth:0.6,bevelEnabled:!1}),E=Z(G,W.clone(),H9,0,0);E.material.map=null,E.material.color.set("#66716c"),E.rotation.y=-Math.PI/2,Z(new EJ(0.3,1.7,40),X,H9+0.2,0.85,2);let N=g0("#fff6ea",0.4),F=(j8.z0+j8.z1)/2,D=j8.y1-j8.y0,L=j8.z1-j8.z0;[[j8.y0-0.2],[j8.y1+0.2]].forEach(([x])=>Z(new EJ(1.1,0.5,L+1.2),N,H9,x,F)),[j8.z0-0.2,j8.z1+0.2,F].forEach((x)=>Z(new EJ(0.8,D,0.45),N,H9,(j8.y0+j8.y1)/2,x));let O=new R7(new EJ(0.75,0.05,L-0.3),g0("#fff0dc",0.5),16),q=new w8;for(let x=0;x<16;x++)q.makeRotationZ(-0.5).setPosition(H9+0.7,j8.y0+0.5+x*D/16,F),O.setMatrixAt(x,q);O.castShadow=!0,J.add(O);let V=Z(new JJ(60,40),new GJ({color:new u0(5,3.1,1.5)}),H9-9,12,4);V.rotation.y=Math.PI/2,V.castShadow=!1;{let z0=new j9(0.055,0.34,5,1,!0);z0.translate(0,0.15,0);let _=new R7(z0,g0("#fff",0.95,{side:o8}),62000),R=new O6,v=new N6,i=new u0,r=["#cdb994","#9c4433","#2c5d5a","#bd8937","#3c3242"].map((n)=>new u0(n)),H0=0;while(H0<62000){let n=a0()*6.283,m=Math.sqrt(a0()),X0=Math.cos(n)*m*9.4,B0=Math.sin(n)*m*5.4,k=m+0.012*Math.sin(n*24);v.set((a0()-0.5)*0.9,a0()*6,(a0()-0.5)*0.9);let J0=0.75+a0()*0.5;q.compose(b(X0+3.2,0,B0+4.2),R.setFromEuler(v),b(J0,J0*(k>0.97?1.3:1),J0)),_.setMatrixAt(H0,q);let D0=k>0.93?1:k>0.86?0:k>0.7?Math.floor(n/6.283*28)%2?2:0:k>0.62?3:k>0.34?Math.sin(n*8)*0.12+k>0.48?0:1:k>0.2?2:3;i.copy(r[D0]).multiplyScalar(0.78+a0()*0.34),_.setColorAt(H0,i),H0++}_.receiveShadow=!0,J.add(_),Z(new d8(1,1,0.06,60),g0("#59403f",1),3.2,0.03,4.2).scale.set(9.4,1,5.4)}let I=g0("#8a4f35",0.55,{clearcoat:0.3,clearcoatRoughness:0.4,bumpMap:K,bumpScale:0.6}),C=S8.x1-S8.x0,A=(S8.x0+S8.x1)/2;Z(Y6(C+0.8,1,0.6,0.2),I,A,1.35,S8.z1-0.1),[S8.x0+0.3,S8.x1-0.3].forEach((x)=>Z(new d8(0.42,0.3,1.2,20),I,x,0.6,S8.z1-0.5)),Z(Y6(C+1,9,0.7,0.8),I,A,4.5,S8.z0+0.3);{let x=Y6(C,S8.z1-S8.z0,2.2,0.7);x.rotateX(-Math.PI/2),Z(x,Q$("#b9a596",30,18),A,2.52,(S8.z0+S8.z1)/2-0.1)}{let x=new JJ(1,1,240,150),z0=x.attributes.position,_=x.attributes.uv;for(let R=0;R<z0.count;R++){let v=_.getX(R),i=1-_.getY(R),r=e0(S8.x0-0.2,S8.x1+0.2,v),H0=i*13.6,n=K6(r*0.35,i*4,3),m,X0;if(H0<9.9)X0=S8.z0+1.2+H0*(S8.z1+0.12-S8.z0-1.2)/9.9,m=3.93+n*0.16+0.05*Math.sin(r*1.3+X0);else{let B0=H0-9.9,k=Math.min(1,B0/0.7),J0=Math.sin(r*1.7+Math.sin(r*0.6)*2)*0.24*m8(B0,0.3,2.4);X0=S8.z1+0.12+Math.sin(k*1.57)*0.36+J0,m=3.93+n*0.12-(B0<0.7?(1-Math.cos(k*1.57))*0.4:0.4+(B0-0.7)*0.86)-Math.max(0,nJ(r*0.5,3))*0.4*m8(B0,1,3.6)}z0.setXYZ(R,r,m,X0)}x.computeVertexNormals(),Z(x,q6("#4c8f8d",15,9),0,0,0)}let P=sJ(64,256,(x,z0,_)=>{x.fillStyle="#fff",x.fillRect(0,0,z0,_);for(let R=0;R<_;R++)x.fillStyle=`rgba(110,70,40,${a0()*0.4})`,x.fillRect(0,R,z0,0.7)}),M=[["#b9483a",2.2,3],["#2f5d62",2,0.05],["#e2a63c",1.7,-0.06]],B=0;M.forEach(([x,z0,_],R)=>{let v=new i8;J.add(v),v.position.set(-9.6,B+z0/2,0.4),v.rotation.y=R?_:-0.05;let i=z0*0.72;v.position.y=B+i/2,A0(Y6(4.5-R*0.25,i,3.2,0.08),g0(x,0.5,{clearcoat:0.3}),0,0,0,v),A0(new EJ(4.3-R*0.25,i-0.26,3),g0("#f3e2c2",0.95,{map:P}),0.17,0,0.12,v),B+=i}),Q.bookTop=B;let S=new i8;S.position.set(-9.6,0.05,3.6),J.add(S);let f=new i8;S.add(f),A0(Y6(2.86,5.86,0.34,0.48,8),g0("#ef7f5f",0.35,{clearcoat:0.5}),0,2.93,-0.03,f),A0(Y6(2.7,5.7,0.36,0.42,8),g0("#15131c",0.18,{clearcoat:1}),0,2.93,0.02,f);let j=document.createElement("canvas");j.width=786,j.height=1704,Q.phoneCanvas=j;let l=new l6(j);l.colorSpace=K9,l.anisotropy=8,Q.phoneTex=l;let h=new FQ(VO(2.52,5.463,0.34),12);AO(h,2.52,5.463),Q.phoneScreen=A0(h,HU(new GJ({map:l,toneMapped:!1})),0,2.93,0.205,f),Q.phoneScreen.castShadow=!1;let d=new g9("#8fa6ff",0,9,1.6);d.position.set(0,3,2),f.add(d),Q.phone={g:S,b:f,light:d,up:0};let Z0=_8("#a07a4a",0.075,60);J.add(Z0);let U0=A0(new WJ(0.3,0.075,14,36),g0("#f0c53a",0.25,{metalness:0.7}),0,0,0,J);Q.hooks.strap={p:b(-6.4,3.3,1.6),ring:U0},Q.setPhone=(x)=>{Q.phone.up=x,f.rotation.x=e0(Math.PI/2-0.04,-0.17,x);let z0=f.localToWorld(b(0.8,5.7,-0.1)),_=Q.hooks.strap.p;_.y=e0(3.6,1.15,x),U0.position.copy(_),Z0.lay([z0,b(-8.6,B+0.35+(1-x)*0.1,1.6),b(-7.3,B+0.16,1),b(-6.75,B-0.1,1.35),b(-6.45,e0(B,_.y,0.5),1.6),_.clone().add(b(0,0.3,0))])};let c=sJ(2048,256,(x,z0,_)=>{x.fillStyle="#e9bd73",x.fillRect(0,0,z0,_);for(let R=0;R<90;R++){x.strokeStyle=`rgba(130,75,25,${0.05+a0()*0.12})`,x.beginPath();let v=a0()*_;x.moveTo(0,v),x.bezierCurveTo(z0*0.3,v+9,z0*0.6,v-9,z0,v),x.stroke()}x.fillStyle="#4a2a18",x.font="700 62px ui-rounded,system-ui";for(let R=0;R<=30;R++){let v=40+R*65;if(x.fillRect(v,0,5,R%5?46:84),R%5===0&&R)x.fillText(R,v-30,150);for(let i=1;i<5;i++)x.fillRect(v+i*13,0,2,26)}}),W0=new i8;W0.position.set(1.4,1.75,-1.2),J.add(W0),A0(new EJ(10.4,0.16,1.5),[I,I,g0("#fff",0.45,{map:c,clearcoat:0.4}),I,g0("#dba95c",0.5),g0("#dba95c",0.5)],0,0,0,W0);let Q0=new i8;Q0.position.set(1.4,0.82,-1.2),Q0.scale.setScalar(1.36),J.add(Q0),Q0.rotation.x=Math.PI/2,A0(new d8(0.5,0.5,1.8,40),g0("#d2553a",0.95,{bumpMap:sJ(8,256,(x,z0,_)=>{for(let R=0;R<_;R+=8)x.fillStyle="#fff",x.fillRect(0,R,z0,5),x.fillStyle="#333",x.fillRect(0,R+5,z0,3)},!1),bumpScale:4}),0,0,0,Q0),[-1,1].forEach((x)=>A0(new d8(0.62,0.62,0.16,40),I,0,x*0.95,0,Q0));let O0=A0(new WJ(0.3,0.075,14,36),g0("#f0c53a",0.25,{metalness:0.7}),5,-0.42,0,W0);Q.ruler={g:W0,a:0.33,v:0},Q.hooks.ruler={p:b(),ring:O0},Q.setRuler=(x)=>{W0.rotation.z=x,W0.updateMatrixWorld(),O0.getWorldPosition(Q.hooks.ruler.p)};let w0=new i8;w0.position.set(-1.6,3.55,-3.36),J.add(w0);let k0=A0(new d8(0.52,0.52,0.16,40),g0("#fbe9c8",0.3,{clearcoat:0.8}),0,0,0,w0);k0.rotation.x=Math.PI/2,[-1,1].forEach((x)=>[-1,1].forEach((z0)=>A0(new d8(0.07,0.07,0.18,12),g0("#5a2a26",0.9),x*0.14,z0*0.14,0.02,w0).rotation.x=Math.PI/2)),Q.hooks.button={p:b(-1.6,3.55,-3.2),ring:k0};let G0=(x,z0,_,R,v,i,r)=>{let R0=new JJ(1,1,96,96),n=R0.attributes.position,m=R0.attributes.uv,X0=[],B0=[],k=z0,J0=S8.z1+0.95;for(let R8=0;R8<n.count;R8++){let P8=m.getX(R8)*2-1,jJ=1-m.getY(R8)*2,mJ=Math.max(Math.abs(P8),Math.abs(jJ))*0.35+Math.hypot(P8,jJ)*0.65,oJ=K6(P8*1.5+r,jJ*1.5,4),zJ=Math.pow(1-m8(mJ+oJ*0.16,0.02,1.02),0.72),k6=K6(P8*2.2+oJ*2+r*2,jJ*2.2-oJ,3),gQ=z0+P8*R*(0.5+0.16*oJ)+k6*0.35,pQ=-8.1+jJ*v*(0.5+0.08*oJ),i9=4.05+i*zJ*(0.86+0.42*oJ)+(1-Math.abs(k6)*2.2)*0.5*Math.min(1,zJ*3+0.12)+(1-zJ)*0.05;X0.push(gQ,i9,pQ);let o9=K6(P8*3+9,jJ*3+r,4);B0.push(k+P8*R*0.36+o9*0.5,0.12+Math.abs(o9)*1.25*(1-mJ*0.6)+(1-mJ)*0.5,-1.9+jJ*1.15+o9*0.5)}let D0=[];for(let R8=0;R8<n.count;R8++)D0.push(W8((Math.hypot(X0[R8*3]-k,(X0[R8*3+2]-J0)*0.9)-1)/9,0,1));let V0=Z(R0,_,0,0,0),f0=(R8)=>{for(let P8=0;P8<n.count;P8++){let jJ=W8(R8*1.75-D0[P8]*0.75,0,1),mJ=jJ*jJ*(3-2*jJ),oJ=Math.sin(mJ*Math.PI),zJ=e0(X0[P8*3+1],B0[P8*3+1],mJ*mJ),k6=e0(X0[P8*3+2],B0[P8*3+2],mJ);zJ=e0(Math.max(zJ,e0(4.05+oJ*0.25,0.1,m8(k6,S8.z1+0.2,S8.z1+1.5))),zJ,m8(mJ,0.8,1)),n.setXYZ(P8,e0(X0[P8*3],B0[P8*3],mJ),zJ+oJ*0.5*nJ(X0[P8*3]*0.8+R8*3,X0[P8*3+2]),k6)}n.needsUpdate=!0,R0.computeVertexNormals()};f0(0);let S0=x==="duvet"?z0+1.1:x==="pillow"?z0-1.5:z0,m0=A0(new WJ(0.3,0.075,14,36),g0("#f0c53a",0.25,{metalness:0.7}),S0,2.9,J0-0.35,J),P0=_8("#a98455",0.06,30);J.add(P0);let X8={p:b(S0,2.9,J0-0.35),ring:m0,id:x};Q.hooks[x]=X8;let s0=()=>{m0.position.copy(X8.p);let R8=4704+Math.floor(40.32)*97+Math.round((S0-z0)/R*96),P8=b().fromBufferAttribute(n,R8);P0.lay(y0?[P8,P8.clone().lerp(X8.p,0.5),X8.p.clone().add(b(0,0.3,0))]:[P8,b(S0,Math.max(4.7,P8.y*0.5+2.4),S8.z1-0.45),b(S0,4.3,S8.z1+0.42),X8.p.clone().add(b(0,0.3,0))]),P0.visible=m0.visible=O8&&y0<0.8},y0=0,O8=!1;s0();let a8=(R8)=>{O8=!0;let P8=Math.min(1,R8/0.55),jJ=R8>0.55?Math.sin((R8-0.55)/0.45*Math.PI*2)*0.22*(1-R8):0;X8.p.set(S0,e0(4.75,2.9,P8*P8)+jJ,e0(S8.z1-0.5,J0-0.35,Math.min(1,R8*3))),m0.rotation.z=Math.sin(R8*9)*(1-R8)*0.7,s0()};return Q[x]={k:0,set:(R8)=>{y0=R8,f0(R8),s0()},x:z0,drop:a8,edge:z0-R*0.5-0.25}};G0("pillow",1.4,Q$("#c9aeb0",10,10),5,7.6,2.5,2),G0("duvet",6.1,Q$("#efc36a",14,14),5.2,7.6,2.6,31),G0("laundry",11,q6("#cf5f45",4,4),7,7.4,3.6,23);let q0=new i8;q0.position.set(1.4,4.05,-8.2),J.add(q0),q0.visible=!1,Q.duck=q0;let b0=g0("#ffd23f",0.3,{clearcoat:0.7});A0(new c8(0.8,36,26),b0,0,0.6,0,q0).scale.set(1,0.8,1.15),A0(new c8(0.5,30,22),b0,0,1.45,0.45,q0),A0(new c8(0.24,20,14),g0("#f0713a",0.35),0,1.4,0.95,q0).scale.set(1.2,0.4,1),[-1,1].forEach((x)=>A0(new c8(0.07,12,10),g0("#160d14",0.1),x*0.24,1.6,0.84,q0));let x0=new i8;x0.position.set(6.1,4.12,-8),x0.visible=!1,Q.sand=x0,x0.scale.setScalar(0.85),x0.rotation.y=0.35,J.add(x0);let c0=g0("#e2b06f",0.9),$0=(x,z0,_,R=1)=>{let v=new cJ;v.moveTo(-1.7*R,-0.9*R),v.lineTo(1.7*R,-0.9*R),v.lineTo(0,1.1*R);let i=new D6(v,{depth:_,bevelEnabled:!0,bevelSize:0.07,bevelThickness:0.06,bevelSegments:3});i.rotateX(-Math.PI/2),A0(i,x,0,z0,0,x0)};$0(c0,0,0.32),$0(g0("#ffcf4a",0.4),0.42,0.08,1.04),$0(g0("#f39a93",0.5),0.6,0.14,0.98),$0(g0("#7fb850",0.7),0.84,0.07,1.08),$0(c0,1.02,0.32);let Z8=new i8;Z8.position.set(11,4.02,-8.2),Z8.rotation.y=-0.12,J.add(Z8);let _0=g0("#c9c9d4",0.3,{metalness:0.85}),s=Y6(4.7,3.2,0.2,0.24);s.rotateX(-Math.PI/2),A0(s,_0,0,0.12,0,Z8);let I0=new R7(Y6(0.26,0.24,0.07,0.05,2).rotateX(-Math.PI/2),g0("#1b1a24",0.6),70);for(let x=0;x<70;x++)q.identity().setPosition(-2.02+x%14*0.311,0.25,-1.05+Math.floor(x/14)*0.3),I0.setMatrixAt(x,q);Z8.add(I0),A0(Y6(1.5,0.9,0.02,0.1).rotateX(-Math.PI/2),g0("#b9b9c6",0.25,{metalness:0.8}),0,0.225,1,Z8);let a=new i8;a.position.set(0,0.2,-1.55),a.rotation.x=1.52,Q.lid=a,Z8.add(a),A0(Y6(4.7,3.1,0.14,0.2),_0,0,1.55,-0.05,a),A0(Y6(4.56,2.96,0.04,0.16),g0("#08080e",0.2),0,1.55,0.03,a);let E0=XU(1760,1120,25);Q.term=E0,Q.lapScreen=A0(new JJ(4.3,2.736),HU(new GJ({map:E0.tex,toneMapped:!1})),0,1.58,0.056,a),Q.lapScreen.castShadow=!1,Q.lap={g:Z8,p:b(11,5.6,-8)};let y=new g9("#7f97ff",0,11,1.5);y.position.set(0,1.7,2),Z8.add(y),Q.lap.light=y;let w=new i8;w.position.set(-4.2,0.3,8.6),w.rotation.set(0,0.5,Math.PI/2),J.add(w),A0(new d8(0.3,0.3,7,6),g0("#efae2f",0.35,{clearcoat:0.6}),0,0,0,w),A0(new j9(0.3,0.9,24),g0("#e9c48f",0.8),0,3.95,0,w),A0(new j9(0.1,0.3,16),g0("#2a2430",0.5),0,4.27,0,w),A0(new d8(0.31,0.31,0.6,24),g0("#c9c9d4",0.3,{metalness:0.9}),0,-3.6,0,w),A0(new d8(0.29,0.29,0.7,24),g0("#ef7f8d",0.8),0,-4.1,0,w);let g=[];for(let x=0;x<=20;x++)g.push(new F0(x?1.7+x*0.045:0.001,x*0.17));g.push(new F0(2.75,3.45),new F0(2.75,3.8),new F0(2.4,3.8),new F0(2.2,3.2),new F0(0.01,3.2)),Z(new Q6(g,60),g0("#c96a48",0.75),17.5,0,1);let o=new JJ(1,1,10,24),Y0=o.attributes.position;for(let x=0;x<Y0.count;x++){let z0=Y0.getX(x),_=Y0.getY(x)+0.5,R=Math.sin(Math.PI*Math.pow(_,0.75))*1.5*(1-0.35*Math.pow(Math.abs(Math.sin(_*17)),6)*Math.abs(z0)*2);Y0.setXYZ(x,z0*R,_*4.4,-Math.pow(_,2)*1.7+Math.abs(z0)*0.5)}o.computeVertexNormals();let N0=g0("#3f7d4f",0.42,{side:o8,clearcoat:0.35});for(let x=0;x<15;x++){let z0=3+a0()*4.6,_=x*2.4,R=new i8;R.position.set(17.5,3.2,1),R.rotation.y=_,J.add(R);let v=_8("#4f8c55",0.09,14);v.lay([b(0,0,0),b(0,z0*0.6,0.3),b(0,z0,1.1)]),R.add(v);let i=A0(o,N0,0,z0,1.1,R);i.rotation.x=0.9+a0()*0.5,i.scale.setScalar(0.8+a0()*0.5)}let L0=[[0.001,0],[1.2,0],[1.35,0.15],[1.4,2.7],[1.32,2.78],[1.22,2.7],[1.18,0.3],[0.001,0.25]].map((x)=>new F0(...x));Z(new Q6(L0,56),g0("#f3efe6",0.18,{clearcoat:1}),-15.4,0,-7.5);let T0=Z(new WJ(0.75,0.19,14,40,Math.PI),g0("#f3efe6",0.18,{clearcoat:1}),-14.05,1.45,-7.3);T0.rotation.z=-Math.PI/2,[[-12.6,6.9,"#d2553a",0.6],[8.6,9.6,"#3f8f86",0.7],[-3.4,-1.6,"#edb04a",0.5],[13.6,8.4,"#8f6bb0",0.62]].forEach(([x,z0,_,R])=>{let v=new i8;v.position.set(x,0.09,z0),J.add(v);let i=new cJ;i.absarc(0,0,R,0,Math.PI*2),[-1,1].forEach((H0)=>[-1,1].forEach((R0)=>{let n=new b6;n.absarc(H0*R*0.25,R0*R*0.25,R*0.12,0,Math.PI*2,!0),i.holes.push(n)}));let r=new D6(i,{depth:0.08,bevelEnabled:!0,bevelSize:0.05,bevelThickness:0.04,bevelSegments:3,curveSegments:36});r.rotateX(-Math.PI/2),A0(r,g0(_,0.25,{clearcoat:0.9}),0,0,0,v),v.rotation.y=a0()*3});{let x=new i8;x.position.set(-13.3,0,-2.6),J.add(x);let z0=new c8(1.5,50,36),_=A0(z0,g0("#8f6bb0",0.95),0,1.5,0,x);_.visible=!1;for(let v=0;v<46;v++){let i=_8(v%9?"#7c5fa8":"#9a7cc4",0.12,56),r=b(a0()-0.5,a0()-0.5,a0()-0.5).normalize(),H0=b(a0()-0.5,a0()-0.5,a0()-0.5).cross(r).normalize(),R0=r.clone().cross(H0),n=(a0()-0.5)*1.6,m=[];for(let X0=0;X0<=12;X0++){let B0=X0/12*6.283,k=Math.sqrt(2.25-n*n);m.push(H0.clone().multiplyScalar(Math.cos(B0)*k).addScaledVector(R0,Math.sin(B0)*k).addScaledVector(r,n).add(b(0,1.5,0)))}i.lay(m),i.receiveShadow=!0,x.add(i)}let R=_8("#7c5fa8",0.12,80);R.lay([b(-12.3,0.5,-1.6),b(-11.4,0.12,-0.6),b(-12.6,0.12,1.2),b(-14,0.12,2.4),b(-15.4,0.12,4.6),b(-13.4,0.12,6)]),J.add(R)}let T=_8("#3a2a3a",0.03,90),J8=[...Array(13)].map((x,z0)=>b(-7+z0*1.85,8.6+Math.cos(z0*Math.PI)*0.45,-14.3));T.lay(J8),J.add(T);for(let x=0;x<13;x++)Z(new c8(0.15,14,12),new GJ({color:new u0(5,2.6,1)}),J8[x].x,J8[x].y-0.18,J8[x].z).castShadow=!1;let l0=900,F8=new Float32Array(l0*3);for(let x=0;x<l0;x++)F8[x*3]=-18+a0()*36,F8[x*3+1]=a0()*12,F8[x*3+2]=-12+a0()*26;let M0=new p8;M0.setAttribute("position",new KJ(F8,3));let G8=new UQ({color:new u0(2.2,1.6,1),size:0.06,map:sJ(32,32,(x)=>{let z0=x.createRadialGradient(16,16,0,16,16,16);z0.addColorStop(0,"#fff"),z0.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=z0,x.fillRect(0,0,32,32)}),transparent:!0,opacity:0.5,depthWrite:!1}),r0=new fZ(M0,G8);return J.add(r0),Q.tick.push((x)=>{r0.position.set(Math.sin(x*0.07)*1.2,Math.sin(x*0.05)*0.7,Math.cos(x*0.06)*1.2)}),Q.setPhone(0),Q.setRuler(0.33),Q.solids=[{x0:S8.x0,x1:S8.x1,z0:S8.z0,z1:S8.z1+0.35,y:S8.y+0.05},{x0:-12,x1:-7.2,z0:-1.4,z1:1.7,y:B},{x0:-14.9,x1:-11.8,z0:-4.1,z1:-1.1,y:2.6},{x0:15,x1:20,z0:-1.6,z1:3.6,y:9},{x0:-17,x1:-13.6,z0:-9,z1:-6,y:9}],Q}function VO(J,Q,Z){let $=new cJ,K=J/2-Z,Y=Q/2-Z;return $.absarc(K,Y,Z,0,Math.PI/2),$.absarc(-K,Y,Z,Math.PI/2,Math.PI),$.absarc(-K,-Y,Z,Math.PI,Math.PI*1.5),$.absarc(K,-Y,Z,Math.PI*1.5,Math.PI*2),$}function AO(J,Q,Z){let $=J.attributes.position,K=J.attributes.uv;for(let Y=0;Y<$.count;Y++)K.setXY(Y,$.getX(Y)/Q+0.5,$.getY(Y)/Z+0.5)}var A7={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class U9{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var PO=new L7(-1,1,1,-1,0,1);class GU extends p8{constructor(){super();this.setAttribute("position",new q8([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new q8([0,2,0,0,2,0],2))}}var kO=new GU;class p9{constructor(J){this._mesh=new e8(kO,J)}dispose(){this._mesh.geometry.dispose()}render(J){J.render(this._mesh,PO)}get material(){return this._mesh.material}set material(J){this._mesh.material=J}}class P7 extends U9{constructor(J,Q="tDiffuse"){super();if(this.textureID=Q,this.uniforms=null,this.material=null,J instanceof QJ)this.uniforms=J.uniforms,this.material=J;else if(J)this.uniforms=f9.clone(J.uniforms),this.material=new QJ({name:J.name!==void 0?J.name:"unspecified",defines:Object.assign({},J.defines),uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader});this._fsQuad=new p9(this.material)}render(J,Q,Z){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Z.texture;if(this._fsQuad.material=this.material,this.renderToScreen)J.setRenderTarget(null),this._fsQuad.render(J);else{if(J.setRenderTarget(Q),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this._fsQuad.render(J)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class K$ extends U9{constructor(J,Q){super();this.scene=J,this.camera=Q,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(J,Q,Z){let $=J.getContext(),K=J.state;K.buffers.color.setMask(!1),K.buffers.depth.setMask(!1),K.buffers.color.setLocked(!0),K.buffers.depth.setLocked(!0);let Y,W;if(this.inverse)Y=0,W=1;else Y=1,W=0;if(K.buffers.stencil.setTest(!0),K.buffers.stencil.setOp($.REPLACE,$.REPLACE,$.REPLACE),K.buffers.stencil.setFunc($.ALWAYS,Y,4294967295),K.buffers.stencil.setClear(W),K.buffers.stencil.setLocked(!0),J.setRenderTarget(Z),this.clear)J.clear();if(J.render(this.scene,this.camera),J.setRenderTarget(Q),this.clear)J.clear();J.render(this.scene,this.camera),K.buffers.color.setLocked(!1),K.buffers.depth.setLocked(!1),K.buffers.color.setMask(!0),K.buffers.depth.setMask(!0),K.buffers.stencil.setLocked(!1),K.buffers.stencil.setFunc($.EQUAL,1,4294967295),K.buffers.stencil.setOp($.KEEP,$.KEEP,$.KEEP),K.buffers.stencil.setLocked(!0)}}class lY extends U9{constructor(){super();this.needsSwap=!1}render(J){J.state.buffers.stencil.setLocked(!1),J.state.buffers.stencil.setTest(!1)}}class uY{constructor(J,Q){if(this.renderer=J,this._pixelRatio=J.getPixelRatio(),Q===void 0){let Z=J.getSize(new F0);this._width=Z.width,this._height=Z.height,Q=new t8(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:YJ}),Q.texture.name="EffectComposer.rt1"}else this._width=Q.width,this._height=Q.height;this.renderTarget1=Q,this.renderTarget2=Q.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new P7(A7),this.copyPass.material.blending=h6,this.timer=new nZ}swapBuffers(){let J=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=J}addPass(J){this.passes.push(J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(J,Q){this.passes.splice(Q,0,J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(J){let Q=this.passes.indexOf(J);if(Q!==-1)this.passes.splice(Q,1)}isLastEnabledPass(J){for(let Q=J+1;Q<this.passes.length;Q++)if(this.passes[Q].enabled)return!1;return!0}render(J){if(this.timer.update(),J===void 0)J=this.timer.getDelta();let Q=this.renderer.getRenderTarget(),Z=!1;for(let $=0,K=this.passes.length;$<K;$++){let Y=this.passes[$];if(Y.enabled===!1)continue;if(Y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass($),Y.render(this.renderer,this.writeBuffer,this.readBuffer,J,Z),Y.needsSwap){if(Z){let W=this.renderer.getContext(),X=this.renderer.state.buffers.stencil;X.setFunc(W.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,J),X.setFunc(W.EQUAL,1,4294967295)}this.swapBuffers()}if(K$!==void 0){if(Y instanceof K$)Z=!0;else if(Y instanceof lY)Z=!1}}this.renderer.setRenderTarget(Q)}reset(J){if(J===void 0){let Q=this.renderer.getSize(new F0);this._pixelRatio=this.renderer.getPixelRatio(),this._width=Q.width,this._height=Q.height,J=this.renderTarget1.clone(),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=J,this.renderTarget2=J.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(J,Q){this._width=J,this._height=Q;let Z=this._width*this._pixelRatio,$=this._height*this._pixelRatio;this.renderTarget1.setSize(Z,$),this.renderTarget2.setSize(Z,$);for(let K=0;K<this.passes.length;K++)this.passes[K].setSize(Z,$)}setPixelRatio(J){this._pixelRatio=J,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var EU={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new u0(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class m9 extends U9{constructor(J,Q=1,Z,$){super();this.strength=Q,this.radius=Z,this.threshold=$,this.resolution=J!==void 0?new F0(J.x,J.y):new F0(256,256),this.clearColor=new u0(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let K=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);this.renderTargetBright=new t8(K,Y,{type:YJ,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let U=0;U<this.nMips;U++){let G=new t8(K,Y,{type:YJ,depthBuffer:!1});G.texture.name="UnrealBloomPass.h"+U,G.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(G);let E=new t8(K,Y,{type:YJ,depthBuffer:!1});E.texture.name="UnrealBloomPass.v"+U,E.texture.generateMipmaps=!1,this.renderTargetsVertical.push(E),K=Math.round(K/2),Y=Math.round(Y/2)}let W=EU;this.highPassUniforms=f9.clone(W.uniforms),this.highPassUniforms.luminosityThreshold.value=$,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new QJ({uniforms:this.highPassUniforms,vertexShader:W.vertexShader,fragmentShader:W.fragmentShader}),this.separableBlurMaterials=[];let X=[6,10,14,18,22];K=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);for(let U=0;U<this.nMips;U++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(X[U])),this.separableBlurMaterials[U].uniforms.invSize.value=new F0(1/K,1/Y),K=Math.round(K/2),Y=Math.round(Y/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=Q,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let H=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=H,this.bloomTintColors=[new u(1,1,1),new u(1,1,1),new u(1,1,1),new u(1,1,1),new u(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=f9.clone(A7.uniforms),this.blendMaterial=new QJ({uniforms:this.copyUniforms,vertexShader:A7.vertexShader,fragmentShader:A7.fragmentShader,premultipliedAlpha:!0,blending:JQ,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new u0,this._oldClearAlpha=1,this._basic=new GJ,this._fsQuad=new p9(null)}dispose(){for(let J=0;J<this.renderTargetsHorizontal.length;J++)this.renderTargetsHorizontal[J].dispose();for(let J=0;J<this.renderTargetsVertical.length;J++)this.renderTargetsVertical[J].dispose();this.renderTargetBright.dispose();for(let J=0;J<this.separableBlurMaterials.length;J++)this.separableBlurMaterials[J].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(J,Q){let Z=Math.round(J/2),$=Math.round(Q/2);this.renderTargetBright.setSize(Z,$);for(let K=0;K<this.nMips;K++)this.renderTargetsHorizontal[K].setSize(Z,$),this.renderTargetsVertical[K].setSize(Z,$),this.separableBlurMaterials[K].uniforms.invSize.value=new F0(1/Z,1/$),Z=Math.round(Z/2),$=Math.round($/2)}render(J,Q,Z,$,K){J.getClearColor(this._oldClearColor),this._oldClearAlpha=J.getClearAlpha();let Y=J.autoClear;if(J.autoClear=!1,J.setClearColor(this.clearColor,0),K)J.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=Z.texture,J.setRenderTarget(null),J.clear(),this._fsQuad.render(J);this.highPassUniforms.tDiffuse.value=Z.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,J.setRenderTarget(this.renderTargetBright),J.clear(),this._fsQuad.render(J);let W=this.renderTargetBright;for(let X=0;X<this.nMips;X++)this._fsQuad.material=this.separableBlurMaterials[X],this.separableBlurMaterials[X].uniforms.colorTexture.value=W.texture,this.separableBlurMaterials[X].uniforms.direction.value=m9.BlurDirectionX,J.setRenderTarget(this.renderTargetsHorizontal[X]),J.clear(),this._fsQuad.render(J),this.separableBlurMaterials[X].uniforms.colorTexture.value=this.renderTargetsHorizontal[X].texture,this.separableBlurMaterials[X].uniforms.direction.value=m9.BlurDirectionY,J.setRenderTarget(this.renderTargetsVertical[X]),J.clear(),this._fsQuad.render(J),W=this.renderTargetsVertical[X];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,J.setRenderTarget(this.renderTargetsHorizontal[0]),J.clear(),this._fsQuad.render(J),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,K)J.state.buffers.stencil.setTest(!0);if(this.renderToScreen)J.setRenderTarget(null),this._fsQuad.render(J);else J.setRenderTarget(Z),this._fsQuad.render(J);J.setClearColor(this._oldClearColor,this._oldClearAlpha),J.autoClear=Y}_getSeparableBlurMaterial(J){let Q=[],Z=J/3;for(let Y=0;Y<J;Y++)Q.push(0.39894*Math.exp(-0.5*Y*Y/(Z*Z))/Z);let $=[],K=[];for(let Y=1;Y<J;Y+=2){let W=Q[Y],X=Y+1<J?Q[Y+1]:0,H=W+X;$.push((Y*W+(Y+1)*X)/H),K.push(H)}return new QJ({defines:{KERNEL_PAIRS:$.length},uniforms:{colorTexture:{value:null},invSize:{value:new F0(0.5,0.5)},direction:{value:new F0(0.5,0.5)},centerWeight:{value:Q[0]},gaussianOffsets:{value:$},gaussianWeights:{value:K}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(J){return new QJ({defines:{NUM_MIPS:J},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}m9.BlurDirectionX=new F0(1,0);m9.BlurDirectionY=new F0(0,1);function NU(J,Q,Z){let $=new qQ("#ffc890",8.2);$.position.copy($$).multiplyScalar(40),$.castShadow=!0,$.shadow.mapSize.set(4096,4096),Object.assign($.shadow.camera,{left:-24,right:24,top:20,bottom:-20,near:1,far:90}),$.shadow.bias=-0.0004,$.shadow.normalBias=0.03,$.shadow.radius=3,Q.add($,$.target),Q.add(new uZ("#b9c6dc","#7d6048",0.95));let K=new qQ("#a9bcdc",0.75);K.position.set(10,14,20),Q.add(K);let Y=new g9("#ff9a4a",26,26,1.7);Y.position.set(2,10,-13),Q.add(Y);let W=new M7;W.background=new u0("#39383a");let X=(I,C,A,P,M)=>{let B=new e8(new JJ(A,P),new GJ({color:new u0(I).multiplyScalar(C),side:o8}));B.position.set(...M),B.lookAt(0,0,0),W.add(B)};for(let I=0;I<7;I++)X("#ffc27a",14,9,0.8,[-10,1+I*1.15,3]);X("#93a5c4",1.4,14,8,[7,8,9]),X("#c0704a",0.8,30,30,[0,-9,0]),X("#ffb36b",3,8,1,[2,6,-10]);let H=new B7(J);Q.environment=H.fromScene(W,0.03).texture,Q.environmentIntensity=0.55;let U=new t8(2,2,{type:YJ,samples:4}),G=new uY(J,U),E=new C6(2,2),N=new t8(2,2,{type:YJ,samples:4,depthTexture:E}),F=new t8(2,2,{type:YJ}),D=new p9(new QJ({uniforms:{tDepth:{value:E},ip:{value:Z.projectionMatrixInverse},pr:{value:Z.projectionMatrix},px:{value:new F0},vw:{value:Z.matrixWorld},eye:{value:Z.position},sun:{value:$$},win:{value:new f8(j8.y0,j8.y1,j8.z0,j8.z1)},t:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDepth;uniform mat4 ip,pr,vw;uniform vec2 px;uniform vec3 eye,sun;uniform vec4 win;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(h(i.xy+i.z*17.),h(i.xy+vec2(1,0)+i.z*17.),f.x),b=mix(h(i.xy+vec2(0,1)+i.z*17.),h(i.xy+vec2(1,1)+i.z*17.),f.x),c=mix(h(i.xy+(i.z+1.)*17.),h(i.xy+vec2(1,0)+(i.z+1.)*17.),f.x),d=mix(h(i.xy+vec2(0,1)+(i.z+1.)*17.),h(i.xy+vec2(1,1)+(i.z+1.)*17.),f.x);return mix(mix(a,b,f.y),mix(c,d,f.y),f.z);}
   float shaft(vec3 p){float k=(${H9.toFixed(1)}-p.x)/sun.x;if(k<0.)return 0.;vec3 q=p+sun*k;float w=smoothstep(win.x,win.x+.5,q.y)*smoothstep(win.y,win.y-.5,q.y)*smoothstep(win.z,win.z+.5,q.z)*smoothstep(win.w,win.w-.5,q.z);w*=.35+.65*smoothstep(.2,.62,abs(fract((q.y-win.x-.5)/((win.y-win.x)/16.)+.5)-.5)*2.);w*=1.-smoothstep(.28,.18,abs(q.z-(win.z+win.w)*.5));return w;}
   vec3 at(vec2 q){vec4 p=ip*vec4(q*2.-1.,texture2D(tDepth,q).r*2.-1.,1.);return p.xyz/p.w;}
   void main(){vec3 P=at(u),a=at(u+vec2(px.x,0.))-P,b=P-at(u-vec2(px.x,0.)),c=at(u+vec2(0.,px.y))-P,d=P-at(u-vec2(0.,px.y));vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.;for(int k=0;k<2;k++){float R=k==0?.45:1.5,r=min(R*pr[1][1]*.5/-P.z,.2);for(int i=0;i<9;i++){float f=(float(i)+.5)/9.,g=float(i)*2.39996+j+float(k);vec3 v=at(u+vec2(cos(g)*px.x/px.y,sin(g))*r*sqrt(f))-P;float l=dot(v,v);s+=max(0.,dot(v,N)/sqrt(l+.0001)-.12)*max(0.,1.-l/(R*R));}}
    vec3 W=(vw*vec4(P,1.)).xyz,d3=W-eye;float L=min(length(d3),60.),q=0.;d3=normalize(d3);for(int i=0;i<22;i++){vec3 p=eye+d3*L*(float(i)+j/6.2832)/22.;q+=shaft(p)*(.55+.75*n3(p*.45+vec3(t*.12,-t*.05,0.)));}
    q*=L/22.*.0095*3.*(.35+1.5*pow(max(0.,dot(d3,sun)*.5+.5),5.));gl_FragColor=vec4(clamp(1.-s/18.*2.7,0.,1.),q*.5,0.,1.);}`})),L=new P7(new QJ({uniforms:{tScene:{value:N.texture},tAO:{value:F.texture},tDepth:{value:E},ip:{value:Z.projectionMatrixInverse},vw:{value:Z.matrixWorld},eye:{value:Z.position},sun:{value:$$},win:{value:new f8(j8.y0,j8.y1,j8.z0,j8.z1)},t:{value:0},focus:{value:14},ap:{value:1},px:{value:new F0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tScene,tDepth,tAO;uniform mat4 ip,vw;uniform vec3 eye,sun;uniform vec4 win;uniform float t,focus,ap;uniform vec2 px;
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   vec3 at(vec2 q){vec4 p=ip*vec4(q*2.-1.,texture2D(tDepth,q).r*2.-1.,1.);return (vw*vec4(p.xyz/p.w,1.)).xyz;}
   void main(){vec3 P=at(u),d=P-eye;float L=min(length(d),60.);d=normalize(d);
    float z=length(P-eye),coc=clamp((z-focus)/z*ap,-1.,1.)*13.;coc=abs(coc)<.7?0.:coc;vec3 c=vec3(0.);float W=0.;for(int i=0;i<40;i++){float a=float(i)*2.39996+h(gl_FragCoord.xy)*.5,r=sqrt((float(i)+.3)/40.);vec2 o=vec2(cos(a),sin(a))*r*coc*px;vec3 s=texture2D(tScene,u+o).rgb;if(!(dot(s,vec3(1.))>=0.))s=vec3(0.);s=min(s,vec3(7.));float zz=length(at(u+o)-eye),k=(zz<z-1.5&&abs((zz-focus)/zz*ap)*13.<1.)?.05:1.;k*=1.+min(dot(s,vec3(.33)),4.)*.35;c+=s*k;W+=k;}c/=W;float o=0.,oW=0.,sh=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 q=u+(vec2(float(x),float(y))+.5)*px*2.;float w=1./(.02+abs(length(at(q)-eye)-z));vec2 A=texture2D(tAO,q).rg;o+=A.r*w;sh+=A.g/8.;oW+=w;}o/=oW;c*=mix(vec3(1.),mix(vec3(.20,.16,.15),vec3(1.),o),1.-smoothstep(.9,2.6,dot(c,vec3(.33))));
    c+=vec3(1.,.74,.48)*sh*.8;float f=1.-exp(-L*.0085);c=mix(c,vec3(.27,.25,.24),f*.55);gl_FragColor=vec4(c,1.);}`}));G.addPass(L);let O=new m9(new F0(2,2),0.38,0.75,1.05);G.addPass(O);let q=new P7(new QJ({uniforms:{tDiffuse:{value:null},tScene:{value:N.texture},rd:{value:0.5},t:{value:0},ex:{value:0.86}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse,tScene;uniform float t,ex,rd;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
   void main(){vec2 q=u-.5;float r=dot(q,q);vec3 c=vec3(texture2D(tDiffuse,u-q*r*.006).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u+q*r*.006).b);c=aces(c*ex*1.7);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.98);c+=mix(vec3(.004,.006,.012),vec3(0.),smoothstep(0.,.45,l));c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.32);vec4 S=texture2D(tScene,u);c=mix(c,pow(max(S.rgb,0.),vec3(1./2.2)),(1.-S.a)*rd);c+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*.022;gl_FragColor=vec4(c,1.);}`}));return G.addPass(q),{c:G,air:L,size(I,C,A){J.setPixelRatio(A),J.setSize(I,C,!1),G.setPixelRatio(A),G.setSize(I,C),N.setSize(I*A,C*A),F.setSize(I*A/2,C*A/2),D.material.uniforms.px.value.set(2/(I*A),2/(C*A)),L.uniforms.px.value.set(1/I,1/C)},draw(I,C,A,P=0.5){q.uniforms.rd.value=P,J.setRenderTarget(N),J.clear(),J.render(Q,Z),D.material.uniforms.t.value=I,J.setRenderTarget(F),D.render(J),J.setRenderTarget(null),L.uniforms.t.value=q.uniforms.t.value=I,L.uniforms.focus.value=C,L.uniforms.ap.value=A,G.render()}}}var iJ=Math.PI*2,dY=b(0,1,0),wJ=(J)=>new u0(J),b8=(J,Q=0,Z=0,$=0)=>{let K=new i8;return K.position.set(Q,Z,$),J&&J.add(K),K},xJ=(J,Q,Z,$,K,Y,W=1,X=1,H=1)=>{let U=A0(new c8(J,28,20),Q,Z,$,K,Y);return U.scale.set(W,X,H),U},k7=(J,Q,Z,$,K,Y,W)=>A0(new GQ(J,Q,6,14),Z,$,K,Y,W);function cY(J,Q,Z,$,K,Y=0){let W=b8(J,Q.x,Q.y,Q.z);W.rotation.set(-Y,Math.atan2(Q.x,Q.z)*0.75,0);let X=A0(new c8(Z,28,20),g0("#120b0c",0.1,{clearcoat:1,clearcoatRoughness:0.04}),0,0,0,W);A0(new c8(Z*1.02,28,20),g0("#f1e7d6",0.35,{clearcoat:0.8}),0,0,-Z*0.1,W).scale.set(1.16,1,1);let U=A0(new c8(Z*0.17,8,8),new GJ({color:"#fff"}),Z*0.3,Z*0.36,Z*0.88,W);U.castShadow=!1,X.scale.set(0.8,0.86,0.96),X.position.z=Z*0.09;let G=new c8(Z*1.28,30,12,0,iJ,0,Math.PI/2),E=A0(G,$,0,0,-Z*0.12,W),N=A0(G,$,0,0,-Z*0.12,W);return{e:W,up:E,set(F,D=0){E.rotation.set(e0(1.42,-0.62,F),0,K*D*0.35),N.rotation.set(Math.PI+e0(-0.12,0.72,F),0,0)},look(F,D){X.position.set(F*Z*0.26,D*Z*0.2,Z*0.09),U.position.set(Z*(0.24+F*0.28),Z*(0.34+D*0.2),Z*0.9)}}}function nY(J,Q,Z,$=1){let K=b8(J);K.scale.setScalar($),xJ(0.062,Q,0,-0.055,0,K,0.95,1.15,0.55);let Y=[-1.5,-0.5,0.5,1.5].map((H,U)=>{let G=b8(K,H*0.0285,-0.112+Math.abs(H)*0.006,0.004);G.rotation.z=H*0.09;let E=[0.036,0.044,0.041,0.03][Z>0?U:3-U];k7(0.0165,E,Q,0,-E*0.5,0,G);let N=b8(G,0,-E-0.01,0);return k7(0.015,E*0.72,Q,0,-E*0.36,0,N),[G,N]}),W=b8(K,-Z*0.052,-0.035,0.014);W.rotation.set(-0.35,0,-Z*0.75),k7(0.0185,0.034,Q,0,-0.03,0,W);let X=b8(W,0,-0.058,0);return k7(0.017,0.022,Q,0,-0.018,0,X),X.rotation.z=Z*0.25,K.curl=(H,U=0)=>{Y.forEach(([G,E],N)=>{G.rotation.x=-H*1.15-0.06*N,E.rotation.x=-H*1.35,G.rotation.z=(N-1.5)*(0.05+U*0.17)}),W.rotation.x=-0.35-H*0.5},K.curl(0.3),K}function OU(J,Q,Z,$,K=1){let Y=b8(J);Y.scale.setScalar(K);let W=new c8(1,40,28),X=W.attributes.position;for(let E=0;E<X.count;E++){let N=X.getX(E),F=X.getY(E),D=X.getZ(E),L=m8(D,-0.2,0.9);X.setXYZ(E,N*(0.088+0.022*L),Math.max(-0.052,F*(0.105-0.03*L)),D*0.2+0.055)}W.computeVertexNormals(),A0(W,Q,0,0.072,0,Y),A0(new d8(1,1,0.03,40),Z,0,0.016,0.055,Y).scale.set(0.112,1,0.212);let U=A0(new EJ(0.13,0.03,0.1),Z,0,0.012,-0.085,Y);for(let E=0;E<3;E++){let N=_8($,0.01,10);N.lay([b(-0.05,0.148-E*0.012,0.075+E*0.036),b(0,0.166-E*0.014,0.082+E*0.036),b(0.05,0.148-E*0.012,0.075+E*0.036)]),Y.add(N)}let G=_8($,0.0095,24);return G.lay([b(0,0.166,0.07),b(-0.055,0.185,0.075),b(-0.05,0.15,0.1),b(0,0.166,0.08),b(0.055,0.185,0.075),b(0.05,0.15,0.1),b(0,0.166,0.07)]),Y.add(G),Y}var DU=(J,Q,Z,$,K,Y=0.045)=>{let W=b8(J,Z,$,K),X=A0(new d8(Y,Y,0.018,26),Q,0,0,0,W);X.rotation.x=Math.PI/2;let H=A0(new WJ(Y*0.92,0.007,8,28),Q,0,0,0.008,W);return[1,-1].forEach((U)=>{let G=_8("#e9d8b0",0.0065,6);G.lay([b(-Y*0.34,-Y*0.34*U,0.012),b(0,0,0.02),b(Y*0.34,Y*0.34*U,0.012)]),W.add(G)}),W};function FU(J,Q){let Z=[...Array(J)].map(()=>({p:b(),o:b()})),$=!1;return Z.step=(K,Y,W,X,H,U)=>{if(!$||Z[0].p.distanceTo(K)>2.5)Z.forEach((G,E)=>{G.p.copy(K).addScaledVector(U,E*Q*0.5),G.p.y-=E*Q*0.7,G.o.copy(G.p)}),$=!0;Z[0].p.copy(K);for(let G=1;G<J;G++){let E=Z[G],N=E.p.clone().sub(E.o).multiplyScalar(H);E.o.copy(E.p),E.p.add(N),E.p.y=Math.max(E.p.y-W*Y*Y,X)}for(let G=0;G<7;G++)for(let E=1;E<J;E++){let N=Z[E-1].p,F=Z[E].p,D=F.clone().sub(N),L=D.length()||1;F.copy(N).addScaledVector(D,Q/L)}},Z}var qU=(J,Q,Z)=>b(J*(0.36+0.06*Math.sin(Q*2.3+J)),1.1+0.1*Math.sin(Q*3.1+J*1.3)+Z*0.1,0.3+0.05*Math.sin(Q*2.7));function MU(J){let Q=b8(J),Z=b8(Q),$=gY(),K=wJ("#b8602c"),Y=wJ("#8e4520"),W=wJ("#ead2ab"),X=wJ("#2c6a66"),H=wJ("#235551"),U=qJ("cord","#80603f",1.2,1),G=[[0.001,0.6],[0.09,0.61],[0.165,0.66],[0.185,0.74],[0.178,0.83],[0.17,0.88]].map((w)=>new F0(...w)),E=A0(new Q6(new v9(G).getPoints(20),36),U,0,0,0,Z);E.scale.z=0.86,((w,g,o,Y0,N0=0.02,L0=26)=>{let T0=b8(Z,0,w,0);for(let T of[0,1]){let J8=_8(Y0,N0*0.72,120),l0=[];for(let F8=0;F8<=L0*2;F8++){let M0=F8/(L0*2)*iJ,G8=F8/2*Math.PI+T*Math.PI;l0.push(b(Math.sin(M0)*(g+Math.cos(G8)*N0*0.5),Math.sin(G8)*N0*0.6,Math.cos(M0)*(o+Math.cos(G8)*N0*0.5)))}J8.lay(l0),T0.add(J8)}return T0})(0.875,0.182,0.158,"#cdb27c"),[-1,1].forEach((w)=>{let g=_8("#cdb27c",0.014,18);g.lay([b(0.05,0.872,0.165),b(0.05+w*0.03,0.8,0.19),b(0.05+w*0.045,0.72-0.03*w,0.185)]),Z.add(g)});let F=A0(new JJ(0.13,0.13,6,6),qJ("weave","#3f5f78",0.6,0.6),-0.13,0.745,0.105,Z);F.rotation.set(-0.1,-0.85,0.08);for(let w=0;w<12;w++){let g=Math.floor(w/3),o=(w%3-1)*0.042,Y0=k7(0.0048,0.018,g0("#e9d8b0",0.9),g===0?o:g===1?0.06:g===2?-o:-0.06,g===0?-0.06:g===1?o:g===2?0.06:-o,0.004,F);Y0.rotation.z=g%2?0:Math.PI/2}A0(_Q((w)=>{let g=0.84+w*0.5,o=0.176+0.026*Math.sin(w*Math.PI*0.9)-0.012*w;return[w>0.86?e0(o,0.085,m8(w,0.84,1.02)):o,g]},17,9,0.034,(w,g,o,Y0,N0)=>{if(w.copy(Math.floor(N0)===6||Math.floor(N0)===7?W:X),Math.floor(N0)===2)w.copy(H)},0.84),$,0,0,0,Z);for(let w of[0,1]){let g=_8("#2c6a66",0.021,60),o=[];for(let Y0=0;Y0<=14;Y0++){let N0=Y0/14;o.push(b(Math.sin(Y0*1.57+w*Math.PI)*0.03,0.875+N0*0.25,0.182+0.022*Math.sin(N0*Math.PI)+Math.cos(Y0*1.57+w*Math.PI)*0.012))}g.lay(o),Z.add(g)}let L=(w,g,o,Y0,N0=0.86)=>{let L0=A0(new WJ(g,o,14,44),q6(Y0,4.5,0.5),0,w,0,Z);return L0.rotation.x=Math.PI/2,L0.scale.y=N0,L0};L(0.862,0.18,0.026,"#235551"),k7(0.072,0.12,qJ("felt","#b8602c",1,1),0,1.36,0,Z);let O="#d69a2d",q=L(1.345,0.118,0.05,O,1);q.rotation.x+=0.1;let V=L(1.385,0.106,0.044,O,1);V.rotation.x-=0.12;let I=b8(Z,0,1.6,0.015),A=pY((w,g)=>{let o=1/Math.sqrt((w.x/0.222)**2+(w.y/0.235)**2+(w.z/0.225)**2);o+=V8(w,0,-0.3,1,0.46,0.088)+V8(w,0,-0.2,1,0.22,0.05)+V8(w,0.62,-0.34,0.7,0.32,0.022)+V8(w,-0.62,-0.34,0.7,0.32,0.022)+V8(w,0.33,0.4,0.86,0.2,0.03)+V8(w,-0.33,0.4,0.86,0.2,0.03)-V8(w,0.4,0.13,0.9,0.17,0.045)-V8(w,-0.4,0.13,0.9,0.17,0.045)+V8(w,0,0.16,1,0.13,0.022)+V8(w,0,-0.8,0.55,0.25,0.022)-V8(w,0,-0.5,0.95,0.1,0.01);let Y0=m8(w.z+0.12*Math.cos(Math.atan2(w.y,w.x)*2)-Math.abs(w.x)*0.22,0.44,0.52),N0=Math.atan2(w.x,w.z),L0=IQ(N0/iJ*30,(w.y*0.5+0.5)*15);o+=(1-Y0)*(L0-0.5)*0.021;let T0=K6(w.x*7+3,w.y*7+w.z*5,3);if(g.copy(K).lerp(Y,W8((1-Y0)*(0.55-L0*0.6)+T0*0.35,0,0.8)),Y0>0){let T=wJ("#c97a42").lerp(W,m8(-w.y+Math.abs(w.x)*0.15+0.1,-0.05,0.3));T.lerp(W,V8(w,0.4,0.16,0.9,0.24,0.8)+V8(w,-0.4,0.16,0.9,0.24,0.8)),T.lerp(wJ("#d5836a"),V8(w,0.6,-0.22,0.75,0.2,0.55)+V8(w,-0.6,-0.22,0.75,0.2,0.55)),T.multiplyScalar(0.93+T0*0.22),g.lerp(T,Y0)}return o},mY({sheen:0.4,sheenColor:wJ("#ffd9ac")}),190,140);I.add(A);{let w=[];for(let g=0;g<34;g++){let o=g/34*iJ,Y0=0.2,N0=1.5;for(let L0=0;L0<18;L0++){let T0=(Y0+N0)/2,T=b(Math.sin(T0)*Math.cos(o),Math.sin(T0)*Math.sin(o),Math.cos(T0));T.z+0.12*Math.cos(2*o)-Math.abs(T.x)*0.22>0.48?Y0=T0:N0=T0}w.push([Y0,o])}w.forEach(([g,o])=>{let Y0=A.at(Math.sin(g-0.05)*Math.cos(o),Math.sin(g-0.05)*Math.sin(o),Math.cos(g-0.05),0.003),N0=A.at(Math.sin(g+0.06)*Math.cos(o),Math.sin(g+0.06)*Math.sin(o),Math.cos(g+0.06),0.004),L0=_8("#5b2c16",0.0052,5);L0.lay([Y0,Y0.clone().lerp(N0,0.5).multiplyScalar(1.02),N0]),I.add(L0)})}let P=A.at(0,-0.15,1,-0.004);xJ(0.03,qJ("felt","#3a1f1a",1,1,{roughness:0.55}),P.x,P.y,P.z,I,1.35,0.85,0.8);let M=qJ("felt","#c98a55",0.7,0.7),B=[-1,1].map((w)=>cY(I,A.at(w*0.4,0.13,0.9,-0.004),0.034,M,w,0.1)),S=[-1,1].map(()=>{let w=_8("#5b2c16",0.0135,14);return I.add(w),w}),f=A.at(0,-0.46,0.95,-0.004),j=b8(I,f.x,f.y,f.z);j.rotation.x=0.35;let l=xJ(0.043,g0("#2a0f10",0.8),0,0,-0.012,j,1.1,0.1,0.5),h=xJ(0.026,g0("#b65a50",0.5),0,-0.012,-0.004,j,1.1,0.4,0.6),d=_8("#5b2c16",0.0075,20),Z0=_8("#8e4520",0.008,16);j.add(d,Z0);let U0=_8("#5b2c16",0.006,6);U0.lay([b(0,P.y-0.02,P.z+0.012),b(0,(P.y+f.y)/2,(P.z+f.z)/2+0.016),b(0,f.y+0.012,f.z+0.012)]),I.add(U0);for(let w of[-1,1])for(let g=0;g<3;g++){let o=A.at(w*0.3,-0.26-0.07*g,0.92),Y0=_8("#ead2ab",0.0032,8);Y0.lay([o,o.clone().add(b(w*0.09,0.008-0.016*g,0)),o.clone().add(b(w*0.18,-0.01-0.035*g,-0.035))]),I.add(Y0)}for(let w=0;w<22;w++){let g=a0()*iJ,o=a0()*0.09,Y0=_8(w%4?"#6b3217":"#8e4520",0.0165,18),N0=Math.sin(g)*o,L0=Math.cos(g)*o-0.02,T0=0.1+a0()*0.1,T=w%3===0?1:-0.5;Y0.lay([b(N0,0.195,L0),b(N0*1.4,0.255+T0*0.3,L0+0.02*T),b(N0*2.1+(a0()-0.5)*0.05,0.27+T0*0.25,L0+0.09*T+0.03),b(N0*2.5+(a0()-0.5)*0.07,0.21,L0+(0.15+a0()*0.05)*T+0.02)]),I.add(Y0)}let c=(w,g,o)=>_Q((Y0)=>[g*(o===1?Math.pow(Math.min(1,Y0*2.4),0.6):o===2?Math.pow(1-Y0,0.5):Math.pow(Math.sin(Math.PI*Math.pow(Y0,0.62)),0.75))+0.001,Y0*w-0.02],11,Math.round(w*24),0.019,(Y0,N0,L0)=>Y0.copy(Math.cos(N0)>0.45&&(o===2||L0>0.14)&&L0<0.8?wJ("#c98068"):K),0.34),W0=[-1,1].map((w)=>{let g=b8(I,w*0.125,0.165,-0.035);if(w>0)return A0(c(0.56,0.082),$,0,0,0,g),g;A0(c(0.3,0.08,1),$,0,0,0,g);let o=b8(g,0,0.265,0.004);return A0(c(0.3,0.08,2),$,0,0,0,o),g.tip=o,DU(o,g0("#a9793f",0.5),0,0.09,0.036,0.028),g}),Q0=q6("#2c6a66",0.75,2.6),O0=qJ("felt","#c97a42",0.5,0.5),w0=[-1,1].map((w)=>{let g=V7(Q0,(N0)=>0.06-0.008*N0,24,16);Z.add(g),xJ(0.066,Q0,w*0.16,1.255,0,Z,1,0.95,1);let o=nY(Z,O0,w,1.12),Y0=A0(new WJ(0.047,0.021,12,26),q6("#235551",2.6,0.5),0,0.012,0,o);return Y0.rotation.x=Math.PI/2,{l:g,h:o,s:w,p:b(w*0.27,0.8,0.05)}}),k0=qJ("cord","#80603f",0.8,2),G0=[-1,1].map((w)=>{let g=V7(k0,(L0)=>0.088-0.016*L0,24,18);Q.add(g);let o=OU(Q,qJ("felt","#7b3b26",0.6,0.6,{roughness:0.6}),g0("#2f211a",0.85),"#d8c391",1.02),Y0=A0(_Q((L0)=>[0.05+0.012*Math.sin(L0*3),0.1+L0*0.1],10,4,0.012,(L0,T0,T,J8,l0)=>L0.copy(Math.floor(l0)%2?W:wJ(w<0?"#b23b2a":"#d69a2d"))),$,0,0,-0.012,o),N0=A0(new WJ(0.076,0.016,10,28),k0,0,0.215,-0.012,o);return N0.rotation.x=Math.PI/2,{l:g,f:o}}),q0=_8("#2c6a66",0.017,70),b0=FU(12,0.13);J.add(q0);let x0=FU(9,0.075),c0=new JJ(1,1,6,18),$0=A0(c0,q6(O,0.8,2.6),0,0,0,J);$0.frustumCulled=!1;let Z8=[...Array(5)].map(()=>{let w=_8("#e3b458",0.009,8);return J.add(w),w}),_0=[...Array(30)].map(()=>{let w=A0(new c8(0.026,8,8),g0("#3aa7a5",0.05,{clearcoat:1}),0,-9,0,J);return w.v=b(),w.life=0,w}),s={g:Q,b:Z,head:I,wet:0,sq:0,sqv:0,blink:2,perk:0,thread:null,mood:0,talk:0,talking:!1},I0=0,a=0.8,E0=0,y=[$,Q0,k0,U].map((w)=>[w,w.color.clone()]);return s.update=(w,g,o,Y0)=>{let N0=s.wet,L0=Math.hypot(w.vel.x,w.vel.z);s.phase=(s.phase||0)+g*L0*(N0>0.5?2:2.35);let T0=s.phase,T=W8(L0/2.6,0,1),J8=!!w.hang,l0=!w.grounded&&!J8;s.sqv+=(-s.sq*170-s.sqv*13)*g,s.sq+=s.sqv*g;let F8=W8(1+s.sq*0.8,0.55,1.3);Z.scale.set((1+N0*0.2)/Math.sqrt(F8),F8*(1-N0*0.05),(1+N0*0.2)/Math.sqrt(F8)),Z.position.set(0,(J8?0:-Math.abs(Math.cos(T0))*0.03*T)-N0*0.2-0.012+Math.min(0,s.sq)*0.25+Math.sin(o*1.9)*0.004,0),Z.rotation.set(T*0.13*(1-N0*0.3)+N0*0.2,Math.sin(T0)*0.13*T,Math.sin(T0)*0.035*T*(1+N0*3)+(T<0.1?Math.sin(o*0.6)*0.018:0));let M0=s.look||b();I.rotation.set(-T*0.08+N0*0.16-(J8?0.22:0)-M0.y*0.35+Math.sin(o*1.1)*0.018-s.talk*0.07,W8(M0.x,-1,1)*0.75*(1-T*0.5)+(Y0?Y0.x*0.4*s.perk:0),Math.sin(T0)*-0.04*T+Math.sin(o*0.8)*0.035+(Y0?0.1:0)+(s.talking?Math.sin(o*3.3)*0.05:0));let G8=2.05;if(s.thread){let m=Z.worldToLocal(s.thread.clone());G8=W8(m.y-0.2,0.9,2.1)}if(w0.forEach((m,X0)=>{let B0=m.s,k=Math.sin(T0+(X0?0:Math.PI)),J0=J8?b(B0*0.045,G8-(X0?0:0.13),0.12):l0?b(B0*0.5,1.32,0.12):s.talking&&T<0.3?qU(B0,o+X0,s.talk):b(B0*(0.265+N0*0.05),e0(0.8,0.92,T)-N0*0.05+Math.abs(k)*0.06*T,0.05+N0*0.08+k*0.27*T);m.p.lerp(J0,1-Math.exp(-g*(J8?16:11))),m.l.lay(b(B0*0.168,1.255,0),m.p,0.5+(J8?0.36:0),b(B0*0.55,J8?0.1:-0.25,-0.75).normalize()),m.h.position.copy(m.p);let D0=m8(m.p.y,0.95,1.2);m.h.rotation.set(J8?Math.PI:-k*0.5*T-D0*1.1,0,J8?0:B0*(0.14+D0*0.45+(l0?1.2:0))),m.h.curl(J8?1:s.talking?0.18:0.36,s.talking||l0?1:0)}),Z.updateMatrix(),G0.forEach((m,X0)=>{let B0=X0?1:-1,k=T0+X0*Math.PI,J0=m.f;if(J8||l0)J0.position.set(B0*0.1,(J8?-0.02:0.1)+Math.sin(o*3+X0)*0.02,Math.sin(o*3.4+X0*2)*(J8?0.12:0.03)+(l0?X0?0.16:-0.16:0)),J0.rotation.set(0.55,B0*0.08,0);else J0.position.set(B0*(0.105+N0*0.05),Math.max(0,Math.sin(k))*0.17*T,Math.cos(k)*0.27*T),J0.rotation.set(-Math.cos(k)*0.32*T+Math.max(0,Math.sin(k))*0.4*T,B0*0.16,0);m.l.lay(b(B0*0.09,0.705,0).applyMatrix4(Z.matrix),b(0,0.2,-0.012).applyEuler(J0.rotation).add(J0.position),0.53,b(B0*0.08,0,1).normalize())}),s.perk=e0(s.perk,Y0?1:0,0.12),W0.forEach((m,X0)=>{let B0=X0?1:-1;if(m.rotation.set(-T*0.45+Math.sin(T0*2+X0)*0.1*T+(l0?-0.4*Math.sign(w.vel.y):0)-0.1+N0*0.1,-B0*0.35,-B0*(0.16+N0*1.85-s.perk*0.1)+Math.sin(o*1.7+X0)*0.025),m.tip)m.tip.rotation.set(0.3*(1-s.perk),0,e0(2.25,0.45,s.perk)*(1-N0)+N0*0.3+Math.sin(T0*2)*0.18*T)}),s.blink-=g,s.blink<0)s.blink=1.8+a0()*3.2;let r0=s.blink<0.11,x=r0?0:N0>0.5?0.46:J8||l0?1.12:Y0?1.1:0.94;a=e0(a,x,r0?0.7:0.25);let z0=N0>0.4?1:J8?0.6:0;s.mood=e0(s.mood,z0,0.1),B.forEach((m)=>{m.set(a,-s.mood*0.8),m.look(W8(M0.x*0.9+Math.sin(o*0.7)*0.15,-1,1),W8(M0.y+(J8?0.6:0),-1,1))}),S.forEach((m,X0)=>{let B0=X0?1:-1,k=s.mood,J0=(a-0.94)*0.03+s.talk*0.012;m.lay([A.at(B0*0.17,0.4+k*0.13-(1-k)*0.03,0.9,0.008+J0*0.2),A.at(B0*0.36,0.47+J0*2,0.84,0.012),A.at(B0*0.56,0.38-k*0.1,0.74,0.006)],(D0)=>0.0155*(1-0.45*D0))}),E0=e0(E0,s.talk,0.45);let _=W8(E0*1.5+(l0||J8?0.35:0),0,1),R=0.012*(1-s.mood)-0.012*s.mood;if(l.scale.y=0.05+_*0.75,l.position.y=-_*0.02,h.visible=_>0.12,h.position.y=-0.016-_*0.022,d.lay([b(-0.06,0.006+R,-0.022),b(-0.03,-0.002,0.004),b(0,0.006,0.012),b(0.03,-0.002,0.004),b(0.06,0.006+R+(1-s.mood)*0.005,-0.022)]),Z0.lay([b(-0.05,0.002+R*0.6-_*0.012,-0.016),b(0,-0.012-_*0.055,0.008),b(0.05,0.002+R*0.6-_*0.012,-0.016)]),y.forEach(([m,X0])=>m.color.copy(X0).multiplyScalar(1-N0*0.45)),$.roughness=0.95-N0*0.5,N0>0.4&&a0()<g*26){let m=_0[I0++%30];m.position.copy(Q.position).add(b((a0()-0.5)*0.6,0.4+a0()*0.9,(a0()-0.5)*0.6)),m.v.set(0,-0.4,0),m.life=1.2}_0.forEach((m)=>{if(m.life>0){if(m.life-=g,m.v.y-=12*g,m.position.addScaledVector(m.v,g),m.life<=0)m.position.y=-9}}),Q.updateMatrixWorld();let v=w.floor??0,i=b(0,0,-1).applyAxisAngle(dY,Q.rotation.y),r=b(0.92,0,0.38).applyAxisAngle(dY,Q.rotation.y);x0.step(Z.localToWorld(b(-0.07,1.36,-0.13)),g,7,v+0.04,0.93,i);for(let m=1;m<9;m++){let X0=x0[m].p,B0=X0.clone().sub(Q.position).dot(i);if(B0<0.25&&X0.y<Q.position.y+1.5)X0.addScaledVector(i,0.25-B0)}let H0=c0.attributes.position,R0=new u6(x0.map((m)=>m.p)),n=b();for(let m=0;m<=18;m++){R0.getPoint(m/18,n);for(let X0=0;X0<=6;X0++){let B0=(X0/6-0.5)*0.115*(1+0.2*m/18);H0.setXYZ(m*7+X0,n.x+r.x*B0,n.y,n.z+r.z*B0)}}if(H0.needsUpdate=!0,c0.computeVertexNormals(),Z8.forEach((m,X0)=>{let B0=x0.at(-1).p.clone().addScaledVector(r,(X0/4-0.5)*0.13);m.lay([B0.clone().add(b(0,0.02,0)),B0.clone().add(b(0,-0.03,0)),B0.clone().add(b(0,-0.075,0))])}),b0.step(Z.localToWorld(b(0.05,0.86,-0.16)),g,9,v+0.02,0.9,i),s.thread){let m=Z.localToWorld(w0[1].p.clone().add(b(0,0.05,0))),X0=s.throwT??1,B0=m.clone().lerp(s.thread,X0),k=m.clone().lerp(B0,0.5);k.x+=Math.sin(o*30)*0.12*(1-X0),q0.lay([Z.localToWorld(w0[0].p.clone().add(b(0,-0.02,0))),m,k,B0],0.018)}else q0.lay(b0.map((m)=>m.p),(m)=>0.018*(1-0.3*m))},s.chest=()=>Q.position.clone().add(b(0,1.35-s.wet*0.2,0)),s}function RU(J){let Q=b8(J),Z=b8(Q),Y=[];for(let y=0;y<=40;y++){let w=-Math.PI/2+y/40*Math.PI*0.885;Y.push(new F0(Math.max(0.001,Math.cos(w)*0.4),1+Math.sin(w)*0.4))}[[0.128,1.4],[0.122,1.45],[0.122,1.5],[0.135,1.52],[0.15,1.53],[0.15,1.55],[0.13,1.56]].forEach((y)=>Y.push(new F0(...y)));let W=new Z6({color:"#e6f7f4",roughness:0.04,clearcoat:1,clearcoatRoughness:0.02,envMapIntensity:2.4,transparent:!0,depthWrite:!1,side:o8});W.onBeforeCompile=(y)=>{y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
float fz=pow(clamp(1.-abs(dot(normalize(vViewPosition),normal)),0.,1.),2.8);gl_FragColor=vec4(outgoingLight*(.35+fz)+vec3(.42,.62,.62)*fz*.22,clamp(.04+fz*.72+dot(outgoingLight,vec3(.12))*.6,0.,.95));`)};let X=A0(new Q6(Y,72),W,0,0,0,Z);X.castShadow=X.receiveShadow=!1,X.renderOrder=3,A0(new Q6(Y,24),new GJ({colorWrite:!1,depthWrite:!1}),0,0,0,Z).receiveShadow=!1;let H={uN:{value:b(0,1,0)},uL:{value:1}},U=(y,w)=>{let g=new Z6({color:w?"#74cfc6":"#1f8f92",roughness:0.14,clearcoat:0.7,emissive:w?"#2c9a94":"#0a5560",emissiveIntensity:w?0.35:0.3,side:y});return g.onBeforeCompile=(o)=>{if(Object.assign(o.uniforms,H),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform vec3 uN;uniform float uL;`).replace("#include <clipping_planes_fragment>","if(dot(vO-vec3(0.,uL,0.),uN)>.010*sin(vO.x*16.+uN.x*40.))discard;"),w)o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(uN,0.)).xyz);`)},g},G=[];for(let y=0;y<=36;y++){let w=-Math.PI/2+y/36*Math.PI*0.88;G.push(new F0(Math.max(0.001,Math.cos(w)*0.37),1+Math.sin(w)*0.37))}G.push(new F0(0.1,1.42),new F0(0.001,1.42));let E=new Q6(G,64);[U(Q9),U(kJ,1)].forEach((y)=>{A0(E,y,0,0,0,Z).castShadow=!1});let N=[...Array(16)].map(()=>{let y=A0(new c8(0.008+a0()*0.016,10,8),new GJ({color:"#bfe9e2"}),0,0,0,Z);return y.castShadow=!1,y.s=[a0()*6.3,a0()*0.4,a0(),0.15+a0()*0.25],y}),F=qJ("weave","#6e5f50",2,1.4),D=[[0.001,0.565],[0.1,0.57],[0.25,0.62],[0.355,0.72],[0.408,0.84],[0.418,0.9]].map((y)=>new F0(...y));A0(new Q6(new v9(D).getPoints(24),48),F,0,0,0,Z);let L=qJ("felt","#6a3a1f",3,0.4,{roughness:0.5}),O=g0("#b98b3e",0.32,{metalness:0.9}),q=A0(new d8(0.424,0.42,0.062,56,1,!0),L,0,0.892,0,Z),V=b8(Z,0,0.892,0.428);[[0,0.036,0.095,0.014],[0,-0.036,0.095,0.014],[-0.047,0,0.014,0.08],[0.047,0,0.014,0.08],[0.012,0,0.07,0.01]].forEach(([y,w,g,o])=>A0(new EJ(g,o,0.016),O,y,w,0,V));let I=gY(),C=wJ("#59633a"),A=wJ("#454e2c"),P=(y)=>Math.sqrt(Math.max(0.012,0.16000000000000003-(y-1)**2)),M=(y)=>{let w=0.905+y*0.5;return[(w<1.3?P(w):e0(P(1.3),0.15,m8(w,1.27,1.41)))+0.036,w]},B=1.72;A0(_Q(M,34,11,0.03,(y,w,g,o,Y0)=>y.copy(Math.floor(Y0)<2?A:C),1,B),I,0,0,0,Z),[-1,1].forEach((y)=>{let w=_8("#454e2c",0.034,60),g=[];for(let o=0;o<=12;o++){let Y0=o/12,[N0,L0]=M(Y0),T0=y*(B/2-0.02);g.push(b(Math.sin(T0)*(N0+0.006),L0,Math.cos(T0)*(N0+0.006)))}w.lay(g),Z.add(w)});let S=A0(new WJ(0.168,0.04,14,44),q6("#454e2c",5,0.6),0,1.415,-0.006,Z);S.rotation.x=Math.PI/2+0.12,[0,1,2].forEach((y)=>{let w=0.98+y*0.12,g=P(w)+0.052,o=-(B/2+0.04);DU(Z,g0("#8a5a2c",0.5),Math.sin(o)*g,w,Math.cos(o)*g,0.03).rotation.y=o});let f=sJ(320,220,(y,w,g)=>{y.fillStyle="#e6d3a8",y.fillRect(0,0,w,g);for(let o=0;o<220;o++)y.fillStyle=`rgba(110,72,30,${a0()*0.08})`,y.beginPath(),y.arc(a0()*w,a0()*g,a0()*16,0,7),y.fill();y.strokeStyle="#8e2f22",y.lineWidth=5,y.strokeRect(14,14,w-28,g-28),y.lineWidth=1.5,y.strokeRect(22,22,w-44,g-44),y.fillStyle="#2b2320",y.textAlign="center",y.font='700 74px "Bradley Hand","Marker Felt",cursive',y.save(),y.translate(w/2,112),y.rotate(-0.04),y.fillText("Glug",0,0),y.restore(),y.font="600 24px Georgia,serif",y.fillText("KEEP UPRIGHT",w/2,170)}),j=A0(new c8(0.406,24,16,Math.PI/2-0.4,0.8,1.4,0.5),g0("#fff",0.95,{map:f}),0,1,0,Z);j.castShadow=!1,j.renderOrder=4;let l=b8(Z,0,1.425,0.19);[-1,1].forEach((y)=>{let w=A0(new c8(0.075,20,14),qJ("weave","#8e2f22",0.5,0.5),y*0.068,0,0,l);w.scale.set(1,0.62,0.42),w.rotation.z=y*0.12}),xJ(0.028,qJ("weave","#6f2218",0.4,0.4),0,0,0.018,l);let h=b8(Z,0,1.705,0),d=wJ("#b5824f"),Z0=wJ("#7d4f29"),U0=wJ("#d2a36c"),W0=pY((y,w)=>{let g=y.y,o=0.19+0.03*W8(g,-1,1),Y0=Math.hypot(y.x,y.z),N0=1/Math.pow(Math.pow(Y0/o,5)+Math.pow(Math.abs(g)/0.235,5),0.2);N0+=V8(y,0,-0.02,1,0.15,0.085)+V8(y,0,0.1,1,0.13,0.035)+V8(y,0.13,-0.05,1,0.1,0.022)+V8(y,-0.13,-0.05,1,0.1,0.022)+V8(y,0.32,0.44,0.86,0.23,0.034)+V8(y,-0.32,0.44,0.86,0.23,0.034)+V8(y,0,0.44,0.9,0.16,0.014)-V8(y,0.38,0.19,0.91,0.17,0.034)-V8(y,-0.38,0.19,0.91,0.17,0.034)+V8(y,0.58,-0.2,0.8,0.26,0.028)+V8(y,-0.58,-0.2,0.8,0.26,0.028)+V8(y,0,-0.72,0.75,0.24,0.03)-V8(y,0,-0.42,0.95,0.09,0.012);let L0=K6(y.x*9+4,y.y*9+y.z*7,4),T0=m8(nJ(y.x*24+y.z*17,y.y*26+y.x*5),0.5,0.72)*(1-V8(y,0,0.05,1,0.55,0.75));N0-=T0*0.012;let T=nJ(Math.atan2(y.x,y.z)*9,y.y*5);return N0+=T*0.0022,w.copy(d).lerp(U0,W8(0.35+L0,0,1)).lerp(Z0,W8(T0*0.9+m8(L0,-0.1,-0.45)*0.4,0,1)),w.lerp(wJ("#bb6241"),V8(y,0,-0.02,1,0.16,0.42)+V8(y,0.58,-0.18,0.8,0.2,0.35)+V8(y,-0.58,-0.18,0.8,0.2,0.35)),N0},mY({roughness:0.8,normalScale:new F0(0.35,0.35)}),190,140);h.add(W0);let Q0=qJ("felt","#b07c49",0.8,0.8),O0=[-1,1].map((y)=>cY(h,W0.at(y*0.38,0.19,0.91,-0.006),0.033,Q0,y,0.08));[-1,1].forEach((y)=>{let w=W0.at(y*1,0.02,0.02,-0.004),g=xJ(0.045,Q0,w.x,w.y,w.z,h,0.45,1.1,0.8);xJ(0.026,qJ("felt","#8d5c33",0.8,0.8),w.x+y*0.012,w.y,w.z+0.012,h,0.5,1,0.7)});let w0=[-1,1].map(()=>[0,1,2].map(()=>{let y=_8("#e2d3b0",0.01,10);return h.add(y),y})),k0=[-1,1].map(()=>[0,1,2,3].map(()=>{let y=_8("#e2d3b0",0.0125,16);return h.add(y),y}));for(let y=0;y<30;y++){let w=Math.PI*(0.62+0.76*y/29),g=W0.at(Math.sin(w),-0.02+0.08*Math.sin(y*2.3),Math.cos(w),0.004),o=b(Math.sin(w),0,Math.cos(w)),Y0=_8(y%3?"#e2d3b0":"#c8b48a",0.0125,10);Y0.lay([g.clone().add(b(0,0.075,0)),g.clone().addScaledVector(o,0.03),g.clone().addScaledVector(o,0.03).add(b(0,-0.07-a0()*0.04,0)),g.clone().addScaledVector(o,0.045).add(b(0,-0.12-a0()*0.03,0))]),h.add(Y0)}let G0=W0.at(0,-0.44,0.95,-0.004),q0=xJ(0.045,g0("#240e0c",0.8),G0.x,G0.y,G0.z-0.008,h,1.15,0.1,0.5),b0=_8("#8d5c33",0.012,16);h.add(b0);let x0=q6("#59633a",1,2.4),c0=[-1,1].map((y)=>{let w=V7(x0,(Y0)=>0.086-0.016*Y0,24,18);Z.add(w),xJ(0.093,x0,y*0.305,1.235,0,Z,1,0.95,1);let g=nY(Z,Q0,y,1.25),o=A0(new WJ(0.056,0.024,12,26),q6("#454e2c",2.8,0.5),0,0.014,0,g);return o.rotation.x=Math.PI/2,{l:w,h:g,s:y,p:b(y*0.48,0.86,0.1)}}),$0=qJ("weave","#6e5f50",0.9,1.6),Z8=[-1,1].map((y)=>{let w=V7($0,(Y0)=>0.128-0.028*Y0,22,20);Q.add(w);let g=OU(Q,qJ("felt","#4a2a1a",0.6,0.6,{roughness:0.42,clearcoat:0.3}),g0("#1f1613",0.8),"#cdb27c",1.22),o=A0(new WJ(0.1,0.022,10,30),$0,0,0.17,-0.012,g);return o.rotation.x=Math.PI/2,{l:w,f:g}}),_0={g:Q,b:Z,head:h,fill:1,tilt:b(),tv:b(),pour:0,sq:0,sqv:0,blink:3,talk:0,talking:!1},s=b(),I0=0.8,a=0,E0=0;return _0.update=(y,w,g,o)=>{let Y0=y.vel.clone().sub(s).divideScalar(Math.max(w,0.008));s.copy(y.vel),Y0.applyAxisAngle(dY,-Q.rotation.y).clampLength(0,40),_0.tv.x+=(-_0.tilt.x*95-_0.tv.x*3.2-Y0.x*2.6)*w,_0.tv.z+=(-_0.tilt.z*95-_0.tv.z*3.2-Y0.z*2.6)*w,_0.tilt.x=W8(_0.tilt.x+_0.tv.x*w,-0.6,0.6),_0.tilt.z=W8(_0.tilt.z+_0.tv.z*w,-0.6,0.6);let N0=Math.hypot(y.vel.x,y.vel.z),L0=W8(N0/2.6,0,1),T0=!y.grounded,T=_0.pour,J8=o||b();_0.phase=(_0.phase||0)+w*N0*2.5;let l0=_0.phase;_0.sqv+=(-_0.sq*200-_0.sqv*14)*w,_0.sq+=_0.sqv*w,Z.position.set(0,-Math.abs(Math.cos(l0))*0.028*L0+W8(_0.sq*0.5,-0.16,0.1)+T*0.05+Math.sin(g*1.7)*0.005,-T*0.1),Z.rotation.set(T*0.8-L0*0.05,Math.sin(l0)*0.09*L0,Math.sin(l0)*0.075*L0);let F8=W8(_0.sq*0.18,-0.1,0.1);Z.scale.set(1-F8*0.4,1+F8,1-F8*0.4),H.uN.value.set(-_0.tilt.x,1,-_0.tilt.z-Math.sin(T*0.8)).applyAxisAngle(b(0,0,1),-Z.rotation.z).normalize(),H.uL.value=e0(0.72,1.21,_0.fill)+Math.sin(g*2)*0.004;let M0=m8(T,0.05,0.55),G8=Math.sin(Q.rotation.y)<0?1:-1;if(h.position.set(e0(0,0.5*G8,M0),e0(1.705,1.8,M0)+Math.sin(M0*Math.PI)*0.12,e0(0,-0.02,M0)),h.rotation.set(-M0*Z.rotation.x*0.9+(1-M0)*(-J8.y*0.3-_0.talk*0.06+Math.sin(g*0.9)*0.012),e0(W8(J8.x,-1,1)*0.7,0.55*G8,M0),Math.sin(l0)*-0.05*L0+M0*0.12+(_0.talking?Math.sin(g*2.6)*0.035:0)),c0.forEach((R,v)=>{let i=R.s,r=Math.sin(l0+(v?0:Math.PI)),H0=i===G8,R0=M0>0.05?H0?b(i*0.5,1.5,0):b(i*0.44,1.05,0.3):T0?b(i*0.66,1.45,0.1):_0.talking&&L0<0.3?qU(i,g*0.8+v*2,_0.talk).multiply(b(1.35,1,1.5)):b(i*(0.475-0.02*L0),0.84+Math.abs(r)*0.06*L0,0.09+r*0.28*L0);R.p.lerp(R0,1-Math.exp(-w*12)),R.l.lay(b(i*0.315,1.235,0),R.p,0.56,b(i*0.8,-0.1,-0.6).normalize()),R.h.position.copy(R.p);let n=m8(R.p.y,0.98,1.25);R.h.rotation.set(M0>0.05&&H0?Math.PI*0.96:-r*0.5*L0-n*1,0,M0>0.05&&H0?-0.2*i*-1:i*(0.2+n*0.45+(T0?1.1:0))),R.h.curl(M0>0.05?0.12:_0.talking?0.15:0.34,_0.talking||T0||M0>0.05?1:0)}),Z.updateMatrix(),Z8.forEach((R,v)=>{let i=v?1:-1,r=l0+v*Math.PI,H0=R.f;if(T0)H0.position.set(i*0.2,0.08,v?0.16:-0.16),H0.rotation.set(0.45,i*0.12,0);else H0.position.set(i*0.185,Math.max(0,Math.sin(r))*0.15*L0,Math.cos(r)*0.24*L0),H0.rotation.set(-Math.cos(r)*0.3*L0,i*0.24,0);R.l.lay(b(i*0.185,0.665,0).applyMatrix4(Z.matrix),b(0,0.15,-0.012).applyEuler(H0.rotation).add(H0.position),0.53,b(i*0.1,0,1).normalize())}),_0.blink-=w,_0.blink<0)_0.blink=1.8+a0()*3.6;let r0=_0.blink<0.1,x=_0.fill<0.5,z0=r0||T>0.25?0:T0?1.12:x?0.62:0.86;I0=e0(I0,z0,0.35),a=e0(a,T>0.2||x?1:0,0.1),O0.forEach((R)=>{R.set(I0,-a*0.7),R.look(W8(J8.x*0.9,-1,1),W8(J8.y,-1,1))}),w0.forEach((R,v)=>{let i=v?1:-1;R.forEach((r,H0)=>{let R0=(I0-0.7)*0.05+_0.talk*0.03;r.lay([W0.at(i*0.14,0.46+a*0.13+R0+H0*0.05,0.9,0.012),W0.at(i*0.34,0.53+R0+H0*0.05,0.85,0.022),W0.at(i*0.58,0.42-a*0.1+H0*0.03,0.74,0.016+0.008*H0)],(n)=>0.0135*(1-0.35*n))})}),E0=e0(E0,_0.talk,0.45);let _=W8(E0*1.5+(T0?0.4:0),0,1);k0.forEach((R,v)=>{let i=v?1:-1;R.forEach((r,H0)=>{let R0=_*0.012;r.lay([W0.at(i*0.03,-0.22-H0*0.03,0.97,0.012),W0.at(i*0.2,-0.24-H0*0.05,0.95,0.026+0.004*H0).add(b(0,R0,0)),W0.at(i*0.44,-0.34-H0*0.055,0.86,0.026).add(b(0,-R0*0.5,0)),W0.at(i*0.62,-0.32-H0*0.075,0.74,0.034).add(b(i*0.015,0.012-H0*0.004-R0*0.6,0))],(n)=>0.0155*(1-0.5*n*n))})}),q0.scale.y=0.06+_*0.72,q0.position.y=G0.y-0.012-_*0.022,b0.lay([W0.at(-0.2,-0.47,0.92,0).add(b(0,-_*0.012,0)),b(0,G0.y-0.028-_*0.062,G0.z+0.01),W0.at(0.2,-0.47,0.92,0).add(b(0,-_*0.012,0))]),N.forEach((R)=>{let v=e0(0.72,1.21,_0.fill)-0.04;R.s[2]=(R.s[2]+w*R.s[3])%1;let i=0.68+R.s[2]*Math.max(0.02,v-0.68),r=Math.sqrt(Math.max(0,0.128-(i-1)**2))*0.85*(0.3+R.s[1]);R.position.set(Math.sin(R.s[0]+g*0.6)*r,i,Math.cos(R.s[0]+g*0.6)*r),R.visible=_0.fill>0.05})},_0.spout=()=>Z.localToWorld(b(0,1.56,0.03)),_0}function LU(J){let Q=b8(J),Z=b8(Q),$=g0("#8f1518",0.16,{clearcoat:1,clearcoatRoughness:0.05}),K=g0("#4d0b10",0.25,{clearcoat:0.8}),Y=g0("#a87e38",0.4,{metalness:1}),W=g0("#eadfc6",0.35,{clearcoat:0.5}),X=(s)=>0.42-0.17*m8(s,0,0.42)+0.06*m8(s,0.55,1)-0.05*m8(s,1,1.28),H=(s)=>0.36-0.17*m8(s,0,0.45)+0.05*m8(s,0.6,1),U=(s,I0)=>{let a=Math.cos(s),E0=Math.sin(s);return[Math.sign(E0)*Math.pow(Math.abs(E0),2/I0),Math.sign(a)*Math.pow(Math.abs(a),2/I0)]},G=(s,I0,a=b())=>{let[E0,y]=U(s,3);a.set(E0*X(I0),I0,y*H(I0)+0.05*(1-I0));let w=b(a.x,0,a.z),g=(Y0,N0,L0,T0,T)=>T*Math.exp(-((((s>Math.PI?s-iJ:s)-Y0)/L0)**2)-((I0-N0)/T0)**2),o=g(0,0.93,0.2,0.06,0.052)+g(0,0.99,0.14,0.05,0.02)+g(0.44,1.115,0.32,0.04,0.026)+g(-0.44,1.115,0.32,0.04,0.026)-g(0.42,1.02,0.24,0.055,0.032)-g(-0.42,1.02,0.24,0.055,0.032)+g(0.62,0.9,0.26,0.07,0.022)+g(-0.62,0.9,0.26,0.07,0.022);return w.normalize(),a.addScaledVector(w,o)},E=140,N=110,F=new JJ(1,1,140,110),D=F.attributes.position,L=b();for(let s=0;s<=110;s++)for(let I0=0;I0<=140;I0++){let a=(1-s/110)*1.26,E0=I0/140*iJ-Math.PI;G(E0<0?E0+iJ:E0,a,L);let y=m8(a,1.17,1.262);D.setXYZ(s*141+I0,L.x*(1-y*y*0.45),a,L.z*(1-y*y*0.45))}F.computeVertexNormals(),A0(F,$,0,0.1,0,Z).material.side=o8;let O=A0(new d8(0.16,0.19,0.06,40),K,0,1.36,0,Z);O.scale.z=0.8;let q=A0(new WJ(0.33,0.04,12,48),K,0,0.115,0.02,Z);q.rotation.x=Math.PI/2,q.scale.set(1.18,1,1),[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([s,I0])=>xJ(0.06,Y,s*0.28,0.05,I0*0.22+0.03,Z,1,0.8,1));let V=b8(Z,0,0.5,0.315);V.rotation.x=-0.33;let I=A0(new d8(0.215,0.225,0.03,56),W,0,0,0,V);I.rotation.x=Math.PI/2;let C=sJ(512,512,(s,I0)=>{s.fillStyle="#eadfc6",s.fillRect(0,0,I0,I0),s.fillStyle="#2a1a18",s.font="700 46px Georgia,serif",s.textAlign="center",s.textBaseline="middle";for(let a=0;a<10;a++){let E0=0.55+a*0.5;s.fillText(String((a+1)%10),I0/2+Math.cos(-E0+1.2)*178,I0/2+Math.sin(-E0+1.2)*178)}}),A=A0(new EQ(0.21,48),g0("#fff",0.4,{map:C}),0,0,0.017,V),P=new cJ;P.absarc(0,0,0.205,0,iJ);for(let s=0;s<10;s++){let I0=0.55+s*0.5,a=new b6;a.absarc(Math.cos(-I0+1.2)*0.146,-Math.sin(-I0+1.2)*0.146,0.03,0,iJ,!0),P.holes.push(a)}let M=b8(V,0,0,0.022);A0(new D6(P,{depth:0.014,bevelEnabled:!0,bevelSize:0.004,bevelThickness:0.004,bevelSegments:2,curveSegments:40}),Y,0,0,0,M);let B=A0(new d8(0.075,0.08,0.03,36),$,0,0,0.024,M);B.rotation.x=Math.PI/2;let S=A0(new EJ(0.05,0.012,0.03),Y,0.185,-0.1,0.045,V);S.rotation.z=-0.5;let f=b8(Z,0,0.1,0),j=(s,I0,a=0)=>{let E0=G(s<0?s+iJ:s,I0),y=b(E0.x,0,E0.z).normalize();return E0.addScaledVector(y,a)},l=g0("#2f6f78",0.3,{clearcoat:0.8}),h=[-1,1].map((s)=>cY(f,j(s*0.42,1.02,0.004),0.05,l,s,0));h.forEach((s,I0)=>{for(let a=0;a<5;a++){let E0=(a-2)*0.42,y=_8("#120b0c",0.0055,8);y.lay([b(Math.sin(E0)*0.064,0.004,Math.cos(E0)*0.064),b(Math.sin(E0)*0.064*1.35,0.012,Math.cos(E0)*0.064*1.35),b(Math.sin(E0)*0.064*1.62,0.045,Math.cos(E0)*0.064*1.55)]),s.up.add(y)}});let d=b8(f);[-1,1].forEach((s)=>{let I0=j(s*0.42,1.02,0.075),a=_8("#c79a4a",0.0095,60);a.material=Y;let E0=[];for(let y=0;y<=20;y++){let w=y/20*iJ,g=Math.cos(w),o=Math.sin(w);E0.push(b(I0.x+g*0.092+(o>0&&g*s>0?s*0.04*o*g*s:0),I0.y+o*0.068+(o>0&&g*s>0?0.045*o*Math.abs(g):0),I0.z-Math.abs(I0.x+g*0.09)*0.2+0.045))}a.lay(E0),d.add(a)});let Z0=_8("#c79a4a",0.009,12);Z0.material=Y,Z0.lay([b(-0.045,1.03,0.302),b(0,1.05,0.315),b(0.045,1.03,0.302)]),d.add(Z0);let U0=[-1,1].map(()=>{let s=_8("#2a0d10",0.012,16);return f.add(s),s}),c=j(0,0.8,0.004),W0=xJ(0.06,g0("#1c0608",0.7),c.x,c.y,c.z-0.012,f,1.1,0.2,0.45),Q0=A0(new EJ(0.07,0.018,0.012),g0("#fbf4e4",0.3),c.x,c.y+0.012,c.z+0.01,f),O0=g0("#d8323c",0.18,{clearcoat:1}),w0=_8("#d8323c",0.017,24),k0=_8("#d8323c",0.021,24);w0.material=k0.material=O0,f.add(w0,k0),xJ(0.0125,g0("#1c0608",0.4),j(0.26,0.875,0.002).x,0.875,j(0.26,0.875,0.002).z,f);let G0=b8(Z,0,1.47,0),q0=V7($,(s)=>0.062+0.016*Math.pow(Math.abs(s*2-1),2),40,22);G0.add(q0),q0.lay(b(-0.44,-0.02,0),b(0.44,-0.02,0),1.02,b(0,1,0)),[-1,1].forEach((s)=>{let I0=b8(G0,s*0.46,-0.085,0);I0.rotation.z=s*0.22,A0(new d8(0.085,0.135,0.13,36),$,0,0,0,I0),A0(new d8(0.138,0.132,0.035,36),K,0,-0.075,0,I0);for(let a=0;a<3;a++)xJ(0.02-0.002*a,g0("#f4ead8",0.15,{clearcoat:1,sheen:1}),0,-0.115-a*0.038,0,I0)}),[-1,1].forEach((s)=>{let I0=A0(new d8(0.022,0.028,0.12,16),Y,s*0.12,1.415,0,Z);I0.rotation.z=-s*0.25});let b0=g0("#1d1517",0.42,{clearcoat:0.4}),x0=qJ("felt","#efe6d4",0.6,0.6,{roughness:0.7}),c0=[-1,1].map((s)=>{let I0=_8("#1d1517",0.017,230);I0.material=b0,Z.add(I0);let a=nY(Z,x0,s,1.45),E0=A0(new d8(0.056,0.045,0.15,26,1,!0),x0,0,0.065,0,a);return A0(new WJ(0.057,0.01,8,28),x0,0,0.14,0,a).rotation.x=Math.PI/2,{c:I0,h:a,s,p:b(s*0.5,0.6,0.15)}}),$0={g:Q,b:Z,talk:0,talking:!1,on:!1,y:0,vy:0,sq:0,sqv:0,blink:2,spin:0,ring:0,look:b()},Z8=0.7,_0=0;return Q.visible=!1,$0.enter=(s,I0)=>{$0.home=s.clone(),$0.yaw=I0,$0.on=!0,Q.visible=!0,$0.y=7,$0.vy=0,$0.ring=0},$0.leave=()=>{if($0.on)$0.on=!1,$0.vy=9},$0.update=(s,I0)=>{if(!Q.visible)return!1;let a=!1;if($0.on){if($0.y>0||$0.vy>0){if($0.vy-=26*s,$0.y+=$0.vy*s,$0.y<=0){if($0.y=0,$0.vy<-3)$0.sqv=$0.vy*0.55,$0.ring=1,a=!0;$0.vy=0}}}else if($0.y+=$0.vy*s,$0.vy+=14*s,$0.y>12)Q.visible=!1;$0.sqv+=(-$0.sq*190-$0.sqv*11)*s,$0.sq+=$0.sqv*s,$0.ring=Math.max(0,$0.ring-s*0.9);let E0=W8(1+$0.sq,0.6,1.3),y=$0.talk;if(Q.position.copy($0.home).add(b(0,$0.y,0)),Q.rotation.y=$0.yaw+$0.look.x*0.35,Z.scale.set(1/Math.sqrt(E0),E0*(1+y*0.025),1/Math.sqrt(E0)),Z.rotation.set(Math.sin(I0*1.3)*0.012-y*0.04,$0.talking?Math.sin(I0*1.7)*0.13:Math.sin(I0*0.7)*0.04,$0.talking?Math.sin(I0*2.4)*0.055:Math.sin(I0*0.9)*0.015),G0.position.y=1.47+$0.ring*0.1*Math.abs(Math.sin(I0*46))+Math.max(0,$0.sq)*0.3+y*0.035,G0.rotation.z=$0.ring*Math.sin(I0*52)*0.07+($0.talking?Math.sin(I0*2.1)*0.03:0),$0.spin=Math.max(0,$0.spin-s),M.rotation.z=$0.spin>1?-(2-Math.min(2,$0.spin))*4.2:-$0.spin*4.2,c0.forEach((N0,L0)=>{let T0=N0.s,T=$0.talking||$0.y>0.5,J8=$0.y>0.5?b(T0*0.75,1.35,0.1):T?b(T0*(0.52+0.12*Math.sin(I0*1.9+L0*2)),0.98+0.22*Math.sin(I0*2.3+L0*2.4)+y*0.1,0.34+0.1*Math.sin(I0*1.6+L0)):b(T0*0.4,0.66,0.24);N0.p.lerp(J8,1-Math.exp(-s*7)),N0.h.position.copy(N0.p),N0.h.rotation.set(T?-1.9+0.4*Math.sin(I0*2.2+L0):-0.5,T0*(T?0.4:0),T0*(T?0.5:-0.9));let l0=b(T0*0.29,0.8,0.02),F8=b(0,0.19,0).applyEuler(N0.h.rotation).add(N0.p),M0=l0.clone().lerp(F8,0.5).add(b(T0*0.16,-0.16,-0.06)),G8=new X9(l0,M0,F8),r0=[];for(let x=0;x<=150;x++){let z0=x/150,_=G8.getPoint(z0),R=G8.getTangent(z0),v=b(0,0,1).cross(R).normalize(),i=R.clone().cross(v),r=0.04*Math.min(1,z0*9,(1-z0)*9),H0=z0*iJ*17;r0.push(_.addScaledVector(v,Math.cos(H0)*r).addScaledVector(i,Math.sin(H0)*r))}N0.c.lay(r0),N0.h.curl(T?0.12+0.15*Math.sin(I0*3+L0):0.4,T?1:0.2)}),$0.blink-=s,$0.blink<0)$0.blink=2+a0()*3;let w=$0.blink<0.13;Z8=e0(Z8,w?0:$0.y>0.5?1.1:0.66+y*0.35,0.3),h.forEach((N0)=>{N0.set(Z8,0.18),N0.look($0.look.x,$0.look.y)}),U0.forEach((N0,L0)=>{let T0=L0?1:-1,T=y*0.035+(L0?0.018:0);N0.lay([j(T0*0.2,1.125+T*0.4,0.012),j(T0*0.44,1.165+T,0.016),j(T0*0.74,1.12+T*0.5,0.01)],(J8)=>0.0125*(1-0.5*J8))}),_0=e0(_0,y,0.5);let g=W8(_0*1.45,0,1),o=0.074-g*0.016;W0.scale.set(1.05-0.2*g,0.1+g*0.85,0.45),W0.position.y=c.y-g*0.02,Q0.visible=g>0.15;let Y0=c.z+0.014;return w0.lay([b(-o,c.y+0.004,Y0-0.022),b(-o*0.45,c.y+0.024,Y0),b(0,c.y+0.013,Y0+0.006),b(o*0.45,c.y+0.024,Y0),b(o,c.y+0.004,Y0-0.022)],(N0)=>0.0165*Math.sin(Math.PI*(0.12+0.76*N0))),k0.lay([b(-o,c.y+0.002,Y0-0.022),b(-o*0.5,c.y-0.018-g*0.052,Y0),b(0,c.y-0.026-g*0.068,Y0+0.005),b(o*0.5,c.y-0.018-g*0.052,Y0),b(o,c.y+0.002,Y0-0.022)],(N0)=>0.0215*Math.sin(Math.PI*(0.1+0.8*N0))),a},$0}var d0,E9,G9,MJ={},CQ=null,IU=null,Y$,VQ="title";var n8=()=>d0.currentTime,z8=Math.random,TO=Math.PI*2,ZJ=(J,...Q)=>{let Z=d0.createGain();return Z.gain.value=J,Q.forEach(($)=>Z.connect($)),Z},PQ=(J,Q,Z=1)=>{let $=Math.floor(d0.sampleRate*J),K=d0.createBuffer(Z,$,d0.sampleRate);for(let Y=0;Y<Z;Y++)Q(K.getChannelData(Y),$,Y);return K},wO={},kQ=(J,Q)=>wO[J]??=Q();function X$(){if(d0){if(d0.state!=="running")d0.resume();return}d0=new AudioContext;let J=d0.createDynamicsCompressor();J.threshold.value=-7,J.ratio.value=8,J.attack.value=0.003,J.release.value=0.18,J.connect(d0.destination),Y$=d0.createAnalyser(),Y$.fftSize=2048,J.connect(Y$),E9=ZJ(0.7,J),G9=d0.createConvolver(),G9.buffer=PQ(1.5,(Q,Z,$)=>{let K=0;for(let Y=0;Y<Z;Y++){let W=Y/d0.sampleRate,X=Math.exp(-W*5.2);K+=(z8()*2-1-K)*(0.62*Math.exp(-W*2.6)+0.06),Q[Y]=K*X*0.55}[[0.011,0.6],[0.017,-0.45],[0.026,0.38],[0.037,-0.3],[0.052,0.2]].forEach(([Y,W],X)=>Q[Math.floor((Y+$*0.0023*(X+1))*d0.sampleRate)]+=W)},2),G9.connect(ZJ(0.55,E9)),MJ.sfx=ZJ(0.8,E9,ZJ(0.42,G9)),MJ.voice=ZJ(1,E9,ZJ(0.12,G9)),MJ.music=ZJ(0.62,E9,ZJ(0.4,G9)),MJ.meow=ZJ(1,E9,ZJ(0.5,G9)),fO(),lO(),zU()}var aY=()=>({A:d0,tap:Y$,master:E9,get stage(){return VQ}});function XJ(J,{t:Q=n8(),v:Z=1,rate:$=1,pan:K=0,to:Y=MJ.sfx,f:W=0,type:X="lowpass"}={}){let H=d0.createBufferSource();H.buffer=J,H.playbackRate.value=$;let U=ZJ(Z,...[].concat(Y));if(K){let G=d0.createStereoPanner();G.pan.value=Math.max(-1,Math.min(1,K)),G.connect(U),U=G}if(W){let G=d0.createBiquadFilter();G.type=X,G.frequency.value=W,G.connect(U),U=G}return H.connect(U),H.start(Math.max(Q,n8())),H}var w7=(J,Q=0.5,Z=1)=>kQ(`s${J},${Q},${Z}`,()=>{let $=440*2**((J-69)/12);return PQ(Math.min(2.6,Z*(1.3+30/$)),(K,Y)=>{let W=d0.sampleRate/$-0.5,X=Math.floor(W),H=W-X,U=new Float32Array(X+2),G=0;for(let O=0;O<X;O++)G+=(z8()*2-1-G)*(1-Q),U[O]=G;let E=Math.floor(X*0.18);for(let O=X-1;O>=E;O--)U[O]-=U[O-E]*0.8;let N=0,F=0,D=Math.pow(0.001,1/($*Z*(0.7+20/$)));for(let O=0;O<Y;O++){let q=U[N],V=U[(N+1)%X],I=q*(1-H)+V*H;K[O]=I,U[N]=(I*0.5+F*0.5)*D,F=I,N=(N+1)%X}let L=0;for(let O=0;O<Y;O++)L=Math.max(L,Math.abs(K[O]));for(let O=0;O<Y;O++)K[O]*=0.8/L*Math.min(1,(Y-O)/800)})}),l9=(J,Q,Z,$=0.2,K=1.5)=>kQ("k"+J,()=>PQ(K,(Y,W)=>{Z.forEach(([H,U,G])=>{let E=TO*Q*H/d0.sampleRate,N=z8()*0.4;for(let F=0;F<W;F++){let D=F/d0.sampleRate;Y[F]+=Math.sin(E*F+N)*U*Math.exp(-D/G*4.6)}});for(let H=0;H<W;H++){let U=H/d0.sampleRate;Y[H]+=(z8()*2-1)*$*Math.exp(-U*420)}let X=0;for(let H=0;H<W;H++)X=Math.max(X,Math.abs(Y[H]));for(let H=0;H<W;H++)Y[H]*=0.8/X*Math.min(1,(W-H)/600)})),SO=[[1,1,0.5],[2.32,0.6,0.34],[4.25,0.35,0.22],[6.63,0.2,0.12],[9.4,0.1,0.07]],sY=[[1,1,1.3],[2.76,0.7,0.9],[5.4,0.45,0.5],[8.93,0.25,0.28],[13.3,0.1,0.12]],jO=[[1,1,0.09],[2.57,0.5,0.05],[4.9,0.25,0.03]],vO=[[0.5,0.25,1.2],[1,1,1.1],[1.19,0.55,0.9],[1.56,0.35,0.7],[2,0.6,0.6],[2.74,0.35,0.4],[3.76,0.2,0.25]],T7=(J)=>l9("g"+J,440*2**((J-69)/12),[[1,1,1.4],[2.76,0.3,0.5],[5.4,0.12,0.2]],0.05,1.6),N9=(J)=>l9("w"+J,J,jO,0.3,0.25),yO=()=>kQ("hiss",()=>PQ(2,(J,Q)=>{for(let Z=0;Z<Q;Z++)J[Z]=z8()*2-1}));function BJ(J,Q,Z,$,K,Y=0.8,W="bandpass",X=0.02,H=0,U=MJ.sfx){let G=d0.createBufferSource();G.buffer=yO(),G.loop=!0;let E=d0.createBiquadFilter(),N=ZJ(0,...[].concat(U)),F=d0.createStereoPanner();F.pan.value=H,E.type=W,E.Q.value=Y,E.frequency.setValueAtTime($,J),E.frequency.exponentialRampToValueAtTime(K,J+Q),N.gain.setValueAtTime(0,J),N.gain.linearRampToValueAtTime(Z,J+X),N.gain.exponentialRampToValueAtTime(0.0008,J+Q),G.connect(E).connect(F).connect(N),G.start(J,z8()),G.stop(J+Q+0.02)}function d6(J,Q,Z,$,K,Y=0.004,W="sine",X=MJ.sfx){let H=d0.createOscillator(),U=ZJ(0,...[].concat(X));H.type=W,H.frequency.setValueAtTime($,J),H.frequency.exponentialRampToValueAtTime(K,J+Q),U.gain.setValueAtTime(0,J),U.gain.linearRampToValueAtTime(Z,J+Y),U.gain.exponentialRampToValueAtTime(0.0006,J+Q),H.connect(U),H.start(J),H.stop(J+Q+0.02)}var zQ=(J,Q,Z)=>d6(J,0.035+z8()*0.06,Q,Z,Z*(1.5+z8()*0.7),0.003),h8={step(J,Q,Z=0){if(!d0)return;let $=n8();if(Q){BJ($,0.2,0.32,300,1100+z8()*500,2.4,"bandpass",0.015,Z),d6($,0.12,0.2,140,70);for(let K=0;K<3;K++)zQ($+0.05+z8()*0.12,0.05,500+z8()*600);return}if(J){if(d6($,0.09,0.26,105+z8()*14,58),BJ($,0.05,0.1,1500,700,0.7,"bandpass",0.003,Z),z8()<0.4)zQ($+0.05,0.05,330+z8()*140);if(z8()<0.3)XJ(l9("gs",1240,SO,0.05,0.6),{v:0.022,rate:0.95+z8()*0.1,pan:Z})}else d6($,0.06,0.1,150+z8()*30,80),BJ($,0.085,0.085,900+z8()*500,420,0.6,"bandpass",0.008,Z)},pluck(){if(!d0)return;let J=n8();BJ(J,0.17,0.12,700,4200,2,"bandpass",0.05),XJ(l9("ring",1760,sY,0.2,1.6),{t:J+0.15,v:0.2,rate:0.97+z8()*0.06}),XJ(l9("ring",1760,sY,0.2,1.6),{t:J+0.21,v:0.08,rate:1.19}),XJ(w7(57,0.55),{t:J+0.16,v:0.35})},pour(){if(!d0)return;let J=n8();d6(J+0.1,0.06,0.5,260,900,0.002),BJ(J+0.1,0.05,0.25,1600,900,0.8),XJ(N9(620),{t:J+0.1,v:0.16});for(let Q=0;Q<54;Q++){let Z=Q/54;zQ(J+0.18+Z*1.05+z8()*0.03,0.035+z8()*0.05,300+Z*620+z8()*380)}BJ(J+0.2,1.05,0.05,900,2200,0.8,"bandpass",0.2)},thwump(){if(!d0)return;let J=n8();d6(J,0.55,0.95,115,32,0.006),BJ(J,0.42,0.55,420,90,0.6,"lowpass",0.008),BJ(J+0.03,0.5,0.13,1500,500,0.6);for(let Q=0;Q<7;Q++)zQ(J+0.08+z8()*0.35,0.05,300+z8()*500)},boing(){if(!d0)return;let J=n8(),Q=d0.createOscillator(),Z=ZJ(0,MJ.sfx),$=d0.createBiquadFilter();Q.type="sawtooth",Q.frequency.setValueAtTime(46,J),Q.frequency.exponentialRampToValueAtTime(150,J+0.85),$.type="bandpass",$.Q.value=3,$.frequency.setValueAtTime(420,J),$.frequency.exponentialRampToValueAtTime(1300,J+0.85),Z.gain.setValueAtTime(0.9,J),Z.gain.exponentialRampToValueAtTime(0.001,J+0.9),Q.connect($).connect(Z),Q.start(J),Q.stop(J+0.95),XJ(N9(210),{t:J,v:0.7}),BJ(J,0.6,0.12,500,2600,0.9,"bandpass",0.1)},jump(J){if(!d0)return;let Q=n8();if(BJ(Q,0.16,0.1,500,1700,1,"bandpass",0.03),d6(Q,0.12,0.08,J?150:260,J?260:480),J)for(let Z=0;Z<4;Z++)zQ(Q+0.04+Z*0.03,0.05,380+z8()*200)},cloth(){if(!d0)return;let J=n8();for(let Q=0;Q<4;Q++)BJ(J+Q*0.26+z8()*0.05,0.42,0.2-0.02*Q,500+z8()*300,2000+z8()*900,0.7,"bandpass",0.16,(z8()-0.5)*0.8);BJ(J,1.4,0.16,130,240,0.7,"lowpass",0.3)},ta(){if(!d0)return;let J=n8();[62,66,69,74,78,81].forEach((Q,Z)=>{XJ(w7(Q,0.35),{t:J+Z*0.075,v:0.35}),XJ(T7(Q+12),{t:J+Z*0.075+0.02,v:0.13})}),[50,57,62,66].forEach((Q)=>XJ(w7(Q,0.45,1.5),{t:J+0.52,v:0.35})),XJ(T7(98),{t:J+0.52,v:0.1})},swap(){if(!d0)return;let J=n8();XJ(N9(740),{t:J,v:0.16}),XJ(N9(990),{t:J+0.055,v:0.13})},send(){if(!d0)return;let J=n8();BJ(J,0.35,0.14,700,4800,1.2,"bandpass",0.12),XJ(T7(86),{t:J+0.16,v:0.12}),XJ(T7(93),{t:J+0.24,v:0.1})},bell(J=1.1){if(!d0)return;let Q=n8();for(let Z=0;Z<J*23;Z++)XJ(l9("b"+(Z&1),Z&1?1480:1245,vO,0.35,1.4),{t:Q+Z/23+z8()*0.003,v:0.085*(Z<3?0.6:1),pan:-0.05})},dial(){if(!d0)return;let J=n8();for(let Q=0;Q<8;Q++)XJ(N9(1500),{t:J+Q*0.04,v:0.1});for(let Q=0;Q<10;Q++)XJ(N9(1150),{t:J+0.5+Q*0.088,v:0.09}),BJ(J+0.5+Q*0.088,0.05,0.03,2400,1800,2)},drop(){if(!d0)return;let J=n8();BJ(J,0.4,0.12,2600,600,1.5,"bandpass",0.04),[0,0.42,0.6,0.71].forEach((Q,Z)=>XJ(l9("ring",1760,sY,0.2,1.6),{t:J+0.12+Q,v:[0.1,0.24,0.13,0.07][Z],rate:0.92+Z*0.02}))},drip(){if(!d0)return;d6(n8(),0.05,0.06,700+z8()*500,1600+z8()*600)}};function fO(){let J=d0.createBufferSource();J.buffer=PQ(6,($,K)=>{let Y=0,W=0;for(let X=0;X<K;X++)Y+=(z8()*2-1-Y)*0.012,W+=(Y-W)*0.2,$[X]=W*6;for(let X=0,H=24000;X<H;X++){let U=X/H;$[K-H+X]=$[K-H+X]*Math.sqrt(1-U)+$[X]*Math.sqrt(U)}},2),J.loop=!0,J.loopStart=24000/d0.sampleRate,J.loopEnd=6;let Q=d0.createBiquadFilter();Q.type="highpass",Q.frequency.value=110,J.connect(Q).connect(ZJ(0.09,E9)),J.start();let Z=0;setInterval(()=>{if(d0.state==="running")XJ(N9(Z++&1?1900:2350),{v:0.03,pan:0.7,to:[ZJ(0.5,MJ.sfx),ZJ(0.8,G9)],f:3200})},1000)}var AQ={},W$={},bO=["g01","w01","w02","w03","g02","g03"],iY;function _U(J){let Q=(Z)=>W$[Z]??=fetch(`voice/${Z}.mp3`).then(($)=>$.ok?$.arrayBuffer():Promise.reject($.status)).catch(()=>{delete W$[Z]});return iY=Promise.all(bO.map(Q)),iY.then(()=>{if(J.forEach(Q),d0)zU()}),iY}function zU(){for(let J in W$)AQ[J]??=W$[J].then((Q)=>d0.decodeAudioData(Q)).then((Q)=>{return AQ[J].b=Q,Q}).catch(()=>{delete AQ[J]})}for(let J of["pointerdown","keydown"])addEventListener(J,()=>{if(d0&&d0.state==="suspended")d0.resume()});var CU=()=>kQ("an",()=>{let J=d0.createAnalyser();return J.fftSize=1024,J}),oY=new Float32Array(1024);function VU(J,Q=0){H$();let Z=AQ[J]?.b;if(!d0||!Z)return 0;let $=d0.createBufferSource(),K=d0.createStereoPanner();K.pan.value=Q*0.55,$.buffer=Z,$.connect(K),K.connect(MJ.voice),K.connect(CU());let Y=MJ.music.gain;return Y.cancelScheduledValues(n8()),Y.setTargetAtTime(0.25,n8(),0.1),$.start(),CQ=$,IU=J,Z.duration}function H$(){if(!CQ)return;try{CQ.stop()}catch{}CQ=null,IU=null}function rY(){if(H$(),d0)MJ.music.gain.setTargetAtTime(0.62,n8(),0.45)}function tY(){if(!CQ)return 0;CU().getFloatTimeDomainData(oY);let J=0;for(let Q=0;Q<1024;Q++)J+=oY[Q]*oY[Q];return Math.min(1,Math.sqrt(J/1024)*4.6)}var hO=0;function AU(J,Q,Z){if(!d0)return;let $=AQ["m"+(1+hO++%3)]?.b;if(!$)return;let K=d0.createBiquadFilter();K.type="lowpass",K.frequency.value=Z?760:9000,K.Q.value=0.8;let Y=d0.createStereoPanner();Y.pan.value=J;let W=d0.createBufferSource();if(W.buffer=$,W.playbackRate.value=1.12+z8()*0.12,W.connect(K).connect(Y).connect(ZJ((Z?1.5:0.95)*Q,MJ.meow)),W.start(),Z)d6(n8()+0.05,0.5,0.1*Q,90,60,0.1)}var xO=[[38,[53,57,62]],[43,[55,58,62]],[45,[55,57,61]],[38,[53,57,62]],[46,[53,58,62]],[41,[53,57,60]],[43,[55,58,64]],[45,[55,57,61]],[38,[53,57,62]],[43,[55,58,62]],[36,[52,55,60]],[41,[53,57,60]],[46,[53,58,62]],[43,[55,58,62]],[45,[55,57,61]],[38,[53,57,62]]],gO=[[0,69,2],[2,74,1],[3,77,2],[5,76,1],[6,74,1],[7,73,1],[8,76,1],[9,74,3],[12,77,2],[14,74,1],[15,72,2],[17,69,1],[18,70,1],[19,67,1],[20,70,1],[21,69,3],[24,69,2],[26,74,1],[27,79,2],[29,77,1],[30,76,1],[31,72,1],[32,76,1],[33,77,3],[36,74,1],[37,77,1],[38,82,1],[39,79,2],[41,77,1],[42,76,1],[43,73,1],[44,69,1],[45,74,3]],BU={title:{box:1},strap:{bass:0.8,chop:0.55,box:0.5},ask:{bass:0.8,chop:0.6,reed:0.5},wait:{bass:0.55,tick:0.5},climb:{bass:1,chop:0.8,lead:0.8,tick:0.6},dig:{bass:1,chop:0.8,lead:0.7,tick:0.7,box:0.5},lap:{bass:0.6,box:0.6},end:{bass:1,chop:0.9,lead:0.8,reed:0.8,tick:0.7,box:0.8},dolores:{bass:0.9,chop:0.5,reed:0.9,brush:1}},PU=(J)=>{VQ=J};function pO(J,Q,Z,$){let K=d0.createOscillator(),Y=ZJ(0,MJ.music),W=d0.createBiquadFilter(),X=d0.createOscillator(),H=ZJ(0,K.frequency);K.setPeriodicWave(kQ("cl",()=>d0.createPeriodicWave(new Float32Array([0,0,0,0,0,0,0,0,0,0]),new Float32Array([0,1,0.05,0.52,0.04,0.3,0.04,0.16,0.02,0.09])))),K.frequency.setValueAtTime(440*2**((Q-69)/12)*0.985,J),K.frequency.linearRampToValueAtTime(440*2**((Q-69)/12),J+0.06),W.type="lowpass",W.frequency.setValueAtTime(700,J),W.frequency.linearRampToValueAtTime(2100,J+0.1),X.frequency.value=5.2,H.gain.setValueAtTime(0,J+0.2),H.gain.linearRampToValueAtTime(4,J+0.5),Y.gain.setValueAtTime(0,J),Y.gain.linearRampToValueAtTime($,J+0.045),Y.gain.setValueAtTime($*0.85,J+Math.max(0.06,Z-0.09)),Y.gain.linearRampToValueAtTime(0,J+Z),K.connect(W).connect(Y),X.connect(H),K.start(J),X.start(J),K.stop(J+Z+0.05),X.stop(J+Z+0.05)}function mO(J,Q,Z,$){Q.forEach((K,Y)=>[-4,5].forEach((W)=>{let X=d0.createOscillator(),H=d0.createBiquadFilter(),U=ZJ(0,MJ.music);X.type="sawtooth",X.frequency.value=440*2**((K-69)/12),X.detune.value=W,H.type="lowpass",H.frequency.value=1150,U.gain.setValueAtTime(0,J),U.gain.linearRampToValueAtTime($,J+0.09),U.gain.linearRampToValueAtTime(0,J+Z),X.connect(H).connect(U),X.start(J),X.stop(J+Z+0.05)}))}function lO(){let J=0,Q=n8()+0.25,Z=0.43478260869565216,$={};setInterval(()=>{if(d0.state!=="running")return;if(Q<n8())Q=n8()+0.05;while(Q<n8()+0.22){let K=J%48,Y=Math.floor(K/3),W=K%3,[X,H]=xO[Y],U=BU[VQ]||BU.strap;for(let F of["bass","chop","lead","reed","tick","box","brush"])$[F]=($[F]??0)+((U[F]||0)-($[F]??0))*0.22;let G=()=>(z8()-0.5)*0.014,E=Q,N=(F,D,L={})=>D>0.02&&XJ(F,{t:E+G()+0.008,v:D,to:MJ.music,...L});if(W===0)N(w7(Y%2&&Y%4!==3?X+(X<42?7:-5):X,0.72,1.3),$.bass*0.62);if(W)H.forEach((F,D)=>N(w7(F,0.55,0.5),$.chop*(0.2-0.02*W),{pan:-0.35+0.12*D}));if(W===0&&$.reed>0.05)mO(E,H,Z*2.7,$.reed*0.02);if(gO.forEach(([F,D,L])=>{if(F===K){if($.lead>0.05)pO(E,D,L*Z*0.94,$.lead*0.1);if($.box>0.05){if(N(T7(D+12),$.box*0.15,{pan:0.3}),L>1&&VQ!=="title")N(T7(D+19),$.box*0.05,{t:E+Z*1.5,pan:0.4})}}}),VQ==="title"&&W===0)N(w7(X+12,0.7,1.6),0.22);if($.tick>0.05&&W)N(N9(W===1?880:1180),$.tick*0.05,{pan:0.4});if($.brush>0.05){if(BJ(E,0.16,$.brush*0.045*(W?1:0.6),5200,3800,0.6,"bandpass",0.02,-0.3,MJ.music),W===2)BJ(E+Z*0.66,0.08,$.brush*0.03,6000,5000,0.6,"bandpass",0.01,-0.3,MJ.music)}J++,Q+=Z}},50)}function kU(J,Q){let Z=null,$=[],K=[],Y=0,W={up:!1,ask:"",stop:"",date:"",say(G){if(G.t==="ask"&&Z)U(G.at==="laptop"?"b":"a")}},X=(G)=>$[G]??=fetch(`tape/${G}.jpg`).then((E)=>E.blob()).then((E)=>createImageBitmap(E)),H=(G)=>{if(G[1]==="p")X(G[2]).then(J.phone);if(G[1]==="s")J.screen(G[2]);if(G[1]==="m")J.meow()};function U(G){if(K.forEach(clearTimeout),clearInterval(Y),K=Z[G].map((E)=>setTimeout(H,E[0],E)),G==="a"){let E=Z.a.filter((F)=>F[1]==="m").map((F)=>F[0]),N=(E.at(-1)-E[0])/(E.length-1);K.push(setTimeout(()=>{Y=setInterval(J.meow,N)},E.at(-1)))}}return fetch("tape/tape.json").then((G)=>G.json()).then((G)=>{Z=G,W.ask=G.ask,W.stop=G.stop,W.date=G.recorded,W.up=!0,X(G.idle.p).then(J.phone),J.screen(G.idle.s),Q.then(()=>G.a.forEach((E)=>E[1]==="p"&&X(E[2])))}),W}var $W=await(await fetch("voice/lines.json")).json(),pU=_U(Object.keys($W)),HJ=(J)=>document.querySelector(J),mU=new URLSearchParams(location.search),s6=document.body.classList,hQ=new xY({canvas:HJ("#c"),powerPreference:"high-performance",antialias:!1});hQ.shadowMap.enabled=!0;hQ.shadowMap.type=V9;hQ.toneMapping=tJ;var o6=new M7,_J=new yJ(32,1,0.3,120);o6.background=new u0("#2b1c30");await document.fonts?.load('16px "JetBrains Mono"').catch(()=>{});var N8=UU(o6),F$=NU(hQ,o6,_J),lU=(J,Q)=>({p:b(J,0,Q),vel:b(),yaw:0.3,grounded:!0,floor:0,hang:null,fly:null}),C0=lU(-5.6,5.4),n0=lU(-3.9,5.9),k8=MU(o6),OJ=RU(o6),RJ=LU(o6);C0.m=k8;n0.m=OJ;C0.r=0.45;n0.r=0.5;var SQ=0.5,U8=C0,y8="strap",$8="title",pJ=0,O9=0,j7=16,jQ=1,i6=null,b7=new Set,S7=A0(new p8,g0("#2fd0c6",0.08,{emissive:"#0d8a8a",emissiveIntensity:0.5,clearcoat:1}),0,0,0,o6);S7.visible=!1;var gJ=null,uU=[...Array(9)].map(()=>{let J=new e8(new WJ(1,0.009,8,96),new GJ({color:new u0(2.6,1.9,1.1),transparent:!0,opacity:0,depthWrite:!1}));return o6.add(J),J.k=9,J}),uO=0,dU=[...Array(40)].map(()=>{let J=A0(new c8(0.09,8,8),g0("#35c9c0",0.05,{emissive:"#0d6e6e",emissiveIntensity:0.5}),0,-9,0,o6);return J.v=b(),J.l=0,J}),dO=0,cU=(J,Q=14)=>{for(let Z=0;Z<Q;Z++){let $=dU[dO++%40];$.position.copy(J),$.v.set((Math.random()-0.5)*7,2+Math.random()*4,(Math.random()-0.5)*7),$.l=0.9}},wQ=0,cO={phone(J){let Q=N8.phoneCanvas.getContext("2d");Q.fillStyle="#0e1220",Q.fillRect(0,0,786,1704),Q.drawImage(J,8,58,770,1626,0,104,786,1600),Q.fillStyle="#fff",Q.font="600 34px -apple-system,system-ui",Q.fillText(new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),70,66),Q.fillStyle="#000",Q.beginPath(),Q.roundRect(273,24,240,64,32),Q.fill(),Q.fillStyle="#fff",Q.fillRect(664,46,46,20),N8.phoneTex.needsUpdate=!0},screen:(J)=>N8.term.draw(J),meow:()=>nU()},xQ=kU(cO,pU),nO=(J)=>xQ.say(J);function nU(){C$=0,yQ=0,d9.meows=(d9.meows||0)+1;let J=N8.lap.p.clone().sub(U8.p),Q=N8.lap.p.clone().project(_J);AU(W8(Q.x,-1,1),W8(1.25-J.length()/34,0.35,1),i6!=="laundry"),wQ=1.6;for(let Z=0;Z<3;Z++){let $=uU[uO++%9];$.k=-Z*0.16,$.position.copy(N8.lap.p)}if(y8==="wait")y8="climb",n6(1500,()=>M6("w06",()=>{RJ.spin=2,h8.dial()},"d07","g05"));else if(O$)O$=0,hJ("d13")}var O$=0,D$=new Set,sO={w:"Wick",g:"Glug",d:"Dolores"},P6=[],A8=null,f7=0,hJ=(...J)=>{for(let Q of J){if(typeof Q==="function"){P6.push(Q);continue}let Z=Q.id||Q;if(D$.has(Z)&&!Q.again)continue;D$.add(Z),P6.push(Z)}},M6=(...J)=>{sU(),P6=[],hJ(...J)};function sU(){if(A8)A8=null,H$(),rY(),HJ("#sub").classList.remove("on")}var vQ=(J)=>J==="w"?C0.p:J==="g"?n0.p:RJ.home||n0.p;function iO(J){f7=A8||P6.length?0:f7+J;while(!A8&&P6.length){let Z=P6.shift();if(typeof Z==="function"){Z();continue}let $=Z[0],K=vQ($).clone().project(_J),Y=VU(Z,W8(K.x,-1,1));A8={id:Z,k:$,t:0,d:Y||1.2+$W[Z].length*0.05};let W=HJ("#sub");W.innerHTML="";let X=document.createElement("i");X.className=$,X.textContent=sO[$]+"  ",W.append(X,$W[Z]),W.classList.add("on")}let Q=A8?tY():0;for(let[Z,$]of[["w",k8],["g",OJ],["d",RJ]]){let K=A8?.k===Z;$.talking=K,$.talk=K?Q:0}if(A8){if(A8.t+=J,A8.t>A8.d+0.22){if(A8=null,HJ("#sub").classList.remove("on"),!P6.length)rY()}}}var _$=()=>{sU();while(P6.length){let J=P6.shift();if(typeof J==="function")J()}bJ=null},TU=(J,Q)=>{let Z=Q.clone().sub(J.p).applyAxisAngle(b(0,1,0),-J.yaw);return Z.normalize(),b(W8(Z.x*1.3,-1,1),W8(Z.y*1.2,-1,1),0)},iU=b(-4.4,0.24,3.4),oO=b(6.4,4.05,-5.4);function KW(J,Q){RJ.enter(J,Q),h8.bell(0.8)}var wU=(J,Q,Z,$)=>{if(J.hang)c9();J.fly={a:J.p.clone(),b:b(Q,Z,$),t:0,d:0.5,h:0.9}};var SJ=(J,Q,Z)=>J.distanceTo(Q)<Z,oU=()=>!gJ&&!n0.fly&&SJ(n0.p,C0.p,k8.wet>0.5&&!C0.hang?19:11),GW=["pillow","duvet","laundry"],n9=new Set,EW=()=>GW.find((J)=>!N8[J].k),U$=()=>C0.p.y<3,q$=()=>N8.phone.up>0.95&&y8==="ask",aU=()=>{let J=EW();return J&&n0.p.y>3.5&&!n9.has(J)&&n0.p.x>N8[J].edge-1.6?J:null};function rU(){let J={strap:y8==="strap",ruler:n0.p.y<3&&U$()&&(y8==="climb"||y8==="dig"),button:i6==="laundry"&&U$()};for(let $ of GW)J[$]=n9.has($)&&!N8[$].k&&U$();let Q=null,Z=8;for(let $ in J){if(!J[$])continue;let K=N8.hooks[$],Y=K.p.distanceTo(C0.p);if(Y<Z)Z=Y,Q=$}return Q}var TQ=(J,Q)=>{rO(J,Q)};function aO(J){if($8!=="play")return;if(X$(),J===C0){if(C0.hang){if(!gJ)TQ(C0,{a:"let"});return}if(C0.fly)return;let Q=rU();if(!Q){k8.sqv=4;return}if(k8.wet>0.5){k8.sqv=-3.5,h8.step(0,1),OW(v7()?"Too heavy. Your friend can take the water back.":"Too heavy. Glug can take the water back."),hJ("w12");return}TQ(C0,{a:"hook",k:Q})}else{if(SJ(n0.p,N8.lap.p,4.8)&&i6==="laundry"){z$();return}let Q=aU();if(Q&&k8.wet<0.5&&OJ.fill>0.5){TQ(n0,{a:"drop",k:Q});return}if(!oU()){OJ.sqv=5;return}let Z=k8.wet<0.5;if(Z&&OJ.fill<0.5)return;TQ(n0,{a:"pour",give:Z,hang:C0.hang,seat:SJ(n0.p,L$(),1.7)})}}function SU(J){h8.pluck(),C0.fly=null,C0.hang=J,C0.t=0,C0.vel.set(0,0,0),k8.thread=N8.hooks[J].p,k8.throwT=0,C0.from=C0.p.clone(),C0.swing=1}function rO(J,Q){if(Q.a==="let"){if(C0.hang&&!gJ)c9()}if(Q.a==="hook"){if(SU(Q.k),Q.k==="strap")M6("w03","g02");if(Q.k==="button"&&!A8)hJ("w07")}if(Q.a==="drop"&&!n9.has(Q.k)){if(n9.add(Q.k),h8.drop(),OJ.sqv=4,XW(0.85,(Z)=>N8[Q.k].drop(Z)),!A8||A8.k!=="d")hJ("g13")}if(Q.a==="pour"){if(Q.hang&&C0.hang!==Q.hang)SU(Q.hang);if(gJ={t:0,give:Q.give,seat:Q.seat},h8.pour(),Q.give)D$.has("g03")||M6("g03");else if(f7>0.4)hJ("g10")}if(Q.a==="jump")eO(J);if(Q.a==="phone")NW(1);if(Q.a==="lap")z$(1);if(Q.a==="close")D9(1);if(Q.a==="skip")_$(1);if(Q.a==="ask")tU(Q.s,1)}function c9(){C0.hang=null,k8.thread=null,C0.vel.y=1,C0.grounded=!1}function M$(J){if($8==="phone"||$8==="lap")return;if(q$()&&SJ(J.p,b(-9.6,0,3.8),4.6)){NW();return}if(i6==="laundry"&&SJ(J.p,N8.lap.p,4.8)){z$();return}aO(J)}function NW(J){if($8="phone",!D$.has("d05"))M6("d05");if(!RJ.on)KW(iU,-0.2);s6.add("phone");let Q=HJ("#say");Q.value=xQ.ask,setTimeout(()=>Q.focus(),350)}function YW(J,Q){if(J.p.y>3&&$8==="lap")return;if(J.hang)c9();J.m.sqv=4,J.fly={a:J.p.clone(),b:b(Q,4.05,-5.6),t:0,d:0.95,h:3.2}}function z$(J){$8="lap",M6("d09"),bJ=null,s6.add("phone","lap"),k8.dry=1,YW(C0,13.2),YW(n0,8.2);let Q=HJ("#say");Q.value=xQ.stop,setTimeout(()=>Q.focus(),350)}function D9(J){if($8==="phone"||$8==="lap")$8="play",s6.remove("phone","lap"),HJ("#say").blur()}HJ("#ask").onsubmit=(J)=>{J.preventDefault();let Q=HJ("#say"),Z=Q.value.trim();if(!Z)return;if(!xQ.up){OW("Still loading. Try again");return}if(u9)return;if($8==="phone"&&y8!=="ask"){D9();return}tU(Z)};function tU(J,Q){let Z=HJ("#say");if(Z.dataset.u=1,Z.value="",h8.send(),C$=0,nO({t:"ask",s:J,at:$8==="lap"?"laptop":"phone"}),$8==="phone"&&y8==="ask")y8="wait",n6(900,()=>M6("d06"));if($8==="lap")y8="end",u9={t:0,was:yQ<9},yQ=0;else setTimeout(()=>D9(1),2600+J.length*60)}var u9=null,yQ=99;function tO(J){if(yQ+=J,!u9||$8!=="lap")return;if(u9.t+=J,u9.t>5&&yQ>5.4){let Q=u9.was;if(u9=null,Q)M6("g11","w11");hJ(()=>{D9(),$8="end",C0.yaw=-0.35,n0.yaw=0.25,C0.vel.set(0,0,0),n0.vel.set(0,0,0),C0.follow=n0.follow=null,h8.ta(),n6(500,()=>{C0.vel.y=7,C0.grounded=!1}),n6(800,()=>{n0.vel.y=7,n0.grounded=!1})},"d10",()=>s6.add("end"),"d12")}}var C$=0,WW=0;function fQ(){if($8!=="title"||fQ.on)return;fQ.on=1,X$();let J=performance.now(),Q=()=>{WW=0,s9=0,s6.remove("lobby"),$8="play",document.activeElement?.blur(),bQ(),s6.add("play"),h8.boing(),n6(900,()=>hJ("g01","w01","w02"))},Z=()=>{let $=performance.now()-J,K=navigator.userActivation?.hasBeenActive!==!1;if(aY().A.state==="running"||K&&$>1500)return Q();if(!K&&$>300)WW=1;setTimeout(Z,50)};Z()}addEventListener("keydown",(J)=>{if(J.target.tagName==="INPUT"){if(J.key.length===1&&!J.metaKey)J.preventDefault();if(J.key==="Escape")D9();return}if($8!=="title"&&["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Slash"].includes(J.code))J.preventDefault();if(J.repeat||J.metaKey)return;if($8==="title"){JG(J);return}if($8==="end"){if(J.code==="KeyR")location.href=location.pathname;return}if(J.key==="Escape")D9();if(J.code==="KeyX")_$();b7.add(J.code);let Q=W6===1;if(J.code==="Tab"&&!v7())U8=U8===C0?n0:C0,U8.m.sqv=5,h8.swap(),bQ();if(J.code==="KeyE")M$(U8);if(J.code==="Space")R$(U8);let Z=U8===C0?n0:C0;if(J.code==="Enter"||J.code==="Period")M$(Q?U8:Z);if(J.code==="ShiftRight"||J.code==="Slash")R$(Q?U8:Z)});addEventListener("keyup",(J)=>b7.delete(J.code));addEventListener("blur",()=>b7.clear());function R$(J){if($8!=="play"||!J.grounded||J.hang||J.fly)return;if(J===C0&&k8.wet>0.5){k8.sqv=-3,h8.step(0,1);return}TQ(J,{a:"jump"})}function eO(J){if(J.vel.y=8.4,J.grounded=!1,J.m.sqv=3.5,h8.jump(J===n0),!A8&&!P6.length&&Math.random()<0.4)hJ({id:J===C0?"w13":"g12",again:1})}var V$=0,FW="";function OW(J){FW=J,V$=3}var v7=()=>W6===2;function JD(){if(W6!==2)return c6(jU(),U8);if(V$>0)return FW;let J=(W)=>{let X=U8;U8=W;let H=jU();return U8=X,H},Q=P$(),Z=J(U8),$=J(Q),K=(W)=>W===C0?"Wick":"Glug",Y=(W)=>W.startsWith("<b>")&&!W.includes("<b>W</b>");if(Y(Z)&&Y($))return Z===$?c6(Z,U8).replace("</b>","</b>"+c6($,Q).match(/<b>.*?<\/b>/)[0]):`${K(U8)} ${c6(Z,U8)} &nbsp; ${K(Q)} ${c6($,Q)}`;if(Y(Z))return`${K(U8)} ${c6(Z,U8)}`;if(Y($))return`${K(Q)} ${c6($,Q)}`;return/friend/.test(Z)&&!/friend/.test($)?c6($,Q):c6(Z,U8).replace("your friend’s turn",K(Q)+"’s turn")}function jU(){if(gJ||y7.length)return"";let J=U8===C0?"Wick":"Glug";if(V$>0)return FW;let Q=(U)=>`<b>${U}</b>`,Z=v7()?"Now your friend’s turn":`${Q("Tab")} to swap`;if(y8==="strap"){if(C0.hang==="strap")return U8===C0?v7()?"Too light. Your friend can pour water into you":`Too light. ${Z} to Glug`:`${Q("E")} Pour into Wick`;return U8===C0?SJ(C0.p,N8.hooks.strap.p,8)?`${Q("E")} Hook the strap`:`${Q("W")}${Q("A")}${Q("S")}${Q("D")} Someone's phone fell over. Find its strap`:Z}let $=SJ(U8.p,b(-9.6,0,3.8),4.6);if(y8==="ask")return $?`${Q("E")} Pick up the phone`:"The phone works. Go and ask";if(y8==="wait")return q$()?$?`${Q("E")} Pick up the phone`:"Nothing? Ask it again on the phone":"Listen";if(y8!=="climb"&&y8!=="dig")return"";if(q$())return $?`${Q("E")} Pick up the phone`:"It went quiet. Ask again on the phone";let K=U8===n0,Y=v7(),W=()=>SJ(n0.p,C0.p,11)?K?`${Q("E")} Pour into Wick`:Z:"Bring Glug closer";if(C0.hang==="ruler")return SJ(n0.p,L$(),1.7)?W():"Glug needs to stand on the low end";if(GW.includes(C0.hang))return W();if(i6==="laundry"){if(SJ(U8.p,N8.lap.p,4.8))return`${Q("E")} Type on the laptop`;if(K)return"There it is. Go to the laptop";return k8.wet<0.5&&U$()&&SJ(C0.p,N8.hooks.button.p,8)?`${Q("E")} Climb by the button`:Y?"There it is. Glug can get to it":`There it is. ${Z}`}if(k8.wet>0.5&&!C0.hang)return K?oU()?`${Q("E")} Take the water back`:"Get closer to Wick":Y?"Soaked. Glug can take the water back":`Soaked. ${Z}`;if(n0.p.y<3)return K?SJ(n0.p,L$(),1.7)?Y?"Good. Stay there. Wick hooks the high end":`Good. ${Z}`:"It came from the bed. Stand on the low end of the ruler":SJ(C0.p,N8.hooks.ruler.p,8)?`${Q("E")} Hook the ruler’s ring`:"It came from the bed. That ruler could throw someone";let X=EW(),H={pillow:"pillow",duvet:"duvet",laundry:"laundry"}[X];if(!X)return"";if(!n9.has(X))return K?aU()?`${Q("E")} Drop the ring down to Wick`:`The ${H} is in the way. Go up to it`:Y?`Glug has to drop a ring from the ${H}`:`Glug has to drop a ring. ${Z}`;return K?Y?"Now Wick hooks the ring":`Now Wick. ${Z}`:SJ(C0.p,N8.hooks[X].p,8)?`${Q("E")} Hook the ring`:"Glug dropped a ring. Go and hook it"}var L$=()=>b(-2.9,0.35,-1.2);function QD(J){let Q=((J.p.x-3.2)/9.3)**2+((J.p.z-4.2)/5.3)**2<1?0.24:0;for(let Z of N8.solids)if(J.p.x>Z.x0-0.1&&J.p.x<Z.x1+0.1&&J.p.z>Z.z0&&J.p.z<Z.z1&&J.p.y>=Z.y-0.45)Q=Math.max(Q,Z.y);if(J.p.y<3.5&&Math.abs(J.p.z+1.2)<0.8&&J.p.x>-3.7&&J.p.x<-1.6&&N8.ruler.a>0)Q=Math.max(Q,1.84+(J.p.x-1.4)*0.342);return Q}function vU(J,Q,Z,$){let K=J.m;if(J.fly){let D=J.fly;D.t+=Q/D.d;let L=Math.min(1,D.t);if(J.p.lerpVectors(D.a,D.b,L),J.p.y+=Math.sin(L*Math.PI)*D.h,K.g.rotation.z=D.spin?-L*Math.PI*2*D.spin:0,J.vel.set(0,L<0.5?5:-5,0),J.grounded=!1,L>=1)K.g.rotation.z=0,J.fly=null,J.vel.set(0,0,0),J.grounded=!0,K.sqv=-6,D.done?.();return}if(J.hang){let D=N8.hooks[J.hang],L=k8.wet;if(J.t+=Q,k8.throwT=W8(J.t/0.16,0,1),J.t<0.16)return;let O=m8(J.t,0.16,0.62);if(J.hang==="button"){if(J.p.lerpVectors(J.from,b(D.p.x,4.05,-5.4),O),J.p.y+=Math.sin(O*Math.PI)*1.8,O>=1)c9(),J.vel.set(0,0,0),J.p.y=4.05,J.grounded=!0,J.m.sqv=-4;return}let q=Math.sin(J.t*3.1)*0.42*Math.exp(-J.t*0.35)*(1-L*0.6),V=Math.max(J.hang==="ruler"?-9:-9,D.p.y-2.25-L*0.25),I=b(D.p.x+q,Math.max(V,0.02),D.p.z+0.12);J.p.lerpVectors(J.from,I,O),J.grounded=!1,K.g.rotation.z=-q*0.45*O,J.yaw=e0(J.yaw,0.15,0.08),K.g.rotation.y=J.yaw,J.vel.set(0,0,0);return}let Y=J===C0?k8.wet:0,W=e0(5.6,2,Y),X=b(Z,0,$);if(X.lengthSq()>1)X.normalize();J.vel.x=e0(J.vel.x,X.x*W,1-Math.exp(-Q*11)),J.vel.z=e0(J.vel.z,X.z*W,1-Math.exp(-Q*11)),J.vel.y-=24*Q;let H=null;if(X.lengthSq()>0.02)H=Math.atan2(X.x,X.z);else if(A8&&$8==="play"&&!gJ){let D=A8.k===(J===C0?"w":"g")?A8.k==="w"?n0.p:C0.p:vQ(A8.k),L=D.clone().sub(J.p);if(L.length()<14)H=Math.atan2(L.x,Math.abs(L.z)*0.3+Math.abs(L.x)*0.9+0.6)}if(H!==null){let L=H-J.yaw;L=Math.atan2(Math.sin(L),Math.cos(L)),J.yaw+=L*(1-Math.exp(-Q*(X.lengthSq()>0.02?12:5)))}let U=J.p.clone();J.p.x=W8(J.p.x+J.vel.x*Q,-17.6,18),J.p.z=W8(J.p.z+J.vel.z*Q,-13.4,11.5);for(let D of N8.solids)if(J.p.x>D.x0-J.r&&J.p.x<D.x1+J.r&&J.p.z>D.z0-J.r&&J.p.z<D.z1+J.r&&J.p.y<D.y-0.45)if(!(U.x>D.x0-J.r&&U.x<D.x1+J.r))J.p.x=U.x;else J.p.z=U.z;if(J.p.y>3.2){let D=EW(),L=D?N8[D].edge:99;if(J.p.x>L){if(J.p.x=L,J===n0&&y8==="dig"&&D==="pillow"&&!n9.has(D)&&f7>0.3)hJ("g14")}}let G=J===C0?n0:C0,E=J.p.clone().sub(G.p);if(RJ.on&&RJ.y<1){let D=J.p.clone().sub(RJ.home);if(Math.abs(D.y)<1){D.y=0;let L=D.length();if(L<1.05&&L>0.01)J.p.addScaledVector(D,(1.05-L)/L)}}if(!G.hang&&!G.fly&&Math.abs(E.y)<1.2){E.y=0;let D=E.length();if(D<0.95&&D>0.01)J.p.addScaledVector(E,(0.95-D)/D*0.5)}J.p.y+=J.vel.y*Q;let N=J.floor=QD(J);if(J.p.y<=N){if(J.vel.y<-5){if(K.sqv=J.vel.y*0.42,h8.step(J===n0,Y>0.5),Y>0.5)cU(J.p.clone().add(b(0,0.4,0))),h8.thwump(),O9=0.5}J.p.y=N,J.vel.y=0,J.grounded=!0}else if(J.p.y>N+0.08)J.grounded=!1;let F=Math.floor((K.phase||0)/Math.PI);if(J.grounded&&F!==J.s&&X.lengthSq()>0.02)h8.step(J===n0,Y>0.5);J.s=F,K.g.rotation.y=J.yaw,K.g.rotation.z=e0(K.g.rotation.z,0,0.2)}function ZD(J){if(!gJ){OJ.pour=e0(OJ.pour,0,1-Math.exp(-J*8)),S7.visible=!1;return}gJ.t+=J;let Q=gJ.t,Z=1.25,$=C0.p.clone().sub(n0.p);n0.yaw=Math.atan2($.x,$.z),OJ.g.rotation.y=n0.yaw,OJ.pour=e0(OJ.pour,1,1-Math.exp(-J*9));let K=OJ.spout(),Y=k8.chest().add(b(0,0.35,0)),W=0.7+$.length()*0.16,X=W8((Q-0.95)/0.35,0,1),H=W8((Q-0.12)/0.3,0,1),U=[];for(let E=0;E<=16;E++){let N=e0(X,H,E/16),F=K.clone().lerp(Y,N);F.y+=Math.sin(N*Math.PI)*W,U.push(F)}if(H>X+0.02){S7.geometry.dispose();let E=new OQ(new u6(U),40,0.085+0.02*Math.sin(Q*40),10),N=E.attributes.position;for(let F=0;F<N.count;F++){let D=Math.sin(F*0.13+Q*30)*0.018;N.setY(F,N.getY(F)+D)}S7.geometry=E,S7.visible=!0}else S7.visible=!1;let G=m8(Q,0.35,Z);if(gJ.give)k8.wet=G,OJ.fill=1-G*0.86;else k8.wet=1-G,OJ.fill=0.14+G*0.86;if(Q>0.4&&Math.random()<J*24)cU(gJ.give?Y:K,1);if(Q>=Z){let{give:E,seat:N}=gJ;if(gJ=null,k8.sqv=E?-7:5,E){if(h8.thwump(),C0.hang==="strap")hJ("w04")}$D(E,N)}}function $D(J,Q){if(!J)return;let Z=C0.hang;if(!Z)return;if(Z==="strap")XW(1.15,($)=>N8.setPhone(KD($)),()=>{y8="ask",c9(),h8.boing(),O9=0.6,N8.phone.light.intensity=14,hJ("d01","w05",()=>{if($8!=="play")return;KW(iU,0.05),bJ={p:b(-4.4,2.1,11.9),l:b(-4.4,1.45,3.4),t:22,f:8.6},n6(420,()=>{wU(C0,-6.5,0,4.5),wU(n0,-2.2,0.24,4.7)})},"d02","d03","g04","d04")});if(Z==="ruler"){let $=Q;if(N8.ruler.to=-0.27,h8.cloth(),$)n6(130,()=>{n0.fly={a:n0.p.clone(),b:b(-2.6,4.05,-7),t:0,d:1.05,h:4.4,spin:1,done(){h8.thwump(),O9=0.4,M6("g08")}},h8.boing(),M6("g07")});if(n6(420,c9),!$)n6(500,()=>OW("Glug has to be on the other end"))}if(N8[Z]?.set){let $=N8.hooks[Z],K=$.p.y;h8.cloth(),XW(1.5,(Y)=>{if(N8[Z].k=Y,Z==="duvet")N8.sand.visible=!0;if(Z==="pillow")N8.duck.visible=!0;if(Z==="laundry")N8.lid.rotation.x=e0(1.52,-0.2,m8(Y,0.35,0.95));$.p.y=e0(K,1.3,Math.min(1,Y*2.2)**2),N8[Z].set(Y)},()=>{if($.ring.visible=!1,c9(),Z==="laundry"){if(i6=Z,h8.ta(),SJ(n0.p,b(9.4,4,-5),2.6))YW(n0,7.9);M6("w10",()=>{KW(oO,0.45),bJ={p:b(8.7,6.5,4.4),l:b(9,5.6,-7),t:9,f:10}},"d08"),N8.lap.light.intensity=11,bJ={p:b(9.6,6.3,-1.4),l:b(11,5.4,-8),t:3.2,f:7}}else M6(Z==="pillow"?"w08":"g09")})}}var KD=(J)=>1+2.2*(J-1)**3+1.2*(J-1)**2,y7=[],n6=(J,Q)=>y7.push({t:0,d:J/1000,f(){},done:Q});function XW(J,Q,Z){y7.push({t:0,d:J,f:Q,done:Z})}var bJ=null,eY=b(-7,3,15),yU=b(-8,2.4,2);function YD(J){let Q,Z,$,K=3.2,Y=1;if(s9)Q=b(-4.75,2,12.6),Z=b(-4.75,0.95,5.6),$=7,Y=1.1,K=2.4;else if($8==="title"){let H=pJ*0.05;Q=b(-6.2+Math.sin(H)*0.8,1.75,14.2),Z=b(-7.2,2.5,1.4),$=8.6,Y=1.1}else if($8==="phone")Q=b(-9.35,3.4,18.3),Z=b(-9.55,1.72,2.9),$=15,K=4,Y=0.35;else if($8==="lap")Q=b(10.45,5.95,-1.6),Z=b(11,5.35,-9.4),$=7.6,K=3,Y=0.5;else if($8==="end"){let H=pJ*0.12;Q=b(9.4+Math.sin(H)*1.1,6.2,4.6),Z=b(9.6,5.6,-7),$=9.8,K=1.3,Y=0.8}else if(bJ){if(bJ.t<17&&["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some((H)=>b7.has(H)))bJ.t=0;if(Q=bJ.p,Z=bJ.l,$=bJ.f,K=2.6,bJ.t-=J,bJ.t<0)bJ=null}else{let H=U8.p,U=(U8===C0?n0:C0).p,G=Math.min(H.distanceTo(U),16),E=H.clone().lerp(U,W6===2?0.5:0.36),N=Math.abs(H.y-U.y),F=8.8+G*0.6+N*0.75;if(E.y=e0(H.y,U.y,N>1.5?0.5:0.3),C0.hang||C0.fly||n0.fly)K=4;if(Q=b(E.x*0.93,E.y+2.5+G*0.17,E.z+F),Z=b(E.x,E.y+1.15,E.z-1.4),y8==="climb"||y8==="dig"){let D=Math.max(0,1-Math.max(C0.p.y,n0.p.y)/4);Z.y+=0.9*D,Q.y+=0.1}if(wQ>0)Q.lerp(Q.clone().add(b(0.9,0.5,0.4)),0.6),Z.lerp(N8.lap.p,0.12);Q.x=W8(Q.x,-15.5,15),$=Q.distanceTo(H),Y=1}let W=1-Math.exp(-J*K);if(eY.lerp(Q,W),yU.lerp(Z,W),_J.position.copy(eY),O9>0)O9-=J*1.6,_J.position.x+=Math.sin(pJ*61)*O9*0.09,_J.position.y+=Math.sin(pJ*73)*O9*0.09;if(_J.lookAt(yU),d9.view)_J.position.fromArray(d9.view),_J.lookAt(b().fromArray(d9.view,3)),$=_J.position.distanceTo(b().fromArray(d9.view,3)),eY.copy(_J.position),j7=$;j7=e0(j7,$,W),jQ=e0(jQ,Y,W),SQ=e0(SQ,$8==="phone"||$8==="lap"?1:bJ?0.9:0.55,W);let X=innerWidth/innerHeight;_J.fov=X<1.3?44:32,_J.updateProjectionMatrix(),_J.updateMatrixWorld()}function WD(J){if(iO(J),tO(J),RJ.update(J,pJ))h8.thwump(),h8.bell(0.7),O9=0.45;if(RJ.g.visible&&RJ.home){let Z=A8&&A8.k!=="d"?vQ(A8.k):U8.p,$=Z.clone().sub(RJ.home).applyAxisAngle(b(0,1,0),-RJ.yaw);RJ.look.lerp($8==="end"||$8==="phone"&&A8?.k==="d"?b():b(W8($.x/6,-0.8,0.8),W8($.y/6,-0.4,0.5),0),0.06)}if(y8==="climb"&&n0.grounded&&n0.p.y<3&&SJ(n0.p,L$(),1.5))hJ("g06");if(y8==="dig"&&RJ.on&&i6!=="laundry"&&A8?.k!=="d")RJ.leave();if(C$>16&&(y8==="wait"||y8==="climb")&&$8==="play"&&f7>4&&!O$&&RJ.on)O$=1,hJ({id:"d11",again:1});PU($8==="title"?"title":$8==="end"?"end":A8?.k==="d"?"dolores":$8==="lap"?"lap":y8)}function B$(J){if(pJ+=J,WD(J),V$-=J,wQ-=J,C$+=J,s9)C0.yaw=e0(C0.yaw,0.12,0.08),n0.yaw=e0(n0.yaw,-0.12,0.08);let Q=0,Z=0,$=0,K=0;if($8==="play"){let F=(L)=>b7.has(L)?1:0;if(Q=F("KeyD")-F("KeyA"),Z=F("KeyS")-F("KeyW"),$=F("ArrowRight")-F("ArrowLeft"),K=F("ArrowDown")-F("ArrowUp"),W6===1)Q=W8(Q+$,-1,1),Z=W8(Z+K,-1,1),$=K=0;let D=fU();Q+=D[0],Z+=D[1],$+=D[2],K+=D[3]}else fU();if(HW.w)[Q,Z]=HW.w;if($8==="phone"||$8==="lap")for(let[F,D]of $8==="lap"?[[C0,13.75],[n0,7.9]]:[[C0,-12.3],[n0,-6.9]]){if(F.fly||$8==="lap"&&F.p.y<3)continue;let L=b(D-F.p.x,0,($8==="lap"?-6.1:4.7)-F.p.z),O=L.length()>0.25&&L.length()<12?[W8(L.x,-1,1),W8(L.z,-1,1)]:null;if(!O&&L.length()<=0.25)F.yaw=e0(F.yaw,F===C0?0.9:-0.9,0.1);if(F===U8){if(O)[Q,Z]=O}else F.follow=O}else if(y8!=="end")C0.follow=n0.follow=null;let Y=U8===C0?n0:C0;vU(U8,J,Q,Z);let W=$,X=K;if(!$&&!K&&Y.follow)W=Y.follow[0],X=Y.follow[1];vU(Y,J,W,X);for(let F=y7.length;F--;){let D=y7[F];if(D.t+=J/D.d,D.f(Math.min(1,D.t)),D.t>=1)y7.splice(F,1),D.done?.()}let H=N8.ruler,U=H.to??0.33;if(H.v+=((U-H.a)*150-H.v*9)*J,H.a+=H.v*J,H.a<-0.28)H.a=-0.28,H.v*=-0.3;if(H.a>0.34)H.a=0.34,H.v*=-0.3;if(N8.setRuler(H.a),H.to<0&&!C0.hang&&!n0.fly){if(H.wait=(H.wait||0)+J,H.wait>1)H.to=0.33,H.wait=0}if(k8.dry&&k8.wet>0)k8.wet=Math.max(0,k8.wet-J*1.3),OJ.fill=Math.min(1,OJ.fill+J*1.1);if(y8==="climb"&&n0.p.y>3.8&&n0.grounded)y8="dig";ZD(J),k8.g.position.copy(C0.p),OJ.g.position.copy(n0.p);let G=wQ>0?b(W8((N8.lap.p.x-C0.p.x)/12,-1,1),0,0):null;k8.look=$8==="end"?b():A8&&A8.k!=="w"&&!G?TU(C0,vQ(A8.k)):null,k8.update(C0,J,pJ,G);let E=(wQ>0?N8.lap.p:C0.p).clone().sub(n0.p).applyAxisAngle(b(0,1,0),-n0.yaw).normalize();OJ.update(n0,J,pJ,A8&&A8.k!=="g"?TU(n0,vQ(A8.k)):$8==="end"?b():E),uU.forEach((F)=>{F.k+=J*1.15;let D=F.k;if(F.visible=D>0&&D<1,F.visible)F.scale.setScalar(1.4+D*4.6),F.material.opacity=(1-D)**2*0.7,F.quaternion.copy(_J.quaternion)}),dU.forEach((F)=>{if(F.l>0){if(F.l-=J,F.v.y-=15*J,F.position.addScaledVector(F.v,J),F.l<=0)F.position.y=-9}});for(let F in N8.hooks){let D=N8.hooks[F].ring,L=$8==="play"&&U8===C0&&!C0.hang&&rU()===F;D.scale.setScalar(e0(D.scale.x,L?1.28+Math.sin(pJ*6)*0.1:1,0.2))}if(N8.tick.forEach((F)=>F(pJ)),YD(J),$8!=="title")bQ();let N=$8==="play"?JD():WW?"Press any key on the keyboard once, to turn the sound on":"";if(N!==B$.h){B$.h=N;let F=HJ("#hint");if(N)F.innerHTML=N;F.classList.toggle("on",!!N)}HJ("#who").textContent=U8===C0?"Wick":"Glug"}var HW={w:null},UW=[],A$=!1,DW=()=>[...navigator.getGamepads?.()||[]].filter((J)=>J&&J.connected!==!1),P$=()=>U8===C0?n0:C0,eU=(J,Q)=>W6===1?U8:J===(Q>1?0:1)?U8:P$();function G$(J){let Q=DW();if(W6===1)return A$?Q[0]:null;return Q.find((Z,$)=>$<2&&eU($,Q.length)===J)||null}var E$=(J)=>/054c|sony|dualsense|dualshock|playstation/i.test(J.id)?["✕","○","□","△"]:/057e|nintendo|joy-?con/i.test(J.id)?["B","A","Y","X"]:["A","B","X","Y"];function fU(){let J=[0,0,0,0];if($8==="title")return J;return DW().slice(0,2).forEach((Q,Z,$)=>{let K=eU(Z,$.length),Y=(E)=>Math.abs(E)>0.2?E:0,W=Q.buttons.map((E)=>E.pressed),X=UW[Q.index]||W,H=(E)=>W[E]&&!X[E],U=W8(Y(Q.axes[0])+(W[15]?1:0)-(W[14]?1:0),-1,1),G=W8(Y(Q.axes[1])+(W[13]?1:0)-(W[12]?1:0),-1,1);if(UW[Q.index]=W,W.some(Boolean)||U||G)A$=!0;if($8==="play"){let E=K===U8?0:2;if(J[E]+=U,J[E+1]+=G,H(0))R$(K);if(H(2))M$(K);if(H(1))_$();if(H(3)&&!v7())U8=P$(),U8.m.sqv=5,h8.swap()}else if($8==="end"){if(H(0))location.href=location.pathname}else if(H(0))HJ("#ask").requestSubmit();else if(H(1))D9()}),J}addEventListener("gamepadconnected",()=>{A$=!0});addEventListener("keydown",()=>{A$=!1},!0);function c6(J,Q){let Z=G$(Q);if(Z){let $=E$(Z);return J.replace("<b>W</b><b>A</b><b>S</b><b>D</b>","<b>Left stick</b>").replace("<b>E</b>",`<b>${$[2]}</b>`).replace("<b>Space</b>",`<b>${$[0]}</b>`).replace("<b>Tab</b>",`<b>${$[3]}</b>`)}return W6===2&&Q!==U8?J.replace("<b>E</b>","<b>Enter</b>").replace("<b>Space</b>","<b>Right Shift</b>"):J}var W6=1,s9=0,F9=(J)=>HJ("#lobby "+J),bU=(J)=>F9("p").textContent=J,IJ=(J)=>`<b>${J}</b>`;function bQ(){let J=(U)=>U===C0?"Wick":"Glug",Q=P$(),Z=(U)=>{let G=G$(U),E=G&&E$(G);return G?`${IJ(E[2])} act ${IJ(E[0])} jump`:U===U8||W6===1?`${IJ("W")}${IJ("A")}${IJ("S")}${IJ("D")} move ${IJ("E")} act ${IJ("Space")} jump`:`${IJ("←")}${IJ("↑")}${IJ("↓")}${IJ("→")} move ${IJ("Enter")} act ${IJ("Right Shift")} jump`},$=(U)=>`<i>${J(U)}</i> ${Z(U)}`,K=G$(U8),Y=W6===2?$(U8)+"<br>"+$(Q):$(U8)+` ${IJ(K?E$(K)[3]:"Tab")} swap`,W=K||G$(Q),X=W&&E$(W);if(Y===bQ.h)return;bQ.h=Y;let H=HJ("#keys");H.innerHTML=Y,H.classList.add("on"),HJ("#esc").innerHTML=W?`${IJ(X[0])} Send &nbsp; ${IJ(X[1])} Go back`:"Esc to go back",HJ("#again").textContent=W?X[0]:"R"}var hU=(J,Q)=>{for(let Z of["w","g"]){let $=F9("."+Z);$.classList.toggle("me",J===Z),$.classList.toggle("them",Q===Z)}};function XD(){s9=1,s6.add("lobby","near"),X$();let J=0;bU("Player 1, who are you?");let Q=($,K)=>F9("."+$+" span").textContent=K;Q("w","Choose"),Q("g","Choose"),hU();let Z=($)=>{if(J)return;J=1;let K=$==="w"?"g":"w",Y=$==="w"?C0:n0;U8=Y,Y.vel.y=6,Y.grounded=!1,h8.jump($==="g"),hU($),Q($,"Player 1"),Q(K,"Player 2"),bU("Here we go"),setTimeout(()=>{W6=2,s6.remove("near"),fQ()},1400)};F9(".w").onclick=()=>Z("w"),F9(".g").onclick=()=>Z("g"),F9(".back").onclick=()=>{if(J)return;s9=0,s6.remove("lobby","near"),HJ("#two").focus()},F9(".w").focus()}function JG(J){let Q=[...document.querySelectorAll(s9?"#lobby .who button,#lobby .link button":"#menu button")].filter((K)=>K.offsetParent),Z=Q.indexOf(document.activeElement),$=/Down|Right/.test(J.code)?1:/Up|Left/.test(J.code)?-1:0;if($)J.preventDefault(),Q[(Z+$+Q.length)%Q.length]?.focus(),h8.swap();if(J.key==="Escape"&&s9)F9(".back").click()}HJ("#one").onclick=()=>{W6=1,fQ()};HJ("#two").onclick=()=>XD();var I$=Math.min(devicePixelRatio,mU.has("hq")?2:1.5),JW=0,QW=0;function qW(){JW=innerWidth,QW=innerHeight,_J.aspect=JW/QW,F$.size(JW,QW,I$)}addEventListener("resize",qW);qW();var xU={},HD=()=>{if($8!=="title")return;for(let J of DW()){let Q=(W)=>J.buttons[W]?.pressed,Z=[Q(0),Q(12)||Q(14)||J.axes[1]<-0.6||J.axes[0]<-0.6,Q(13)||Q(15)||J.axes[1]>0.6||J.axes[0]>0.6,Q(1)],$=xU[J.index]||Z,K=(W)=>Z[W]&&!$[W],Y=(W)=>JG({code:W,key:W,preventDefault(){}});if(xU[J.index]=Z,UW[J.index]=J.buttons.map((W)=>W.pressed),K(1))Y("Up");if(K(2))Y("Down");if(K(0)){let W=document.activeElement;W?.tagName==="BUTTON"?W.click():Y("Down")}if(K(3))Y("Escape")}};setInterval(HD,60);var ZW=performance.now(),gU=0,N$=60;function QG(J){let Q=Math.min(0.033,(J-ZW)/1000);if(N$=e0(N$,1000/Math.max(1,J-ZW),0.05),ZW=J,!d9.manual)B$(Q),F$.draw(pJ,j7,jQ,SQ);if(!mU.has("hq")&&N$<42&&pJ>4&&(gU+=1)>90&&I$>0.8)I$*=0.85,gU=0,qW();requestAnimationFrame(QG)}var d9=window.G={level:tY,w:C0,g:n0,wick:k8,glug:OJ,dol:RJ,V:b,audio:aY,cue:hJ,skip:_$,get now(){return A8?.id},get noTalk(){return f7},R:N8,cam:_J,auto:HW,dropped:n9,phoneOk:q$,keys:b7,start:fQ,use:M$,jump:R$,openPhone:NW,openLap:z$,close:D9,onMeow:nU,manual:!1,get now2(){return $8},get s(){return{stage:y8,mode:$8,found:i6,fps:N$,rq:I$,online:xQ.up,hang:C0.hang,wet:k8.wet,wp:C0.p.toArray(),gp:n0.p.toArray()}},swap(){U8=U8===C0?n0:C0},set stage(J){y8=J},set found(J){i6=J},step(J){for(let Q=0;Q<Math.round(J*60);Q++)B$(0.016666666666666666);F$.draw(pJ,j7,jQ,SQ)},draw:()=>F$.draw(pJ,j7,jQ,SQ),info:()=>hQ.info.render};requestAnimationFrame(QG);requestAnimationFrame(()=>requestAnimationFrame(()=>Promise.race([pU,new Promise((J)=>setTimeout(J,8000))]).then(()=>window.ready())));
