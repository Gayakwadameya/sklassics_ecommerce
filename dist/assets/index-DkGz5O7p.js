var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e,t){return E(e.type,t,e.props)}function O(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function k(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var A=/\/+/g;function j(e,t){return typeof e==`object`&&e&&e.key!=null?k(``+e.key):t.toString(36)}function M(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function N(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,N(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+j(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(A,`$&/`)+`/`),N(o,r,i,``,function(e){return e})):o!=null&&(O(o)&&(o=D(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(A,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+j(a,u),c+=N(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+j(a,u++),c+=N(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return N(M(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function P(e,t,n){if(e==null)return e;var r=[],i=0;return N(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ee(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var F=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},I={map:P,forEach:function(e,t,n){P(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return P(e,function(){t++}),t},toArray:function(e){return P(e,function(e){return e})||[]},only:function(e){if(!O(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=I,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=O,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ee}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,F)}catch(e){F(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.7`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.7`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),T=Symbol.for(`react.suspense`),E=Symbol.for(`react.suspense_list`),D=Symbol.for(`react.memo`),O=Symbol.for(`react.lazy`),k=Symbol.for(`react.activity`),A=Symbol.for(`react.memo_cache_sentinel`),j=Symbol.iterator;function M(e){return typeof e!=`object`||!e?null:(e=j&&e[j]||e[`@@iterator`],typeof e==`function`?e:null)}var N=Symbol.for(`react.client.reference`);function P(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===N?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case T:return`Suspense`;case E:return`SuspenseList`;case k:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case D:return t=e.displayName||null,t===null?P(e.type)||`Memo`:t;case O:t=e._payload,e=e._init;try{return P(e(t))}catch{}}return null}var ee=Array.isArray,F=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te={pending:!1,data:null,method:null,action:null},ne=[],re=-1;function ie(e){return{current:e}}function L(e){0>re||(e.current=ne[re],ne[re]=null,re--)}function R(e,t){re++,ne[re]=e.current,e.current=t}var ae=ie(null),oe=ie(null),se=ie(null),ce=ie(null);function le(e,t){switch(R(se,t),R(oe,e),R(ae,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}L(ae),R(ae,e)}function ue(){L(ae),L(oe),L(se)}function de(e){e.memoizedState!==null&&R(ce,e);var t=ae.current,n=Hd(t,e.type);t!==n&&(R(oe,e),R(ae,n))}function z(e){oe.current===e&&(L(ae),L(oe)),ce.current===e&&(L(ce),Qf._currentValue=te)}var fe,pe;function me(e){if(fe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);fe=t&&t[1]||``,pe=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+fe+e+pe}var he=!1;function ge(e,t){if(!e||he)return``;he=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{he=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?me(n):``}function _e(e,t){switch(e.tag){case 26:case 27:case 5:return me(e.type);case 16:return me(`Lazy`);case 13:return e.child!==t&&t!==null?me(`Suspense Fallback`):me(`Suspense`);case 19:return me(`SuspenseList`);case 0:case 15:return ge(e.type,!1);case 11:return ge(e.type.render,!1);case 1:return ge(e.type,!0);case 31:return me(`Activity`);default:return``}}function ve(e){try{var t=``,n=null;do t+=_e(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ye=Object.prototype.hasOwnProperty,be=t.unstable_scheduleCallback,xe=t.unstable_cancelCallback,Se=t.unstable_shouldYield,Ce=t.unstable_requestPaint,we=t.unstable_now,Te=t.unstable_getCurrentPriorityLevel,Ee=t.unstable_ImmediatePriority,De=t.unstable_UserBlockingPriority,Oe=t.unstable_NormalPriority,ke=t.unstable_LowPriority,Ae=t.unstable_IdlePriority,je=t.log,Me=t.unstable_setDisableYieldValue,Ne=null,Pe=null;function Fe(e){if(typeof je==`function`&&Me(e),Pe&&typeof Pe.setStrictMode==`function`)try{Pe.setStrictMode(Ne,e)}catch{}}var Ie=Math.clz32?Math.clz32:ze,Le=Math.log,Re=Math.LN2;function ze(e){return e>>>=0,e===0?32:31-(Le(e)/Re|0)|0}var Be=256,Ve=262144,He=4194304;function Ue(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function We(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=Ue(n))):i=Ue(o):i=Ue(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=Ue(n))):i=Ue(o)):i=Ue(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function Ge(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ke(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qe(){var e=He;return He<<=1,!(He&62914560)&&(He=4194304),e}function Je(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ye(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Xe(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ie(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Ze(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Ze(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ie(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function Qe(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ie(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function $e(e,t){var n=t&-t;return n=n&42?1:et(n),(n&(e.suspendedLanes|t))===0?n:0}function et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function tt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function nt(){var e=I.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function rt(e,t){var n=I.p;try{return I.p=e,t()}finally{I.p=n}}var B=Math.random().toString(36).slice(2),it=`__reactFiber$`+B,at=`__reactProps$`+B,V=`__reactContainer$`+B,ot=`__reactEvents$`+B,st=`__reactListeners$`+B,ct=`__reactHandles$`+B,lt=`__reactResources$`+B,ut=`__reactMarker$`+B;function dt(e){delete e[it],delete e[at],delete e[ot],delete e[st],delete e[ct]}function ft(e){var t=e[it];if(t)return t;for(var n=e.parentNode;n;){if(t=n[V]||n[it]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[it])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function pt(e){if(e=e[it]||e[V]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function mt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function ht(e){var t=e[lt];return t||=e[lt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function gt(e){e[ut]=!0}var _t=new Set,vt={};function yt(e,t){bt(e,t),bt(e+`Capture`,t)}function bt(e,t){for(vt[e]=t,e=0;e<t.length;e++)_t.add(t[e])}var xt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),St={},Ct={};function wt(e){return ye.call(Ct,e)?!0:ye.call(St,e)?!1:xt.test(e)?Ct[e]=!0:(St[e]=!0,!1)}function Tt(e,t,n){if(wt(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function Et(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Dt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Ot(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function kt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function At(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function jt(e){if(!e._valueTracker){var t=kt(e)?`checked`:`value`;e._valueTracker=At(e,t,``+e[t])}}function Mt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=kt(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Nt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Pt=/[\n"\\]/g;function H(e){return e.replace(Pt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Ft(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Ot(t)):e.value!==``+Ot(t)&&(e.value=``+Ot(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Lt(e,o,Ot(n)):Lt(e,o,Ot(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Ot(s):e.removeAttribute(`name`)}function It(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){jt(e);return}n=n==null?``:``+Ot(n),t=t==null?n:``+Ot(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),jt(e)}function Lt(e,t,n){t===`number`&&Nt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Rt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Ot(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function zt(e,t,n){if(t!=null&&(t=``+Ot(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Ot(n)}function Bt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ee(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Ot(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),jt(e)}function Vt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ht=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Ut(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Ht.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Wt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&Ut(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&Ut(e,o,t[o])}function Gt(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Kt=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),qt=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Jt(e){return qt.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Yt(){}var Xt=null;function Zt(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Qt=null,$t=null;function en(e){var t=pt(e);if(t&&(e=t.stateNode)){var n=e[at]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Ft(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+H(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[at]||null;if(!a)throw Error(i(90));Ft(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Mt(r)}break a;case`textarea`:zt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Rt(e,!!n.multiple,t,!1)}}}var tn=!1;function nn(e,t,n){if(tn)return e(t,n);tn=!0;try{return e(t)}finally{if(tn=!1,(Qt!==null||$t!==null)&&(vu(),Qt&&(t=Qt,e=$t,$t=Qt=null,en(t),e)))for(t=0;t<e.length;t++)en(e[t])}}function rn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[at]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var an=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),on=!1;if(an)try{var sn={};Object.defineProperty(sn,"passive",{get:function(){on=!0}}),window.addEventListener(`test`,sn,sn),window.removeEventListener(`test`,sn,sn)}catch{on=!1}var cn=null,ln=null,un=null;function dn(){if(un)return un;var e,t=ln,n=t.length,r,i=`value`in cn?cn.value:cn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return un=i.slice(e,1<r?1-r:void 0)}function fn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function pn(){return!0}function mn(){return!1}function hn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?pn:mn,this.isPropagationStopped=mn,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=pn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=pn)},persist:function(){},isPersistent:pn}),t}var gn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_n=hn(gn),vn=h({},gn,{view:0,detail:0}),yn=hn(vn),bn,xn,Sn,Cn=h({},vn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Sn&&(Sn&&e.type===`mousemove`?(bn=e.screenX-Sn.screenX,xn=e.screenY-Sn.screenY):xn=bn=0,Sn=e),bn)},movementY:function(e){return`movementY`in e?e.movementY:xn}}),wn=hn(Cn),Tn=hn(h({},Cn,{dataTransfer:0})),En=hn(h({},vn,{relatedTarget:0})),Dn=hn(h({},gn,{animationName:0,elapsedTime:0,pseudoElement:0})),U=hn(h({},gn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),On=hn(h({},gn,{data:0})),kn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},An={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},jn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Mn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=jn[e])?!!t[e]:!1}function Nn(){return Mn}var Pn=hn(h({},vn,{key:function(e){if(e.key){var t=kn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=fn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?An[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nn,charCode:function(e){return e.type===`keypress`?fn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?fn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Fn=hn(h({},Cn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),In=hn(h({},vn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nn})),Ln=hn(h({},gn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Rn=hn(h({},Cn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),zn=hn(h({},gn,{newState:0,oldState:0})),Bn=[9,13,27,32],Vn=an&&`CompositionEvent`in window,Hn=null;an&&`documentMode`in document&&(Hn=document.documentMode);var Un=an&&`TextEvent`in window&&!Hn,Wn=an&&(!Vn||Hn&&8<Hn&&11>=Hn),Gn=` `,Kn=!1;function qn(e,t){switch(e){case`keyup`:return Bn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Jn(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var W=!1;function Yn(e,t){switch(e){case`compositionend`:return Jn(t);case`keypress`:return t.which===32?(Kn=!0,Gn):null;case`textInput`:return e=t.data,e===Gn&&Kn?null:e;default:return null}}function Xn(e,t){if(W)return e===`compositionend`||!Vn&&qn(e,t)?(e=dn(),un=ln=cn=null,W=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Wn&&t.locale!==`ko`?null:t.data;default:return null}}var Zn={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qn(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Zn[e.type]:t===`textarea`}function $n(e,t,n,r){Qt?$t?$t.push(r):$t=[r]:Qt=r,t=Td(t,`onChange`),0<t.length&&(n=new _n(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var er=null,tr=null;function nr(e){vd(e,0)}function rr(e){if(Mt(mt(e)))return e}function ir(e,t){if(e===`change`)return t}var G=!1;if(an){var ar;if(an){var or=`oninput`in document;if(!or){var sr=document.createElement(`div`);sr.setAttribute(`oninput`,`return;`),or=typeof sr.oninput==`function`}ar=or}else ar=!1;G=ar&&(!document.documentMode||9<document.documentMode)}function cr(){er&&(er.detachEvent(`onpropertychange`,lr),tr=er=null)}function lr(e){if(e.propertyName===`value`&&rr(tr)){var t=[];$n(t,tr,e,Zt(e)),nn(nr,t)}}function ur(e,t,n){e===`focusin`?(cr(),er=t,tr=n,er.attachEvent(`onpropertychange`,lr)):e===`focusout`&&cr()}function dr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return rr(tr)}function fr(e,t){if(e===`click`)return rr(t)}function pr(e,t){if(e===`input`||e===`change`)return rr(t)}function mr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var hr=typeof Object.is==`function`?Object.is:mr;function gr(e,t){if(hr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ye.call(t,i)||!hr(e[i],t[i]))return!1}return!0}function _r(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vr(e,t){var n=_r(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=_r(n)}}function yr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?yr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function br(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Nt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Nt(e.document)}return t}function xr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Sr=an&&`documentMode`in document&&11>=document.documentMode,Cr=null,wr=null,Tr=null,Er=!1;function Dr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Er||Cr==null||Cr!==Nt(r)||(r=Cr,`selectionStart`in r&&xr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Tr&&gr(Tr,r)||(Tr=r,r=Td(wr,`onSelect`),0<r.length&&(t=new _n(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Cr)))}function Or(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var kr={animationend:Or(`Animation`,`AnimationEnd`),animationiteration:Or(`Animation`,`AnimationIteration`),animationstart:Or(`Animation`,`AnimationStart`),transitionrun:Or(`Transition`,`TransitionRun`),transitionstart:Or(`Transition`,`TransitionStart`),transitioncancel:Or(`Transition`,`TransitionCancel`),transitionend:Or(`Transition`,`TransitionEnd`)},Ar={},jr={};an&&(jr=document.createElement(`div`).style,`AnimationEvent`in window||(delete kr.animationend.animation,delete kr.animationiteration.animation,delete kr.animationstart.animation),`TransitionEvent`in window||delete kr.transitionend.transition);function Mr(e){if(Ar[e])return Ar[e];if(!kr[e])return e;var t=kr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in jr)return Ar[e]=t[n];return e}var Nr=Mr(`animationend`),Pr=Mr(`animationiteration`),Fr=Mr(`animationstart`),Ir=Mr(`transitionrun`),Lr=Mr(`transitionstart`),Rr=Mr(`transitioncancel`),zr=Mr(`transitionend`),Br=new Map,Vr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Vr.push(`scrollEnd`);function Hr(e,t){Br.set(e,t),yt(t,[e])}var Ur=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Wr=[],Gr=0,Kr=0;function qr(){for(var e=Gr,t=Kr=Gr=0;t<e;){var n=Wr[t];Wr[t++]=null;var r=Wr[t];Wr[t++]=null;var i=Wr[t];Wr[t++]=null;var a=Wr[t];if(Wr[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Zr(n,i,a)}}function Jr(e,t,n,r){Wr[Gr++]=e,Wr[Gr++]=t,Wr[Gr++]=n,Wr[Gr++]=r,Kr|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Yr(e,t,n,r){return Jr(e,t,n,r),Qr(e)}function Xr(e,t){return Jr(e,null,null,t),Qr(e)}function Zr(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ie(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Qr(e){if(50<lu)throw lu=0,uu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var $r={};function ei(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(e,t,n,r){return new ei(e,t,n,r)}function ni(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ri(e,t){var n=e.alternate;return n===null?(n=ti(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ii(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ai(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)ni(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,ae.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case k:return e=ti(31,n,t,a),e.elementType=k,e.lanes=o,e;case y:return oi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=ti(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case T:return e=ti(13,n,t,a),e.elementType=T,e.lanes=o,e;case E:return e=ti(19,n,t,a),e.elementType=E,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case D:s=14;break a;case O:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=ti(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function oi(e,t,n,r){return e=ti(7,e,r,t),e.lanes=n,e}function si(e,t,n){return e=ti(6,e,null,t),e.lanes=n,e}function ci(e){var t=ti(18,null,null,0);return t.stateNode=e,t}function li(e,t,n){return t=ti(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ui=new WeakMap;function di(e,t){if(typeof e==`object`&&e){var n=ui.get(e);return n===void 0?(t={value:e,source:t,stack:ve(t)},ui.set(e,t),t):n}return{value:e,source:t,stack:ve(t)}}var fi=[],pi=0,mi=null,hi=0,gi=[],_i=0,vi=null,yi=1,bi=``;function xi(e,t){fi[pi++]=hi,fi[pi++]=mi,mi=e,hi=t}function Si(e,t,n){gi[_i++]=yi,gi[_i++]=bi,gi[_i++]=vi,vi=e;var r=yi;e=bi;var i=32-Ie(r)-1;r&=~(1<<i),n+=1;var a=32-Ie(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,yi=1<<32-Ie(t)+i|n<<i|r,bi=a+e}else yi=1<<a|n<<i|r,bi=e}function Ci(e){e.return!==null&&(xi(e,1),Si(e,1,0))}function wi(e){for(;e===mi;)mi=fi[--pi],fi[pi]=null,hi=fi[--pi],fi[pi]=null;for(;e===vi;)vi=gi[--_i],gi[_i]=null,bi=gi[--_i],gi[_i]=null,yi=gi[--_i],gi[_i]=null}function Ti(e,t){gi[_i++]=yi,gi[_i++]=bi,gi[_i++]=vi,yi=t.id,bi=t.overflow,vi=e}var Ei=null,Di=null,K=!1,Oi=null,ki=!1,Ai=Error(i(519));function ji(e){throw Li(di(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Ai}function Mi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[it]=e,t[at]=r,n){case`dialog`:$(`cancel`,t),$(`close`,t);break;case`iframe`:case`object`:case`embed`:$(`load`,t);break;case`video`:case`audio`:for(n=0;n<gd.length;n++)$(gd[n],t);break;case`source`:$(`error`,t);break;case`img`:case`image`:case`link`:$(`error`,t),$(`load`,t);break;case`details`:$(`toggle`,t);break;case`input`:$(`invalid`,t),It(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:$(`invalid`,t);break;case`textarea`:$(`invalid`,t),Bt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||jd(t.textContent,n)?(r.popover!=null&&($(`beforetoggle`,t),$(`toggle`,t)),r.onScroll!=null&&$(`scroll`,t),r.onScrollEnd!=null&&$(`scrollend`,t),r.onClick!=null&&(t.onclick=Yt),t=!0):t=!1,t||ji(e,!0)}function Ni(e){for(Ei=e.return;Ei;)switch(Ei.tag){case 5:case 31:case 13:ki=!1;return;case 27:case 3:ki=!0;return;default:Ei=Ei.return}}function Pi(e){if(e!==Ei)return!1;if(!K)return Ni(e),K=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&Di&&ji(e),Ni(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Di=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Di=uf(e)}else t===27?(t=Di,Zd(e.type)?(e=lf,lf=null,Di=e):Di=t):Di=Ei?cf(e.stateNode.nextSibling):null;return!0}function Fi(){Di=Ei=null,K=!1}function Ii(){var e=Oi;return e!==null&&(Yl===null?Yl=e:Yl.push.apply(Yl,e),Oi=null),e}function Li(e){Oi===null?Oi=[e]:Oi.push(e)}var Ri=ie(null),zi=null,Bi=null;function Vi(e,t,n){R(Ri,t._currentValue),t._currentValue=n}function Hi(e){e._currentValue=Ri.current,L(Ri)}function Ui(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Wi(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ui(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ui(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Gi(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;hr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ce.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&Wi(t,e,n,r),t.flags|=262144}function Ki(e){for(e=e.firstContext;e!==null;){if(!hr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function qi(e){zi=e,Bi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ji(e){return Xi(zi,e)}function Yi(e,t){return zi===null&&qi(e),Xi(e,t)}function Xi(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Bi===null){if(e===null)throw Error(i(308));Bi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Bi=Bi.next=t;return n}var Zi=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Qi=t.unstable_scheduleCallback,$i=t.unstable_NormalPriority,ea={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ta(){return{controller:new Zi,data:new Map,refCount:0}}function na(e){e.refCount--,e.refCount===0&&Qi($i,function(){e.controller.abort()})}var ra=null,ia=0,aa=0,oa=null;function sa(e,t){if(ra===null){var n=ra=[];ia=0,aa=ud(),oa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ia++,t.then(ca,ca),t}function ca(){if(--ia===0&&ra!==null){oa!==null&&(oa.status=`fulfilled`);var e=ra;ra=null,aa=0,oa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function la(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ua=F.S;F.S=function(e,t){Ql=we(),typeof t==`object`&&t&&typeof t.then==`function`&&sa(e,t),ua!==null&&ua(e,t)};var da=ie(null);function fa(){var e=da.current;return e===null?Il.pooledCache:e}function pa(e,t){t===null?R(da,da.current):R(da,t.pool)}function ma(){var e=fa();return e===null?null:{parent:ea._currentValue,pool:e}}var ha=Error(i(460)),ga=Error(i(474)),_a=Error(i(542)),va={then:function(){}};function ya(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ba(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Yt,Yt),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,wa(e),e;default:if(typeof t.status==`string`)t.then(Yt,Yt);else{if(e=Il,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,wa(e),e}throw Sa=t,ha}}function xa(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Sa=e,ha):e}}var Sa=null;function Ca(){if(Sa===null)throw Error(i(459));var e=Sa;return Sa=null,e}function wa(e){if(e===ha||e===_a)throw Error(i(483))}var Ta=null,Ea=0;function Da(e){var t=Ea;return Ea+=1,Ta===null&&(Ta=[]),ba(Ta,e,t)}function Oa(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function ka(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Aa(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=ri(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=si(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===O&&xa(i)===t.type)?(t=a(t,n.props),Oa(t,n),t.return=e,t):(t=ai(n.type,n.key,n.props,null,e.mode,r),Oa(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=li(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=oi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=si(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=ai(t.type,t.key,t.props,null,e.mode,n),Oa(n,t),n.return=e,n;case v:return t=li(t,e.mode,n),t.return=e,t;case O:return t=xa(t),f(e,t,n)}if(ee(t)||M(t))return t=oi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Da(t),n);if(t.$$typeof===C)return f(e,Yi(e,t),n);ka(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case O:return n=xa(n),p(e,t,n,r)}if(ee(n)||M(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Da(n),r);if(n.$$typeof===C)return p(e,t,Yi(e,n),r);ka(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case O:return r=xa(r),m(e,t,n,r,i)}if(ee(r)||M(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Da(r),i);if(r.$$typeof===C)return m(e,t,n,Yi(t,r),i);ka(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),K&&xi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return K&&xi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),K&&xi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),K&&xi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return K&&xi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),K&&xi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===O&&xa(l)===r.type){n(e,r.sibling),c=a(r,o.props),Oa(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=oi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=ai(o.type,o.key,o.props,null,e.mode,c),Oa(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=li(o,e.mode,c),c.return=e,e=c}return s(e);case O:return o=xa(o),b(e,r,o,c)}if(ee(o))return h(e,r,o,c);if(M(o)){if(l=M(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Da(o),c);if(o.$$typeof===C)return b(e,r,Yi(e,o),c);ka(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=si(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Ea=0;var i=b(e,t,n,r);return Ta=null,i}catch(t){if(t===ha||t===_a)throw t;var a=ti(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ja=Aa(!0),Ma=Aa(!1),Na=!1;function Pa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Fa(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ia(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function La(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Y&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Qr(e),Zr(e,null,n),t}return Jr(e,r,t,n),Qr(e)}function Ra(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Qe(e,n)}}function za(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ba=!1;function Va(){if(Ba){var e=oa;if(e!==null)throw e}}function Ha(e,t,n,r){Ba=!1;var i=e.updateQueue;Na=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Z&f)===f:(r&f)===f){f!==0&&f===aa&&(Ba=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Na=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Ul|=o,e.lanes=o,e.memoizedState=d}}function Ua(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Wa(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ua(n[e],t)}var Ga=ie(null),Ka=ie(0);function qa(e,t){e=Vl,R(Ka,e),R(Ga,t),Vl=e|t.baseLanes}function Ja(){R(Ka,Vl),R(Ga,Ga.current)}function Ya(){Vl=Ka.current,L(Ga),L(Ka)}var Xa=ie(null),Za=null;function Qa(e){var t=e.alternate;R(ro,ro.current&1),R(Xa,e),Za===null&&(t===null||Ga.current!==null||t.memoizedState!==null)&&(Za=e)}function $a(e){R(ro,ro.current),R(Xa,e),Za===null&&(Za=e)}function eo(e){e.tag===22?(R(ro,ro.current),R(Xa,e),Za===null&&(Za=e)):to(e)}function to(){R(ro,ro.current),R(Xa,Xa.current)}function no(e){L(Xa),Za===e&&(Za=null),L(ro)}var ro=ie(0);function io(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ao=0,q=null,J=null,oo=null,so=!1,co=!1,lo=!1,uo=0,fo=0,po=null,mo=0;function ho(){throw Error(i(321))}function go(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!hr(e[n],t[n]))return!1;return!0}function _o(e,t,n,r,i,a){return ao=a,q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?Ps:Fs,lo=!1,a=n(r,i),lo=!1,co&&(a=yo(t,n,r,i)),vo(e),a}function vo(e){F.H=Ns;var t=J!==null&&J.next!==null;if(ao=0,oo=J=q=null,so=!1,fo=0,po=null,t)throw Error(i(300));e===null||Qs||(e=e.dependencies,e!==null&&Ki(e)&&(Qs=!0))}function yo(e,t,n,r){q=e;var a=0;do{if(co&&(po=null),fo=0,co=!1,25<=a)throw Error(i(301));if(a+=1,oo=J=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}F.H=Is,o=t(n,r)}while(co);return o}function bo(){var e=F.H,t=e.useState()[0];return t=typeof t.then==`function`?Do(t):t,e=e.useState()[0],(J===null?null:J.memoizedState)!==e&&(q.flags|=1024),t}function xo(){var e=uo!==0;return uo=0,e}function So(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Co(e){if(so){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}so=!1}ao=0,oo=J=q=null,co=!1,fo=uo=0,po=null}function wo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return oo===null?q.memoizedState=oo=e:oo=oo.next=e,oo}function To(){if(J===null){var e=q.alternate;e=e===null?null:e.memoizedState}else e=J.next;var t=oo===null?q.memoizedState:oo.next;if(t!==null)oo=t,J=e;else{if(e===null)throw q.alternate===null?Error(i(467)):Error(i(310));J=e,e={memoizedState:J.memoizedState,baseState:J.baseState,baseQueue:J.baseQueue,queue:J.queue,next:null},oo===null?q.memoizedState=oo=e:oo=oo.next=e}return oo}function Eo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Do(e){var t=fo;return fo+=1,po===null&&(po=[]),e=ba(po,e,t),t=q,(oo===null?t.memoizedState:oo.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?Ps:Fs),e}function Oo(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Do(e);if(e.$$typeof===C)return Ji(e)}throw Error(i(438,String(e)))}function ko(e){var t=null,n=q.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=q.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Eo(),q.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=A;return t.index++,n}function Ao(e,t){return typeof t==`function`?t(e):t}function jo(e){return Mo(To(),J,e)}function Mo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(ao&f)===f:(Z&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===aa&&(d=!0);else if((ao&p)===p){u=u.next,p===aa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,q.lanes|=p,Ul|=p;f=u.action,lo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,q.lanes|=f,Ul|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!hr(o,e.memoizedState)&&(Qs=!0,d&&(n=oa,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function No(e){var t=To(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);hr(o,t.memoizedState)||(Qs=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Po(e,t,n){var r=q,a=To(),o=K;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!hr((J||a).memoizedState,n);if(s&&(a.memoizedState=n,Qs=!0),a=a.queue,as(Lo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||oo!==null&&oo.memoizedState.tag&1){if(r.flags|=2048,es(9,{destroy:void 0},Io.bind(null,r,a,n,t),null),Il===null)throw Error(i(349));o||ao&127||Fo(r,t,n)}return n}function Fo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=q.updateQueue,t===null?(t=Eo(),q.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Io(e,t,n,r){t.value=n,t.getSnapshot=r,Ro(t)&&zo(e)}function Lo(e,t,n){return n(function(){Ro(t)&&zo(e)})}function Ro(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!hr(e,n)}catch{return!0}}function zo(e){var t=Xr(e,2);t!==null&&pu(t,e,2)}function Bo(e){var t=wo();if(typeof e==`function`){var n=e;if(e=n(),lo){Fe(!0);try{n()}finally{Fe(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ao,lastRenderedState:e},t}function Vo(e,t,n,r){return e.baseState=n,Mo(e,J,typeof r==`function`?r:Ao)}function Ho(e,t,n,r,a){if(As(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};F.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Uo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Uo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=F.T,o={};F.T=o;try{var s=n(i,r),c=F.S;c!==null&&c(o,s),Wo(e,t,s)}catch(n){Ko(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),F.T=a}}else try{a=n(i,r),Wo(e,t,a)}catch(n){Ko(e,t,n)}}function Wo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Go(e,t,n)},function(n){return Ko(e,t,n)}):Go(e,t,n)}function Go(e,t,n){t.status=`fulfilled`,t.value=n,qo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Uo(e,n)))}function Ko(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,qo(t),t=t.next;while(t!==r)}e.action=null}function qo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Jo(e,t){return t}function Yo(e,t){if(K){var n=Il.formState;if(n!==null){a:{var r=q;if(K){if(Di){b:{for(var i=Di,a=ki;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Di=cf(i.nextSibling),r=i.data===`F!`;break a}}ji(r)}r=!1}r&&(t=n[0])}}return n=wo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jo,lastRenderedState:t},n.queue=r,n=Ds.bind(null,q,r),r.dispatch=n,r=Bo(!1),a=ks.bind(null,q,!1,r.queue),r=wo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ho.bind(null,q,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Xo(e){return Zo(To(),J,e)}function Zo(e,t,n){if(t=Mo(e,t,Jo)[0],e=jo(Ao)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Do(t)}catch(e){throw e===ha?_a:e}else r=t;t=To();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(q.flags|=2048,es(9,{destroy:void 0},Qo.bind(null,i,n),null)),[r,a,e]}function Qo(e,t){e.action=t}function $o(e){var t=To(),n=J;if(n!==null)return Zo(t,n,e);To(),t=t.memoizedState,n=To();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function es(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=q.updateQueue,t===null&&(t=Eo(),q.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ts(){return To().memoizedState}function ns(e,t,n,r){var i=wo();q.flags|=e,i.memoizedState=es(1|t,{destroy:void 0},n,r===void 0?null:r)}function rs(e,t,n,r){var i=To();r=r===void 0?null:r;var a=i.memoizedState.inst;J!==null&&r!==null&&go(r,J.memoizedState.deps)?i.memoizedState=es(t,a,n,r):(q.flags|=e,i.memoizedState=es(1|t,a,n,r))}function is(e,t){ns(8390656,8,e,t)}function as(e,t){rs(2048,8,e,t)}function os(e){q.flags|=4;var t=q.updateQueue;if(t===null)t=Eo(),q.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ss(e){var t=To().memoizedState;return os({ref:t,nextImpl:e}),function(){if(Y&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function cs(e,t){return rs(4,2,e,t)}function ls(e,t){return rs(4,4,e,t)}function us(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ds(e,t,n){n=n==null?null:n.concat([e]),rs(4,4,us.bind(null,t,e),n)}function fs(){}function ps(e,t){var n=To();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&go(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ms(e,t){var n=To();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&go(t,r[1]))return r[0];if(r=e(),lo){Fe(!0);try{e()}finally{Fe(!1)}}return n.memoizedState=[r,t],r}function hs(e,t,n){return n===void 0||ao&1073741824&&!(Z&261930)?e.memoizedState=t:(e.memoizedState=n,e=fu(),q.lanes|=e,Ul|=e,n)}function gs(e,t,n,r){return hr(n,t)?n:Ga.current===null?!(ao&42)||ao&1073741824&&!(Z&261930)?(Qs=!0,e.memoizedState=n):(e=fu(),q.lanes|=e,Ul|=e,t):(e=hs(e,n,r),hr(e,t)||(Qs=!0),e)}function _s(e,t,n,r,i){var a=I.p;I.p=a!==0&&8>a?a:8;var o=F.T,s={};F.T=s,ks(e,!1,t,n);try{var c=i(),l=F.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Os(e,t,la(c,r),du(e)):Os(e,t,r,du(e))}catch(n){Os(e,t,{then:function(){},status:`rejected`,reason:n},du())}finally{I.p=a,o!==null&&s.types!==null&&(o.types=s.types),F.T=o}}function vs(){}function ys(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=bs(e).queue;_s(e,a,t,te,n===null?vs:function(){return xs(e),n(r)})}function bs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:te,baseState:te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ao,lastRenderedState:te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ao,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function xs(e){var t=bs(e);t.next===null&&(t=e.alternate.memoizedState),Os(e,t.next.queue,{},du())}function Ss(){return Ji(Qf)}function Cs(){return To().memoizedState}function ws(){return To().memoizedState}function Ts(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=du();e=Ia(n);var r=La(t,e,n);r!==null&&(pu(r,t,n),Ra(r,t,n)),t={cache:ta()},e.payload=t;return}t=t.return}}function Es(e,t,n){var r=du();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},As(e)?js(t,n):(n=Yr(e,t,n,r),n!==null&&(pu(n,e,r),Ms(n,t,r)))}function Ds(e,t,n){Os(e,t,n,du())}function Os(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(As(e))js(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,hr(s,o))return Jr(e,t,i,0),Il===null&&qr(),!1}catch{}if(n=Yr(e,t,i,r),n!==null)return pu(n,e,r),Ms(n,t,r),!0}return!1}function ks(e,t,n,r){if(r={lane:2,revertLane:ud(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},As(e)){if(t)throw Error(i(479))}else t=Yr(e,n,r,2),t!==null&&pu(t,e,2)}function As(e){var t=e.alternate;return e===q||t!==null&&t===q}function js(e,t){co=so=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ms(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Qe(e,n)}}var Ns={readContext:Ji,use:Oo,useCallback:ho,useContext:ho,useEffect:ho,useImperativeHandle:ho,useLayoutEffect:ho,useInsertionEffect:ho,useMemo:ho,useReducer:ho,useRef:ho,useState:ho,useDebugValue:ho,useDeferredValue:ho,useTransition:ho,useSyncExternalStore:ho,useId:ho,useHostTransitionStatus:ho,useFormState:ho,useActionState:ho,useOptimistic:ho,useMemoCache:ho,useCacheRefresh:ho};Ns.useEffectEvent=ho;var Ps={readContext:Ji,use:Oo,useCallback:function(e,t){return wo().memoizedState=[e,t===void 0?null:t],e},useContext:Ji,useEffect:is,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ns(4194308,4,us.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ns(4194308,4,e,t)},useInsertionEffect:function(e,t){ns(4,2,e,t)},useMemo:function(e,t){var n=wo();t=t===void 0?null:t;var r=e();if(lo){Fe(!0);try{e()}finally{Fe(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=wo();if(n!==void 0){var i=n(t);if(lo){Fe(!0);try{n(t)}finally{Fe(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Es.bind(null,q,e),[r.memoizedState,e]},useRef:function(e){var t=wo();return e={current:e},t.memoizedState=e},useState:function(e){e=Bo(e);var t=e.queue,n=Ds.bind(null,q,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:fs,useDeferredValue:function(e,t){return hs(wo(),e,t)},useTransition:function(){var e=Bo(!1);return e=_s.bind(null,q,e.queue,!0,!1),wo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=q,a=wo();if(K){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Il===null)throw Error(i(349));Z&127||Fo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,is(Lo.bind(null,r,o,e),[e]),r.flags|=2048,es(9,{destroy:void 0},Io.bind(null,r,o,n,t),null),n},useId:function(){var e=wo(),t=Il.identifierPrefix;if(K){var n=bi,r=yi;n=(r&~(1<<32-Ie(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=uo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=mo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ss,useFormState:Yo,useActionState:Yo,useOptimistic:function(e){var t=wo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ks.bind(null,q,!0,n),n.dispatch=t,[e,t]},useMemoCache:ko,useCacheRefresh:function(){return wo().memoizedState=Ts.bind(null,q)},useEffectEvent:function(e){var t=wo(),n={impl:e};return t.memoizedState=n,function(){if(Y&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Fs={readContext:Ji,use:Oo,useCallback:ps,useContext:Ji,useEffect:as,useImperativeHandle:ds,useInsertionEffect:cs,useLayoutEffect:ls,useMemo:ms,useReducer:jo,useRef:ts,useState:function(){return jo(Ao)},useDebugValue:fs,useDeferredValue:function(e,t){return gs(To(),J.memoizedState,e,t)},useTransition:function(){var e=jo(Ao)[0],t=To().memoizedState;return[typeof e==`boolean`?e:Do(e),t]},useSyncExternalStore:Po,useId:Cs,useHostTransitionStatus:Ss,useFormState:Xo,useActionState:Xo,useOptimistic:function(e,t){return Vo(To(),J,e,t)},useMemoCache:ko,useCacheRefresh:ws};Fs.useEffectEvent=ss;var Is={readContext:Ji,use:Oo,useCallback:ps,useContext:Ji,useEffect:as,useImperativeHandle:ds,useInsertionEffect:cs,useLayoutEffect:ls,useMemo:ms,useReducer:No,useRef:ts,useState:function(){return No(Ao)},useDebugValue:fs,useDeferredValue:function(e,t){var n=To();return J===null?hs(n,e,t):gs(n,J.memoizedState,e,t)},useTransition:function(){var e=No(Ao)[0],t=To().memoizedState;return[typeof e==`boolean`?e:Do(e),t]},useSyncExternalStore:Po,useId:Cs,useHostTransitionStatus:Ss,useFormState:$o,useActionState:$o,useOptimistic:function(e,t){var n=To();return J===null?(n.baseState=e,[e,n.queue.dispatch]):Vo(n,J,e,t)},useMemoCache:ko,useCacheRefresh:ws};Is.useEffectEvent=ss;function Ls(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Rs={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=du(),i=Ia(r);i.payload=t,n!=null&&(i.callback=n),t=La(e,i,r),t!==null&&(pu(t,e,r),Ra(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=du(),i=Ia(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=La(e,i,r),t!==null&&(pu(t,e,r),Ra(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=du(),r=Ia(n);r.tag=2,t!=null&&(r.callback=t),t=La(e,r,n),t!==null&&(pu(t,e,n),Ra(t,e,n))}};function zs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!gr(n,r)||!gr(i,a):!0}function Bs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Rs.enqueueReplaceState(t,t.state,null)}function Vs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Hs(e){Ur(e)}function Us(e){console.error(e)}function Ws(e){Ur(e)}function Gs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ks(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function qs(e,t,n){return n=Ia(n),n.tag=3,n.payload={element:null},n.callback=function(){Gs(e,t)},n}function Js(e){return e=Ia(e),e.tag=3,e}function Ys(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ks(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ks(t,n,r),typeof i!=`function`&&(tu===null?tu=new Set([this]):tu.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Xs(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Gi(t,n,a,!0),n=Xa.current,n!==null){switch(n.tag){case 31:case 13:return Za===null?Tu():n.alternate===null&&Hl===0&&(Hl=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===va?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Wu(e,r,a)),!1;case 22:return n.flags|=65536,r===va?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Wu(e,r,a)),!1}throw Error(i(435,n.tag))}return Wu(e,r,a),Tu(),!1}if(K)return t=Xa.current,t===null?(r!==Ai&&(t=Error(i(423),{cause:r}),Li(di(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=di(r,n),a=qs(e.stateNode,r,a),za(e,a),Hl!==4&&(Hl=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Ai&&(e=Error(i(422),{cause:r}),Li(di(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=di(o,n),Jl===null?Jl=[o]:Jl.push(o),Hl!==4&&(Hl=2),t===null)return!0;r=di(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=qs(n.stateNode,r,e),za(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(tu===null||!tu.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Js(a),Ys(a,e,n,r),za(n,a),!1}n=n.return}while(n!==null);return!1}var Zs=Error(i(461)),Qs=!1;function $s(e,t,n,r){t.child=e===null?Ma(t,null,n,r):ja(t,e.child,n,r)}function ec(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return qi(t),r=_o(e,t,n,o,a,i),s=xo(),e!==null&&!Qs?(So(e,t,i),wc(e,t,i)):(K&&s&&Ci(t),t.flags|=1,$s(e,t,r,i),t.child)}function tc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!ni(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,nc(e,t,a,r,i)):(e=ai(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Tc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?gr:n,n(o,r)&&e.ref===t.ref)return wc(e,t,i)}return t.flags|=1,e=ri(a,r),e.ref=t.ref,e.return=t,t.child=e}function nc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(gr(a,r)&&e.ref===t.ref)if(Qs=!1,t.pendingProps=r=a,Tc(e,i))e.flags&131072&&(Qs=!0);else return t.lanes=e.lanes,wc(e,t,i)}return uc(e,t,n,r,i)}function rc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return ac(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&pa(t,a===null?null:a.cachePool),a===null?Ja():qa(t,a),eo(t);else return r=t.lanes=536870912,ac(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&pa(t,null),Ja(),to(t)):(pa(t,a.cachePool),qa(t,a),to(t),t.memoizedState=null);return $s(e,t,i,n),t.child}function ic(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function ac(e,t,n,r,i){var a=fa();return a=a===null?null:{parent:ea._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&pa(t,null),Ja(),eo(t),e!==null&&Gi(e,t,r,!0),t.childLanes=i,null}function oc(e,t){return t=yc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function sc(e,t,n){return ja(t,e.child,null,n),e=oc(t,t.pendingProps),e.flags|=2,no(t),t.memoizedState=null,e}function cc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(K){if(r.mode===`hidden`)return e=oc(t,r),t.lanes=536870912,ic(null,e);if($a(t),(e=Di)?(e=rf(e,ki),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:vi===null?null:{id:yi,overflow:bi},retryLane:536870912,hydrationErrors:null},n=ci(e),n.return=t,t.child=n,Ei=t,Di=null)):e=null,e===null)throw ji(t);return t.lanes=536870912,null}return oc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if($a(t),a)if(t.flags&256)t.flags&=-257,t=sc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(Qs||Gi(e,t,n,!1),a=(n&e.childLanes)!==0,Qs||a){if(r=Il,r!==null&&(s=$e(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Xr(e,s),pu(r,e,s),Zs;Tu(),t=sc(e,t,n)}else e=o.treeContext,Di=cf(s.nextSibling),Ei=t,K=!0,Oi=null,ki=!1,e!==null&&Ti(t,e),t=oc(t,r),t.flags|=4096;return t}return e=ri(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function lc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function uc(e,t,n,r,i){return qi(t),n=_o(e,t,n,r,void 0,i),r=xo(),e!==null&&!Qs?(So(e,t,i),wc(e,t,i)):(K&&r&&Ci(t),t.flags|=1,$s(e,t,n,i),t.child)}function dc(e,t,n,r,i,a){return qi(t),t.updateQueue=null,n=yo(t,r,n,i),vo(e),r=xo(),e!==null&&!Qs?(So(e,t,a),wc(e,t,a)):(K&&r&&Ci(t),t.flags|=1,$s(e,t,n,a),t.child)}function fc(e,t,n,r,i){if(qi(t),t.stateNode===null){var a=$r,o=n.contextType;typeof o==`object`&&o&&(a=Ji(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Rs,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Pa(t),o=n.contextType,a.context=typeof o==`object`&&o?Ji(o):$r,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Ls(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Rs.enqueueReplaceState(a,a.state,null),Ha(t,r,a,i),Va(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Vs(n,s);a.props=c;var l=a.context,u=n.contextType;o=$r,typeof u==`object`&&u&&(o=Ji(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Bs(t,a,r,o),Na=!1;var f=t.memoizedState;a.state=f,Ha(t,r,a,i),Va(),l=t.memoizedState,s||f!==l||Na?(typeof d==`function`&&(Ls(t,n,d,r),l=t.memoizedState),(c=Na||zs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Fa(e,t),o=t.memoizedProps,u=Vs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=$r,typeof l==`object`&&l&&(c=Ji(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Bs(t,a,r,c),Na=!1,f=t.memoizedState,a.state=f,Ha(t,r,a,i),Va();var p=t.memoizedState;o!==d||f!==p||Na||e!==null&&e.dependencies!==null&&Ki(e.dependencies)?(typeof s==`function`&&(Ls(t,n,s,r),p=t.memoizedState),(u=Na||zs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ki(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,lc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ja(t,e.child,null,i),t.child=ja(t,null,n,i)):$s(e,t,n,i),t.memoizedState=a.state,e=t.child):e=wc(e,t,i),e}function pc(e,t,n,r){return Fi(),t.flags|=256,$s(e,t,n,r),t.child}var mc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hc(e){return{baseLanes:e,cachePool:ma()}}function gc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Kl),e}function _c(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(ro.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(K){if(a?Qa(t):to(t),(e=Di)?(e=rf(e,ki),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:vi===null?null:{id:yi,overflow:bi},retryLane:536870912,hydrationErrors:null},n=ci(e),n.return=t,t.child=n,Ei=t,Di=null)):e=null,e===null)throw ji(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(to(t),a=t.mode,c=yc({mode:`hidden`,children:c},a),r=oi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=hc(n),r.childLanes=gc(e,s,n),t.memoizedState=mc,ic(null,r)):(Qa(t),vc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(Qa(t),t.flags&=-257,t=bc(e,t,n)):t.memoizedState===null?(to(t),c=r.fallback,a=t.mode,r=yc({mode:`visible`,children:r.children},a),c=oi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,ja(t,e.child,null,n),r=t.child,r.memoizedState=hc(n),r.childLanes=gc(e,s,n),t.memoizedState=mc,t=ic(null,r)):(to(t),t.child=e.child,t.flags|=128,t=null);else if(Qa(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Li({value:r,source:null,stack:null}),t=bc(e,t,n)}else if(Qs||Gi(e,t,n,!1),s=(n&e.childLanes)!==0,Qs||s){if(s=Il,s!==null&&(r=$e(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,Xr(e,r),pu(s,e,r),Zs;af(c)||Tu(),t=bc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Di=cf(c.nextSibling),Ei=t,K=!0,Oi=null,ki=!1,e!==null&&Ti(t,e),t=vc(t,r.children),t.flags|=4096);return t}return a?(to(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=ri(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=oi(c,a,n,null),c.flags|=2):c=ri(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,ic(null,r),r=t.child,c=e.child.memoizedState,c===null?c=hc(n):(a=c.cachePool,a===null?a=ma():(l=ea._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=gc(e,s,n),t.memoizedState=mc,ic(e.child,r)):(Qa(t),n=e.child,e=n.sibling,n=ri(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function vc(e,t){return t=yc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function yc(e,t){return e=ti(22,e,null,t),e.lanes=0,e}function bc(e,t,n){return ja(t,e.child,null,n),e=vc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function xc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ui(e.return,t,n)}function Sc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Cc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=ro.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,R(ro,o),$s(e,t,r,n),r=K?hi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&xc(e,n,t);else if(e.tag===19)xc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&io(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Sc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&io(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Sc(t,!0,n,null,a,r);break;case`together`:Sc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function wc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ul|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Gi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=ri(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ri(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Tc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&Ki(e))):!0}function Ec(e,t,n){switch(t.tag){case 3:le(t,t.stateNode.containerInfo),Vi(t,ea,e.memoizedState.cache),Fi();break;case 27:case 5:de(t);break;case 4:le(t,t.stateNode.containerInfo);break;case 10:Vi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,$a(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(Qa(t),e=wc(e,t,n),e===null?null:e.sibling):_c(e,t,n):(Qa(t),t.flags|=128,null);Qa(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(Gi(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Cc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),R(ro,ro.current),r)break;return null;case 22:return t.lanes=0,rc(e,t,n,t.pendingProps);case 24:Vi(t,ea,e.memoizedState.cache)}return wc(e,t,n)}function Dc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Qs=!0;else{if(!Tc(e,n)&&!(t.flags&128))return Qs=!1,Ec(e,t,n);Qs=!!(e.flags&131072)}else Qs=!1,K&&t.flags&1048576&&Si(t,hi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=xa(t.elementType),t.type=e,typeof e==`function`)ni(e)?(r=Vs(e,r),t.tag=1,t=fc(null,t,e,r,n)):(t.tag=0,t=uc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=ec(null,t,e,r,n);break a}else if(a===D){t.tag=14,t=tc(null,t,e,r,n);break a}}throw t=P(e)||e,Error(i(306,t,``))}}return t;case 0:return uc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Vs(r,t.pendingProps),fc(e,t,r,a,n);case 3:a:{if(le(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Fa(e,t),Ha(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Vi(t,ea,r),r!==o.cache&&Wi(t,[ea],n,!0),Va(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=pc(e,t,r,n);break a}else if(r!==a){a=di(Error(i(424)),t),Li(a),t=pc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(Di=cf(e.firstChild),Ei=t,K=!0,Oi=null,ki=!0,n=Ma(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Fi(),r===a){t=wc(e,t,n);break a}$s(e,t,r,n)}t=t.child}return t;case 26:return lc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:K||(n=t.type,e=t.pendingProps,r=Bd(se.current).createElement(n),r[it]=t,r[at]=e,Pd(r,n,e),gt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return de(t),e===null&&K&&(r=t.stateNode=ff(t.type,t.pendingProps,se.current),Ei=t,ki=!0,a=Di,Zd(t.type)?(lf=a,Di=cf(r.firstChild)):Di=a),$s(e,t,t.pendingProps.children,n),lc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&K&&((a=r=Di)&&(r=tf(r,t.type,t.pendingProps,ki),r===null?a=!1:(t.stateNode=r,Ei=t,Di=cf(r.firstChild),ki=!1,a=!0)),a||ji(t)),de(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=_o(e,t,bo,null,null,n),Qf._currentValue=a),lc(e,t),$s(e,t,r,n),t.child;case 6:return e===null&&K&&((e=n=Di)&&(n=nf(n,t.pendingProps,ki),n===null?e=!1:(t.stateNode=n,Ei=t,Di=null,e=!0)),e||ji(t)),null;case 13:return _c(e,t,n);case 4:return le(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ja(t,null,r,n):$s(e,t,r,n),t.child;case 11:return ec(e,t,t.type,t.pendingProps,n);case 7:return $s(e,t,t.pendingProps,n),t.child;case 8:return $s(e,t,t.pendingProps.children,n),t.child;case 12:return $s(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Vi(t,t.type,r.value),$s(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,qi(t),a=Ji(a),r=r(a),t.flags|=1,$s(e,t,r,n),t.child;case 14:return tc(e,t,t.type,t.pendingProps,n);case 15:return nc(e,t,t.type,t.pendingProps,n);case 19:return Cc(e,t,n);case 31:return cc(e,t,n);case 22:return rc(e,t,n,t.pendingProps);case 24:return qi(t),r=Ji(ea),e===null?(a=fa(),a===null&&(a=Il,o=ta(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Pa(t),Vi(t,ea,a)):((e.lanes&n)!==0&&(Fa(e,t),Ha(t,null,null,n),Va()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Vi(t,ea,r),r!==a.cache&&Wi(t,[ea],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Vi(t,ea,r))),$s(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Oc(e){e.flags|=4}function kc(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Su())e.flags|=8192;else throw Sa=va,ga}else e.flags&=-16777217}function Ac(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(Su())e.flags|=8192;else throw Sa=va,ga}function jc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:qe(),e.lanes|=t,ql|=t)}function Mc(e,t){if(!K)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Nc(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Pc(e,t,n){var r=t.pendingProps;switch(wi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Nc(t),null;case 1:return Nc(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Hi(ea),ue(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Pi(t)?Oc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ii())),Nc(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Oc(t),o===null?(Nc(t),kc(t,a,null,r,n)):(Nc(t),Ac(t,o))):o?o===e.memoizedState?(Nc(t),t.flags&=-16777217):(Oc(t),Nc(t),Ac(t,o)):(e=e.memoizedProps,e!==r&&Oc(t),Nc(t),kc(t,a,e,r,n)),null;case 27:if(z(t),n=se.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Oc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Nc(t),null}e=ae.current,Pi(t)?Mi(t,e):(e=ff(a,r,n),t.stateNode=e,Oc(t))}return Nc(t),null;case 5:if(z(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Oc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Nc(t),null}if(o=ae.current,Pi(t))Mi(t,o);else{var s=Bd(se.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[it]=t,o[at]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Oc(t)}}return Nc(t),kc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Oc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=se.current,Pi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Ei,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[it]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||jd(e.nodeValue,n)),e||ji(t,!0)}else e=Bd(e).createTextNode(r),e[it]=t,t.stateNode=e}return Nc(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Pi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[it]=t}else Fi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Nc(t),e=!1}else n=Ii(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(no(t),t):(no(t),null);if(t.flags&128)throw Error(i(558))}return Nc(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Pi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[it]=t}else Fi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Nc(t),a=!1}else a=Ii(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(no(t),t):(no(t),null)}return no(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),jc(t,t.updateQueue),Nc(t),null);case 4:return ue(),e===null&&xd(t.stateNode.containerInfo),Nc(t),null;case 10:return Hi(t.type),Nc(t),null;case 19:if(L(ro),r=t.memoizedState,r===null)return Nc(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)Mc(r,!1);else{if(Hl!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=io(e),o!==null){for(t.flags|=128,Mc(r,!1),e=o.updateQueue,t.updateQueue=e,jc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ii(n,e),n=n.sibling;return R(ro,ro.current&1|2),K&&xi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&we()>$l&&(t.flags|=128,a=!0,Mc(r,!1),t.lanes=4194304)}else{if(!a)if(e=io(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,jc(t,e),Mc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!K)return Nc(t),null}else 2*we()-r.renderingStartTime>$l&&n!==536870912&&(t.flags|=128,a=!0,Mc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(Nc(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=we(),e.sibling=null,n=ro.current,R(ro,a?n&1|2:n&1),K&&xi(t,r.treeForkCount),e);case 22:case 23:return no(t),Ya(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(Nc(t),t.subtreeFlags&6&&(t.flags|=8192)):Nc(t),n=t.updateQueue,n!==null&&jc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&L(da),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Hi(ea),Nc(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Fc(e,t){switch(wi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Hi(ea),ue(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return z(t),null;case 31:if(t.memoizedState!==null){if(no(t),t.alternate===null)throw Error(i(340));Fi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(no(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Fi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return L(ro),null;case 4:return ue(),null;case 10:return Hi(t.type),null;case 22:case 23:return no(t),Ya(),e!==null&&L(da),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Hi(ea),null;case 25:return null;default:return null}}function Ic(e,t){switch(wi(t),t.tag){case 3:Hi(ea),ue();break;case 26:case 27:case 5:z(t);break;case 4:ue();break;case 31:t.memoizedState!==null&&no(t);break;case 13:no(t);break;case 19:L(ro);break;case 10:Hi(t.type);break;case 22:case 23:no(t),Ya(),e!==null&&L(da);break;case 24:Hi(ea)}}function Lc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Uu(t,t.return,e)}}function Rc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Uu(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Uu(t,t.return,e)}}function zc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Wa(t,n)}catch(t){Uu(e,e.return,t)}}}function Bc(e,t,n){n.props=Vs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Uu(e,t,n)}}function Vc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Uu(e,t,n)}}function Hc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Uu(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Uu(e,t,n)}else n.current=null}function Uc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Uu(e,e.return,t)}}function Wc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[at]=t}catch(t){Uu(e,e.return,t)}}function Gc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Kc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Gc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Yt));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(qc(e,t,n),e=e.sibling;e!==null;)qc(e,t,n),e=e.sibling}function Jc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Jc(e,t,n),e=e.sibling;e!==null;)Jc(e,t,n),e=e.sibling}function Yc(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[it]=e,t[at]=n}catch(t){Uu(e,e.return,t)}}var Xc=!1,Zc=!1,Qc=!1,$c=typeof WeakSet==`function`?WeakSet:Set,el=null;function tl(e,t){if(e=e.containerInfo,Rd=sp,e=br(e),xr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,el=t;el!==null;)if(t=el,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,el=e;else for(;el!==null;){switch(t=el,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Vs(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Uu(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,el=e;break}el=t.return}}function nl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:_l(e,n),r&4&&Lc(5,n);break;case 1:if(_l(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Uu(n,n.return,e)}else{var i=Vs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Uu(n,n.return,e)}}r&64&&zc(n),r&512&&Vc(n,n.return);break;case 3:if(_l(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Wa(e,t)}catch(e){Uu(n,n.return,e)}}break;case 27:t===null&&r&4&&Yc(n);case 26:case 5:_l(e,n),t===null&&r&4&&Uc(n),r&512&&Vc(n,n.return);break;case 12:_l(e,n);break;case 31:_l(e,n),r&4&&cl(e,n);break;case 13:_l(e,n),r&4&&ll(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=qu.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||Xc,!r){t=t!==null&&t.memoizedState!==null||Zc,i=Xc;var a=Zc;Xc=r,(Zc=t)&&!a?yl(e,n,(n.subtreeFlags&8772)!=0):_l(e,n),Xc=i,Zc=a}break;case 30:break;default:_l(e,n)}}function rl(e){var t=e.alternate;t!==null&&(e.alternate=null,rl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&dt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var il=null,al=!1;function ol(e,t,n){for(n=n.child;n!==null;)sl(e,t,n),n=n.sibling}function sl(e,t,n){if(Pe&&typeof Pe.onCommitFiberUnmount==`function`)try{Pe.onCommitFiberUnmount(Ne,n)}catch{}switch(n.tag){case 26:Zc||Hc(n,t),ol(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Zc||Hc(n,t);var r=il,i=al;Zd(n.type)&&(il=n.stateNode,al=!1),ol(e,t,n),pf(n.stateNode),il=r,al=i;break;case 5:Zc||Hc(n,t);case 6:if(r=il,i=al,il=null,ol(e,t,n),il=r,al=i,il!==null)if(al)try{(il.nodeType===9?il.body:il.nodeName===`HTML`?il.ownerDocument.body:il).removeChild(n.stateNode)}catch(e){Uu(n,t,e)}else try{il.removeChild(n.stateNode)}catch(e){Uu(n,t,e)}break;case 18:il!==null&&(al?(e=il,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(il,n.stateNode));break;case 4:r=il,i=al,il=n.stateNode.containerInfo,al=!0,ol(e,t,n),il=r,al=i;break;case 0:case 11:case 14:case 15:Rc(2,n,t),Zc||Rc(4,n,t),ol(e,t,n);break;case 1:Zc||(Hc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Bc(n,t,r)),ol(e,t,n);break;case 21:ol(e,t,n);break;case 22:Zc=(r=Zc)||n.memoizedState!==null,ol(e,t,n),Zc=r;break;default:ol(e,t,n)}}function cl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Uu(t,t.return,e)}}}function ll(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Uu(t,t.return,e)}}function ul(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new $c),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new $c),t;default:throw Error(i(435,e.tag))}}function dl(e,t){var n=ul(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Ju.bind(null,e,t);t.then(r,r)}})}function fl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){il=c.stateNode,al=!1;break a}break;case 5:il=c.stateNode,al=!1;break a;case 3:case 4:il=c.stateNode.containerInfo,al=!0;break a}c=c.return}if(il===null)throw Error(i(160));sl(o,s,a),il=null,al=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ml(t,e),t=t.sibling}var pl=null;function ml(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:fl(t,e),hl(e),r&4&&(Rc(3,e,e.return),Lc(3,e),Rc(5,e,e.return));break;case 1:fl(t,e),hl(e),r&512&&(Zc||n===null||Hc(n,n.return)),r&64&&Xc&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=pl;if(fl(t,e),hl(e),r&512&&(Zc||n===null||Hc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[ut]||o[it]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[it]=e,gt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[it]=e,gt(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Wc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:fl(t,e),hl(e),r&512&&(Zc||n===null||Hc(n,n.return)),n!==null&&r&4&&Wc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(fl(t,e),hl(e),r&512&&(Zc||n===null||Hc(n,n.return)),e.flags&32){a=e.stateNode;try{Vt(a,``)}catch(t){Uu(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Wc(e,a,n===null?a:n.memoizedProps)),r&1024&&(Qc=!0);break;case 6:if(fl(t,e),hl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Uu(e,e.return,t)}}break;case 3:if(Bf=null,a=pl,pl=gf(t.containerInfo),fl(t,e),pl=a,hl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Uu(e,e.return,t)}Qc&&(Qc=!1,gl(e));break;case 4:r=pl,pl=gf(e.stateNode.containerInfo),fl(t,e),hl(e),pl=r;break;case 12:fl(t,e),hl(e);break;case 31:fl(t,e),hl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,dl(e,r)));break;case 13:fl(t,e),hl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Zl=we()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,dl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=Xc,d=Zc;if(Xc=u||a,Zc=d||l,fl(t,e),Zc=d,Xc=u,hl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||Xc||Zc||vl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Uu(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Uu(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Uu(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,dl(e,n))));break;case 19:fl(t,e),hl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,dl(e,r)));break;case 30:break;case 21:break;default:fl(t,e),hl(e)}}function hl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Gc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;Jc(e,Kc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Vt(o,``),n.flags&=-33),Jc(e,Kc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;qc(e,Kc(e),s);break;default:throw Error(i(161))}}catch(t){Uu(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function gl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;gl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function _l(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)nl(e,t.alternate,t),t=t.sibling}function vl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Rc(4,t,t.return),vl(t);break;case 1:Hc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Bc(t,t.return,n),vl(t);break;case 27:pf(t.stateNode);case 26:case 5:Hc(t,t.return),vl(t);break;case 22:t.memoizedState===null&&vl(t);break;case 30:vl(t);break;default:vl(t)}e=e.sibling}}function yl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:yl(i,a,n),Lc(4,a);break;case 1:if(yl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Uu(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Ua(c[i],s)}catch(e){Uu(r,r.return,e)}}n&&o&64&&zc(a),Vc(a,a.return);break;case 27:Yc(a);case 26:case 5:yl(i,a,n),n&&r===null&&o&4&&Uc(a),Vc(a,a.return);break;case 12:yl(i,a,n);break;case 31:yl(i,a,n),n&&o&4&&cl(i,a);break;case 13:yl(i,a,n),n&&o&4&&ll(i,a);break;case 22:a.memoizedState===null&&yl(i,a,n),Vc(a,a.return);break;case 30:break;default:yl(i,a,n)}t=t.sibling}}function bl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&na(n))}function xl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&na(e))}function Sl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Cl(e,t,n,r),t=t.sibling}function Cl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Sl(e,t,n,r),i&2048&&Lc(9,t);break;case 1:Sl(e,t,n,r);break;case 3:Sl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&na(e)));break;case 12:if(i&2048){Sl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Uu(t,t.return,e)}}else Sl(e,t,n,r);break;case 31:Sl(e,t,n,r);break;case 13:Sl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Sl(e,t,n,r):(a._visibility|=2,wl(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?Sl(e,t,n,r):Tl(e,t),i&2048&&bl(o,t);break;case 24:Sl(e,t,n,r),i&2048&&xl(t.alternate,t);break;default:Sl(e,t,n,r)}}function wl(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:wl(a,o,s,c,i),Lc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,wl(a,o,s,c,i)):u._visibility&2?wl(a,o,s,c,i):Tl(a,o),i&&l&2048&&bl(o.alternate,o);break;case 24:wl(a,o,s,c,i),i&&l&2048&&xl(o.alternate,o);break;default:wl(a,o,s,c,i)}t=t.sibling}}function Tl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Tl(n,r),i&2048&&bl(r.alternate,r);break;case 24:Tl(n,r),i&2048&&xl(r.alternate,r);break;default:Tl(n,r)}t=t.sibling}}var El=8192;function Dl(e,t,n){if(e.subtreeFlags&El)for(e=e.child;e!==null;)Ol(e,t,n),e=e.sibling}function Ol(e,t,n){switch(e.tag){case 26:Dl(e,t,n),e.flags&El&&e.memoizedState!==null&&Gf(n,pl,e.memoizedState,e.memoizedProps);break;case 5:Dl(e,t,n);break;case 3:case 4:var r=pl;pl=gf(e.stateNode.containerInfo),Dl(e,t,n),pl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=El,El=16777216,Dl(e,t,n),El=r):Dl(e,t,n));break;default:Dl(e,t,n)}}function kl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Al(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];el=r,Nl(r,e)}kl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)jl(e),e=e.sibling}function jl(e){switch(e.tag){case 0:case 11:case 15:Al(e),e.flags&2048&&Rc(9,e,e.return);break;case 3:Al(e);break;case 12:Al(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ml(e)):Al(e);break;default:Al(e)}}function Ml(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];el=r,Nl(r,e)}kl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Rc(8,t,t.return),Ml(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ml(t));break;default:Ml(t)}e=e.sibling}}function Nl(e,t){for(;el!==null;){var n=el;switch(n.tag){case 0:case 11:case 15:Rc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:na(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,el=r;else a:for(n=e;el!==null;){r=el;var i=r.sibling,a=r.return;if(rl(r),r===n){el=null;break a}if(i!==null){i.return=a,el=i;break a}el=a}}}var Pl={getCacheForType:function(e){var t=Ji(ea),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ji(ea).controller.signal}},Fl=typeof WeakMap==`function`?WeakMap:Map,Y=0,Il=null,X=null,Z=0,Q=0,Ll=null,Rl=!1,zl=!1,Bl=!1,Vl=0,Hl=0,Ul=0,Wl=0,Gl=0,Kl=0,ql=0,Jl=null,Yl=null,Xl=!1,Zl=0,Ql=0,$l=1/0,eu=null,tu=null,nu=0,ru=null,iu=null,au=0,ou=0,su=null,cu=null,lu=0,uu=null;function du(){return Y&2&&Z!==0?Z&-Z:F.T===null?nt():ud()}function fu(){if(Kl===0)if(!(Z&536870912)||K){var e=Ve;Ve<<=1,!(Ve&3932160)&&(Ve=262144),Kl=e}else Kl=536870912;return e=Xa.current,e!==null&&(e.flags|=32),Kl}function pu(e,t,n){(e===Il&&(Q===2||Q===9)||e.cancelPendingCommit!==null)&&(bu(e,0),_u(e,Z,Kl,!1)),Ye(e,n),(!(Y&2)||e!==Il)&&(e===Il&&(!(Y&2)&&(Wl|=n),Hl===4&&_u(e,Z,Kl,!1)),nd(e))}function mu(e,t,n){if(Y&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||Ge(e,t),a=r?Ou(e,t):Eu(e,t,!0),o=r;do{if(a===0){zl&&!r&&_u(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!gu(n)){a=Eu(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Jl;var l=c.current.memoizedState.isDehydrated;if(l&&(bu(c,s).flags|=256),s=Eu(c,s,!1),s!==2){if(Bl&&!l){c.errorRecoveryDisabledLanes|=o,Wl|=o,a=4;break a}o=Yl,Yl=a,o!==null&&(Yl===null?Yl=o:Yl.push.apply(Yl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){bu(e,0),_u(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:_u(r,t,Kl,!Rl);break a;case 2:Yl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=Zl+300-we(),10<a)){if(_u(r,t,Kl,!Rl),We(r,0,!0)!==0)break a;au=t,r.timeoutHandle=Kd(hu.bind(null,r,n,Yl,eu,Xl,t,Kl,Wl,ql,Rl,o,`Throttled`,-0,0),a);break a}hu(r,n,Yl,eu,Xl,t,Kl,Wl,ql,Rl,o,null,-0,0)}}break}while(1);nd(e)}function hu(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Yt},Ol(t,a,d);var m=(a&62914560)===a?Zl-we():(a&4194048)===a?Ql-we():0;if(m=qf(d,m),m!==null){au=a,e.cancelPendingCommit=m(Fu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),_u(e,a,o,!l);return}}Fu(e,t,a,n,r,i,o,s,c)}function gu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!hr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function _u(e,t,n,r){t&=~Gl,t&=~Wl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ie(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Ze(e,n,t)}function vu(){return Y&6?!0:(rd(0,!1),!1)}function yu(){if(X!==null){if(Q===0)var e=X.return;else e=X,Bi=zi=null,Co(e),Ta=null,Ea=0,e=X;for(;e!==null;)Ic(e.alternate,e),e=e.return;X=null}}function bu(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),au=0,yu(),Il=e,X=n=ri(e.current,null),Z=t,Q=0,Ll=null,Rl=!1,zl=Ge(e,t),Bl=!1,ql=Kl=Gl=Wl=Ul=Hl=0,Yl=Jl=null,Xl=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Ie(r),a=1<<i;t|=e[i],r&=~a}return Vl=t,qr(),n}function xu(e,t){q=null,F.H=Ns,t===ha||t===_a?(t=Ca(),Q=3):t===ga?(t=Ca(),Q=4):Q=t===Zs?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Ll=t,X===null&&(Hl=1,Gs(e,di(t,e.current)))}function Su(){var e=Xa.current;return e===null?!0:(Z&4194048)===Z?Za===null:(Z&62914560)===Z||Z&536870912?e===Za:!1}function Cu(){var e=F.H;return F.H=Ns,e===null?Ns:e}function wu(){var e=F.A;return F.A=Pl,e}function Tu(){Hl=4,Rl||(Z&4194048)!==Z&&Xa.current!==null||(zl=!0),!(Ul&134217727)&&!(Wl&134217727)||Il===null||_u(Il,Z,Kl,!1)}function Eu(e,t,n){var r=Y;Y|=2;var i=Cu(),a=wu();(Il!==e||Z!==t)&&(eu=null,bu(e,t)),t=!1;var o=Hl;a:do try{if(Q!==0&&X!==null){var s=X,c=Ll;switch(Q){case 8:yu(),o=6;break a;case 3:case 2:case 9:case 6:Xa.current===null&&(t=!0);var l=Q;if(Q=0,Ll=null,Mu(e,s,c,l),n&&zl){o=0;break a}break;default:l=Q,Q=0,Ll=null,Mu(e,s,c,l)}}Du(),o=Hl;break}catch(t){xu(e,t)}while(1);return t&&e.shellSuspendCounter++,Bi=zi=null,Y=r,F.H=i,F.A=a,X===null&&(Il=null,Z=0,qr()),o}function Du(){for(;X!==null;)Au(X)}function Ou(e,t){var n=Y;Y|=2;var r=Cu(),a=wu();Il!==e||Z!==t?(eu=null,$l=we()+500,bu(e,t)):zl=Ge(e,t);a:do try{if(Q!==0&&X!==null){t=X;var o=Ll;b:switch(Q){case 1:Q=0,Ll=null,Mu(e,t,o,1);break;case 2:case 9:if(ya(o)){Q=0,Ll=null,ju(t);break}t=function(){Q!==2&&Q!==9||Il!==e||(Q=7),nd(e)},o.then(t,t);break a;case 3:Q=7;break a;case 4:Q=5;break a;case 7:ya(o)?(Q=0,Ll=null,ju(t)):(Q=0,Ll=null,Mu(e,t,o,7));break;case 5:var s=null;switch(X.tag){case 26:s=X.memoizedState;case 5:case 27:var c=X;if(s?Wf(s):c.stateNode.complete){Q=0,Ll=null;var l=c.sibling;if(l!==null)X=l;else{var u=c.return;u===null?X=null:(X=u,Nu(u))}break b}}Q=0,Ll=null,Mu(e,t,o,5);break;case 6:Q=0,Ll=null,Mu(e,t,o,6);break;case 8:yu(),Hl=6;break a;default:throw Error(i(462))}}ku();break}catch(t){xu(e,t)}while(1);return Bi=zi=null,F.H=r,F.A=a,Y=n,X===null?(Il=null,Z=0,qr(),Hl):0}function ku(){for(;X!==null&&!Se();)Au(X)}function Au(e){var t=Dc(e.alternate,e,Vl);e.memoizedProps=e.pendingProps,t===null?Nu(e):X=t}function ju(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=dc(n,t,t.pendingProps,t.type,void 0,Z);break;case 11:t=dc(n,t,t.pendingProps,t.type.render,t.ref,Z);break;case 5:Co(t);default:Ic(n,t),t=X=ii(t,Vl),t=Dc(n,t,Vl)}e.memoizedProps=e.pendingProps,t===null?Nu(e):X=t}function Mu(e,t,n,r){Bi=zi=null,Co(t),Ta=null,Ea=0;var i=t.return;try{if(Xs(e,i,t,n,Z)){Hl=1,Gs(e,di(n,e.current)),X=null;return}}catch(t){if(i!==null)throw X=i,t;Hl=1,Gs(e,di(n,e.current)),X=null;return}t.flags&32768?(K||r===1?e=!0:zl||Z&536870912?e=!1:(Rl=e=!0,(r===2||r===9||r===3||r===6)&&(r=Xa.current,r!==null&&r.tag===13&&(r.flags|=16384))),Pu(t,e)):Nu(t)}function Nu(e){var t=e;do{if(t.flags&32768){Pu(t,Rl);return}e=t.return;var n=Pc(t.alternate,t,Vl);if(n!==null){X=n;return}if(t=t.sibling,t!==null){X=t;return}X=t=e}while(t!==null);Hl===0&&(Hl=5)}function Pu(e,t){do{var n=Fc(e.alternate,e);if(n!==null){n.flags&=32767,X=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){X=e;return}X=e=n}while(e!==null);Hl=6,X=null}function Fu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Bu();while(nu!==0);if(Y&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=Kr,Xe(e,n,o,s,c,l),e===Il&&(X=Il=null,Z=0),iu=t,ru=e,au=n,ou=o,su=a,cu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Yu(Oe,function(){return Vu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=F.T,F.T=null,a=I.p,I.p=2,s=Y,Y|=4;try{tl(e,t,n)}finally{Y=s,I.p=a,F.T=r}}nu=1,Iu(),Lu(),Ru()}}function Iu(){if(nu===1){nu=0;var e=ru,t=iu,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=F.T,F.T=null;var r=I.p;I.p=2;var i=Y;Y|=4;try{ml(t,e);var a=zd,o=br(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&yr(s.ownerDocument.documentElement,s)){if(c!==null&&xr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=vr(s,h),v=vr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{Y=i,I.p=r,F.T=n}}e.current=t,nu=2}}function Lu(){if(nu===2){nu=0;var e=ru,t=iu,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=F.T,F.T=null;var r=I.p;I.p=2;var i=Y;Y|=4;try{nl(e,t.alternate,t)}finally{Y=i,I.p=r,F.T=n}}nu=3}}function Ru(){if(nu===4||nu===3){nu=0,Ce();var e=ru,t=iu,n=au,r=cu;t.subtreeFlags&10256||t.flags&10256?nu=5:(nu=0,iu=ru=null,zu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(tu=null),tt(n),t=t.stateNode,Pe&&typeof Pe.onCommitFiberRoot==`function`)try{Pe.onCommitFiberRoot(Ne,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=F.T,i=I.p,I.p=2,F.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{F.T=t,I.p=i}}au&3&&Bu(),nd(e),i=e.pendingLanes,n&261930&&i&42?e===uu?lu++:(lu=0,uu=e):lu=0,rd(0,!1)}}function zu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,na(t)))}function Bu(){return Iu(),Lu(),Ru(),Vu()}function Vu(){if(nu!==5)return!1;var e=ru,t=ou;ou=0;var n=tt(au),r=F.T,a=I.p;try{I.p=32>n?32:n,F.T=null,n=su,su=null;var o=ru,s=au;if(nu=0,iu=ru=null,au=0,Y&6)throw Error(i(331));var c=Y;if(Y|=4,jl(o.current),Cl(o,o.current,s,n),Y=c,rd(0,!1),Pe&&typeof Pe.onPostCommitFiberRoot==`function`)try{Pe.onPostCommitFiberRoot(Ne,o)}catch{}return!0}finally{I.p=a,F.T=r,zu(e,t)}}function Hu(e,t,n){t=di(n,t),t=qs(e.stateNode,t,2),e=La(e,t,2),e!==null&&(Ye(e,2),nd(e))}function Uu(e,t,n){if(e.tag===3)Hu(e,e,n);else for(;t!==null;){if(t.tag===3){Hu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(tu===null||!tu.has(r))){e=di(n,e),n=Js(2),r=La(t,n,2),r!==null&&(Ys(n,r,t,e),Ye(r,2),nd(r));break}}t=t.return}}function Wu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Fl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Bl=!0,i.add(n),e=Gu.bind(null,e,t,n),t.then(e,e))}function Gu(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Il===e&&(Z&n)===n&&(Hl===4||Hl===3&&(Z&62914560)===Z&&300>we()-Zl?!(Y&2)&&bu(e,0):Gl|=n,ql===Z&&(ql=0)),nd(e)}function Ku(e,t){t===0&&(t=qe()),e=Xr(e,t),e!==null&&(Ye(e,t),nd(e))}function qu(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ku(e,n)}function Ju(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),Ku(e,n)}function Yu(e,t){return be(e,t)}var Xu=null,Zu=null,Qu=!1,$u=!1,ed=!1,td=0;function nd(e){e!==Zu&&e.next===null&&(Zu===null?Xu=Zu=e:Zu=Zu.next=e),$u=!0,Qu||(Qu=!0,ld())}function rd(e,t){if(!ed&&$u){ed=!0;do for(var n=!1,r=Xu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ie(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,cd(r,a))}else a=Z,a=We(r,r===Il?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||Ge(r,a)||(n=!0,cd(r,a));r=r.next}while(n);ed=!1}}function id(){ad()}function ad(){$u=Qu=!1;var e=0;td!==0&&Gd()&&(e=td);for(var t=we(),n=null,r=Xu;r!==null;){var i=r.next,a=od(r,t);a===0?(r.next=null,n===null?Xu=i:n.next=i,i===null&&(Zu=n)):(n=r,(e!==0||a&3)&&($u=!0)),r=i}nu!==0&&nu!==5||rd(e,!1),td!==0&&(td=0)}function od(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ie(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Ke(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Il,n=Z,n=We(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Q===2||Q===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&xe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Ge(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&xe(r),tt(n)){case 2:case 8:n=De;break;case 32:n=Oe;break;case 268435456:n=Ae;break;default:n=Oe}return r=sd.bind(null,e),n=be(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&xe(r),e.callbackPriority=2,e.callbackNode=null,2}function sd(e,t){if(nu!==0&&nu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Bu()&&e.callbackNode!==n)return null;var r=Z;return r=We(e,e===Il?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(mu(e,r,t),od(e,we()),e.callbackNode!=null&&e.callbackNode===n?sd.bind(null,e):null)}function cd(e,t){if(Bu())return null;mu(e,t,!0)}function ld(){Yd(function(){Y&6?be(Ee,id):ad()})}function ud(){if(td===0){var e=aa;e===0&&(e=Be,Be<<=1,!(Be&261888)&&(Be=256)),td=e}return td}function dd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Jt(``+e)}function fd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function pd(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=dd((i[at]||null).action),o=r.submitter;o&&(t=(t=o[at]||null)?dd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new _n(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(td!==0){var e=o?fd(i,o):new FormData(i);ys(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?fd(i,o):new FormData(i),ys(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var md=0;md<Vr.length;md++){var hd=Vr[md];Hr(hd.toLowerCase(),`on`+(hd[0].toUpperCase()+hd.slice(1)))}Hr(Nr,`onAnimationEnd`),Hr(Pr,`onAnimationIteration`),Hr(Fr,`onAnimationStart`),Hr(`dblclick`,`onDoubleClick`),Hr(`focusin`,`onFocus`),Hr(`focusout`,`onBlur`),Hr(Ir,`onTransitionRun`),Hr(Lr,`onTransitionStart`),Hr(Rr,`onTransitionCancel`),Hr(zr,`onTransitionEnd`),bt(`onMouseEnter`,[`mouseout`,`mouseover`]),bt(`onMouseLeave`,[`mouseout`,`mouseover`]),bt(`onPointerEnter`,[`pointerout`,`pointerover`]),bt(`onPointerLeave`,[`pointerout`,`pointerover`]),yt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),yt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),yt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),yt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),yt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),yt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var gd=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),_d=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(gd));function vd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Ur(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Ur(e)}i.currentTarget=null,a=c}}}}function $(e,t){var n=t[ot];n===void 0&&(n=t[ot]=new Set);var r=e+`__bubble`;n.has(r)||(Sd(t,e,2,!1),n.add(r))}function yd(e,t,n){var r=0;t&&(r|=4),Sd(n,e,r,t)}var bd=`_reactListening`+Math.random().toString(36).slice(2);function xd(e){if(!e[bd]){e[bd]=!0,_t.forEach(function(t){t!==`selectionchange`&&(_d.has(t)||yd(t,!1,e),yd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[bd]||(t[bd]=!0,yd(`selectionchange`,!1,t))}}function Sd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!on||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Cd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=ft(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}nn(function(){var r=a,i=Zt(n),s=[];a:{var c=Br.get(e);if(c!==void 0){var l=_n,u=e;switch(e){case`keypress`:if(fn(n)===0)break a;case`keydown`:case`keyup`:l=Pn;break;case`focusin`:u=`focus`,l=En;break;case`focusout`:u=`blur`,l=En;break;case`beforeblur`:case`afterblur`:l=En;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=wn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Tn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=In;break;case Nr:case Pr:case Fr:l=Dn;break;case zr:l=Ln;break;case`scroll`:case`scrollend`:l=yn;break;case`wheel`:l=Rn;break;case`copy`:case`cut`:case`paste`:l=U;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Fn;break;case`toggle`:case`beforetoggle`:l=zn}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=rn(m,p),g!=null&&d.push(wd(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==Xt&&(u=n.relatedTarget||n.fromElement)&&(ft(u)||u[V]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?ft(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=wn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Fn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:mt(l),h=u==null?c:mt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,ft(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Ed,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Dd(s,c,l,d,!1),u!==null&&f!==null&&Dd(s,f,u,d,!0)}}a:{if(c=r?mt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=ir;else if(Qn(c))if(G)v=pr;else{v=dr;var y=ur}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Gt(r.elementType)&&(v=ir):v=fr;if(v&&=v(e,r)){$n(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Lt(c,`number`,c.value)}switch(y=r?mt(r):window,e){case`focusin`:(Qn(y)||y.contentEditable===`true`)&&(Cr=y,wr=r,Tr=null);break;case`focusout`:Tr=wr=Cr=null;break;case`mousedown`:Er=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Er=!1,Dr(s,n,i);break;case`selectionchange`:if(Sr)break;case`keydown`:case`keyup`:Dr(s,n,i)}var b;if(Vn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else W?qn(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(Wn&&n.locale!==`ko`&&(W||x!==`onCompositionStart`?x===`onCompositionEnd`&&W&&(b=dn()):(cn=i,ln=`value`in cn?cn.value:cn.textContent,W=!0)),y=Td(r,x),0<y.length&&(x=new On(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=Jn(n),b!==null&&(x.data=b)))),(b=Un?Yn(e,n):Xn(e,n))&&(x=Td(r,`onBeforeInput`),0<x.length&&(y=new On(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),pd(s,e,r,n,i)}vd(s,t)})}function wd(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Td(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=rn(e,n),i!=null&&r.unshift(wd(e,i,a)),i=rn(e,t),i!=null&&r.push(wd(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Ed(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Dd(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=rn(n,a),l!=null&&o.unshift(wd(n,l,c))):i||(l=rn(n,a),l!=null&&o.push(wd(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Od=/\r\n?/g,kd=/\u0000|\uFFFD/g;function Ad(e){return(typeof e==`string`?e:``+e).replace(Od,`
`).replace(kd,``)}function jd(e,t){return t=Ad(t),Ad(e)===t}function Md(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Vt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Vt(e,``+r);break;case`className`:Et(e,`class`,r);break;case`tabIndex`:Et(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Et(e,n,r);break;case`style`:Wt(e,r,o);break;case`data`:if(t!==`object`){Et(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Jt(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&Md(e,t,`name`,a.name,a,null),Md(e,t,`formEncType`,a.formEncType,a,null),Md(e,t,`formMethod`,a.formMethod,a,null),Md(e,t,`formTarget`,a.formTarget,a,null)):(Md(e,t,`encType`,a.encType,a,null),Md(e,t,`method`,a.method,a,null),Md(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Jt(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Yt);break;case`onScroll`:r!=null&&$(`scroll`,e);break;case`onScrollEnd`:r!=null&&$(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Jt(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:$(`beforetoggle`,e),$(`toggle`,e),Tt(e,`popover`,r);break;case`xlinkActuate`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Dt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Dt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Dt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Tt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=Kt.get(n)||n,Tt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:Wt(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Vt(e,r):(typeof r==`number`||typeof r==`bigint`)&&Vt(e,``+r);break;case`onScroll`:r!=null&&$(`scroll`,e);break;case`onScrollEnd`:r!=null&&$(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=Yt);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!vt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[at]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Tt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:$(`error`,e),$(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:Md(e,t,o,s,n,null)}}a&&Md(e,t,`srcSet`,n.srcSet,n,null),r&&Md(e,t,`src`,n.src,n,null);return;case`input`:$(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:Md(e,t,r,d,n,null)}}It(e,o,c,l,u,s,a,!1);return;case`select`:for(a in $(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:Md(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Rt(e,!!r,n,!0):Rt(e,!!r,t,!1);return;case`textarea`:for(s in $(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:Md(e,t,s,c,n,null)}Bt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:Md(e,t,l,r,n,null)}return;case`dialog`:$(`beforetoggle`,e),$(`toggle`,e),$(`cancel`,e),$(`close`,e);break;case`iframe`:case`object`:$(`load`,e);break;case`video`:case`audio`:for(r=0;r<gd.length;r++)$(gd[r],e);break;case`image`:$(`error`,e),$(`load`,e);break;case`details`:$(`toggle`,e);break;case`embed`:case`source`:case`link`:$(`error`,e),$(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:Md(e,t,u,r,n,null)}return;default:if(Gt(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&Md(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||Md(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&Md(e,t,p,m,r,f)}}Ft(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||Md(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&Md(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Rt(e,!!n,n?[]:``,!1):Rt(e,!!n,t,!0)):Rt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:Md(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&Md(e,t,s,a,r,o)}zt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:Md(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:Md(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&Md(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:Md(e,t,u,p,r,m)}return;default:if(Gt(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&Md(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||Md(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[ut]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),dt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[ut])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);dt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=I.d;I.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=vu();return e||t}function yf(e){var t=pt(e);t!==null&&t.tag===5&&t.type===`form`?xs(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=H(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),gt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+H(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+H(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+H(n.imageSizes)+`"]`)):i+=`[href="`+H(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),gt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+H(r)+`"][href="`+H(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),gt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=ht(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);gt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=ht(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),gt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=ht(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),gt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=se.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=ht(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=ht(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=ht(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+H(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),gt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+H(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+H(n.href)+`"]`);if(r)return t.instance=r,gt(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),gt(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,gt(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),gt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,gt(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),gt(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[ut]||a[it]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,gt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),gt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:C,Provider:null,Consumer:null,_currentValue:te,_currentValue2:te,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Je(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Je(0),this.hiddenUpdates=Je(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ti(3,null,null,t),e.current=a,a.stateNode=e,t=ta(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Pa(a),e}function tp(e){return e?(e=$r,e):$r}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ia(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=La(e,r,t),n!==null&&(pu(n,e,t),Ra(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=Xr(e,67108864);t!==null&&pu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=du();t=et(t);var n=Xr(e,t);n!==null&&pu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=F.T;F.T=null;var a=I.p;try{I.p=2,up(e,t,n,r)}finally{I.p=a,F.T=i}}function lp(e,t,n,r){var i=F.T;F.T=null;var a=I.p;try{I.p=8,up(e,t,n,r)}finally{I.p=a,F.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)Cd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=pt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=Ue(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ie(o);s.entanglements[1]|=c,o&=~c}nd(a),!(Y&6)&&($l=we()+500,rd(0,!1))}}break;case 31:case 13:s=Xr(a,2),s!==null&&pu(s,a,2),vu(),ip(a,2)}if(a=dp(r),a===null&&Cd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Cd(e,t,r,null,n)}}function dp(e){return e=Zt(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=ft(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Te()){case Ee:return 2;case De:return 8;case Oe:case ke:return 32;case Ae:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=pt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=ft(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,rt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,rt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Xt=r,n.target.dispatchEvent(r),Xt=null}else return t=pt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=pt(n);a!==null&&(e.splice(t,3),t-=3,ys(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[at]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[at]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,du(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),vu(),t[V]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=nt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.7`)throw Error(i(527,Lp,`19.2.7`));I.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.7`,rendererPackageName:`react-dom`,currentDispatcherRef:F,reconcilerVersion:`19.2.7`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ne=zp.inject(Rp),Pe=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Hs,s=Us,c=Ws;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[V]=t.current,xd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=`modulepreload`,v=function(e){return`/`+e},y={},b=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=v(t,n),t=s(t),t in y)return;y[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:_,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},x=c(u(),1),S=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,C=/^[\\/]{2}/;function w(e,t){return t+e.replace(/\\/g,`/`)}var T=`popstate`;function E(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function D(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return M(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:N(t)}return ee(t,n,null,e)}function O(e,t){if(e===!1||e==null)throw Error(t)}function k(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function A(){return Math.random().toString(36).substring(2,10)}function j(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function M(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?P(t):t,state:n,key:t&&t.key||r||A(),mask:i}}function N({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function P(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ee(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=E(e)?e:M(h.location,e,t);n&&n(r,e),l=u()+1;let d=j(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=E(e)?e:M(h.location,e,t);n&&n(r,e),l=u();let i=j(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return F(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(T,d),c=e,()=>{i.removeEventListener(T,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function F(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),O(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:N(t);return i=i.replace(/ $/,`%20`),!n&&C.test(i)&&(i=r+i),new URL(i,r)}function I(e,t,n=`/`){return te(e,t,n,!1)}function te(e,t,n,r,i){let a=ve((typeof t==`string`?P(t):t).pathname||`/`,n);if(a==null)return null;let o=i??re(e),s=null,c=_e(a);for(let e=0;s==null&&e<o.length;++e)s=pe(o[e],c,r);return s}function ne(e,t){let{route:n,pathname:r,params:i}=e;return{id:n.id,pathname:r,params:i,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function re(e){let t=ie(e);return R(t),t}function ie(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;O(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Ee([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(O(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),ie(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:z(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=ge(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of L(e.path))a(e,t,!0,n)}),t}function L(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=L(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function R(e){e.sort((e,t)=>e.score===t.score?fe(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var ae=/^:[\w-]+$/,oe=3,se=2,ce=1,le=10,ue=-2,de=e=>e===`*`;function z(e,t){let n=e.split(`/`),r=n.length;return n.some(de)&&(r+=ue),t&&(r+=se),n.filter(e=>!de(e)).reduce((e,t)=>e+(ae.test(t)?oe:t===``?ce:le),r)}function fe(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function pe(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?he(u,l,s.matcher,s.compiledParams):me(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=me({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Ee([a,d.pathname]),pathnameBase:Oe(Ee([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Ee([a,d.pathnameBase]))}return o}function me(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=ge(e.path,e.caseSensitive,e.end);return he(e,t,n,r)}function he(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return n&&!i?e[t]=void 0:e[t]=(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function ge(e,t=!1,n=!0){k(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function _e(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return k(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function ve(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function ye(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?P(e):e,a;return n?(n=Te(n),a=n.startsWith(`/`)?be(n.substring(1),`/`):be(n,t)):a=t,{pathname:a,search:ke(r),hash:Ae(i)}}function be(e,t){let n=De(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function xe(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Se(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Ce(e){let t=Se(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function we(e,t,n,r=!1){let i;typeof e==`string`?i=P(e):(i={...e},O(!i.pathname||!i.pathname.includes(`?`),xe(`?`,`pathname`,`search`,i)),O(!i.pathname||!i.pathname.includes(`#`),xe(`#`,`pathname`,`hash`,i)),O(!i.search||!i.search.includes(`#`),xe(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=ye(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Te=e=>e.replace(/[\\/]{2,}/g,`/`),Ee=e=>Te(e.join(`/`)),De=e=>e.replace(/\/+$/,``),Oe=e=>De(e).replace(/^\/*/,`/`),ke=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ae=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,je=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Me(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ne(e){return Ee(e.map(e=>e.route.path).filter(Boolean))||`/`}var Pe=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Fe(e,t){let n=e;if(typeof n!=`string`||!S.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Pe)try{let e=new URL(window.location.href),r=C.test(n)?new URL(w(n,e.protocol)):new URL(n),a=ve(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{k(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Ie=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Ie);var Le=[`GET`,...Ie];new Set(Le);var Re=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function ze(e){try{return Re.includes(new URL(e).protocol)}catch{return!1}}var Be=x.createContext(null);Be.displayName=`DataRouter`;var Ve=x.createContext(null);Ve.displayName=`DataRouterState`;var He=x.createContext(!1);function Ue(){return x.useContext(He)}var We=x.createContext({isTransitioning:!1});We.displayName=`ViewTransition`;var Ge=x.createContext(new Map);Ge.displayName=`Fetchers`;var Ke=x.createContext(null);Ke.displayName=`Await`;var qe=x.createContext(null);qe.displayName=`Navigation`;var Je=x.createContext(null);Je.displayName=`Location`;var Ye=x.createContext({outlet:null,matches:[],isDataRoute:!1});Ye.displayName=`Route`;var Xe=x.createContext(null);Xe.displayName=`RouteError`;var Ze=`REACT_ROUTER_ERROR`,Qe=`REDIRECT`,$e=`ROUTE_ERROR_RESPONSE`;function et(e){if(e.startsWith(`${Ze}:${Qe}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function tt(e){if(e.startsWith(`${Ze}:${$e}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new je(t.status,t.statusText,t.data)}catch{}}function nt(e,{relative:t}={}){O(rt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=x.useContext(qe),{hash:i,pathname:a,search:o}=ut(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Ee([n,a])),r.createHref({pathname:s,search:o,hash:i})}function rt(){return x.useContext(Je)!=null}function B(){return O(rt(),`useLocation() may be used only in the context of a <Router> component.`),x.useContext(Je).location}var it=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function at(e){x.useContext(qe).static||x.useLayoutEffect(e)}function V(){let{isDataRoute:e}=x.useContext(Ye);return e?kt():ot()}function ot(){O(rt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=x.useContext(Be),{basename:t,navigator:n}=x.useContext(qe),{matches:r}=x.useContext(Ye),{pathname:i}=B(),a=JSON.stringify(Ce(r)),o=x.useRef(!1);return at(()=>{o.current=!0}),x.useCallback((r,s={})=>{if(k(o.current,it),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=we(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Ee([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}var st=x.createContext(null);function ct(e){let t=x.useContext(Ye).outlet;return x.useMemo(()=>t&&x.createElement(st.Provider,{value:e},t),[t,e])}function lt(){let{matches:e}=x.useContext(Ye);return e[e.length-1]?.params??{}}function ut(e,{relative:t}={}){let{matches:n}=x.useContext(Ye),{pathname:r}=B(),i=JSON.stringify(Ce(n));return x.useMemo(()=>we(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function dt(e,t){return ft(e,t)}function ft(e,t,n){O(rt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=x.useContext(qe),{matches:i}=x.useContext(Ye),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;jt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=B(),d;if(t){let e=typeof t==`string`?P(t):t;O(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):I(e,{pathname:p});k(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),k(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=yt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Ee([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Ee([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?x.createElement(Je.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function pt(){let e=Ot(),t=Me(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=x.createElement(x.Fragment,null,x.createElement(`p`,null,`💿 Hey developer 👋`),x.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,x.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,x.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),x.createElement(x.Fragment,null,x.createElement(`h2`,null,`Unexpected Application Error!`),x.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?x.createElement(`pre`,{style:i},n):null,o)}var mt=x.createElement(pt,null),ht=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=tt(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:x.createElement(Ye.Provider,{value:this.props.routeContext},x.createElement(Xe.Provider,{value:e,children:this.props.component}));return this.context?x.createElement(_t,{error:e},t):t}};ht.contextType=He;var gt=new WeakMap;function _t({children:e,error:t}){let{basename:n}=x.useContext(qe);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=et(t.digest);if(e){let r=gt.get(t);if(r)throw r;let i=Fe(e.location,n),a=i.absoluteURL||i.to;if(ze(a))throw Error(`Invalid redirect location`);if(Pe&&!gt.get(t))if(i.isExternal||e.reloadDocument)window.location.href=a;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw gt.set(t,n),n}return x.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${a}`})}}return e}function vt({routeContext:e,match:t,children:n}){let r=x.useContext(Be);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(Ye.Provider,{value:e},n)}function yt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);O(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ne(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||mt,o&&(s<0&&c===0?(jt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?x.createElement(n.route.Component,null):n.route.element?n.route.element:e,x.createElement(vt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?x.createElement(ht,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function bt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function xt(e){let t=x.useContext(Be);return O(t,bt(e)),t}function St(e){let t=x.useContext(Ve);return O(t,bt(e)),t}function Ct(e){let t=x.useContext(Ye);return O(t,bt(e)),t}function wt(e){let t=Ct(e),n=t.matches[t.matches.length-1];return O(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Tt(){return wt(`useRouteId`)}function Et(){let e=St(`useNavigation`);return x.useMemo(()=>{let{matches:t,historyAction:n,...r}=e.navigation;return r},[e.navigation])}function Dt(){let{matches:e,loaderData:t}=St(`useMatches`);return x.useMemo(()=>e.map(e=>ne(e,t)),[e,t])}function Ot(){let e=x.useContext(Xe),t=St(`useRouteError`),n=wt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function kt(){let{router:e}=xt(`useNavigate`),t=wt(`useNavigate`),n=x.useRef(!1);return at(()=>{n.current=!0}),x.useCallback(async(r,i={})=>{k(n.current,it),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var At={};function jt(e,t,n){!t&&!At[e]&&(At[e]=!0,k(!1,n))}x.memo(Mt);function Mt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return ft(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Nt({to:e,replace:t,state:n,relative:r}){O(rt(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i}=x.useContext(qe);k(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:a}=x.useContext(Ye),{pathname:o}=B(),s=V(),c=we(e,Ce(a),o,r===`path`),l=JSON.stringify(c);return x.useEffect(()=>{s(JSON.parse(l),{replace:t,state:n,relative:r})},[s,l,r,t,n]),null}function Pt(e){return ct(e.context)}function H(e){O(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Ft({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){O(!rt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=x.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=P(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=x.useMemo(()=>{let e=ve(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return k(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:x.createElement(qe.Provider,{value:c},x.createElement(Je.Provider,{children:t,value:h}))}function It({children:e,location:t}){return dt(Lt(e),t)}x.Component;function Lt(e,t=[]){let n=[];return x.Children.forEach(e,(e,r)=>{if(!x.isValidElement(e))return;let i=[...t,r];if(e.type===x.Fragment){n.push.apply(n,Lt(e.props.children,i));return}O(e.type===H,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),O(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Lt(e.props.children,i)),n.push(a)}),n}var Rt=`get`,zt=`application/x-www-form-urlencoded`;function Bt(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Vt(e){return Bt(e)&&e.tagName.toLowerCase()===`button`}function Ht(e){return Bt(e)&&e.tagName.toLowerCase()===`form`}function Ut(e){return Bt(e)&&e.tagName.toLowerCase()===`input`}function Wt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Gt(e,t){return e.button===0&&(!t||t===`_self`)&&!Wt(e)}function Kt(e=``){return new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function qt(e,t){let n=Kt(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var Jt=null;function Yt(){if(Jt===null)try{new FormData(document.createElement(`form`),0),Jt=!1}catch{Jt=!0}return Jt}var Xt=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function Zt(e){return e!=null&&!Xt.has(e)?(k(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${zt}"`),null):e}function Qt(e,t){let n,r,i,a,o;if(Ht(e)){let o=e.getAttribute(`action`);r=o?ve(o,t):null,n=e.getAttribute(`method`)||Rt,i=Zt(e.getAttribute(`enctype`))||zt,a=new FormData(e)}else if(Vt(e)||Ut(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?ve(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Rt,i=Zt(e.getAttribute(`formenctype`))||Zt(o.getAttribute(`enctype`))||zt,a=new FormData(o,e),!Yt()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Bt(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Rt,r=null,i=zt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var $t={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},en=/[&><\u2028\u2029]/g;function tn(e){return e.replace(en,e=>$t[e])}function nn(e,t){if(e===!1||e==null)throw Error(t)}function rn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return n?i.pathname.endsWith(`/`)?i.pathname=`${i.pathname}_.${r}`:i.pathname=`${i.pathname}.${r}`:i.pathname===`/`?i.pathname=`_root.${r}`:t&&ve(i.pathname,t)===`/`?i.pathname=`${De(t)}/_root.${r}`:i.pathname=`${De(i.pathname)}.${r}`,i}async function an(e,t){if(e.id in t)return t[e.id];try{let n=await b(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function on(e){return e!=null&&typeof e.page==`string`}function sn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function cn(e,t,n){return pn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await an(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(sn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function ln(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function un(e,t,{includeHydrateFallback:n}={}){return dn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function dn(e){return[...new Set(e)]}function fn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function pn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!on(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(fn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function mn(){let e=x.useContext(Be);return nn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function hn(){let e=x.useContext(Ve);return nn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var gn=x.createContext(void 0);gn.displayName=`FrameworkContext`;function _n(){let e=x.useContext(gn);return nn(e,`You must render this element inside a <HydratedRouter> element`),e}function vn(e,t){let n=x.useContext(gn),[r,i]=x.useState(!1),[a,o]=x.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=x.useRef(null);x.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),x.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:yn(s,p),onBlur:yn(c,m),onMouseEnter:yn(l,p),onMouseLeave:yn(u,m),onTouchStart:yn(d,p)}]:[a,f,{}]:[!1,f,{}]}function yn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function bn({page:e,...t}){let n=Ue(),{nonce:r}=_n(),{router:i}=mn(),a=x.useMemo(()=>I(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?x.createElement(Sn,{page:e,matches:a,...t}):x.createElement(Cn,{page:e,matches:a,...t})):null}function xn(e){let{manifest:t,routeModules:n}=_n(),[r,i]=x.useState([]);return x.useEffect(()=>{let r=!1;return cn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Sn({page:e,matches:t,...n}){let r=B(),{future:i}=_n(),{basename:a}=mn(),o=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=rn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return x.createElement(x.Fragment,null,o.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Cn({page:e,matches:t,...n}){let r=B(),{future:i,manifest:a,routeModules:o}=_n(),{basename:s}=mn(),{loaderData:c,matches:l}=hn(),u=x.useMemo(()=>ln(e,t,l,a,r,`data`),[e,t,l,a,r]),d=x.useMemo(()=>ln(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=rn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=x.useMemo(()=>un(d,a),[d,a]),m=xn(d);return x.createElement(x.Fragment,null,f.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>x.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>x.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function wn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}x.Component;var Tn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Tn&&(window.__reactRouterVersion=`7.18.1`)}catch{}function En({basename:e,children:t,useTransitions:n,window:r}){let i=x.useRef();i.current??=D({window:r,v5Compat:!0});let a=i.current,[o,s]=x.useState({action:a.action,location:a.location}),c=x.useCallback(e=>{n===!1?s(e):x.startTransition(()=>s(e))},[n]);return x.useLayoutEffect(()=>a.listen(c),[a,c]),x.createElement(Ft,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}function Dn({basename:e,children:t,history:n,useTransitions:r}){let[i,a]=x.useState({action:n.action,location:n.location}),o=x.useCallback(e=>{r===!1?a(e):x.startTransition(()=>a(e))},[r]);return x.useLayoutEffect(()=>n.listen(o),[n,o]),x.createElement(Ft,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:n,useTransitions:r})}Dn.displayName=`unstable_HistoryRouter`;var U=x.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=x.useContext(qe),v=typeof l==`string`&&S.test(l),y=Fe(l,h);l=y.to;let b=nt(l,{relative:r}),C=B(),w=null;if(o){let e=we(o,[],C.mask?C.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Ee([h,e.pathname])),w=g.createHref(e)}let[T,E,D]=vn(n,p),O=Pn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_});function k(t){e&&e(t),t.defaultPrevented||O(t)}let A=!(y.isExternal||i),j=x.createElement(`a`,{...p,...D,href:(A?w:void 0)||y.absoluteURL||b,onClick:A?k:e,ref:wn(m,E),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return T&&!v?x.createElement(x.Fragment,null,j,x.createElement(bn,{page:b})):j});U.displayName=`Link`;var On=x.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=ut(a,{relative:c.relative}),d=B(),f=x.useContext(Ve),{navigator:p,basename:m}=x.useContext(qe),h=f!=null&&Gn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=ve(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,S=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),C={isActive:b,isPending:S,isTransitioning:h},w=b?e:void 0,T;T=typeof n==`function`?n(C):[n,b?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let E=typeof i==`function`?i(C):i;return x.createElement(U,{...c,"aria-current":w,className:T,ref:l,style:E,to:a,viewTransition:o},typeof s==`function`?s(C):s)});On.displayName=`NavLink`;var kn=x.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Rt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=x.useContext(qe),g=Rn(),_=zn(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&S.test(s);return x.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?x.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});kn.displayName=`Form`;function An({getKey:e,storageKey:t,...n}){let r=x.useContext(gn),{basename:i}=x.useContext(qe),a=B(),o=Dt();Un({getKey:e,storageKey:t});let s=x.useMemo(()=>{if(!r||!e)return null;let t=Hn(a,o,i,e);return t===a.key?null:t},[]);if(!r||r.isSpaMode)return null;let c=((e,t)=>{if(!window.history.state||!window.history.state.key){let e=Math.random().toString(32).slice(2);window.history.replaceState({key:e},``)}try{let n=JSON.parse(sessionStorage.getItem(e)||`{}`)[t||window.history.state.key];typeof n==`number`&&window.scrollTo(0,n)}catch(t){console.error(t),sessionStorage.removeItem(e)}}).toString();return n.nonce==null&&r?.nonce&&(n.nonce=r.nonce),x.createElement(`script`,{...n,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${c})(${tn(JSON.stringify(t||Bn))}, ${tn(JSON.stringify(s))})`}})}An.displayName=`ScrollRestoration`;function jn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Mn(e){let t=x.useContext(Be);return O(t,jn(e)),t}function Nn(e){let t=x.useContext(Ve);return O(t,jn(e)),t}function Pn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=V(),d=B(),f=ut(e,{relative:o});return x.useCallback(p=>{if(Gt(p,t)){p.preventDefault();let t=n===void 0?N(d)===N(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?x.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}function Fn(e){k(typeof URLSearchParams<`u`,"You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let t=x.useRef(Kt(e)),n=x.useRef(!1),r=B(),i=x.useMemo(()=>qt(r.search,n.current?null:t.current),[r.search]),a=V();return[i,x.useCallback((e,t)=>{let r=Kt(typeof e==`function`?e(new URLSearchParams(i)):e);n.current=!0,a(`?`+r,t)},[a,i])]}var In=0,Ln=()=>`__${String(++In)}__`;function Rn(){let{router:e}=Mn(`useSubmit`),{basename:t}=x.useContext(qe),n=Tt(),r=e.fetch,i=e.navigate;return x.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=Qt(e,t);if(a.navigate===!1){let e=a.fetcherKey||Ln();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function zn(e,{relative:t}={}){let{basename:n}=x.useContext(qe),r=x.useContext(Ye);O(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...ut(e||`.`,{relative:t})},o=B();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Ee([n,a.pathname])),N(a)}var Bn=`react-router-scroll-positions`,Vn={};function Hn(e,t,n,r){let i=null;return r&&(i=r(n===`/`?e:{...e,pathname:ve(e.pathname,n)||e.pathname},t)),i??=e.key,i}function Un({getKey:e,storageKey:t}={}){let{router:n}=Mn(`useScrollRestoration`),{restoreScrollPosition:r,preventScrollReset:i}=Nn(`useScrollRestoration`),{basename:a}=x.useContext(qe),o=B(),s=Dt(),c=Et();x.useEffect(()=>(window.history.scrollRestoration=`manual`,()=>{window.history.scrollRestoration=`auto`}),[]),Wn(x.useCallback(()=>{if(c.state===`idle`){let t=Hn(o,s,a,e);Vn[t]=window.scrollY}try{sessionStorage.setItem(t||Bn,JSON.stringify(Vn))}catch(e){k(!1,`Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)}window.history.scrollRestoration=`auto`},[c.state,e,a,o,s,t])),typeof document<`u`&&(x.useLayoutEffect(()=>{try{let e=sessionStorage.getItem(t||Bn);e&&(Vn=JSON.parse(e))}catch{}},[t]),x.useLayoutEffect(()=>{let t=n?.enableScrollRestoration(Vn,()=>window.scrollY,e?(t,n)=>Hn(t,n,a,e):void 0);return()=>t&&t()},[n,a,e]),x.useLayoutEffect(()=>{if(r!==!1){if(typeof r==`number`){window.scrollTo(0,r);return}try{if(o.hash){let e=document.getElementById(decodeURIComponent(o.hash.slice(1)));if(e){e.scrollIntoView();return}}}catch{k(!1,`"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)}i!==!0&&window.scrollTo(0,0)}},[o,r,i]))}function Wn(e,t){let{capture:n}=t||{};x.useEffect(()=>{let t=n==null?void 0:{capture:n};return window.addEventListener(`pagehide`,e,t),()=>{window.removeEventListener(`pagehide`,e,t)}},[e,n])}function Gn(e,{relative:t}={}){let n=x.useContext(We);O(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Mn(`useViewTransitionState`),i=ut(e,{relative:t});if(!n.isTransitioning)return!1;let a=ve(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=ve(n.nextLocation.pathname,r)||n.nextLocation.pathname;return me(i.pathname,o)!=null||me(i.pathname,a)!=null}var Kn=g(),qn=`data:image/webp;base64,UklGRtQLAABXRUJQVlA4WAoAAAAgAAAA6wAAcwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg5gkAAFA2AJ0BKuwAdAA+MRiKQ6IhoRJLTGwgAwSyt34+TNWCB/ANK65n+QH5K/I7UH6z999oRIF6fe8f4L8zP8b7GfsL/KP+K9wD9M/7N9snwk+o7+H/5b1Afqp/hP8h7Jv9u9gHoAfpl1hv7Y+wB/Mf776o/+q/aH4IP2Y/63+z+AX+b/07/hfnxogH9G7Nf6h+N3W1+efWXj1RIPkn2w+3fkv+S/yJ/lvCX1JeoF6u/tn5VcFIAD8Z/p/+1/L3zsv6T8ZvcDvT/zP/M/kt6yXhXUA/yP/p/7x6+P+r90vt6/O/8t/xPcM/lv9T/2/94/d//G+Az0Tv1eGMMMVBTz0+9ZUzOyDFQU8aH6uZCfJp4MQJHI+88Kioe1lTKkn0V3ktKJ3XUd9kvDLbmHwizM4/ZK4f2x9zmtRgOuKno3Gr6Ua571RpXIZ4bsQ53wyTXyupObG58SrDk4PndY5Ky6JCqpEYN5kzMM9MI2ET7PgMmDal30uZCnvje1sTjPEhOzAnMbKu6xmcOu3JrxVaze4Tatq6RhejJlbIjbmFAZFqeQV3O/hg7RZUzSiz+Kgp56fesqZnZBioKeen3qYAAP7/4h0AJT/y8EtxR25mPyH5WJ+LZ/v1njqwrDLTrY/8wbR5z8Th3Ti2qdHrHIRy7Hy4E2/qv5mpnw/xVFvo7V4rfrJJgTxLpP1Q9I7inlpooNu6p2RD3HA0cArt9jzS3NHNRMSz/7W+f/Dzl6tVTTuTxyeitr8WifWWDX4yXMTngsVR6sKxeTsOnL++YOVw0bNfeo02hdoXkU7KaHB3ye9DnJDpQ6mX9tH+CxmLeVZbg9DpPnezhhyYHOhoSZspMgeVcSaUC3rcFI5C9mC3KUaXGAm2HJGl4Mns7d/gSiLdwG7TfEGxBNMM/sPggVp/6c7XzNSzPtaberhx6S9OPUyzbL5Sn4QXKifHdJqCfRcnn/w/Qz7tE4In8pOhx59GN+ee582EzvZroZ09Ks5ipBWn/KC0M3nOTREW6OZOFIt4E5GQkerMQCSp0C5LpgMMs8/lxjVnEx0Vv8M47037fYPj7Er/S5kYtN/6MjZRos5QNAkyzyXZsbMyYJ6/d9qZuw8blyfKgSrBTr2OWn2ecVdiE2JVApSboTBa5vUWOpFRHC2TeRjc59gcuAPHNoTcMBeplfbyKX9GLLaZLc7n48V+GXhTC4c6TuxXugZ4APn+U3CY4gDTKSKnJfTYzfY9bNkdgL79bW8SAt5ZBsuMgLZQiYo8X1VLhkaLIEItM1nSmYSAp0vPa3sBFQG2lMoy1y1BuRB+JtT1XkDJg6CkY6zOJ8TY1EtU/uyOyZjuErGNDAdz8K9rfYHE5ielywdSCfunKe/P8LcH+GsWFXXuVqF01kQQyKWaez1H6f0jhHn6zpGO0HZGF6REnPFDYheggfUbr0Jzof+UyJG8J2GXZvoN4R99/Aqrfo0mBXqxm9gg+W9f5PbXl45M/GZk4ekkz9nAz/v/eyJrC3IvI3/N5E6i+/fZYpjrg5PS5w4lES3KF9++zFLxxlzjsax31mXVx6fWu/E3iD9tRSe91Yrb/YNJRae7kHqll3pd3rsrLhwNqJC3eqU8DNNJkxK/bt+T5yhYojGE+9NVADjfx6hNBT0TyQgsRtgpQR2Iqo+ew88jNIJbdI9kwhKia0Geoyc6jdDIqeLEbv1WWrOk9MUtjBcTMfaC284TjgCFwHWynTvC/Xxpy+PWvYmFHXYAPLNNE+cxR4vvMUtwo7n0HJB16pzJguL8Z5SIdthwlnoXXdWKVANf/f5kKoqXAa3RrFyzTkl+GhxwD3Lt+m23vTJP3Ofnr03l1ZHk4g8yKnYkn6RchSbdPT2cM6O0NSC5X+hY8Fu66fqQZLp2q9imGNvRyyZCdvytZ9hHQ65h8ZS/g3kEe8M9Pd9TT05fJ//FrRkg8tXeUxfv1W520i7CAOUg6BopuVOvyYqgypjqwR+Pp6E/8sKPgDPfqSATxXedaST30lVWnjiu+hWwNMaGunp92tI7hyKI2x/tMYTqOBBZ6iDfxs2vVtqf465dIORtHdU9sEOnugA2rwNbgXxN1N/icy5AGinn3/7DrQ6N+XzJKwPLHnC4ZT3tIKUpEy9OIBD7I/tLn7f0q9w0YNrb4BfOprREBHZOucrX7xQ9jg1DRBCkI2OvtoxmGxarWm92aSZKX9Nb0/JD1fXHWM2dlRRTinMSgSVNaRhDMjdi+H0t+3kQ3878GckOtOmFTl+BqwwRm28q74bwb6/gZiN+ckp5ZUf+pImyotGgrf5riMJZJDJS4/PpMXKrpUvZnOcVSd6so1G6ktu5Th0b8aHK8tDAI5QRPiOBrWr7bUbvxy6z6DzndO9JoktHS0d9uE1fyF5BCfb19hXtz4uk0PBc7bxVRq3Y1q3NVa21b7eauf3mwitqeuhIrGFg0V7VHeuxgRNb2DuPSe8yFT7272ibv/z0UzIcKTqHmohqBaMIm0RKCQ4CGVYzwt2BPW5YYLJ39hZNeX4+RJEMlquiFIHEBkOdQG+en7ZPxcXg8sq1w0XoLKuiUsR23aK5XwY79Vxs1medJ1qidM//nHUR5kneT5RzGQHDBs6x94ahB/Ea46SofZv0/2nt/OnaizjrKVKseAKhfUaoFHrT9sIV0H3Gh1lsUTP0l51pj4G88PZhkqPx3zxVpdig8sCE6MlunjMrLTrWkx7yfyEsSki6iCavjfDiNSN5uzzW5smRXZehn3JBhJA6USNbJuAeWU0CSXsrurIIfZwoiQFL8nbeNO8ccXoo+gdkeD9tVdqLXPcwz+hI+Jjy+6Qn+UefGPi78AnE/801ADuKZ1A3jHUP4Gdf/aC4+UObMuW5BY+Z0/mJIUn08dvoi72Pa/6l95hHbetqWSFRQjhJJKtBCHL5YilNM8mZVp2PvkBbGgk4Q/SfwphMQqw4EsXFwa4/G9H4IcsYU+EvbHPNJMuN+WznN303R7iaxQYjJlzBK8Hn2GfcDGQL3l9Oc/UCJH0y7o+oC+4pBFZe/FrkLR/kXDWcp1EdscnNtuVeiQJAbp2+0Fyi6jU7ToFk7MHSjdL6Uxz9LLM6pNK1WpE/d+Uz3ujfMPwA++ixq00YfIJo6cyjg3Fnv/+PPgI1AiNI7i8whcsn2zWIw8Qc3VAE3Mo3ZS62+c/WbLSlOgpzurZJ/Cg5BcMYg1VK2PTL6yFg6xogrFesCPTh+LaDXgS8wg7YFtYxe3/Enihg3vHDrdIpprRr2naSVQHFe6gm8DEwK4tFLQuY7ut+NaIOIW/bDzVKS6Evy+tUWJdf3NhVxjW33uX2T0SFGyUJzNKfJS1H4X5V21FBjHnyToSPAfDpJI5cnc8Qr1Yu4H3oDmsxaIIAAAAAAAAA`,Jn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),W=o(((e,t)=>{t.exports=Jn()}))();function Yn(){let[e,t]=(0,x.useState)(!1),[n,r]=(0,x.useState)(``),[i,a]=(0,x.useState)(``),[o,s]=(0,x.useState)(!1);return(0,W.jsxs)(`main`,{className:`gift-page`,children:[(0,W.jsxs)(`section`,{className:`gift-hero`,children:[(0,W.jsxs)(`div`,{className:`gift-hero-content`,children:[(0,W.jsx)(`h1`,{children:`GREAT GIFTS`}),(0,W.jsx)(`p`,{children:`Redefine gifting with the best choice`})]}),(0,W.jsx)(`div`,{className:`gift-card-visual`,children:(0,W.jsxs)(`div`,{className:`gift-card-design`,children:[(0,W.jsxs)(`span`,{className:`gift-card-brand`,children:[`TATA`,(0,W.jsx)(`br`,{}),`CLiQ`,(0,W.jsx)(`br`,{}),`FASHION`]}),(0,W.jsx)(`span`,{className:`gift-card-label`,children:`GIFT CARD`}),(0,W.jsx)(`h2`,{children:`A gift that CLiQs with you`})]})})]}),(0,W.jsxs)(`section`,{className:`gift-options`,children:[(0,W.jsxs)(`article`,{className:`gift-option-card`,children:[(0,W.jsxs)(`div`,{className:`gift-option-heading`,children:[(0,W.jsx)(`span`,{className:`gift-number`,children:`1`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{children:`E-Gift Card`}),(0,W.jsx)(`p`,{children:`Gift the joy of choice with a Tata CLiQ Gift Card`})]})]}),(0,W.jsx)(`button`,{type:`button`,className:`gift-option-button`,onClick:()=>{r(``),a(``),s(!1),t(!0)},children:`Send or Redeem a Gift Card`})]}),(0,W.jsxs)(`article`,{className:`gift-option-card`,children:[(0,W.jsxs)(`div`,{className:`gift-option-heading`,children:[(0,W.jsx)(`span`,{className:`gift-number`,children:`2`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{children:`Corporate Gift Cards`}),(0,W.jsx)(`p`,{children:`The perfect gifting options to reward your employees`})]})]}),(0,W.jsx)(U,{to:`/corporate-gift-card`,className:`gift-option-button`,children:`Explore Benefits`})]})]}),(0,W.jsxs)(`section`,{className:`gift-information`,children:[(0,W.jsxs)(`div`,{className:`gift-faq-card`,children:[(0,W.jsxs)(U,{to:`/terms/cliq-cash-faq`,className:`gift-faq-group-heading`,children:[(0,W.jsx)(`span`,{children:`FAQ's`}),(0,W.jsx)(`span`,{className:`gift-faq-arrow`,children:`›`})]}),(0,W.jsxs)(U,{to:`/terms/cliq-cash-tnc`,className:`gift-faq-group-heading`,children:[(0,W.jsx)(`span`,{children:`T&C's`}),(0,W.jsx)(`span`,{className:`gift-faq-arrow`,children:`›`})]}),(0,W.jsxs)(`div`,{className:`gift-provider`,children:[(0,W.jsx)(`strong`,{children:`Qwikcilver`}),(0,W.jsx)(`small`,{children:`GIFTCARDS AND BEYOND`})]})]}),(0,W.jsxs)(`div`,{className:`gift-note-card`,children:[(0,W.jsx)(`h2`,{children:`Please Note`}),(0,W.jsxs)(`ul`,{children:[(0,W.jsx)(`li`,{children:`CLiQ Cash can't be cancelled or transferred to another account.`}),(0,W.jsx)(`li`,{children:`It can't be withdrawn in the form of cash or transferred to any bank account. It can't be used to purchase Gift Cards.`}),(0,W.jsx)(`li`,{children:`Net-banking and credit/debit cards issued in India can be used for CLiQ Credit top-up.`}),(0,W.jsx)(`li`,{children:`CLiQ Cash has an expiration date. Check FAQs for details.`})]})]})]}),e&&(0,W.jsx)(`div`,{className:`cliq-modal-overlay`,onClick:()=>t(!1),children:(0,W.jsxs)(`div`,{className:`cliq-login-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`gift-login-title`,onClick:e=>e.stopPropagation(),children:[(0,W.jsx)(`button`,{type:`button`,className:`cliq-modal-close`,onClick:()=>t(!1),"aria-label":`Close popup`,children:`×`}),(0,W.jsx)(`img`,{src:`data:image/webp;base64,UklGRtQLAABXRUJQVlA4WAoAAAAgAAAA6wAAcwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg5gkAAFA2AJ0BKuwAdAA+MRiKQ6IhoRJLTGwgAwSyt34+TNWCB/ANK65n+QH5K/I7UH6z999oRIF6fe8f4L8zP8b7GfsL/KP+K9wD9M/7N9snwk+o7+H/5b1Afqp/hP8h7Jv9u9gHoAfpl1hv7Y+wB/Mf776o/+q/aH4IP2Y/63+z+AX+b/07/hfnxogH9G7Nf6h+N3W1+efWXj1RIPkn2w+3fkv+S/yJ/lvCX1JeoF6u/tn5VcFIAD8Z/p/+1/L3zsv6T8ZvcDvT/zP/M/kt6yXhXUA/yP/p/7x6+P+r90vt6/O/8t/xPcM/lv9T/2/94/d//G+Az0Tv1eGMMMVBTz0+9ZUzOyDFQU8aH6uZCfJp4MQJHI+88Kioe1lTKkn0V3ktKJ3XUd9kvDLbmHwizM4/ZK4f2x9zmtRgOuKno3Gr6Ua571RpXIZ4bsQ53wyTXyupObG58SrDk4PndY5Ky6JCqpEYN5kzMM9MI2ET7PgMmDal30uZCnvje1sTjPEhOzAnMbKu6xmcOu3JrxVaze4Tatq6RhejJlbIjbmFAZFqeQV3O/hg7RZUzSiz+Kgp56fesqZnZBioKeen3qYAAP7/4h0AJT/y8EtxR25mPyH5WJ+LZ/v1njqwrDLTrY/8wbR5z8Th3Ti2qdHrHIRy7Hy4E2/qv5mpnw/xVFvo7V4rfrJJgTxLpP1Q9I7inlpooNu6p2RD3HA0cArt9jzS3NHNRMSz/7W+f/Dzl6tVTTuTxyeitr8WifWWDX4yXMTngsVR6sKxeTsOnL++YOVw0bNfeo02hdoXkU7KaHB3ye9DnJDpQ6mX9tH+CxmLeVZbg9DpPnezhhyYHOhoSZspMgeVcSaUC3rcFI5C9mC3KUaXGAm2HJGl4Mns7d/gSiLdwG7TfEGxBNMM/sPggVp/6c7XzNSzPtaberhx6S9OPUyzbL5Sn4QXKifHdJqCfRcnn/w/Qz7tE4In8pOhx59GN+ee582EzvZroZ09Ks5ipBWn/KC0M3nOTREW6OZOFIt4E5GQkerMQCSp0C5LpgMMs8/lxjVnEx0Vv8M47037fYPj7Er/S5kYtN/6MjZRos5QNAkyzyXZsbMyYJ6/d9qZuw8blyfKgSrBTr2OWn2ecVdiE2JVApSboTBa5vUWOpFRHC2TeRjc59gcuAPHNoTcMBeplfbyKX9GLLaZLc7n48V+GXhTC4c6TuxXugZ4APn+U3CY4gDTKSKnJfTYzfY9bNkdgL79bW8SAt5ZBsuMgLZQiYo8X1VLhkaLIEItM1nSmYSAp0vPa3sBFQG2lMoy1y1BuRB+JtT1XkDJg6CkY6zOJ8TY1EtU/uyOyZjuErGNDAdz8K9rfYHE5ielywdSCfunKe/P8LcH+GsWFXXuVqF01kQQyKWaez1H6f0jhHn6zpGO0HZGF6REnPFDYheggfUbr0Jzof+UyJG8J2GXZvoN4R99/Aqrfo0mBXqxm9gg+W9f5PbXl45M/GZk4ekkz9nAz/v/eyJrC3IvI3/N5E6i+/fZYpjrg5PS5w4lES3KF9++zFLxxlzjsax31mXVx6fWu/E3iD9tRSe91Yrb/YNJRae7kHqll3pd3rsrLhwNqJC3eqU8DNNJkxK/bt+T5yhYojGE+9NVADjfx6hNBT0TyQgsRtgpQR2Iqo+ew88jNIJbdI9kwhKia0Geoyc6jdDIqeLEbv1WWrOk9MUtjBcTMfaC284TjgCFwHWynTvC/Xxpy+PWvYmFHXYAPLNNE+cxR4vvMUtwo7n0HJB16pzJguL8Z5SIdthwlnoXXdWKVANf/f5kKoqXAa3RrFyzTkl+GhxwD3Lt+m23vTJP3Ofnr03l1ZHk4g8yKnYkn6RchSbdPT2cM6O0NSC5X+hY8Fu66fqQZLp2q9imGNvRyyZCdvytZ9hHQ65h8ZS/g3kEe8M9Pd9TT05fJ//FrRkg8tXeUxfv1W520i7CAOUg6BopuVOvyYqgypjqwR+Pp6E/8sKPgDPfqSATxXedaST30lVWnjiu+hWwNMaGunp92tI7hyKI2x/tMYTqOBBZ6iDfxs2vVtqf465dIORtHdU9sEOnugA2rwNbgXxN1N/icy5AGinn3/7DrQ6N+XzJKwPLHnC4ZT3tIKUpEy9OIBD7I/tLn7f0q9w0YNrb4BfOprREBHZOucrX7xQ9jg1DRBCkI2OvtoxmGxarWm92aSZKX9Nb0/JD1fXHWM2dlRRTinMSgSVNaRhDMjdi+H0t+3kQ3878GckOtOmFTl+BqwwRm28q74bwb6/gZiN+ckp5ZUf+pImyotGgrf5riMJZJDJS4/PpMXKrpUvZnOcVSd6so1G6ktu5Th0b8aHK8tDAI5QRPiOBrWr7bUbvxy6z6DzndO9JoktHS0d9uE1fyF5BCfb19hXtz4uk0PBc7bxVRq3Y1q3NVa21b7eauf3mwitqeuhIrGFg0V7VHeuxgRNb2DuPSe8yFT7272ibv/z0UzIcKTqHmohqBaMIm0RKCQ4CGVYzwt2BPW5YYLJ39hZNeX4+RJEMlquiFIHEBkOdQG+en7ZPxcXg8sq1w0XoLKuiUsR23aK5XwY79Vxs1medJ1qidM//nHUR5kneT5RzGQHDBs6x94ahB/Ea46SofZv0/2nt/OnaizjrKVKseAKhfUaoFHrT9sIV0H3Gh1lsUTP0l51pj4G88PZhkqPx3zxVpdig8sCE6MlunjMrLTrWkx7yfyEsSki6iCavjfDiNSN5uzzW5smRXZehn3JBhJA6USNbJuAeWU0CSXsrurIIfZwoiQFL8nbeNO8ccXoo+gdkeD9tVdqLXPcwz+hI+Jjy+6Qn+UefGPi78AnE/801ADuKZ1A3jHUP4Gdf/aC4+UObMuW5BY+Z0/mJIUn08dvoi72Pa/6l95hHbetqWSFRQjhJJKtBCHL5YilNM8mZVp2PvkBbGgk4Q/SfwphMQqw4EsXFwa4/G9H4IcsYU+EvbHPNJMuN+WznN303R7iaxQYjJlzBK8Hn2GfcDGQL3l9Oc/UCJH0y7o+oC+4pBFZe/FrkLR/kXDWcp1EdscnNtuVeiQJAbp2+0Fyi6jU7ToFk7MHSjdL6Uxz9LLM6pNK1WpE/d+Uz3ujfMPwA++ixq00YfIJo6cyjg3Fnv/+PPgI1AiNI7i8whcsn2zWIw8Qc3VAE3Mo3ZS62+c/WbLSlOgpzurZJ/Cg5BcMYg1VK2PTL6yFg6xogrFesCPTh+LaDXgS8wg7YFtYxe3/Enihg3vHDrdIpprRr2naSVQHFe6gm8DEwK4tFLQuY7ut+NaIOIW/bDzVKS6Evy+tUWJdf3NhVxjW33uX2T0SFGyUJzNKfJS1H4X5V21FBjHnyToSPAfDpJI5cnc8Qr1Yu4H3oDmsxaIIAAAAAAAAA`,alt:`Tata CLiQ Fashion`,className:`cliq-modal-logo`}),(0,W.jsx)(`h2`,{id:`gift-login-title`,children:`Please enter your mobile number`}),o?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`div`,{className:`cliq-mobile-field`,children:[(0,W.jsx)(`label`,{htmlFor:`gift-email`,children:`Email Address`}),(0,W.jsx)(`div`,{className:`cliq-mobile-input`,children:(0,W.jsx)(`input`,{id:`gift-email`,type:`email`,value:i,onChange:e=>a(e.target.value),placeholder:`Enter Email Address`})})]}),(0,W.jsx)(`button`,{type:`button`,className:`cliq-email-switch`,onClick:()=>s(!1),children:`Use Mobile Number`})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`div`,{className:`cliq-mobile-field`,children:[(0,W.jsx)(`label`,{htmlFor:`gift-mobile-number`,children:`Mobile Number`}),(0,W.jsxs)(`div`,{className:`cliq-mobile-input`,children:[(0,W.jsx)(`span`,{className:`cliq-country-code`,children:`+91`}),(0,W.jsx)(`input`,{id:`gift-mobile-number`,type:`tel`,inputMode:`numeric`,value:n,onChange:e=>r(e.target.value.replace(/\D/g,``).slice(0,10)),placeholder:`Enter Mobile Number`,maxLength:10})]})]}),(0,W.jsx)(`button`,{type:`button`,className:`cliq-email-switch`,onClick:()=>s(!0),children:`Use Email Address`})]}),(0,W.jsxs)(`div`,{className:`cliq-legal-text`,children:[(0,W.jsxs)(`p`,{children:[`This site is protected by reCAPTCHA and the Google`,` `,(0,W.jsx)(`strong`,{children:`Privacy Policy`}),` and`,` `,(0,W.jsx)(`strong`,{children:`Terms of Service`}),` apply.`]}),(0,W.jsxs)(`p`,{children:[`By continuing, you agree to our`,` `,(0,W.jsx)(`strong`,{children:`Terms of Use`}),` and`,` `,(0,W.jsx)(`strong`,{children:`Privacy Policy`}),`.`]})]}),(0,W.jsx)(`button`,{type:`button`,className:`cliq-continue-btn`,disabled:o?!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i):n.length!==10,onClick:()=>{t(!1),window.location.href=`/react/login`},children:`Continue`})]})})]})}var Xn=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),Zn=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),Qn=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),$n=e=>{let t=Qn(e);return t.charAt(0).toUpperCase()+t.slice(1)},er={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},tr=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},nr=(0,x.createContext)({}),rr=()=>(0,x.useContext)(nr),ir=(0,x.forwardRef)(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>{let{size:l=24,strokeWidth:u=2,absoluteStrokeWidth:d=!1,color:f=`currentColor`,className:p=``}=rr()??{},m=r??d?Number(n??u)*24/Number(t??l):n??u;return(0,x.createElement)(`svg`,{ref:c,...er,width:t??l??er.width,height:t??l??er.height,stroke:e??f,strokeWidth:m,className:Xn(`lucide`,p,i),...!a&&!tr(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,x.createElement)(e,t)),...Array.isArray(a)?a:[a]])}),G=(e,t)=>{let n=(0,x.forwardRef)(({className:n,...r},i)=>(0,x.createElement)(ir,{ref:i,iconNode:t,className:Xn(`lucide-${Zn($n(e))}`,`lucide-${e}`,n),...r}));return n.displayName=$n(e),n},ar=G(`activity`,[[`path`,{d:`M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`,key:`169zse`}]]),or=G(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),sr=G(`award`,[[`path`,{d:`m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526`,key:`1yiouv`}],[`circle`,{cx:`12`,cy:`8`,r:`6`,key:`1vp47v`}]]),cr=G(`book-open`,[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,key:`1fyvmf`}]]),lr=G(`box`,[[`path`,{d:`M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z`,key:`hh9hay`}],[`path`,{d:`m3.3 7 8.7 5 8.7-5`,key:`g66t2b`}],[`path`,{d:`M12 22V12`,key:`d0xqtd`}]]),ur=G(`boxes`,[[`path`,{d:`M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z`,key:`lc1i9w`}],[`path`,{d:`m7 16.5-4.74-2.85`,key:`1o9zyk`}],[`path`,{d:`m7 16.5 5-3`,key:`va8pkn`}],[`path`,{d:`M7 16.5v5.17`,key:`jnp8gn`}],[`path`,{d:`M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z`,key:`8zsnat`}],[`path`,{d:`m17 16.5-5-3`,key:`8arw3v`}],[`path`,{d:`m17 16.5 4.74-2.85`,key:`8rfmw`}],[`path`,{d:`M17 16.5v5.17`,key:`k6z78m`}],[`path`,{d:`M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z`,key:`1xygjf`}],[`path`,{d:`M12 8 7.26 5.15`,key:`1vbdud`}],[`path`,{d:`m12 8 4.74-2.85`,key:`3rx089`}],[`path`,{d:`M12 13.5V8`,key:`1io7kd`}]]),dr=G(`briefcase-business`,[[`path`,{d:`M12 12h.01`,key:`1mp3jc`}],[`path`,{d:`M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2`,key:`1ksdt3`}],[`path`,{d:`M22 13a18.15 18.15 0 0 1-20 0`,key:`12hx5q`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`6`,rx:`2`,key:`i6l2r4`}]]),fr=G(`chart-no-axes-combined`,[[`path`,{d:`M12 16v5`,key:`zza2cw`}],[`path`,{d:`M16 14.639V21`,key:`1s85h0`}],[`path`,{d:`M20 10.656V21`,key:`q45596`}],[`path`,{d:`m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15`,key:`1fw8x9`}],[`path`,{d:`M4 18.463V21`,key:`1otddq`}],[`path`,{d:`M8 14.656V21`,key:`1t2idw`}]]),pr=G(`circle-check-big`,[[`path`,{d:`M21.801 10A10 10 0 1 1 17 3.335`,key:`yps3ct`}],[`path`,{d:`m9 11 3 3L22 4`,key:`1pflzl`}]]),mr=G(`circle-check`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),hr=G(`clipboard-list`,[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`,key:`tgr4d6`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,key:`116196`}],[`path`,{d:`M12 11h4`,key:`1jrz19`}],[`path`,{d:`M12 16h4`,key:`n85exb`}],[`path`,{d:`M8 11h.01`,key:`1dfujw`}],[`path`,{d:`M8 16h.01`,key:`18s6g9`}]]),gr=G(`clock-3`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6h4`,key:`135r8i`}]]),_r=G(`cookie`,[[`path`,{d:`M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5`,key:`laymnq`}],[`path`,{d:`M8.5 8.5v.01`,key:`ue8clq`}],[`path`,{d:`M16 15.5v.01`,key:`14dtrp`}],[`path`,{d:`M12 12v.01`,key:`u5ubse`}],[`path`,{d:`M11 17v.01`,key:`1hyl5a`}],[`path`,{d:`M7 14v.01`,key:`uct60s`}]]),vr=G(`credit-card`,[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}]]),yr=G(`file-text`,[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]),br=G(`gift`,[[`path`,{d:`M12 7v14`,key:`1akyts`}],[`path`,{d:`M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8`,key:`1sqzm4`}],[`path`,{d:`M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5`,key:`kc0143`}],[`rect`,{x:`3`,y:`7`,width:`18`,height:`4`,rx:`1`,key:`1hberx`}]]),xr=G(`globe`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]),Sr=G(`headset`,[[`path`,{d:`M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z`,key:`12oyoe`}],[`path`,{d:`M21 16v2a4 4 0 0 1-4 4h-5`,key:`1x7m43`}]]),Cr=G(`lock-keyhole`,[[`circle`,{cx:`12`,cy:`16`,r:`1`,key:`1au0dj`}],[`rect`,{x:`3`,y:`10`,width:`18`,height:`12`,rx:`2`,key:`6s8ecr`}],[`path`,{d:`M7 10V7a5 5 0 0 1 10 0v3`,key:`1pqi11`}]]),wr=G(`mail`,[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]),Tr=G(`map-pin`,[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]),Er=G(`message-circle`,[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`,key:`1sd12s`}]]),Dr=G(`network`,[[`rect`,{x:`16`,y:`16`,width:`6`,height:`6`,rx:`1`,key:`4q2zg0`}],[`rect`,{x:`2`,y:`16`,width:`6`,height:`6`,rx:`1`,key:`8cvhb9`}],[`rect`,{x:`9`,y:`2`,width:`6`,height:`6`,rx:`1`,key:`1egb70`}],[`path`,{d:`M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3`,key:`1jsf9p`}],[`path`,{d:`M12 12V8`,key:`2874zd`}]]),Or=G(`package-check`,[[`path`,{d:`M12 22V12`,key:`d0xqtd`}],[`path`,{d:`m16 17 2 2 4-4`,key:`uh5qu3`}],[`path`,{d:`M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753`,key:`kpkbpo`}],[`path`,{d:`M3.29 7 12 12l8.71-5`,key:`19ckod`}],[`path`,{d:`m7.5 4.27 8.997 5.148`,key:`9yrvtv`}]]),kr=G(`percent`,[[`line`,{x1:`19`,x2:`5`,y1:`5`,y2:`19`,key:`1x9vlm`}],[`circle`,{cx:`6.5`,cy:`6.5`,r:`2.5`,key:`4mh3h7`}],[`circle`,{cx:`17.5`,cy:`17.5`,r:`2.5`,key:`1mdrzq`}]]),Ar=G(`phone`,[[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,key:`9njp5v`}]]),jr=G(`rotate-ccw`,[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]),Mr=G(`scale`,[[`path`,{d:`M12 3v18`,key:`108xh3`}],[`path`,{d:`m19 8 3 8a5 5 0 0 1-6 0zV7`,key:`zcdpyk`}],[`path`,{d:`M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1`,key:`1yorad`}],[`path`,{d:`m5 8 3 8a5 5 0 0 1-6 0zV7`,key:`eua70x`}],[`path`,{d:`M7 21h10`,key:`1b0cd5`}]]),Nr=G(`shield-alert`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]]),Pr=G(`shield-check`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),Fr=G(`shopping-bag`,[[`path`,{d:`M16 10a4 4 0 0 1-8 0`,key:`1ltviw`}],[`path`,{d:`M3.103 6.034h17.794`,key:`awc11p`}],[`path`,{d:`M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`,key:`o988cm`}]]),Ir=G(`shopping-cart`,[[`circle`,{cx:`8`,cy:`21`,r:`1`,key:`jimo8o`}],[`circle`,{cx:`19`,cy:`21`,r:`1`,key:`13723u`}],[`path`,{d:`M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12`,key:`9zh506`}]]),Lr=G(`tag`,[[`path`,{d:`M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z`,key:`vktsd0`}],[`circle`,{cx:`7.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`kqv944`}]]),Rr=G(`ticket`,[[`path`,{d:`M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z`,key:`qn84l0`}],[`path`,{d:`M13 5v2`,key:`dyzc3o`}],[`path`,{d:`M13 17v2`,key:`1ont0d`}],[`path`,{d:`M13 11v2`,key:`1wjjxi`}]]),zr=G(`triangle-alert`,[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]]),Br=G(`truck`,[[`path`,{d:`M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`,key:`wrbu53`}],[`path`,{d:`M15 18H9`,key:`1lyqi6`}],[`path`,{d:`M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14`,key:`lysw3i`}],[`circle`,{cx:`17`,cy:`18`,r:`2`,key:`332jqn`}],[`circle`,{cx:`7`,cy:`18`,r:`2`,key:`19iecd`}]]),Vr=G(`user-cog`,[[`path`,{d:`M10 15H6a4 4 0 0 0-4 4v2`,key:`1nfge6`}],[`path`,{d:`m14.305 16.53.923-.382`,key:`1itpsq`}],[`path`,{d:`m15.228 13.852-.923-.383`,key:`eplpkm`}],[`path`,{d:`m16.852 12.228-.383-.923`,key:`13v3q0`}],[`path`,{d:`m16.852 17.772-.383.924`,key:`1i8mnm`}],[`path`,{d:`m19.148 12.228.383-.923`,key:`1q8j1v`}],[`path`,{d:`m19.53 18.696-.382-.924`,key:`vk1qj3`}],[`path`,{d:`m20.772 13.852.924-.383`,key:`n880s0`}],[`path`,{d:`m20.772 16.148.924.383`,key:`1g6xey`}],[`circle`,{cx:`18`,cy:`15`,r:`3`,key:`gjjjvw`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]),Hr=G(`user-round`,[[`circle`,{cx:`12`,cy:`8`,r:`5`,key:`1hypcn`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`,key:`rfgkzh`}]]),Ur=G(`users-round`,[[`path`,{d:`M18 21a8 8 0 0 0-16 0`,key:`3ypg7q`}],[`circle`,{cx:`10`,cy:`8`,r:`5`,key:`o932ke`}],[`path`,{d:`M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3`,key:`10s06x`}]]),Wr=G(`wallet`,[[`path`,{d:`M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`,key:`18etb6`}],[`path`,{d:`M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`,key:`xoc0q4`}]]),Gr=G(`zap`,[[`path`,{d:`M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z`,key:`1xq2db`}]]),Kr=[{title:`Instant Delivery`,description:`Buy your Gift Card seamlessly in one click`},{title:`Easy to Use & Track`,description:`Use the gift card on more than 4500+ Brands and Luxury`},{title:`Gifting Methods that work for You`,description:`Choose between Email, Physical or bulk delivery`},{title:`Access to Shop from All Tata CLiQ Platforms`,description:`Tata CLiQ Fashion, Tata CLiQ Luxury and Tata CLiQ Palette`},{title:`Access to Exclusive Discount`,description:`Get unbeatable discounts with bulk deals`}],qr=[`RADO`,`YSL`,`EMPORIO ARMANI`,`FOREVERMARK`,`VERSACE`,`TOMMY HILFIGER`,`CALVIN KLEIN`,`MICHAEL KORS`];function Jr(){return(0,W.jsxs)(`main`,{className:`corporate-gift-page`,children:[(0,W.jsxs)(`section`,{className:`corporate-gift-hero`,children:[(0,W.jsxs)(`div`,{className:`corporate-hero-content`,children:[(0,W.jsx)(`h1`,{children:`GREAT GIFTS`}),(0,W.jsxs)(`p`,{children:[`Redefine your corporate gifting`,(0,W.jsx)(`br`,{}),`with Tata CLiQ Fashion Gift Cards`]})]}),(0,W.jsxs)(`div`,{className:`corporate-hero-card`,children:[(0,W.jsxs)(`div`,{className:`corporate-card-brand`,children:[`TATA`,(0,W.jsx)(`br`,{}),`CLiQ`,(0,W.jsx)(`br`,{}),`FASHION`]}),(0,W.jsxs)(`div`,{className:`corporate-card-bottom`,children:[(0,W.jsx)(`span`,{children:`GIFT CARD`}),(0,W.jsx)(`h2`,{children:`A gift that CLiQs with you`}),(0,W.jsx)(`small`,{children:`Issued by Qwikcilver`})]})]})]}),(0,W.jsxs)(`section`,{className:`corporate-main-grid`,children:[(0,W.jsxs)(`div`,{className:`corporate-card-gallery`,children:[(0,W.jsxs)(`div`,{className:`fashion-gift-card`,children:[(0,W.jsxs)(`div`,{className:`fashion-gift-card-brand`,children:[`TATA`,(0,W.jsx)(`br`,{}),`CLiQ`,(0,W.jsx)(`br`,{}),`FASHION`]}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{children:`GIFT CARD`}),(0,W.jsx)(`h2`,{children:`A gift that CLiQs with you`}),(0,W.jsx)(`small`,{children:`Issued by Qwikcilver`})]})]}),(0,W.jsxs)(`div`,{className:`luxury-gift-card`,children:[(0,W.jsxs)(`div`,{children:[`TATA`,(0,W.jsx)(`br`,{}),`CLiQ LUXURY`]}),(0,W.jsx)(`h2`,{children:`GIFT CARD`}),(0,W.jsx)(`p`,{children:`The perfect present, every time`}),(0,W.jsx)(`small`,{children:`Issued by pine labs`})]})]}),(0,W.jsxs)(`div`,{className:`corporate-benefits`,children:[(0,W.jsx)(`h2`,{children:`Benefits of Tata CLiQ Gift Card for Corporate`}),(0,W.jsx)(`div`,{className:`corporate-benefit-list`,children:Kr.map((e,t)=>(0,W.jsxs)(`div`,{className:`corporate-benefit-item`,children:[(0,W.jsx)(`span`,{className:`corporate-benefit-number`,children:t+1}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h3`,{children:e.title}),(0,W.jsx)(`p`,{children:e.description})]})]},e.title))}),(0,W.jsx)(`a`,{href:`/contact-us`,className:`corporate-contact-button`,children:`Contact Us`})]})]}),(0,W.jsxs)(`section`,{className:`corporate-purpose-section`,children:[(0,W.jsx)(`h2`,{children:`Tata CLiQ Gift Cards are a Perfect Choice For`}),(0,W.jsxs)(`div`,{className:`corporate-purpose-grid`,children:[(0,W.jsxs)(`div`,{className:`corporate-purpose-item`,children:[(0,W.jsx)(sr,{}),(0,W.jsx)(`p`,{children:`Employee Rewards`})]}),(0,W.jsxs)(`div`,{className:`corporate-purpose-item`,children:[(0,W.jsx)(fr,{}),(0,W.jsx)(`p`,{children:`Sales Incentives`})]}),(0,W.jsxs)(`div`,{className:`corporate-purpose-item`,children:[(0,W.jsx)(br,{}),(0,W.jsx)(`p`,{children:`Festive Gifting`})]}),(0,W.jsxs)(`div`,{className:`corporate-purpose-item`,children:[(0,W.jsx)(Dr,{}),(0,W.jsx)(`p`,{children:`Channel Gifting`})]}),(0,W.jsxs)(`div`,{className:`corporate-purpose-item`,children:[(0,W.jsx)(Rr,{}),(0,W.jsx)(`p`,{children:`Consumer Promotion`})]})]})]}),(0,W.jsxs)(`section`,{className:`corporate-delivery-section`,children:[(0,W.jsx)(`h2`,{children:`Gifting Options`}),(0,W.jsxs)(`div`,{className:`corporate-delivery-grid`,children:[(0,W.jsxs)(`div`,{className:`corporate-delivery-item`,children:[(0,W.jsx)(wr,{}),(0,W.jsx)(`p`,{children:`Email Delivery`})]}),(0,W.jsxs)(`div`,{className:`corporate-delivery-item`,children:[(0,W.jsx)(Br,{}),(0,W.jsx)(`p`,{children:`Physical Delivery`})]}),(0,W.jsxs)(`div`,{className:`corporate-delivery-item`,children:[(0,W.jsx)(ur,{}),(0,W.jsx)(`p`,{children:`Bulk Codes`})]})]})]}),(0,W.jsxs)(`section`,{className:`corporate-brands-section`,children:[(0,W.jsx)(`h2`,{children:`Brands We Offer`}),(0,W.jsx)(`div`,{className:`corporate-brands-track`,children:qr.map((e,t)=>(0,W.jsx)(`div`,{className:`corporate-brand-box`,children:e},`${e}-${t}`))})]})]})}var Yr=[`How do I add Gift Card into my CLiQ Cash Account?`,`How can you add money into CLiQ Cash Account?`,`Where can I use my CLiQ Cash Balance?`,`How do I use CLiQ Cash to buy items on Tata CLiQ App/Website?`,`Can I redeem CLiQ Cash to Cash?`,`Can I buy items on other websites/stores with CLiQ Cash?`,`Do I need to have an account on Tata CLiQ App/Website to use CLiQ Cash?`,`How do I check balance in my CLiQ Cash Account?`,`Can I transfer my CLiQ Cash to another Tata CLiQ Account?`,`Can my CLiQ Cash account be suspended/closed?`,`What happens to my CLiQ Cash account if I Uninstall the Tata CLiQ App?`,`What happens to my CLiQ Cash if I don't use Tata CLiQ App for over 1 year?`,`What happens if I return the Items which I have bought with CLiQ Cash?`,`Can I pay for an Item partially from CLiQ Cash and Partially from other payment options?`,`Can I use partial CLiQ Cash amount to pay for my Product?`,`Can I decide to not pay through CLiQ Cash, even though I might have amount available?`,`Is there a validity of my CLiQ Cash account?`,`What are the benefits of taking refund to CLiQ Cash Account?`,`What Payment Methods can I use to top up my CLiQ Cash Account?`];function Xr(){let[e,t]=(0,x.useState)(null);return(0,W.jsxs)(`main`,{className:`cliq-cash-faq-page`,children:[(0,W.jsx)(`section`,{className:`cliq-cash-faq-list`,children:Yr.map((n,r)=>(0,W.jsxs)(`div`,{className:`cliq-cash-faq-item`,children:[(0,W.jsxs)(`button`,{type:`button`,className:`cliq-cash-faq-question`,"aria-expanded":e===r,onClick:()=>t(e===r?null:r),children:[(0,W.jsx)(`span`,{children:n}),(0,W.jsx)(`span`,{className:`cliq-cash-faq-arrow`,children:e===r?`−`:`+`})]}),e===r&&(0,W.jsx)(`div`,{className:`cliq-cash-faq-answer`,children:`Please refer to the applicable Tata CLiQ Cash terms and conditions for the details of this topic.`})]},r))}),(0,W.jsx)(`section`,{className:`cliq-cash-faq-title`,children:(0,W.jsx)(`h1`,{children:`CLiQ Cash FAQs`})}),(0,W.jsx)(`div`,{className:`cliq-cash-faq-divider`}),(0,W.jsxs)(`section`,{className:`cliq-cash-faq-footer`,children:[(0,W.jsxs)(U,{to:`/terms/contactus`,className:`cliq-cash-footer-card`,children:[(0,W.jsx)(Ar,{}),(0,W.jsx)(`span`,{children:`Contact us`})]}),(0,W.jsxs)(U,{to:`/about-us`,className:`cliq-cash-footer-card`,children:[(0,W.jsx)(dr,{}),(0,W.jsx)(`span`,{children:`About us`})]}),(0,W.jsxs)(U,{to:`/support/tickets`,className:`cliq-cash-footer-card`,children:[(0,W.jsx)(Sr,{}),(0,W.jsx)(`span`,{children:`Customer care`})]})]})]})}function Zr(){return(0,W.jsxs)(`main`,{className:`cliq-contact-page`,children:[(0,W.jsxs)(`section`,{className:`cliq-contact-container`,children:[(0,W.jsx)(`h1`,{children:`Contact Us`}),(0,W.jsx)(`p`,{className:`cliq-contact-intro`,children:`Have a question, feedback, or need assistance with your Tata CLiQ FASHION transaction? We're here to help!`}),(0,W.jsxs)(`div`,{className:`cliq-contact-section cliq-guidance`,children:[(0,W.jsx)(`h2`,{children:`Guidance at your fingertips`}),(0,W.jsxs)(`p`,{children:[`Getting help is easy. Visit`,` `,(0,W.jsx)(U,{to:`/support/tickets`,children:`CLiQ Care`}),` to explore FAQs on common topics. Sign in to get guided steps and solutions tailored to your recent orders, making your shopping experience even smoother.`]})]}),(0,W.jsxs)(`div`,{className:`cliq-contact-section cliq-immediate`,children:[(0,W.jsx)(`h2`,{children:`Need immediate assistance?`}),(0,W.jsx)(`p`,{children:`For urgent queries or to speak with us directly, call 022-68078282. We're available every day from 10:00 a.m. to 7:00 p.m.`}),(0,W.jsx)(`h2`,{className:`cliq-post-heading`,children:`Want to write to us? You can reach us by post at:`}),(0,W.jsx)(`p`,{children:`Address: 4th Floor, Empire Plaza 2, Chandan Nagar, LBS Marg, Vikhroli (W), Mumbai – 400083.`})]}),(0,W.jsx)(`div`,{className:`cliq-contact-section cliq-team`,children:(0,W.jsx)(`h2`,{children:`The crew at Tata CLiQ FASHION`})})]}),(0,W.jsx)(`div`,{className:`cliq-contact-divider`}),(0,W.jsxs)(`section`,{className:`cliq-contact-footer`,children:[(0,W.jsxs)(U,{to:`/terms/contactus`,className:`cliq-contact-footer-card`,children:[(0,W.jsx)(Ar,{}),(0,W.jsx)(`span`,{children:`Contact us`})]}),(0,W.jsxs)(U,{to:`/about-us`,className:`cliq-contact-footer-card`,children:[(0,W.jsx)(dr,{}),(0,W.jsx)(`span`,{children:`About us`})]}),(0,W.jsxs)(U,{to:`/support/tickets`,className:`cliq-contact-footer-card`,children:[(0,W.jsx)(Sr,{}),(0,W.jsx)(`span`,{children:`Customer care`})]})]})]})}function Qr(){return(0,W.jsxs)(`main`,{className:`cliq-about-page`,children:[(0,W.jsxs)(`section`,{className:`cliq-about-content`,children:[(0,W.jsx)(`h2`,{children:`We’re a Movement Beyond Style`}),(0,W.jsx)(`p`,{children:`Tata CLiQ Fashion is more than just an e-commerce platform – it stands at the intersection of style, individuality, and impact. In a world where trends constantly shift, we remain grounded, empowering you to define your own narrative. Our aim is to create a space where fashion is not just worn but lived – where every click brings you closer to expressing your true self.`}),(0,W.jsx)(`h3`,{children:`Our Vision`}),(0,W.jsx)(`p`,{children:`We aim to revolutionize fashion by building a platform where everyone can find their voice, identity, and tribe. We believe in the power of individuality, the beauty of diversity, and the importance of responsible fashion. Our vision is an inclusive future where style is more than an outward impression – it is an expression of who you truly are.`}),(0,W.jsx)(`h3`,{className:`cliq-about-spaced`,children:`Best in Stores`}),(0,W.jsx)(`p`,{children:`Discover curated collections tailored to every style and need.`}),(0,W.jsxs)(`ul`,{children:[(0,W.jsx)(`li`,{children:`CLiQ Drip: Capture everyone’s attention with our Gen Z edit, where fashion meets street style.`}),(0,W.jsx)(`li`,{children:`Sneaker Store: Give your look a slick finish with our latest drops of hypebeast-approved kicks.`}),(0,W.jsx)(`li`,{children:`Indie Finds Store: Discover handpicked pieces from homegrown brands, blending tradition with modern sensibility.`}),(0,W.jsx)(`li`,{children:`Lingerie Store: Redefine confidence with a collection designed to flatter every curve.`}),(0,W.jsx)(`li`,{children:`Tata CLiQ Palette: Explore a curated selection of skincare, makeup, and wellness essentials to put your best face forward.`})]}),(0,W.jsx)(`h3`,{className:`cliq-about-spaced`,children:`Endless Options, Now Yours`}),(0,W.jsx)(`p`,{children:`Explore over 6,000 brands and a wide array of styles, making it effortless to find something for every mood, occasion, and moment.`}),(0,W.jsx)(`h3`,{className:`cliq-about-spaced`,children:`The e-Stylist: Your Fashion Guide`}),(0,W.jsx)(`p`,{children:`Be inspired by The e-Stylist, your digital fashion companion. Dive into:`}),(0,W.jsxs)(`ul`,{children:[(0,W.jsx)(`li`,{children:`Trend Reports: Stay updated on what’s in and what’s next.`}),(0,W.jsx)(`li`,{children:`How-to-Style Playbooks: Build your wardrobe with practical styling advice.`}),(0,W.jsx)(`li`,{children:`Care & Maintenance Guides: Keep your wardrobe timeless with expert tips.`}),(0,W.jsx)(`li`,{children:`Curated Shopping Lists: Explore trendy collections tailored to your personal style.`})]}),(0,W.jsx)(`h3`,{children:`An Effortless Shopping Journey`}),(0,W.jsx)(`p`,{className:`cliq-about-last`,children:`Navigate seamlessly with curated category and brand pages designed to deliver a trend-driven experience every time. Our goal is simple: to help you discover your perfect style with ease.`})]}),(0,W.jsx)(`div`,{className:`cliq-about-divider`}),(0,W.jsxs)(`section`,{className:`cliq-about-support`,children:[(0,W.jsxs)(U,{to:`/terms/contactus`,className:`cliq-about-support-card`,children:[(0,W.jsx)(Ar,{}),(0,W.jsx)(`span`,{children:`Contact us`})]}),(0,W.jsxs)(U,{to:`/terms/aboutus`,className:`cliq-about-support-card`,children:[(0,W.jsx)(Hr,{}),(0,W.jsx)(`span`,{children:`About us`})]}),(0,W.jsxs)(U,{to:`/terms/contactus`,className:`cliq-about-support-card`,children:[(0,W.jsx)(Sr,{}),(0,W.jsx)(`span`,{children:`Customer care`})]})]})]})}function $r(){return(0,W.jsxs)(`main`,{className:`cliq-gift-terms-page`,children:[(0,W.jsxs)(`section`,{className:`cliq-gift-terms-content`,children:[(0,W.jsx)(`h1`,{children:`CLiQ Cash Terms & Conditions`}),(0,W.jsx)(`p`,{children:`These terms and conditions apply to Tata CLiQ Gift Cards ("Gift Cards") issued by Pine Labs Limited (formerly known as Pine Labs Private Limited) ("Pine Labs") under the brand name of "Pine Labs". Pine Labs is a limited company organized under the laws of India, and is the issuer of Gift Cards. By purchasing or using a Gift Card, you agree to and accept these terms and conditions.`}),(0,W.jsx)(`h3`,{children:`Redemption.`}),(0,W.jsx)(`p`,{children:`Gift Cards may only be redeemed toward the purchase of eligible products on www.tatacliq.com, https://luxury.tatacliq.com/ and https://palette.tatacliq.com/. Gift Cards are not applicable on purchase of bullion. Additionally, Gift Cards will not be applicable on purchase of gold jewellery from 20th June 2025 onwards.`}),(0,W.jsx)(`p`,{children:`Gift Cards are deducted from the redeemer's CLiQ Cash balance. Any unused CLiQ Cash balance will remain associated with the redeemer's account and applied to purchases in order of earliest expiration date.`}),(0,W.jsx)(`p`,{children:`If a purchase exceeds the redeemer's CLiQ Cash balance, the remaining amount must be paid with a credit card, net banking or debit card. No fees or charges apply to Gift Cards.`}),(0,W.jsx)(`p`,{children:`Gift Cards, including any unused Gift Card balances, expire one year from the date of issuance. Gift Cards cannot be used to purchase other gift cards. Gift Cards cannot be reloaded, resold, transferred for value or redeemed for cash.`}),(0,W.jsx)(`h3`,{children:`Fraud.`}),(0,W.jsx)(`p`,{children:`Pine Labs or Tata CLiQ is not responsible if a Gift Card is lost, stolen, destroyed or used without permission. Tata UniStore Limited ("Tata CLiQ") will have the right to close customer accounts and take payment from alternative forms of payment if a fraudulently obtained Gift Card is redeemed and/or used to make purchases on www.tatacliq.com.`}),(0,W.jsx)(`h3`,{children:`Terms & Conditions.`}),(0,W.jsx)(`p`,{children:`Please find below the process for registration of a user of the Tata CLiQ Gift Card. The registration process is mandated by the Reserve Bank of India for all users of Tata CLiQ Gift Cards prior to redemption.`}),(0,W.jsx)(`h3`,{children:`User flow for loading Gift Card value into Tata CLiQ/User Account.`}),(0,W.jsx)(`p`,{children:`Every holder of Gift Cards shall be required to add the value stored on such Gift Card into the Tata CLiQ/User Account as a prerequisite to redemption. Loading the Gift Card onto the Tata CLiQ/User Account shall constitute registration of the User.`}),(0,W.jsx)(`p`,{children:`Tata CLiQ shall honour and consider requests for blocking of Gift Cards only from users who have registered in accordance with the terms above.`}),(0,W.jsx)(`h3`,{children:`For Dispute and Liability.`}),(0,W.jsx)(`p`,{children:`Please refer to the Customer Grievance policy for liability, dispute and unauthorized transactions: https://www.qwikcilver.com/grievance-policy/`}),(0,W.jsx)(`h3`,{children:`Governing Law and Jurisdiction.`}),(0,W.jsx)(`p`,{children:`These terms and conditions are governed by and construed in accordance with the laws of India. You, Pine Labs and Tata CLiQ each agree to submit to the exclusive jurisdiction of the courts at Mumbai.`}),(0,W.jsx)(`h3`,{children:`Limitation of Liability.`}),(0,W.jsx)(`p`,{children:`Neither Pine Labs nor Tata CLiQ make any warranties, express or implied, with respect to Gift Cards, including warranties of merchantability or fitness for a particular purpose.`}),(0,W.jsx)(`h3`,{children:`General Terms.`}),(0,W.jsx)(`p`,{children:`The tatacliq.com Conditions of Use apply to Gift Cards. Pine Labs reserves the right to change these Gift Card terms and conditions from time to time in its discretion and without prior notice, subject to applicable law.`}),(0,W.jsx)(`p`,{children:`Pine Labs Contact Information.`}),(0,W.jsx)(`p`,{children:`Customer Service contact number: 080 6718 1401`}),(0,W.jsx)(`p`,{children:`Website address: www.qwikcilver.com`})]}),(0,W.jsx)(`div`,{className:`cliq-gift-terms-divider`}),(0,W.jsxs)(`section`,{className:`cliq-gift-terms-support`,children:[(0,W.jsxs)(U,{to:`/terms/contactus`,className:`cliq-gift-terms-card`,children:[(0,W.jsx)(Ar,{}),(0,W.jsx)(`span`,{children:`Contact us`})]}),(0,W.jsxs)(U,{to:`/about-us`,className:`cliq-gift-terms-card`,children:[(0,W.jsx)(dr,{}),(0,W.jsx)(`span`,{children:`About us`})]}),(0,W.jsxs)(U,{to:`/support/tickets`,className:`cliq-gift-terms-card`,children:[(0,W.jsx)(Sr,{}),(0,W.jsx)(`span`,{children:`Customer care`})]})]})]})}var ei=[{icon:Fr,title:`Shopping`,description:`Place order, payment types, delivery modes, etc.`},{icon:kr,title:`Offers & Promotions`,description:`Deals & offers, redeem offer & coupon, etc.`},{icon:Wr,title:`Payments`,description:`Payment options, CoD, UPI, EMI options, etc.`},{icon:hr,title:`Orders`,description:`Manage your orders, order status, etc.`},{icon:Hr,title:`Manage Your Account`,description:`Create account, password reset, etc.`},{icon:Br,title:`Shipping & Delivery`,description:`Track order, shipping charge, delivery issues, etc.`},{icon:Ir,title:`Cancellation`,description:`Order cancellation, refund status, etc.`},{icon:Or,title:`Returns & Refunds`,description:`Return product, return pickup, refund modes, etc.`},{icon:cr,title:`Installation & Warranty`,description:`Product warranty, product installation, etc.`},{icon:vr,title:`CLiQ Cash`,description:`Redeem gift cards, manage CLiQ points, etc.`}],ti={Shopping:[`Why do I see different prices for the same product?`,`What does the term pre-order mean?`,`Can I cancel a pre-ordered item?`,`How do I know if a product will fit me?`,`Can you notify me once a product is back in stock?`,`My shipping address and billing address may be different. Will that be a problem?`,`What are the modes of delivery available?`,`How do I find out if Tata CLiQ delivers to my location?`,`How do I find out about delivery charges?`,`Will all brand/sellers on Tata CLiQ ship to the area I live in?`,`Why does the delivery time vary from brand/seller to brand/seller?`,`Do you deliver internationally?`,`Can I request different items from my bag to be delivered separately?`,`My schedule is fully booked. Can I choose a specific date and time for delivery?`,`Can I choose a specific date and time to collect a Tata CLiQ order from the store?`,`Why is the Cash on Delivery (COD) payment option not available at my location?`,`How do I place an order?`],"Offers & Promotions":[`How do I find the best deals on Tata CLiQ?`,`Are there any offers for new customers?`,`Do I get any loyalty points for shopping on Tata CLiQ?`,`How do I redeem a coupon?`,`Why am I unable to redeem my coupon?`],Payments:`What is Tata Pay Later?(What are the benefits of Tata Pay Later?(Who are the lending partners of Tata Pay Later?(How can I register myself for Tata Pay Later?(What if I lose my internet connection and drop off during registration?(What documents I need to apply for Tata Pay Later?(My bank is not there in list of banks for setting up auto debit eNACH(What are the eligibility criteria to apply for Tata Pay Later?(Will I get refund of the money deducted during eNACH setup?(My request got rejected, when can I reapply to get the limit?(How do I use Tata Pay Later for carrying out a purchase?(How do I delink or unlink Tata Pay Later from Tata CLiQ payment page?(Will I be required to put OTP every time to complete the transaction?(I am not able to see Tata Pay Later as an option during the checkout(How can I check my available limit & other transaction details?(Can I purchase product worth more than my available limit?(I did a transaction which got failed, but my limit is blocked. By when should I expect reinstatement of my limit?(Can I use NeuCoins and other applicable offers while doing payment with Tata Pay Later?(Will I get NeuCoins for doing transaction using Tata Pay Later?(I have not made this transaction, but it is showing in my Tata Pay Later dashboard. What should I do?(My limit is deducted but order is not placed.(How does the transaction get adjusted if my order is cancelled, returned or not fulfilled?(When is the due date to pay my dues?(How can I pay my dues?(What happens if my dues remain unpaid?(Will there be any charges if I do not clear dues on time?(I am not able to pay back total due amount, can I clear my dues partially?(How much time does it take to reflect repayment made in my account statement?(Will I get any communication regarding due amount?(What will happen if I have paid funds twice, through auto debit from bank account and manually from the app?(How can I get the limit upgraded?(How can I cancel Tata Pay Later limit?(What are the reasons for blocking of Tata Pay Later limit?(What all account information is accessible to me through Tata Pay Later dashboard?(Is my data shared with anyone?(What is the key fact statement and where can I see it and will I get it on email?(What is the process to delete or revoke my consent for data stored at Tata Pay Later?(What is an EMI payment option?(How do I know if my order is eligible for an EMI?(How do I know if the EMI payment process was successful?(What happens if I cancel an order that is paid for using the EMI option?(What are the payments modes available on Tata CLiQ?(How does the COD payment option work?(How do I save my card details so that I can check out quickly?(How do I remove my saved card details?(I got charged for my order but I haven't received an order confirmation mail or SMS. What should I do?(How many cards can I save to my Tata CLiQ account?(I typed an incorrect number while adding my card. How do I correct it?(What is the Save Card feature?(I received a message that says payment is pending. What does this mean?(I got a message saying Payment has timed out.(Is it safe to use my credit/debit card?(What card information does Tata CLiQ store?(How does Tata CLiQ prevent card fraud?(Where do I find interest rates for credit card EMI plans?(Can I pay with any credit card?(Can I use a saved card to make an EMI payment?(Can I use any debit card to pay for my order?(Can I use the Cash on Delivery payment option for every product I buy on Tata CLiQ?(Can I pay for my purchases on the app using my credit/debit cards or Netbanking?(How do I find the 3D Secure password for my credit/debit card?(What steps I have to follow to use UPI on Tata CLiQ site?(What happens if I enter wrong UPI-PIN during a transaction?(What happens if I forget my UPI pin?(Why is my UPI transaction failing?(I have paid for my UPI transaction but not received anything. Why is that?(What if my account is debited but the UPI transaction does not go through?(Can I put a stop payment request for funds transferred by UPI?(Will you ever auto-deduct payments from my account for UPI?(My UPI transaction has failed but my bank account has been debited.(I've changed my mobile number in my phone. Do I need to set up UPI ID again?(How do I delete my UPI ID?(What is tokenization?(What are the benefits of Tokenization?(Who will tokenize my cards?(Is it mandatory to tokenize a card?(How can I tokenize my previously saved cards?(Which of my cards can be tokenized as per new RBI guidelines?(How do I provide my consent to tokenize the card?(Do I need to provide consent separately for each card?(My card is also stored in other accounts of my friend or family member. Do they also need to tokenize the card again as per RBI guidelines?(Do I need to pay any charges for tokenizing my card?(I gave consent and OTP to tokenize my card, but my card was not tokenized?(How can I remove my tokenized card?`.split(`(`),Orders:[`I cannot see my order in the ‘My Orders’ section`,`When will my order arrive?`,`I want to know where my package is. How can I track my order?`,`How can I modify an order that I’ve already placed?`,`Can I change the delivery address after I’ve placed my order?`,`Is my order confirmed? Where can I find confirmation details?`,`All these order statuses are confusing. What do they mean?`,`How quickly can I get my order delivered?`,`Why is the status on the logistics company's website different from the status shown in My Orders?`,`What if my package is opened/tampered with?`],"Manage Your Account":[`Do I need a Tata CLiQ account to be able to shop?`,`How can I create an account?`,`Is my personal information kept private?`,`I forgot my password. How do I reset it?`,`How can I change the password for my Tata CLiQ account?`,`Can I revoke my decision to delete the account?`,`Can I create another account on CLiQ in the future?`,`What will happen to my current orders if I submit a request to delete my account?`,`What will happen to my past orders after my account is deleted?`,`Can I place orders after requesting account deletion?`,`Can I get notifications about ongoing offers / discounts after account deletion?`,`Can I get invoices for my orders after deletion?`,`Can I return a product after deleting my account?`,`Can I redeem my CLiQ Cash to Cash?`,`Can I transfer my CLiQ cash to another Tata CLiQ account?`,`Can I transfer my CLiQ cash to Tata Neu account?`,`What happens to my CLiQ Cash on deleting the account?`,`Can I use my NeuCoins if my account is deleted?`,`Can I use the same contact details to register again?`,`Can I view my NeuCoins if I create a new account?`,`What happens to my product reviews after my account is deleted?`],"Shipping & Delivery":[`My order is late. What should I do?`,`I missed my delivery. What happens now?`,`The order status says Delivered, but I haven’t received my order.`,`Can I choose a specific date and time for delivery?`,`Can I choose a specific time & date for collecting a QuiQ PiQ order from the store?`,`When will I get my order if it says Out for Delivery?`,`Will I be charged a shipping fee?`,`What should I do if my order is confirmed but hasn't been shipped yet?`,`Can I accept the shipment after opening and checking the contents inside?`,`My order has reached the nearest delivery hub, but isn't it out for delivery yet. Why?`,`Why can't I track my order even though it has been shipped?`,`How will my order be delivered?`,`I would like additional customised work done during the installation process. Who will bear the charges?`,`There is no seal on the warranty card I received. How will I claim my warranty?`,`I lost my warranty card/I did not receive a warranty card. What should I do?`,`Why did I receive only part of my order?`,`I paid for an Express Delivery, but my order didn't reach in the promised time. Now what?`,`Can products from different brands/sellers be delivered together?`,`What happens if my order remains undelivered?`,`I got a call from the logistics partner asking me to collect my order. What should I do?`,`Will the logistics partner call me before delivering my order?`,`I was asked to pay an excess amount by the logistics company. What should I do?`,`Do I get the option to check the contents of the package before accepting the delivery?`,`Can I pay by card upon delivery?`],Cancellation:[`How can I cancel my order?`,`When can I cancel my order?`,`Can I cancel only part of my order?`,`Why do I see a disabled cancel link?`,`How will I get my refund when I cancel an order?`,`Will I get the complete refund for the order I’ve cancelled?`,`What should I do if I don’t get my refund in the promised time?`,`This is not what I ordered. How do I replace it?`,`Why was my order cancelled by Tata CLiQ FASHION?`],"Returns & Refunds":`What is the Processing Fee?(What are the components of the Processing Fee?(Why am I supposed to pay a shipping fee?(Why am I supposed to pay a platform fee?(Why am I supposed to pay a packaging fee?(Will I get a full refund or only a partial amount in case of a return/cancellation?(I haven't received my delivery. Why hasn't the entire refund amount been issued?(How can I initiate a return?(What is the time period within which I can return a product?(When are returns not possible?(How should I pack my product for return?(Can I get a replacement for the product I've ordered?(Can I return a part of my order?(When returning a product, do I have to return the free gift that came with it?(The free gift I received is damaged/not working. What should I do?(What is the pick-up process for the return of a product?(Can I cancel my return request and choose to keep the product?(How do I track the status of a product I have returned?(I have received my order, but I can't see an option to initiate a return. What should I do?(Why was my return request rejected?(This is not what I ordered. How do I replace it?(When are refunds possible?(What is the mode of payment for refunds?(What details do you need to wire-transfer the refunded amount?(Can I change the mode of payment for my refund?(How will I know that my refund has been initiated?(I still haven't received my refund. Why?(I have purchased a product using Net banking, Credit Card, Debit Card, or COD. Can I opt for a refund in the form of CLiQ Cash while initiating the return?(My order was placed partially using CLiQ Cash and another payment option. Can I get my full refund in CLiQ Cash?(I have selected CLiQ Cash as my mode of refund while requesting a return. When will the refund reflect in my CLiQ Cash wallet?(While initiating the return, I opted for a CLiQ Cash refund. Can I change it to a bank refund option?(Will the shipping charges be refunded if I cancel my order?(Will the shipping charges be refunded if I return my order?`.split(`(`),"Installation & Warranty":[`Should I call Tata CLiQ Care for installation once my product is delivered?`,`Will my product be installed by the brand or Tata CLiQ?`,`What should I do if a service centre denies my request to repair the product?`,`Will my product warranty be affected if my appliance is installed by a local vendor?`,`Is installation offered on all products?`,`Will I be charged for installation?`,`What if the appliance I received is defective?`,`What products are classified as large appliance?`,`What is your return policy for large appliances?`,`Will a wall mount be included in the box if I buy a TV?`,`Tell me more about the extended warranty.`,`I would like additional customised work done during the installation process. Who will bear the charges?`,`There is no seal on the warranty card I received. How will I claim my warranty?`,`I lost my warranty card/I did not receive a warranty card. What should I do?`],"CLiQ Cash":[`Should I call Tata CLiQ Care for installation once my product is delivered?`,`Will my product be installed by the brand or Tata CLiQ?`,`What should I do if a service centre denies my request to repair the product?`,`Will my product warranty be affected if my appliance is installed by a local vendor?`,`Is installation offered on all products?`,`Will I be charged for installation?`,`What if the appliance I received is defective?`,`What products are classified as large appliance?`,`What is your return policy for large appliances?`,`Will a wall mount be included in the box if I buy a TV?`,`Tell me more about the extended warranty.`,`I would like additional customised work done during the installation process. Who will bear the charges?`,`There is no seal on the warranty card I received. How will I claim my warranty?`,`I lost my warranty card/I did not receive a warranty card. What should I do?`]},ni={Shopping:[`We are a marketplace and give multiple brands and sellers a platform to list their products. This is why you may see different prices for the same product. To see the best price available, click the Buy Now button.`,`At times, we're able to give you the chance to buy a much-wanted product before it is available in the market. This is when we list the product for pre-order, so you can pre-book and pay for it in advance. The product will be shipped by the brand or seller soon after the official launch.`,`You can cancel your order until the seller process it. To cancel your order, visit My Orders in the My Account section. However, please check for specific terms and conditions at the time of pre-ordering.`,`Please refer to the size guide provided; you can view size specifications and select the right product for you.`,`As the the inventory is refreshed at intervals, we would suggest that you add the product you want to purchase to your wish list and check in on it from time to time.`,`Not at all. You can choose to have separate shipping and billing addresses. Our team will deliver the order to your shipping address.`,`We offer 3 delivery modes Standard Delivery: Delivered in 3-6 business days. Express Delivery: Delivered in 1-2 business days. QUiQ PiQ: Order online & collect from store in 1-2 business days. The delivery options available to you will depend on your PIN code, as well as the product you choose to buy and the brand/brand/seller's policies.`,`When you enter your PIN code while placing your order, we will instantly be able to tell you if we can deliver to your location.`,`Delivery charges, where applicable, will be added to your total at Checkout.`,`Whether a brand/seller can ship to your area or not depends on the brand/seller’s capability to service your area through self or partner logistics networks, and legal restrictions, if any. brand/sellers may choose to not service certain areas based on their business policies or discretion`,`The delivery time depends upon the availability of the product purchased, and the handling time for the brand/seller and logistics partner.`,`We don’t deliver internationally at the moment. Right now, you can place your orders from anywhere in the world as long as the shipping address is in India.`,`Unfortunately, at the moment we can’t ship different products in the same bag to separate addresses. We hope we can make this happen for you soon.`,`We always show you the estimated delivery date for all the items in your shopping bag. We advise you to place your order keeping in mind when they will be delivered, and if that works for you. Unfortunately, you can’t choose a specific date and time for delivery on Tata CLiQ right now. But soon, maybe.`,`We offer a 7-day window within which to collect the product from the store; this starts from the date the product has been made available in-store.`,`The Cash on Delivery (COD) payment option is only available if the logistics partner delivering to your location offers the option. You can check if this payment option is available to you at Checkout. Please note that logistics companies also place limits on the amount you can pay through cash on delivery based on the destination, and your order could have exceeded this limit.`,`To place an order, please follow these steps:1. Select the product you want to buy and check availability and delivery options at your preferred PIN code. If you are buying clothes or shoes please select the desired size.2. Add products to your bag and then click on the Buy Now button.3. If this is the first time you are shopping with us, add a delivery address; if you've shopped with us before, select a saved address.4. Use a preferred payment mode and confirm the order.`]},ri=[{icon:lr,title:`Product related`},{icon:xr,title:`Website related`},{icon:Ir,title:`Selling`},{icon:Fr,title:`Buying`},{icon:Lr,title:`Promotions & Offers`},{icon:vr,title:`EGV / CLiQ Point`}];function ii(){let[e,t]=(0,x.useState)(null),[n,r]=(0,x.useState)(null),i=(0,x.useRef)(null);(0,x.useEffect)(()=>{e&&requestAnimationFrame(()=>{i.current?.scrollIntoView({behavior:`smooth`,block:`start`})})},[e]);let a=e=>{t(e),r(null)};return(0,W.jsx)(`main`,{className:`cliq-care-page`,children:(0,W.jsxs)(`div`,{className:`cliq-care-layout`,children:[(0,W.jsxs)(`aside`,{className:`cliq-care-sidebar`,children:[(0,W.jsx)(`h2`,{children:`All Help Topics`}),(0,W.jsx)(`div`,{className:`cliq-care-topic-list`,children:ei.map(t=>{let n=t.icon;return(0,W.jsxs)(`button`,{type:`button`,onClick:()=>a(t.title),className:`cliq-care-topic ${e===t.title?`active`:``}`,children:[(0,W.jsx)(n,{className:`cliq-care-topic-icon`}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:t.title}),(0,W.jsx)(`small`,{children:t.description})]})]},t.title)})})]}),(0,W.jsx)(`section`,{className:`cliq-care-main`,children:e?(0,W.jsxs)(`section`,{className:`cliq-care-faq-panel`,ref:i,children:[(0,W.jsxs)(`div`,{className:`cliq-care-faq-header`,children:[(0,W.jsx)(`h2`,{children:`All Help Topics`}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>{t(null),r(null)},children:`Go Back to Previous Page`})]}),(0,W.jsxs)(`div`,{className:`cliq-care-faq-body`,children:[(0,W.jsxs)(`h3`,{children:[e,(0,W.jsxs)(`span`,{children:[` `,`(Browse all help topics related to `,e,`)`]})]}),(0,W.jsx)(`div`,{className:`cliq-care-faq-list`,children:(ti[e]||[]).map((t,i)=>(0,W.jsxs)(`div`,{className:`cliq-care-faq-item`,children:[(0,W.jsx)(`button`,{type:`button`,className:`cliq-care-faq-question`,"aria-expanded":n===i,onClick:()=>r(n===i?null:i),children:t}),n===i&&(0,W.jsxs)(`div`,{className:`cliq-care-faq-answer`,children:[(0,W.jsx)(`p`,{children:ni[e]?.[i]||`For assistance with this question, please contact Tata CLiQ Care through the support options available on your account.`}),(0,W.jsxs)(`div`,{className:`cliq-care-helpful`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Was this helpful?`}),(0,W.jsx)(`p`,{children:`Let us know. We're here to help!`})]}),(0,W.jsxs)(`div`,{className:`cliq-care-helpful-actions`,children:[(0,W.jsx)(`button`,{type:`button`,children:`Yes`}),(0,W.jsx)(`button`,{type:`button`,children:`No`})]})]})]})]},`${e}-${i}`))})]})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`section`,{className:`cliq-care-hero`,children:[(0,W.jsxs)(`div`,{className:`cliq-care-hero-text`,children:[(0,W.jsx)(`h1`,{children:`CLiQ Care`}),(0,W.jsx)(`p`,{children:`Your one stop solution center. We are happy to help you.`})]}),(0,W.jsx)(`div`,{className:`cliq-care-agent-art`,children:(0,W.jsx)(`div`,{className:`cliq-care-agent-circle`,children:(0,W.jsx)(Sr,{size:76,strokeWidth:1.2})})})]}),(0,W.jsxs)(`section`,{className:`cliq-care-orders`,children:[(0,W.jsx)(`div`,{className:`cliq-care-orders-art`,children:(0,W.jsx)(`div`,{className:`cliq-care-phone`,children:(0,W.jsx)(Fr,{size:45,strokeWidth:1.4})})}),(0,W.jsx)(`h2`,{children:`Need help with recent orders?`}),(0,W.jsxs)(`p`,{children:[`You have to login to TATA CLiQ app in order`,(0,W.jsx)(`br`,{}),`to view your recent orders.`]}),(0,W.jsx)(U,{to:`/react/login`,className:`cliq-care-login`,children:`LOGIN NOW`})]}),(0,W.jsxs)(`section`,{className:`cliq-care-other-issues`,children:[(0,W.jsx)(`h2`,{children:`Other Issues`}),(0,W.jsx)(`div`,{className:`cliq-care-issue-grid`,children:ri.map(e=>{let t=e.icon;return(0,W.jsxs)(`button`,{type:`button`,className:`cliq-care-issue-card`,onClick:()=>a(e.title),children:[(0,W.jsx)(`span`,{className:`cliq-care-issue-icon`,children:(0,W.jsx)(t,{size:36,strokeWidth:1.5})}),(0,W.jsx)(`span`,{children:e.title})]},e.title)})})]})]})})]})})}var ai=``.replace(/\/$/,``),oi=`fruveto:jwt-auth-changed`;async function si(){let e=await fetch(`${ai}/react/api/auth/me`,{method:`GET`,credentials:`include`,cache:`no-store`,headers:{Accept:`application/json`}});if(e.status===401||e.status===403)return{authenticated:!1,user:null};let t=await e.json().catch(()=>({}));if(!e.ok)throw Error(t.message||`Unable to verify login (${e.status}).`);return!t.success||!t.authenticated||!t.user?.id?{authenticated:!1,user:null}:{authenticated:!0,user:t.user}}function ci(){typeof window<`u`&&window.dispatchEvent(new Event(oi))}var li=``.replace(/\/$/,``);function ui(e){return`${li}${e}`}var di=`fruveto.active-shop-location.v2`,fi=`fruveto.home-catalog-cache.v1`,pi=300*1e3,mi=null,hi=0,gi=new Map,_i=new Map,vi=0;function yi(e){if(e==null||e===``)return null;let t=Number(e);return Number.isFinite(t)?t:null}function bi(e,t=`current`){if(!e||typeof e!=`object`)return null;let n=e,r=yi(n.latitude??n.lat),i=yi(n.longitude??n.lng??n.lon);return r===null||i===null||r<-90||r>90||i<-180||i>180?null:{...n,source:String(n.source||t).trim()||t,latitude:r,longitude:i,name:String(n.name||n.location_name||`Current location`).trim()||`Current location`}}function xi(){let e=Date.now();if(mi&&e-hi<pi)return mi;if(mi=null,hi=0,typeof window>`u`)return null;try{let t=window.sessionStorage.getItem(di);if(!t)return null;let n=JSON.parse(t),r=yi(n.cached_at),i=bi(n.location);return i&&r!==null&&e-r<pi?(mi=i,hi=r,i):(window.sessionStorage.removeItem(di),null)}catch{return null}}function Si(e){return e?[e.source||``,String(e.address_id||``),Number(e.latitude).toFixed(6),Number(e.longitude).toFixed(6)].join(`|`):``}function Ci(){if(!(typeof window>`u`))try{window.sessionStorage.removeItem(fi)}catch{}}function wi(){vi+=1,gi.clear(),_i.clear(),Ci()}function Ti(e){let t=Si(xi()),n=bi(e,e.source||`current`);if(!n)throw Error(`The selected location has invalid coordinates.`);if(mi=n,hi=Date.now(),t&&t!==Si(n)&&wi(),typeof window<`u`)try{window.sessionStorage.setItem(di,JSON.stringify({cached_at:hi,location:n}))}catch{}return n}function Ei(e){if(!(e instanceof CustomEvent))return;let t=e.detail&&typeof e.detail==`object`?e.detail:{},n=bi({...t,address_id:t.address_id??t.addressId,name:t.name||(t.source===`saved`?`Saved delivery location`:`Current location`)},String(t.source||`current`));n&&Ti(n)}if(typeof window<`u`){let e=window;e.__fruvetoLocationCacheListener||=(e.addEventListener(`delivery-location-updated`,Ei),!0)}async function Di(e,t={},n=1e4){let r=new AbortController,i=window.setTimeout(()=>r.abort(),n);try{return await fetch(e,{...t,signal:r.signal})}catch(e){throw e instanceof DOMException&&e.name===`AbortError`?new K(`The server took too long to respond. Please try again.`,408,{code:`REQUEST_TIMEOUT`}):e}finally{window.clearTimeout(i)}}var K=class extends Error{status;code;errors;csrfToken;loginUrl;constructor(e,t,n={}){super(e),this.name=`ApiRequestError`,this.status=t,this.code=String(n.code||``).trim().toUpperCase(),this.errors=Array.isArray(n.errors)?n.errors.map(String):[],this.csrfToken=String(n.csrf_token||``).trim(),this.loginUrl=String(n.login_url||`/react/login`).trim()}};async function Oi(e){let t=await e.json().catch(()=>({}));if(!e.ok||t.success===!1)throw new K(t.message||`Request failed with status ${e.status}.`,e.status,t);return t}async function ki(e,t,n=``,r=0){let i=new URLSearchParams;n.trim()&&i.set(`csrf_token`,n.trim());for(let[e,n]of Object.entries(t))n!==void 0&&i.set(e,String(n));let a={method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/x-www-form-urlencoded;charset=UTF-8`,...n.trim()?{"X-CSRF-Token":n.trim()}:{}},body:i.toString()};return Oi(r>0?await Di(ui(e),a,r):await fetch(ui(e),a))}typeof window<`u`&&window.addEventListener(oi,()=>{Ai=null});var Ai=null,ji=`/react/api/commerce`,Mi=null,Ni=null,Pi=0,Fi=0,Ii=0,Li=9e4;function Ri(){let e=Mi;return!e||Date.now()-e.at>Li?null:e.payload}function zi(){return Ri()}function Bi(){Mi=null,Ni=null,Pi+=1,Ii+=1}typeof window<`u`&&window.addEventListener(oi,Bi);async function Vi(e,t,n){let r=++Pi,i=Ii;try{let a=await ki(e,t,n,15e3);return i===Ii&&r>=Fi&&(Fi=r,Mi={payload:a,at:Date.now()}),a}catch(e){throw i===Ii&&(Mi=null),e}}async function Hi(){let e=Pi;if(Ni?.revision===e)return Ni.promise;let t=Ii,n=(async()=>{let n=await Oi(await Di(ui(`${ji}/cart`),{method:`GET`,credentials:`include`,cache:`no-store`,headers:{Accept:`application/json`}},15e3));return t===Ii&&e===Pi&&(Mi={payload:n,at:Date.now()}),n})(),r={revision:e,promise:n};Ni=r;try{return await n}finally{Ni===r&&(Ni=null)}}async function Ui(e,t,n){return Vi(`${ji}/cart/items/${encodeURIComponent(e)}`,{quantity:Math.max(1,Math.min(99,Number(t||1)))},n)}async function Wi(e,t,n){return Vi(`${ji}/cart/items/${encodeURIComponent(e)}/update`,t,n)}async function Gi(e,t){return Vi(`${ji}/cart/items/${encodeURIComponent(e)}/remove`,{},t)}async function Ki(){return Oi(await fetch(ui(`${ji}/orders`),{method:`GET`,credentials:`include`,cache:`no-store`,headers:{Accept:`application/json`}}))}async function qi(e){return Oi(await fetch(ui(`${ji}/orders/${encodeURIComponent(e)}`),{method:`GET`,credentials:`include`,cache:`no-store`,headers:{Accept:`application/json`}}))}function Ji(e){return{recipient_name:e.recipient_name.trim(),phone:e.phone.trim(),alternate_phone:e.alternate_phone.trim(),address_line1:e.address_line1.trim(),address_line2:e.address_line2.trim(),landmark:e.landmark.trim(),city:e.city.trim(),state:e.state.trim(),postal_code:e.postal_code.trim(),country:e.country.trim()||`India`,address_type:e.address_type,latitude:e.latitude.trim(),longitude:e.longitude.trim(),is_default:e.is_default}}async function Yi(){return Oi(await fetch(ui(`${ji}/addresses`),{method:`GET`,credentials:`include`,cache:`no-store`,headers:{Accept:`application/json`}}))}async function Xi(e,t){return ki(`${ji}/addresses`,Ji(e),t)}async function Zi(e,t,n){return ki(`${ji}/addresses/${encodeURIComponent(e)}/update`,Ji(t),n)}async function Qi(e,t){return ki(`${ji}/addresses/${encodeURIComponent(e)}/default`,{},t)}async function $i(e,t){return ki(`${ji}/addresses/${encodeURIComponent(e)}/delete`,{},t)}async function ea(e=`cart`){let t=new URLSearchParams;return t.set(`mode`,e),Oi(await fetch(ui(`${ji}/checkout?${t.toString()}`),{method:`GET`,credentials:`include`,cache:`no-store`,headers:{Accept:`application/json`}}))}var ta=`rudraamshika.guest-cart.v1`,na=()=>{typeof window<`u`&&window.dispatchEvent(new Event(`cart-updated`))},ra=e=>Math.max(0,Math.min(99,Math.trunc(Number(e)||0)));function ia(){try{let e=JSON.parse(localStorage.getItem(ta)||`[]`);return Array.isArray(e)?e.filter(e=>!!e&&typeof e.itemId==`string`&&e.itemId.length<150).slice(0,100).map(e=>({itemId:e.itemId,quantity:ra(e.quantity)})).filter(e=>e.quantity>0):[]}catch{return[]}}function aa(e){localStorage.setItem(ta,JSON.stringify(e.filter(e=>e.quantity>0))),na()}var oa=()=>ia().reduce((e,t)=>e+t.quantity,0);function sa(e,t,n){let r=Math.max(0,Math.min(99,Math.trunc(Number(n)||0))),i=Math.max(0,Math.min(r,ra(t))),a=ia().filter(t=>t.itemId!==e);return i&&a.push({itemId:e,quantity:i}),aa(a),i}function ca(e,t,n){let r=ia().find(t=>t.itemId===e)?.quantity||0,i=Math.max(0,Math.min(99,Number(n)||0));if(r+t>i)throw Error(`Only ${i} item(s) are currently in stock, including those already in your cart.`);sa(e,r+t,i)}var la=(e,t)=>{for(let n of e){let e=(n.items||[]).find(e=>e.id===t);if(e)return{item:e,category:n};for(let e of n.items||[]){let r=e.variants?.find(e=>e.id===t);if(r)return{category:n,item:{...e,...r,name:`${e.name} — ${[r.color,r.size,r.material,r.capacity,r.style,r.weight,r.model].filter(Boolean).join(` / `)}`,image_url:r.image_url||e.image_url}}}}};async function ua(){let e=``.replace(/\/$/,``),t=await fetch(`${e}/react/api/catalog/categories`,{credentials:`include`,cache:`no-store`});if(!t.ok)throw Error(`Unable to verify product stock`);let n=await t.json();return Array.isArray(n.categories)?n.categories:[]}async function da(){let e=``.replace(/\/$/,``),t=await fetch(`${e}/react/api/auth/session`,{credentials:`include`,cache:`no-store`});if(!t.ok)throw Error(`Unable to check account status`);return t.json()}async function fa(e,t){let n=await da();return n.authenticated?(await Ui(e.id,t,n.csrf_token),na(),`account`):(ca(e.id,t,Number(e.stock_quantity)||0),`guest`)}var pa=null;function ma(){return pa||(pa=(async()=>{let e=await da();if(!e.authenticated)throw Error(`Sign in to continue to checkout.`);let t=ia();if(!t.length)return{merged:0,remaining:0};let n=await ua(),r=await Hi(),i=0;for(let a of t){let t=la(n,a.itemId);if(!t)throw Error(`A saved item is no longer available. Remove it from the guest cart before checkout.`);let o=Math.max(0,Number(t.item.stock_quantity)||0),s=r.items?.find(e=>String(e.item_id)===a.itemId)?.quantity||0;if(a.quantity+s>o)throw Error(`${t.item.name}: only ${o} in stock (${s} already in your account cart). Adjust the guest quantity before checkout.`);await Ui(a.itemId,a.quantity,e.csrf_token),sa(a.itemId,0,o),i++}return{merged:i,remaining:ia().length}})().finally(()=>{pa=null}),pa)}var ha=``.replace(/\/$/,``);async function ga(e,t={}){let n=await fetch(`${ha}${e}`,{credentials:`include`,cache:`no-store`,...t}),r=await n.json();if(!n.ok||r.success===!1)throw Error(r.message||`Unable to process the order request.`);return r}var _a=e=>ga(`/react/api/admin/orders/${encodeURIComponent(e)}`),va=()=>ga(`/react/api/admin/orders`),ya=(e,t)=>ga(`/react/api/admin/orders/${encodeURIComponent(e)}/seen`,{method:`POST`,headers:{"Content-Type":`application/json`,"X-CSRF-Token":t},body:JSON.stringify({csrf_token:t})}),ba=(e,t,n,r=``,i=``,a={})=>ga(`/react/api/admin/orders/${encodeURIComponent(e)}/status`,{method:`POST`,headers:{"Content-Type":`application/json`,"X-CSRF-Token":n},body:JSON.stringify({status:t,note:r,estimated_delivery_date:i,...a,csrf_token:n})}),xa=``.replace(/\/$/,``);function Sa(e,t){return e.filter(e=>(e.parent_id||``)===t)}function Ca(e){let t=new Map;for(let n of e.items||[]){let e=(n.group_name||``).trim();e&&t.set(e.toLocaleLowerCase(),e)}return[...t.values()]}function wa(e,t,n=[]){if(n.includes(e.id))return[];let r=[...n,e.id];return[e,...Sa(t,e.id).flatMap(e=>wa(e,t,r))]}function Ta(e,t){let n=wa(e,t),r=[];for(let i of n){let n=Ca(i),a=Sa(t,i.id);if(i.id!==e.id&&n.length===0&&a.length===0)continue;let o=[...n.map(e=>({label:e,to:`/categories/${encodeURIComponent(i.slug)}?group=${encodeURIComponent(e)}`})),...a.map(e=>({label:e.name,to:`/categories/${encodeURIComponent(e.slug)}`}))];r.push({key:i.id,title:i.name,slug:i.slug,links:o})}return r}function Ea(e,t){let n=Array.from({length:t},()=>[]);return e.forEach((e,r)=>{n[r%t].push(e)}),n.filter(e=>e.length>0)}function Da({close:e}){let[t,n]=(0,x.useState)([]),[r,i]=(0,x.useState)(!1),[a,o]=(0,x.useState)(``),s=B();(0,x.useEffect)(()=>{let e=new AbortController;return fetch(`${xa}/react/api/catalog/categories`,{credentials:`include`,signal:e.signal}).then(e=>{if(!e.ok)throw Error(`Category menu is unavailable`);return e.json()}).then(e=>{n(Array.isArray(e.categories)?e.categories:[])}).catch(()=>{}),()=>e.abort()},[]),(0,x.useEffect)(()=>{i(!1)},[s.pathname,s.search]);let c=(0,x.useMemo)(()=>new Set(t.map(e=>e.id)),[t]),l=(0,x.useMemo)(()=>t.filter(e=>!e.parent_id||!c.has(e.parent_id)||e.parent_id===e.id),[t,c]),u=(0,x.useMemo)(()=>l.find(e=>e.id===a)||l[0],[l,a]),d=(0,x.useMemo)(()=>u?Ea(Ta(u,t),4):[],[u,t]);function f(){i(!1),e()}function p(e){e.stopPropagation(),i(e=>!e)}return(0,W.jsxs)(`div`,{className:`ec-shop-menu`,children:[(0,W.jsxs)(`button`,{type:`button`,className:`ec-shop-trigger ${r?`is-open`:``}`,"aria-expanded":r,"aria-controls":`ec-shop-contents`,onClick:p,children:[(0,W.jsx)(`span`,{className:`ec-shop-trigger-label`,children:`Categories`}),(0,W.jsx)(`span`,{className:`ec-shop-trigger-arrow`,"aria-hidden":`true`,children:r?`▴`:`▾`})]}),r&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`button`,{type:`button`,className:`ec-mega-backdrop`,"aria-label":`Close categories menu`,onClick:f}),(0,W.jsx)(`div`,{id:`ec-shop-contents`,className:`ec-mega-menu`,role:`navigation`,"aria-label":`Product categories and subcategories`,onClick:e=>e.stopPropagation(),children:(0,W.jsxs)(`div`,{className:`ec-mega-inner`,children:[(0,W.jsx)(`aside`,{className:`ec-mega-sidebar`,children:(0,W.jsx)(`div`,{className:`ec-mega-root-list`,children:l.map(e=>{let t=u?.id===e.id;return(0,W.jsxs)(`button`,{type:`button`,className:`ec-mega-root-item ${t?`active`:``}`,onMouseEnter:()=>o(e.id),onFocus:()=>o(e.id),onClick:()=>o(e.id),children:[(0,W.jsx)(`span`,{children:e.name}),t&&(0,W.jsx)(`span`,{className:`ec-mega-root-arrow`,"aria-hidden":`true`,children:`›`})]},e.id)})})}),(0,W.jsx)(`section`,{className:`ec-mega-content`,children:u?(0,W.jsx)(`div`,{className:`ec-mega-columns`,children:d.map((e,t)=>(0,W.jsx)(`div`,{className:`ec-mega-column`,children:e.map(e=>(0,W.jsxs)(`div`,{className:`ec-mega-group`,children:[(0,W.jsx)(U,{to:`/categories/${encodeURIComponent(e.slug)}`,className:`ec-mega-column-title`,onClick:f,children:e.title}),(0,W.jsx)(`div`,{className:`ec-mega-column-links`,children:e.links.map(t=>(0,W.jsx)(U,{to:t.to,onClick:f,children:t.label},`${e.key}-${t.label}`))})]},e.key))},t))}):(0,W.jsx)(`p`,{className:`ec-shop-empty`,children:`Categories will appear after products are added.`})})]})})]})]})}var Oa={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},ka=x.createContext&&x.createContext(Oa),Aa=[`attr`,`size`,`title`];function ja(e,t){if(e==null)return{};var n,r,i=Ma(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}function Ma(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Na(){return Na=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Na.apply(null,arguments)}function Pa(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function Fa(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?Pa(Object(n),!0).forEach(function(t){Ia(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Pa(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function Ia(e,t,n){return(t=La(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function La(e){var t=Ra(e,`string`);return typeof t==`symbol`?t:t+``}function Ra(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function za(e){return e&&e.map((e,t)=>x.createElement(e.tag,Fa({key:t},e.attr),za(e.child)))}function Ba(e){return t=>x.createElement(Va,Na({attr:Fa({},e.attr)},t),za(e.child))}function Va(e){var t=t=>{var n=e.attr,r=e.size,i=e.title,a=ja(e,Aa),o=r||t.size||`1em`,s;return t.className&&(s=t.className),e.className&&(s=(s?s+` `:``)+e.className),x.createElement(`svg`,Na({stroke:`currentColor`,fill:`currentColor`,strokeWidth:`0`},t.attr,n,a,{className:s,style:Fa(Fa({color:e.color||t.color},t.style),e.style),height:o,width:o,xmlns:`http://www.w3.org/2000/svg`}),i&&x.createElement(`title`,null,i),e.children)};return ka===void 0?t(Oa):x.createElement(ka.Consumer,null,e=>t(e))}function Ha(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`polygon`,attr:{points:`12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2`},child:[]}]})(e)}function Ua(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z`},child:[]},{tag:`line`,attr:{x1:`3`,y1:`6`,x2:`21`,y2:`6`},child:[]},{tag:`path`,attr:{d:`M16 10a4 4 0 0 1-8 0`},child:[]}]})(e)}function Wa(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`circle`,attr:{cx:`11`,cy:`11`,r:`8`},child:[]},{tag:`line`,attr:{x1:`21`,y1:`21`,x2:`16.65`,y2:`16.65`},child:[]}]})(e)}function Ga(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`rect`,attr:{x:`2`,y:`3`,width:`20`,height:`14`,rx:`2`,ry:`2`},child:[]},{tag:`line`,attr:{x1:`8`,y1:`21`,x2:`16`,y2:`21`},child:[]},{tag:`line`,attr:{x1:`12`,y1:`17`,x2:`12`,y2:`21`},child:[]}]})(e)}function Ka(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z`},child:[]},{tag:`path`,attr:{d:`M19 10v2a7 7 0 0 1-14 0v-2`},child:[]},{tag:`line`,attr:{x1:`12`,y1:`19`,x2:`12`,y2:`23`},child:[]},{tag:`line`,attr:{x1:`8`,y1:`23`,x2:`16`,y2:`23`},child:[]}]})(e)}function qa(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`},child:[]},{tag:`polyline`,attr:{points:`9 22 9 12 15 12 15 22`},child:[]}]})(e)}function Ja(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z`},child:[]}]})(e)}function Ya(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M3 18v-6a9 9 0 0 1 18 0v6`},child:[]},{tag:`path`,attr:{d:`M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z`},child:[]}]})(e)}function Xa(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`polyline`,attr:{points:`20 12 20 22 4 22 4 12`},child:[]},{tag:`rect`,attr:{x:`2`,y:`7`,width:`20`,height:`5`},child:[]},{tag:`line`,attr:{x1:`12`,y1:`22`,x2:`12`,y2:`7`},child:[]},{tag:`path`,attr:{d:`M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z`},child:[]},{tag:`path`,attr:{d:`M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z`},child:[]}]})(e)}function Za(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`polyline`,attr:{points:`9 18 15 12 9 6`},child:[]}]})(e)}function Qa(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`polyline`,attr:{points:`15 18 9 12 15 6`},child:[]}]})(e)}function $a(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`polyline`,attr:{points:`6 9 12 15 18 9`},child:[]}]})(e)}function eo(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z`},child:[]},{tag:`path`,attr:{d:`M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z`},child:[]}]})(e)}function to(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9`},child:[]},{tag:`path`,attr:{d:`M13.73 21a2 2 0 0 1-3.46 0`},child:[]}]})(e)}function no(e){return Ba({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`line`,attr:{x1:`7`,y1:`17`,x2:`17`,y2:`7`},child:[]},{tag:`polyline`,attr:{points:`7 7 17 7 17 17`},child:[]}]})(e)}var ro=``.replace(/\/$/,``);function io(){let e=V(),t=B(),[n,r]=(0,x.useState)(null),[i,a]=(0,x.useState)(``),[o,s]=(0,x.useState)(oa()),[c,l]=(0,x.useState)(0),[u,d]=(0,x.useState)({complaints:0,enquiries:0}),[f,p]=(0,x.useState)(!1),[m,h]=(0,x.useState)(!1),[g,_]=(0,x.useState)(``),[v,y]=(0,x.useState)(()=>{try{let e=JSON.parse(localStorage.getItem(`rudraamshika-wishlist`)||`[]`);return Array.isArray(e)?e.length:0}catch{return 0}});(0,x.useEffect)(()=>{let e=()=>{try{let e=JSON.parse(localStorage.getItem(`rudraamshika-wishlist`)||`[]`);y(Array.isArray(e)?e.length:0)}catch{y(0)}};return e(),window.addEventListener(`wishlist-updated`,e),window.addEventListener(`storage`,e),()=>{window.removeEventListener(`wishlist-updated`,e),window.removeEventListener(`storage`,e)}},[]),(0,x.useEffect)(()=>{let e=!0;async function t(){try{let t=await(await fetch(`${ro}/react/api/auth/session`,{credentials:`include`,cache:`no-store`})).json();if(!e)return;if(r(t.authenticated&&t.user||null),a(t.csrf_token||``),t.user?.role===`user`){let t=await(await fetch(`${ro}/react/api/commerce/cart/count`,{credentials:`include`,cache:`no-store`})).json();e&&s(Number(t.count||0)+oa())}else e&&s(oa());if(t.user?.role===`admin`){let t=await va();e&&l(t.summary.new_count);try{let t=await(await fetch(`${ro}/react/api/admin/support/summary`,{credentials:`include`,cache:`no-store`})).json();e&&t.success&&d({complaints:Number(t.open_complaints||0),enquiries:Number(t.new_enquiries||0)})}catch{}}}catch{e&&s(oa())}}t();let n=window.setInterval(()=>void t(),3e4);return window.addEventListener(oi,t),window.addEventListener(`cart-updated`,t),()=>{e=!1,window.clearInterval(n),window.removeEventListener(oi,t),window.removeEventListener(`cart-updated`,t)}},[t.pathname]);let b=async()=>{h(!0);try{if(!(await fetch(`${ro}/react/api/auth/logout`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`,"X-CSRF-Token":i},body:JSON.stringify({csrf_token:i})})).ok)throw Error(`Logout failed`);r(null),ci(),e(`/`)}catch{window.location.href=`/react/login`}finally{h(!1),p(!1)}},S=()=>p(!1),C=n?.role===`admin`;return(0,W.jsxs)(`header`,{className:`ra-header`,children:[(0,W.jsxs)(`div`,{className:`ra-utility-bar`,children:[(0,W.jsx)(`div`,{className:`ra-utility-left`,children:`Tata CLiQ Luxury`}),(0,W.jsxs)(`nav`,{className:`ra-utility-links`,children:[(0,W.jsx)(`span`,{children:`CLiQ Cash`}),(0,W.jsx)(`span`,{children:`Gift Card`}),(0,W.jsx)(U,{to:`/contact-us`,children:`CLiQ Care`}),n?.role===`user`&&(0,W.jsx)(U,{to:`/orders`,children:`Track Orders`}),n?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(U,{to:C?`/admin/profile`:`/profile`,children:`My Account`}),(0,W.jsx)(`button`,{type:`button`,disabled:m,onClick:()=>void b(),children:m?`Signing out...`:`Logout`})]}):(0,W.jsx)(U,{to:`/react/login`,children:`Sign In / Sign Up`})]})]}),(0,W.jsxs)(`div`,{className:`ra-main-bar`,children:[(0,W.jsx)(U,{to:C?`/admin`:`/`,onClick:S,className:`ra-brand`,"aria-label":`Tata CLiQ Fashion home`,children:(0,W.jsx)(`img`,{src:qn,alt:`Tata CLiQ Fashion`,className:`ra-brand-logo`})}),(0,W.jsxs)(`button`,{className:`ra-mobile-toggle`,type:`button`,"aria-label":`Toggle navigation`,"aria-expanded":f,onClick:()=>p(!f),children:[(0,W.jsx)(`span`,{}),(0,W.jsx)(`span`,{}),(0,W.jsx)(`span`,{})]}),C?(0,W.jsxs)(`nav`,{className:`ra-admin-nav`,children:[(0,W.jsx)(U,{to:`/admin`,children:`Dashboard`}),(0,W.jsxs)(U,{to:`/admin/orders`,children:[`Orders`,c>0&&(0,W.jsx)(`b`,{className:`ra-badge`,children:c})]}),(0,W.jsx)(U,{to:`/admin/catalog`,children:`Products`}),(0,W.jsx)(U,{to:`/admin/customers`,children:`Customers`}),(0,W.jsxs)(U,{to:`/admin/complaints`,children:[`Complaints`,u.complaints>0&&(0,W.jsx)(`b`,{className:`ra-badge`,children:u.complaints})]}),(0,W.jsxs)(U,{to:`/admin/enquiries`,children:[`Enquiries`,u.enquiries>0&&(0,W.jsx)(`b`,{className:`ra-badge`,children:u.enquiries})]}),(0,W.jsx)(U,{to:`/admin/offers`,children:`Offers & Coupons`}),(0,W.jsx)(U,{to:`/admin/delivery-pricing`,children:`Delivery Charges`}),(0,W.jsx)(U,{to:`/admin/service-areas`,children:`Service Areas`}),(0,W.jsx)(U,{to:`/admin/payment-transactions`,children:`Payments`})]}):(0,W.jsxs)(`nav`,{className:`ra-shop-nav ${f?`is-open`:``}`,children:[(0,W.jsxs)(`div`,{className:`ra-category-control`,children:[(0,W.jsx)(Da,{close:S}),(0,W.jsx)($a,{})]}),(0,W.jsxs)(`form`,{className:`ra-search`,onSubmit:t=>{t.preventDefault();let n=g.trim();e(`/categories${n?`?q=${encodeURIComponent(n)}`:``}`),S()},children:[(0,W.jsx)(Wa,{className:`ra-search-icon`}),(0,W.jsx)(`input`,{type:`search`,placeholder:`Search for Products`,value:g,onChange:e=>_(e.target.value)}),(0,W.jsx)(`button`,{type:`button`,className:`ra-mic-button`,"aria-label":`Voice search`,children:(0,W.jsx)(Ka,{})})]}),(0,W.jsxs)(`div`,{className:`ra-action-icons`,children:[(0,W.jsx)(U,{to:`/contact-us`,"aria-label":`Customer support`,children:(0,W.jsx)(to,{})}),(0,W.jsxs)(U,{to:`/wishlist`,className:`ra-wishlist-link`,onClick:S,title:`Wishlist`,"aria-label":`Wishlist, ${v} products`,children:[(0,W.jsx)(Ja,{}),v>0&&(0,W.jsx)(`b`,{className:`ra-badge`,children:v})]}),(0,W.jsxs)(U,{to:`/store/cart`,className:`ra-bag-link`,"aria-label":`Shopping bag, ${o} items`,children:[(0,W.jsx)(Ua,{}),o>0&&(0,W.jsx)(`b`,{className:`ra-badge`,children:o})]})]}),(0,W.jsx)(`div`,{className:`ra-mobile-account`,children:n?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(U,{to:`/profile`,onClick:S,children:`My Profile`}),(0,W.jsx)(`button`,{type:`button`,disabled:m,onClick:()=>void b(),children:m?`Signing out...`:`Logout`})]}):(0,W.jsx)(U,{to:`/store/register`,onClick:S,children:`Create Account`})})]})]})]})}function ao(e,t=new Date){let n=Math.min(3650,Math.max(1,Math.trunc(Number(e)||1))),r=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Kolkata`,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(t),i=e=>Number(r.find(t=>t.type===e)?.value||0),a=new Date(Date.UTC(i(`year`),i(`month`)-1,i(`day`)+n));return new Intl.DateTimeFormat(`en-IN`,{timeZone:`UTC`,weekday:`short`,day:`numeric`,month:`short`,year:`numeric`}).format(a)}function q(e){return Number(e||0).toLocaleString(`en-IN`,{maximumFractionDigits:2})}function J(e,t){let n=`/item/id/${encodeURIComponent(e)}`;return t?`${n}?variant=${encodeURIComponent(t)}`:n}var oo={clothing:`👕`,electronics:`🎧`,"home & kitchen":`🏠`,"beauty & personal care":`✨`,"sports & fitness":`🏃`,"books & stationery":`📚`,"toys & games":`🧸`},so=e=>oo[e.toLowerCase()]||`🛍️`,co=e=>`/categories/${encodeURIComponent(e.slug)}`,lo=e=>typeof e==`string`||typeof e==`number`?String(e).trim():``;function uo(e,t){let n=e;for(let e of t){let t=lo(n[e]);if(t)return t}return``}function fo(e,t){let n=e.variants||[];return[...new Set(n.map(e=>lo(e[t])).filter(Boolean))]}function po(e,t){let n=e.flatMap(({item:e})=>{if(t===`colour`)return fo(e,`color`);if(t===`size`)return fo(e,`size`);let n=uo(e,{brand:[`brand_name`,`brand`,`brandName`],type:[`product_type`,`type`,`item_type`],fabric:[`fabric_family`,`fabric`,`material`],pattern:[`pattern`,`print_type`]}[t]);return n?[n]:[]});return[...new Set(n)].sort((e,t)=>e.localeCompare(t))}function mo({item:e,rootName:t,offer:n,quantity:r,onQuantityChange:i}){let a=Math.max(0,Math.floor(Number(e.stock_quantity)||0)),o=Number(e.price)||0,s=Math.max(Number(e.compare_price)||0,Number(e.regular_price)||0,o),c=s>o?Math.round((s-o)*100/s):0,l=e=>Math.round(e).toLocaleString(`en-IN`),[u,d]=(0,x.useState)(!1),[f,p]=(0,x.useState)(``),[m,h]=(0,x.useState)(()=>{try{let t=JSON.parse(localStorage.getItem(`rudraamshika-wishlist`)||`[]`);return Array.isArray(t)&&t.includes(e.id)}catch{return!1}}),g=t=>{t.preventDefault(),t.stopPropagation();try{let t=JSON.parse(localStorage.getItem(`rudraamshika-wishlist`)||`[]`),n=Array.isArray(t)?t:[],r=m?n.filter(t=>t!==e.id):[...n.filter(t=>t!==e.id),e.id];localStorage.setItem(`rudraamshika-wishlist`,JSON.stringify(r)),h(!m),window.dispatchEvent(new Event(`wishlist-updated`))}catch{p(`Unable to update wishlist.`)}},_=async t=>{if(!u){d(!0),p(``);try{await i(e,t)}catch(e){p(e instanceof Error?e.message:`Unable to update cart`)}finally{d(!1)}}};return(0,W.jsxs)(`article`,{className:`market-product market-amazon-card`,"data-product-id":e.id,children:[(0,W.jsxs)(`div`,{className:`market-product-photo`,children:[(0,W.jsxs)(U,{to:J(e.id),className:`market-product-photo-link`,children:[e.image_url?(0,W.jsx)(`img`,{src:e.image_url,alt:e.name,loading:`lazy`,onError:e=>{e.currentTarget.style.display=`none`,e.currentTarget.parentElement?.classList.add(`market-fallback`)}}):null,(0,W.jsx)(`span`,{className:`market-emoji`,"aria-hidden":`true`,children:so(t)}),e.is_featured?(0,W.jsx)(`span`,{className:`market-choice-badge`,children:`Featured`}):null,e.sku?.startsWith(`DEMO-`)?(0,W.jsx)(`small`,{className:`market-demo-tag`,children:`Demo`}):null]}),(0,W.jsx)(`button`,{type:`button`,className:`market-wishlist-placeholder ${m?`is-wishlisted`:``}`,onClick:g,"aria-label":m?`Remove ${e.name} from wishlist`:`Add ${e.name} to wishlist`,"aria-pressed":m,children:m?`♥`:`♡`})]}),(0,W.jsxs)(`div`,{className:`market-product-content`,children:[(0,W.jsx)(U,{className:`market-product-title`,to:J(e.id),children:e.name}),(0,W.jsxs)(`div`,{className:`market-rating-placeholder`,"aria-label":`No customer ratings yet`,children:[(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`☆☆☆☆☆`}),(0,W.jsx)(`small`,{children:`No ratings yet`})]}),c>0?(0,W.jsxs)(`div`,{className:`market-deal-line`,children:[(0,W.jsxs)(`span`,{className:`market-deal-badge`,children:[c,`% off`]}),(0,W.jsx)(`span`,{className:`market-deal-caption`,children:e.sale_active?`Limited-time sale`:`Special price`})]}):null,(0,W.jsxs)(`div`,{className:`market-price-line`,children:[(0,W.jsx)(`span`,{className:`market-rupee`,children:`₹`}),(0,W.jsx)(`strong`,{children:l(o)})]}),s>o?(0,W.jsxs)(`div`,{className:`market-mrp`,children:[`M.R.P.: `,(0,W.jsxs)(`s`,{children:[`₹`,l(s)]}),` `,(0,W.jsxs)(`span`,{children:[`(`,c,`% off)`]})]}):null,n?(0,W.jsxs)(`div`,{className:`market-product-coupon`,children:[`Coupon `,(0,W.jsx)(`strong`,{children:n.code}),` ·`,` `,n.discount_type===`fixed`?`₹${n.discount_value}`:`${n.discount_value}%`,` `,`extra off`]}):null,e.variants?.length?(0,W.jsx)(`div`,{className:`rv-card-colors`,"aria-label":`Available product colors`,children:Array.from(new Map(e.variants.filter(e=>e.color).map(e=>[e.color.toLowerCase(),e])).values()).map(t=>(0,W.jsxs)(U,{to:J(e.id,t.id),title:`${t.color} · from ₹${t.price}`,"aria-label":`View ${t.color} color`,children:[(0,W.jsx)(`span`,{className:`rv-color-dot`,style:{backgroundColor:t.color||`#ddd`}}),t.color]},t.color))}):null,(0,W.jsxs)(`p`,{className:`market-product-delivery`,children:[`Estimated delivery`,` `,(0,W.jsx)(`strong`,{children:ao(e.delivery_days)})]}),(0,W.jsx)(`p`,{className:`market-product-stock`,children:a?`${a} in stock`:`Out of stock`}),e.variants?.length?(0,W.jsx)(U,{className:`market-tile-add`,to:J(e.id),children:`Choose color / size`}):r>0?(0,W.jsxs)(`div`,{className:`market-tile-qty`,"aria-label":`Cart quantity for ${e.name}`,children:[(0,W.jsx)(`button`,{type:`button`,"aria-label":`Decrease ${e.name}`,disabled:u,onClick:()=>void _(r-1),children:`−`}),(0,W.jsx)(`strong`,{children:r}),(0,W.jsx)(`button`,{type:`button`,"aria-label":`Increase ${e.name}`,disabled:u||r>=a,onClick:()=>void _(r+1),children:`+`})]}):(0,W.jsx)(`button`,{type:`button`,className:`market-tile-add`,disabled:u||!a,onClick:()=>void _(1),children:u?`Adding…`:a?`Add to Cart`:`Out of Stock`}),f&&(0,W.jsx)(`small`,{role:`alert`,className:`market-tile-error`,children:f}),(0,W.jsx)(U,{to:J(e.id),className:`market-card-detail-link`,children:`View product details`})]})]})}var ho=`
  .market-store.market-store-wide {
    --market-page-gutter: clamp(18px, 2.4vw, 48px);
    width: 100%;
    max-width: none;
    min-width: 0;
    box-sizing: border-box;
    background: #fbfaf8;
    color: #171717;
  }

  /* Consistent page spacing */
  .market-store.market-store-wide .market-top-inner,
  .market-store.market-store-wide .market-search-row,
  .market-store.market-store-wide .market-layout {
    width: 100% !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    padding-left: var(--market-page-gutter) !important;
    padding-right: var(--market-page-gutter) !important;
    box-sizing: border-box;
  }

  /* Hide the extra category navigation bar */
  .market-store.market-store-wide .market-top-strip {
    display: none !important;
  }

  /* Main two-column layout */
  .market-store.market-store-wide .market-layout {
    display: grid !important;
    grid-template-columns: 260px minmax(0, 1fr);
    align-items: start;
    gap: 26px;
  }

  .market-store.market-store-wide .market-sidebar {
    min-width: 0;
    background: #fff;
    border: 1px solid #e8e5e0;
    border-radius: 10px;
    padding: 20px;
    box-sizing: border-box;
  }

  .market-store.market-store-wide .market-main {
    min-width: 0;
    max-width: none !important;
    padding-top: 8px;
  }

  /* Breadcrumb */
  .market-store.market-store-wide .market-breadcrumb {
    color: #777;
    font-size: 13px;
    margin: 0 0 18px;
  }

  .market-store.market-store-wide .market-breadcrumb a {
    color: #777;
    text-decoration: none;
  }

  .market-store.market-store-wide .market-breadcrumb a:hover {
    color: #171717;
  }

  /* Category heading */
  .market-store.market-store-wide .market-section-title {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    margin: 0 0 22px;
    padding: 0;
    border: 0;
  }

  .market-store.market-store-wide .market-kicker {
    display: none !important;
  }

  .market-store.market-store-wide .market-section-title h1 {
    margin: 0;
    color: #171717;
    font-size: clamp(26px, 2.2vw, 34px);
    line-height: 1.2;
    font-weight: 650;
    letter-spacing: -0.6px;
  }

  .market-store.market-store-wide .market-section-title p {
    margin: 7px 0 0;
    color: #777;
    font-size: 14px;
  }

  .market-store.market-store-wide .market-section-title > a {
    color: #8b641d;
    font-size: 13px;
    text-decoration: none;
  }

  /* Sidebar heading */
  .market-store.market-store-wide .market-sidebar h2 {
    margin: 0 0 16px;
    font-size: 17px;
    font-weight: 650;
  }

  .market-store.market-store-wide .market-sidebar a {
    text-decoration: none;
  }

  /* Filter panel */
  .market-store.market-store-wide .market-filter-panel {
    margin-top: 24px;
    border-top: 1px solid #e8e5e0;
  }

  .market-store.market-store-wide .market-filter-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 18px 0 10px;
  }

  .market-store.market-store-wide .market-filter-heading h2 {
    margin: 0;
    font-size: 16px;
    font-weight: 650;
  }

  .market-store.market-store-wide .market-filter-heading button {
    border: 0;
    background: transparent;
    color: #8b641d;
    cursor: pointer;
    font-size: 12px;
    font-weight: 650;
  }

  .market-store.market-store-wide .market-filter-section {
    border-top: 1px solid #ededed;
    padding: 14px 0;
  }

  .market-store.market-store-wide .market-filter-section summary {
    cursor: pointer;
    font-size: 14px;
    font-weight: 650;
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .market-store.market-store-wide
    .market-filter-section summary::-webkit-details-marker {
    display: none;
  }

  .market-store.market-store-wide
    .market-filter-section summary::after {
    content: "+";
    color: #999;
    font-size: 18px;
    font-weight: 400;
  }

  .market-store.market-store-wide
    .market-filter-section[open] summary::after {
    content: "−";
  }

  .market-store.market-store-wide .market-filter-option {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 12px;
    color: #444;
    font-size: 13px;
    cursor: pointer;
  }

  .market-store.market-store-wide .market-filter-option input {
    accent-color: #98701f;
    width: 15px;
    height: 15px;
    margin: 0;
  }

  .market-store.market-store-wide .market-filter-option small {
    margin-left: auto;
    color: #999;
  }

  /* Sorting toolbar */
  .market-store.market-store-wide .market-results-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    min-height: 54px;
    margin: 0 0 18px;
    padding: 10px 16px;
    background: #f3f2f0;
    border: 1px solid #eeece8;
    border-radius: 9px;
    font-size: 13px;
  }

  .market-store.market-store-wide .market-results-toolbar label {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .market-store.market-store-wide .market-results-toolbar select {
    min-height: 38px;
    border: 1px solid #e1ded8;
    border-radius: 7px;
    background: #fff;
    padding: 0 10px;
    color: #222;
  }

  /* Product grid */
  .market-store.market-store-wide .market-grid {
    width: 100% !important;
    max-width: none !important;
    margin: 0 !important;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }

  .market-store.market-store-wide .market-grid > * {
    min-width: 0;
  }

  .market-store.market-store-wide .market-product {
    overflow: hidden;
    background: #fff;
    border: 1px solid #e9e7e3;
    border-radius: 10px;
    box-shadow: 0 2px 9px rgba(20, 20, 20, 0.035);
    transition: box-shadow 0.18s ease, transform 0.18s ease;
  }

  .market-store.market-store-wide .market-product:hover {
    transform: translateY(-2px);
    box-shadow: 0 7px 20px rgba(20, 20, 20, 0.07);
  }

  .market-store.market-store-wide .market-product-photo {
    position: relative;
    display: block;
    overflow: hidden;
    background: #f2f1ef;
  }

  .market-store.market-store-wide .market-product-photo img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 4.5;
    object-fit: contain;
  }

  .market-store.market-store-wide .market-product-content {
    min-width: 0;
    padding: 13px 14px 15px;
  }

  .market-store.market-store-wide .market-product-title {
    display: block;
    min-height: 38px;
    color: #202020;
    font-size: 14px;
    line-height: 1.4;
    font-weight: 550;
    text-decoration: none;
  }

  .market-store.market-store-wide .market-price-line {
    margin-top: 7px;
    color: #171717;
    font-size: 18px;
  }

  .market-store.market-store-wide .market-choice-badge {
    background: #f2dfb7;
    color: #3b2d12;
    border-radius: 5px;
    font-size: 11px;
  }

  .market-store.market-store-wide .market-wishlist-placeholder {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 2;
    width: 34px;
    height: 34px;
    display: grid;
    place-items: center;
    border: 1px solid #ddd;
    border-radius: 50%;
    background: #fff;
    color: #444;
    font-size: 25px;
    line-height: 1;
  }

  .market-store.market-store-wide .market-tile-add {
    border-radius: 7px;
  }

  /* Responsive layout */
  @media (max-width: 1200px) {
    .market-store.market-store-wide .market-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @media (max-width: 900px) {
    .market-store.market-store-wide .market-layout {
      grid-template-columns: 220px minmax(0, 1fr);
      gap: 16px;
    }

    .market-store.market-store-wide .market-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }
  }

  @media (max-width: 650px) {
    .market-store.market-store-wide .market-layout {
      display: flex !important;
      flex-direction: column;
    }

    .market-store.market-store-wide .market-sidebar,
    .market-store.market-store-wide .market-main {
      width: 100%;
    }

    .market-store.market-store-wide .market-sidebar {
      padding: 14px;
    }

    .market-store.market-store-wide .market-results-toolbar {
      align-items: flex-start;
      flex-direction: column;
    }

    .market-store.market-store-wide .market-section-title {
      align-items: flex-start;
    }

    .market-store.market-store-wide .market-section-title h1 {
      font-size: 26px;
    }
  }

  @media (max-width: 480px) {
    .market-store.market-store-wide {
      --market-page-gutter: 14px;
    }

    .market-store.market-store-wide .market-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
        }

  /* =====================================
     RUDRAAMSHIKA — PREMIUM COLOUR THEME
  ===================================== */

  .market-store.market-store-wide {
    --rv-primary: #244B40;
    --rv-primary-hover: #193B32;
    --rv-sage: #E9F0EB;
    --rv-page: #F8F7F3;
    --rv-text: #252927;
    --rv-muted: #737A75;
    --rv-border: #E3E5E0;
  }

  /* Main page */
  .market-store.market-store-wide {
    background: var(--rv-page);
    color: var(--rv-text);
  }

  /* Navigation */
  .market-store.market-store-wide .market-top-strip {
    background: #252927;
  }

  .market-store.market-store-wide .market-top-strip a {
    color: #FFFFFF;
  }

  .market-store.market-store-wide .market-top-strip a.active {
    color: #C7D9CD;
  }

  /* Search */
  .market-store.market-store-wide .market-search-row input {
    background: #FFFFFF;
    border-color: var(--rv-border);
    color: var(--rv-text);
  }

  .market-store.market-store-wide .market-search-row button {
    background: var(--rv-primary);
    border-color: var(--rv-primary);
    color: #FFFFFF;
  }

  .market-store.market-store-wide .market-search-row button:hover {
    background: var(--rv-primary-hover);
  }

  /* Sidebar */
  .market-store.market-store-wide .market-sidebar {
    background: #FFFFFF;
    border-color: var(--rv-border);
  }

  .market-store.market-store-wide .market-sidebar h2 {
    color: var(--rv-text);
  }

  .market-store.market-store-wide .market-sidebar a {
    color: #343B36;
  }

  .market-store.market-store-wide .market-sidebar a:hover,
  .market-store.market-store-wide .market-sidebar a.market-side-selected {
    background: var(--rv-sage);
    color: var(--rv-primary);
  }

  /* Filter headings and dividers */
  .market-store.market-store-wide .market-filter-section {
    border-color: var(--rv-border);
  }

  .market-store.market-store-wide .market-filter-heading {
    border-color: var(--rv-border);
  }

  .market-store.market-store-wide .market-filter-heading button {
    color: var(--rv-primary);
  }

  .market-store.market-store-wide .market-filter-option input {
    accent-color: var(--rv-primary);
  }

  /* Product heading */
  .market-store.market-store-wide .market-section-title h1 {
    color: var(--rv-text);
  }

  .market-store.market-store-wide .market-section-title p,
  .market-store.market-store-wide .market-breadcrumb {
    color: var(--rv-muted);
  }

  .market-store.market-store-wide .market-section-title > a {
    color: var(--rv-primary);
  }

  /* Sorting toolbar */
  .market-store.market-store-wide .market-results-toolbar {
    background: #FFFFFF;
    border-color: var(--rv-border);
    color: var(--rv-text);
  }

  .market-store.market-store-wide .market-results-toolbar select {
    border-color: var(--rv-border);
    color: var(--rv-text);
    background: #FFFFFF;
  }

  /* Product cards */
  .market-store.market-store-wide .market-product {
    background: #FFFFFF;
    border-color: var(--rv-border);
  }

  .market-store.market-store-wide .market-product-title {
    color: var(--rv-text);
  }

  /* Featured badges */
  .market-store.market-store-wide .market-choice-badge {
    background: var(--rv-primary);
    color: #FFFFFF;
  }

  /* Discount labels */
  .market-store.market-store-wide .market-deal-badge {
    background: #E9F0EB;
    color: var(--rv-primary);
  }

  /* Product prices */
  .market-store.market-store-wide .market-price-line strong,
  .market-store.market-store-wide .market-rupee {
    color: var(--rv-text);
  }

  /* Add to cart */
  .market-store.market-store-wide .market-tile-add {
    background: var(--rv-primary);
    border-color: var(--rv-primary);
    color: #FFFFFF;
  }

  .market-store.market-store-wide .market-tile-add:hover {
    background: var(--rv-primary-hover);
  }

  /* Load more */
  .market-store.market-store-wide .market-load-more {
    background: var(--rv-primary);
    border-color: var(--rv-primary);
    color: #FFFFFF;
  }

  /* DUSTY MAUVE THEME */
  .market-store {
    --rv-primary: #66545E;
    --rv-light: #F0EAED;
  }

  /* Search button */
  .market-store .market-search-row button {
    background: #66545E !important;
    border-color: #66545E !important;
    color: #fff !important;
  }

  /* Selected category */
  .market-store .market-side-selected {
    background: #F0EAED !important;
    color: #66545E !important;
  }

  /* Featured and discount badges */
  .market-store .market-choice-badge,
  .market-store .market-deal-badge {
    background: #66545E !important;
    color: #fff !important;
  }

  /* Other accent text */
  .market-store .market-filter-heading button,
  .market-store .market-section-title > a {
    color: #66545E !important;
  }

  /* Add to cart */
  .market-store .market-tile-add,
  .market-store .market-load-more {
    background: #66545E !important;
    border-color: #66545E !important;
    color: #fff !important;
  }

  /* =====================================
     CATEGORY HEADING ALIGNMENT
  ===================================== */

  /* Breadcrumb */
  .market-store.market-store-wide > .market-breadcrumb {
    display: block !important;
    width: auto !important;
    margin: 0 43px 18px !important;
    padding-top: 18px !important;
    padding-left: 0 !important;
    font-size: 13px !important;
    line-height: 1.5 !important;
    color: #777 !important;
  }

  /* Category title */
  .market-store.market-store-wide > .market-section-title {
    display: flex !important;
    justify-content: space-between !important;
    align-items: flex-end !important;
    margin: 0 43px 24px !important;
    padding: 0 !important;
    width: auto !important;
  }

  /* Heading text */
  .market-store.market-store-wide > .market-section-title h1 {
    margin: 0 !important;
    font-size: 34px !important;
    line-height: 1.2 !important;
    font-weight: 650 !important;
    color: #252927 !important;
  }

  /* Product count */
  .market-store.market-store-wide > .market-section-title p {
    margin: 7px 0 0 !important;
    font-size: 14px !important;
    color: #777 !important;
  }

  /* Main shopping layout */
  .market-store.market-store-wide > .market-layout {
    margin-top: 0 !important;
    padding-left: 43px !important;
    padding-right: 43px !important;
    box-sizing: border-box !important;
  }

  /* Responsive spacing */
  @media (max-width: 650px) {
    .market-store.market-store-wide > .market-breadcrumb {
      margin-left: 16px !important;
      margin-right: 16px !important;
    }

    .market-store.market-store-wide > .market-section-title {
      margin-left: 16px !important;
      margin-right: 16px !important;
    }

    .market-store.market-store-wide > .market-layout {
      padding-left: 16px !important;
      padding-right: 16px !important;
    }
  }

  /* GOLD ACCENT THEME */

  /* Featured badges */
  .market-store .market-choice-badge {
    background: #D5A62E !important;
    color: #292316 !important;
    border: none !important;
  }

  /* Colour filter accents */
  .market-store .market-filter-option input {
    accent-color: #D5A62E !important;
  }

  /* Selected category */
  .market-store .market-side-selected {
    background: #FFF4D6 !important;
    color: #725313 !important;
  }
      /* Filter headings and clear button */
  .market-store .market-filter-heading button {
    color: #A87916 !important;
  }

  /* Gold hover accent */
  .market-store .market-sidebar a:hover {
    color: #A87916 !important;
  }

  /* Keep gold accents subtle */
  .market-store .market-deal-badge {
    background: #FFF0C2 !important;
    color: #725313 !important;
  }

  .market-store .market-tile-add {
    background: #B49A72 !important;
    border: 1px solid #B49A72 !important;
    color: #FFFFFF !important;
    border-radius: 7px !important;
    font-weight: 600 !important;
  }

  .market-store .market-tile-add:hover {
    background: #9D815B !important;
    border-color: #9D815B !important;
  }

  /* =====================================
     UNIFORM PRODUCT IMAGE & CARD SIZES
  ===================================== */

  /* Consistent image container */
  .market-store .market-product-photo {
    width: 100% !important;
    height: 280px !important;
    min-height: 280px !important;
    max-height: 280px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    overflow: hidden !important;
    background: #F7F7F6 !important;
    position: relative !important;
  }

  /* All images fit inside the same area */
  .market-store .market-product-photo img {
    width: 100% !important;
    height: 100% !important;
    max-width: 100% !important;
    max-height: 100% !important;
    object-fit: contain !important;
    object-position: center !important;
    display: block !important;
  }

  /* Equal-height product cards */
  .market-store .market-grid {
    align-items: stretch !important;
  }

  .market-store .market-product {
    height: 100% !important;
    display: flex !important;
    flex-direction: column !important;
  }

  /* Consistent product information area */
  .market-store .market-product-content {
    flex: 1 !important;
    display: flex !important;
    flex-direction: column !important;
  }

  /* Keep product buttons aligned */
  .market-store .market-product-content .market-tile-add {
    width: 100% !important;
    margin-top: auto !important;
  }

  /* Mobile image sizing */
  @media (max-width: 650px) {
    .market-store .market-product-photo {
      height: 210px !important;
      min-height: 210px !important;
      max-height: 210px !important;
    }
  }

  /* Align all product action buttons */
  .market-store .market-product {
    display: flex !important;
    flex-direction: column !important;
    height: 100% !important;
  }

  .market-store .market-product-content {
    display: flex !important;
    flex-direction: column !important;
    flex: 1 !important;
    height: 100% !important;
  }

  .market-store .market-tile-add {
    margin-top: auto !important;
    width: 100% !important;
    min-height: 52px !important;
    height: 52px !important;
    flex-shrink: 0 !important;
  }

  /* Keep product details links aligned too */
  .market-store .market-product-content > a:last-child {
    margin-top: 14px !important;
  }

  /* Center text inside all product action buttons */
  .market-store .market-tile-add {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    text-align: center !important;
    width: 100% !important;
    min-height: 52px !important;
    height: 52px !important;
    padding: 0 12px !important;
    box-sizing: border-box !important;
    line-height: 1.3 !important;
  }

  /* Center button labels */
  .market-store .market-tile-add span {
    text-align: center !important;
    width: 100% !important;
  }

  .market-store.market-store-wide {
    --rv-page: #fbf8f3 !important;
    background: #fbf8f3 !important;
  }

  .market-store.market-store-wide .market-layout,
  .market-store.market-store-wide .market-main {
    background: #fbf8f3 !important;
  }

  /* Shop by Category heading */
  .market-section-title h1,
  .market-section-title h2 {
    color: #641E2B !important;
  }

  .market-section-title h1 span,
  .market-section-title h2 span {
    color: #A77B38 !important;
  }

  /* Clickable wishlist heart */
  .market-store .market-product-photo {
    position: relative;
  }

  .market-store .market-product-photo-link {
    display: block;
    position: relative;
    width: 100%;
    height: 100%;
    color: inherit;
    text-decoration: none;
  }

  .market-store .market-wishlist-placeholder {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 5;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    padding: 0;
    border: 1px solid #ddd;
    border-radius: 50%;
    background: #fff;
    color: #444;
    font-size: 23px;
    line-height: 1;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .market-store .market-wishlist-placeholder:hover {
    transform: scale(1.1);
    border-color: #66545E;
  }

  .market-store .market-wishlist-placeholder.is-wishlisted {
    color: #C0394B;
    border-color: #C0394B;
    background: #fff5f6;
  }

`;function go(){let{slug:e}=lt(),t=B();V();let n=new URLSearchParams(t.search),r=n.get(`q`)?.trim().toLowerCase()||``,i=n.get(`group`)?.trim().toLowerCase()||``,[a,o]=(0,x.useState)([]),[s,c]=(0,x.useState)([]),[l,u]=(0,x.useState)(!0),[d,f]=(0,x.useState)(``),[p,m]=(0,x.useState)(r),[h,g]=(0,x.useState)(24),[_,v]=(0,x.useState)(0),[y,b]=(0,x.useState)({}),[S,C]=(0,x.useState)({}),[w,T]=(0,x.useState)({authenticated:!1,csrf_token:``}),[E,D]=(0,x.useState)(i?[i]:[]),[O,k]=(0,x.useState)([]),[A,j]=(0,x.useState)([]),[M,N]=(0,x.useState)([]),[P,ee]=(0,x.useState)([]),[F,I]=(0,x.useState)([]),[te,ne]=(0,x.useState)([]),[re,ie]=(0,x.useState)(`all`),[L,R]=(0,x.useState)(`all`),[ae,oe]=(0,x.useState)(!1),[se,ce]=(0,x.useState)(!1),[le,ue]=(0,x.useState)(`recommended`);(0,x.useEffect)(()=>{let e=!0;return ua().then(t=>{e&&c(t)}).catch(t=>{e&&f(t instanceof Error?t.message:`Could not load catalogue`)}).finally(()=>{e&&u(!1)}),()=>{e=!1}},[]),(0,x.useEffect)(()=>{let e=``.replace(/\/$/,``);fetch(`${e}/react/api/store/product-offers`,{cache:`no-store`}).then(e=>e.ok?e.json():{}).then(e=>{Array.isArray(e.offers)&&o(e.offers)}).catch(()=>{})},[]),(0,x.useEffect)(()=>{m(r),g(24),D(i?[i]:[]),k([]),j([]),N([]),ee([]),I([]),ne([]),ie(`all`),R(`all`),oe(!1),ce(!1),ue(`recommended`)},[e,r,i]),(0,x.useEffect)(()=>{let e=!0,t=async()=>{let t=ia();if(e){b(Object.fromEntries(t.map(e=>[String(e.product_id),e.quantity]))),v(t.reduce((e,t)=>e+t.quantity,0));try{let n=await da();if(!e)return;if(T(n),n.authenticated&&n.user?.role===`user`){let n=await Hi();if(!e)return;let r=Object.fromEntries((n.items||[]).map(e=>[e.item_id,e.quantity]));C(r),v((n.items||[]).reduce((e,t)=>e+t.quantity,0)+t.reduce((e,t)=>e+t.quantity,0))}else C({})}catch{e&&C({})}}};t();let n=()=>void t();return window.addEventListener(`cart-updated`,n),window.addEventListener(oi,n),window.addEventListener(`storage`,n),()=>{e=!1,window.removeEventListener(`cart-updated`,n),window.removeEventListener(oi,n),window.removeEventListener(`storage`,n)}},[]);let de=async(e,t)=>{let n=Math.max(0,Math.floor(Number(e.stock_quantity)||0)),r=Math.max(0,Math.min(n,t));if(w.authenticated&&w.user?.role!==`user`)throw Error(`Please shop using a customer account.`);if(w.authenticated){let t=y[e.id]||0,i=S[e.id]||0;t&&r>=i?sa(e.id,r-i,n):(!r&&i?await Gi(e.id,w.csrf_token):r&&!i?await Ui(e.id,r,w.csrf_token):r&&await Wi(e.id,{action:`set`,quantity:r},w.csrf_token),t&&sa(e.id,0,n),window.dispatchEvent(new Event(`cart-updated`)))}else sa(e.id,r,n);let i=ia();b(Object.fromEntries(i.map(e=>[e.itemId,e.quantity]))),v(i.reduce((e,t)=>e+t.quantity,0)+Object.values(S).reduce((e,t)=>e+t,0))},z=s.find(t=>t.slug===e),fe=s.filter(e=>!e.parent_id||!s.some(t=>t.id===e.parent_id)),pe=e=>s.filter(t=>t.parent_id===e),me=e=>{let t=e,n=new Set;for(;t.parent_id&&!n.has(t.id);){n.add(t.id);let e=s.find(e=>e.id===t.parent_id);if(!e)break;t=e}return t},he=z?me(z):null,ge=z&&he?[he]:fe,_e=(e,t)=>{let n=e,r=new Set;for(;n.parent_id&&!r.has(n.id);){if(n.parent_id===t.id)return!0;r.add(n.id);let e=s.find(e=>e.id===n.parent_id);if(!e)break;n=e}return!1},ve=(0,x.useMemo)(()=>s.flatMap(e=>(e.items||[]).filter(e=>e.is_active!==!1).map(t=>({item:t,category:e,root:me(e)}))),[s]).filter(({category:e})=>!z||e.id===z.id||_e(e,z)),ye=[...new Set(ve.map(({item:e})=>e.group_name?.trim()).filter(e=>!!e))],be=po(ve,`brand`),xe=po(ve,`colour`),Se=po(ve,`size`),Ce=po(ve,`type`),we=po(ve,`fabric`),Te=po(ve,`pattern`),Ee=ve.filter(({item:e,category:t})=>{let n=!r||`${e.name} ${t.name} ${e.description||``}`.toLowerCase().includes(r),i=!E.length||E.some(t=>(e.group_name||``).toLowerCase()===t.toLowerCase()),a=uo(e,[`brand_name`,`brand`,`brandName`]),o=uo(e,[`product_type`,`type`,`item_type`]),s=uo(e,[`fabric_family`,`fabric`,`material`]),c=uo(e,[`pattern`,`print_type`]),l=fo(e,`color`),u=fo(e,`size`),d=Number(e.price)||0,f=Math.max(Number(e.compare_price)||0,Number(e.regular_price)||0,d),p=f>d?Math.round((f-d)*100/f):0;return n&&i&&(re===`all`||re===`under500`&&d<500||re===`500to1000`&&d>=500&&d<1e3||re===`1000to2500`&&d>=1e3&&d<2500||re===`2500plus`&&d>=2500)&&(L===`all`||L===`10`&&p>=10||L===`20`&&p>=20||L===`30`&&p>=30||L===`50`&&p>=50)&&(!O.length||O.includes(a))&&(!A.length||A.some(e=>l.some(t=>t.toLowerCase()===e.toLowerCase())))&&(!M.length||M.some(e=>u.some(t=>t.toLowerCase()===e.toLowerCase())))&&(!P.length||P.includes(o))&&(!F.length||F.includes(s))&&(!te.length||te.includes(c))&&(!ae||Number(e.stock_quantity)>0)&&(!se||e.is_featured===!0)}).sort((e,t)=>{let n=Number(e.item.price)||0,r=Number(t.item.price)||0;return le===`price-low`?n-r:le===`price-high`?r-n:le===`name`?e.item.name.localeCompare(t.item.name):Number(t.item.is_featured===!0)-Number(e.item.is_featured===!0)}),De=()=>{D([]),k([]),j([]),N([]),ee([]),I([]),ne([]),ie(`all`),R(`all`),oe(!1),ce(!1),ue(`recommended`)},Oe=(e,t,n,r)=>{t(r?[...e,n]:e.filter(e=>e!==n))},ke=(e,t,n,r)=>t.length?(0,W.jsxs)(`details`,{className:`market-filter-section`,children:[(0,W.jsx)(`summary`,{children:e}),t.map(t=>(0,W.jsxs)(`label`,{className:`market-filter-option`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:n.includes(t),onChange:e=>Oe(n,r,t,e.target.checked)}),(0,W.jsx)(`span`,{children:t})]},`${e}-${t}`))]}):null,Ae=z?.name||`Discover products from every category`;return(0,W.jsxs)(`div`,{className:`market-store market-store-wide`,children:[(0,W.jsx)(`style`,{children:ho}),(0,W.jsx)(`div`,{className:`market-top-strip`,children:(0,W.jsxs)(`div`,{className:`market-top-inner`,children:[(0,W.jsx)(U,{to:`/categories`,className:`market-all`,children:`☰ All categories`}),(0,W.jsx)(`nav`,{"aria-label":`Shop by category`,children:fe.map(e=>(0,W.jsx)(U,{className:he?.id===e.id?`active`:``,to:co(e),children:e.name},e.id))}),(0,W.jsxs)(U,{to:`/store/cart`,className:`market-top-cart`,children:[`🛒 Cart `,_>0?`(${_})`:``]})]})}),(0,W.jsxs)(`div`,{className:`market-breadcrumb`,children:[(0,W.jsx)(U,{to:`/categories`,children:`Store`}),he&&(0,W.jsxs)(W.Fragment,{children:[` / `,(0,W.jsx)(U,{to:co(he),children:he.name})]}),z&&z.id!==he?.id?` / ${z.name}`:``]}),(0,W.jsxs)(`div`,{id:`market-products`,className:`market-section-title`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h1`,{children:r?`Search: ${r}`:Ae}),(0,W.jsxs)(`p`,{children:[Ee.length,` products`,` `,z?`in ${z.name}`:`across our store`]})]}),z&&(0,W.jsx)(U,{to:`/categories`,children:`Clear category`})]}),(0,W.jsxs)(`div`,{className:`market-layout`,children:[(0,W.jsxs)(`aside`,{className:`market-sidebar`,"aria-label":`Categories and product filters`,children:[(0,W.jsx)(`h2`,{children:`Shop by Category`}),(0,W.jsxs)(U,{to:`/categories`,className:z?``:`market-side-selected`,children:[`All products `,(0,W.jsx)(`span`,{children:`›`})]}),ge.map(e=>(0,W.jsxs)(`div`,{className:`market-side-branch`,children:[(0,W.jsxs)(U,{to:co(e),className:`market-side-root ${he?.id===e.id?`market-side-selected`:``}`,children:[e.name,(0,W.jsx)(`span`,{children:`›`})]}),(he?.id===e.id||!z)&&pe(e.id).map(e=>(0,W.jsxs)(`div`,{className:`market-side-child`,children:[(0,W.jsx)(U,{className:z?.id===e.id?`market-side-selected`:``,to:co(e),children:e.name}),z?.id===e.id&&pe(e.id).map(e=>(0,W.jsx)(U,{className:`market-side-grand`,to:co(e),children:e.name},e.id))]},e.id))]},e.id)),(0,W.jsxs)(`div`,{className:`market-filter-panel`,children:[(0,W.jsxs)(`div`,{className:`market-filter-heading`,children:[(0,W.jsx)(`h2`,{children:`Filters`}),(0,W.jsx)(`button`,{type:`button`,onClick:De,children:`Clear All`})]}),ke(`Department / Product Group`,ye,E,D),ke(`Brand`,be,O,k),ke(`Colour`,xe,A,j),ke(`Size`,Se,M,N),ke(`Type`,Ce,P,ee),ke(`Fabric Family`,we,F,I),ke(`Pattern`,Te,te,ne),(0,W.jsxs)(`details`,{className:`market-filter-section`,open:!0,children:[(0,W.jsx)(`summary`,{children:`Price`}),[{value:`all`,label:`All prices`},{value:`under500`,label:`Under ₹500`},{value:`500to1000`,label:`₹500 – ₹999`},{value:`1000to2500`,label:`₹1,000 – ₹2,499`},{value:`2500plus`,label:`₹2,500 and above`}].map(e=>(0,W.jsxs)(`label`,{className:`market-filter-option`,children:[(0,W.jsx)(`input`,{type:`radio`,name:`market-price`,checked:re===e.value,onChange:()=>ie(e.value)}),(0,W.jsx)(`span`,{children:e.label})]},e.value))]}),(0,W.jsxs)(`details`,{className:`market-filter-section`,children:[(0,W.jsx)(`summary`,{children:`Discount`}),[{value:`all`,label:`All discounts`},{value:`10`,label:`10% and above`},{value:`20`,label:`20% and above`},{value:`30`,label:`30% and above`},{value:`50`,label:`50% and above`}].map(e=>(0,W.jsxs)(`label`,{className:`market-filter-option`,children:[(0,W.jsx)(`input`,{type:`radio`,name:`market-discount`,checked:L===e.value,onChange:()=>R(e.value)}),(0,W.jsx)(`span`,{children:e.label})]},e.value))]}),(0,W.jsxs)(`details`,{className:`market-filter-section`,children:[(0,W.jsx)(`summary`,{children:`Availability`}),(0,W.jsxs)(`label`,{className:`market-filter-option`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:ae,onChange:e=>oe(e.target.checked)}),(0,W.jsx)(`span`,{children:`In stock only`})]})]}),(0,W.jsxs)(`details`,{className:`market-filter-section`,children:[(0,W.jsx)(`summary`,{children:`Collections`}),(0,W.jsxs)(`label`,{className:`market-filter-option`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:se,onChange:e=>ce(e.target.checked)}),(0,W.jsx)(`span`,{children:`Featured products`})]})]})]}),(0,W.jsxs)(`div`,{className:`market-side-help`,children:[`Secure checkout`,(0,W.jsx)(`br`,{}),(0,W.jsx)(`small`,{children:`Guest cart is saved on this browser until you sign in.`})]})]}),(0,W.jsxs)(`main`,{className:`market-main`,children:[(0,W.jsxs)(`div`,{className:`market-results-toolbar`,children:[(0,W.jsxs)(`span`,{children:[Ee.length,` products`]}),(0,W.jsxs)(`label`,{children:[`Sort by:`,` `,(0,W.jsxs)(`select`,{value:le,onChange:e=>ue(e.target.value),children:[(0,W.jsx)(`option`,{value:`recommended`,children:`Recommended`}),(0,W.jsx)(`option`,{value:`price-low`,children:`Price: Low to High`}),(0,W.jsx)(`option`,{value:`price-high`,children:`Price: High to Low`}),(0,W.jsx)(`option`,{value:`name`,children:`Name`})]})]})]}),l?(0,W.jsx)(`p`,{className:`market-loading`,children:`Loading products…`}):d?(0,W.jsx)(`p`,{role:`alert`,className:`market-error`,children:d}):Ee.length?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`div`,{className:`market-grid`,children:Ee.slice(0,h).map(({item:e,root:t})=>(0,W.jsx)(mo,{item:e,rootName:t.name,offer:a.find(t=>t.applicable_to===`all`||t.applicable_to===`catalogue`||t.product_ids.includes(e.id)),quantity:(y[e.id]||0)+(S[e.id]||0),onQuantityChange:de},e.id))}),Ee.length>h&&(0,W.jsx)(`button`,{type:`button`,className:`market-load-more`,onClick:()=>g(e=>e+24),children:`Show more products`})]}):(0,W.jsxs)(`div`,{className:`market-empty`,children:[`No products found.`,` `,(0,W.jsx)(`button`,{type:`button`,onClick:De,children:`Clear filters`}),` `,(0,W.jsx)(U,{to:`/categories`,children:`Show all products`})]})]})]})]})}var _o=[{image:`/assets/hero-traditional-BLi872HH.webp`,title:`Traditional Elegance`,subtitle:`Discover timeless ethnic fashion and beautiful traditional collections.`,category:`traditional-wear`},{image:`/assets/hero-skincare-BTlKTml2.webp`,title:`Your Beauty Essentials`,subtitle:`Explore skincare essentials for your everyday beauty routine.`,category:`skincare`},{image:`/assets/hero-watches-Cws1zK3y.webp`,title:`Time to Make a Statement`,subtitle:`Discover stylish watches for every occasion.`,category:`watches`},{image:`/assets/hero-western-Dl0t3eTU.webp`,title:`Style That Defines You`,subtitle:`Explore modern fashion and elevate your everyday look.`,category:`western-wear`},{image:`/assets/hero-handbags-DvEUpIa4.webp`,title:`Carry Your Style`,subtitle:`Find the perfect handbag to complement your personality.`,category:`handbags`},{image:`/assets/hero-mens-CMnLaAae.webp`,title:`Redefine Your Style`,subtitle:`Discover contemporary fashion for the modern man.`,category:`mens-clothing`},{image:`/assets/hero-shoes-8-I43EnS.webp`,title:`Step Into Style`,subtitle:`Find your perfect pair and make every step count.`,category:`shoes`}],vo=String.raw`
/* =====================================
   HOMEPAGE IMAGE CAROUSEL
===================================== */

.royal-hero.royal-hero-with-video {
  position: relative !important;
  display: block !important;

  width: 88% !important;
  max-width: 1200px !important;

  height: auto !important;
  min-height: 0 !important;
  max-height: none !important;

  aspect-ratio: 3.29 / 1 !important;

  margin: 40px auto !important;
  padding: 0 !important;

  overflow: hidden !important;
  isolation: isolate;
  box-sizing: border-box;
  background: #180d12;
}

.royal-home .royal-hero-with-video::before,
.royal-home .royal-hero-with-video::after {
  display: none !important;
  content: none !important;
}

/* Hide all old video and decorative elements */

.royal-home .royal-hero-with-video .royal-hero-video,
.royal-home .royal-hero-with-video .royal-hero-decoration,
.royal-home .royal-hero-with-video .royal-hero-mark {
  display: none !important;
}

/* Slide image */

// .royal-home .hero-carousel-image {
//   position: absolute;
//   inset: 0;
//   width: 100%;
//   height: 100%;
//   overflow: hidden;
// }
/* Slide image with right-to-left movement */

.hero-carousel-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.hero-carousel-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover !important;
  object-position: center;
  animation: heroSlideLeft 0.7s ease-in-out;
}

@keyframes heroSlideLeft {
  from {
    opacity: 0.5;
    transform: translateX(100%);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}
.royal-home .hero-carousel-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  animation: heroSlideLeft 0.7s ease-in-out;
}

@keyframes heroSlideLeft {
  from {
    opacity: 0.5;
    transform: translateX(100%);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}
@keyframes heroImageFade {
  from { opacity: .65; }
  to { opacity: 1; }
}

/* Text on left side */

.royal-home .hero-carousel-content {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: clamp(30px, 5vw, 100px);
  transform: translateY(-50%);
  width: min(43%, 600px);
  color: #fff;
  text-align: left;
  text-shadow: 0 2px 12px rgba(0,0,0,.25);
}

.royal-home .hero-carousel-content h1 {
  margin: 0 0 16px;
  color: #fff;
  font-size: clamp(30px, 4vw, 62px);
  line-height: 1.12;
  font-weight: 700;
}

.royal-home .hero-carousel-content p {
  max-width: 470px;
  margin: 0;
  color: #fff;
  font-size: clamp(13px, 1.15vw, 18px);
  line-height: 1.6;
}

/* Shop now button */

.royal-home .hero-shop-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 25px;
  min-height: 46px;
  padding: 0 25px;
  border: 1px solid #fff;
  border-radius: 4px;
  background: #fff;
  color: #641b2e;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  text-shadow: none;
  transition: all .25s ease;
}

.royal-home .hero-shop-button:hover {
  background: #641b2e;
  border-color: #641b2e;
  color: #fff;
}

/* Navigation arrows */

.royal-home .hero-carousel-arrow {
  position: absolute;
  z-index: 5;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgba(255,255,255,.95);
  color: #333;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0,0,0,.18);
  transition: all .25s ease;
}

.royal-home .hero-carousel-arrow:hover {
  background: #641b2e;
  color: #fff;
}

.royal-home .hero-carousel-prev {
  left: 20px;
}

.royal-home .hero-carousel-next {
  right: 20px;
}

/* Pagination */

.royal-home .hero-carousel-dots {
  position: absolute;
  z-index: 5;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 9px;
}

.royal-home .hero-carousel-dot {
  width: 10px;
  height: 10px;
  padding: 0;
  border: 0;
  border-radius: 20px;
  background: rgba(255,255,255,.7);
  cursor: pointer;
  transition: all .25s ease;
}

.royal-home .hero-carousel-dot.active {
  width: 28px;
  background: #8c2945;
}

/* Existing benefit strip */

.royal-home .royal-promise-strip .royal-promises {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  width: 100%;
  max-width: none !important;
  margin: 0 !important;
  padding: 18px clamp(16px, 2.4vw, 48px) !important;
  box-sizing: border-box;
}

.royal-home .royal-promise-strip .royal-promise {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 6px clamp(12px, 1.5vw, 26px);
  box-sizing: border-box;
}

.royal-home .royal-promise-strip .royal-promise:first-child {
  padding-left: 0;
}

.royal-home .royal-promise-strip .royal-promise:last-child {
  padding-right: 0;
}

.royal-home .royal-promise-strip .royal-promise > .royal-promise-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  border-radius: 10px;
  background: rgba(255,190,112,.12);
  color: #ffd28c;
  flex: 0 0 auto;
}

.royal-home .royal-promise-strip .royal-promise-icon svg {
  width: 21px;
  height: 21px;
}

.royal-home .royal-promise-strip .royal-promise p {
  min-width: 0;
  margin: 0;
}

.royal-home .royal-promise-strip .royal-promise strong,
.royal-home .royal-promise-strip .royal-promise small {
  display: block;
}

.royal-home .royal-collection-visual svg,
.royal-home .royal-featured-photo > svg {
  width: 34px;
  height: 34px;
}

/* Tablet */

@media (max-width: 768px) {
  .royal-home .royal-hero.royal-hero-with-video {
    aspect-ratio: 16 / 8;
  }

  .royal-home .hero-carousel-content {
    left: 7%;
    width: 55%;
  }

  .royal-home .hero-carousel-content h1 {
    font-size: clamp(24px, 4.5vw, 38px);
  }

  .royal-home .hero-carousel-content p {
    font-size: 13px;
  }

  .royal-home .hero-carousel-arrow {
    width: 38px;
    height: 38px;
    font-size: 19px;
  }

  .royal-home .hero-carousel-prev {
    left: 10px;
  }

  .royal-home .hero-carousel-next {
    right: 10px;
  }

  .royal-home .royal-promise-strip .royal-promises {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 10px;
  }

  .royal-home .royal-promise-strip .royal-promise:nth-child(3) {
    padding-left: 0;
  }
}

/* Mobile */

@media (max-width: 560px) {
  .royal-home .royal-hero.royal-hero-with-video {
    aspect-ratio: 4 / 3;
  }

  .royal-home .hero-carousel-image img {
    object-position: 60% center;
  }

  .royal-home .hero-carousel-content {
    left: 9%;
    width: 65%;
  }

  .royal-home .hero-carousel-content h1 {
    font-size: clamp(21px, 6vw, 32px);
    margin-bottom: 8px;
  }

  .royal-home .hero-carousel-content p {
    font-size: 11px;
    line-height: 1.4;
  }

  .royal-home .hero-shop-button {
    min-height: 34px;
    margin-top: 13px;
    padding: 0 13px;
    font-size: 11px;
  }

  .royal-home .hero-carousel-arrow {
    width: 30px;
    height: 30px;
    font-size: 16px;
  }

  .royal-home .hero-carousel-prev {
    left: 5px;
  }

  .royal-home .hero-carousel-next {
    right: 5px;
  }

  .royal-home .hero-carousel-dots {
    bottom: 9px;
    gap: 6px;
  }

  .royal-home .hero-carousel-dot {
    width: 7px;
    height: 7px;
  }

  .royal-home .hero-carousel-dot.active {
    width: 19px;
  }

  .royal-home .royal-promise-strip .royal-promises {
    grid-template-columns: 1fr;
    padding-block: 12px !important;
  }

  .royal-home .royal-promise-strip .royal-promise {
    padding: 8px 0;
  }
}
  /* Hero carousel banner sizing */
.royal-hero-image {
  display: block;
  width: 100%;
  height: 100%;
  aspect-ratio: 3.29 / 1;
  object-fit: cover;
  border-radius: 5px;
}

/* Carousel container */
.royal-hero {
  width: 88%;
  max-width: 1200px;
  margin: 40px auto;
  overflow: hidden;
  position: relative;
}

/* Mobile responsive */
@media (max-width: 768px) {
  .royal-hero {
    width: 94%;
    margin: 20px auto;
  }

  .royal-hero-image {
    aspect-ratio: 2 / 1;
  }
}
  /* CATEGORY GRID - COMPACT TATA CLIQ STYLE */

.royal-home.royal-home-wide .royal-collection-grid {
  display: grid !important;
  grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
  gap: 22px 12px !important;
  padding: 24px 16px !important;
  box-sizing: border-box;
  width: 100%;
}

.royal-home.royal-home-wide .royal-collection {
  display: flex !important;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  padding: 0 !important;
  min-width: 0;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

.royal-home.royal-home-wide .royal-collection-visual {
  width: 76px !important;
  height: 76px !important;
  min-width: 76px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 !important;
  border-radius: 0 !important;
  background: #f5f5f5;
}

.royal-home.royal-home-wide .royal-collection-visual img {
  width: 100% !important;
  height: 100% !important;
  display: block;
  object-fit: cover !important;
}

.royal-home.royal-home-wide .royal-collection h3 {
  margin: 0;
  font-size: 11px;
  line-height: 1.3;
  text-align: center;
  font-weight: 600;
}

.royal-home.royal-home-wide .royal-collection small {
  display: none !important;
}

@media (max-width: 560px) {
  .royal-home.royal-home-wide .royal-collection-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
    gap: 16px 6px !important;
    padding: 20px 8px !important;
  }

  .royal-home.royal-home-wide .royal-collection-visual {
    width: 44px !important;
    height: 44px !important;
    min-width: 44px;
  }

  .royal-home.royal-home-wide .royal-collection h3 {
    font-size: 9px;
  }
}
  .royal-home.royal-home-wide .royal-collection-visual {
  width: 130px !important;
  height: 130px !important;
  min-width: 130px;
  padding: 0 !important;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #c9a64b !important;
  border-radius: 0 !important;
  background: #fff;
  box-sizing: border-box;
}

.royal-home.royal-home-wide .royal-collection-visual img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
}

/* RUDRAMSHIKA - WARM BEIGE SERVICE STRIP */

.royal-home .royal-promise-strip {
  background: #F7F3EB !important;
  border-top: 1px solid #DDD5C8;
  border-bottom: 1px solid #DDD5C8;
}

.royal-home .royal-promise-strip .royal-promises {
  background: #F7F3EB !important;
}

.royal-home .royal-promise-strip .royal-promise {
  border-right: 1px solid #DDD5C8;
}

.royal-home .royal-promise-strip .royal-promise:last-child {
  border-right: none;
}

.royal-home .royal-promise-strip .royal-promise > .royal-promise-icon {
  background: #F0E5D3 !important;
  color: #B58A45 !important;
}

.royal-home .royal-promise-strip .royal-promise strong {
  color: #171717 !important;
}

.royal-home .royal-promise-strip .royal-promise small {
  color: #66615A !important;
}

`;function yo({roots:e,featured:t,videoSrc:n}){let[r,i]=(0,x.useState)(0);(0,x.useEffect)(()=>{let e=window.setInterval(()=>{i(e=>(e+1)%_o.length)},3e3);return()=>window.clearInterval(e)},[]);let a=()=>{i(e=>(e+1)%_o.length)},o=()=>{i(e=>(e-1+_o.length)%_o.length)},s=_o[r];return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:vo}),(0,W.jsxs)(`section`,{className:`royal-hero royal-hero-with-video`,"aria-label":`Shopping collections carousel`,children:[(0,W.jsx)(`div`,{className:`hero-carousel-image`,children:(0,W.jsx)(`img`,{src:s.image,alt:s.title},s.image)}),(0,W.jsxs)(`div`,{className:`hero-carousel-content`,children:[(0,W.jsx)(`h1`,{children:s.title}),(0,W.jsx)(`p`,{children:s.subtitle}),(0,W.jsxs)(U,{to:`/categories/${s.category}`,className:`hero-shop-button`,children:[`Shop Now `,(0,W.jsx)(no,{"aria-hidden":`true`})]})]}),(0,W.jsx)(`button`,{type:`button`,className:`hero-carousel-arrow hero-carousel-prev`,onClick:o,"aria-label":`Previous slide`,children:(0,W.jsx)(Qa,{})}),(0,W.jsx)(`button`,{type:`button`,className:`hero-carousel-arrow hero-carousel-next`,onClick:a,"aria-label":`Next slide`,children:(0,W.jsx)(Za,{})}),(0,W.jsx)(`div`,{className:`hero-carousel-dots`,children:_o.map((e,t)=>(0,W.jsx)(`button`,{type:`button`,className:`hero-carousel-dot ${r===t?`active`:``}`,onClick:()=>i(t),"aria-label":`Go to ${e.title}`,"aria-current":r===t?`true`:void 0},e.category))})]})]})}var bo=e=>{let t=e.toLowerCase();return/cloth|shirt|fashion|dress/.test(t)?(0,W.jsx)(Ua,{"aria-hidden":`true`}):/elect|phone|camera|computer/.test(t)?(0,W.jsx)(Ga,{"aria-hidden":`true`}):/home|kitchen|decor|furniture/.test(t)?(0,W.jsx)(qa,{"aria-hidden":`true`}):/beauty|care|cosmetic/.test(t)?(0,W.jsx)(Ja,{"aria-hidden":`true`}):/sport|fit|gym/.test(t)?(0,W.jsx)(Ha,{"aria-hidden":`true`}):/book|stationery/.test(t)?(0,W.jsx)(eo,{"aria-hidden":`true`}):/toy|game/.test(t)?(0,W.jsx)(Xa,{"aria-hidden":`true`}):/pooja|puja|ritual|diya/.test(t)?(0,W.jsx)(Ha,{"aria-hidden":`true`}):/music|audio/.test(t)?(0,W.jsx)(Ya,{"aria-hidden":`true`}):(0,W.jsx)(Ua,{"aria-hidden":`true`})},xo=e=>`/categories/${encodeURIComponent(e)}`,So=(e,t)=>J(t.id),Co=`
  .royal-home.royal-home-wide {
    --home-page-gutter: clamp(18px, 2.4vw, 48px);
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  /* Align the title, category cards, and featured products with the header. */
  .royal-home.royal-home-wide .royal-section {
    width: 100% !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    padding-left: var(--home-page-gutter) !important;
    padding-right: var(--home-page-gutter) !important;
    box-sizing: border-box;
  }

  /* Older home CSS can cap these child containers separately. */
  .royal-home.royal-home-wide .royal-section-header,
  .royal-home.royal-home-wide .royal-collection-grid,
  .royal-home.royal-home-wide .royal-featured-grid {
    width: 100% !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    box-sizing: border-box;
  }

  .royal-home.royal-home-wide .royal-collection-grid > *,
  .royal-home.royal-home-wide .royal-featured-grid > * {
    min-width: 0;
  }

  /* Keep the lower call-to-action aligned with the same left/right gutters. */
  .royal-home.royal-home-wide .royal-bottom-cta {
    width: 100% !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    padding-left: var(--home-page-gutter) !important;
    padding-right: var(--home-page-gutter) !important;
    box-sizing: border-box;
  }

  @media (max-width: 768px) {
    .royal-home.royal-home-wide { --home-page-gutter: 20px; }
    .royal-home.royal-home-wide .royal-section-header {
      gap: 12px;
      flex-wrap: wrap;
    }
  }

  @media (max-width: 480px) {
    .royal-home.royal-home-wide { --home-page-gutter: 16px; }
  }

/* =====================================
   TATA CLIQ STYLE CATEGORY CARDS
===================================== */

.royal-home.royal-home-wide .royal-collection-grid {
  display: grid !important;
  grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
  gap: 24px 18px !important;
  align-items: start;
}

.royal-home.royal-home-wide .royal-collection {
  display: flex !important;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;

  padding: 0 !important;
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;

  text-align: center;
  text-decoration: none;
}

.royal-home.royal-home-wide .royal-collection-visual {
  width: 76px !important;
  height: 76px !important;
  min-width: 76px;
  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 0 !important;
  border-radius: 0 !important;
  background: #f5f5f5;
  box-shadow: none !important;
}

.royal-home.royal-home-wide .royal-collection-visual img {
  display: block;
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  border-radius: 0 !important;
}

.royal-home.royal-home-wide .royal-collection-visual span {
  font-size: 27px;
}

.royal-home.royal-home-wide .royal-collection h3 {
  margin: 0;
  color: #242424;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
  text-transform: uppercase;
  text-align: center;
}

.royal-home.royal-home-wide .royal-collection small {
  display: none !important;
}

.royal-home.royal-home-wide .royal-collection:hover h3 {
  color: #8c2945;
}

/* Tablet */
@media (max-width: 900px) {
  .royal-home.royal-home-wide .royal-collection-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  }
}

/* Mobile */
@media (max-width: 560px) {
  .royal-home.royal-home-wide .royal-collection-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 20px 12px !important;
  }

  .royal-home.royal-home-wide .royal-collection-visual {
    width: 70px !important;
    height: 70px !important;
    min-width: 70px;
  }

  .royal-home.royal-home-wide .royal-collection h3 {
    font-size: 10px;
  }
}
  .royal-home .royal-connect-banner {
  width: 100% !important;
  max-width: none !important;
  padding: 0 clamp(16px, 2.4vw, 48px) !important;
  margin: 30px auto !important;
  box-sizing: border-box;
  background: transparent !important;
  box-shadow: none !important;
}

.royal-home .royal-connect-banner img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 10px;
}

@media (max-width: 600px) {
  .royal-home .royal-connect-banner {
    padding: 0 12px !important;
  }
}

`;function wo(){let[e,t]=(0,x.useState)([]),[n,r]=(0,x.useState)(!0),[i,a]=(0,x.useState)(``);(0,x.useEffect)(()=>{let e=!0;return ua().then(n=>{e&&t(n.filter(e=>e.is_active!==!1))}).catch(()=>{e&&a(`Collections are temporarily unavailable. Visit the shop to retry.`)}).finally(()=>{e&&r(!1)}),()=>{e=!1}},[]);let o=(0,x.useMemo)(()=>e.filter(t=>!t.parent_id||!e.some(e=>e.id===t.parent_id)),[e]),s=(0,x.useMemo)(()=>e.flatMap(e=>(e.items||[]).filter(e=>e.is_active!==!1).map(t=>({category:e,item:t}))),[e]);return(0,W.jsxs)(`div`,{className:`royal-home royal-home-wide`,children:[(0,W.jsx)(`style`,{children:Co}),(0,W.jsx)(yo,{roots:o,featured:s}),(0,W.jsxs)(`section`,{className:`royal-section royal-collections`,id:`categories`,children:[(0,W.jsxs)(`div`,{className:`royal-section-header`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`royal-section-tag`,children:`EXPLORE THE STORE`}),(0,W.jsxs)(`h2`,{children:[`Shop by `,(0,W.jsx)(`em`,{children:`Category`})]}),(0,W.jsx)(`p`,{children:`Find the collection that fits what you’re looking for.`})]}),(0,W.jsx)(U,{to:`/categories`,className:`royal-text-link`,children:`All categories →`})]}),(0,W.jsx)(`div`,{className:`royal-collection-grid`,children:o.slice(0,12).map(e=>(0,W.jsxs)(U,{className:`royal-collection`,to:xo(e.slug),children:[(0,W.jsx)(`div`,{className:`royal-collection-visual`,children:e.image_url?(0,W.jsx)(`img`,{src:e.image_url,alt:e.name,loading:`lazy`,onError:e=>{e.currentTarget.style.display=`none`}}):(0,W.jsx)(`span`,{"aria-hidden":`true`,children:bo(e.name)})}),(0,W.jsx)(`h3`,{children:e.name})]},e.id))})]}),(0,W.jsxs)(`section`,{className:`royal-section royal-featured`,id:`featured-products`,children:[(0,W.jsxs)(`div`,{className:`royal-section-header`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`royal-section-tag`,children:`HANDPICKED FOR YOU`}),(0,W.jsxs)(`h2`,{children:[`Featured `,(0,W.jsx)(`em`,{children:`Products`})]}),(0,W.jsx)(`p`,{children:`Browse items currently available in our store.`})]}),(0,W.jsx)(U,{to:`/store`,className:`royal-text-link`,children:`Shop all products →`})]}),(0,W.jsx)(`div`,{className:`royal-featured-grid`,children:s.filter(({item:e})=>e.is_featured).concat(s.filter(({item:e})=>!e.is_featured)).slice(0,8).map(({item:e,category:t})=>{let n=Number(e.price||0),r=Math.max(n,Number(e.compare_price||0),Number(e.regular_price||0)),i=r>n&&n>0?Math.round((r-n)*100/r):0;return(0,W.jsxs)(U,{to:So(t,e),className:`royal-featured-card`,children:[(0,W.jsxs)(`div`,{className:`royal-featured-photo`,children:[e.image_url?(0,W.jsx)(`img`,{loading:`lazy`,src:e.image_url,alt:e.name,onError:e=>{e.currentTarget.style.display=`none`}}):(0,W.jsx)(`span`,{"aria-hidden":`true`,children:bo(t.name)}),i>0&&(0,W.jsxs)(`b`,{children:[i,`% OFF`]})]}),(0,W.jsxs)(`div`,{className:`royal-featured-info`,children:[(0,W.jsx)(`small`,{children:t.name}),(0,W.jsx)(`h3`,{children:e.name}),(0,W.jsxs)(`p`,{children:[(0,W.jsxs)(`strong`,{children:[`₹`,n.toLocaleString(`en-IN`)]}),r>n&&(0,W.jsxs)(`s`,{children:[`₹`,r.toLocaleString(`en-IN`)]})]}),(0,W.jsx)(`span`,{children:`View Details →`})]})]},e.id)})}),!n&&s.length===0&&(0,W.jsx)(`p`,{className:`royal-loading`,children:`Featured products will appear after you add products in the admin catalogue.`})]}),(0,W.jsx)(`section`,{className:`royal-bottom-cta royal-connect-banner`,children:(0,W.jsx)(`img`,{src:`https://ctfassetsprod.tatacliq.com/?url=https://images.ctfassets.net/69qx72t49ip2/7rFjNnvsN8RmvMXPC81wmA/f5e4bad8d82c1b7a009acc5b7e4d34e9/WEB_Connect-Banner.jpg`,alt:`Shop smart and stay safe`,loading:`lazy`})})]})}var To=`rudraamshika-wishlist`;function Eo(){try{let e=JSON.parse(localStorage.getItem(To)||`[]`);return Array.isArray(e)?e.map(String):[]}catch{return[]}}function Do(){let[e,t]=(0,x.useState)(Eo),[n,r]=(0,x.useState)([]),[i,a]=(0,x.useState)(!0),[o,s]=(0,x.useState)(``);(0,x.useEffect)(()=>{let e=()=>t(Eo());return window.addEventListener(`wishlist-updated`,e),window.addEventListener(`storage`,e),()=>{window.removeEventListener(`wishlist-updated`,e),window.removeEventListener(`storage`,e)}},[]),(0,x.useEffect)(()=>{let e=!0;return ua().then(t=>{if(!e)return;let n=t.flatMap(e=>(e.items||[]).map(t=>({item:t,category:e})));r(n)}).catch(()=>{e&&s(`Unable to load your wishlist products.`)}).finally(()=>{e&&a(!1)}),()=>{e=!1}},[]);let c=(0,x.useMemo)(()=>e.map(e=>n.find(({item:t})=>String(t.id)===e)).filter(e=>!!e),[e,n]),l=n=>{let r=e.filter(e=>e!==n);localStorage.setItem(To,JSON.stringify(r)),t(r),window.dispatchEvent(new Event(`wishlist-updated`))};return(0,W.jsxs)(`main`,{className:`wishlist-page`,children:[(0,W.jsxs)(`div`,{className:`wishlist-container`,children:[(0,W.jsxs)(`div`,{className:`wishlist-heading`,children:[(0,W.jsx)(`h1`,{children:`My Wishlist`}),(0,W.jsxs)(`p`,{children:[e.length,` saved products`]})]}),i?(0,W.jsx)(`p`,{children:`Loading your wishlist...`}):o?(0,W.jsx)(`p`,{role:`alert`,children:o}):c.length===0?(0,W.jsxs)(`div`,{className:`wishlist-empty`,children:[(0,W.jsx)(`h2`,{children:`Your wishlist is empty`}),(0,W.jsx)(`p`,{children:`Save the products you love and find them here.`}),(0,W.jsx)(U,{to:`/categories`,children:`Continue Shopping`})]}):(0,W.jsx)(`div`,{className:`wishlist-grid`,children:c.map(({item:e,category:t})=>(0,W.jsxs)(`article`,{className:`wishlist-card`,children:[(0,W.jsx)(U,{to:J(e.id),className:`wishlist-image`,children:e.image_url?(0,W.jsx)(`img`,{src:e.image_url,alt:e.name}):(0,W.jsx)(`span`,{children:`No image available`})}),(0,W.jsxs)(`div`,{className:`wishlist-details`,children:[(0,W.jsx)(`small`,{children:t.name}),(0,W.jsx)(U,{to:J(e.id),className:`wishlist-product-name`,children:e.name}),(0,W.jsxs)(`strong`,{children:[`₹`,Number(e.price||0).toLocaleString(`en-IN`)]}),(0,W.jsxs)(`div`,{className:`wishlist-actions`,children:[(0,W.jsx)(U,{to:J(e.id),children:`View Product`}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>l(String(e.id)),children:`Remove`})]})]})]},e.id))})]}),(0,W.jsx)(`style`,{children:`
        .wishlist-page {
          min-height: 65vh;
          padding: 40px 4%;
          background: #fbf8f3;
        }

        .wishlist-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .wishlist-heading {
          margin-bottom: 30px;
          border-bottom: 1px solid #e6e0d8;
          padding-bottom: 18px;
        }

        .wishlist-heading h1 {
          margin: 0 0 8px;
          color: #641e2b;
          font-size: 30px;
        }

        .wishlist-heading p {
          margin: 0;
          color: #777;
        }

        .wishlist-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .wishlist-card {
          overflow: hidden;
          background: #fff;
          border: 1px solid #e8e3dc;
          border-radius: 9px;
        }

        .wishlist-image {
          display: flex;
          height: 270px;
          align-items: center;
          justify-content: center;
          background: #f5f3ef;
        }

        .wishlist-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .wishlist-details {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 15px;
        }

        .wishlist-details small {
          color: #888;
        }

        .wishlist-product-name {
          color: #252525;
          text-decoration: none;
          font-weight: 600;
        }

        .wishlist-details strong {
          color: #641e2b;
          font-size: 18px;
        }

        .wishlist-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-top: 8px;
        }

        .wishlist-actions a,
        .wishlist-actions button {
          border: 0;
          border-radius: 5px;
          padding: 10px 12px;
          background: #66545e;
          color: #fff;
          text-decoration: none;
          cursor: pointer;
          font-size: 13px;
        }

        .wishlist-actions button {
          background: #eee9e8;
          color: #641e2b;
        }

        .wishlist-empty {
          padding: 65px 20px;
          text-align: center;
          background: #fff;
          border-radius: 10px;
        }

        .wishlist-empty a {
          display: inline-block;
          margin-top: 15px;
          padding: 12px 22px;
          background: #66545e;
          color: white;
          text-decoration: none;
          border-radius: 5px;
        }

        @media (max-width: 900px) {
          .wishlist-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 480px) {
          .wishlist-grid {
            gap: 10px;
          }

          .wishlist-image {
            height: 190px;
          }

          .wishlist-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .wishlist-actions a,
          .wishlist-actions button {
            text-align: center;
          }
        }
      `})]})}var Oo=``.replace(/\/$/,``),ko=class extends Error{status;code;payload;constructor(e,t={}){super(e),this.name=`CoreCommerceApiError`,this.status=t.status,this.code=t.code,this.payload=t.payload}};function Ao(e){return`${Oo}${e}`}async function jo(e,t={}){let n=await fetch(Ao(e),{credentials:`include`,cache:`no-store`,...t,headers:{Accept:`application/json`,...t.headers||{}}}),r=await n.json().catch(()=>({}));if(!n.ok||r.success===!1)throw new ko(r.message||`Unable to complete the request.`,{status:n.status,code:r.code,payload:r});return r}function Mo(e,t,n){return jo(e,{method:`POST`,headers:{"Content-Type":`application/json`,"X-CSRF-Token":t},body:JSON.stringify(n)})}function No(e,t,n){return n.has(`csrf_token`)||n.set(`csrf_token`,t),jo(e,{method:`POST`,headers:{"X-CSRF-Token":t},body:n})}function Po(e,t,n){return n instanceof FormData?No(e,t,n):Mo(e,t,n)}var Fo=()=>jo(`/react/api/admin/dashboard`);function Io(e={}){let t=new URLSearchParams;e.role&&t.set(`role`,e.role),e.status&&t.set(`status`,e.status),e.query&&t.set(`q`,e.query);let n=t.toString();return jo(`/react/api/admin/accounts${n?`?${n}`:``}`)}var Lo=()=>jo(`/react/api/admin/catalog`),Ro=e=>jo(`/react/api/admin/catalog/categories/${encodeURIComponent(e)}`),zo=(e,t)=>Po(`/react/api/admin/catalog/categories`,e,t),Bo=(e,t,n)=>Po(`/react/api/admin/catalog/categories/${encodeURIComponent(e)}`,t,n),Vo=(e,t)=>Mo(`/react/api/admin/catalog/categories/${encodeURIComponent(e)}/delete`,t,{}),Ho=(e,t)=>jo(`/react/api/admin/catalog/categories/${encodeURIComponent(e)}/items/${encodeURIComponent(t)}`),Uo=(e,t,n)=>No(`/react/api/admin/catalog/categories/${encodeURIComponent(e)}/items`,t,n),Wo=(e,t,n,r)=>No(`/react/api/admin/catalog/categories/${encodeURIComponent(e)}/items/${encodeURIComponent(t)}`,n,r),Go=(e,t,n)=>Mo(`/react/api/admin/catalog/categories/${encodeURIComponent(e)}/items/${encodeURIComponent(t)}/delete`,n,{});function Ko(e){return e instanceof ko&&(e.status===401||e.code===`authentication_required`)}function qo(e){return e instanceof ko&&e.code===`csrf_failed`}var Jo={products:0,categories:0,customers:0},Yo={total:0,new_count:0,active:0,delivered:0,cancelled:0,payment_pending:0},Xo=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{maximumFractionDigits:2})}`,Zo=e=>String(e||`-`).replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase());function Qo(){let e=V(),[t,n]=(0,x.useState)(Jo),[r,i]=(0,x.useState)(Yo),[a,o]=(0,x.useState)([]),[s,c]=(0,x.useState)(!0),[l,u]=(0,x.useState)({open_complaints:0,new_enquiries:0}),[d,f]=(0,x.useState)(``);(0,x.useEffect)(()=>{let t=!0,r=async()=>{try{let[e,r,a]=await Promise.all([Fo(),Lo(),va()]);if(!t)return;n({products:Number(r.summary?.item_count||0),categories:Number(r.summary?.category_count||0),customers:Number(e.accounts?.filter(e=>e.role===`user`&&!e.is_deleted).length||e.account_summary?.users||0)}),i(a.summary),o(a.orders.slice(0,8)),f(``);try{let e=await fetch(`/react/api/admin/support/summary`,{credentials:`include`,cache:`no-store`});if(e.ok){let n=await e.json();t&&n.success&&u({open_complaints:Number(n.open_complaints||0),new_enquiries:Number(n.new_enquiries||0)})}}catch{}}catch(n){if(t){let t=n instanceof Error?n.message:`Unable to load admin dashboard`;/login|unauthori[sz]ed|authenticat/i.test(t)?e(`/react/login?next=/admin`,{replace:!0}):f(t)}}finally{t&&c(!1)}};r();let a=window.setInterval(()=>void r(),25e3);return()=>{t=!1,window.clearInterval(a)}},[e]);let p=[{label:`Total Orders`,value:r.total,icon:`🛒`,color:`gold`},{label:`Products`,value:t.products,icon:`◇`,color:`purple`},{label:`Categories`,value:t.categories,icon:`▦`,color:`pink`},{label:`Customers`,value:t.customers,icon:`♙`,color:`green`},{label:`New Orders`,value:r.new_count,icon:`✦`,color:`gold`},{label:`Orders In Progress`,value:r.active,icon:`◷`,color:`purple`},{label:`Delivered Orders`,value:r.delivered,icon:`✓`,color:`green`},{label:`Active Complaints`,value:l.open_complaints,icon:`⚠`,color:`red`}];return(0,W.jsxs)(`div`,{children:[(0,W.jsxs)(`section`,{className:`ra-admin-welcome`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`ra-admin-eyebrow`,children:`STORE ADMINISTRATION`}),(0,W.jsx)(`h1`,{children:`Admin Dashboard`}),(0,W.jsx)(`p`,{children:`Manage customer orders, products, categories and delivery availability from one place.`})]}),(0,W.jsxs)(U,{to:`/admin/orders`,className:`ra-admin-gold-button`,children:[`View Customer Orders `,(0,W.jsx)(`span`,{children:`→`})]})]}),d&&(0,W.jsxs)(`div`,{role:`alert`,className:`ec-react-error`,children:[d,(0,W.jsx)(`button`,{onClick:()=>window.location.reload(),children:`Retry`})]}),(0,W.jsxs)(`section`,{className:`ra-admin-shortcuts`,children:[(0,W.jsxs)(U,{to:`/admin/offers?tab=coupons`,className:`ra-admin-shortcut gold`,children:[(0,W.jsx)(`span`,{children:`◇`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Create Discount Code`}),(0,W.jsx)(`small`,{children:`Set up new offers and coupons`})]}),(0,W.jsx)(`b`,{children:`›`})]}),(0,W.jsxs)(U,{to:`/admin/enquiries`,className:`ra-admin-shortcut purple`,children:[(0,W.jsx)(`span`,{children:`✉`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Customer Enquiries`}),(0,W.jsx)(`small`,{children:`View customer messages`})]}),(0,W.jsx)(`b`,{children:`›`})]}),(0,W.jsxs)(U,{to:`/admin/offers`,className:`ra-admin-shortcut green`,children:[(0,W.jsx)(`span`,{children:`⚑`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Announcement & Offers`}),(0,W.jsx)(`small`,{children:`Manage store promotions`})]}),(0,W.jsx)(`b`,{children:`›`})]}),(0,W.jsxs)(U,{to:`/admin/catalog`,className:`ra-admin-shortcut pink`,children:[(0,W.jsx)(`span`,{children:`◇`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Manage Products`}),(0,W.jsx)(`small`,{children:`Update your product catalogue`})]}),(0,W.jsx)(`b`,{children:`›`})]})]}),(0,W.jsxs)(`div`,{className:`ra-admin-dashboard-grid`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`section`,{className:`ra-admin-stats-grid`,children:p.map(e=>(0,W.jsxs)(`article`,{className:`ra-admin-stat-card`,children:[(0,W.jsxs)(`div`,{className:`ra-admin-stat-top`,children:[(0,W.jsx)(`span`,{className:`ra-admin-stat-icon ${e.color}`,children:e.icon}),(0,W.jsx)(`span`,{className:`ra-admin-stat-glow ${e.color}`})]}),(0,W.jsx)(`div`,{className:`ra-admin-stat-value`,children:s?`…`:Number(e.value).toLocaleString(`en-IN`)}),(0,W.jsx)(`div`,{className:`ra-admin-stat-label`,children:e.label})]},e.label))}),(0,W.jsxs)(`section`,{className:`ra-admin-orders-card`,children:[(0,W.jsxs)(`div`,{className:`ra-admin-section-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{children:`🛒`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{children:`Latest Customer Orders`}),(0,W.jsx)(`p`,{children:`Recently placed customer orders`})]})]}),(0,W.jsx)(U,{to:`/admin/orders`,children:`See all orders →`})]}),a.length?(0,W.jsx)(`div`,{className:`ec-react-table-scroll`,children:(0,W.jsxs)(`table`,{children:[(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{children:`Order`}),(0,W.jsx)(`th`,{children:`Customer`}),(0,W.jsx)(`th`,{children:`Amount`}),(0,W.jsx)(`th`,{children:`Payment`}),(0,W.jsx)(`th`,{children:`Status`}),(0,W.jsx)(`th`,{children:`Created`}),(0,W.jsx)(`th`,{})]})}),(0,W.jsx)(`tbody`,{children:a.map(e=>(0,W.jsxs)(`tr`,{children:[(0,W.jsxs)(`td`,{children:[(0,W.jsx)(`strong`,{children:e.order_number||e.id.slice(0,8)}),!e.admin_seen_at&&e.status===`placed`&&(0,W.jsx)(`span`,{className:`ec-react-new`,children:`New`})]}),(0,W.jsx)(`td`,{children:e.customer_name||e.user_email}),(0,W.jsx)(`td`,{children:Xo(e.total)}),(0,W.jsx)(`td`,{children:Zo(e.payment_status)}),(0,W.jsx)(`td`,{children:(0,W.jsx)(`span`,{className:`ec-react-pill`,children:Zo(e.status)})}),(0,W.jsx)(`td`,{children:new Date(e.created_at).toLocaleString(`en-IN`)}),(0,W.jsx)(`td`,{children:(0,W.jsx)(U,{to:`/admin/orders`,children:`Manage`})})]},e.id))})]})}):(0,W.jsxs)(`div`,{className:`ra-admin-empty`,children:[(0,W.jsx)(`span`,{children:`🛒`}),(0,W.jsx)(`strong`,{children:s?`Loading orders...`:`No customer orders yet`}),(0,W.jsx)(`p`,{children:`New customer orders will appear here automatically.`})]})]})]}),(0,W.jsxs)(`aside`,{className:`ra-admin-side-panels`,children:[(0,W.jsxs)(`section`,{className:`ra-admin-info-card`,children:[(0,W.jsxs)(`h2`,{children:[(0,W.jsx)(`span`,{children:`ϟ`}),` Quick Actions`]}),(0,W.jsxs)(U,{to:`/admin/catalog`,children:[(0,W.jsx)(`span`,{children:`◇`}),`Manage Products`,(0,W.jsx)(`b`,{children:`›`})]}),(0,W.jsxs)(U,{to:`/admin/catalog/categories/new`,children:[(0,W.jsx)(`span`,{children:`▤`}),`Create Category`,(0,W.jsx)(`b`,{children:`›`})]}),(0,W.jsxs)(U,{to:`/admin/orders`,children:[(0,W.jsx)(`span`,{children:`🛒`}),`Customer Orders`,(0,W.jsx)(`b`,{children:`›`})]}),(0,W.jsxs)(U,{to:`/admin/customers`,children:[(0,W.jsx)(`span`,{children:`♙`}),`Customer List`,(0,W.jsx)(`b`,{children:`›`})]}),(0,W.jsxs)(U,{to:`/admin/offers`,children:[(0,W.jsx)(`span`,{children:`◇`}),`Manage Offers`,(0,W.jsx)(`b`,{children:`›`})]})]}),(0,W.jsxs)(`section`,{className:`ra-admin-info-card`,children:[(0,W.jsxs)(`h2`,{children:[(0,W.jsx)(`span`,{children:`◷`}),` Store Overview`]}),(0,W.jsxs)(`div`,{className:`ra-admin-overview-row`,children:[(0,W.jsx)(`span`,{children:`◇`}),(0,W.jsx)(`label`,{children:`Total Products`}),(0,W.jsx)(`strong`,{children:s?`…`:t.products})]}),(0,W.jsxs)(`div`,{className:`ra-admin-overview-row`,children:[(0,W.jsx)(`span`,{children:`▦`}),(0,W.jsx)(`label`,{children:`Total Categories`}),(0,W.jsx)(`strong`,{children:s?`…`:t.categories})]}),(0,W.jsxs)(`div`,{className:`ra-admin-overview-row`,children:[(0,W.jsx)(`span`,{children:`♙`}),(0,W.jsx)(`label`,{children:`Total Customers`}),(0,W.jsx)(`strong`,{children:s?`…`:t.customers})]})]}),(0,W.jsxs)(`section`,{className:`ra-admin-info-card`,children:[(0,W.jsxs)(`h2`,{children:[(0,W.jsx)(`span`,{children:`▥`}),` Customer Insights`]}),(0,W.jsxs)(`div`,{className:`ra-admin-overview-row`,children:[(0,W.jsx)(`span`,{children:`♙`}),(0,W.jsx)(`label`,{children:`New Enquiries`}),(0,W.jsx)(`strong`,{children:l.new_enquiries})]}),(0,W.jsxs)(`div`,{className:`ra-admin-overview-row`,children:[(0,W.jsx)(`span`,{children:`⚠`}),(0,W.jsx)(`label`,{children:`Active Complaints`}),(0,W.jsx)(`strong`,{children:l.open_complaints})]}),(0,W.jsxs)(`div`,{className:`ra-admin-overview-row`,children:[(0,W.jsx)(`span`,{children:`🛒`}),(0,W.jsx)(`label`,{children:`New Orders`}),(0,W.jsx)(`strong`,{children:r.new_count})]})]})]})]})]})}var $o=e=>String(e||`-`).replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase()),es=e=>{if(!e)return``;let t=new Date(e.length===10?`${e}T12:00:00+05:30`:e);return Number.isNaN(t.valueOf())?``:new Intl.DateTimeFormat(`en-CA`,{timeZone:`Asia/Kolkata`,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(t)},ts=()=>es(new Date().toISOString()),ns=e=>{if(!e)return`Not yet scheduled`;let t=new Date(e.length===10?`${e}T12:00:00+05:30`:e);return Number.isNaN(t.valueOf())?e:new Intl.DateTimeFormat(`en-IN`,{timeZone:`Asia/Kolkata`,weekday:`short`,day:`numeric`,month:`short`,year:`numeric`}).format(t)},rs=e=>{let t=es(e),n=ts();return!t||!n?null:Math.round((Date.parse(`${t}T00:00:00Z`)-Date.parse(`${n}T00:00:00Z`))/864e5)},is=(e,t)=>{if(t===`delivered`)return`Delivered`;if(t===`cancelled`)return`Cancelled`;let n=rs(e);return n===null?`Date pending`:n<0?`${Math.abs(n)} day${n===-1?``:`s`} overdue`:n===0?`Due today`:n===1?`Due tomorrow`:`Due in ${n} days`},as={total:0,new_count:0,active:0,delivered:0,cancelled:0,payment_pending:0},os=e=>[`delivered`,`cancelled`].includes(e),ss=e=>{if(os(e.status))return 50;let t=rs(e.estimated_delivery_date);return t!==null&&t<0?0:t===0?1:t!==null&&t<=2?2:e.status===`placed`?3:4};function cs(){let e=V(),[t,n]=(0,x.useState)([]),[r,i]=(0,x.useState)(as),[a,o]=(0,x.useState)(``),[s,c]=(0,x.useState)(`all`),[l,u]=(0,x.useState)(`active`),[d,f]=(0,x.useState)(``),[p,m]=(0,x.useState)(``),[h,g]=(0,x.useState)(`priority`),[_,v]=(0,x.useState)(``),y=(0,x.useCallback)(async()=>{try{let e=await va();n(e.orders),i(e.summary),v(``)}catch(t){let n=t instanceof Error?t.message:`Failed to load orders`;/unauthorized|login|authenticat/i.test(n)?e(`/react/login?next=/admin/orders`,{replace:!0}):v(n)}},[e]);(0,x.useEffect)(()=>{y();let e=window.setInterval(()=>void y(),2e4);return()=>window.clearInterval(e)},[y]);let b=(0,x.useMemo)(()=>t.filter(e=>{let t=es(e.created_at),n=rs(e.estimated_delivery_date);if(d&&(!t||t<d)||p&&(!t||t>p)||s===`new`&&(e.admin_seen_at||e.status!==`placed`)||s!==`all`&&s!==`new`&&e.status!==s||l===`active`&&os(e.status)||l===`overdue`&&(os(e.status)||n===null||n>=0)||l===`today`&&(os(e.status)||n!==0)||l===`soon`&&(os(e.status)||n===null||n<0||n>2)||l===`unplanned`&&(os(e.status)||n!==null)||l===`delivered`&&e.status!==`delivered`||l===`late_delivered`&&(e.status!==`delivered`||!e.delivered_at||!e.estimated_delivery_date||es(e.delivered_at)<=es(e.estimated_delivery_date)))return!1;let r=a.trim().toLowerCase();return!r||`${e.order_number} ${e.customer_name} ${e.user_email} ${e.id} ${e.delivery_address?.postal_code||``}`.toLowerCase().includes(r)}).sort((e,t)=>{if(h===`priority`){let n=ss(e)-ss(t);if(n)return n}return h===`eta`?(e.estimated_delivery_date||`9999`).localeCompare(t.estimated_delivery_date||`9999`):h===`oldest`?String(e.created_at).localeCompare(String(t.created_at)):String(t.created_at).localeCompare(String(e.created_at))}),[t,a,s,l,d,p,h]);return(0,W.jsxs)(`main`,{className:`admin-queue-page`,children:[(0,W.jsxs)(`header`,{className:`admin-queue-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`admin-queue-kicker`,children:`Admin / Order management`}),(0,W.jsx)(`h1`,{children:`Customer Orders`}),(0,W.jsx)(`p`,{children:`One row per order. Prioritize overdue and upcoming deliveries, then open an order to manage fulfillment.`})]}),(0,W.jsx)(`button`,{onClick:()=>void y(),className:`admin-queue-refresh`,children:`Refresh orders`})]}),(0,W.jsx)(`section`,{className:`admin-queue-stats`,children:[[`New`,r.new_count],[`In progress`,r.active],[`Delivered`,r.delivered],[`All orders`,r.total]].map(([e,t])=>(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`b`,{children:t}),(0,W.jsx)(`span`,{children:e})]},e))}),(0,W.jsxs)(`section`,{className:`admin-queue-filters`,"aria-label":`Filter orders`,children:[(0,W.jsxs)(`label`,{children:[`Search`,(0,W.jsx)(`input`,{value:a,onChange:e=>o(e.target.value),placeholder:`Order, customer, phone or PIN`})]}),(0,W.jsxs)(`label`,{children:[`Order status`,(0,W.jsxs)(`select`,{value:s,onChange:e=>c(e.target.value),children:[(0,W.jsx)(`option`,{value:`all`,children:`All statuses`}),(0,W.jsx)(`option`,{value:`new`,children:`Unreviewed`}),[`placed`,`confirmed`,`processing`,`packed`,`shipped`,`out_for_delivery`,`delivered`,`cancelled`,`payment_pending`].map(e=>(0,W.jsx)(`option`,{value:e,children:$o(e)},e))]})]}),(0,W.jsxs)(`label`,{children:[`Delivery priority`,(0,W.jsxs)(`select`,{value:l,onChange:e=>u(e.target.value),children:[(0,W.jsx)(`option`,{value:`active`,children:`Active orders`}),(0,W.jsx)(`option`,{value:`all`,children:`All orders`}),(0,W.jsx)(`option`,{value:`overdue`,children:`Overdue deliveries`}),(0,W.jsx)(`option`,{value:`today`,children:`Due today`}),(0,W.jsx)(`option`,{value:`soon`,children:`Due within 2 days`}),(0,W.jsx)(`option`,{value:`unplanned`,children:`Date not set`}),(0,W.jsx)(`option`,{value:`delivered`,children:`Delivered`}),(0,W.jsx)(`option`,{value:`late_delivered`,children:`Delivered late`})]})]}),(0,W.jsxs)(`label`,{children:[`Placed from`,(0,W.jsx)(`input`,{type:`date`,value:d,onChange:e=>f(e.target.value)})]}),(0,W.jsxs)(`label`,{children:[`Placed through`,(0,W.jsx)(`input`,{type:`date`,value:p,onChange:e=>m(e.target.value)})]}),(0,W.jsxs)(`label`,{children:[`Sort`,(0,W.jsxs)(`select`,{value:h,onChange:e=>g(e.target.value),children:[(0,W.jsx)(`option`,{value:`priority`,children:`Urgent first`}),(0,W.jsx)(`option`,{value:`eta`,children:`Earliest delivery`}),(0,W.jsx)(`option`,{value:`newest`,children:`Newest orders`}),(0,W.jsx)(`option`,{value:`oldest`,children:`Oldest orders`})]})]})]}),(0,W.jsxs)(`div`,{className:`admin-queue-filter-end`,children:[(0,W.jsxs)(`span`,{children:[b.length,` matching orders`]}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>{o(``),c(`all`),u(`all`),f(``),m(``),g(`priority`)},children:`Clear filters`})]}),_&&(0,W.jsx)(`p`,{role:`alert`,className:`admin-queue-error`,children:_}),(0,W.jsxs)(`div`,{className:`admin-queue-table-wrap`,children:[(0,W.jsxs)(`table`,{className:`admin-queue-table`,children:[(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{children:`Order`}),(0,W.jsx)(`th`,{children:`Placed`}),(0,W.jsx)(`th`,{children:`Customer`}),(0,W.jsx)(`th`,{children:`Items`}),(0,W.jsx)(`th`,{children:`Total`}),(0,W.jsx)(`th`,{children:`Expected delivery`}),(0,W.jsx)(`th`,{children:`Priority`}),(0,W.jsx)(`th`,{children:`Status`}),(0,W.jsx)(`th`,{})]})}),(0,W.jsx)(`tbody`,{children:b.map(e=>(0,W.jsxs)(`tr`,{className:ss(e)===0?`admin-queue-overdue`:ss(e)===1?`admin-queue-today`:``,children:[(0,W.jsxs)(`td`,{children:[(0,W.jsx)(U,{to:`/admin/orders/${encodeURIComponent(e.id)}`,className:`admin-queue-id`,children:e.order_number||e.id.slice(0,8)}),!e.admin_seen_at&&e.status===`placed`&&(0,W.jsx)(`span`,{className:`admin-queue-new`,children:`New`})]}),(0,W.jsx)(`td`,{children:ns(e.created_at)}),(0,W.jsxs)(`td`,{children:[(0,W.jsx)(`strong`,{children:e.customer_name||`Customer`}),(0,W.jsx)(`small`,{children:e.user_email||``})]}),(0,W.jsx)(`td`,{children:e.item_count||e.items?.length||0}),(0,W.jsx)(`td`,{children:(0,W.jsxs)(`b`,{children:[`₹`,Number(e.total||0).toLocaleString(`en-IN`)]})}),(0,W.jsx)(`td`,{children:ns(e.estimated_delivery_date)}),(0,W.jsx)(`td`,{children:(0,W.jsx)(`span`,{className:`admin-queue-due ${ss(e)===0?`overdue`:ss(e)===1?`today`:``}`,children:is(e.estimated_delivery_date,e.status)})}),(0,W.jsx)(`td`,{children:$o(e.status)}),(0,W.jsx)(`td`,{children:(0,W.jsx)(U,{className:`admin-queue-open`,to:`/admin/orders/${encodeURIComponent(e.id)}`,children:`View details`})})]},e.id))})]}),!b.length&&(0,W.jsx)(`p`,{className:`admin-queue-empty`,children:`No orders match these filters.`})]})]})}var ls=[`open`,`in_progress`,`waiting_customer`,`resolved`,`closed`],us=[`new`,`in_progress`,`contacted`,`closed`],ds=e=>e.replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase()),fs=e=>e?new Date(e).toLocaleString(`en-IN`,{timeZone:`Asia/Kolkata`,dateStyle:`medium`,timeStyle:`short`}):`—`,ps=``.replace(/\/$/,``);function ms({kind:e}){let t=V(),[n,r]=(0,x.useState)(null),[i,a]=(0,x.useState)(``),[o,s]=(0,x.useState)(``),[c,l]=(0,x.useState)(``),[u,d]=(0,x.useState)(``),[f,p]=(0,x.useState)(``),[m,h]=(0,x.useState)(``),[g,_]=(0,x.useState)(``),[v,y]=(0,x.useState)(``),[b,S]=(0,x.useState)(``),[C,w]=(0,x.useState)(``),[T,E]=(0,x.useState)(!1),D=async()=>{let n=await fetch(`${ps}/react/api/complaint-management/dashboard`,{credentials:`include`,cache:`no-store`}),i=await n.json();if(n.status===401||n.status===403){t(`/react/login?next=/admin/${e}`,{replace:!0});return}if(!n.ok||!i.success)throw Error(i.message||`Unable to load customer support records.`);r(i)};(0,x.useEffect)(()=>{let e=!0;D().catch(t=>{e&&p(String(t.message||t))});let t=window.setInterval(()=>void D().catch(()=>{}),3e4);return()=>{e=!1,window.clearInterval(t)}},[e]);let O=(0,x.useMemo)(()=>(e===`complaints`?n?.tickets||[]:n?.contacts||[]).filter(e=>{let t=JSON.stringify(e).toLowerCase();return(!c||t.includes(c.trim().toLowerCase()))&&(!u||e.status===u)}),[n,e,c,u]),k=O.find(e=>e.id===o),A=t=>{if(o===t.id){s(``);return}s(t.id),_(t.status),y(``),S(e===`enquiries`&&t.handler_note||``),w(``),E(!1),p(``),h(``)},j=async t=>{if(t.preventDefault(),!k||i)return;a(k.id),p(``),h(``);let r=e===`complaints`?`/react/api/complaint-management/tickets/${encodeURIComponent(k.id)}/update`:`/react/api/complaint-management/contacts/${encodeURIComponent(k.id)}/update`,o=e===`complaints`?{status:g,public_message:v,internal_note:b,resolution:C,requester_contacted:T,csrf_token:n?.csrf_token}:{status:g,handler_note:b,csrf_token:n?.csrf_token};try{let t=await fetch(`${ps}${r}`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`,"X-CSRF-Token":n?.csrf_token||``},body:JSON.stringify(o)}),i=await t.json();if(!t.ok||!i.success)throw Error(i.message||`Unable to save action`);h(`${e===`complaints`?`Complaint`:`Enquiry`} updated successfully.`),await D()}catch(e){p(e instanceof Error?e.message:`Unable to update record`)}finally{a(``)}},M=e===`complaints`?n?.ticket_statuses||ls:n?.contact_statuses||us;return(0,W.jsxs)(`main`,{className:`asc-react`,children:[(0,W.jsxs)(`header`,{className:`asc-react-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`asc-react-eyebrow`,children:`ADMIN • CUSTOMER SUPPORT`}),(0,W.jsx)(`h1`,{children:e===`complaints`?`Complaint Management`:`Contact Enquiries`}),(0,W.jsx)(`p`,{children:`All customer cases are managed directly by the store administrator.`})]}),(0,W.jsxs)(`div`,{className:`asc-react-links`,children:[(0,W.jsx)(U,{to:`/admin`,children:`Dashboard`}),(0,W.jsxs)(U,{to:`/admin/complaints`,className:e===`complaints`?`active`:``,children:[`Complaints `,(0,W.jsx)(`b`,{children:n?.summary?.open_tickets||0})]}),(0,W.jsxs)(U,{to:`/admin/enquiries`,className:e===`enquiries`?`active`:``,children:[`Enquiries `,(0,W.jsx)(`b`,{children:n?.summary?.new_contacts||0})]})]})]}),(0,W.jsxs)(`section`,{className:`asc-react-toolbar`,children:[(0,W.jsx)(`input`,{"aria-label":`Search support cases`,placeholder:`Search customer, order, email, subject or reference`,value:c,onChange:e=>l(e.target.value)}),(0,W.jsxs)(`select`,{"aria-label":`Filter by status`,value:u,onChange:e=>d(e.target.value),children:[(0,W.jsx)(`option`,{value:``,children:`All statuses`}),M.map(e=>(0,W.jsx)(`option`,{value:e,children:ds(e)},e))]}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>void D().catch(e=>p(String(e.message||e))),children:`Refresh`}),(0,W.jsxs)(`span`,{children:[O.length,` records`]})]}),f&&(0,W.jsx)(`p`,{role:`alert`,className:`asc-react-error`,children:f}),m&&(0,W.jsx)(`p`,{role:`status`,className:`asc-react-success`,children:m}),(0,W.jsx)(`section`,{className:`asc-react-panel`,children:(0,W.jsxs)(`div`,{className:`asc-react-table-scroll`,children:[(0,W.jsxs)(`table`,{children:[(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{children:`Reference`}),(0,W.jsx)(`th`,{children:`Customer`}),(0,W.jsx)(`th`,{children:`Subject / Order`}),(0,W.jsx)(`th`,{children:`Received`}),(0,W.jsx)(`th`,{children:`Status`}),(0,W.jsx)(`th`,{children:`Manage`})]})}),(0,W.jsx)(`tbody`,{children:O.map(t=>{let n=e===`complaints`?t:null,r=e===`enquiries`?t:null;return(0,W.jsxs)(`tr`,{className:o===t.id?`selected`:``,children:[(0,W.jsx)(`td`,{children:(0,W.jsx)(`strong`,{children:n?.ticket_number||r?.contact_number||t.id.slice(0,8)})}),(0,W.jsxs)(`td`,{children:[(0,W.jsx)(`strong`,{children:n?.requester_name||n?.customer_name||r?.full_name||`Customer`}),(0,W.jsx)(`small`,{children:n?.requester_email||n?.customer_email||r?.email||``})]}),(0,W.jsxs)(`td`,{children:[n?.subject||r?.subject,(0,W.jsx)(`small`,{children:n?.order_number||``})]}),(0,W.jsx)(`td`,{children:fs(t.created_at)}),(0,W.jsx)(`td`,{children:(0,W.jsx)(`span`,{className:`asc-react-chip`,children:ds(t.status)})}),(0,W.jsx)(`td`,{children:(0,W.jsx)(`button`,{type:`button`,onClick:()=>A(t),children:o===t.id?`Close`:`Review / Act`})})]},t.id)})})]}),O.length===0&&(0,W.jsx)(`p`,{className:`asc-react-empty`,children:n?`No matching submissions yet.`:`Loading support records…`})]})}),k&&(0,W.jsxs)(`section`,{className:`asc-react-detail`,"aria-label":`Selected support case details`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{children:e===`complaints`?`Complaint details`:`Contact enquiry details`}),(0,W.jsx)(`p`,{className:`asc-react-description`,children:k.description||k.message||`No message`}),e===`complaints`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Order:`}),` `,k.order_number||`—`]}),(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Product:`}),` `,k.item_name||`—`]}),(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Priority:`}),` `,ds(k.priority||`normal`)]}),(0,W.jsx)(`h3`,{children:`Action history`}),(k.updates||[]).map(e=>(0,W.jsxs)(`article`,{className:`asc-react-history`,children:[(0,W.jsx)(`strong`,{children:ds(e.status||`updated`)}),` · `,fs(e.created_at),(0,W.jsx)(`p`,{children:e.public_message||e.internal_note||`Status updated`})]},e.id))]}),e===`enquiries`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Email:`}),` `,k.email||`—`,` `,k.email_verified?`✓ Verified`:``]}),(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Phone:`}),` `,k.phone||`—`]}),(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Previous note:`}),` `,k.handler_note||`—`]})]})]}),(0,W.jsxs)(`form`,{onSubmit:e=>void j(e),children:[(0,W.jsx)(`h3`,{children:`Admin action`}),(0,W.jsxs)(`label`,{children:[`Status`,(0,W.jsx)(`select`,{value:g,onChange:e=>_(e.target.value),children:M.map(e=>(0,W.jsx)(`option`,{value:e,children:ds(e)},e))})]}),e===`complaints`&&(0,W.jsxs)(`label`,{children:[`Public update to customer`,(0,W.jsx)(`textarea`,{rows:3,value:v,onChange:e=>y(e.target.value),placeholder:`Information the customer can see in their ticket history`})]}),(0,W.jsxs)(`label`,{children:[e===`complaints`?`Internal action / note`:`Action taken / follow-up note`,(0,W.jsx)(`textarea`,{rows:3,value:b,onChange:e=>S(e.target.value),placeholder:`Record investigation, response, or follow-up`})]}),e===`complaints`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`label`,{children:[`Resolution`,(0,W.jsx)(`textarea`,{rows:2,value:C,onChange:e=>w(e.target.value)})]}),(0,W.jsxs)(`label`,{className:`asc-react-checkbox`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:T,onChange:e=>E(e.target.checked)}),` Customer contacted`]})]}),(0,W.jsx)(`button`,{type:`submit`,disabled:!!i||!n?.csrf_token,children:i?`Saving…`:`Save Status & Action`})]})]})]})}var hs=[`requested`,`bank_details_requested`,`bank_details_received`,`approved`,`processing`,`sent`,`completed`,`closed`,`failed`],gs=e=>e.replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase());function _s({id:e,csrf:t,refund:n,total:r,paid:i,cancelled:a,onUpdate:o}){let[s,c]=(0,x.useState)(`requested`),[l,u]=(0,x.useState)(`original_payment_method`),[d,f]=(0,x.useState)(``),[p,m]=(0,x.useState)(``),[h,g]=(0,x.useState)(``),[_,v]=(0,x.useState)(!1),[y,b]=(0,x.useState)(!1),[S,C]=(0,x.useState)(``),[w,T]=(0,x.useState)(null);if((0,x.useEffect)(()=>{c(n?.status||`requested`),u(n?.method||`original_payment_method`),f(n?.reference||``),g(n?.estimated_by||``)},[n?.status,n?.method,n?.reference,n?.estimated_by]),!i||!(a||n?.status))return null;let E=async(n,r)=>{let i=await fetch(`/react/api/admin/orders/${encodeURIComponent(e)}${n}`,{method:`POST`,credentials:`include`,cache:`no-store`,headers:{"Content-Type":`application/json`,"X-CSRF-Token":t},body:JSON.stringify({...r,csrf_token:t})}),a=await i.json();if(!i.ok||a.success===!1)throw Error(a.message||`Request failed`);return a},D=async()=>{b(!0),C(``);try{let e=await E(`/refund`,{status:s,method:l,reference:d,note:p,estimated_by:h||n?.estimated_by||``,settlement_confirmed:_?`true`:`false`});v(!1),C(`Saved. Customer email: ${e.notification===`sent`?`sent`:e.notification||`not confirmed`}.`),await o()}catch(e){C(e instanceof Error?e.message:`Unable to save`)}finally{b(!1)}},O=async()=>{b(!0),T(null);try{let e=await E(`/refund/bank-details/reveal`,{});T(e.bank)}catch(e){C(e instanceof Error?e.message:`Unable to reveal`)}finally{b(!1)}};return(0,W.jsxs)(`section`,{className:`rudra-refund-panel`,children:[(0,W.jsx)(`h2`,{children:`Refund management`}),(0,W.jsxs)(`p`,{children:[`Amount: `,(0,W.jsxs)(`strong`,{children:[`₹`,Number(n?.amount??r).toLocaleString(`en-IN`,{minimumFractionDigits:2})]})]}),(0,W.jsxs)(`p`,{children:[`Current: `,gs(n?.status||`requested`),`. Expected refund initiation by: `,n?.estimated_by||`7 business days (excluding weekends; bank holidays may extend this)`]}),(0,W.jsx)(`p`,{children:`Set the expected refund date at any pending stage; mark Sent with a verified reference, Completed after confirming settlement, then Closed. No automatic payout happens.`}),(0,W.jsx)(`p`,{children:`Original payment method refunds should be completed in your payment gateway. This screen records status, not money transfers.`}),(0,W.jsxs)(`label`,{children:[`Refund method`,(0,W.jsxs)(`select`,{value:l,onChange:e=>u(e.target.value),children:[(0,W.jsx)(`option`,{value:`original_payment_method`,children:`Original payment method (preferred)`}),(0,W.jsx)(`option`,{value:`bank_transfer`,children:`Manual bank transfer`})]})]}),(0,W.jsxs)(`label`,{children:[`Status`,(0,W.jsx)(`select`,{value:s,onChange:e=>c(e.target.value),children:hs.map(e=>(0,W.jsx)(`option`,{value:e,children:gs(e)},e))})]}),(0,W.jsxs)(`label`,{children:[`Expected refund initiation date`,(0,W.jsx)(`input`,{type:`date`,value:h||n?.estimated_by||``,onChange:e=>g(e.target.value)})]}),s===`completed`&&(0,W.jsxs)(`label`,{className:`rudra-cancel-check`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:_,onChange:e=>v(e.target.checked)}),` I have verified the refund is successfully credited or settled in the bank/payment gateway`]}),s===`closed`&&(0,W.jsx)(`p`,{children:`Closure is allowed only after the refund has been marked completed with verified settlement.`}),(0,W.jsxs)(`label`,{children:[`Refund ID / bank UTR`,(0,W.jsx)(`input`,{value:d,maxLength:120,placeholder:`Required for Sent / Completed`,onChange:e=>f(e.target.value)})]}),(0,W.jsxs)(`label`,{children:[`Customer-facing update`,(0,W.jsx)(`textarea`,{value:p,maxLength:500,rows:3,onChange:e=>m(e.target.value)})]}),(0,W.jsx)(`button`,{disabled:y||s===`completed`&&!_&&n?.status!==`completed`,type:`button`,onClick:()=>void D(),children:y?`Saving…`:`Save refund update & email customer`}),n?.bank_details_received&&(0,W.jsxs)(`div`,{children:[(0,W.jsxs)(`p`,{children:[`Bank details submitted, ending `,n.bank_account_last4,`. Treat as confidential.`]}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>void O(),disabled:y,children:`Reveal beneficiary details`}),w&&(0,W.jsxs)(`div`,{children:[(0,W.jsxs)(`p`,{children:[`Holder: `,w.holder_name]}),(0,W.jsxs)(`p`,{children:[`Bank: `,w.bank_name]}),(0,W.jsxs)(`p`,{children:[`Account: `,w.account_number]}),(0,W.jsxs)(`p`,{children:[`IFSC: `,w.ifsc]}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>T(null),children:`Hide details`})]})]}),S&&(0,W.jsx)(`p`,{role:`status`,children:S}),n?.history?.length?(0,W.jsx)(`ol`,{children:n.history.map((e,t)=>(0,W.jsxs)(`li`,{children:[gs(e.status),` · `,e.at?.slice(0,10)]},t))}):null]})}var vs={payment_pending:[`cancelled`],placed:[`confirmed`,`processing`,`cancelled`],confirmed:[`processing`,`cancelled`],processing:[`packed`,`cancelled`],packed:[`shipped`,`out_for_delivery`,`cancelled`],shipped:[`out_for_delivery`,`delivered`,`cancelled`],out_for_delivery:[`delivered`,`cancelled`],delivered:[`cancelled`]},ys=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{minimumFractionDigits:2,maximumFractionDigits:2})}`;function bs(){let{orderId:e=``}=lt(),t=V(),[n,r]=(0,x.useState)(null),[i,a]=(0,x.useState)(``),[o,s]=(0,x.useState)(``),[c,l]=(0,x.useState)(``),[u,d]=(0,x.useState)(``),[f,p]=(0,x.useState)(``),[m,h]=(0,x.useState)(!1),[g,_]=(0,x.useState)(`original_payment_method`),[v,y]=(0,x.useState)(!1),[b,S]=(0,x.useState)(``),[C,w]=(0,x.useState)(!1),[T,E]=(0,x.useState)(!1),D=(0,x.useCallback)(async()=>{if(e)try{let t=await _a(e);r(t.order),a(t.csrf_token),l(e=>e||t.order.estimated_delivery_date||``),p(``)}catch(n){let r=n instanceof Error?n.message:`Could not load order`;/login|authenticat|unauthori/i.test(r)?t(`/react/login?next=${encodeURIComponent(`/admin/orders/${e}`)}`,{replace:!0}):p(r)}},[e,t]);(0,x.useEffect)(()=>{D();let e=window.setInterval(()=>void D(),3e4);return()=>window.clearInterval(e)},[D]);let O=o===`cancelled`,k=n?.payment_status===`paid`,A=n?.status===`shipped`||n?.status===`out_for_delivery`,j=n?.status===`delivered`,M=async()=>{if(!(!n||!o||m)){if(O){if(!u.trim())return p(`Enter a reason for cancellation.`);if(A&&!C)return p(`Confirm shipment recall or delivery interception.`);if(j&&!T)return p(`Confirm the delivered products have been physically returned.`);if(!window.confirm(`Cancel this order? The customer will be notified. Paid orders start refund tracking; money is not transferred automatically.`))return}h(!0),p(``);try{await ba(n.id,o,i,u,O?``:c,O?{cancel_refund_method:g,request_bank_details:!!(k&&g===`bank_transfer`&&v),refund_estimated_by:b,shipment_recall_confirmed:!!(A&&C),return_received_confirmed:!!(j&&T)}:{}),s(``),d(``),S(``),y(!1),w(!1),E(!1),await D()}catch(e){p(e instanceof Error?e.message:`Failed to update order`)}finally{h(!1)}}},N=n?.delivery_address||{},P=[N.recipient_name,N.address_line1,N.address_line2,N.landmark,N.city,N.state,N.postal_code].filter(Boolean).join(`, `),ee=N.latitude&&N.longitude?`${N.latitude},${N.longitude}`:``;return(0,W.jsxs)(`main`,{className:`admin-queue-page`,children:[(0,W.jsx)(U,{to:`/admin/orders`,className:`admin-detail-back`,children:`← Back to all orders`}),f&&(0,W.jsx)(`p`,{role:`alert`,className:`admin-queue-error`,children:f}),n?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`header`,{className:`admin-queue-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`admin-queue-kicker`,children:`Admin / Order details`}),(0,W.jsx)(`h1`,{children:n.order_number||n.id}),(0,W.jsxs)(`p`,{children:[`Placed `,ns(n.created_at),` · `,n.item_count||n.items?.length||0,` items · `,$o(n.status)]})]}),(0,W.jsx)(`span`,{className:`admin-queue-due`,children:is(n.estimated_delivery_date,n.status)})]}),(0,W.jsxs)(`section`,{className:`admin-detail-layout`,children:[(0,W.jsxs)(`div`,{className:`admin-detail-main`,children:[(0,W.jsxs)(`section`,{className:`admin-detail-card`,children:[(0,W.jsx)(`h2`,{children:`Purchased items`}),n.items?.map((e,t)=>(0,W.jsxs)(`div`,{className:`admin-detail-item`,children:[(0,W.jsxs)(`div`,{className:`admin-detail-product-info`,children:[e.image_url&&(0,W.jsx)(`img`,{className:`admin-detail-product-thumb`,src:e.image_url,alt:e.name||`Product`,loading:`lazy`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`b`,{children:e.name||`Product`}),(0,W.jsxs)(`small`,{children:[`Quantity `,e.quantity||1,e.sku?` · SKU ${e.sku}`:``,e.size?` · ${e.size}`:``,e.unit_label?` · ${e.unit_label}`:``,e.delivery_days?` · ${e.delivery_days} day(s) lead time`:``]})]})]}),(0,W.jsx)(`strong`,{children:ys(e.subtotal)})]},`${e.name}-${t}`)),(0,W.jsxs)(`div`,{className:`admin-detail-breakdown`,children:[(0,W.jsxs)(`div`,{children:[`Items subtotal `,(0,W.jsx)(`b`,{children:ys(n.subtotal??n.total)})]}),!!n.discount&&(0,W.jsxs)(`div`,{children:[`Discount `,(0,W.jsxs)(`b`,{children:[`− `,ys(n.discount)]})]}),n.coupon_code&&(0,W.jsxs)(`div`,{children:[`Coupon `,(0,W.jsx)(`b`,{children:n.coupon_code})]}),(0,W.jsxs)(`div`,{children:[`Delivery fee `,(0,W.jsx)(`b`,{children:ys(n.delivery_fee)})]})]}),(0,W.jsxs)(`div`,{className:`admin-detail-total`,children:[`Order total `,(0,W.jsx)(`strong`,{children:ys(n.total)})]})]}),(0,W.jsxs)(`section`,{className:`admin-detail-card`,children:[(0,W.jsx)(`h2`,{children:`Customer and delivery address`}),(0,W.jsx)(`p`,{children:(0,W.jsx)(`b`,{children:n.customer_name||`Customer`})}),(0,W.jsx)(`p`,{children:n.user_email||``}),(0,W.jsx)(`p`,{children:P||`Address unavailable`}),N.phone&&(0,W.jsxs)(`a`,{href:`tel:${N.phone}`,children:[`Call `,N.phone]}),ee&&(0,W.jsx)(`p`,{children:(0,W.jsx)(`a`,{href:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ee)}`,target:`_blank`,rel:`noopener noreferrer`,children:`Open delivery location in Maps`})}),(0,W.jsx)(`h3`,{children:`Payment`}),(0,W.jsxs)(`p`,{children:[$o(n.payment_method),` · `,$o(n.payment_status)]})]}),(0,W.jsxs)(`section`,{className:`admin-detail-card`,children:[(0,W.jsx)(`h2`,{children:`Delivery tracking history`}),(n.status_history||[]).length?(0,W.jsx)(`ol`,{className:`admin-detail-history`,children:(n.status_history||[]).map((e,t)=>(0,W.jsxs)(`li`,{children:[(0,W.jsx)(`b`,{children:$o(e.status)}),(0,W.jsx)(`span`,{children:ns(e.at)}),e.note&&(0,W.jsx)(`p`,{children:e.note})]},t))}):(0,W.jsx)(`p`,{children:`Order placed. Further updates appear after the admin changes the status.`})]})]}),(0,W.jsxs)(`aside`,{className:`admin-detail-card admin-detail-sidebar`,children:[(0,W.jsx)(`h2`,{children:`Admin fulfilment`}),(0,W.jsx)(`p`,{children:(0,W.jsx)(`a`,{className:`admin-queue-refresh`,href:`/react/api/admin/orders/${encodeURIComponent(n.id)}/invoice`,children:`⬇ Download Invoice PDF`})}),(0,W.jsxs)(`p`,{children:[`Current status: `,(0,W.jsx)(`b`,{children:$o(n.status)})]}),(0,W.jsxs)(`p`,{children:[`Expected delivery: `,(0,W.jsx)(`b`,{children:ns(n.estimated_delivery_date)})]}),(0,W.jsx)(`p`,{className:`admin-detail-helper`,children:`Delivery estimates and status updates appear in the customer's order tracking.`}),!n.admin_seen_at&&(0,W.jsx)(`button`,{className:`admin-queue-refresh`,disabled:m,onClick:async()=>{h(!0);try{await ya(n.id,i),await D()}catch(e){p(e instanceof Error?e.message:`Unable to mark reviewed`)}finally{h(!1)}},children:`Mark as reviewed`}),!!vs[n.status]?.length&&(0,W.jsxs)(`div`,{className:`admin-detail-controls`,children:[(0,W.jsxs)(`label`,{children:[`Next delivery status`,(0,W.jsxs)(`select`,{value:o,onChange:e=>{s(e.target.value),p(``)},children:[(0,W.jsx)(`option`,{value:``,children:`Select next status`}),vs[n.status].map(e=>(0,W.jsx)(`option`,{value:e,children:e===`cancelled`?`Cancel Order`:$o(e)},e))]})]}),O?(0,W.jsxs)(`div`,{className:`rudra-cancel-form rudra-cancel-inline`,children:[(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`b`,{children:`Cancellation & refund`}),` — This action notifies the customer and cannot be undone.`]}),(0,W.jsxs)(`label`,{children:[`Cancellation reason (required)`,(0,W.jsx)(`textarea`,{rows:3,maxLength:500,required:!0,value:u,onChange:e=>d(e.target.value),placeholder:`Reason shown to the customer`})]}),k&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`label`,{children:[`Refund method`,(0,W.jsxs)(`select`,{value:g,onChange:e=>{_(e.target.value),y(!1)},children:[(0,W.jsx)(`option`,{value:`original_payment_method`,children:`Original payment method`}),(0,W.jsx)(`option`,{value:`bank_transfer`,children:`Manual bank transfer`})]})]}),g===`bank_transfer`&&(0,W.jsxs)(`label`,{className:`rudra-cancel-check`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:v,onChange:e=>y(e.target.checked)}),` Ask customer for bank details securely`]}),(0,W.jsxs)(`label`,{children:[`Expected refund initiation by (optional)`,(0,W.jsx)(`input`,{type:`date`,min:ts(),value:b,onChange:e=>S(e.target.value)})]}),(0,W.jsx)(`p`,{className:`admin-detail-helper`,children:`Default target: seven business days. This does not automatically send funds.`})]}),A&&(0,W.jsxs)(`label`,{className:`rudra-cancel-check`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:C,onChange:e=>w(e.target.checked)}),` Shipment has been recalled or delivery intercepted`]}),j&&(0,W.jsxs)(`label`,{className:`rudra-cancel-check`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:T,onChange:e=>E(e.target.checked)}),` Returned goods have physically been received and checked`]})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`label`,{children:[`Expected delivery date`,(0,W.jsx)(`input`,{type:`date`,value:c,onChange:e=>l(e.target.value)})]}),(0,W.jsxs)(`label`,{children:[`Update note (optional)`,(0,W.jsx)(`textarea`,{rows:3,maxLength:500,placeholder:`Packed and ready for dispatch…`,value:u,onChange:e=>d(e.target.value)})]})]}),(0,W.jsx)(`button`,{className:O?`rudra-cancel-confirm`:`admin-queue-save`,disabled:m||!o||O&&(!u.trim()||A&&!C||j&&!T),onClick:()=>void M(),children:m?`Saving…`:O?`Confirm cancellation & notify customer`:`Update order status`})]}),n.status===`delivered`&&(0,W.jsxs)(`p`,{children:[`Delivered `,ns(n.delivered_at)]}),(0,W.jsx)(_s,{id:n.id,csrf:i,refund:n.refund,total:n.total,paid:n.payment_status===`paid`,cancelled:n.status===`cancelled`,onUpdate:D})]})]})]}):(0,W.jsx)(`p`,{children:`Loading order details…`})]})}var xs=``.replace(/\/$/,``),Ss={id:``,code:``,description:``,applicable_to:`all`,product_ids:[],discount_type:`percentage`,discount_value:10,minimum_order_amount:0,maximum_discount_amount:0,usage_limit:0,per_user_limit:0,valid_from:``,valid_until:``,is_active:!0};async function Cs(e,t={}){let n=await fetch(`${xs}${e}`,{credentials:`include`,cache:`no-store`,...t}),r=await n.json();if(!n.ok||r.success===!1)throw Error(r.message||`Operation failed`);return r}function ws(){let e=B(),[t,n]=(0,x.useState)(e.search.includes(`tab=coupons`)||e.pathname.includes(`coupons`)?`coupons`:`sales`),[r,i]=(0,x.useState)([]),[a,o]=(0,x.useState)([]),[s,c]=(0,x.useState)(``),[l,u]=(0,x.useState)(``),[d,f]=(0,x.useState)(``),[p,m]=(0,x.useState)(!1),[h,g]=(0,x.useState)(`products`),[_,v]=(0,x.useState)(``),[y,b]=(0,x.useState)([]),[S,C]=(0,x.useState)({sale_type:`percentage`,sale_value:`10`,sale_start:``,sale_end:``}),[w,T]=(0,x.useState)({...Ss}),E=(0,x.useCallback)(async()=>{try{let e=await Cs(`/react/api/admin/merchandising`);i(e.categories),o(e.coupons),c(e.csrf_token),u(``)}catch(e){u(e instanceof Error?e.message:`Cannot load offers`)}},[]);(0,x.useEffect)(()=>{E()},[E]),(0,x.useEffect)(()=>n(e.search.includes(`tab=coupons`)||e.pathname.includes(`coupons`)?`coupons`:`sales`),[e.pathname]);let D=r.flatMap(e=>e.items.map(t=>({...t,category:e.name}))),O=async(e,t)=>Cs(e,{method:`POST`,headers:{"Content-Type":`application/json`,"X-CSRF-Token":s},body:JSON.stringify({...t,csrf_token:s})}),k=async e=>{e.preventDefault(),m(!0),u(``);try{let e=await O(`/react/api/admin/merchandising/sales`,{...S,scope:h,category_id:_,product_ids:y});f(e.message),await E()}catch(e){u(e instanceof Error?e.message:`Could not save sale`)}finally{m(!1)}},A=async e=>{e.preventDefault(),m(!0),u(``);try{await O(`/react/api/admin/merchandising/coupons`,w),f(`Coupon saved successfully`),T({...Ss}),await E()}catch(e){u(e instanceof Error?e.message:`Could not save coupon`)}finally{m(!1)}},j=async(e,t)=>{if(!(t===`delete`&&!window.confirm(`Delete coupon ${e.code}?`))){m(!0);try{await O(`/react/api/admin/merchandising/coupons/${encodeURIComponent(e.id)}/${t}`,{}),f(`Coupon ${t} successful`),await E()}catch(e){u(e instanceof Error?e.message:`Could not update coupon`)}finally{m(!1)}}},M=(e,t,n)=>{n===`sale`?b(n=>t?[...n.filter(t=>t!==e),e]:n.filter(t=>t!==e)):T(n=>({...n,product_ids:t?[...n.product_ids.filter(t=>t!==e),e]:n.product_ids.filter(t=>t!==e)}))},N=(e,t)=>(0,W.jsx)(`div`,{className:`offer-picks`,children:r.map(n=>(0,W.jsxs)(`details`,{open:n.items.some(t=>e.includes(t.id)),children:[(0,W.jsxs)(`summary`,{children:[n.name,` (`,n.items.length,`)`]}),n.items.map(n=>(0,W.jsxs)(`label`,{children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:e.includes(n.id),onChange:e=>M(n.id,e.target.checked,t)}),n.name]},n.id))]},n.id))});return(0,W.jsxs)(`main`,{className:`offer-admin`,children:[(0,W.jsxs)(`header`,{className:`offer-top`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`small`,{children:`RUDRAAMSHIKA · ADMIN`}),(0,W.jsx)(`h1`,{children:`Offers & Coupons`}),(0,W.jsx)(`p`,{children:`Manage sale prices and coupon codes for individual products, whole categories, or the entire store.`})]}),(0,W.jsx)(U,{to:`/admin`,children:`← Dashboard`})]}),(0,W.jsxs)(`div`,{className:`offer-tabs`,children:[(0,W.jsx)(`button`,{className:t===`sales`?`active`:``,onClick:()=>n(`sales`),children:`Product & Category Sales`}),(0,W.jsx)(`button`,{className:t===`coupons`?`active`:``,onClick:()=>n(`coupons`),children:`Coupon Management`})]}),l&&(0,W.jsx)(`p`,{role:`alert`,className:`offer-error`,children:l}),d&&(0,W.jsx)(`p`,{role:`status`,className:`offer-success`,children:d}),t===`sales`?(0,W.jsxs)(`form`,{className:`offer-card`,onSubmit:k,children:[(0,W.jsx)(`h2`,{children:`Create or update sale pricing`}),(0,W.jsx)(`p`,{children:`Sale prices update catalogue and checkout together. Select a scope and apply a percentage or fixed-amount markdown. Choose No sale to remove previous discounts.`}),(0,W.jsxs)(`div`,{className:`offer-fields`,children:[(0,W.jsxs)(`label`,{children:[`Apply sale to`,(0,W.jsxs)(`select`,{value:h,onChange:e=>g(e.target.value),children:[(0,W.jsx)(`option`,{value:`products`,children:`Specific products`}),(0,W.jsx)(`option`,{value:`category`,children:`A category`}),(0,W.jsx)(`option`,{value:`all`,children:`All products`})]})]}),h===`category`&&(0,W.jsxs)(`label`,{children:[`Category`,(0,W.jsxs)(`select`,{required:!0,value:_,onChange:e=>v(e.target.value),children:[(0,W.jsx)(`option`,{value:``,children:`Select category`}),r.map(e=>(0,W.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),(0,W.jsxs)(`label`,{children:[`Discount type`,(0,W.jsxs)(`select`,{value:S.sale_type,onChange:e=>C(t=>({...t,sale_type:e.target.value})),children:[(0,W.jsx)(`option`,{value:`none`,children:`No sale (remove)`}),(0,W.jsx)(`option`,{value:`percentage`,children:`Percentage off`}),(0,W.jsx)(`option`,{value:`fixed`,children:`Fixed amount off`})]})]}),(0,W.jsxs)(`label`,{children:[`Discount value`,(0,W.jsx)(`input`,{type:`number`,min:`0`,max:S.sale_type===`percentage`?100:void 0,step:`0.01`,disabled:S.sale_type===`none`,value:S.sale_value,onChange:e=>C(t=>({...t,sale_value:e.target.value}))})]}),(0,W.jsxs)(`label`,{children:[`Starts (optional)`,(0,W.jsx)(`input`,{type:`datetime-local`,value:S.sale_start,onChange:e=>C(t=>({...t,sale_start:e.target.value}))})]}),(0,W.jsxs)(`label`,{children:[`Ends (optional)`,(0,W.jsx)(`input`,{type:`datetime-local`,value:S.sale_end,onChange:e=>C(t=>({...t,sale_end:e.target.value}))})]})]}),h===`products`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`h3`,{children:[`Choose products (`,y.length,` selected)`]}),N(y,`sale`)]}),h===`all`&&(0,W.jsxs)(`p`,{className:`offer-warning`,children:[`This changes sale pricing for all `,D.length,` products, including existing active sales.`]}),(0,W.jsx)(`button`,{className:`offer-save`,disabled:p||!D.length||h===`products`&&!y.length,type:`submit`,children:p?`Saving…`:`Apply sale changes`})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`form`,{className:`offer-card`,onSubmit:A,children:[(0,W.jsx)(`h2`,{children:w.id?`Edit ${w.code}`:`Create coupon`}),(0,W.jsxs)(`div`,{className:`offer-fields`,children:[(0,W.jsxs)(`label`,{children:[`Coupon code`,(0,W.jsx)(`input`,{value:w.code,required:!0,maxLength:40,placeholder:`WELCOME10`,onChange:e=>T(t=>({...t,code:e.target.value.toUpperCase()}))})]}),(0,W.jsxs)(`label`,{children:[`Discount type`,(0,W.jsxs)(`select`,{value:w.discount_type,onChange:e=>T(t=>({...t,discount_type:e.target.value})),children:[(0,W.jsx)(`option`,{value:`percentage`,children:`Percentage`}),(0,W.jsx)(`option`,{value:`fixed`,children:`Fixed ₹ amount`})]})]}),(0,W.jsxs)(`label`,{children:[`Discount value`,(0,W.jsx)(`input`,{type:`number`,min:`0.01`,max:w.discount_type===`percentage`?100:void 0,step:`0.01`,required:!0,value:w.discount_value,onChange:e=>T(t=>({...t,discount_value:Number(e.target.value)}))})]}),(0,W.jsxs)(`label`,{children:[`Applies to`,(0,W.jsxs)(`select`,{value:w.applicable_to,onChange:e=>T(t=>({...t,applicable_to:e.target.value})),children:[(0,W.jsx)(`option`,{value:`all`,children:`All products`}),(0,W.jsx)(`option`,{value:`products`,children:`Selected products`})]})]}),(0,W.jsxs)(`label`,{children:[`Minimum order ₹`,(0,W.jsx)(`input`,{type:`number`,min:`0`,value:w.minimum_order_amount,onChange:e=>T(t=>({...t,minimum_order_amount:Number(e.target.value)}))})]}),(0,W.jsxs)(`label`,{children:[`Maximum discount ₹ (0 = no cap)`,(0,W.jsx)(`input`,{type:`number`,min:`0`,value:w.maximum_discount_amount,onChange:e=>T(t=>({...t,maximum_discount_amount:Number(e.target.value)}))})]}),(0,W.jsxs)(`label`,{children:[`Usage limit (0 = unlimited)`,(0,W.jsx)(`input`,{type:`number`,min:`0`,value:w.usage_limit,onChange:e=>T(t=>({...t,usage_limit:Number(e.target.value)}))})]}),(0,W.jsxs)(`label`,{children:[`Per user limit`,(0,W.jsx)(`input`,{type:`number`,min:`0`,value:w.per_user_limit,onChange:e=>T(t=>({...t,per_user_limit:Number(e.target.value)}))})]}),(0,W.jsxs)(`label`,{children:[`Starts (optional)`,(0,W.jsx)(`input`,{type:`datetime-local`,value:w.valid_from?.slice(0,16)||``,onChange:e=>T(t=>({...t,valid_from:e.target.value}))})]}),(0,W.jsxs)(`label`,{children:[`Expires (optional)`,(0,W.jsx)(`input`,{type:`datetime-local`,value:w.valid_until?.slice(0,16)||``,onChange:e=>T(t=>({...t,valid_until:e.target.value}))})]}),(0,W.jsxs)(`label`,{className:`offer-wide`,children:[`Description`,(0,W.jsx)(`input`,{value:w.description,onChange:e=>T(t=>({...t,description:e.target.value}))})]}),(0,W.jsxs)(`label`,{className:`offer-check`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:w.is_active,onChange:e=>T(t=>({...t,is_active:e.target.checked}))}),` Coupon active`]})]}),w.applicable_to===`products`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`h3`,{children:[`Eligible products (`,w.product_ids.length,`)`]}),N(w.product_ids,`coupon`)]}),(0,W.jsxs)(`div`,{className:`offer-actions`,children:[(0,W.jsx)(`button`,{className:`offer-save`,disabled:p,type:`submit`,children:p?`Saving…`:w.id?`Save coupon`:`Create coupon`}),w.id&&(0,W.jsx)(`button`,{type:`button`,onClick:()=>T({...Ss}),children:`Cancel edit`})]})]}),(0,W.jsxs)(`section`,{className:`offer-card`,children:[(0,W.jsxs)(`h2`,{children:[`Existing coupons (`,a.length,`)`]}),(0,W.jsx)(`div`,{className:`offer-table-wrap`,children:(0,W.jsxs)(`table`,{children:[(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{children:`Code`}),(0,W.jsx)(`th`,{children:`Discount`}),(0,W.jsx)(`th`,{children:`Scope`}),(0,W.jsx)(`th`,{children:`Status`}),(0,W.jsx)(`th`,{children:`Uses`}),(0,W.jsx)(`th`,{children:`Manage`})]})}),(0,W.jsx)(`tbody`,{children:a.map(e=>(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`td`,{children:(0,W.jsx)(`strong`,{children:e.code})}),(0,W.jsx)(`td`,{children:e.discount_type===`percentage`?`${e.discount_value}%`:`₹${e.discount_value}`}),(0,W.jsx)(`td`,{children:e.applicable_to===`products`?`${e.product_ids?.length||0} products`:`Entire store`}),(0,W.jsx)(`td`,{children:e.is_active?`Active`:`Paused`}),(0,W.jsx)(`td`,{children:e.usage_count||0}),(0,W.jsxs)(`td`,{children:[(0,W.jsx)(`button`,{onClick:()=>{T({...Ss,...e}),window.scrollTo({top:0,behavior:`smooth`})},children:`Edit`}),(0,W.jsx)(`button`,{disabled:p,onClick:()=>void j(e,`toggle`),children:e.is_active?`Pause`:`Enable`}),(0,W.jsx)(`button`,{disabled:p,onClick:()=>void j(e,`delete`),children:`Delete`})]})]},e.id))})]})})]})]})]})}function Ts(){let[e,t]=(0,x.useState)([]),[n,r]=(0,x.useState)(``),[i,a]=(0,x.useState)(``),o=V();(0,x.useEffect)(()=>{let e=!0;return Io({role:`user`}).then(n=>{e&&t((n.accounts||[]).filter(e=>e.role===`user`))}).catch(t=>{e&&(/login|unauthori[sz]ed/i.test(String(t))?o(`/react/login?next=/admin/customers`,{replace:!0}):a(String(t)))}),()=>{e=!1}},[o]);let s=e.filter(e=>`${e.full_name} ${e.email} ${e.phone}`.toLowerCase().includes(n.toLowerCase()));return(0,W.jsxs)(`main`,{className:`ec-react-page`,children:[(0,W.jsxs)(`div`,{className:`ec-react-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`ec-react-eyebrow`,children:`Customer accounts`}),(0,W.jsx)(`h1`,{children:`Customers`}),(0,W.jsx)(`p`,{children:`View and manage customer accounts.`})]}),(0,W.jsx)(U,{className:`ec-react-primary ec-react-secondary`,to:`/admin`,children:`Back to Dashboard`})]}),(0,W.jsxs)(`div`,{className:`ec-react-panel`,children:[(0,W.jsx)(`div`,{className:`ec-react-panel-title`,children:(0,W.jsxs)(`h2`,{children:[`Customer List (`,e.length,`)`]})}),(0,W.jsx)(`div`,{className:`ec-react-filters`,children:(0,W.jsx)(`input`,{value:n,onChange:e=>r(e.target.value),placeholder:`Search by name, email, or mobile`,"aria-label":`Search customers`})}),i&&(0,W.jsx)(`div`,{role:`alert`,className:`ec-react-error`,children:i}),(0,W.jsx)(`div`,{className:`ec-react-table-scroll`,children:(0,W.jsxs)(`table`,{children:[(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{children:`Name`}),(0,W.jsx)(`th`,{children:`Email`}),(0,W.jsx)(`th`,{children:`Phone`}),(0,W.jsx)(`th`,{children:`Account Status`})]})}),(0,W.jsx)(`tbody`,{children:s.map(e=>(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`td`,{children:e.full_name}),(0,W.jsx)(`td`,{children:e.email}),(0,W.jsx)(`td`,{children:e.phone}),(0,W.jsx)(`td`,{children:e.is_blocked?`Blocked`:e.status})]},e.id))})]})})]})]})}var Es={small_fee:0,medium_fee:0,large_fee:0,base_fee:20,free_above:200,discount_above:0,discount_type:`none`,discount_value:0,included_km:5,extra_per_km:0,waive_surcharge_when_free:!1,enabled:!0};function Ds(){let e=V(),[t,n]=(0,x.useState)(Es),[r,i]=(0,x.useState)(``),[a,o]=(0,x.useState)(!1),[s,c]=(0,x.useState)(``),[l,u]=(0,x.useState)(``),d=`/react/api/admin/delivery-pricing`;(0,x.useEffect)(()=>{let t=!0;return fetch(d,{credentials:`include`}).then(async e=>{let t=await e.json();if(!e.ok)throw Error(t.message||`Cannot load settings`);return t}).then(e=>{t&&(n(e.policy),i(e.csrf_token))}).catch(n=>{if(t){let t=String(n.message||n);/auth|login|permission/i.test(t)?e(`/react/login?next=/admin/delivery-pricing`):u(t)}}),()=>{t=!1}},[e]);let f=(e,r,i,a=`0.01`)=>(0,W.jsxs)(`label`,{children:[r,(0,W.jsx)(`input`,{type:`number`,min:`0`,step:a,value:t[e],onChange:t=>n(n=>({...n,[e]:Number(t.target.value)}))}),(0,W.jsx)(`small`,{children:i})]});async function p(e){e.preventDefault(),o(!0),c(``),u(``);try{let e=await fetch(d,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`,"X-CSRF-Token":r},body:JSON.stringify({...t,csrf_token:r})}),i=await e.json();if(!e.ok||i.success===!1)throw Error(i.message||`Could not save settings`);n(i.policy),c(`Delivery pricing saved successfully. New carts will use these rates.`)}catch(e){u(e instanceof Error?e.message:`Could not save delivery charges`)}finally{o(!1)}}return(0,W.jsxs)(`main`,{className:`delivery-pricing-page`,children:[(0,W.jsx)(U,{to:`/admin`,children:`← Admin`}),(0,W.jsx)(`h1`,{children:`Manage delivery charges`}),(0,W.jsx)(`p`,{children:`Set free delivery, reduced delivery fees and optional item-specific surcharges.`}),l&&(0,W.jsx)(`p`,{role:`alert`,className:`dp-error`,children:l}),s&&(0,W.jsx)(`p`,{role:`status`,className:`dp-success`,children:s}),(0,W.jsxs)(`form`,{onSubmit:p,children:[(0,W.jsxs)(`section`,{children:[(0,W.jsx)(`h2`,{children:`Store-wide delivery fee`}),(0,W.jsxs)(`div`,{className:`dp-grid`,children:[f(`base_fee`,`Regular delivery charge (₹)`,`Charged once per order before any discounts.`),f(`free_above`,`Free delivery above order subtotal (₹)`,`Example: 200. Set 0 to disable free delivery.`),f(`discount_above`,`Discount on shipping above subtotal (₹)`,`Intermediate discount threshold. 0 disables it.`),(0,W.jsxs)(`label`,{children:[`Delivery discount type`,(0,W.jsxs)(`select`,{value:t.discount_type,onChange:e=>n(t=>({...t,discount_type:e.target.value})),children:[(0,W.jsx)(`option`,{value:`none`,children:`None`}),(0,W.jsx)(`option`,{value:`fixed`,children:`Fixed amount reduction`}),(0,W.jsx)(`option`,{value:`percentage`,children:`Percentage reduction`})]})]}),f(`discount_value`,`Shipping discount value`,`₹ for fixed, 0–100 for percentage.`)]})]}),(0,W.jsxs)(`section`,{children:[(0,W.jsx)(`h2`,{children:`Distance charges (optional)`}),(0,W.jsxs)(`div`,{className:`dp-grid`,children:[f(`included_km`,`Included distance (km)`,`Distance before the additional charge starts.`,`0.1`),f(`extra_per_km`,`Additional amount per kilometre (₹)`,`Applies per started kilometre; set 0 to disable.`)]})]}),(0,W.jsxs)(`section`,{children:[(0,W.jsx)(`h2`,{children:`Default package-size charges`}),(0,W.jsx)(`p`,{children:`Applied per unit if no individual product surcharge or category override is defined.`}),(0,W.jsxs)(`div`,{className:`dp-grid`,children:[f(`small_fee`,`Small parcel fee (₹)`,`Lightweight items.`),f(`medium_fee`,`Medium parcel fee (₹)`,`Larger boxes.`),f(`large_fee`,`Large parcel fee (₹)`,`Furniture, appliances and bulky products.`)]})]}),(0,W.jsxs)(`section`,{children:[(0,W.jsx)(`h2`,{children:`Large-item surcharges`}),(0,W.jsx)(`p`,{children:`Set each product’s extra fee in Create/Edit Product. The fee is per item quantity.`}),(0,W.jsxs)(`label`,{className:`dp-check`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:t.waive_surcharge_when_free,onChange:e=>n(t=>({...t,waive_surcharge_when_free:e.target.checked}))}),` Waive extra product charges on orders qualifying for free delivery`]}),(0,W.jsxs)(`label`,{className:`dp-check`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:t.enabled,onChange:e=>n(t=>({...t,enabled:e.target.checked}))}),` Enable delivery charges`]})]}),(0,W.jsx)(`button`,{type:`submit`,disabled:a||!r,children:a?`Saving…`:`Save delivery pricing`})]})]})}var Os=``.replace(/\/$/,``);function ks(){let[e,t]=(0,x.useState)([]),[n,r]=(0,x.useState)(``),[i,a]=(0,x.useState)(`pincode`),[o,s]=(0,x.useState)(`allow`),[c,l]=(0,x.useState)(``),[u,d]=(0,x.useState)(``),[f,p]=(0,x.useState)(!1);async function m(e,t){let r=await fetch(`${Os}${e}`,{credentials:`include`,method:t?`POST`:`GET`,headers:{"Content-Type":`application/json`},body:t?JSON.stringify({...t,csrf_token:n}):void 0}),i=await r.json();if(!r.ok||i.success===!1)throw Error(i.message||`Request failed`);return i}(0,x.useEffect)(()=>{let e=!0;return m(`/react/api/admin/service-areas`).then(n=>{e&&(t(n.rules||[]),r(n.csrf_token||``))}).catch(t=>{e&&d(String(t.message||t))}),()=>{e=!1}},[]);async function h(e){e.preventDefault(),p(!0),d(``);try{let e=await m(`/react/api/admin/service-areas`,{kind:i,mode:o,value:c});t(e.rules),l(``)}catch(e){d(e instanceof Error?e.message:`Unable to save rule`)}finally{p(!1)}}async function g(e){p(!0),d(``);try{let n=await m(`/react/api/admin/service-areas/${encodeURIComponent(e)}/delete`,{});t(n.rules)}catch(e){d(e instanceof Error?e.message:`Unable to delete rule`)}finally{p(!1)}}return(0,W.jsxs)(`main`,{className:`service-area-admin`,children:[(0,W.jsx)(U,{className:`area-back-link`,to:`/admin/catalog`,children:`← Back to catalogue`}),(0,W.jsx)(`div`,{className:`area-heading`,children:(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h1`,{children:`Delivery service areas`}),(0,W.jsx)(`p`,{children:`Decide which locations can order by adding an allowed or blocked area/pincode.`})]})}),(0,W.jsxs)(`div`,{className:`area-notice`,children:[(0,W.jsx)(`strong`,{children:`Policy priority:`}),` Block rules always win. Adding one or more allow rules limits delivery to matching areas.`]}),u&&(0,W.jsx)(`p`,{className:`area-alert`,role:`alert`,children:u}),(0,W.jsxs)(`section`,{className:`area-panel`,children:[(0,W.jsx)(`h2`,{children:`Add a delivery rule`}),(0,W.jsxs)(`form`,{className:`area-form`,onSubmit:h,children:[(0,W.jsxs)(`label`,{children:[`Location type`,(0,W.jsxs)(`select`,{value:i,onChange:e=>a(e.target.value),children:[(0,W.jsx)(`option`,{value:`pincode`,children:`Pincode`}),(0,W.jsx)(`option`,{value:`area`,children:`Area / locality`})]})]}),(0,W.jsxs)(`label`,{children:[`Location`,(0,W.jsx)(`input`,{maxLength:140,required:!0,value:c,onChange:e=>l(e.target.value),placeholder:i===`pincode`?`500062`:`ECIL`})]}),(0,W.jsxs)(`label`,{children:[`Delivery policy`,(0,W.jsxs)(`select`,{value:o,onChange:e=>s(e.target.value),children:[(0,W.jsx)(`option`,{value:`allow`,children:`Allow delivery`}),(0,W.jsx)(`option`,{value:`block`,children:`Block delivery`})]})]}),(0,W.jsx)(`button`,{className:`area-button`,type:`submit`,disabled:f||!n,children:`Save rule`})]})]}),(0,W.jsxs)(`section`,{className:`area-panel`,children:[(0,W.jsxs)(`h2`,{children:[`Current rules (`,e.length,`)`]}),(0,W.jsx)(`div`,{className:`area-table-wrap`,children:(0,W.jsxs)(`table`,{className:`area-table`,children:[(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{children:`Type`}),(0,W.jsx)(`th`,{children:`Location`}),(0,W.jsx)(`th`,{children:`Policy`}),(0,W.jsx)(`th`,{children:`Action`})]})}),(0,W.jsx)(`tbody`,{children:e.length?e.map(e=>(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`td`,{children:e.kind===`pincode`?`Pincode`:`Area`}),(0,W.jsx)(`td`,{children:e.value}),(0,W.jsx)(`td`,{children:(0,W.jsx)(`span`,{className:`area-pill ${e.mode}`,children:e.mode})}),(0,W.jsx)(`td`,{children:(0,W.jsx)(`button`,{className:`area-button delete`,type:`button`,disabled:f,onClick:()=>g(e.id),children:`Remove`})})]},e.id)):(0,W.jsx)(`tr`,{children:(0,W.jsx)(`td`,{className:`area-empty`,colSpan:4,children:`No restrictions set. All serviceable areas are currently allowed.`})})})]})})]})]})}function As(e){return`₹${Number(e||0).toFixed(2)}`}function js(){let e=V(),t=B(),[n,r]=(0,x.useState)(null),[i,a]=(0,x.useState)(!0),[o,s]=(0,x.useState)(``),[c,l]=(0,x.useState)(``),[u,d]=(0,x.useState)(`all`),[f,p]=(0,x.useState)(``),[m,h]=(0,x.useState)(``),[g,_]=(0,x.useState)(null),v=(0,x.useCallback)(async()=>{a(!0);try{let e=await Lo();r(e)}catch(n){if(Ko(n)){e(`/react/login?next=${encodeURIComponent(t.pathname)}`,{replace:!0});return}_({type:`danger`,text:n instanceof Error?n.message:`Unable to load the catalogue.`})}finally{a(!1)}},[t.pathname,e]);(0,x.useEffect)(()=>{v()},[v]);async function y(e){if(n?.csrf_token&&window.confirm(`Delete "${e.name}" and every item inside it?`)){s(`category-${e.id}`),_(null);try{let t=await Vo(e.id,n.csrf_token);_({type:`success`,text:t.message||`Category deleted.`}),window.dispatchEvent(new Event(`admin-dashboard-updated`)),await v()}catch(e){if(qo(e)){window.location.reload();return}_({type:`danger`,text:e instanceof Error?e.message:`Unable to delete the category.`})}finally{s(``)}}}async function b(e,t,r){if(n?.csrf_token&&window.confirm(`Delete the product "${r}"?`)){s(`item-${t}`),_(null);try{let r=await Go(e.id,t,n.csrf_token);_({type:`success`,text:r.message||`Catalogue item deleted.`}),window.dispatchEvent(new Event(`admin-dashboard-updated`)),await v()}catch(e){if(qo(e)){window.location.reload();return}_({type:`danger`,text:e instanceof Error?e.message:`Unable to delete the item.`})}finally{s(``)}}}let S=(0,x.useMemo)(()=>[...n?.categories||[]].sort((e,t)=>{let n=Number(e.serial_number||0)>0?Number(e.serial_number):2**53-1,r=Number(t.serial_number||0)>0?Number(t.serial_number):2**53-1;if(n!==r)return n-r;let i=Number(e.sort_order||0),a=Number(t.sort_order||0);return i===a?String(e.name||``).localeCompare(String(t.name||``)):i-a}),[n?.categories]),C=(0,x.useMemo)(()=>{let e=c.trim().toLowerCase(),t=f.trim()?Number(f):null,n=m.trim()?Number(m):null,r=t!==null&&Number.isFinite(t),i=n!==null&&Number.isFinite(n);return S.flatMap(a=>{let o=Number(a.serial_number||0);if(r&&o<t||i&&o>n)return[];let s=[a.name,a.slug,a.description,a.serial_number].filter(Boolean).join(` `).toLowerCase(),c=!e||s.includes(e),l=(a.items||[]).filter(e=>!e.parent_product_id).filter(t=>!e||[t.name,t.sku,t.slug,t.group_name,t.size,t.unit_label].filter(Boolean).join(` `).toLowerCase().includes(e));return e?u===`categories`?c?[a]:[]:u===`items`?l.length?[{...a,items:l}]:[]:c?[a]:l.length?[{...a,items:l}]:[]:[a]})},[S,c,u,f,m]),w=(0,x.useMemo)(()=>{if(!f.trim()||!m.trim())return!1;let e=Number(f),t=Number(m);return Number.isFinite(e)&&Number.isFinite(t)&&e>t},[f,m]),T=(0,x.useMemo)(()=>C.reduce((e,t)=>e+(t.items?.filter(e=>!e.parent_product_id).length||0),0),[C]),E=!!(c.trim()||f.trim()||m.trim()||u!==`all`);function D(){l(``),d(`all`),p(``),h(``)}let O=n?.summary||{};return i&&!n?(0,W.jsxs)(`main`,{className:`ca-page`,children:[(0,W.jsxs)(`div`,{className:`ca-coupon-bar`,children:[(0,W.jsx)(`a`,{href:`/admin/catalog/sales`,children:`Bulk Product Sales →`}),` · `,(0,W.jsx)(`a`,{href:`/admin/coupons`,children:`Product Coupons →`})]}),(0,W.jsxs)(`div`,{style:{padding:`12px 24px`},children:[(0,W.jsx)(U,{className:`ca-button secondary`,to:`/admin/service-areas`,children:`Manage delivery area / pincode rules`}),` `,(0,W.jsx)(U,{className:`ca-button secondary`,to:`/admin/delivery-pricing`,children:`Manage delivery charges`})]}),(0,W.jsx)(`div`,{className:`ca-page-container`,children:(0,W.jsx)(`div`,{className:`ca-loading`,children:`Loading product catalogue…`})})]}):(0,W.jsx)(`main`,{className:`ca-page`,children:(0,W.jsxs)(`div`,{className:`ca-page-container`,children:[(0,W.jsxs)(`section`,{className:`ca-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`ca-eyebrow`,children:`Dynamic catalogue`}),(0,W.jsx)(`h1`,{children:`Product Categories & Items`}),(0,W.jsx)(`p`,{children:`Create, edit, activate, deactivate and delete product categories and products.`})]}),(0,W.jsxs)(`div`,{className:`ca-actions`,children:[(0,W.jsx)(U,{className:`ca-button secondary`,to:`/admin`,children:`Back to Admin`}),(0,W.jsx)(U,{className:`ca-button primary`,to:`/admin/catalog/categories/new`,children:`Create Category`})]})]}),g&&(0,W.jsx)(`div`,{className:`ca-alert ${g.type}`,children:g.text}),(0,W.jsxs)(`section`,{className:`ca-catalog-card`,style:{marginBottom:`20px`},children:[(0,W.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-start`,justifyContent:`space-between`,gap:`16px`,flexWrap:`wrap`,marginBottom:`16px`},children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`ca-eyebrow`,children:`Advanced filters`}),(0,W.jsx)(`h2`,{style:{margin:`4px 0 6px`},children:`Search & Serial Range`}),(0,W.jsx)(`p`,{style:{margin:0},children:`Search categories or items and limit the category list to an inclusive serial-number range.`})]}),E&&(0,W.jsx)(`button`,{className:`ca-button secondary small`,type:`button`,onClick:D,children:`Clear Filters`})]}),(0,W.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(180px, 1fr))`,gap:`12px`,alignItems:`end`},children:[(0,W.jsxs)(`label`,{style:{display:`grid`,gap:`6px`,minWidth:0},children:[(0,W.jsx)(`strong`,{children:`Search`}),(0,W.jsx)(`input`,{type:`search`,value:c,onChange:e=>l(e.target.value),placeholder:`Category, item, SKU, slug, group...`,style:{width:`100%`,minHeight:`42px`,padding:`9px 12px`,border:`1px solid #d8dde5`,borderRadius:`10px`,font:`inherit`,background:`#fff`}})]}),(0,W.jsxs)(`label`,{style:{display:`grid`,gap:`6px`},children:[(0,W.jsx)(`strong`,{children:`Search in`}),(0,W.jsxs)(`select`,{value:u,onChange:e=>d(e.target.value),style:{minHeight:`42px`,padding:`9px 12px`,border:`1px solid #d8dde5`,borderRadius:`10px`,font:`inherit`,background:`#fff`},children:[(0,W.jsx)(`option`,{value:`all`,children:`Categories + Items`}),(0,W.jsx)(`option`,{value:`categories`,children:`Categories only`}),(0,W.jsx)(`option`,{value:`items`,children:`Items only`})]})]}),(0,W.jsxs)(`label`,{style:{display:`grid`,gap:`6px`},children:[(0,W.jsx)(`strong`,{children:`Start serial`}),(0,W.jsx)(`input`,{type:`number`,min:`0`,inputMode:`numeric`,value:f,onChange:e=>p(e.target.value),placeholder:`e.g. 10`,style:{minHeight:`42px`,padding:`9px 12px`,border:`1px solid #d8dde5`,borderRadius:`10px`,font:`inherit`,background:`#fff`}})]}),(0,W.jsxs)(`label`,{style:{display:`grid`,gap:`6px`},children:[(0,W.jsx)(`strong`,{children:`End serial`}),(0,W.jsx)(`input`,{type:`number`,min:`0`,inputMode:`numeric`,value:m,onChange:e=>h(e.target.value),placeholder:`e.g. 25`,style:{minHeight:`42px`,padding:`9px 12px`,border:`1px solid #d8dde5`,borderRadius:`10px`,font:`inherit`,background:`#fff`}})]})]}),w&&(0,W.jsx)(`div`,{className:`ca-alert warning`,style:{marginTop:`12px`,marginBottom:0},children:`Start serial must be less than or equal to end serial.`}),(0,W.jsxs)(`div`,{className:`ca-meta-row`,style:{marginTop:`14px`},children:[(0,W.jsxs)(`span`,{children:[`Showing `,C.length,` of `,` `,S.length,` categories`]}),(0,W.jsxs)(`span`,{children:[T,` visible item(s)`]}),(f.trim()||m.trim())&&(0,W.jsxs)(`span`,{children:[`Serial range: `,f||`first`,` →`,` `,m||`last`]})]})]}),(0,W.jsxs)(`section`,{className:`ca-stat-grid five`,children:[(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:Number(O.category_count||0)}),(0,W.jsx)(`span`,{children:`Total categories`})]}),(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:Number(O.active_category_count||0)}),(0,W.jsx)(`span`,{children:`Active categories`})]}),(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:Number(O.item_count||0)}),(0,W.jsx)(`span`,{children:`Total items`})]}),(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:Number(O.active_item_count||0)}),(0,W.jsx)(`span`,{children:`Active items`})]}),(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:Number(O.low_stock_count||0)}),(0,W.jsx)(`span`,{children:`Low-stock items`})]})]}),S.length>0?C.length>0&&!w?(0,W.jsx)(`section`,{className:`ca-catalog-list`,children:C.map(e=>(0,W.jsxs)(`article`,{className:`ca-catalog-card`,children:[(0,W.jsxs)(`div`,{className:`ca-catalog-header`,children:[(0,W.jsxs)(`div`,{className:`ca-catalog-title`,children:[e.image_url?(0,W.jsx)(`img`,{className:`ca-category-thumb`,src:e.image_url,alt:e.name}):(0,W.jsx)(`div`,{className:`ca-category-thumb placeholder`,children:e.name.charAt(0).toUpperCase()}),(0,W.jsxs)(`div`,{children:[(0,W.jsxs)(`div`,{className:`ca-title-line`,children:[(0,W.jsx)(`h2`,{children:e.name}),(0,W.jsx)(`span`,{className:`ca-status ${e.is_active?`success`:`danger`}`,children:e.is_active?`Active`:`Inactive`})]}),(0,W.jsx)(`p`,{children:e.description||`No category description added.`}),(0,W.jsxs)(`div`,{className:`ca-meta-row`,children:[(0,W.jsxs)(`span`,{children:[`Slug: `,e.slug]}),(0,W.jsxs)(`span`,{children:[`Serial:`,` `,(0,W.jsxs)(`strong`,{children:[`#`,Number(e.serial_number||0)||`—`]})]}),(0,W.jsxs)(`span`,{children:[e.items?.filter(e=>!e.parent_product_id).length||0,` `,`item(s)`]})]})]})]}),(0,W.jsxs)(`div`,{className:`ca-actions`,children:[(0,W.jsx)(U,{className:`ca-button success small`,to:`/admin/catalog/categories/${e.id}/items/new`,children:`Add Item`}),(0,W.jsx)(U,{className:`ca-button secondary small`,to:`/admin/catalog/categories/${e.id}/edit`,children:`Edit Category`}),(0,W.jsx)(`button`,{className:`ca-button danger small`,type:`button`,onClick:()=>void y(e),disabled:o===`category-${e.id}`,children:`Delete Category`})]})]}),e.items?.some(e=>!e.parent_product_id)?(0,W.jsx)(`div`,{className:`ca-table-wrap`,children:(0,W.jsxs)(`table`,{className:`ca-table`,children:[(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{children:`Item`}),(0,W.jsx)(`th`,{children:`SKU`}),(0,W.jsx)(`th`,{children:`Size`}),(0,W.jsx)(`th`,{children:`Price`}),(0,W.jsx)(`th`,{children:`Stock`}),(0,W.jsx)(`th`,{children:`Status`}),(0,W.jsx)(`th`,{children:`Actions`})]})}),(0,W.jsx)(`tbody`,{children:e.items.filter(e=>!e.parent_product_id).map(t=>(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`td`,{children:(0,W.jsxs)(`div`,{className:`ca-item-cell`,children:[t.image_url?(0,W.jsx)(`img`,{className:`ca-item-thumb`,src:t.image_url,alt:t.name}):(0,W.jsx)(`div`,{className:`ca-item-thumb placeholder`,children:t.name.charAt(0).toUpperCase()}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:t.name}),t.is_featured&&(0,W.jsx)(`span`,{className:`ca-mini-tag`,children:`Featured`}),(0,W.jsxs)(`small`,{children:[t.group_name?`${t.group_name} · `:``,`/`,t.slug]})]})]})}),(0,W.jsx)(`td`,{children:t.sku||`—`}),(0,W.jsxs)(`td`,{children:[t.size||`—`,t.unit_label?` / ${t.unit_label}`:``]}),(0,W.jsxs)(`td`,{children:[(0,W.jsx)(`strong`,{children:As(t.price)}),t.compare_price?(0,W.jsx)(`small`,{children:(0,W.jsx)(`s`,{children:As(t.compare_price)})}):null]}),(0,W.jsx)(`td`,{children:(0,W.jsx)(`span`,{className:Number((t.variants?.length?t.variants.reduce((e,t)=>e+Number(t.stock_quantity||0),0):t.stock_quantity)||0)<=5?`ca-low-stock`:``,children:Number((t.variants?.length?t.variants.reduce((e,t)=>e+Number(t.stock_quantity||0),0):t.stock_quantity)||0)})}),(0,W.jsx)(`td`,{children:(0,W.jsx)(`span`,{className:`ca-status ${t.is_active?`success`:`danger`}`,children:t.is_active?`Active`:`Inactive`})}),(0,W.jsx)(`td`,{children:(0,W.jsxs)(`div`,{className:`ca-actions`,children:[(0,W.jsx)(U,{className:`ca-button secondary small`,to:`/admin/catalog/categories/${e.id}/items/${t.id}/edit`,children:`Edit`}),(0,W.jsx)(`button`,{className:`ca-button danger small`,type:`button`,onClick:()=>void b(e,t.id,t.name),disabled:o===`item-${t.id}`,children:`Delete`})]})})]},t.id))})]})}):(0,W.jsxs)(`div`,{className:`ca-empty compact`,children:[(0,W.jsx)(`p`,{children:`No items are available in this category.`}),(0,W.jsx)(U,{className:`ca-button primary small`,to:`/admin/catalog/categories/${e.id}/items/new`,children:`Add First Item`})]})]},e.id))}):(0,W.jsxs)(`section`,{className:`ca-empty`,children:[(0,W.jsx)(`h2`,{children:`No matching catalogue entries`}),(0,W.jsx)(`p`,{children:`No categories or items match the current search and serial range. Adjust the filters or clear them to show the full catalogue.`}),(0,W.jsx)(`button`,{className:`ca-button secondary`,type:`button`,onClick:D,children:`Clear Filters`})]}):(0,W.jsxs)(`section`,{className:`ca-empty`,children:[(0,W.jsx)(`h2`,{children:`No catalogue categories yet`}),(0,W.jsx)(`p`,{children:`Create your first category and add any products you want to sell.`}),(0,W.jsx)(`div`,{className:`ca-actions centered`,children:(0,W.jsx)(U,{className:`ca-button primary`,to:`/admin/catalog/categories/new`,children:`Create First Category`})})]})]})})}var Ms={variant_attributes:[],delivery_size:`small`,delivery_fee_override:``,name:``,slug:``,description:``,product_type:``,delivery_time_slot:`both`,parent_id:``,serial_number:`1`,sort_order:`0`,is_active:!0,remove_image:!1};function Ns(e=[]){let t=e.map(e=>Number(e.serial_number||0)).filter(e=>Number.isFinite(e)&&e>0);return t.length?Math.max(...t)+1:1}function Ps(){let{categoryId:e}=lt(),t=!!e,n=V(),r=B(),[i,a]=(0,x.useState)(null),[o,s]=(0,x.useState)([]),[c,l]=(0,x.useState)(Ms),[u,d]=(0,x.useState)(``),[f,p]=(0,x.useState)([]),[m,h]=(0,x.useState)(5),[g,_]=(0,x.useState)(null),[v,y]=(0,x.useState)(``),[b,S]=(0,x.useState)(0),[C,w]=(0,x.useState)(!0),[T,E]=(0,x.useState)(!1),[D,O]=(0,x.useState)(``);(0,x.useEffect)(()=>{let t=!1;async function i(){w(!0),O(``);try{if(e){let n=await Ro(e);if(t)return;let r=n.category;a(r);let i=await Lo();if(t)return;s(i.categories||[]),d(String(n.csrf_token||``)),p(Array.isArray(n.product_type_options)?n.product_type_options.map(e=>String(e||``).trim()).filter(Boolean):[]),h(Math.max(1,Number(n.category_image_max_mb||n.item_image_max_mb||5)||5));let o=Number(r.serial_number||0)>0?Number(r.serial_number):Math.max(1,Number(r.sort_order||0)+1);l({variant_attributes:r.variant_attributes||[],delivery_size:r.delivery_size||`small`,delivery_fee_override:r.delivery_fee_override==null?``:String(r.delivery_fee_override),name:r.name||``,slug:r.slug||``,description:r.description||``,product_type:r.product_type||``,delivery_time_slot:r.delivery_time_slot||`both`,parent_id:r.parent_id||``,serial_number:String(o),sort_order:String(r.sort_order||0),is_active:r.is_active!==!1,remove_image:!1})}else{let e=await Lo();if(t)return;let n=e.categories||[];s(n),d(String(e.csrf_token||``)),p(Array.isArray(e.product_type_options)?e.product_type_options.map(e=>String(e||``).trim()).filter(Boolean):[]),h(Math.max(1,Number(e.category_image_max_mb||e.item_image_max_mb||5)||5)),l(e=>({...e,serial_number:String(Ns(n))}))}}catch(e){if(Ko(e)){n(`/react/login?next=${encodeURIComponent(r.pathname)}`,{replace:!0});return}t||O(e instanceof Error?e.message:`Unable to load the category form.`)}finally{t||w(!1)}}return i(),()=>{t=!0}},[e,r.pathname,n]),(0,x.useEffect)(()=>()=>{v&&URL.revokeObjectURL(v)},[v]);function k(e){let t=e.target.files?.[0]||null;v&&(URL.revokeObjectURL(v),y(``)),_(t),t&&(y(URL.createObjectURL(t)),l(e=>({...e,remove_image:!1})))}function A(e){e&&(v&&URL.revokeObjectURL(v),y(``),_(null),S(e=>e+1)),l(t=>({...t,remove_image:e}))}let j=(0,x.useMemo)(()=>v||(c.remove_image?``:i?.image_url||``),[i?.image_url,c.remove_image,v]);async function M(r){r.preventDefault();let i=Number(c.serial_number);if(!u||!c.name.trim()||!c.product_type.trim()||!Number.isInteger(i)||i<1){O(`Enter a category name, product type, and serial number of 1 or greater.`);return}E(!0),O(``);let a=new FormData;a.set(`variant_attributes`,JSON.stringify(c.variant_attributes)),a.set(`delivery_size`,c.delivery_size),a.set(`delivery_fee_override`,c.delivery_fee_override),a.set(`name`,c.name.trim()),a.set(`slug`,c.slug.trim()),a.set(`description`,c.description.trim()),a.set(`product_type`,c.product_type.trim()),a.set(`delivery_time_slot`,c.delivery_time_slot),a.set(`parent_id`,c.parent_id),a.set(`serial_number`,String(i)),a.set(`sort_order`,c.sort_order||`0`),a.set(`is_active`,String(c.is_active)),a.set(`remove_image`,String(c.remove_image)),g&&a.set(`image_file`,g);try{e?await Bo(e,u,a):await zo(u,a),window.dispatchEvent(new Event(`admin-dashboard-updated`)),n(`/admin/catalog`,{state:{message:t?`Category updated successfully.`:`Category created successfully.`}})}catch(e){if(qo(e)){window.location.reload();return}O(e instanceof Error?e.message:`Unable to save the category.`)}finally{E(!1)}}return C?(0,W.jsx)(`main`,{className:`ca-page`,children:(0,W.jsx)(`div`,{className:`ca-page-container`,children:(0,W.jsx)(`div`,{className:`ca-loading`,children:`Loading category form…`})})}):(0,W.jsx)(`main`,{className:`ca-page`,children:(0,W.jsx)(`div`,{className:`ca-page-container`,children:(0,W.jsx)(`section`,{className:`ca-form-shell`,children:(0,W.jsxs)(`form`,{className:`ca-form-card`,onSubmit:M,encType:`multipart/form-data`,children:[(0,W.jsxs)(`div`,{className:`ca-section-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`ca-eyebrow`,children:`Dynamic catalogue`}),(0,W.jsx)(`h1`,{children:t?`Edit Category`:`Create Category`}),(0,W.jsx)(`p`,{children:`Group products, upload the category image and control storefront order using the serial number.`})]}),(0,W.jsx)(U,{className:`ca-button secondary small`,to:`/admin/catalog`,children:`Cancel`})]}),D&&(0,W.jsx)(`div`,{className:`ca-alert danger`,children:D}),(0,W.jsxs)(`fieldset`,{className:`rv-category-options`,children:[(0,W.jsx)(`legend`,{children:`Product options for this category (check all that apply)`}),(0,W.jsx)(`p`,{children:`Example: Clothing → Size + Color. Electronics → Color + Capacity + Model. Every product can use these fields for its priced stock variations.`}),(0,W.jsx)(`div`,{className:`rv-option-checklist`,children:[`color`,`size`,`material`,`capacity`,`style`,`weight`,`model`].map(e=>(0,W.jsxs)(`label`,{children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:c.variant_attributes.includes(e),onChange:t=>l(n=>({...n,variant_attributes:t.target.checked?[...n.variant_attributes,e]:n.variant_attributes.filter(t=>t!==e)}))}),e[0].toUpperCase()+e.slice(1)]},e))}),(0,W.jsxs)(`div`,{className:`ca-two-column`,children:[(0,W.jsxs)(`label`,{children:[`Default delivery parcel size`,(0,W.jsxs)(`select`,{value:c.delivery_size,onChange:e=>l(t=>({...t,delivery_size:e.target.value})),children:[(0,W.jsx)(`option`,{value:`small`,children:`Small parcel`}),(0,W.jsx)(`option`,{value:`medium`,children:`Medium parcel`}),(0,W.jsx)(`option`,{value:`large`,children:`Large / bulky parcel`})]})]}),(0,W.jsxs)(`label`,{children:[`Category-specific delivery fee (₹, optional)`,(0,W.jsx)(`input`,{type:`number`,min:`0`,step:`0.01`,value:c.delivery_fee_override,placeholder:`Inherit store-wide parcel fee`,onChange:e=>l(t=>({...t,delivery_fee_override:e.target.value}))}),(0,W.jsx)(`small`,{children:`Blank = inherit the parcel-size fee. 0 = free category handling.`})]})]})]}),(0,W.jsxs)(`div`,{className:`ca-two-column`,children:[(0,W.jsxs)(`label`,{children:[`Category name`,(0,W.jsx)(`input`,{type:`text`,maxLength:100,value:c.name,onChange:e=>l(t=>({...t,name:e.target.value})),placeholder:`Enter a category name`,required:!0}),(0,W.jsx)(`small`,{children:`Examples: Clothing, Electronics, Home & Kitchen, Books, or any custom category.`})]}),(0,W.jsxs)(`label`,{children:[`Serial number`,(0,W.jsx)(`input`,{type:`number`,min:1,step:1,value:c.serial_number,onChange:e=>l(t=>({...t,serial_number:e.target.value})),required:!0}),(0,W.jsx)(`small`,{children:`Public order: 1 appears before 2, 2 before 3, and so on.`})]})]}),(0,W.jsxs)(`div`,{className:`ca-two-column`,children:[(0,W.jsxs)(`label`,{children:[`URL slug`,(0,W.jsx)(`input`,{type:`text`,maxLength:120,value:c.slug,onChange:e=>l(t=>({...t,slug:e.target.value})),placeholder:`e.g., clothing`}),(0,W.jsx)(`small`,{children:`Leave blank to generate it automatically from the name.`})]}),(0,W.jsxs)(`label`,{children:[`Product type`,(0,W.jsx)(`input`,{type:`text`,list:`catalog-product-type-options`,maxLength:100,value:c.product_type,onChange:e=>l(t=>({...t,product_type:e.target.value})),placeholder:`Select or enter product type`,required:!0}),(0,W.jsx)(`datalist`,{id:`catalog-product-type-options`,children:f.map(e=>(0,W.jsx)(`option`,{value:e},e))}),(0,W.jsx)(`small`,{children:`Examples: Apparel, Electronics, Home Goods. Select a suggestion or enter your own.`})]})]}),(0,W.jsx)(`div`,{className:`ca-two-column`,children:(0,W.jsxs)(`label`,{children:[`Parent category (optional)`,(0,W.jsxs)(`select`,{value:c.parent_id,onChange:e=>l(t=>({...t,parent_id:e.target.value})),children:[(0,W.jsx)(`option`,{value:``,children:`Main category`}),o.filter(t=>t.id!==e).map(e=>(0,W.jsx)(`option`,{value:e.id,children:e.name},e.id))]}),(0,W.jsx)(`small`,{children:`Examples: Clothing → Men's Shirts, or Electronics → Headphones. You can also create a main category.`})]})}),(0,W.jsxs)(`label`,{children:[`Description`,(0,W.jsx)(`textarea`,{rows:4,maxLength:1e3,value:c.description,onChange:e=>l(t=>({...t,description:e.target.value})),placeholder:`Describe the products, audience, and key features...`})]}),(0,W.jsxs)(`section`,{className:`ca-image-editor`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{children:`Category image`}),(0,W.jsx)(`p`,{children:`Upload PNG, JPG, JPEG or WEBP. Existing images remain unchanged unless you upload a replacement or explicitly remove them.`})]}),(0,W.jsxs)(`div`,{className:`ca-image-grid`,children:[(0,W.jsx)(`div`,{className:`ca-image-preview`,children:j?(0,W.jsx)(`img`,{src:j,alt:`Category preview`}):(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`No category image selected`}),(0,W.jsx)(`span`,{children:`PNG, JPG, JPEG or WEBP`})]})}),(0,W.jsxs)(`div`,{className:`ca-image-inputs`,children:[(0,W.jsxs)(`label`,{children:[`Upload category image`,(0,W.jsx)(`input`,{type:`file`,accept:`image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp`,onChange:k},b),(0,W.jsxs)(`small`,{children:[`Maximum `,m,` MB. A new upload replaces the saved category image.`]})]}),t&&!!i?.image_url&&(0,W.jsxs)(`label`,{className:`ca-checkbox-card`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:c.remove_image,onChange:e=>A(e.target.checked)}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:`Remove current image`}),(0,W.jsx)(`small`,{children:`Enable only when you intentionally want no category image.`})]})]})]})]})]}),(0,W.jsxs)(`label`,{className:`ca-checkbox-card`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:c.is_active,onChange:e=>l(t=>({...t,is_active:e.target.checked}))}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:`Active category`}),(0,W.jsx)(`small`,{children:`Inactive categories are hidden from the public catalogue.`})]})]}),(0,W.jsxs)(`div`,{className:`ca-actions end`,children:[(0,W.jsx)(U,{className:`ca-button secondary`,to:`/admin/catalog`,children:`Cancel`}),(0,W.jsx)(`button`,{className:`ca-button primary`,type:`submit`,disabled:T||!u||!c.name.trim()||!c.product_type.trim(),children:T?`Saving…`:t?`Save Changes`:`Create Category`})]})]})})})})}var Fs={name:``,slug:``,group_name:``,description:``,image_url:``,price:``,compare_price:``,stock_quantity:`0`,delivery_days:`2`,delivery_extra_fee:`0`,delivery_size:`small`,delivery_fee_mode:`inherit`,brand:``,highlights:``,specifications:``,warranty:``,return_days:`0`,sale_type:`none`,sale_value:`0`,sale_start:``,sale_end:``,sku:``,size:``,unit_label:`unit`,sort_order:`0`,is_active:!0,is_featured:!1,remove_image:!1},Is=[`unit`,`piece`,`pair`,`set`,`pack`,`box`,`kg`,`g`,`litre`,`ml`,`bottle`,`glass`,`cup`,`shot`,`add-on`];function Ls(){let{categoryId:e=``,itemId:t}=lt(),n=!!t,r=V(),i=B(),[a,o]=(0,x.useState)(null),[s,c]=(0,x.useState)(null),[l,u]=(0,x.useState)(Fs),[d,f]=(0,x.useState)(``),[p,m]=(0,x.useState)(null),[h,g]=(0,x.useState)([]),[_,v]=(0,x.useState)([]),[y,b]=(0,x.useState)(``),[S,C]=(0,x.useState)(``),[w,T]=(0,x.useState)(0),[E,D]=(0,x.useState)(!0),[O,k]=(0,x.useState)(!1),[A,j]=(0,x.useState)(``),[M,N]=(0,x.useState)([]),[P,ee]=(0,x.useState)({});(0,x.useEffect)(()=>{let n=!1;async function a(){D(!0),j(``);try{if(t){let r=await Ho(e,t);if(n)return;let i=r.category,a=r.item;o(i),c(a),N((a.variants||[]).map(e=>({...e}))),ee({}),v((a.media||[]).map(e=>e.url)),f(String(r.csrf_token||``)),u({name:a.name||``,slug:a.slug||``,group_name:a.group_name||``,description:a.description||``,image_url:``,price:String(a.price??``),compare_price:a.compare_price==null?``:String(a.compare_price),stock_quantity:String(a.stock_quantity||0),delivery_days:String(a.delivery_days||1),delivery_extra_fee:String(a.delivery_extra_fee||0),delivery_size:a.delivery_size||i.delivery_size||`small`,delivery_fee_mode:a.delivery_fee_mode||`inherit`,brand:a.brand||``,highlights:a.highlights||``,specifications:a.specifications||``,warranty:a.warranty||``,return_days:String(a.return_days||0),sale_type:a.sale_type||`none`,sale_value:String(a.sale_value||0),sale_start:(a.sale_start||``).slice(0,16),sale_end:(a.sale_end||``).slice(0,16),sku:a.sku||``,size:a.size||``,unit_label:a.unit_label||`unit`,sort_order:String(a.sort_order||0),is_active:a.is_active!==!1,is_featured:!!a.is_featured,remove_image:!1})}else{let t=await Ro(e);if(n)return;o(t.category),u(e=>({...e,delivery_size:t.category.delivery_size||`small`})),f(String(t.csrf_token||``))}}catch(e){if(Ko(e)){r(`/react/login?next=${encodeURIComponent(i.pathname)}`,{replace:!0});return}n||j(e instanceof Error?e.message:`Unable to load the item form.`)}finally{n||D(!1)}}return a(),()=>{n=!0}},[e,t,i.pathname,r]),(0,x.useEffect)(()=>()=>{S&&URL.revokeObjectURL(S)},[S]);function F(e){let t=e.target.files?.[0]||null;S&&(URL.revokeObjectURL(S),C(``)),m(t),t&&(C(URL.createObjectURL(t)),u(e=>({...e,remove_image:!1})))}function I(e){e&&(S&&URL.revokeObjectURL(S),C(``),m(null),T(e=>e+1)),u(t=>({...t,remove_image:e}))}let te=(0,x.useMemo)(()=>S||(l.remove_image?``:l.image_url.trim()?l.image_url.trim():s?.image_url||``),[l.image_url,l.remove_image,s?.image_url,S]);async function ne(i){if(i.preventDefault(),!d||!l.name.trim()||!l.price.trim()||!Number.isInteger(Number(l.delivery_days))||Number(l.delivery_days)<1||Number(l.delivery_days)>3650)return;k(!0),j(``);let a=new FormData;a.set(`variants_json`,JSON.stringify(M)),a.set(`delivery_size`,l.delivery_size),a.set(`delivery_fee_mode`,l.delivery_fee_mode),Object.entries(P).forEach(([e,t])=>a.set(`variant_image_${e}`,t)),a.set(`name`,l.name.trim()),a.set(`slug`,l.slug.trim()),a.set(`group_name`,l.group_name.trim()),a.set(`description`,l.description.trim()),a.set(`image_url`,l.image_url.trim()),a.set(`price`,l.price),a.set(`compare_price`,l.compare_price),a.set(`stock_quantity`,l.stock_quantity),a.set(`delivery_days`,l.delivery_days),a.set(`delivery_extra_fee`,l.delivery_extra_fee),a.set(`brand`,l.brand.trim()),a.set(`highlights`,l.highlights.trim()),a.set(`specifications`,l.specifications.trim()),a.set(`warranty`,l.warranty.trim()),a.set(`return_days`,l.return_days),a.set(`sale_type`,l.sale_type),a.set(`sale_value`,l.sale_value),a.set(`sale_start`,l.sale_start),a.set(`sale_end`,l.sale_end),a.set(`media_selection_present`,`1`),_.includes(y)&&a.set(`media_cover_url`,y),_.forEach(e=>a.append(`keep_media`,e)),h.forEach(e=>a.append(`media_files`,e)),a.set(`sku`,l.sku.trim()),a.set(`size`,l.size.trim()),a.set(`unit_label`,l.unit_label),a.set(`sort_order`,l.sort_order),a.set(`is_active`,String(l.is_active)),a.set(`is_featured`,String(l.is_featured)),a.set(`remove_image`,String(l.remove_image)),p&&a.set(`image_file`,p);try{t?await Wo(e,t,d,a):await Uo(e,d,a),window.dispatchEvent(new Event(`admin-dashboard-updated`)),r(`/admin/catalog`,{state:{message:n?`Product updated successfully.`:`Product created successfully.`}})}catch(e){if(qo(e)){window.location.reload();return}j(e instanceof Error?e.message:`Unable to save the product.`)}finally{k(!1)}}return E?(0,W.jsx)(`main`,{className:`ca-page`,children:(0,W.jsx)(`div`,{className:`ca-loading`,children:`Loading product form…`})}):a?(0,W.jsx)(`main`,{className:`ca-page`,children:(0,W.jsx)(`div`,{className:`ca-page-container`,children:(0,W.jsx)(`section`,{className:`ca-form-shell`,children:(0,W.jsxs)(`form`,{className:`ca-form-card`,onSubmit:ne,encType:`multipart/form-data`,children:[(0,W.jsxs)(`div`,{className:`ca-section-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`ca-eyebrow`,children:a.name}),(0,W.jsx)(`h1`,{children:n?`Edit Product`:`Add Product`}),(0,W.jsx)(`p`,{children:`Add pricing, stock, size, product imagery and storefront visibility.`})]}),(0,W.jsx)(U,{className:`ca-button secondary small`,to:`/admin/catalog`,children:`Cancel`})]}),A&&(0,W.jsx)(`div`,{className:`ca-alert danger`,children:A}),(0,W.jsxs)(`div`,{className:`ca-two-column`,children:[(0,W.jsxs)(`label`,{children:[`Product name`,(0,W.jsx)(`input`,{type:`text`,maxLength:120,value:l.name,onChange:e=>u(t=>({...t,name:e.target.value})),placeholder:`e.g., Cotton Shirt, Headphones, Table Lamp`,required:!0})]}),(0,W.jsxs)(`label`,{children:[`URL slug`,(0,W.jsx)(`input`,{type:`text`,maxLength:140,value:l.slug,onChange:e=>u(t=>({...t,slug:e.target.value})),placeholder:`e.g., cotton-shirt`}),(0,W.jsx)(`small`,{children:`Leave blank for automatic generation.`})]})]}),(0,W.jsxs)(`label`,{children:[`Product group (optional)`,(0,W.jsx)(`input`,{type:`text`,maxLength:120,value:l.group_name,onChange:e=>u(t=>({...t,group_name:e.target.value})),placeholder:`e.g., Men’s Shirts, Wireless Earbuds, Home Decor`})]}),(0,W.jsxs)(`label`,{children:[`Description`,(0,W.jsx)(`textarea`,{rows:4,maxLength:1500,value:l.description,onChange:e=>u(t=>({...t,description:e.target.value})),placeholder:`Key features, specifications, materials, and product details...`})]}),(0,W.jsxs)(`section`,{className:`ca-marketplace-detail-fields ca-image-editor`,children:[(0,W.jsx)(`h2`,{children:`Product details & specifications`}),(0,W.jsx)(`p`,{children:`Displayed on the public product details page. Enter only verified product information; recommendations use this product’s category and group.`}),(0,W.jsxs)(`div`,{className:`ca-two-column`,children:[(0,W.jsxs)(`label`,{children:[`Brand / manufacturer`,(0,W.jsx)(`input`,{type:`text`,maxLength:120,value:l.brand,onChange:e=>u(t=>({...t,brand:e.target.value})),placeholder:`Actual product brand`})]}),(0,W.jsxs)(`label`,{children:[`Return window (days, 0 = not offered)`,(0,W.jsx)(`input`,{type:`number`,min:`0`,max:`365`,value:l.return_days,onChange:e=>u(t=>({...t,return_days:e.target.value}))})]})]}),(0,W.jsxs)(`label`,{children:[`About this item — one feature per line`,(0,W.jsx)(`textarea`,{rows:6,maxLength:4500,value:l.highlights,onChange:e=>u(t=>({...t,highlights:e.target.value})),placeholder:`Product feature 1
Product feature 2`})]}),(0,W.jsxs)(`label`,{children:[`Technical specifications — Key: Value per line`,(0,W.jsx)(`textarea`,{rows:6,maxLength:4500,value:l.specifications,onChange:e=>u(t=>({...t,specifications:e.target.value})),placeholder:`Material: Cotton
Colour: Navy
Model: X100`})]}),(0,W.jsxs)(`label`,{children:[`Warranty / support information (optional)`,(0,W.jsx)(`input`,{maxLength:300,value:l.warranty,onChange:e=>u(t=>({...t,warranty:e.target.value})),placeholder:`Actual warranty terms, if available`})]})]}),(0,W.jsxs)(`section`,{className:`ca-image-editor`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{children:`Product image`}),(0,W.jsx)(`p`,{children:`Upload an image to OneDrive or provide an external image URL.`})]}),(0,W.jsxs)(`div`,{className:`ca-image-grid`,children:[(0,W.jsx)(`div`,{className:`ca-image-preview`,children:te?(0,W.jsx)(`img`,{src:te,alt:`Product preview`}):(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`No image selected`}),(0,W.jsx)(`span`,{children:`PNG, JPG, JPEG or WEBP`})]})}),(0,W.jsxs)(`div`,{className:`ca-image-inputs`,children:[(0,W.jsxs)(`label`,{children:[`Upload product image`,(0,W.jsx)(`input`,{type:`file`,accept:`image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp`,onChange:F},w),(0,W.jsx)(`small`,{children:`Maximum file size follows the backend item image setting. A new upload takes priority over the URL.`})]}),(0,W.jsxs)(`label`,{children:[`Or use a replacement image URL/path`,(0,W.jsx)(`input`,{type:`text`,value:l.image_url,onChange:e=>u(t=>({...t,image_url:e.target.value,remove_image:!1})),placeholder:`https://example.com/image.jpg (or upload to OneDrive)`}),(0,W.jsx)(`small`,{children:`Optional replacement only. Leave blank while editing to keep the currently saved image.`})]}),n&&!!s?.image_url&&(0,W.jsxs)(`label`,{className:`ca-checkbox-card`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:l.remove_image,onChange:e=>I(e.target.checked)}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:`Remove current image`}),(0,W.jsx)(`small`,{children:`Clears the saved image when no replacement is uploaded.`})]})]})]})]})]}),(0,W.jsxs)(`label`,{className:`ca-delivery-days`,children:[`Delivery timeline (days after order)`,(0,W.jsx)(`input`,{type:`number`,min:`1`,max:`3650`,step:`1`,required:!0,value:l.delivery_days,onChange:e=>u(t=>({...t,delivery_days:e.target.value}))}),(0,W.jsx)(`small`,{children:`Set 2 for 2 days, 7 for 7 days, or any whole number. This promise is saved per product.`})]}),(0,W.jsxs)(`label`,{className:`ca-delivery-days`,children:[`Extra delivery fee for this product (₹ per unit)`,(0,W.jsx)(`input`,{type:`number`,min:`0`,max:`1000000`,step:`0.01`,value:l.delivery_extra_fee,onChange:e=>u(t=>({...t,delivery_extra_fee:e.target.value}))}),(0,W.jsx)(`small`,{children:`Optional handling fee for heavy or bulky items. Admin delivery settings decide whether to waive it on free-delivery orders.`})]}),(0,W.jsxs)(`section`,{className:`ca-image-editor ca-media-editor`,children:[(0,W.jsx)(`h2`,{children:`Product gallery, videos and documents`}),(0,W.jsx)(`p`,{children:`Upload multiple photos, videos and files to OneDrive. Supports PDF, Word, Excel, PowerPoint and text.`}),(0,W.jsx)(`input`,{className:`ca-multifile-input`,type:`file`,multiple:!0,accept:`image/png,image/jpeg,image/webp,video/mp4,video/webm,video/quicktime,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv`,onChange:e=>g(Array.from(e.target.files||[]))}),h.length>0&&(0,W.jsxs)(`div`,{className:`ca-selected-files`,children:[(0,W.jsxs)(`strong`,{children:[h.length,` file(s) selected`]}),h.map(e=>(0,W.jsx)(`span`,{children:e.name},`${e.name}-${e.size}`))]}),(s?.media||[]).length>0&&(0,W.jsxs)(`div`,{className:`ca-saved-media`,children:[(0,W.jsx)(`strong`,{children:`Saved files (uncheck to remove)`}),(s?.media||[]).map(e=>(0,W.jsxs)(`div`,{className:`ca-gallery-edit-row`,children:[e.type===`image`?(0,W.jsx)(`img`,{className:`ca-gallery-thumb`,src:e.url,alt:e.name||`Product photo`,loading:`lazy`}):e.type===`video`?(0,W.jsx)(`video`,{className:`ca-gallery-thumb`,src:e.url,controls:!0,preload:`metadata`}):(0,W.jsx)(`div`,{className:`ca-gallery-thumb ca-file-icon`,children:`📄`}),(0,W.jsxs)(`div`,{className:`ca-gallery-edit-actions`,children:[(0,W.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,children:e.name||e.type}),(0,W.jsxs)(`label`,{children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:_.includes(e.url),onChange:t=>{!t.target.checked&&y===e.url&&b(``),v(n=>t.target.checked?[...n,e.url]:n.filter(t=>t!==e.url))}}),` Keep this file`]}),e.type===`image`&&_.includes(e.url)&&(0,W.jsxs)(`label`,{children:[(0,W.jsx)(`input`,{type:`radio`,name:`gallery-cover`,checked:y===e.url,onChange:()=>b(e.url)}),` Use as main cover`]})]})]},e.url))]})]}),(0,W.jsxs)(`div`,{className:`ca-three-column`,children:[(0,W.jsxs)(`label`,{children:[`Selling price (₹)`,(0,W.jsx)(`input`,{type:`number`,min:0,step:`0.01`,value:l.price,onChange:e=>u(t=>({...t,price:e.target.value})),placeholder:`99.00`,required:!0})]}),(0,W.jsxs)(`label`,{children:[`Original price (₹)`,(0,W.jsx)(`input`,{type:`number`,min:0,step:`0.01`,value:l.compare_price,onChange:e=>u(t=>({...t,compare_price:e.target.value})),placeholder:`120.00`})]}),(0,W.jsxs)(`label`,{children:[`Stock quantity`,(0,W.jsx)(`input`,{type:`number`,min:0,step:1,value:l.stock_quantity,onChange:e=>u(t=>({...t,stock_quantity:e.target.value})),required:!0})]})]}),(0,W.jsxs)(`section`,{className:`ca-sale-editor`,"aria-label":`Product sale discount`,children:[(0,W.jsx)(`h3`,{children:`Special sale — this product only`}),(0,W.jsx)(`p`,{children:`Choose a percentage or flat discount. Set optional dates to start or end the offer automatically. The backend uses the sale price at checkout.`}),(0,W.jsxs)(`div`,{className:`ca-three-column`,children:[(0,W.jsxs)(`label`,{children:[`Sale type`,(0,W.jsxs)(`select`,{value:l.sale_type,onChange:e=>u(t=>({...t,sale_type:e.target.value})),children:[(0,W.jsx)(`option`,{value:`none`,children:`No sale`}),(0,W.jsx)(`option`,{value:`percentage`,children:`Percentage (%)`}),(0,W.jsx)(`option`,{value:`fixed`,children:`Flat discount (₹)`})]})]}),(0,W.jsxs)(`label`,{children:[`Discount amount`,(0,W.jsx)(`input`,{type:`number`,min:`0`,step:`0.01`,value:l.sale_value,onChange:e=>u(t=>({...t,sale_value:e.target.value})),disabled:l.sale_type===`none`})]}),(0,W.jsxs)(`label`,{children:[`Starts (optional)`,(0,W.jsx)(`input`,{type:`datetime-local`,value:l.sale_start,onChange:e=>u(t=>({...t,sale_start:e.target.value}))})]}),(0,W.jsxs)(`label`,{children:[`Ends (optional)`,(0,W.jsx)(`input`,{type:`datetime-local`,value:l.sale_end,onChange:e=>u(t=>({...t,sale_end:e.target.value}))})]})]})]}),(0,W.jsxs)(`div`,{className:`ca-three-column`,children:[(0,W.jsxs)(`label`,{children:[`SKU`,(0,W.jsx)(`input`,{type:`text`,maxLength:60,value:l.sku,onChange:e=>u(t=>({...t,sku:e.target.value})),placeholder:`e.g., SHIRT-BLU-M-001`}),(0,W.jsx)(`small`,{children:`Leave blank to generate automatically.`})]}),(0,W.jsxs)(`label`,{children:[`Size / variant`,(0,W.jsx)(`input`,{type:`text`,maxLength:50,value:l.size,onChange:e=>u(t=>({...t,size:e.target.value})),placeholder:`e.g., Medium, 128 GB, 1 piece`})]}),(0,W.jsxs)(`label`,{children:[`Unit label`,(0,W.jsx)(`select`,{value:l.unit_label,onChange:e=>u(t=>({...t,unit_label:e.target.value})),required:!0,children:Is.map(e=>(0,W.jsx)(`option`,{value:e,children:e.replace(/-/g,` `).replace(/\b\w/g,e=>e.toUpperCase())},e))})]})]}),(0,W.jsxs)(`div`,{className:`ca-three-column ca-align-checkboxes`,children:[(0,W.jsxs)(`label`,{children:[`Sort order`,(0,W.jsx)(`input`,{type:`number`,min:0,step:1,value:l.sort_order,onChange:e=>u(t=>({...t,sort_order:e.target.value})),required:!0}),(0,W.jsx)(`small`,{children:`Lower numbers appear first.`})]}),(0,W.jsxs)(`label`,{className:`ca-checkbox-card`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:l.is_active,onChange:e=>u(t=>({...t,is_active:e.target.checked}))}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:`Active item`}),(0,W.jsx)(`small`,{children:`Show this product in the storefront catalogue.`})]})]}),(0,W.jsxs)(`label`,{className:`ca-checkbox-card`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:l.is_featured,onChange:e=>u(t=>({...t,is_featured:e.target.checked}))}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:`Featured item`}),(0,W.jsx)(`small`,{children:`Show this product in featured sections.`})]})]})]}),(0,W.jsxs)(`fieldset`,{className:`rv-category-options`,children:[(0,W.jsx)(`legend`,{children:`Delivery package and product-specific charge`}),(0,W.jsxs)(`div`,{className:`ca-two-column`,children:[(0,W.jsxs)(`label`,{children:[`Product parcel size`,(0,W.jsxs)(`select`,{value:l.delivery_size,onChange:e=>u(t=>({...t,delivery_size:e.target.value})),children:[(0,W.jsx)(`option`,{value:`small`,children:`Small`}),(0,W.jsx)(`option`,{value:`medium`,children:`Medium`}),(0,W.jsx)(`option`,{value:`large`,children:`Large / bulky`})]})]}),(0,W.jsxs)(`label`,{children:[`Fee precedence`,(0,W.jsxs)(`select`,{value:l.delivery_fee_mode,onChange:e=>u(t=>({...t,delivery_fee_mode:e.target.value})),children:[(0,W.jsx)(`option`,{value:`inherit`,children:`Inherit category or package fee`}),(0,W.jsx)(`option`,{value:`override`,children:`Override with this product's charge, including ₹0`})]})]})]}),(0,W.jsx)(`p`,{children:`A positive product handling fee always takes priority. Select override if this item should have zero extra fee regardless of category rules.`})]}),(0,W.jsxs)(`section`,{className:`rv-variant-editor`,children:[(0,W.jsx)(`h2`,{children:`Color, size & variant prices`}),(0,W.jsx)(`p`,{children:`Every combination is a separate stocked SKU. Assign different color photos and selling prices.`}),(0,W.jsxs)(`p`,{children:[`Category options: `,(a?.variant_attributes||[]).join(`, `)||`Set options in Edit Category first.`]}),(0,W.jsx)(`div`,{className:`rv-variant-table`,children:M.map((e,t)=>(0,W.jsxs)(`div`,{className:`rv-variant-row`,children:[(0,W.jsxs)(`div`,{className:`rv-variant-fields`,children:[(a?.variant_attributes?.length?a.variant_attributes:[`color`,`size`]).map(n=>(0,W.jsxs)(`label`,{children:[n[0].toUpperCase()+n.slice(1),(0,W.jsx)(`input`,{value:String(e[n]||``),onChange:e=>N(r=>r.map((r,i)=>i===t?{...r,[n]:e.target.value}:r))})]},n)),(0,W.jsxs)(`label`,{children:[`Selling price (₹)`,(0,W.jsx)(`input`,{type:`number`,min:`0`,step:`0.01`,value:e.price??l.price,onChange:e=>N(n=>n.map((n,r)=>r===t?{...n,price:Number(e.target.value)}:n))})]}),(0,W.jsxs)(`label`,{children:[`Units in stock`,(0,W.jsx)(`input`,{type:`number`,min:`0`,step:`1`,value:e.stock_quantity??0,onChange:e=>N(n=>n.map((n,r)=>r===t?{...n,stock_quantity:Number(e.target.value)}:n))})]}),(0,W.jsxs)(`label`,{children:[`Additional delivery fee (₹)`,(0,W.jsx)(`input`,{type:`number`,min:`0`,step:`0.01`,value:e.delivery_extra_fee??0,onChange:e=>N(n=>n.map((n,r)=>r===t?{...n,delivery_extra_fee:Number(e.target.value)}:n))})]}),(0,W.jsxs)(`label`,{children:[`Image URL`,(0,W.jsx)(`input`,{placeholder:`Choose an existing media URL or paste HTTPS`,value:e.image_url||``,onChange:e=>N(n=>n.map((n,r)=>r===t?{...n,image_url:e.target.value}:n))})]}),(0,W.jsxs)(`label`,{children:[`Upload this variant's image`,(0,W.jsx)(`input`,{type:`file`,accept:`image/png,image/jpeg,image/webp`,onChange:e=>{let n=e.target.files?.[0];ee(e=>{let r={...e};return n?r[t]=n:delete r[t],r})}})]})]}),e.image_url&&(0,W.jsx)(`img`,{className:`rv-variant-preview`,src:e.image_url,alt:`Variant ${t+1}`}),(0,W.jsx)(`button`,{type:`button`,className:`ca-button secondary small`,onClick:()=>{N(e=>e.filter((e,n)=>n!==t)),ee({})},children:`Remove variant`})]},t))}),(0,W.jsx)(`button`,{type:`button`,className:`ca-button secondary`,onClick:()=>N(e=>[...e,{price:Number(l.price)||0,stock_quantity:0,delivery_extra_fee:0,color:``,size:``,image_url:``}]),children:`+ Add variant`}),(0,W.jsx)(`small`,{children:`Leave empty for a standard single-SKU product. Variants are orderable independently.`})]}),(0,W.jsxs)(`div`,{className:`ca-actions end`,children:[(0,W.jsx)(U,{className:`ca-button secondary`,to:`/admin/catalog`,children:`Cancel`}),(0,W.jsx)(`button`,{className:`ca-button primary`,type:`submit`,disabled:O||!d||!l.name.trim()||!l.price.trim(),children:O?`Saving…`:n?`Save Item Changes`:`Add Product`})]})]})})})}):(0,W.jsx)(`main`,{className:`ca-page`,children:(0,W.jsxs)(`section`,{className:`ca-empty`,children:[(0,W.jsx)(`h1`,{children:`Category unavailable`}),(0,W.jsx)(`p`,{children:A||`The selected category was not found.`}),(0,W.jsx)(U,{className:`ca-button secondary`,to:`/admin/catalog`,children:`Back to Catalogue`})]})})}var Rs=class extends Error{status;code;loginUrl;constructor(e,t,n=``,r=``){super(t),this.name=`PaymentTransactionsApiError`,this.status=e,this.code=n,this.loginUrl=r}};function zs(e){let t=new URLSearchParams;Object.entries(e).forEach(([e,n])=>{n==null||String(n).trim()===``||t.set(e,String(n))});let n=t.toString();return n?`?${n}`:``}async function Bs(e={}){let t=await fetch(`/react/api/admin/payment-transactions${zs(e)}`,{credentials:`include`,headers:{Accept:`application/json`}}),n={};try{n=await t.json()}catch{n={}}if(!t.ok||n.success===!1)throw new Rs(t.status,String(n.message||`Unable to load payment transactions.`),String(n.code||``),String(n.login_url||``));return n}function Vs(e={}){return`/react/api/admin/payment-transactions/export.csv${zs({status:e.status,search:e.search,from_date:e.from_date,to_date:e.to_date})}`}var Hs=`
  .pt-toolbar {
    display: grid;
    grid-template-columns: minmax(220px, 1.5fr) repeat(3, minmax(150px, .7fr)) auto;
    gap: 12px;
    align-items: end;
  }

  .pt-field {
    display: grid;
    gap: 7px;
  }

  .pt-field span {
    font-size: .78rem;
    font-weight: 700;
    color: #626856;
  }

  .pt-field input,
  .pt-field select {
    width: 100%;
    min-height: 42px;
    padding: 9px 11px;
    border: 1px solid #d9ddcc;
    border-radius: 10px;
    background: #fff;
    color: #242815;
    font: inherit;
  }

  .pt-table-wrap {
    width: 100%;
    overflow-x: auto;
    border: 1px solid #e1e4d8;
    border-radius: 16px;
    background: #fff;
  }

  .pt-table {
    width: 100%;
    min-width: 1180px;
    border-collapse: collapse;
  }

  .pt-table th,
  .pt-table td {
    padding: 13px 14px;
    border-bottom: 1px solid #eceee6;
    text-align: left;
    vertical-align: top;
    font-size: .86rem;
  }

  .pt-table th {
    background: #f7f8f3;
    color: #505644;
    font-size: .72rem;
    text-transform: uppercase;
    letter-spacing: .05em;
  }

  .pt-table tr:last-child td {
    border-bottom: 0;
  }

  .pt-order-link {
    color: #33371b;
    font-weight: 700;
    text-decoration: none;
  }

  .pt-subtle {
    display: block;
    margin-top: 4px;
    color: #767b6b;
    font-size: .76rem;
    overflow-wrap: anywhere;
  }

  .pt-id-stack {
    display: grid;
    gap: 7px;
    min-width: 235px;
  }

  .pt-id-row {
    display: grid;
    grid-template-columns: 66px minmax(0, 1fr) auto;
    gap: 7px;
    align-items: center;
  }

  .pt-id-label {
    color: #767b6b;
    font-size: .68rem;
    font-weight: 800;
    text-transform: uppercase;
  }

  .pt-id-value {
    color: #242815;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: .74rem;
    overflow-wrap: anywhere;
  }

  .pt-copy {
    border: 1px solid #d9ddcc;
    border-radius: 8px;
    padding: 4px 7px;
    background: #fff;
    color: #33371b;
    cursor: pointer;
    font-size: .67rem;
    font-weight: 800;
  }

  .pt-copy:hover { background: #f1f3e9; }

  .pt-track-note {
    margin: 12px 0 0;
    padding: 12px 14px;
    border: 1px solid #dfe3d3;
    border-radius: 12px;
    background: #f7f8f3;
    color: #5f6555;
    font-size: .79rem;
    line-height: 1.45;
  }

  .pt-error-text {
    max-width: 340px;
    color: #9f2f2f;
    font-size: .78rem;
    line-height: 1.4;
  }

  .pt-status {
    display: inline-flex;
    padding: 5px 9px;
    border-radius: 999px;
    font-size: .72rem;
    font-weight: 800;
    text-transform: capitalize;
  }

  .pt-status.success { background:#e8f6ea; color:#216c2e; }
  .pt-status.failed { background:#fdeaea; color:#9a2828; }
  .pt-status.created { background:#fff3d9; color:#8a6200; }
  .pt-status.cancelled { background:#efefef; color:#575757; }
  .pt-status.other { background:#edf0f5; color:#4c5667; }

  @media (max-width: 1080px) {
    .pt-toolbar {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .pt-toolbar {
      grid-template-columns: 1fr;
    }
  }
`;function Us(e,t=`INR`){return new Intl.NumberFormat(`en-IN`,{style:`currency`,currency:String(t||`INR`),maximumFractionDigits:2}).format(Number(e||0))}function Ws(e){let t=String(e||``).trim();if(!t)return`—`;let n=new Date(t);return Number.isNaN(n.getTime())?t:n.toLocaleString(`en-IN`,{dateStyle:`medium`,timeStyle:`short`})}function Gs(){let e=V(),t=B(),[n,r]=(0,x.useState)(`all`),[i,a]=(0,x.useState)(``),[o,s]=(0,x.useState)(``),[c,l]=(0,x.useState)(``),[u,d]=(0,x.useState)({status:`all`,limit:250}),[f,p]=(0,x.useState)(null),[m,h]=(0,x.useState)(!0),[g,_]=(0,x.useState)(``),[v,y]=(0,x.useState)(``),b=(0,x.useCallback)(async()=>{h(!0),_(``);try{let e=await Bs(u);p(e)}catch(n){if(n instanceof Rs&&n.status===401){e(`${n.loginUrl||`/react/login`}?next=${encodeURIComponent(t.pathname)}`,{replace:!0});return}_(n instanceof Error?n.message:`Unable to load payment transactions.`)}finally{h(!1)}},[u,t.pathname,e]);(0,x.useEffect)(()=>{b()},[b]);async function S(e){let t=String(e||``).trim();if(t)try{await navigator.clipboard.writeText(t),y(t),window.setTimeout(()=>{y(e=>e===t?``:e)},1500)}catch{_(`Unable to copy the Razorpay ID. Please copy it manually.`)}}function C(e){e.preventDefault(),d({status:n,search:i.trim(),from_date:o,to_date:c,limit:250})}function w(){r(`all`),a(``),s(``),l(``),d({status:`all`,limit:250})}let T=(0,x.useMemo)(()=>Vs(u),[u]),E=f?.summary;return(0,W.jsxs)(`main`,{className:`ca-page`,children:[(0,W.jsx)(`style`,{children:Hs}),(0,W.jsxs)(`div`,{className:`ca-page-container`,children:[(0,W.jsxs)(`section`,{className:`ca-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`ca-eyebrow`,children:`Payments & analytics`}),(0,W.jsx)(`h1`,{children:`Payment Transactions`}),(0,W.jsx)(`p`,{children:`Track every Razorpay payment using the exact Payment ID (pay_...), Razorpay Order ID (order_...), Fruveto order ID, or internal transaction ID, alongside success/failure and email status.`})]}),(0,W.jsxs)(`div`,{className:`ca-actions`,children:[(0,W.jsx)(U,{className:`ca-button secondary`,to:`/admin`,children:`Admin Dashboard`}),(0,W.jsx)(`a`,{className:`ca-button primary`,href:T,children:`Export CSV`})]})]}),(0,W.jsxs)(`section`,{className:`ca-stat-grid`,children:[(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:E?.total_records||0}),(0,W.jsx)(`span`,{children:`Total events`})]}),(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:E?.created||0}),(0,W.jsx)(`span`,{children:`Created payments`})]}),(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:E?.successful||0}),(0,W.jsx)(`span`,{children:`Successful payments`})]}),(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:E?.failed||0}),(0,W.jsx)(`span`,{children:`Failed payments`})]}),(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:Us(E?.successful_amount||0,`INR`)}),(0,W.jsx)(`span`,{children:`Successful value`})]}),(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:E?.unique_razorpay_payments||0}),(0,W.jsx)(`span`,{children:`Razorpay payments tracked`})]}),(0,W.jsxs)(`article`,{children:[(0,W.jsx)(`strong`,{children:E?.email_sent||0}),(0,W.jsx)(`span`,{children:`Confirmation emails sent`})]})]}),(0,W.jsxs)(`section`,{className:`ca-card`,children:[(0,W.jsxs)(`form`,{className:`pt-toolbar`,onSubmit:C,children:[(0,W.jsxs)(`label`,{className:`pt-field`,children:[(0,W.jsx)(`span`,{children:`Search`}),(0,W.jsx)(`input`,{value:i,placeholder:`Paste pay_..., order_..., PTX ID, order ID, email...`,onChange:e=>a(e.target.value)})]}),(0,W.jsxs)(`label`,{className:`pt-field`,children:[(0,W.jsx)(`span`,{children:`Status`}),(0,W.jsxs)(`select`,{value:n,onChange:e=>r(e.target.value),children:[(0,W.jsx)(`option`,{value:`all`,children:`All`}),(0,W.jsx)(`option`,{value:`created`,children:`Created`}),(0,W.jsx)(`option`,{value:`success`,children:`Successful`}),(0,W.jsx)(`option`,{value:`failed`,children:`Failed`}),(0,W.jsx)(`option`,{value:`cancelled`,children:`Cancelled`})]})]}),(0,W.jsxs)(`label`,{className:`pt-field`,children:[(0,W.jsx)(`span`,{children:`From date`}),(0,W.jsx)(`input`,{type:`date`,value:o,onChange:e=>s(e.target.value)})]}),(0,W.jsxs)(`label`,{className:`pt-field`,children:[(0,W.jsx)(`span`,{children:`To date`}),(0,W.jsx)(`input`,{type:`date`,value:c,onChange:e=>l(e.target.value)})]}),(0,W.jsxs)(`div`,{className:`ca-actions`,children:[(0,W.jsx)(`button`,{className:`ca-button secondary`,type:`button`,onClick:w,children:`Clear`}),(0,W.jsx)(`button`,{className:`ca-button primary`,type:`submit`,children:`Apply`})]})]}),(0,W.jsxs)(`div`,{className:`pt-track-note`,children:[`For support or reconciliation, paste the exact Razorpay `,(0,W.jsx)(`strong`,{children:`pay_...`}),`or `,(0,W.jsx)(`strong`,{children:`order_...`}),` ID into Search. Both are indexed in PostgreSQL and exported as separate CSV columns.`]})]}),g?(0,W.jsx)(`section`,{className:`ca-card`,children:(0,W.jsxs)(`div`,{className:`ca-empty`,children:[(0,W.jsx)(`strong`,{children:`Unable to load transactions`}),(0,W.jsx)(`p`,{children:g}),(0,W.jsx)(`button`,{className:`ca-button primary`,type:`button`,onClick:()=>void b(),children:`Try Again`})]})}):null,(0,W.jsxs)(`section`,{className:`ca-card`,children:[(0,W.jsx)(`div`,{className:`ca-section-heading`,children:(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{children:`Transaction Records`}),(0,W.jsxs)(`p`,{children:[`Showing `,f?.transactions.length||0,` of `,f?.count||0,`matching records.`]})]})}),m?(0,W.jsx)(`div`,{className:`ca-empty compact`,children:`Loading payment transactions…`}):f?.transactions.length?(0,W.jsx)(`div`,{className:`pt-table-wrap`,children:(0,W.jsxs)(`table`,{className:`pt-table`,children:[(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{children:`Time`}),(0,W.jsx)(`th`,{children:`Event`}),(0,W.jsx)(`th`,{children:`Order`}),(0,W.jsx)(`th`,{children:`Customer`}),(0,W.jsx)(`th`,{children:`Amount`}),(0,W.jsx)(`th`,{children:`Razorpay Tracking`}),(0,W.jsx)(`th`,{children:`Email`}),(0,W.jsx)(`th`,{children:`Details`})]})}),(0,W.jsx)(`tbody`,{children:f.transactions.map(e=>(0,W.jsxs)(`tr`,{children:[(0,W.jsxs)(`td`,{children:[Ws(e.event_at||e.created_at),(0,W.jsx)(`span`,{className:`pt-subtle`,children:e.id})]}),(0,W.jsxs)(`td`,{children:[(0,W.jsx)(`span`,{className:`pt-status ${e.status_group||`other`}`,children:e.status_group||e.status||`other`}),(0,W.jsx)(`span`,{className:`pt-subtle`,children:e.status})]}),(0,W.jsxs)(`td`,{children:[e.order_id?(0,W.jsx)(U,{className:`pt-order-link`,to:`/orders/${encodeURIComponent(e.order_id)}`,children:e.order_number||e.order_id}):`—`,(0,W.jsx)(`span`,{className:`pt-subtle`,children:e.order_id})]}),(0,W.jsxs)(`td`,{children:[(0,W.jsx)(`strong`,{children:e.customer_name||`Customer`}),(0,W.jsx)(`span`,{className:`pt-subtle`,children:e.user_email||`—`})]}),(0,W.jsxs)(`td`,{children:[(0,W.jsx)(`strong`,{children:Us(e.amount,e.currency||`INR`)}),(0,W.jsx)(`span`,{className:`pt-subtle`,children:e.payment_method||e.provider||`—`})]}),(0,W.jsx)(`td`,{children:(0,W.jsxs)(`div`,{className:`pt-id-stack`,children:[(0,W.jsxs)(`div`,{className:`pt-id-row`,children:[(0,W.jsx)(`span`,{className:`pt-id-label`,children:`Payment`}),(0,W.jsx)(`span`,{className:`pt-id-value`,children:e.razorpay_payment_id||`—`}),e.razorpay_payment_id?(0,W.jsx)(`button`,{className:`pt-copy`,type:`button`,onClick:()=>void S(e.razorpay_payment_id||``),children:v===e.razorpay_payment_id?`Copied`:`Copy`}):null]}),(0,W.jsxs)(`div`,{className:`pt-id-row`,children:[(0,W.jsx)(`span`,{className:`pt-id-label`,children:`Order`}),(0,W.jsx)(`span`,{className:`pt-id-value`,children:e.razorpay_order_id||`—`}),e.razorpay_order_id?(0,W.jsx)(`button`,{className:`pt-copy`,type:`button`,onClick:()=>void S(e.razorpay_order_id||``),children:v===e.razorpay_order_id?`Copied`:`Copy`}):null]}),(0,W.jsxs)(`div`,{className:`pt-id-row`,children:[(0,W.jsx)(`span`,{className:`pt-id-label`,children:`Internal`}),(0,W.jsx)(`span`,{className:`pt-id-value`,children:e.id}),(0,W.jsx)(`button`,{className:`pt-copy`,type:`button`,onClick:()=>void S(e.id),children:v===e.id?`Copied`:`Copy`})]})]})}),(0,W.jsxs)(`td`,{children:[(0,W.jsx)(`span`,{className:`pt-status ${e.email_status===`sent`?`success`:e.email_status===`failed`?`failed`:`other`}`,children:e.email_status||`not applicable`}),e.email_error?(0,W.jsx)(`span`,{className:`pt-subtle`,children:e.email_error}):null]}),(0,W.jsx)(`td`,{children:e.failure_reason?(0,W.jsx)(`div`,{className:`pt-error-text`,children:e.failure_reason}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`strong`,{children:e.gateway_status||`Recorded`}),(0,W.jsx)(`span`,{className:`pt-subtle`,children:e.collector_business_name||`Rudraamshika Store`})]})})]},e.id))})]})}):(0,W.jsx)(`div`,{className:`ca-empty compact`,children:`No payment transaction records match these filters.`})]})]})]})}var Ks={success:!0,authenticated:!0,items:[],count:0,totals:{subtotal:0,delivery_fee:0,total:0},currency_symbol:`₹`,currency_code:`INR`,csrf_token:``},qs=`
  @import url("https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");
  .react-cart-page {
    --cart-olive: #33371b;
    --cart-olive-hover: #454b24;
    --cart-olive-soft: #eef0e6;
    --cart-ink: #242815;
    --cart-muted: #626856;
    --cart-border: #d9ddcc;
    --cart-page-gutter: clamp(10px, 2vw, 36px);
    width: 100%;
    padding: 32px var(--cart-page-gutter) 56px;
    box-sizing: border-box;
    min-width: 0;
    overflow-x: clip;
    background: #f7f7f2;
    color: var(--cart-ink);
    font-family: "Nunito", Arial, Helvetica, sans-serif;
  }

  .react-cart-page *,
  .react-cart-page *::before,
  .react-cart-page *::after {
    box-sizing: border-box;
    font-family: "Nunito", Arial, Helvetica, sans-serif !important;
  }

  .cart-page-heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 24px;
  }

  .cart-page-eyebrow {
    display: block;
    margin-bottom: 8px;
    color: var(--cart-olive);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .cart-page-heading h1 {
    margin: 0;
    color: var(--cart-ink);
    font-size: clamp(2rem, 4vw, 3.3rem);
    line-height: 1.05;
    letter-spacing: -0.045em;
    font-weight: 600;
  }

  .cart-page-heading p {
    margin: 10px 0 0;
    color: var(--cart-muted);
    font-size: 1rem;
  }

  .cart-page-button {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 11px 18px;
    border: 1px solid transparent;
    border-radius: 12px;
    font: inherit;
    font-size: 0.92rem;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition:
      transform 150ms ease,
      background-color 150ms ease,
      border-color 150ms ease,
      color 150ms ease;
  }

  .cart-page-button:hover {
    transform: translateY(-1px);
  }

  .cart-page-button:disabled {
    cursor: not-allowed;
    opacity: 0.62;
    transform: none;
  }

  .cart-page-checkout-warning {
    margin: 10px 0 0;
    color: #9a3412;
    font-size: 0.82rem;
    font-weight: 700;
    line-height: 1.4;
    text-align: center;
  }

  .cart-checkout-type-note {
    display: grid;
    gap: 5px;
    margin: 0 0 16px;
    padding: 12px 13px;
    border: 1px solid var(--cart-border);
    border-radius: 12px;
    background: #fafaf6;
    color: var(--cart-muted);
    font-size: 0.78rem;
    line-height: 1.4;
  }

  .cart-checkout-type-note strong {
    color: var(--cart-ink);
  }

  .cart-checkout-type-note.invalid {
    border-color: #fed7aa;
    background: #fff7ed;
    color: #9a3412;
  }

  .cart-subscription-expired {
    margin: 0 0 3px;
    padding: 9px 10px;
    border: 1px solid #fecaca;
    border-radius: 9px;
    background: #fff1f2;
    color: #a01828;
    font-size: 0.72rem;
    font-weight: 700;
    line-height: 1.35;
  }

  .cart-page-button:focus-visible,
  .cart-page-quantity-controls button:focus-visible,
  .cart-page-quantity-controls input:focus-visible,
  .cart-page-update-button:focus-visible,
  .cart-page-remove:focus-visible {
    outline: 3px solid rgba(51, 55, 27, 0.24);
    outline-offset: 3px;
  }

  .cart-page-button-primary {
    border-color: var(--cart-olive);
    background: var(--cart-olive);
    color: #ffffff;
    box-shadow: 0 10px 24px rgba(51, 55, 27, 0.2);
  }

  .cart-page-button-primary:hover {
    border-color: var(--cart-olive-hover);
    background: var(--cart-olive-hover);
    color: #ffffff;
  }

  .cart-page-button-secondary {
    border-color: var(--cart-border);
    background: #ffffff;
    color: var(--cart-olive);
  }

  .cart-page-button-secondary:hover {
    border-color: var(--cart-olive);
    background: var(--cart-olive-soft);
  }

  .cart-page-button-full {
    width: 100%;
  }

  .cart-page-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(300px, 390px);
    align-items: start;
    gap: 24px;
  }

  .cart-page-card {
    border: 1px solid var(--cart-border);
    border-radius: 22px;
    background: #ffffff;
    box-shadow: 0 18px 46px rgba(51, 55, 27, 0.08);
  }

  .cart-page-list {
    overflow: hidden;
  }

  .cart-page-row {
    display: grid;
    grid-template-columns: 190px minmax(0, 1fr) minmax(235px, 275px) 130px;
    align-items: center;
    gap: 22px;
    padding: 24px 22px 24px 24px;
    border-bottom: 1px solid var(--cart-border);
  }

  .cart-page-row:last-of-type {
    border-bottom: 0;
  }

  .cart-page-image {
    width: 190px;
    aspect-ratio: 4 / 5;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    align-self: center;
    overflow: hidden;
    border: 1px solid var(--cart-border);
    border-radius: 22px;
    background: #f7f7f2;
    box-shadow: 0 16px 34px rgba(51, 55, 27, 0.12);
    font-size: 2.7rem;
  }

  .cart-page-image img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    object-position: center;
  }

  .cart-page-product {
    min-width: 0;
  }

  .cart-subscription-badge {
    display: inline-flex;
    width: fit-content;
    margin-bottom: 7px;
    padding: 5px 9px;
    border-radius: 999px;
    background: var(--cart-olive-soft);
    color: var(--cart-olive);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .cart-subscription-details {
    display: grid;
    gap: 7px;
    margin-top: 12px;
    padding: 12px;
    border: 1px solid var(--cart-border);
    border-radius: 12px;
    background: #fafaf6;
  }

  .cart-fulfillment-details {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
    margin: 12px 0 0;
  }

  .cart-fulfillment-details > div {
    min-width: 0;
    min-height: 54px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 8px 10px;
    border: 1px solid var(--cart-border);
    border-radius: 11px;
    background: var(--cart-olive-soft);
  }

  .cart-fulfillment-details dt {
    margin: 0 0 3px;
    color: var(--cart-muted);
    font-size: 0.61rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .cart-fulfillment-details dd {
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--cart-ink);
    font-size: 0.73rem;
    font-weight: 700;
    line-height: 1.3;
  }

  .cart-delivery-time-checklist {
    min-width: 0;
    margin: 12px 0 0;
    padding: 12px;
    border: 1px solid var(--cart-border);
    border-radius: 12px;
    background: #ffffff;
  }

  .cart-global-delivery-time {
    margin: 0 0 18px;
    padding: 14px;
    border: 1px solid var(--cart-border);
    border-radius: 12px;
    background: #fafaf6;
  }

  .cart-global-delivery-time .cart-delivery-time-help {
    max-width: none;
  }

  .cart-global-delivery-time .cart-delivery-time-options {
    max-width: none;
  }

  .cart-delivery-time-checklist legend {
    padding: 0 5px;
    color: var(--cart-ink);
    font-size: 0.78rem;
    font-weight: 700;
  }

  .cart-delivery-time-help {
    margin: 0 0 9px !important;
    color: var(--cart-muted) !important;
    font-size: 0.73rem !important;
  }

  .cart-delivery-time-options {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .cart-delivery-time-option {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-height: 38px;
    padding: 8px 11px;
    border: 1px solid var(--cart-border);
    border-radius: 10px;
    background: var(--cart-olive-soft);
    color: var(--cart-ink);
    font-size: 0.76rem;
    font-weight: 700;
    cursor: pointer;
  }

  .cart-delivery-time-option.selected {
    border-color: var(--cart-olive);
    background: var(--cart-olive);
    color: #ffffff;
  }

  .cart-delivery-time-option.unavailable {
    cursor: not-allowed;
    opacity: 0.48;
  }

  .cart-delivery-time-option input {
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: var(--cart-olive);
  }

  .cart-delivery-time-save-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 10px;
  }

  .cart-delivery-time-save {
    min-height: 38px;
    padding: 8px 16px;
    border: 1px solid var(--cart-olive);
    border-radius: 10px;
    background: var(--cart-olive);
    color: #ffffff;
    font: inherit;
    font-size: 0.78rem;
    font-weight: 700;
    cursor: pointer;
    transition:
      background-color 150ms ease,
      border-color 150ms ease,
      opacity 150ms ease;
  }

  .cart-delivery-time-save:hover:not(:disabled) {
    border-color: var(--cart-olive-hover);
    background: var(--cart-olive-hover);
  }

  .cart-delivery-time-save:disabled {
    cursor: not-allowed;
    opacity: 0.48;
  }

  .cart-delivery-time-saving {
    color: var(--cart-olive);
    font-size: 0.72rem;
    font-weight: 700;
  }

  .cart-subscription-line {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: var(--cart-muted);
    font-size: 0.78rem;
  }

  .cart-subscription-line strong {
    color: var(--cart-ink);
    text-align: right;
  }

  .cart-subscription-items,
  .cart-subscription-dates {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 3px;
  }

  .cart-subscription-chip {
    padding: 5px 8px;
    border-radius: 8px;
    background: var(--cart-olive-soft);
    color: var(--cart-muted);
    font-size: 0.7rem;
    font-weight: 600;
  }

  .cart-page-product small {
    color: var(--cart-olive);
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.055em;
    text-transform: uppercase;
  }

  .cart-page-product h2 {
    margin: 6px 0 5px;
    overflow-wrap: anywhere;
    color: var(--cart-ink);
    font-size: 1.23rem;
    font-weight: 600;
    line-height: 1.25;
  }

  .cart-page-product p {
    margin: 0 0 9px;
    color: var(--cart-muted);
    font-size: 0.88rem;
  }

  .cart-page-product > strong {
    color: var(--cart-ink);
    font-size: 1.02rem;
  }

  .cart-page-quantity {
    min-width: 0;
    width: 100%;
    max-width: 275px;
    align-self: center;
    justify-self: end;
  }

  .cart-page-quantity > label {
    display: block;
    margin-bottom: 8px;
    color: var(--cart-muted);
    font-size: 0.76rem;
    font-weight: 600;
  }

  .cart-page-quantity-controls {
    display: grid;
    grid-template-columns: 42px minmax(58px, 1fr) 42px;
    gap: 7px;
  }

  .cart-page-quantity-controls button,
  .cart-page-quantity-controls input {
    width: 100%;
    min-height: 42px;
    border: 1px solid var(--cart-border);
    border-radius: 10px;
    background: #ffffff;
    color: var(--cart-ink);
    font: inherit;
    font-weight: 600;
    text-align: center;
  }

  .cart-page-quantity-controls button {
    cursor: pointer;
  }

  .cart-page-quantity-controls button:hover:not(:disabled) {
    border-color: var(--cart-olive);
    background: var(--cart-olive-soft);
    color: var(--cart-olive);
  }

  .cart-page-quantity-controls button:disabled,
  .cart-page-quantity-controls input:disabled {
    cursor: wait;
    opacity: 0.6;
  }

  .cart-page-update-button {
    width: 100%;
    min-height: 37px;
    margin-top: 8px;
    padding: 8px 12px;
    border: 1px solid var(--cart-border);
    border-radius: 10px;
    background: var(--cart-olive-soft);
    color: var(--cart-olive);
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
  }

  .cart-page-update-button:hover:not(:disabled) {
    border-color: var(--cart-olive);
    background: var(--cart-olive);
    color: #ffffff;
  }

  .cart-page-total {
    min-width: 118px;
    display: flex;
    align-items: center;
    align-self: center;
    justify-self: end;
    flex-direction: column;
    gap: 6px;
    padding: 8px 2px;
    text-align: center;
  }

  .cart-page-total span {
    color: var(--cart-muted);
    font-size: 0.75rem;
    font-weight: 600;
  }

  .cart-page-total strong {
    color: var(--cart-ink);
    font-size: 1.1rem;
  }

  .cart-page-remove {
    width: 36px;
    height: 36px;
    min-width: 36px;
    margin-top: 7px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 1px solid #e4c5bf;
    border-radius: 9px;
    background: #fff8f6;
    color: #a63325;
    cursor: pointer;
    transition:
      background .18s ease,
      border-color .18s ease,
      transform .18s ease;
  }

  .cart-page-remove:hover:not(:disabled) {
    border-color: #a63325;
    background: #fff0ec;
    transform: translateY(-1px);
  }

  .cart-page-remove:disabled {
    cursor: not-allowed;
    opacity: .55;
  }

  .cart-page-remove svg {
    width: 17px;
    height: 17px;
    display: block;
  }


  .cart-page-summary {
    position: sticky;
    top: 94px;
    padding: 24px;
  }

  .cart-page-summary h2 {
    margin: 0 0 20px;
    color: var(--cart-ink);
    font-size: 1.35rem;
    font-weight: 600;
  }

  .cart-page-summary-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    padding: 12px 0;
    color: var(--cart-muted);
    border-bottom: 1px solid var(--cart-border);
  }

  .cart-page-summary-line strong {
    color: var(--cart-ink);
  }

  .cart-page-summary-line-grand {
    margin-bottom: 20px;
    padding: 18px 0;
    border-bottom: 0;
    color: var(--cart-ink);
    font-size: 1.1rem;
    font-weight: 600;
  }

  .cart-page-summary-line-grand strong {
    color: var(--cart-olive);
    font-size: 1.35rem;
  }

  .cart-delivery-pricing-note {
    display: grid;
    gap: 7px;
    margin: 2px 0 18px;
    padding: 13px 14px;
    border: 1px solid var(--cart-border);
    border-radius: 12px;
    background: var(--cart-olive-soft);
    color: var(--cart-muted);
    font-size: 0.76rem;
    line-height: 1.42;
  }

  .cart-delivery-pricing-note strong {
    color: var(--cart-ink);
  }

  .cart-delivery-pricing-breakdown {
    display: grid;
    gap: 5px;
    padding-top: 2px;
  }

  .cart-delivery-pricing-breakdown > span {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .cart-delivery-pricing-breakdown b {
    flex: 0 0 auto;
    color: var(--cart-ink);
  }

  .cart-page-alert {
    margin-bottom: 20px;
    padding: 14px 16px;
    border: 1px solid;
    border-radius: 12px;
    font-size: 0.9rem;
    font-weight: 650;
  }

  .cart-page-alert-error {
    border-color: #fecaca;
    background: #fff1f2;
    color: #a01828;
  }

  .cart-page-alert-success {
    border-color: var(--cart-border);
    background: var(--cart-olive-soft);
    color: var(--cart-olive);
  }

  .cart-page-loading,
  .cart-page-empty {
    padding: 58px 24px;
    border: 1px solid var(--cart-border);
    border-radius: 22px;
    background: #ffffff;
    box-shadow: 0 18px 46px rgba(51, 55, 27, 0.08);
    text-align: center;
  }

  .cart-page-loading {
    color: var(--cart-muted);
    font-weight: 600;
  }

  .cart-page-empty > div {
    font-size: 4rem;
  }

  .cart-page-empty h2 {
    margin: 14px 0 8px;
    color: var(--cart-ink);
    font-size: 1.7rem;
    font-weight: 600;
  }

  .cart-page-empty p {
    margin: 0 auto 24px;
    max-width: 520px;
    color: var(--cart-muted);
  }

  @media (max-width: 1180px) {
    .react-cart-page {
      width: 100%;
      max-width: none;
      padding-top: 28px;
      padding-right: var(--cart-page-gutter);
      padding-bottom: 50px;
      padding-left: var(--cart-page-gutter);
    }

    .cart-page-layout {
      grid-template-columns: 1fr 330px;
    }

    .cart-page-row {
      grid-template-columns: 142px minmax(180px, 1fr) 210px 120px;
      gap: 18px;
      padding: 18px;
    }

    .cart-page-image {
      width: 142px;
      aspect-ratio: 4 / 5;
      height: auto;
    }

    .cart-page-quantity {
      max-width: 210px;
    }

    .cart-fulfillment-details {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 940px) {
    .cart-page-layout {
      grid-template-columns: 1fr;
    }

    .cart-page-summary {
      position: static;
    }

    .cart-page-row {
      grid-template-columns: 126px minmax(0, 1fr) 190px;
    }

    .cart-page-image {
      width: 126px;
    }

    .cart-page-quantity {
      max-width: 190px;
    }

    .cart-page-total {
      grid-column: 2 / -1;
      align-items: center;
      flex-direction: row;
      justify-content: space-between;
      padding-top: 12px;
      border-top: 1px dashed var(--cart-border);
      text-align: left;
    }
  }

  @media (max-width: 700px) {
    .react-cart-page {
      padding-top: 14px;
      padding-right: var(--cart-page-gutter);
      padding-bottom: 34px;
      padding-left: var(--cart-page-gutter);
    }

    .cart-page-heading {
      align-items: stretch;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 14px;
    }

    .cart-page-heading .cart-page-button {
      width: 100%;
    }

    .cart-page-layout {
      gap: 14px;
    }

    .cart-page-card {
      border-radius: 16px;
      box-shadow: 0 10px 28px rgba(51, 55, 27, 0.07);
    }

    /* Mobile product card: keep the image and basic product copy together at
       the top, then let delivery details use the full card width. */
    .cart-page-row {
      grid-template-columns: 104px minmax(0, 1fr);
      align-items: start;
      gap: 10px 12px;
      padding: 14px;
    }

    .cart-page-image {
      grid-column: 1;
      grid-row: 1 / span 4;
      width: 104px;
      aspect-ratio: 4 / 5;
      height: auto;
      align-self: start;
      border-radius: 14px;
      box-shadow: 0 10px 22px rgba(51, 55, 27, 0.10);
    }

    /* Flatten the product wrapper only on mobile so its children can be placed
       cleanly in the two-column card grid without changing desktop markup. */
    .cart-page-product {
      display: contents;
    }

    .cart-page-product > small,
    .cart-page-product > h2,
    .cart-page-product > p,
    .cart-page-product > strong,
    .cart-subscription-badge {
      grid-column: 2;
      min-width: 0;
    }

    .cart-page-product > small {
      align-self: end;
      margin-top: 1px;
      font-size: 0.66rem;
      line-height: 1.1;
    }

    .cart-page-product h2 {
      margin: 0;
      font-size: 1.10rem;
      line-height: 1.12;
    }

    .cart-page-product p {
      margin: 0;
      font-size: 0.78rem;
      line-height: 1.25;
    }

    .cart-page-product > strong {
      margin-top: 1px;
      font-size: 1rem;
      line-height: 1.1;
    }

    .cart-fulfillment-details,
    .cart-delivery-time-checklist,
    .cart-subscription-details {
      grid-column: 1 / -1;
      width: 100%;
      margin-top: 4px;
    }

    .cart-fulfillment-details {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
    }

    .cart-fulfillment-details > div {
      min-height: 56px;
      padding: 8px 9px;
      border-radius: 10px;
    }

    .cart-fulfillment-details dt {
      font-size: 0.56rem;
      letter-spacing: 0.045em;
    }

    .cart-fulfillment-details dd {
      font-size: 0.70rem;
      line-height: 1.2;
    }

    .cart-delivery-time-checklist {
      padding: 11px;
      border-radius: 12px;
    }

    .cart-global-delivery-time {
      margin-bottom: 16px;
      padding: 12px;
      border-radius: 12px;
    }

    .cart-delivery-time-checklist legend {
      font-size: 0.82rem;
    }

    .cart-delivery-time-help {
      margin-bottom: 9px !important;
      font-size: 0.70rem !important;
      line-height: 1.3;
    }

    .cart-delivery-time-options {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }

    .cart-delivery-time-option {
      width: 100%;
      min-height: 40px;
      justify-content: center;
      padding: 8px 7px;
      border-radius: 9px;
      font-size: 0.76rem;
    }

    .cart-delivery-time-save-row {
      display: block;
      margin-top: 9px;
    }

    .cart-delivery-time-save {
      width: 100%;
      min-height: 41px;
      padding: 9px 12px;
      border-radius: 9px;
      font-size: 0.78rem;
    }

    .cart-delivery-time-saving {
      display: block;
      margin-top: 6px;
      text-align: center;
    }

    .cart-page-quantity,
    .cart-page-total {
      grid-column: 1 / -1;
      max-width: none;
      width: 100%;
      justify-self: stretch;
    }

    .cart-page-quantity {
      margin-top: 2px;
    }

    .cart-page-quantity > label {
      margin-bottom: 6px;
      font-size: 0.73rem;
    }

    .cart-page-quantity-controls {
      grid-template-columns: 42px minmax(70px, 1fr) 42px;
      gap: 6px;
    }

    .cart-page-quantity-controls button,
    .cart-page-quantity-controls input {
      min-height: 40px;
      border-radius: 9px;
    }

    .cart-page-update-button {
      min-height: 39px;
      margin-top: 7px;
      border-radius: 9px;
    }

    .cart-page-total {
      align-items: center;
      flex-direction: row;
      justify-content: space-between;
      padding: 11px 0 0;
      border-top: 1px dashed var(--cart-border);
      text-align: left;
    }

  }

  @media (max-width: 460px) {
    .react-cart-page {
      --cart-page-gutter: 10px;
    }

    .cart-page-row {
      grid-template-columns: 96px minmax(0, 1fr);
      gap: 9px 11px;
      padding: 12px;
    }

    .cart-page-image {
      width: 96px;
      border-radius: 13px;
    }

    .cart-page-product h2 {
      font-size: 1.04rem;
    }

    .cart-fulfillment-details {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }

    .cart-fulfillment-details > div {
      min-height: 54px;
      padding: 7px 8px;
    }

    .cart-fulfillment-details dd {
      font-size: 0.66rem;
    }

    .cart-delivery-time-checklist {
      padding: 10px;
    }
  }

  /* ================================================================
     CART PAGE — SAME HORIZONTAL GUTTER AS PUBLIC ORDER PAGE
     ================================================================ */
  @media (min-width: 1700px) {
    .react-cart-page {
      --cart-page-gutter: clamp(32px, 2.5vw, 96px);
    }
  }

  @media (max-width: 1439px) {
    .react-cart-page {
      --cart-page-gutter: clamp(12px, 1.8vw, 24px);
    }
  }

  @media (max-width: 900px) {
    .react-cart-page {
      --cart-page-gutter: clamp(10px, 2vw, 18px);
    }
  }

  @media (max-width: 700px) {
    .react-cart-page {
      --cart-page-gutter: 10px;
    }
  }

  @media (max-width: 460px) {
    .react-cart-page {
      --cart-page-gutter: 10px;
    }
  }

  .react-cart-page,
  .cart-page-heading,
  .cart-page-layout,
  .cart-page-alert,
  .cart-page-loading,
  .cart-page-empty {
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
  }

  .cart-page-heading,
  .cart-page-layout,
  .cart-page-alert,
  .cart-page-loading,
  .cart-page-empty {
    width: 100%;
    margin-left: 0;
    margin-right: 0;
  }

`;function Js(e){return`${`http://46.202.167.27:5050/`.replace(/\/$/,``)}${e}`}function Ys(e){let t=String(e||``).trim();return t?t.startsWith(`http://`)||t.startsWith(`https://`)||t.startsWith(`data:`)||t.startsWith(`//`)?t:Js(t.startsWith(`/`)?t:`/${t}`):``}function Xs(e,t){return`${e}${Number(t||0).toFixed(2)}`}function Zs(e){return String(e||``).trim().replace(/[-_]+/g,` `).replace(/\b\w/g,e=>e.toUpperCase())}function Qs(e){return String(e.delivery_type||``).toLowerCase()===`instant_delivery`}function $s(e){let t=e;return!!(t.is_subscription||t.item_type===`subscription`)}function ec(e){return $s(e)?`subscription`:`standard`}function tc(e){return e===`subscription`?`Subscription`:`Product delivery timeline`}function nc(){let e=new Intl.DateTimeFormat(`en-CA`,{timeZone:`Asia/Kolkata`,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(new Date),t=Object.fromEntries(e.map(e=>[e.type,e.value]));return`${t.year}-${t.month}-${t.day}`}function rc(e){let t=String(e||``).trim();if(!t)return``;let n=t.match(/^(\d{4})-(\d{2})-(\d{2})/);if(n)return`${n[1]}-${n[2]}-${n[3]}`;let r=new Date(t);if(Number.isNaN(r.getTime()))return``;let i=new Intl.DateTimeFormat(`en-CA`,{timeZone:`Asia/Kolkata`,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(r),a=Object.fromEntries(i.map(e=>[e.type,e.value]));return`${a.year}-${a.month}-${a.day}`}function ic(e){if(!$s(e))return!1;let t=e,n=nc();if((Array.isArray(t.delivery_dates)?t.delivery_dates.map(e=>rc(e)).filter(Boolean):[]).some(e=>e<n))return!0;let r=rc(t.subscription_start_date);return!!(r&&r<n)}function ac(e){let t=String(e||``).trim();if(!t)return``;let n=t.match(/^(\d{4})-(\d{2})-(\d{2})$/),r=n?new Date(Number(n[1]),Number(n[2])-1,Number(n[3]),12):new Date(t);return Number.isNaN(r.getTime())?t:new Intl.DateTimeFormat(`en-IN`,{weekday:`short`,day:`2-digit`,month:`short`,year:`numeric`,timeZone:`Asia/Kolkata`}).format(r)}function oc(e){let t=e,n=(Array.isArray(t.available_delivery_time_slots)?t.available_delivery_time_slots:[]).filter(e=>e===`morning`||e===`evening`);if(n.length)return[...new Set(n)];let r=String(t.available_delivery_time_slot||t.delivery_time_slot||`both`).toLowerCase();return r===`morning`?[`morning`]:r===`evening`?[`evening`]:[`morning`,`evening`]}function sc(e){let t=e,n=oc(e);if(Array.isArray(t.customer_selected_delivery_time_slots)){let e=t.customer_selected_delivery_time_slots.filter(e=>(e===`morning`||e===`evening`)&&n.includes(e));return e.length===1?[e[0]]:[]}if(Array.isArray(t.selected_delivery_time_slots)){let e=t.selected_delivery_time_slots.filter(e=>(e===`morning`||e===`evening`)&&n.includes(e));return e.length===1?[e[0]]:[]}let r=String(t.delivery_time_slot||``).toLowerCase();return r===`morning`&&n.includes(`morning`)?[`morning`]:r===`evening`&&n.includes(`evening`)?[`evening`]:[]}function cc(e){let t=e;return[{label:`Product type`,value:t.product_type?Zs(t.product_type):``},{label:`Estimated delivery`,value:ac(t.promised_delivery_date)}].filter(e=>e.value)}function lc(e){return String(e.cart_line_id||e.item_id)}function uc(e,t){if(!t.size)return e;let n=e.items.filter(e=>t.has(lc(e)));if(!n.length)return e;let r=e.items.filter(e=>!t.has(lc(e))),i=n.reduce((e,t)=>e+Number(t.subtotal||t.price*t.quantity||0),0),a=Math.max(0,Number(e.count||0)-n.reduce((e,t)=>e+Number(t.quantity||0),0)),o=Math.max(0,Number(e.totals.subtotal||0)-i),s=r.length?Number(e.totals.delivery_fee||0):0;return{...e,items:r,count:a,totals:{...e.totals,subtotal:o,delivery_fee:s,total:Math.max(0,o+s)}}}function dc(e){return e}function fc(e){let t=e.filter(e=>!Qs(e));if(!t.length)return``;let n=sc(t[0]);if(n.length!==1)return``;let r=n[0];return t.every(e=>{let t=sc(e);return t.length===1&&t[0]===r})?r:``}function pc(){let e=V(),t=B(),[n,r]=(0,x.useState)(()=>zi()||Ks),[i,a]=(0,x.useState)(()=>Object.fromEntries((zi()?.items||[]).map(e=>[lc(e),Math.max(1,Math.min(99,Number(e.quantity||1)))]))),[o,s]=(0,x.useState)(()=>fc(zi()?.items||[])),[c,l]=(0,x.useState)(()=>!zi()),[u,d]=(0,x.useState)(``),[f,p]=(0,x.useState)(``),[m,h]=(0,x.useState)(null),[g,_]=(0,x.useState)(()=>new Set),v=(0,x.useRef)(new Set),y=(0,x.useRef)(Promise.resolve()),b=(0,x.useRef)(0),S=(0,x.useRef)(n.csrf_token||``),C=(0,x.useMemo)(()=>uc(n,g),[n,g]),w=g.size>0,T=(0,x.useCallback)((e,t=!0)=>{r(e),S.current=e.csrf_token||S.current,a(Object.fromEntries(e.items.map(e=>[lc(e),Math.max(1,Math.min(99,Number(e.quantity||1)))]))),s(fc(e.items)),t&&window.dispatchEvent(new Event(`cart-updated`))},[]),E=(0,x.useCallback)((e,t)=>{let n=new Set(v.current);t?n.add(e):n.delete(e),v.current=n,_(n)},[]),D=(0,x.useCallback)(n=>{if(n instanceof K){if(n.status===401||n.code===`AUTH_REQUIRED`){let r=encodeURIComponent(`${t.pathname}${t.search}`);e(`${n.loginUrl||`/react/login`}?next=${r}`,{replace:!0});return}n.csrfToken&&(S.current=n.csrfToken);let r=n.errors.length?` ${n.errors.join(` `)}`:``;d(`${n.message}${r}`);return}d(n instanceof Error?n.message:`Unable to update your cart.`)},[t.pathname,t.search,e]);(0,x.useEffect)(()=>{let e=!1,t=b.current;return Hi().then(n=>{!e&&b.current===t&&T(n,!1)}).catch(n=>{!e&&b.current===t&&D(n)}).finally(()=>{e||l(!1)}),()=>{e=!0}},[T,D]);async function O(e,t){if(!v.current.size){b.current+=1,d(``),p(``);try{let n=S.current;if(!n){let e=await Hi();T(e,!1),n=e.csrf_token}try{let r=await e(n);T(r),p(r.message||t)}catch(n){if(n instanceof K&&n.code===`CSRF_FAILED`){let n=await Hi();T(n);let r=await e(n.csrf_token);T(r),p(r.message||t);return}throw n}}catch(e){D(e)}}}function k(e){return i[lc(e)]??e.quantity}function A(e,t){let n=C?.items?.find(t=>lc(t)===e)?.available_quantity,r=Number.isFinite(Number(n))&&n!==void 0?Math.min(99,Math.max(1,Number(n))):99;a(n=>({...n,[e]:Math.max(1,Math.min(r,t||1))}))}async function j(e,t){m||v.current.size||(h({itemId:lc(e),action:t}),await O(n=>Wi(lc(e),{action:t},n),`Cart quantity updated.`),h(null))}async function M(e,t){e.preventDefault(),!(m||v.current.size)&&(h({itemId:lc(t),action:`update`}),await O(e=>Wi(lc(t),{action:`set`,quantity:k(t)},e),`Cart quantity updated.`),h(null))}function N(e){let t=lc(e);if(!t||v.current.has(t)||m)return;b.current+=1,d(``),p(``),E(t,!0);let n=async()=>{try{let e=S.current;if(!e){let t=await Hi();T(t,!1),e=t.csrf_token}let n;try{n=await Gi(t,e)}catch(e){if(!(e instanceof K)||e.code!==`CSRF_FAILED`)throw e;let r=await Hi();T(r,!1),n=await Gi(t,r.csrf_token)}T(n),p(n.message||`Item removed from your cart.`)}catch(e){try{T(await Hi(),!1)}catch{}D(e)}finally{E(t,!1)}},r=y.current.then(n,n);y.current=r.catch(()=>{})}function P(e){return m?.itemId===e}let ee=C.items.filter(e=>!Qs(e));[`morning`,`evening`].filter(e=>ee.every(t=>oc(t).includes(e))),fc(C.items),m?.itemId===`__global_delivery_time__`&&m.action;let F=Array.from(new Set(C.items.map(e=>ec(e)))),I=F.length>1,te=C.items.filter(ic).length>0,ne=F[0],re=I||te||!!m||w,ie=I?`Historical subscription orders and regular products need separate checkouts. All regular products can be ordered together.`:te?`A historical subscription date has passed. Remove the item and start a new schedule.`:``,L=C.totals,R=L.delivery_distance_km===null||L.delivery_distance_km===void 0?null:Number(L.delivery_distance_km),ae=R!==null&&Number.isFinite(R);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:qs}),(0,W.jsxs)(`main`,{className:`react-cart-page`,children:[u?(0,W.jsx)(`div`,{className:`cart-page-alert cart-page-alert-error`,role:`alert`,children:u}):null,f?(0,W.jsx)(`div`,{className:`cart-page-alert cart-page-alert-success`,role:`status`,children:f}):null,w?(0,W.jsxs)(`div`,{className:`cart-page-alert cart-page-alert-success`,role:`status`,children:[`Removing `,g.size===1?`item`:`items`,`… Recalculating totals. Checkout will be available when saved.`]}):null,c?(0,W.jsx)(`section`,{className:`cart-page-loading`,children:`Loading your cart…`}):C.items.length?(0,W.jsxs)(`div`,{className:`cart-page-layout`,children:[(0,W.jsx)(`section`,{className:`cart-page-card cart-page-list`,children:C.items.map(e=>{let t=Ys(e.image_url),n=lc(e),r=dc(e),i=$s(e),a=ic(e),o=cc(e),s=P(n),c=k(e);return(0,W.jsxs)(`article`,{className:`cart-page-row`,children:[(0,W.jsx)(`div`,{className:`cart-page-image`,children:t?(0,W.jsx)(`img`,{src:t,alt:e.name,loading:`lazy`}):(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`📦`})}),(0,W.jsxs)(`div`,{className:`cart-page-product`,children:[i?(0,W.jsx)(`span`,{className:`cart-subscription-badge`,children:`Subscription`}):null,(0,W.jsx)(`small`,{children:e.category_name}),(0,W.jsx)(`h2`,{children:e.name}),(0,W.jsxs)(`p`,{children:[e.size||`Standard`,` ·`,` `,e.unit_label||`item`]}),(0,W.jsx)(`strong`,{children:Xs(C.currency_symbol,e.price)}),o.length?(0,W.jsx)(`dl`,{className:`cart-fulfillment-details`,"aria-label":`${e.name} product and delivery details`,children:o.map(e=>(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`dt`,{children:e.label}),(0,W.jsx)(`dd`,{children:e.value})]},e.label))}):null,i?(0,W.jsxs)(`div`,{className:`cart-subscription-details`,children:[a?(0,W.jsx)(`div`,{className:`cart-subscription-expired`,role:`alert`,children:`This saved subscription schedule contains a past date. Remove this item and add the subscription again before checkout.`}):null,(0,W.jsxs)(`div`,{className:`cart-subscription-line`,children:[(0,W.jsx)(`span`,{children:`Plan`}),(0,W.jsx)(`strong`,{children:String(r.subscription_plan_code||`subscription`).replace(`_`,` `)})]}),(0,W.jsxs)(`div`,{className:`cart-subscription-line`,children:[(0,W.jsx)(`span`,{children:`Deliveries`}),(0,W.jsx)(`strong`,{children:r.delivery_count||r.delivery_dates?.length||r.subscription_days||0})]}),(0,W.jsxs)(`div`,{className:`cart-subscription-line`,children:[(0,W.jsx)(`span`,{children:`Starts`}),(0,W.jsx)(`strong`,{children:r.subscription_start_date||`—`})]}),r.subscription_combination_name?(0,W.jsxs)(`div`,{className:`cart-subscription-line`,children:[(0,W.jsx)(`span`,{children:`Combination`}),(0,W.jsx)(`strong`,{children:r.subscription_combination_name})]}):null,r.included_catalog_items?.length?(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`cart-subscription-line`,children:(0,W.jsx)(`span`,{children:`Included items`})}),(0,W.jsx)(`div`,{className:`cart-subscription-items`,children:r.included_catalog_items.map((e,t)=>(0,W.jsxs)(`span`,{className:`cart-subscription-chip`,children:[e.name,e.unit_label?` · ${e.unit_label}`:``,Number(e.quantity||1)>1?` × ${e.quantity}`:``]},`${e.item_id||e.name}-${t}`))})]}):null,r.complimentary_items?.length?(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`cart-subscription-line`,children:(0,W.jsx)(`span`,{children:`Complimentary items`})}),(0,W.jsx)(`div`,{className:`cart-subscription-items`,children:r.complimentary_items.map((e,t)=>(0,W.jsxs)(`span`,{className:`cart-subscription-chip`,children:[e.name,e.unit_label?` · ${e.unit_label}`:``]},`${e.item_id||e.name}-${t}`))})]}):null,r.delivery_dates?.length?(0,W.jsxs)(`details`,{children:[(0,W.jsxs)(`summary`,{children:[`View all `,r.delivery_dates.length,` `,`delivery dates`]}),(0,W.jsx)(`div`,{className:`cart-subscription-dates`,children:r.delivery_dates.map((e,t)=>(0,W.jsxs)(`span`,{className:`cart-subscription-chip`,children:[t+1,`. `,e]},`${e}-${t}`))})]}):null]}):null]}),(0,W.jsxs)(`form`,{className:`cart-page-quantity`,onSubmit:t=>void M(t,e),children:[(0,W.jsx)(`label`,{htmlFor:`quantity-${n}`,children:`Quantity`}),(0,W.jsxs)(`div`,{className:`cart-page-quantity-controls`,children:[(0,W.jsx)(`button`,{type:`button`,"aria-label":`Decrease ${e.name} quantity`,disabled:s||!!m||w,onClick:()=>void j(e,`decrease`),children:`−`}),(0,W.jsx)(`input`,{id:`quantity-${n}`,type:`number`,min:`1`,max:e.available_quantity===void 0?99:Math.min(99,e.available_quantity),value:c,disabled:s||!!m||w,inputMode:`numeric`,onChange:e=>A(n,Number(e.target.value))}),(0,W.jsx)(`button`,{type:`button`,"aria-label":`Increase ${e.name} quantity`,disabled:s||!!m||w||c>=Math.min(99,e.available_quantity??99),onClick:()=>void j(e,`increase`),children:`+`})]}),(0,W.jsx)(`button`,{className:`cart-page-update-button`,type:`submit`,disabled:s||!!m||w||c===e.quantity,children:m?.itemId===n&&m.action===`update`?`Updating…`:`Update Quantity`})]}),(0,W.jsxs)(`div`,{className:`cart-page-total`,children:[(0,W.jsx)(`span`,{children:`Subtotal`}),(0,W.jsx)(`strong`,{children:Xs(C.currency_symbol,e.subtotal)}),(0,W.jsx)(`button`,{className:`cart-page-remove`,type:`button`,disabled:s||!!m,onClick:()=>N(e),"aria-label":m?.itemId===n&&m.action===`remove`?`Removing ${e.name}`:`Delete ${e.name} from cart`,title:m?.itemId===n&&m.action===`remove`?`Removing…`:`Delete item`,children:m?.itemId===n&&m.action===`remove`?(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`…`}):(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,W.jsx)(`path`,{d:`M3 6h18`}),(0,W.jsx)(`path`,{d:`M8 6V4h8v2`}),(0,W.jsx)(`path`,{d:`M19 6l-1 14H6L5 6`}),(0,W.jsx)(`path`,{d:`M10 11v5`}),(0,W.jsx)(`path`,{d:`M14 11v5`})]})})]})]},n)})}),(0,W.jsxs)(`aside`,{className:`cart-page-card cart-page-summary`,children:[(0,W.jsx)(`h2`,{children:`Order Summary`}),(0,W.jsxs)(`div`,{className:`cart-checkout-type-note${I?` invalid`:``}`,children:[(0,W.jsx)(`strong`,{children:`Delivery`}),(0,W.jsx)(`span`,{children:I?F.map(tc).join(` + `):ne?tc(ne):`—`}),I?(0,W.jsx)(`span`,{children:`Remove the other delivery types to continue.`}):null]}),(0,W.jsxs)(`div`,{className:`cart-page-summary-line`,children:[(0,W.jsx)(`span`,{children:`Subtotal`}),(0,W.jsx)(`strong`,{children:Xs(C.currency_symbol,C.totals.subtotal)})]}),(0,W.jsxs)(`div`,{className:`cart-page-summary-line`,children:[(0,W.jsx)(`span`,{children:`Delivery`}),(0,W.jsx)(`strong`,{children:C.totals.delivery_fee>0?Xs(C.currency_symbol,C.totals.delivery_fee):`Free`})]}),(0,W.jsxs)(`div`,{className:`cart-delivery-pricing-note`,"aria-label":`Delivery charges`,children:[(0,W.jsx)(`strong`,{children:`Delivery charges`}),(0,W.jsxs)(`span`,{children:[L.delivery_free_threshold&&L.delivery_free_threshold>0?`Free standard delivery on orders of ${Xs(C.currency_symbol,L.delivery_free_threshold)} or more.`:`Delivery charges are calculated from the store's current rates.`,Number(L.delivery_product_surcharge||0)>0?` Special handling: ${Xs(C.currency_symbol,Number(L.delivery_product_surcharge||0))}.`:``,Number(L.delivery_regular_discount||0)>0?` Shipping discount: ${Xs(C.currency_symbol,Number(L.delivery_regular_discount||0))}.`:``]}),Number(L.delivery_distance_fee||0)>0?(0,W.jsxs)(`span`,{children:[`Extra distance fee: `,Xs(C.currency_symbol,Number(L.delivery_distance_fee||0))]}):null,!ae&&Number(L.delivery_extra_per_km||0)>0?(0,W.jsx)(`span`,{children:`Any applicable distance charges are confirmed after address selection.`}):null]}),(0,W.jsxs)(`div`,{className:`cart-page-summary-line cart-page-summary-line-grand`,children:[(0,W.jsx)(`span`,{children:w?`Recalculating total…`:ae?`Total`:`Estimated total`}),(0,W.jsx)(`strong`,{children:Xs(C.currency_symbol,C.totals.total)})]}),null,(0,W.jsx)(`button`,{className:`cart-page-button cart-page-button-primary cart-page-button-full`,type:`button`,disabled:re,"aria-describedby":ie?`cart-checkout-warning`:void 0,onClick:()=>e(`/store/checkout?mode=cart`),children:`Proceed to Checkout`}),ie?(0,W.jsx)(`p`,{className:`cart-page-checkout-warning`,id:`cart-checkout-warning`,role:`status`,children:ie}):null]})]}):(0,W.jsxs)(`section`,{className:`cart-page-empty`,children:[(0,W.jsx)(`div`,{"aria-hidden":`true`,children:`🛒`}),(0,W.jsx)(`h2`,{children:`Your cart is empty`}),(0,W.jsx)(`p`,{children:`Explore our products and add your favourites.`}),(0,W.jsx)(U,{className:`cart-page-button cart-page-button-primary`,to:`/`,children:`Browse Products`})]})]})]})}var mc={recipient_name:``,phone:``,alternate_phone:``,address_line1:``,address_line2:``,landmark:``,city:``,state:``,postal_code:``,country:`India`,address_type:`home`,latitude:``,longitude:``,is_default:!1},hc=`
  @import url("https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");
  .react-checkout-page {
    --checkout-olive: #33371b;
    --checkout-olive-hover: #454b24;
    --checkout-olive-soft: #eef0e6;
    --checkout-ink: #242815;
    --checkout-muted: #626856;
    --checkout-border: #d9ddcc;
    --checkout-page-gutter: clamp(10px, 2vw, 36px);
    width: 100%;
    min-height: 100vh;
    padding: 28px var(--checkout-page-gutter) 64px;
    box-sizing: border-box;
    min-width: 0;
    overflow-x: clip;
    background: #f7f7f2;
    color: var(--checkout-ink);
    font-family: "Nunito", Arial, Helvetica, sans-serif;
  }

  .react-checkout-page *,
  .react-checkout-page *::before,
  .react-checkout-page *::after {
    box-sizing: border-box;
    font-family: "Nunito", Arial, Helvetica, sans-serif !important;
  }

  .react-checkout-page > form,
  .react-checkout-page > .checkout-alert,
  .react-checkout-page > .checkout-loading,
  .react-checkout-page > .checkout-empty {
    width: 100%;
    max-width: none;
    margin-left: 0;
    margin-right: 0;
  }

  .react-checkout-page,
  .checkout-page-layout,
  .checkout-page-main,
  .checkout-page-card,
  .checkout-summary,
  .checkout-alert,
  .checkout-loading,
  .checkout-empty {
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
  }

  .checkout-page-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(350px, 390px);
    align-items: start;
    gap: clamp(24px, 2.2vw, 36px);
  }

  .checkout-page-main {
    display: grid;
    gap: 20px;
  }

  .checkout-page-card {
    padding: 26px 28px;
    border: 1px solid var(--checkout-border);
    border-radius: 20px;
    background: #ffffff;
    box-shadow: 0 14px 36px rgba(51, 55, 27, 0.075);
  }

  .checkout-step-title {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    margin-bottom: 20px;
  }

  .checkout-step-number {
    width: 38px;
    height: 38px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    border-radius: 12px;
    background: var(--checkout-olive);
    color: #ffffff;
    font-weight: 600;
  }

  .checkout-step-copy {
    min-width: 0;
    flex: 1;
  }

  .checkout-step-copy h2 {
    margin: 0;
    color: var(--checkout-ink);
    font-size: 1.35rem;
    font-weight: 600;
  }

  .checkout-step-copy p {
    margin: 5px 0 0;
    color: var(--checkout-muted);
    line-height: 1.5;
  }

  .checkout-manage-link {
    align-self: center;
    color: var(--checkout-olive);
    font-size: 0.84rem;
    font-weight: 600;
    text-decoration: none;
  }

  .checkout-manage-link:hover {
    color: var(--checkout-olive-hover);
    text-decoration: underline;
  }

  .checkout-mode-option {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 13px 0;
    color: var(--checkout-ink);
    font-size: 0.9rem;
    font-weight: 600;
  }

  .checkout-mode-option input,
  .checkout-payment-option input,
  .checkout-checks input,
  .checkout-terms input {
    width: 18px;
    height: 18px;
    flex: 0 0 auto;
    accent-color: var(--checkout-olive);
  }

  .checkout-saved-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 13px;
    margin-bottom: 18px;
  }

  .checkout-saved-address {
    display: flex;
    align-items: flex-start;
    gap: 11px;
    padding: 16px;
    border: 1px solid var(--checkout-border);
    border-radius: 15px;
    background: #fafaf6;
    cursor: pointer;
  }

  .checkout-saved-address.selected {
    border-color: var(--checkout-olive);
    background: var(--checkout-olive-soft);
    box-shadow: 0 0 0 3px rgba(51, 55, 27, 0.12);
  }

  .checkout-saved-address input {
    width: 17px;
    height: 17px;
    margin-top: 2px;
    accent-color: var(--checkout-olive);
  }

  .checkout-saved-copy {
    min-width: 0;
  }

  .checkout-address-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .checkout-address-top strong {
    color: var(--checkout-ink);
  }

  .checkout-address-type {
    padding: 4px 8px;
    border-radius: 999px;
    background: var(--checkout-olive-soft);
    color: var(--checkout-olive);
    font-size: 0.66rem;
    font-weight: 600;
    text-transform: capitalize;
  }

  .checkout-saved-copy p {
    margin: 7px 0 0;
    color: var(--checkout-muted);
    font-size: 0.82rem;
    line-height: 1.45;
  }

  .checkout-gps-valid,
  .checkout-gps-missing {
    display: block;
    margin-top: 8px;
    font-size: 0.72rem;
    font-weight: 600;
  }

  .checkout-gps-valid {
    color: var(--checkout-olive);
  }

  .checkout-gps-missing {
    color: #b42332;
  }

  .checkout-new-address {
    margin-top: 13px;
    padding-top: 18px;
    border-top: 1px solid var(--checkout-border);
  }

  .checkout-location-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    margin-bottom: 10px;
    padding: 16px;
    border: 1px solid var(--checkout-border);
    border-radius: 15px;
    background: var(--checkout-olive-soft);
  }

  .checkout-location-card strong {
    color: var(--checkout-ink);
  }

  .checkout-location-card p {
    margin: 5px 0 0;
    color: var(--checkout-muted);
    font-size: 0.84rem;
  }

  .checkout-button {
    min-height: 42px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 10px 16px;
    border: 1px solid transparent;
    border-radius: 11px;
    font: inherit;
    font-size: 0.86rem;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition:
      transform 150ms ease,
      background-color 150ms ease,
      border-color 150ms ease;
  }

  .checkout-button:hover {
    transform: translateY(-1px);
  }

  .checkout-button:disabled {
    cursor: wait;
    opacity: 0.62;
    transform: none;
  }

  .checkout-button:focus-visible,
  .checkout-field input:focus-visible,
  .checkout-field select:focus-visible,
  .checkout-coupon-input:focus-visible,
  .checkout-saved-address:focus-within,
  .checkout-payment-option:focus-within {
    outline: 3px solid rgba(51, 55, 27, 0.24);
    outline-offset: 3px;
  }

  .checkout-button-primary {
    border-color: var(--checkout-olive);
    background: var(--checkout-olive);
    color: #ffffff;
    box-shadow: 0 10px 24px rgba(51, 55, 27, 0.2);
  }

  .checkout-button-primary:hover {
    border-color: var(--checkout-olive-hover);
    background: var(--checkout-olive-hover);
    color: #ffffff;
  }

  .checkout-button-secondary {
    border-color: var(--checkout-border);
    background: #ffffff;
    color: var(--checkout-olive);
  }

  .checkout-button-secondary:hover {
    border-color: var(--checkout-olive);
    background: var(--checkout-olive-soft);
  }

  .checkout-button-full {
    width: 100%;
  }

  .checkout-location-status {
    min-height: 21px;
    margin-bottom: 12px;
    color: var(--checkout-muted);
    font-size: 0.82rem;
    font-weight: 600;
  }

  .checkout-location-status.success {
    color: var(--checkout-olive);
  }

  .checkout-location-status.error {
    color: #b42332;
  }

  .checkout-address-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
  }

  .checkout-field {
    display: grid;
    gap: 7px;
    color: var(--checkout-ink);
    font-size: 0.82rem;
    font-weight: 600;
  }

  .checkout-field-wide {
    grid-column: 1 / -1;
  }

  .checkout-field input,
  .checkout-field select {
    width: 100%;
    min-height: 45px;
    padding: 10px 12px;
    border: 1px solid var(--checkout-border);
    border-radius: 10px;
    background: #ffffff;
    color: var(--checkout-ink);
    font: inherit;
    font-weight: 500;
    outline: none;
  }

  .checkout-field input:focus,
  .checkout-field select:focus {
    border-color: var(--checkout-olive);
    box-shadow: 0 0 0 3px rgba(51, 55, 27, 0.16);
  }

  .checkout-checks {
    display: flex;
    flex-wrap: wrap;
    gap: 18px;
    margin-top: 17px;
  }

  .checkout-checks label {
    display: flex;
    align-items: center;
    gap: 9px;
    color: var(--checkout-ink);
    font-size: 0.84rem;
    font-weight: 600;
  }

  .checkout-payment-list {
    display: grid;
    gap: 12px;
  }

  .checkout-payment-option {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 17px;
    border: 1px solid var(--checkout-border);
    border-radius: 15px;
    background: #fafaf6;
    cursor: pointer;
  }

  .checkout-payment-option.selected {
    border-color: var(--checkout-olive);
    background: var(--checkout-olive-soft);
  }

  .checkout-payment-option strong {
    color: var(--checkout-ink);
  }

  .checkout-payment-option p {
    margin: 6px 0 0;
    color: var(--checkout-muted);
    font-size: 0.84rem;
    line-height: 1.48;
  }

  .checkout-subscription-payment-note {
    margin: 0;
    padding: 13px 15px;
    border: 1px solid #d9ddcc;
    border-radius: 13px;
    background: #f7f8f1;
    color: var(--checkout-muted);
    font-size: 0.82rem;
    line-height: 1.45;
  }

  .checkout-subscription-payment-note strong {
    color: var(--checkout-ink);
  }

  .checkout-coupon {
    margin: 17px 0;
    padding: 16px;
    border: 1px solid var(--checkout-border);
    border-radius: 15px;
    background: linear-gradient(145deg, #fafaf6, var(--checkout-olive-soft));
  }

  .checkout-coupon-heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 11px;
  }

  .checkout-coupon-heading strong {
    color: var(--checkout-ink);
    font-size: 0.95rem;
  }

  .checkout-coupon-heading span {
    color: var(--checkout-muted);
    font-size: 0.72rem;
    text-align: right;
  }

  .checkout-coupon-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 9px;
  }

  .checkout-coupon-input {
    width: 100%;
    min-width: 0;
    min-height: 43px;
    padding: 10px 12px;
    border: 1px solid var(--checkout-border);
    border-radius: 10px;
    background: #ffffff;
    color: var(--checkout-ink);
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    outline: none;
  }

  .checkout-coupon-input:focus {
    border-color: var(--checkout-olive);
    box-shadow: 0 0 0 3px rgba(51, 55, 27, 0.16);
  }

  .checkout-coupon-message {
    margin: 10px 0 0;
    font-size: 0.78rem;
    font-weight: 600;
    line-height: 1.45;
  }

  .checkout-coupon-message.success {
    color: var(--checkout-olive);
  }

  .checkout-coupon-message.error {
    color: #b42332;
  }

  .checkout-coupon-applied {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
    margin-top: 11px;
    padding: 11px 12px;
    border: 1px solid var(--checkout-border);
    border-radius: 11px;
    background: var(--checkout-olive-soft);
    color: var(--checkout-olive);
    font-size: 0.78rem;
    line-height: 1.4;
  }

  .checkout-coupon-applied strong {
    display: block;
    color: var(--checkout-olive);
  }

  .checkout-summary-discount,
  .checkout-summary-discount strong {
    color: var(--checkout-olive);
  }

  .checkout-summary {
    position: sticky;
    top: 96px;
    align-self: start;
  }

  .checkout-summary h2 {
    margin: 0 0 18px;
    color: var(--checkout-ink);
    font-size: 1.35rem;
    font-weight: 600;
  }

  .checkout-summary-line {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding: 11px 0;
    border-bottom: 1px solid var(--checkout-border);
    color: var(--checkout-muted);
  }

  .checkout-summary-line strong {
    color: var(--checkout-ink);
    flex: 0 0 auto;
  }

  .checkout-delivery-copy {
    display: grid;
    gap: 3px;
  }

  .checkout-delivery-note {
    color: var(--checkout-muted);
    font-size: 0.7rem;
    font-weight: 500;
    line-height: 1.35;
  }

  .checkout-delivery-note.error {
    color: #b42332;
  }

  .checkout-summary-grand {
    margin-bottom: 17px;
    padding: 17px 0;
    border-bottom: 0;
    color: var(--checkout-ink);
    font-size: 1.08rem;
    font-weight: 600;
  }

  .checkout-summary-grand strong {
    color: var(--checkout-olive);
    font-size: 1.35rem;
  }

  .checkout-terms {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin: 0 0 17px;
    padding: 14px;
    border: 1px solid var(--checkout-border);
    border-radius: 13px;
    background: #fafaf6;
    color: var(--checkout-muted);
    font-size: 0.78rem;
    line-height: 1.5;
  }

  .checkout-alert,
  .checkout-loading,
  .checkout-empty {
    padding: 25px;
    border-radius: 18px;
  }

  .checkout-alert {
    margin-bottom: 20px;
    border: 1px solid #fecaca;
    background: #fff1f2;
    color: #9f1d2d;
    font-weight: 600;
  }

  .checkout-alert ul {
    margin: 9px 0 0;
    padding-left: 20px;
  }

  .checkout-loading,
  .checkout-empty {
    border: 1px solid var(--checkout-border);
    background: #ffffff;
    box-shadow: 0 18px 46px rgba(51, 55, 27, 0.08);
    text-align: center;
  }

  .checkout-empty h2 {
    margin: 0 0 8px;
    color: var(--checkout-ink);
    font-weight: 600;
  }

  .checkout-empty p {
    margin: 0 0 18px;
    color: var(--checkout-muted);
  }

  @media (min-width: 1700px) {
    .react-checkout-page {
      --checkout-page-gutter: clamp(32px, 2.5vw, 96px);
    }
  }

  @media (max-width: 1439px) {
    .react-checkout-page {
      --checkout-page-gutter: clamp(12px, 1.8vw, 24px);
    }
  }

  @media (max-width: 900px) {
    .react-checkout-page {
      --checkout-page-gutter: clamp(10px, 2vw, 18px);
    }
  }

  @media (max-width: 700px) {
    .react-checkout-page {
      --checkout-page-gutter: 10px;
    }
  }



  @media (min-width: 1440px) {
    .react-checkout-page {
      padding: 34px var(--checkout-page-gutter) 72px;
    }

    .checkout-page-layout {
      grid-template-columns: minmax(0, 1fr) 400px;
      gap: 38px;
    }

    .checkout-page-card {
      padding: 30px 32px;
    }
  }

  @media (min-width: 1101px) and (max-width: 1439px) {
    .react-checkout-page {
      padding: 28px var(--checkout-page-gutter) 58px;
    }

    .checkout-page-layout {
      grid-template-columns: minmax(0, 1fr) 360px;
      gap: 28px;
    }
  }

  @media (min-width: 851px) and (max-width: 1100px) {
    .react-checkout-page {
      padding: 24px var(--checkout-page-gutter) 48px;
    }

    .checkout-page-layout {
      grid-template-columns: minmax(0, 1fr) 320px;
      gap: 20px;
    }

    .checkout-page-card {
      padding: 22px;
    }

    .checkout-saved-grid {
      grid-template-columns: 1fr;
    }

    .checkout-summary {
      top: 84px;
    }
  }

  @media (max-width: 850px) {
    .react-checkout-page {
      padding: 22px var(--checkout-page-gutter) 44px;
    }

    .checkout-page-layout {
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .checkout-summary {
      position: static;
    }

    .checkout-saved-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 650px) {
    .react-checkout-page {
      min-height: 100dvh;
      padding:
        12px
        max(var(--checkout-page-gutter), env(safe-area-inset-right))
        calc(104px + env(safe-area-inset-bottom))
        max(var(--checkout-page-gutter), env(safe-area-inset-left));
      background: #f7f7f2;
    }

    .react-checkout-page > form,
    .react-checkout-page > .checkout-alert,
    .react-checkout-page > .checkout-loading,
    .react-checkout-page > .checkout-empty {
      width: 100%;
      min-width: 0;
    }

    .checkout-page-layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
    }

    .checkout-page-main {
      gap: 12px;
    }

    .checkout-page-card {
      width: 100%;
      min-width: 0;
      padding: 16px;
      border-radius: 17px;
      box-shadow: 0 8px 24px rgba(51, 55, 27, 0.055);
    }

    .checkout-step-title {
      display: grid;
      grid-template-columns: 36px minmax(0, 1fr);
      align-items: start;
      gap: 0 12px;
      margin-bottom: 17px;
    }

    .checkout-step-number {
      grid-column: 1;
      grid-row: 1 / span 2;
      width: 36px;
      height: 36px;
      border-radius: 11px;
      font-size: 0.94rem;
    }

    .checkout-step-copy {
      grid-column: 2;
      min-width: 0;
    }

    .checkout-step-copy h2 {
      font-size: 1.23rem;
      line-height: 1.12;
    }

    .checkout-step-copy p {
      margin-top: 4px;
      font-size: 0.82rem;
      line-height: 1.4;
    }

    .checkout-manage-link {
      grid-column: 2;
      width: fit-content;
      margin: 8px 0 0;
      padding: 6px 10px;
      border: 1px solid var(--checkout-border);
      border-radius: 999px;
      background: #fafaf6;
      font-size: 0.76rem;
      line-height: 1;
      text-decoration: none;
    }

    .checkout-manage-link:hover {
      text-decoration: none;
    }

    .checkout-mode-option {
      min-height: 42px;
      gap: 10px;
      margin: 8px 0;
      font-size: 0.88rem;
      line-height: 1.25;
    }

    .checkout-mode-option input,
    .checkout-payment-option input,
    .checkout-checks input,
    .checkout-terms input,
    .checkout-saved-address input {
      width: 19px;
      height: 19px;
      flex: 0 0 19px;
    }

    .checkout-saved-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 10px;
      margin-bottom: 12px;
    }

    .checkout-saved-address {
      width: 100%;
      min-width: 0;
      gap: 10px;
      padding: 14px;
      border-radius: 14px;
    }

    .checkout-saved-address.selected {
      box-shadow: 0 0 0 2px rgba(51, 55, 27, 0.11);
    }

    .checkout-saved-copy {
      width: 100%;
      min-width: 0;
    }

    .checkout-address-top {
      align-items: center;
      gap: 8px;
    }

    .checkout-address-top strong {
      min-width: 0;
      overflow-wrap: anywhere;
      font-size: 0.92rem;
      line-height: 1.25;
    }

    .checkout-address-type {
      flex: 0 0 auto;
      padding: 4px 7px;
      font-size: 0.62rem;
    }

    .checkout-saved-copy p {
      margin-top: 5px;
      font-size: 0.79rem;
      line-height: 1.38;
      overflow-wrap: anywhere;
    }

    .checkout-gps-valid,
    .checkout-gps-missing {
      margin-top: 7px;
      font-size: 0.68rem;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }

    .checkout-new-address {
      margin-top: 10px;
      padding-top: 14px;
    }

    .checkout-location-card {
      gap: 12px;
      margin-bottom: 8px;
      padding: 14px;
      border-radius: 14px;
    }

    .checkout-location-card strong {
      font-size: 0.9rem;
    }

    .checkout-location-card p {
      font-size: 0.78rem;
      line-height: 1.35;
    }

    .checkout-location-card .checkout-button {
      width: 100%;
    }

    .checkout-location-status {
      min-height: 0;
      margin: 0 0 10px;
      font-size: 0.76rem;
      line-height: 1.35;
    }

    .checkout-address-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
    }

    .checkout-field,
    .checkout-field-wide {
      grid-column: auto;
      gap: 6px;
      min-width: 0;
      font-size: 0.79rem;
    }

    .checkout-field input,
    .checkout-field select {
      min-height: 48px;
      padding: 11px 12px;
      border-radius: 11px;
      font-size: 16px;
    }

    .checkout-checks {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 10px;
      margin-top: 14px;
    }

    .checkout-checks label {
      min-height: 38px;
      align-items: center;
      gap: 9px;
      font-size: 0.8rem;
      line-height: 1.3;
    }

    .checkout-payment-list {
      gap: 10px;
    }

    .checkout-payment-option {
      width: 100%;
      min-width: 0;
      min-height: 68px;
      gap: 11px;
      padding: 14px;
      border-radius: 14px;
    }

    .checkout-payment-option > div {
      min-width: 0;
    }

    .checkout-payment-option strong {
      display: block;
      font-size: 0.91rem;
      line-height: 1.25;
    }

    .checkout-payment-option p {
      margin-top: 5px;
      font-size: 0.77rem;
      line-height: 1.38;
    }

    .checkout-subscription-payment-note {
      padding: 12px;
      font-size: 0.76rem;
    }

    .checkout-summary {
      position: static;
      top: auto;
      align-self: stretch;
      padding: 16px;
    }

    .checkout-summary h2 {
      margin-bottom: 13px;
      font-size: 1.24rem;
    }

    .checkout-summary-line {
      min-width: 0;
      gap: 12px;
      padding: 10px 0;
      font-size: 0.86rem;
      line-height: 1.35;
    }

    .checkout-summary-line > span {
      min-width: 0;
      overflow-wrap: anywhere;
    }

    .checkout-summary-line strong {
      white-space: nowrap;
      font-size: 0.88rem;
    }

    .checkout-coupon {
      margin: 14px 0;
      padding: 13px;
      border-radius: 13px;
    }

    .checkout-coupon-heading {
      align-items: baseline;
      gap: 8px;
      margin-bottom: 9px;
    }

    .checkout-coupon-heading strong {
      font-size: 0.88rem;
    }

    .checkout-coupon-heading span {
      font-size: 0.66rem;
      line-height: 1.2;
    }

    .checkout-coupon-row {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 8px;
    }

    .checkout-coupon-input {
      min-height: 46px;
      padding: 10px 11px;
      border-radius: 10px;
      font-size: 16px;
      letter-spacing: 0.02em;
    }

    .checkout-coupon-row .checkout-button {
      width: auto;
      min-width: 76px;
      min-height: 46px;
      padding-inline: 14px;
    }

    .checkout-coupon-message {
      margin-top: 8px;
      font-size: 0.72rem;
    }

    .checkout-coupon-applied {
      gap: 8px;
      margin-top: 9px;
      padding: 10px;
      font-size: 0.72rem;
    }

    .checkout-summary-grand {
      margin-bottom: 13px;
      padding: 14px 0 12px;
      font-size: 1rem;
    }

    .checkout-summary-grand strong {
      font-size: 1.22rem;
    }

    .checkout-terms {
      gap: 10px;
      margin-bottom: 13px;
      padding: 12px;
      border-radius: 12px;
      font-size: 0.72rem;
      line-height: 1.42;
    }

    .checkout-terms span {
      min-width: 0;
    }

    .checkout-button {
      min-height: 46px;
      border-radius: 11px;
      font-size: 0.83rem;
      -webkit-tap-highlight-color: transparent;
    }

    .checkout-button-full {
      min-height: 50px;
      padding: 12px 14px;
      font-size: 0.84rem;
      line-height: 1.25;
      text-align: center;
    }

    .checkout-alert,
    .checkout-loading,
    .checkout-empty {
      padding: 18px 15px;
      border-radius: 15px;
      font-size: 0.84rem;
      line-height: 1.4;
    }
  }

  @media (max-width: 420px) {
    .react-checkout-page {
      --checkout-page-gutter: 10px;
      padding-top: 10px;
    }

    .checkout-page-card,
    .checkout-summary {
      padding: 14px;
      border-radius: 15px;
    }

    .checkout-step-title {
      grid-template-columns: 34px minmax(0, 1fr);
      gap: 0 10px;
      margin-bottom: 14px;
    }

    .checkout-step-number {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      font-size: 0.88rem;
    }

    .checkout-step-copy h2,
    .checkout-summary h2 {
      font-size: 1.16rem;
    }

    .checkout-step-copy p {
      font-size: 0.78rem;
    }

    .checkout-saved-address,
    .checkout-payment-option {
      padding: 12px;
    }

    .checkout-coupon-heading {
      display: block;
    }

    .checkout-coupon-heading span {
      display: block;
      margin-top: 3px;
      text-align: left;
    }
  }

  @media (max-width: 360px) {
    .react-checkout-page {
      --checkout-page-gutter: 10px;
    }

    .checkout-page-card,
    .checkout-summary {
      padding: 12px;
      border-radius: 14px;
    }

    .checkout-coupon-row {
      grid-template-columns: minmax(0, 1fr);
    }

    .checkout-coupon-row .checkout-button {
      width: 100%;
    }

    .checkout-address-top {
      align-items: flex-start;
      flex-direction: column;
      gap: 6px;
    }

    .checkout-summary-line {
      gap: 8px;
      font-size: 0.82rem;
    }

    .checkout-summary-line strong {
      font-size: 0.84rem;
    }
  }
`,gc=class extends Error{status;code;csrfToken;loginUrl;errors;constructor(e,t){super(String(t.message||`Unable to place this order.`)),this.name=`CheckoutOrderRequestError`,this.status=e,this.code=String(t.code||``),this.csrfToken=String(t.csrf_token||``),this.loginUrl=String(t.login_url||``),this.errors=Array.isArray(t.errors)?t.errors.map(String):[]}},_c=class extends Error{constructor(){super(`Razorpay payment was closed before completion.`),this.name=`RazorpayPaymentDismissedError`}};function vc(e,t){return`${e}${Number(t||0).toFixed(2)}`}function yc(e){return e.latitude!==null&&e.latitude!==void 0&&e.longitude!==null&&e.longitude!==void 0}function bc(e){if(!e||typeof e!=`object`)return!1;let t=e;return t.is_subscription===!0||t.subscription===!0||[t.purchase_type,t.item_type,t.order_type,t.product_type,t.fulfillment_type,t.plan_type,t.subscription_type].some(e=>String(e||``).trim().toLowerCase().includes(`subscription`))?!0:[t.subscription_id,t.subscription_plan_id,t.plan_id,t.subscription_plan,t.subscription_frequency,t.subscription_duration].some(e=>e!=null&&String(e).trim()!==``)}function xc(e){let t=[];if(e.recipient_name.trim().length<2&&t.push(`Enter the recipient's full name.`),e.phone.trim().length<8&&t.push(`Enter a valid contact number.`),e.address_line1.trim()||t.push(`House, flat, building, or street is required.`),e.city.trim()||t.push(`City is required.`),e.state.trim()||t.push(`State is required.`),e.postal_code.trim().length<4&&t.push(`Enter a valid postal code.`),e.latitude.trim()||e.longitude.trim()){let n=Number(e.latitude),r=Number(e.longitude);(!Number.isFinite(n)||n<-90||n>90||!Number.isFinite(r)||r<-180||r>180)&&t.push(`Enter valid coordinates or leave both GPS fields empty.`)}return t}function Sc(e){return new Promise((t,n)=>{navigator.geolocation.getCurrentPosition(t,n,e)})}async function Cc(){try{return await Sc({enableHighAccuracy:!0,timeout:12e3,maximumAge:0})}catch{return Sc({enableHighAccuracy:!1,timeout:12e3,maximumAge:6e4})}}var wc=`https://checkout.razorpay.com/v1/checkout.js`,Tc=null;function Ec(){return window.Razorpay?Promise.resolve():Tc||(Tc=new Promise((e,t)=>{let n=document.querySelector(`script[src="${wc}"]`);if(n){n.addEventListener(`load`,()=>e(),{once:!0}),n.addEventListener(`error`,()=>t(Error(`Unable to load Razorpay Checkout.`)),{once:!0});return}let r=document.createElement(`script`);r.src=wc,r.async=!0,r.onload=()=>e(),r.onerror=()=>t(Error(`Unable to load Razorpay Checkout.`)),document.head.appendChild(r)}),Tc)}async function Dc(e){let t=null;try{t=await e.json()}catch{t=null}if(!e.ok){let e=t&&typeof t==`object`&&`message`in t?String(t.message||`Payment request failed.`):`Payment request failed.`;throw Error(e)}return t}var Oc=class extends Error{payload;constructor(e,t={}){super(e),this.name=`CouponRequestError`,this.payload=t}};async function kc(e,t,n,r){let i=new URLSearchParams({mode:t,coupon_code:n,csrf_token:r}),a=await fetch(e||`/react/api/commerce/checkout/coupon`,{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/x-www-form-urlencoded;charset=UTF-8`,"X-CSRF-Token":r},body:i.toString()}),o={};try{o=await a.json()}catch{o={}}if(!a.ok||o.success===!1)throw new Oc(String(o.message||`Unable to apply this coupon.`),o);if(!o.totals)throw new Oc(`The coupon response does not contain updated totals.`,o);return o}function Ac(e,t){let n=new URLSearchParams;return Object.entries(e).forEach(([e,t])=>{if(t!=null){if(typeof t==`boolean`){n.set(e,t?`true`:`false`);return}n.set(e,String(t))}}),n.set(`csrf_token`,t),n}async function jc(e,t,n){let r=Ac(t,n),i=await fetch(e,{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/x-www-form-urlencoded;charset=UTF-8`,"X-CSRF-Token":n},body:r.toString()}),a={};try{a=await i.json()}catch{a={}}if(!i.ok||a.success===!1)throw new gc(i.status,a);return a}async function Mc(e,t){return jc(`/react/api/commerce/checkout/delivery-quote`,e,t)}async function Nc(e,t){return jc(`/react/api/commerce/checkout/place-order`,e,t)}async function Pc(e,t,n){return jc(`/react/api/commerce/orders/${encodeURIComponent(e)}/coupon`,{coupon_code:t},n)}async function Fc(e){let t=await Dc(await fetch(e,{method:`GET`,credentials:`include`,headers:{Accept:`application/json`}}));if(!t.razorpay?.key_id||!t.razorpay?.order_id||Number(t.razorpay?.amount||0)<=0)throw Error(`Razorpay payment information is incomplete.`);return t}function Ic(e){return new Promise((t,n)=>{if(!window.Razorpay){n(Error(`Razorpay Checkout is unavailable.`));return}let r=!1,i=new window.Razorpay({key:e.razorpay.key_id,amount:Number(e.razorpay.amount),currency:e.razorpay.currency||`INR`,name:e.razorpay.name||`CommerceHub`,description:e.razorpay.description||`Order payment`,order_id:e.razorpay.order_id,prefill:e.razorpay.prefill,theme:{color:`#33371b`},handler:e=>{r=!0,t(e)},modal:{escape:!0,backdropclose:!1,ondismiss:()=>{r||n(new _c)}}});i.on(`payment.failed`,e=>{let t=e.error?.description||e.error?.reason||`Razorpay payment failed.`;n(Error(t))}),i.open()})}async function Lc(e,t,n){let r=new URLSearchParams({csrf_token:n,razorpay_payment_id:t.razorpay_payment_id,razorpay_order_id:t.razorpay_order_id,razorpay_signature:t.razorpay_signature});return Dc(await fetch(`/react/api/commerce/orders/${encodeURIComponent(e)}/razorpay/verify`,{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/x-www-form-urlencoded;charset=UTF-8`,"X-CSRF-Token":n},body:r.toString()}))}async function Rc(e,t,n){let r=new URLSearchParams({csrf_token:n,reason:t});try{await fetch(`/react/api/commerce/orders/${encodeURIComponent(e)}/razorpay/failed`,{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/x-www-form-urlencoded;charset=UTF-8`,"X-CSRF-Token":n},body:r.toString()})}catch{}}function zc(){let e=V(),t=B(),[n]=Fn(),r=n.get(`mode`)===`buy_now`?`buy_now`:`cart`,[i,a]=(0,x.useState)(null),[o,s]=(0,x.useState)(`existing`),[c,l]=(0,x.useState)(``),[u,d]=(0,x.useState)(mc),[f,p]=(0,x.useState)(!0),[m,h]=(0,x.useState)(`razorpay`),[g,_]=(0,x.useState)(``),[v,y]=(0,x.useState)(null),[b,S]=(0,x.useState)(null),[C,w]=(0,x.useState)(null),[T,E]=(0,x.useState)(!1),[D,O]=(0,x.useState)(``),[k,A]=(0,x.useState)(!1),[j,M]=(0,x.useState)(``),[N,P]=(0,x.useState)(``),[ee,F]=(0,x.useState)(!1),[I,te]=(0,x.useState)(!0),[ne,re]=(0,x.useState)(!1),[ie,L]=(0,x.useState)(!1),[R,ae]=(0,x.useState)(``),[oe,se]=(0,x.useState)([]),[ce,le]=(0,x.useState)(``),[ue,de]=(0,x.useState)(``),z=(0,x.useRef)(``),fe=(0,x.useMemo)(()=>!!i?.items.some(bc),[i?.items]),pe=(0,x.useCallback)(n=>{if(n instanceof K||n instanceof gc){if(n.status===401||n.code===`AUTH_REQUIRED`){let r=encodeURIComponent(`${t.pathname}${t.search}`);e(`${n.loginUrl||`/react/login`}?next=${r}`,{replace:!0});return}if(n.code===`CHECKOUT_EMPTY`){e(`/store/cart`,{replace:!0});return}n.csrfToken&&(z.current=n.csrfToken),n.errors.length&&se(n.errors),ae(n.message);return}ae(n instanceof Error?n.message:`Unable to complete checkout.`)},[t.pathname,t.search,e]),me=(0,x.useCallback)(e=>{a(e),w(null),O(``),z.current=e.csrf_token;let t=e.addresses.find(e=>e.is_default&&yc(e))||e.addresses.find(yc)||e.addresses[0];t?(l(t.id),s(`existing`)):s(`new`),d(t=>({...t,recipient_name:t.recipient_name||e.user.full_name||``})),e.items.some(bc)||e.razorpay_payment_enabled?h(`razorpay`):e.cash_on_delivery_enabled&&h(`cash_on_delivery`)},[]),he=(0,x.useCallback)(async()=>{te(!0),ae(``),_(``),y(null),S(null),w(null),O(``),M(``),P(``);try{let e=await ea(r);me(e)}catch(e){pe(e)}finally{te(!1)}},[me,pe,r]);(0,x.useEffect)(()=>{console.info(`[CheckoutPage] coupon UI version 4 loaded`);let e=window.setTimeout(()=>{he()},0);return()=>{window.clearTimeout(e)}},[he]),(0,x.useEffect)(()=>{fe&&m!==`razorpay`&&h(`razorpay`)},[fe,m]);let ge=(0,x.useMemo)(()=>i?.addresses.find(e=>e.id===c)||null,[i?.addresses,c]);(0,x.useEffect)(()=>{if(!i)return;let e=z.current;if(!e)return;let t=null;if(o===`existing`&&ge?t={mode:i.mode,address_mode:`existing`,address_id:ge.id,coupon_code:v?.code||``}:o===`new`&&u.postal_code.trim().length>=4&&(t={mode:i.mode,address_mode:`new`,postal_code:u.postal_code,city:u.city,state:u.state,latitude:u.latitude||void 0,longitude:u.longitude||void 0,coupon_code:v?.code||``}),!t){w(null),E(!1),O(o===`new`?`Enter the delivery pincode to calculate the applicable delivery charge.`:``);return}let n=!1,r=window.setTimeout(()=>{E(!0),O(``),Mc(t,e).then(e=>{n||(e.csrf_token&&(z.current=e.csrf_token),w(e.totals),O(``))}).catch(e=>{n||(w(null),O(e instanceof Error?e.message:`Unable to calculate the delivery charge for this address.`))}).finally(()=>{n||E(!1)})},250);return()=>{n=!0,window.clearTimeout(r)}},[o,v?.code,i,b,u.latitude,u.longitude,u.postal_code,u.city,u.state,ge]);function _e(e){let{name:t}=e.target,n=e.target instanceof HTMLInputElement&&e.target.type===`checkbox`?e.target.checked:e.target.value;d(e=>({...e,[t]:n})),se([]),ae(``)}async function ve(){if(!navigator.geolocation){le(`Location is not supported by this browser.`),de(`error`);return}if(!(window.location.protocol===`https:`||window.location.hostname===`localhost`||window.location.hostname===`127.0.0.1`)){le(`Location access requires HTTPS or localhost.`),de(`error`);return}L(!0),le(`Getting current location…`),de(``);try{let e=await Cc();d(t=>({...t,latitude:e.coords.latitude.toFixed(7),longitude:e.coords.longitude.toFixed(7)})),le(`Location captured with approximately ${Math.round(e.coords.accuracy||0)} metre accuracy.`),de(`success`)}catch{le(`Unable to capture location. Enter coordinates manually.`),de(`error`)}finally{L(!1)}}async function ye(e=!1){if(!i||k||ne)return;let t=e?``:g.trim().toUpperCase();if(!e&&!t){M(`Enter a coupon code.`),P(`error`);return}A(!0),M(``),P(``),ae(``);try{let n=z.current;if(!n){let e=await ea(r);me(e),n=e.csrf_token}let a;try{a=await kc(i.coupon_api_url||`/react/api/commerce/checkout/coupon`,i.mode,t,n)}catch(e){if(e instanceof Oc&&e.payload.code===`CSRF_FAILED`){let e=await ea(r);me(e),z.current=e.csrf_token,a=await kc(i.coupon_api_url||`/react/api/commerce/checkout/coupon`,i.mode,t,e.csrf_token)}else throw e}a.csrf_token&&(z.current=a.csrf_token),S(a.totals),w(null),y(a.coupon),_(a.coupon?.code||``),M(a.message||(e?`Coupon removed.`:`Coupon applied successfully.`)),P(`success`)}catch(e){e instanceof Oc?(e.payload.csrf_token&&(z.current=e.payload.csrf_token),e.payload.totals&&S(e.payload.totals),w(null),y(null),M(e.message),P(`error`)):(M(e instanceof Error?e.message:`Unable to apply this coupon.`),P(`error`))}finally{A(!1)}}function be(){let e=[];return o===`existing`?ge||e.push(`Select a saved delivery address.`):e.push(...xc(u)),ee||e.push(`Accept the stock, delivery, and payment terms.`),fe&&m===`cash_on_delivery`&&e.push(`Cash on Delivery is not available for subscription orders. Please pay online with Razorpay.`),m===`razorpay`&&!i?.razorpay_payment_enabled&&e.push(fe?`Online payment is required for subscription orders, but Razorpay is currently unavailable.`:`Razorpay is currently unavailable.`),m===`cash_on_delivery`&&!i?.cash_on_delivery_enabled&&e.push(`Cash on Delivery is currently unavailable.`),e}async function xe(e){if(!i)throw Error(`Checkout data is unavailable.`);let t=fe?`razorpay`:m;if(fe&&!i.razorpay_payment_enabled)throw Error(`Online payment is required for subscription orders, but Razorpay is currently unavailable.`);return Nc({mode:i.mode,address_mode:o,address_id:o===`existing`?c:void 0,payment_method:t,accept_fulfillment_terms:ee,save_address:o===`new`?f:void 0,...o===`new`?{recipient_name:u.recipient_name,phone:u.phone,alternate_phone:u.alternate_phone,address_line1:u.address_line1,address_line2:u.address_line2,landmark:u.landmark,city:u.city,state:u.state,postal_code:u.postal_code,country:u.country,address_type:u.address_type,latitude:u.latitude,longitude:u.longitude,is_default:u.is_default}:{},coupon_code:v?.code||``},e)}async function Se(t){t.preventDefault();let n=be();if(n.length){se(n),ae(`Correct the checkout details.`);return}re(!0),ae(``),se([]);try{let t=z.current;if(!t){let e=await ea(r);me(e),t=e.csrf_token}let n;try{n=await xe(t)}catch(e){if((e instanceof K||e instanceof gc)&&e.code===`CSRF_FAILED`){let e=await ea(r);z.current=e.csrf_token,n=await xe(e.csrf_token)}else throw e}if(window.dispatchEvent(new Event(`cart-updated`)),n.payment_required){let r=String(n.order.id),a=n.payment_api_url||`/react/api/commerce/orders/${encodeURIComponent(r)}/payment`,o=n.csrf_token||z.current||t,s=Number((b||i.totals).total||0),c=Number(n.order.total);if(v?.code&&(!Number.isFinite(c)||Math.abs(c-s)>.009)){if(!o)throw Error(`The payment security token is missing. Refresh and try again.`);let e=await Pc(r,v?.code||``,o);e.csrf_token&&(z.current=e.csrf_token,o=e.csrf_token),e.payment_api_url&&(a=e.payment_api_url),e.totals&&(S(e.totals),s=Number(e.totals.total||0)),e.coupon&&y(e.coupon)}else Number.isFinite(c)&&(s=c);await Ec();let l=await Fc(a);if(o=l.csrf_token||o||z.current,!o)throw Error(`The payment security token is missing. Refresh and try again.`);let u=Math.round(Number(l.razorpay.amount||0)),d=Math.round(s*100);if(v?.code&&u!==d)throw Error(`Payment amount mismatch. Coupon total is ${vc(i.currency_symbol,s)}, but Razorpay received ${vc(i.currency_symbol,u/100)}. Payment was stopped; please retry.`);try{let t=await Lc(r,await Ic(l),o),n=new URLSearchParams({payment:`success`});t.email_confirmation?.status&&n.set(`email`,t.email_confirmation.status),e(`/orders/${encodeURIComponent(r)}?${n.toString()}`,{replace:!0,state:{paymentMessage:t.message||`Payment verified successfully.`,emailConfirmation:t.email_confirmation||null}});return}catch(t){if(await Rc(r,t instanceof Error?t.message:`Razorpay payment was not completed.`,o),t instanceof _c){e(`/orders/${encodeURIComponent(r)}`,{replace:!0});return}throw t}}e(`/orders/${encodeURIComponent(n.order.id)}`,{replace:!0})}catch(e){pe(e)}finally{re(!1)}}if(I)return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:hc}),(0,W.jsx)(`main`,{className:`react-checkout-page`,children:(0,W.jsx)(`section`,{className:`checkout-loading`,children:`Loading checkout…`})})]});if(!i)return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:hc}),(0,W.jsx)(`main`,{className:`react-checkout-page`,children:(0,W.jsxs)(`section`,{className:`checkout-empty`,children:[(0,W.jsx)(`h2`,{children:`Checkout is unavailable`}),(0,W.jsx)(`p`,{children:`Return to your cart and try again.`}),(0,W.jsx)(U,{className:`checkout-button checkout-button-primary`,to:`/cart`,children:`Return to Cart`})]})})]});let Ce=C||b||i.totals;return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:hc}),(0,W.jsxs)(`main`,{className:`react-checkout-page`,children:[R?(0,W.jsxs)(`section`,{className:`checkout-alert`,role:`alert`,children:[R,oe.length?(0,W.jsx)(`ul`,{children:oe.map(e=>(0,W.jsx)(`li`,{children:e},e))}):null]}):null,(0,W.jsx)(`form`,{onSubmit:e=>void Se(e),children:(0,W.jsxs)(`div`,{className:`checkout-page-layout`,children:[(0,W.jsxs)(`div`,{className:`checkout-page-main`,children:[(0,W.jsxs)(`section`,{className:`checkout-page-card`,children:[(0,W.jsxs)(`div`,{className:`checkout-step-title`,children:[(0,W.jsx)(`span`,{className:`checkout-step-number`,children:`1`}),(0,W.jsxs)(`div`,{className:`checkout-step-copy`,children:[(0,W.jsx)(`h2`,{children:`Delivery Address`}),(0,W.jsx)(`p`,{children:`Choose a saved address or enter a complete delivery address and pincode.`})]}),(0,W.jsx)(U,{className:`checkout-manage-link`,to:`/addresses`,children:`Manage Addresses`})]}),i.addresses.length?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`label`,{className:`checkout-mode-option`,children:[(0,W.jsx)(`input`,{type:`radio`,name:`address_mode`,value:`existing`,checked:o===`existing`,onChange:()=>s(`existing`)}),`Use a saved address`]}),o===`existing`?(0,W.jsx)(`div`,{className:`checkout-saved-grid`,children:i.addresses.map(e=>{let t=c===e.id;return(0,W.jsxs)(`label`,{className:[`checkout-saved-address`,t?`selected`:``].filter(Boolean).join(` `),children:[(0,W.jsx)(`input`,{type:`radio`,name:`address_id`,value:e.id,checked:t,onChange:()=>l(e.id)}),(0,W.jsxs)(`div`,{className:`checkout-saved-copy`,children:[(0,W.jsxs)(`div`,{className:`checkout-address-top`,children:[(0,W.jsx)(`strong`,{children:e.recipient_name}),(0,W.jsx)(`span`,{className:`checkout-address-type`,children:e.address_type})]}),(0,W.jsxs)(`p`,{children:[e.address_line1,e.address_line2?`, ${e.address_line2}`:``]}),e.landmark?(0,W.jsxs)(`p`,{children:[`Landmark:`,` `,e.landmark]}):null,(0,W.jsxs)(`p`,{children:[e.city,`,`,` `,e.state,` `,`—`,` `,e.postal_code]}),(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Phone:`}),` `,e.phone]}),yc(e)?(0,W.jsxs)(`small`,{className:`checkout-gps-valid`,children:[`GPS:`,` `,e.latitude,`,`,` `,e.longitude]}):(0,W.jsx)(`small`,{className:`checkout-gps-missing`,children:`Delivery location is saved; GPS is optional.`})]})]},e.id)})}):null]}):null,(0,W.jsxs)(`label`,{className:`checkout-mode-option`,children:[(0,W.jsx)(`input`,{type:`radio`,name:`address_mode`,value:`new`,checked:o===`new`,onChange:()=>s(`new`)}),`Add a new delivery address`]}),o===`new`?(0,W.jsxs)(`div`,{className:`checkout-new-address`,children:[(0,W.jsxs)(`section`,{className:`checkout-location-card`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Capture delivery coordinates`}),(0,W.jsx)(`p`,{children:`GPS coordinates are optional. Delivery availability depends on the address and pincode.`})]}),(0,W.jsx)(`button`,{className:`checkout-button checkout-button-secondary`,type:`button`,disabled:ie||ne,onClick:()=>void ve(),children:ie?`Getting Location…`:`Use My Location`})]}),(0,W.jsx)(`div`,{className:[`checkout-location-status`,ue].filter(Boolean).join(` `),role:`status`,children:ce}),(0,W.jsxs)(`div`,{className:`checkout-address-grid`,children:[(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`Latitude`,(0,W.jsx)(`input`,{type:`number`,step:`any`,name:`latitude`,value:u.latitude,required:!0,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`Longitude`,(0,W.jsx)(`input`,{type:`number`,step:`any`,name:`longitude`,value:u.longitude,required:!0,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`Recipient full name`,(0,W.jsx)(`input`,{type:`text`,name:`recipient_name`,value:u.recipient_name,required:!0,autoComplete:`name`,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`Contact number`,(0,W.jsx)(`input`,{type:`tel`,name:`phone`,value:u.phone,required:!0,autoComplete:`tel`,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`Alternate contact number`,(0,W.jsx)(`input`,{type:`tel`,name:`alternate_phone`,value:u.alternate_phone,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`Address type`,(0,W.jsxs)(`select`,{name:`address_type`,value:u.address_type,onChange:_e,children:[(0,W.jsx)(`option`,{value:`home`,children:`Home`}),(0,W.jsx)(`option`,{value:`work`,children:`Work`}),(0,W.jsx)(`option`,{value:`other`,children:`Other`})]})]}),(0,W.jsxs)(`label`,{className:`checkout-field checkout-field-wide`,children:[`House / Flat / Building / Street`,(0,W.jsx)(`input`,{type:`text`,name:`address_line1`,value:u.address_line1,required:!0,placeholder:`Flat number, building, street`,autoComplete:`address-line1`,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field checkout-field-wide`,children:[`Area / Locality`,(0,W.jsx)(`input`,{type:`text`,name:`address_line2`,value:u.address_line2,placeholder:`Area, colony, locality`,autoComplete:`address-line2`,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`Landmark`,(0,W.jsx)(`input`,{type:`text`,name:`landmark`,value:u.landmark,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`City`,(0,W.jsx)(`input`,{type:`text`,name:`city`,value:u.city,required:!0,autoComplete:`address-level2`,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`State`,(0,W.jsx)(`input`,{type:`text`,name:`state`,value:u.state,required:!0,autoComplete:`address-level1`,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`PIN / Postal code`,(0,W.jsx)(`input`,{type:`text`,name:`postal_code`,inputMode:`numeric`,value:u.postal_code,required:!0,autoComplete:`postal-code`,onChange:_e})]}),(0,W.jsxs)(`label`,{className:`checkout-field`,children:[`Country`,(0,W.jsx)(`input`,{type:`text`,name:`country`,value:u.country,required:!0,autoComplete:`country-name`,onChange:_e})]})]}),(0,W.jsxs)(`div`,{className:`checkout-checks`,children:[(0,W.jsxs)(`label`,{children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:f,onChange:e=>p(e.target.checked)}),`Save for future orders`]}),(0,W.jsxs)(`label`,{children:[(0,W.jsx)(`input`,{type:`checkbox`,name:`is_default`,checked:u.is_default,onChange:_e}),`Make default address`]})]})]}):null]}),(0,W.jsxs)(`section`,{className:`checkout-page-card`,children:[(0,W.jsxs)(`div`,{className:`checkout-step-title`,children:[(0,W.jsx)(`span`,{className:`checkout-step-number`,children:`2`}),(0,W.jsxs)(`div`,{className:`checkout-step-copy`,children:[(0,W.jsx)(`h2`,{children:`Payment Method`}),(0,W.jsx)(`p`,{children:`Your payment is handled by the store. The admin team processes your order.`})]})]}),(0,W.jsxs)(`div`,{className:`checkout-payment-list`,children:[i.razorpay_payment_enabled?(0,W.jsxs)(`label`,{className:[`checkout-payment-option`,m===`razorpay`?`selected`:``].filter(Boolean).join(` `),children:[(0,W.jsx)(`input`,{type:`radio`,name:`payment_method`,value:`razorpay`,checked:m===`razorpay`,onChange:()=>h(`razorpay`)}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Pay Online with Razorpay`}),(0,W.jsx)(`p`,{children:`Pay securely using the store's Razorpay payment gateway.`})]})]}):null,fe?(0,W.jsxs)(`p`,{className:`checkout-subscription-payment-note`,children:[(0,W.jsx)(`strong`,{children:`Subscription payment:`}),` `,`Cash on Delivery is not available for subscription orders. Online payment is required.`]}):null,!fe&&i.cash_on_delivery_enabled?(0,W.jsxs)(`label`,{className:[`checkout-payment-option`,m===`cash_on_delivery`?`selected`:``].filter(Boolean).join(` `),children:[(0,W.jsx)(`input`,{type:`radio`,name:`payment_method`,value:`cash_on_delivery`,checked:m===`cash_on_delivery`,onChange:()=>h(`cash_on_delivery`)}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Cash on Delivery`}),(0,W.jsx)(`p`,{children:`Pay when the complete customer order is delivered.`})]})]}):null]})]})]}),(0,W.jsxs)(`aside`,{className:`checkout-page-card checkout-summary`,children:[(0,W.jsx)(`h2`,{children:`Your Order`}),i.items.map(e=>(0,W.jsxs)(`div`,{className:`checkout-summary-line`,children:[(0,W.jsxs)(`span`,{children:[e.name,` ×`,` `,e.quantity]}),(0,W.jsx)(`strong`,{children:vc(i.currency_symbol,e.subtotal)})]},e.item_id)),(0,W.jsxs)(`section`,{className:`checkout-coupon`,"data-coupon-ui-version":`4`,"aria-label":`Apply coupon code`,children:[(0,W.jsxs)(`div`,{className:`checkout-coupon-heading`,children:[(0,W.jsx)(`strong`,{children:`Coupon Code`}),(0,W.jsx)(`span`,{children:`Apply your coupon before payment`})]}),typeof i.active_coupon_count==`number`?(0,W.jsx)(`p`,{className:`checkout-coupon-message success`,children:i.active_coupon_count>0?`${i.active_coupon_count} active coupon${i.active_coupon_count===1?``:`s`} available.`:`Enter a valid coupon created by the administrator.`}):null,(0,W.jsxs)(`div`,{className:`checkout-coupon-row`,children:[(0,W.jsx)(`input`,{className:`checkout-coupon-input`,type:`text`,value:g,maxLength:40,placeholder:`ENTER COUPON CODE`,disabled:k||ne,onChange:e=>{_(e.target.value.toUpperCase()),M(``),P(``)},onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ye(!1))}}),(0,W.jsx)(`button`,{className:[`checkout-button`,v?`checkout-button-secondary`:`checkout-button-primary`].join(` `),type:`button`,disabled:k||ne,onClick:()=>void ye(!!v),children:k?`Checking…`:v?`Remove`:`Apply`})]}),j?(0,W.jsx)(`p`,{className:[`checkout-coupon-message`,N].filter(Boolean).join(` `),role:`status`,children:j}):null,v?(0,W.jsxs)(`div`,{className:`checkout-coupon-applied`,children:[(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:v.code}),v.description||`Coupon applied to this order.`]}),(0,W.jsxs)(`strong`,{children:[`-`,vc(i.currency_symbol,v.discount_amount)]})]}):null]}),(0,W.jsxs)(`div`,{className:`checkout-summary-line`,children:[(0,W.jsx)(`span`,{children:`Subtotal`}),(0,W.jsx)(`strong`,{children:vc(i.currency_symbol,Ce.subtotal)})]}),(0,W.jsxs)(`div`,{className:`checkout-summary-line`,children:[(0,W.jsxs)(`span`,{className:`checkout-delivery-copy`,children:[(0,W.jsx)(`span`,{children:`Delivery`}),(0,W.jsx)(`small`,{className:[`checkout-delivery-note`,D?`error`:``].filter(Boolean).join(` `),children:T?`Calculating from the selected address…`:D||(Ce.delivery_distance_km==null?`₹20 below ₹100 within 5 km; ₹5 per extra km beyond 5 km.`:`${Number(Ce.delivery_distance_km).toFixed(1)} km • ${Number(Ce.delivery_base_fee||0)>0?`${vc(i.currency_symbol,Number(Ce.delivery_base_fee||0))} small-order fee`:`No base fee`}${Number(Ce.delivery_distance_fee||0)>0?` + ${vc(i.currency_symbol,Number(Ce.delivery_distance_fee||0))} distance fee`:``}`)})]}),(0,W.jsx)(`strong`,{children:Ce.delivery_fee>0?vc(i.currency_symbol,Ce.delivery_fee):`Free`})]}),Number(Ce.discount||0)>0?(0,W.jsxs)(`div`,{className:`checkout-summary-line checkout-summary-discount`,children:[(0,W.jsxs)(`span`,{children:[`Coupon discount`,v?.code?` (${v.code})`:``]}),(0,W.jsxs)(`strong`,{children:[`-`,vc(i.currency_symbol,Ce.discount)]})]}):null,(0,W.jsxs)(`div`,{className:`checkout-summary-line checkout-summary-grand`,children:[(0,W.jsx)(`span`,{children:`Total`}),(0,W.jsx)(`strong`,{children:vc(i.currency_symbol,Ce.total)})]}),(0,W.jsxs)(`label`,{className:`checkout-terms`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:ee,required:!0,onChange:e=>F(e.target.checked)}),(0,W.jsx)(`span`,{children:`I accept the stock availability, delivery area, configured delivery timeline and payment terms. The store admin will review and fulfil my order.`})]}),(0,W.jsx)(`button`,{className:`checkout-button checkout-button-primary checkout-button-full`,type:`submit`,disabled:ne,children:ne?`Placing Order…`:`Place Order & Continue to Payment`})]})]})})]})]})}function Bc(){let[e,t]=(0,x.useState)([]),[n,r]=(0,x.useState)(ia()),[i,a]=(0,x.useState)(``),[o,s]=(0,x.useState)(!0);(0,x.useEffect)(()=>{ua().then(t).catch(e=>a(String(e))).finally(()=>s(!1));let e=()=>r(ia());return window.addEventListener(`cart-updated`,e),window.addEventListener(`storage`,e),()=>{window.removeEventListener(`cart-updated`,e),window.removeEventListener(`storage`,e)}},[]);let c=(0,x.useMemo)(()=>n.map(t=>({...t,found:la(e,t.itemId)})),[n,e]),l=c.reduce((e,t)=>e+(t.found?.item.price||0)*t.quantity,0);function u(e,t,n){try{sa(e,t,n),a(``)}catch(e){a(e instanceof Error?e.message:`Browser storage unavailable`)}}return(0,W.jsxs)(`main`,{className:`market-cart`,children:[(0,W.jsxs)(`div`,{className:`market-cart-header`,children:[(0,W.jsx)(`h1`,{children:`Your Shopping Cart`}),(0,W.jsx)(U,{to:`/categories`,children:`Continue shopping`})]}),(0,W.jsx)(`p`,{className:`market-note`,children:`Your selections are saved on this browser. You can sign in or register when you're ready to buy.`}),o&&(0,W.jsx)(`p`,{children:`Checking stock…`}),i&&(0,W.jsx)(`p`,{role:`alert`,className:`market-error`,children:i}),n.length?(0,W.jsxs)(`div`,{className:`market-cart-layout`,children:[(0,W.jsx)(`div`,{className:`market-cart-list`,children:c.map(e=>{let t=e.found?.item,n=e.found?.category,r=Math.max(0,Number(t?.stock_quantity)||0);return(0,W.jsxs)(`article`,{className:`market-cart-row`,children:[(0,W.jsx)(`div`,{className:`market-cart-thumb`,children:t?.image_url?(0,W.jsx)(`img`,{src:t.image_url,alt:``}):(0,W.jsx)(`span`,{children:`📦`})}),(0,W.jsxs)(`div`,{className:`market-cart-info`,children:[(0,W.jsx)(`h3`,{children:t?.name||`Product no longer available`}),(0,W.jsxs)(`p`,{children:[n?.name,` · `,t?`₹${t.price.toLocaleString(`en-IN`)}`:`Remove this item`]}),(0,W.jsx)(`p`,{className:e.quantity>r?`market-error`:`market-stock`,children:e.quantity>r?`Only ${r} available. Reduce quantity.`:`${r} in stock`}),(0,W.jsxs)(`div`,{className:`market-qty`,children:[(0,W.jsx)(`button`,{type:`button`,"aria-label":`Decrease quantity`,onClick:()=>u(e.itemId,e.quantity-1,r),children:`−`}),(0,W.jsx)(`span`,{children:e.quantity}),(0,W.jsx)(`button`,{type:`button`,"aria-label":`Increase quantity`,disabled:e.quantity>=r,onClick:()=>u(e.itemId,e.quantity+1,r),children:`+`}),(0,W.jsx)(`button`,{type:`button`,className:`market-remove`,onClick:()=>u(e.itemId,0,r),children:`Remove`})]})]})]},e.itemId)})}),(0,W.jsxs)(`aside`,{className:`market-cart-total`,children:[(0,W.jsxs)(`p`,{children:[`Subtotal (`,n.reduce((e,t)=>e+t.quantity,0),` items)`]}),(0,W.jsxs)(`h2`,{children:[`₹`,l.toLocaleString(`en-IN`)]}),(0,W.jsx)(`p`,{children:`Shipping and final availability are confirmed at checkout.`}),(0,W.jsx)(U,{className:`market-main-btn`,to:`/store/checkout`,children:`Proceed to Checkout`}),(0,W.jsx)(`p`,{className:`market-muted`,children:`Sign in or create an account at checkout. Your saved cart will be merged automatically.`})]})]}):(0,W.jsxs)(`div`,{className:`market-empty`,children:[`Your cart is empty. `,(0,W.jsx)(U,{to:`/categories`,children:`Explore products`})]})]})}function Vc({checkout:e=!1}){let[t,n]=(0,x.useState)(`loading`),[r,i]=(0,x.useState)(``),a=B(),[o,s]=(0,x.useState)(0);return(0,x.useEffect)(()=>{let e=!0;return n(`loading`),(async()=>{try{let t=await da();if(!e)return;if(!t.authenticated){n(`guest`);return}ia().length&&await ma(),e&&n(`account`)}catch(t){e&&(i(t instanceof Error?t.message:`Could not sync your cart`),n(`error`))}})(),()=>{e=!1}},[o]),t===`loading`?(0,W.jsx)(`main`,{className:`market-gate`,children:`Checking your cart and account…`}):t===`guest`?e?(0,W.jsx)(Nt,{to:`/store/login?next=${encodeURIComponent(a.pathname+a.search)}`,replace:!0}):(0,W.jsx)(Bc,{}):t===`error`?(0,W.jsxs)(`main`,{className:`market-gate`,children:[(0,W.jsx)(`h2`,{children:`Your saved items need attention`}),(0,W.jsx)(`p`,{role:`alert`,children:r}),(0,W.jsx)(`p`,{children:`Your guest cart has been kept intact. You can review it before retrying.`}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>s(e=>e+1),children:`Retry cart sync`}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>n(`guest`),children:`Review saved items`})]}):e?(0,W.jsx)(zc,{}):(0,W.jsx)(pc,{})}function Hc(){return(0,W.jsxs)(`main`,{className:`ec-react-page`,children:[(0,W.jsx)(`div`,{className:`ec-react-heading`,children:(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`ec-react-eyebrow`,children:`Your account`}),(0,W.jsx)(`h1`,{children:`My Dashboard`}),(0,W.jsx)(`p`,{children:`Shop, review your orders, and manage your addresses.`})]})}),(0,W.jsxs)(`nav`,{className:`ec-react-links`,"aria-label":`Account actions`,children:[(0,W.jsx)(U,{to:`/profile`,children:`👤 My Profile`}),(0,W.jsx)(U,{to:`/categories`,children:`🛍️ Browse Products`}),(0,W.jsx)(U,{to:`/orders`,children:`📦 My Orders`}),(0,W.jsx)(U,{to:`/cart`,children:`🛒 My Cart`}),(0,W.jsx)(U,{to:`/addresses`,children:`📍 My Addresses`}),(0,W.jsx)(U,{to:`/support/tickets`,children:`💬 Customer Support`})]})]})}var Uc=``.replace(/\/$/,``),Wc={id:``,full_name:``,email:``,phone:``,role:``,status:``,created_at:``,updated_at:``};function Gc(){let e=V(),[t,n]=(0,x.useState)(Wc),[r,i]=(0,x.useState)(``),[a,o]=(0,x.useState)(``),[s,c]=(0,x.useState)(``),[l,u]=(0,x.useState)(!0),[d,f]=(0,x.useState)(!1),[p,m]=(0,x.useState)(``),[h,g]=(0,x.useState)(``);return(0,x.useEffect)(()=>{let t=!0;return(async()=>{try{let[r,a]=await Promise.all([fetch(`${Uc}/react/api/auth/session`,{credentials:`include`,cache:`no-store`}),fetch(`${Uc}/react/api/profile`,{credentials:`include`,cache:`no-store`})]);if(a.status===401){e(`/react/login?next=/profile`,{replace:!0});return}let s=await r.json(),l=await a.json();if(!a.ok||!l.success)throw Error(l.message||`Unable to load profile`);if(!t)return;c(s.csrf_token||``),n(l.profile),i(l.profile.full_name||``),o(l.profile.phone||``)}catch(e){t&&g(e instanceof Error?e.message:`Unable to load your profile`)}finally{t&&u(!1)}})(),()=>{t=!1}},[e]),(0,W.jsxs)(`main`,{className:`rudra-profile-page`,children:[(0,W.jsxs)(`div`,{className:`rudra-profile-heading`,children:[(0,W.jsx)(`span`,{children:`MY ACCOUNT`}),(0,W.jsx)(`h1`,{children:`My Profile`}),(0,W.jsx)(`p`,{children:`Manage your contact details and account information securely.`})]}),(0,W.jsxs)(`div`,{className:`rudra-profile-grid`,children:[(0,W.jsxs)(`section`,{className:`rudra-profile-card`,children:[(0,W.jsxs)(`div`,{className:`rudra-profile-card-title`,children:[(0,W.jsx)(`h2`,{children:`Personal information`}),(0,W.jsx)(`span`,{children:`Editable`})]}),l?(0,W.jsx)(`p`,{children:`Loading your profile…`}):(0,W.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault(),f(!0),g(``),m(``);try{let e=await fetch(`${Uc}/react/api/profile`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`,"X-CSRF-Token":s},body:JSON.stringify({full_name:r.trim(),phone:a.trim(),csrf_token:s})}),t=await e.json();if(!e.ok||!t.success)throw Error(t.message||`Unable to update profile`);n(t.profile),m(`Your profile was updated successfully.`),ci()}catch(e){g(e instanceof Error?e.message:`Unable to save profile`)}finally{f(!1)}},className:`rudra-profile-form`,children:[(0,W.jsxs)(`label`,{htmlFor:`profile-name`,children:[`Full name`,(0,W.jsx)(`input`,{id:`profile-name`,value:r,required:!0,minLength:2,maxLength:100,autoComplete:`name`,onChange:e=>i(e.target.value)})]}),(0,W.jsxs)(`label`,{htmlFor:`profile-phone`,children:[`Phone number`,(0,W.jsx)(`input`,{id:`profile-phone`,value:a,autoComplete:`tel`,placeholder:`Your contact number`,maxLength:22,onChange:e=>o(e.target.value)})]}),(0,W.jsxs)(`label`,{htmlFor:`profile-email`,children:[`Verified email address`,(0,W.jsx)(`input`,{id:`profile-email`,type:`email`,value:t.email,readOnly:!0}),(0,W.jsx)(`small`,{children:`This is your OTP login identity and cannot be changed here.`})]}),(0,W.jsxs)(`div`,{className:`rudra-profile-feedback`,"aria-live":`polite`,children:[p&&(0,W.jsx)(`p`,{className:`success`,children:p}),h&&(0,W.jsx)(`p`,{className:`error`,role:`alert`,children:h})]}),(0,W.jsx)(`button`,{type:`submit`,disabled:d,children:d?`Saving…`:`Save Profile Changes`})]})]}),(0,W.jsxs)(`aside`,{className:`rudra-profile-card rudra-profile-side`,children:[(0,W.jsx)(`div`,{className:`rudra-profile-avatar`,"aria-hidden":`true`,children:(t.full_name||`?`).slice(0,1).toUpperCase()}),(0,W.jsx)(`h2`,{children:t.full_name||`Your account`}),(0,W.jsx)(`p`,{children:t.email}),(0,W.jsxs)(`div`,{className:`rudra-profile-account`,children:[(0,W.jsx)(`span`,{children:`Account type`}),(0,W.jsx)(`strong`,{children:t.role===`admin`?`Store administrator`:`Customer`})]}),(0,W.jsxs)(`div`,{className:`rudra-profile-account`,children:[(0,W.jsx)(`span`,{children:`Account status`}),(0,W.jsx)(`strong`,{children:t.status||`Active`})]}),(0,W.jsx)(`nav`,{"aria-label":`Profile quick links`,className:`rudra-profile-quicklinks`,children:t.role===`admin`?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(U,{to:`/admin`,children:`Admin dashboard`}),(0,W.jsx)(U,{to:`/admin/orders`,children:`Manage orders`})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(U,{to:`/orders`,children:`My orders`}),(0,W.jsx)(U,{to:`/addresses`,children:`Saved addresses`}),(0,W.jsx)(U,{to:`/support/tickets`,children:`Help & support`})]})})]})]})]})}function Kc(e,t){let{itemId:n,categorySlug:r,itemSlug:i}=t;if(n){for(let t of e){let e=(t.items||[]).find(e=>(e.id===n||e.variants?.some(e=>e.id===n))&&e.is_active!==!1);if(e)return{category:t,item:e}}return}if(!i)return;let a=e.find(e=>e.slug===r||e.id===r);if(a){let e=(a.items||[]).find(e=>(e.slug===i||e.id===i)&&e.is_active!==!1);if(e)return{category:a,item:e}}let o=e.flatMap(e=>(e.items||[]).filter(e=>(e.slug===i||e.id===i)&&e.is_active!==!1).map(t=>({category:e,item:t})));return o.length===1?o[0]:void 0}var qc=``.replace(/\/$/,``),Jc=(e,t)=>J(t.id),Yc=e=>e.image_url||e.media?.find(e=>e.type===`image`)?.url||``;function Xc(e){return Math.max(Number(e.price)||0,Number(e.compare_price)||0,Number(e.regular_price)||0)}function Zc(e){let t=Xc(e),n=Number(e.price)||0;return t>n&&n>=0?Math.round((t-n)/t*100):0}function Qc({item:e,className:t=``}){let[n,r]=(0,x.useState)(!1),i=Yc(e);return(0,x.useEffect)(()=>r(!1),[i]),i&&!n?(0,W.jsx)(`img`,{className:t,src:i,alt:e.name,loading:`lazy`,onError:()=>r(!0)}):(0,W.jsx)(`div`,{className:`ec-product-no-photo`,children:`Image coming soon`})}function $c(){let{categorySlug:e,itemSlug:t,itemId:n}=lt(),r=V(),i=B(),a=new URLSearchParams(i.search).get(`variant`)||``,[o,s]=(0,x.useState)([]),[c,l]=(0,x.useState)([]),[u,d]=(0,x.useState)(!0),[f,p]=(0,x.useState)(``),[m,h]=(0,x.useState)(1),[g,_]=(0,x.useState)(!1),[v,y]=(0,x.useState)(!1),[b,S]=(0,x.useState)(``),[C,w]=(0,x.useState)(``),T=(0,x.useRef)(null);(0,x.useEffect)(()=>{let e=new AbortController;return d(!0),Promise.all([fetch(`${qc}/react/api/catalog/categories`,{signal:e.signal,cache:`no-store`}).then(async e=>{if(!e.ok)throw Error(`Product catalogue unavailable`);return e.json()}),fetch(`${qc}/react/api/store/product-offers`,{signal:e.signal,cache:`no-store`}).then(e=>e.ok?e.json():{}).catch(()=>({}))]).then(([e,t])=>{s(Array.isArray(e.categories)?e.categories:[]),l(Array.isArray(t.offers)?t.offers:[]),p(``)}).catch(t=>{e.signal.aborted||p(t instanceof Error?t.message:`Unable to load product`)}).finally(()=>{e.signal.aborted||d(!1)}),()=>e.abort()},[]),(0,x.useEffect)(()=>{S(``),w(``),h(1),y(!1),p(``),window.scrollTo?.({top:0,behavior:`auto`})},[e,t,n,i.search]);let E=(0,x.useMemo)(()=>Kc(o,{itemId:n,categorySlug:e,itemSlug:t}),[o,n,e,t]),D=E?.category,O=E?.item,k=O?.variants?.find(e=>e.id===(C||a||n))||O?.variants?.find(e=>Number(e.stock_quantity)>0)||O?.variants?.[0],A=O?.variants?Array.from(new Set(O.variants.flatMap(e=>[`color`,`size`,`material`,`capacity`,`style`,`weight`,`model`].filter(t=>!!e[t])))):[],j=O&&k?{...O,...k,id:k.id,image_url:k.image_url||O.image_url,name:`${O.name} — ${A.map(e=>String(k[e]||``)).filter(Boolean).join(` / `)}`,stock_quantity:k.stock_quantity,price:k.price,delivery_extra_fee:k.delivery_extra_fee??O.delivery_extra_fee}:O,M=(e,t)=>{if(!O?.variants?.length)return;let n=k,r=O.variants.find(r=>String(r[e]||``)===t&&A.every(t=>t===e||!n?.[t]||r[t]===n[t]))||O.variants.find(n=>String(n[e]||``)===t);r&&(w(r.id),S(r.image_url||``),h(1),y(!1))},N=(0,x.useMemo)(()=>{if(!O)return[];let e=[...O.media||[]];for(let t of O.variants||[])t.image_url&&!e.some(e=>e.url===t.image_url)&&e.push({type:`image`,url:t.image_url,name:[t.color,t.size].filter(Boolean).join(` / `)||`Variant photo`});if(O.image_url){let t=e.find(e=>e.url===O.image_url),n=e.filter(e=>e.url!==O.image_url);e.splice(0,e.length,t||{type:`image`,url:O.image_url,name:O.name},...n)}return e.filter(e=>!!e.url)},[O]),P=N.find(e=>e.url===b)||(k?.image_url?{type:`image`,url:k.image_url,name:`Selected color`}:void 0)||N[0],ee=(0,x.useMemo)(()=>{if(!D||!O)return[];let e=D.parent_id||D.id,t=[];for(let n of o)for(let r of n.items||[]){if(r.id===O.id||r.is_active===!1)continue;let i=n.id===D.id,a=!!O.group_name&&O.group_name.toLowerCase()===(r.group_name||``).toLowerCase(),o=(n.parent_id||n.id)===e;(i||a||o)&&t.push({item:r,category:n,priority:a?0:i?1:2})}return t.sort((e,t)=>e.priority-t.priority||e.item.name.localeCompare(t.item.name)).slice(0,18)},[o,O,D]),F=Number(j?.price)||0,I=j?Xc(j):0,te=j?Zc(j):0,ne=Math.max(0,Number(j?.stock_quantity)||0),re=Math.min(99,ne),ie=(O?.highlights||``).split(/\r?\n/).map(e=>e.replace(/^[-•*]\s*/,``).trim()).filter(Boolean),L=(O?.specifications||``).split(/\r?\n/).map(e=>e.trim()).filter(Boolean).map(e=>{let t=e.indexOf(`:`);return t>=0?[e.slice(0,t).trim(),e.slice(t+1).trim()]:[`Detail`,e]}),R=O?c.filter(e=>e.applicable_to===`all`||e.applicable_to===`catalogue`||e.product_ids.includes(O.id)):[],ae=async(e=!1)=>{if(!(!j||!ne||m>ne)){_(!0),p(``),y(!1);try{await fa(j,m),y(!0),e&&r(`/store/checkout`)}catch(e){p(e instanceof Error?e.message:`Unable to add product to cart`)}finally{_(!1)}}};return(0,W.jsxs)(`main`,{className:`ec-item-page`,children:[(0,W.jsxs)(`nav`,{className:`ec-item-breadcrumb`,"aria-label":`Breadcrumb`,children:[(0,W.jsx)(U,{to:`/categories`,children:`Store`}),(0,W.jsx)(`span`,{children:`›`}),D&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(U,{to:`/categories/${encodeURIComponent(D.slug)}`,children:D.name}),(0,W.jsx)(`span`,{children:`›`})]}),O?.group_name&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`span`,{children:O.group_name}),(0,W.jsx)(`span`,{children:`›`})]}),O?.name||`Product`]}),u?(0,W.jsx)(`p`,{className:`ec-item-state`,children:`Loading product details…`}):!O||!D?(0,W.jsxs)(`section`,{className:`ec-item-state`,role:`alert`,children:[f||`This product link is no longer valid or the product is inactive. Browse the current catalogue for available items.`,` `,(0,W.jsx)(U,{to:`/categories`,children:`Browse products`})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`div`,{className:`ec-item-layout`,children:[(0,W.jsxs)(`section`,{className:`ec-item-gallery`,"aria-label":`Product images and videos`,children:[(0,W.jsx)(`div`,{className:`ec-item-thumbs`,"aria-label":`Select product media`,children:N.map((e,t)=>(0,W.jsx)(`button`,{type:`button`,className:P?.url===e.url?`selected`:``,onClick:()=>S(e.url),"aria-label":`Show ${e.type} ${t+1}`,"aria-pressed":P?.url===e.url,children:e.type===`image`?(0,W.jsx)(`img`,{src:e.url,alt:``,loading:`lazy`}):e.type===`video`?(0,W.jsxs)(`span`,{children:[`▶`,(0,W.jsx)(`small`,{children:`Video`})]}):(0,W.jsxs)(`span`,{children:[`▤`,(0,W.jsx)(`small`,{children:`File`})]})},`${e.url}-${t}`))}),(0,W.jsx)(`div`,{className:`ec-item-main-media`,children:P?.type===`image`?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`img`,{src:P.url,alt:O.name,onError:e=>{e.currentTarget.style.display=`none`,e.currentTarget.parentElement?.classList.add(`ec-media-failed`)}},P.url),(0,W.jsx)(`a`,{className:`ec-item-full-view`,href:P.url,rel:`noopener noreferrer`,target:`_blank`,children:`Click to see full view`})]}):P?.type===`video`?(0,W.jsx)(`video`,{src:P.url,controls:!0,playsInline:!0,preload:`metadata`},P.url):P?(0,W.jsxs)(`a`,{href:P.url,className:`ec-item-document`,rel:`noopener noreferrer`,target:`_blank`,children:[`Open `,P.name||`product document`]}):(0,W.jsx)(`div`,{className:`ec-item-no-image`,children:`Photo coming soon`})}),N.length>1&&(0,W.jsxs)(`div`,{className:`ec-item-media-count`,children:[N.filter(e=>e.type===`image`).length,` photos · `,N.filter(e=>e.type===`video`).length,` videos`]})]}),(0,W.jsxs)(`section`,{className:`ec-item-info`,children:[(0,W.jsx)(`h1`,{children:O.name}),O.brand&&(0,W.jsxs)(`p`,{className:`ec-brand`,children:[`Brand: `,(0,W.jsx)(`strong`,{children:O.brand})]}),O.group_name&&(0,W.jsx)(U,{className:`ec-category`,to:`/categories/${encodeURIComponent(D.slug)}?group=${encodeURIComponent(O.group_name)}`,children:O.group_name}),(0,W.jsxs)(`div`,{className:`ec-item-price-panel`,children:[(0,W.jsxs)(`div`,{className:`ec-price-main`,children:[te>0&&(0,W.jsxs)(`span`,{className:`ec-discount`,children:[`-`,te,`%`]}),(0,W.jsxs)(`span`,{children:[`₹`,q(F)]})]}),I>F&&(0,W.jsxs)(`p`,{className:`ec-mrp`,children:[`M.R.P.: `,(0,W.jsxs)(`s`,{children:[`₹`,q(I)]})]}),(0,W.jsx)(`p`,{className:`ec-tax-note`,children:`Final shipping and taxes are calculated at checkout.`})]}),A.length>0&&(0,W.jsxs)(`section`,{className:`rv-shop-options`,"aria-label":`Choose product variation`,children:[(0,W.jsx)(`h2`,{children:`Choose color, size & options`}),A.map(e=>(0,W.jsxs)(`div`,{className:`rv-shop-option`,children:[(0,W.jsx)(`strong`,{children:e[0].toUpperCase()+e.slice(1)}),(0,W.jsx)(`div`,{className:`rv-swatch-list`,children:Array.from(new Set((O?.variants||[]).map(t=>String(t[e]||``)).filter(Boolean))).map(t=>(0,W.jsxs)(`button`,{type:`button`,className:String(k?.[e]||``)===t?`selected`:``,onClick:()=>M(e,t),"aria-pressed":String(k?.[e]||``)===t,children:[e===`color`&&(0,W.jsx)(`span`,{className:`rv-color-dot`,style:{backgroundColor:/^[#a-zA-Z0-9(), .%-]+$/.test(t)?t:`#ddd`}}),t]},t))})]},e)),(0,W.jsxs)(`p`,{className:`rv-variant-summary`,children:[`Selected variant: `,(0,W.jsx)(`strong`,{children:A.map(e=>String(k?.[e]||``)).filter(Boolean).join(` / `)}),` · ₹`,q(F),` · `,ne,` in stock`]})]}),R.length>0&&(0,W.jsxs)(`div`,{className:`ec-offers`,children:[(0,W.jsx)(`h2`,{children:`🏷 Available coupons`}),(0,W.jsx)(`div`,{className:`ec-offer-list`,children:R.map(e=>(0,W.jsxs)(`div`,{className:`ec-offer-card`,children:[(0,W.jsx)(`strong`,{children:e.code}),(0,W.jsxs)(`span`,{children:[e.discount_type===`fixed`?`₹${q(e.discount_value)}`:`${e.discount_value}%`,` off with code`]}),(0,W.jsxs)(`small`,{children:[`Apply at checkout`,e.minimum_order_amount>0?` · Min. ₹${q(e.minimum_order_amount)}`:``]})]},e.code))})]}),(0,W.jsxs)(`div`,{className:`ec-trust-row`,children:[(0,W.jsx)(`span`,{children:`🔒 Secure checkout`}),(0,W.jsxs)(`span`,{children:[`📦 Estimated `,ao(O.delivery_days)]}),Number(O.return_days)>0&&(0,W.jsxs)(`span`,{children:[`↩ `,O.return_days,`-day returns`]})]}),L.length>0&&(0,W.jsx)(`table`,{className:`ec-spec-table`,children:(0,W.jsx)(`tbody`,{children:L.map(([e,t],n)=>(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{scope:`row`,children:e}),(0,W.jsx)(`td`,{children:t})]},n))})}),(0,W.jsxs)(`div`,{className:`ec-about`,children:[(0,W.jsx)(`h2`,{children:`About this item`}),ie.length?(0,W.jsx)(`ul`,{children:ie.map((e,t)=>(0,W.jsx)(`li`,{children:e},t))}):O.description?(0,W.jsx)(`p`,{children:O.description}):(0,W.jsx)(`p`,{children:`Product details will be added soon.`})]}),O.warranty&&(0,W.jsxs)(`div`,{className:`ec-warranty`,children:[(0,W.jsx)(`h2`,{children:`Warranty and support`}),(0,W.jsx)(`p`,{children:O.warranty})]}),N.some(e=>e.type===`document`)&&(0,W.jsxs)(`div`,{className:`ec-item-documents`,children:[(0,W.jsx)(`h2`,{children:`Product documents`}),N.filter(e=>e.type===`document`).map((e,t)=>(0,W.jsxs)(`a`,{target:`_blank`,rel:`noopener noreferrer`,href:e.url,children:[`📄 `,e.name||`Document`]},`${e.url}-${t}`))]})]}),(0,W.jsxs)(`aside`,{className:`ec-buy-panel`,"aria-label":`Purchase product`,children:[(0,W.jsxs)(`div`,{className:`ec-buy-price`,children:[`₹`,q(F)]}),(0,W.jsxs)(`p`,{className:`ec-buy-date`,children:[`Estimated delivery `,(0,W.jsx)(`strong`,{children:ao(O.delivery_days)})]}),(0,W.jsx)(`p`,{className:`ec-delivery-note`,children:`Based on ordering today. Actual delivery may change at checkout.`}),Number(j?.delivery_extra_fee||0)>0&&(0,W.jsxs)(`p`,{className:`ec-delivery-note`,children:[(0,W.jsxs)(`strong`,{children:[`Extra handling fee: ₹`,q(Number(j?.delivery_extra_fee)),` per unit.`]}),` This may be waived if the order qualifies under current delivery settings.`]}),(0,W.jsx)(`p`,{className:ne>0?`ec-buy-stock in-stock`:`ec-buy-stock`,children:ne>0?`In stock (${ne} available)`:`Out of stock`}),(0,W.jsxs)(`label`,{className:`ec-buy-quantity`,children:[`Quantity `,(0,W.jsx)(`select`,{value:Math.min(m,Math.max(1,re)),disabled:!ne,onChange:e=>h(Number(e.target.value)),children:Array.from({length:re},(e,t)=>t+1).map(e=>(0,W.jsx)(`option`,{value:e,children:e},e))})]}),(0,W.jsx)(`button`,{type:`button`,className:`ec-add-btn`,disabled:!ne||g,onClick:()=>void ae(),children:g?`Adding…`:`Add to Cart`}),(0,W.jsx)(`button`,{type:`button`,className:`ec-buy-btn`,disabled:!ne||g,onClick:()=>void ae(!0),children:`Buy Now`}),v&&(0,W.jsxs)(`p`,{role:`status`,className:`ec-item-success`,children:[`Added to cart. `,(0,W.jsx)(U,{to:`/store/cart`,children:`View cart`})]}),f&&(0,W.jsx)(`p`,{role:`alert`,className:`ec-item-error`,children:f}),(0,W.jsxs)(`dl`,{className:`ec-buy-meta`,children:[(0,W.jsx)(`dt`,{children:`Ships from`}),(0,W.jsx)(`dd`,{children:`Rudraamshika`}),(0,W.jsx)(`dt`,{children:`Sold by`}),(0,W.jsx)(`dd`,{children:`Rudraamshika`}),(0,W.jsx)(`dt`,{children:`Payment`}),(0,W.jsx)(`dd`,{children:`Secure checkout`}),j?.sku&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`dt`,{children:`SKU`}),(0,W.jsx)(`dd`,{children:j.sku})]})]}),(0,W.jsx)(`p`,{className:`ec-buy-login`,children:`You can add items without signing in. Login or register only at checkout.`})]})]}),ee.length>0&&(0,W.jsxs)(`section`,{className:`ec-recommendations`,"aria-label":`Similar products`,children:[(0,W.jsxs)(`div`,{className:`ec-related-heading`,children:[(0,W.jsx)(`h2`,{children:`More items to explore`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`button`,{type:`button`,"aria-label":`Scroll recommendations left`,onClick:()=>T.current?.scrollBy({left:-660,behavior:`smooth`}),children:`‹`}),(0,W.jsx)(`button`,{type:`button`,"aria-label":`Scroll recommendations right`,onClick:()=>T.current?.scrollBy({left:660,behavior:`smooth`}),children:`›`})]})]}),(0,W.jsx)(`div`,{className:`ec-related-scroller`,ref:T,children:ee.map(({item:e,category:t})=>(0,W.jsxs)(U,{className:`ec-related-item`,to:Jc(t,e),children:[(0,W.jsx)(`div`,{className:`ec-related-image`,children:(0,W.jsx)(Qc,{item:e})}),(0,W.jsx)(`span`,{className:`ec-related-name`,children:e.name}),(0,W.jsxs)(`div`,{className:`ec-related-price`,children:[Zc(e)>0&&(0,W.jsxs)(`span`,{children:[`-`,Zc(e),`% `]}),`₹`,q(e.price)]}),Xc(e)>Number(e.price)&&(0,W.jsxs)(`small`,{children:[`M.R.P.: `,(0,W.jsxs)(`s`,{children:[`₹`,q(Xc(e))]})]}),(0,W.jsxs)(`small`,{children:[`Estimated `,ao(e.delivery_days)]})]},e.id))})]})]})]})}function el({message:e=`Loading secure login…`}){return(0,W.jsx)(`main`,{className:`react-auth-shell login-loader-page`,children:(0,W.jsxs)(`section`,{className:`react-auth-card login-loader-card`,role:`status`,"aria-busy":`true`,"aria-live":`polite`,children:[(0,W.jsxs)(`div`,{className:`login-loader-visual`,"aria-hidden":`true`,children:[(0,W.jsx)(`span`,{className:`login-loader-aura`}),(0,W.jsxs)(`span`,{className:`login-loader-orbit login-loader-orbit--outer`,children:[(0,W.jsx)(`span`,{className:`login-loader-node login-loader-node--yellow`}),(0,W.jsx)(`span`,{className:`login-loader-node login-loader-node--green`})]}),(0,W.jsx)(`span`,{className:`login-loader-orbit login-loader-orbit--inner`,children:(0,W.jsx)(`span`,{className:`login-loader-node login-loader-node--cream`})}),(0,W.jsx)(`span`,{className:`login-loader-core`,children:(0,W.jsxs)(`svg`,{viewBox:`0 0 80 80`,role:`presentation`,focusable:`false`,children:[(0,W.jsx)(`path`,{d:`M60.5 17.5C42.2 18.1 28.7 24.8 22.7 36c-5.3 9.9-2.5 21.8 6.6 27.3 9.1 5.6 21.4 2.8 27.5-6.3 6.2-9.2 5.4-23.1 3.7-39.5Z`,fill:`currentColor`}),(0,W.jsx)(`path`,{d:`M22 61.5C29.4 48.2 40.5 37.8 55.4 29`,fill:`none`,stroke:`#33371b`,strokeLinecap:`round`,strokeWidth:`5`})]})}),(0,W.jsx)(`span`,{className:`login-loader-scanline`})]}),(0,W.jsxs)(`div`,{className:`login-loader-copy`,children:[(0,W.jsx)(`span`,{className:`login-loader-eyebrow`,children:`Secure OTP access`}),(0,W.jsx)(`h1`,{className:`login-loader-title`,children:`Preparing your login`}),(0,W.jsx)(`p`,{className:`login-loader-message`,children:e}),(0,W.jsx)(`div`,{className:`login-loader-progress`,role:`progressbar`,"aria-label":`Preparing secure login session`,children:(0,W.jsx)(`span`,{})}),(0,W.jsxs)(`div`,{className:`login-loader-status`,children:[(0,W.jsx)(`span`,{className:`login-loader-status-dot`,"aria-hidden":`true`}),(0,W.jsx)(`span`,{children:`Establishing an encrypted session`})]})]})]})})}var tl=``.replace(/\/$/,``),nl=6,rl=`
.admin-otp-page {
  min-height: 100vh !important;
  width: 100%;
  background: #fff !important;
  color: #151515 !important;
  padding: 35px 5% !important;
  position: relative;
  overflow: hidden;
  font-family: Arial, Helvetica, sans-serif !important;
  isolation: isolate;
}

.admin-otp-page * {
  box-sizing: border-box;
}

.admin-top-brand {
  display: flex;
  align-items: center;
  gap: 22px;
  max-width: 1450px;
  margin: 0 auto 65px;
  position: relative;
  z-index: 2;
}

.admin-brand-logo {
  font-size: 35px;
  line-height: .9;
  font-weight: 900;
  letter-spacing: -2px;
  color: #111;
}

.admin-brand-logo span {
  display: block;
}

.admin-brand-divider {
  width: 2px;
  height: 60px;
  background: #dedede;
}

.admin-brand-title {
  font-size: 29px;
  font-weight: 700;
  color: #171717;
}

.admin-gold-shape {
  position: absolute;
  width: 290px;
  height: 290px;
  background: linear-gradient(140deg, #dfc69c, #a77d3d);
  transform: rotate(45deg);
  border-radius: 45px;
  opacity: .9;
  z-index: -1;
  pointer-events: none;
}

.admin-gold-top {
  top: -185px;
  right: -100px;
}

.admin-gold-bottom {
  bottom: -210px;
  left: -130px;
}

.admin-login-card {
  width: min(1100px, 96%);
  min-height: 550px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 36% 64%;
  background: rgba(255,255,255,.97);
  border: 1px solid #e9e6e1;
  border-radius: 30px;
  box-shadow: 0 18px 45px rgba(0,0,0,.12);
  position: relative;
  z-index: 1;
  padding: 45px;
}

.admin-illustration {
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 2px solid #e3e0dc;
  padding: 20px;
}

.admin-bag-art {
  width: 100%;
  max-width: 290px;
  height: 290px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #faf7f2;
}

.admin-bag-art svg {
  width: 230px;
  height: 230px;
}

.admin-form-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 0 0 60px;
  min-width: 0;
}

.admin-form-panel h1 {
  font-size: 38px;
  line-height: 1.2;
  margin: 0 0 12px;
  color: #151515;
  font-weight: 750;
}

.admin-form-subtitle {
  font-size: 18px;
  color: #626262;
  line-height: 1.5;
  margin: 0 0 38px;
}

.admin-field {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 25px;
}

.admin-field label {
  font-size: 17px;
  font-weight: 650;
  color: #171717;
}

.admin-field input {
  width: 100%;
  height: 60px;
  padding: 0 20px;
  border: 1px solid #d6d6d6;
  border-radius: 13px;
  background: #fff;
  color: #171717;
  font-size: 17px;
  outline: none;
}

.admin-field input:focus {
  border-color: #b18b50;
  box-shadow: 0 0 0 3px rgba(177,139,80,.12);
}

.admin-otp-primary {
  width: 100%;
  min-height: 62px;
  border: none;
  border-radius: 13px;
  background: linear-gradient(110deg, #b18b50, #c19b5c);
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  transition: .2s ease;
}

.admin-otp-primary:hover {
  filter: brightness(.96);
  transform: translateY(-1px);
}

.admin-otp-primary:disabled {
  opacity: .6;
  cursor: not-allowed;
  transform: none;
}

.admin-otp-info {
  margin-top: 25px;
  text-align: center;
  color: #555;
  font-size: 15px;
  line-height: 1.5;
}

.admin-otp-notice {
  padding: 12px 15px;
  border-radius: 10px;
  margin-bottom: 20px;
  font-size: 14px;
}

.admin-otp-notice.success {
  background: #f3f8f0;
  color: #315b35;
}

.admin-otp-notice.error {
  background: #fff1ef;
  color: #a52a20;
}

.admin-otp-notice.info {
  background: #f5f4f0;
  color: #555;
}

.admin-otp-digits {
  display: flex;
  gap: 12px;
  justify-content: space-between;
  margin: 28px 0;
}

.admin-otp-digits input {
  width: 56px;
  height: 62px;
  border: 1px solid #d8d4ce;
  border-radius: 12px;
  text-align: center;
  font-size: 25px;
  font-weight: 700;
  color: #171717;
  outline: none;
}

.admin-otp-digits input:focus {
  border-color: #b18b50;
  box-shadow: 0 0 0 3px rgba(177,139,80,.12);
}

.admin-otp-actions {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  margin-top: 22px;
}

.admin-otp-text-button {
  border: none;
  background: none;
  color: #9a733b;
  font-weight: 650;
  cursor: pointer;
  font-size: 15px;
}

.admin-otp-text-button:disabled {
  opacity: .5;
  cursor: not-allowed;
}

.admin-otp-attempts {
  display: block;
  color: #777;
  text-align: center;
  margin-bottom: 18px;
}

@media(max-width: 820px) {
  .admin-otp-page {
    padding: 25px 15px !important;
  }

  .admin-top-brand {
    margin-bottom: 35px;
  }

  .admin-brand-logo {
    font-size: 27px;
  }

  .admin-brand-title {
    font-size: 22px;
  }

  .admin-login-card {
    grid-template-columns: 1fr;
    padding: 25px;
    min-height: auto;
  }

  .admin-illustration {
    border-right: none;
    border-bottom: 1px solid #e3e0dc;
    padding: 5px 5px 25px;
  }

  .admin-bag-art {
    height: 170px;
    max-width: 200px;
  }

  .admin-bag-art svg {
    width: 145px;
    height: 145px;
  }

  .admin-form-panel {
    padding: 30px 0 5px;
  }

  .admin-form-panel h1 {
    font-size: 29px;
  }

  .admin-form-subtitle {
    font-size: 15px;
    margin-bottom: 25px;
  }

  .admin-otp-digits {
    gap: 7px;
  }

  .admin-otp-digits input {
    width: 43px;
    height: 53px;
  }
}

@media(max-width: 420px) {
  .admin-login-card {
    padding: 18px;
  }

  .admin-brand-title {
    font-size: 19px;
  }

  .admin-otp-digits input {
    width: 38px;
    height: 48px;
  }
}
`;function il(e){return`${tl}${e}`}async function al(e){return await e.json().catch(()=>({}))}function ol(e){return!e||!e.startsWith(`/`)||e.startsWith(`//`)?`/dashboard`:e}function sl(e){return{id:e.id,email:e.email,full_name:e.full_name||e.name||``,role:e.role,status:e.status||``}}function cl(e,t){return e.message?.trim()||t}var ll=[.42,0,.58,1];function ul(){return{idle:{x:0,y:0,scale:1,rotateX:0,opacity:1,transition:{duration:.3,ease:ll}},success:e=>({x:0,y:[0,-9,12],scale:[1,1.06,.84],rotateX:[0,0,68],opacity:[1,1,0],transition:{delay:e.index*.07,duration:.68,times:[0,.42,1],ease:ll}})}}var dl=3900;function fl(){let[e]=Fn();(0,x.useRef)(null);let t=(0,x.useRef)(Array(nl).fill(null));(0,x.useMemo)(()=>ul(),[]);let n=(0,x.useMemo)(()=>ol(e.get(`next`)),[e]),[r,i]=(0,x.useState)(`email`),[a,o]=(0,x.useState)(``),[s,c]=(0,x.useState)(``),[l,u]=(0,x.useState)(``),[d,f]=(0,x.useState)(``),[p,m]=(0,x.useState)(0),[h,g]=(0,x.useState)(null),[_,v]=(0,x.useState)(`/dashboard`),[y,b]=(0,x.useState)(null),[S,C]=(0,x.useState)(null),[w,T]=(0,x.useState)(!0),[E,D]=(0,x.useState)(!1),[O,k]=(0,x.useState)(!1),[A,j]=(0,x.useState)(`idle`),[M,N]=(0,x.useState)(!1);(0,x.useEffect)(()=>{let e=!1;async function t(){T(!0);try{let t=await fetch(il(`/react/api/auth/session`),{credentials:`include`,headers:{Accept:`application/json`}}),n=await al(t);if(e)return;if(!t.ok||!n.success)throw Error(`Unable to load login session.`);u(n.csrf_token),v(n.dashboard_url||`/dashboard`);let r=await si();if(e)return;if(r.authenticated&&r.user){b(sl(r.user)),i(`authenticated`);return}n.pending_otp&&(f(n.pending_otp.masked_email),m(n.pending_otp.expiry_minutes),g(n.pending_otp.remaining_attempts),i(`otp`))}catch(t){e||C({kind:`error`,text:t instanceof Error?t.message:`Unable to load login session.`})}finally{e||T(!1)}}return t(),()=>{e=!0}},[]),(0,x.useEffect)(()=>{if(r!==`otp`)return;let e=window.setTimeout(()=>{t.current[0]?.focus()},80);return()=>window.clearTimeout(e)},[r]),(0,x.useEffect)(()=>{s===``&&(j(`idle`),N(!1))},[s]);async function P(e){e.preventDefault(),C(null);let t=a.trim().toLowerCase();if(!t){C({kind:`error`,text:`Enter your registered email address.`});return}D(!0);try{let e=await fetch(il(`/react/api/auth/request-otp`),{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-CSRF-Token":l},body:JSON.stringify({email:t,next:n})}),r=await al(e);if(!e.ok||!r.success){if(r.code===`csrf_failed`){window.location.reload();return}throw Error(cl(r,`Unable to send the OTP.`))}if(r.authenticated&&r.redirect_url){window.location.assign(n===`/dashboard`?r.redirect_url:n);return}r.csrf_token&&u(r.csrf_token),f(r.masked_email||t),m(r.expiry_minutes||0),g(r.max_attempts??null),c(``),i(`otp`),C({kind:`success`,text:r.message||`OTP sent successfully.`})}catch(e){C({kind:`error`,text:e instanceof Error?e.message:`Unable to send the OTP.`})}finally{D(!1)}}async function ee(e){if(e.preventDefault(),C(null),!/^\d{6}$/.test(s)){C({kind:`error`,text:`Enter the complete six-digit OTP.`});return}D(!0);try{let e=await fetch(il(`/react/api/auth/verify-otp`),{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-CSRF-Token":l},body:JSON.stringify({otp:s})}),t=await al(e);if(t.csrf_token&&u(t.csrf_token),!e.ok||!t.success){if(t.code===`csrf_failed`){window.location.reload();return}throw typeof t.remaining_attempts==`number`&&g(t.remaining_attempts),t.restart_required&&(i(`email`),c(``),f(``)),Error(cl(t,`Unable to verify the OTP.`))}if(!t.access_token||t.token_type?.toLowerCase()!==`bearer`)throw Error(`The server did not issue a JWT. Check that the updated backend is running.`);let r=await si();if(!r.authenticated||!r.user)throw Error(`JWT login could not be confirmed. Check HTTPS, cookie settings, and the API proxy.`);ci(),b(sl(r.user)),C({kind:`success`,text:t.message||`Login successful.`}),j(`success`),window.setTimeout(()=>N(!0),2450),window.setTimeout(()=>{i(`authenticated`),window.location.assign(r.user?.role===`user`&&n!==`/dashboard`?n:t.redirect_url||n||_)},dl)}catch(e){C({kind:`error`,text:e instanceof Error?e.message:`Unable to verify the OTP.`})}finally{D(!1)}}async function F(){C(null),k(!0);try{let e=await fetch(il(`/react/api/auth/resend-otp`),{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-CSRF-Token":l},body:JSON.stringify({})}),n=await al(e);if(n.csrf_token&&u(n.csrf_token),!e.ok||!n.success){if(n.code===`csrf_failed`){window.location.reload();return}throw n.restart_required&&(i(`email`),c(``)),Error(cl(n,`Unable to resend the OTP.`))}f(n.masked_email||d),m(n.expiry_minutes||p),c(``),C({kind:`success`,text:n.message||`A new OTP was sent.`}),t.current[0]?.focus()}catch(e){C({kind:`error`,text:e instanceof Error?e.message:`Unable to resend the OTP.`})}finally{k(!1)}}function I(e){c(e.replace(/\D/g,``).slice(0,6))}function te(e){e.key===`Enter`&&s.length!==6&&(e.preventDefault(),C({kind:`error`,text:`Enter the complete six-digit OTP.`}))}function ne(){i(`email`),c(``),f(``),g(null),C(null)}let re=(0,x.useMemo)(()=>{let e=s.split(``);for(;e.length<nl;)e.push(``);return e.slice(0,nl)},[s]);function ie(e,t){let n=re.slice();n[e]=t,I(n.join(``))}function L(e,n){if(A!==`idle`)return;let r=n.target.value.slice(-1);r&&!/^\d$/.test(r)||(ie(e,r),r&&e<nl-1&&t.current[e+1]?.focus())}function R(e,n){if(A===`idle`){if(n.key===`ArrowLeft`&&e>0){n.preventDefault(),t.current[e-1]?.focus();return}if(n.key===`ArrowRight`&&e<nl-1){n.preventDefault(),t.current[e+1]?.focus();return}if(n.key===`Backspace`&&!re[e]&&e>0){n.preventDefault(),ie(e-1,``),t.current[e-1]?.focus();return}te(n)}}function ae(e){if(A!==`idle`)return;e.preventDefault();let n=e.clipboardData.getData(`text`).replace(/\D/g,``).slice(0,nl);if(!n)return;I(n);let r=n.length<nl?n.length:nl-1;t.current[r]?.focus()}return w?(0,W.jsx)(el,{}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:rl}),(0,W.jsxs)(`main`,{className:`admin-otp-page`,children:[(0,W.jsx)(`div`,{className:`admin-gold-shape admin-gold-top`}),(0,W.jsx)(`div`,{className:`admin-gold-shape admin-gold-bottom`}),(0,W.jsxs)(`header`,{className:`admin-top-brand`,children:[(0,W.jsxs)(`div`,{className:`admin-brand-logo`,children:[(0,W.jsx)(`span`,{children:`TATA`}),(0,W.jsx)(`span`,{children:`CLiQ`})]}),(0,W.jsx)(`div`,{className:`admin-brand-divider`}),(0,W.jsx)(`div`,{className:`admin-brand-title`,children:`Admin Portal`})]}),(0,W.jsxs)(`section`,{className:`admin-login-card`,children:[(0,W.jsx)(`div`,{className:`admin-illustration`,children:(0,W.jsx)(`div`,{className:`admin-bag-art`,children:(0,W.jsxs)(`svg`,{viewBox:`0 0 220 220`,fill:`none`,children:[(0,W.jsx)(`path`,{d:`M57 76h106l10 113H47L57 76Z`,stroke:`#777`,strokeWidth:`2.5`}),(0,W.jsx)(`path`,{d:`M78 77V48a32 32 0 0 1 64 0v29`,stroke:`#333`,strokeWidth:`3`}),(0,W.jsx)(`path`,{d:`M91 77V48a19 19 0 0 1 38 0v29`,stroke:`#333`,strokeWidth:`3`}),(0,W.jsx)(`circle`,{cx:`111`,cy:`128`,r:`24`,stroke:`#B18B50`,strokeWidth:`8`}),(0,W.jsx)(`path`,{d:`m128 145 18 18`,stroke:`#B18B50`,strokeWidth:`8`,strokeLinecap:`round`}),(0,W.jsx)(`rect`,{x:`23`,y:`157`,width:`75`,height:`33`,rx:`2`,fill:`#fff`,stroke:`#999`,strokeWidth:`2`}),(0,W.jsx)(`path`,{d:`M46 157v33`,stroke:`#B18B50`,strokeWidth:`8`}),(0,W.jsx)(`path`,{d:`M23 168h75`,stroke:`#999`,strokeWidth:`2`})]})})}),(0,W.jsxs)(`div`,{className:`admin-form-panel`,children:[S&&(0,W.jsx)(`div`,{className:`admin-otp-notice ${S.kind}`,role:S.kind===`error`?`alert`:`status`,children:S.text}),r===`authenticated`?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`h1`,{children:`Welcome to Admin Portal`}),(0,W.jsx)(`p`,{className:`admin-form-subtitle`,children:`You are already logged in.`}),(0,W.jsx)(`a`,{className:`admin-otp-primary`,href:_,style:{display:`flex`,alignItems:`center`,justifyContent:`center`,textDecoration:`none`,padding:`18px`},children:`Open Dashboard`})]}):r===`email`?(0,W.jsxs)(`form`,{onSubmit:P,noValidate:!0,children:[(0,W.jsx)(`h1`,{children:`Sign in to Admin Portal`}),(0,W.jsx)(`p`,{className:`admin-form-subtitle`,children:`Manage catalog, orders, customers, promotions and more.`}),(0,W.jsxs)(`div`,{className:`admin-field`,children:[(0,W.jsx)(`label`,{htmlFor:`admin-email`,children:`Email address`}),(0,W.jsx)(`input`,{id:`admin-email`,type:`email`,name:`email`,value:a,onChange:e=>o(e.target.value),placeholder:`Enter your registered admin email`,autoComplete:`email`,autoFocus:!0,required:!0})]}),(0,W.jsx)(`button`,{className:`admin-otp-primary`,type:`submit`,disabled:E||!l,children:E?`Sending OTP...`:`Send Login OTP`}),(0,W.jsx)(`p`,{className:`admin-otp-info`,children:`ⓘ A 6-digit OTP will be sent to your registered email address.`})]}):(0,W.jsxs)(`form`,{onSubmit:ee,noValidate:!0,children:[(0,W.jsx)(`h1`,{children:`Verify your email`}),(0,W.jsxs)(`p`,{className:`admin-form-subtitle`,children:[`Enter the six-digit OTP sent to`,` `,(0,W.jsx)(`strong`,{children:d}),p>0?` and expires in ${p} minutes.`:`.`]}),(0,W.jsx)(`div`,{className:`admin-otp-digits`,onPaste:ae,children:re.map((e,n)=>(0,W.jsx)(`input`,{type:`text`,inputMode:`numeric`,autoComplete:n===0?`one-time-code`:`off`,maxLength:1,ref:e=>{t.current[n]=e},value:e,onChange:e=>L(n,e),onKeyDown:e=>R(n,e),"aria-label":`OTP digit ${n+1}`},n))}),h!==null&&(0,W.jsxs)(`small`,{className:`admin-otp-attempts`,children:[h,` attempt`,h===1?``:`s`,` remaining`]}),(0,W.jsx)(`button`,{className:`admin-otp-primary`,type:`submit`,disabled:E||s.length!==6,children:E?`Verifying...`:`Verify & Sign In`}),(0,W.jsxs)(`div`,{className:`admin-otp-actions`,children:[(0,W.jsx)(`button`,{type:`button`,className:`admin-otp-text-button`,onClick:F,disabled:O,children:O?`Sending...`:`Resend OTP`}),(0,W.jsx)(`button`,{type:`button`,className:`admin-otp-text-button`,onClick:ne,disabled:E||O,children:`Change email`})]})]})]})]})]})]})}var pl=e=>(e||`requested`).replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase());function ml({orderId:e,csrf:t,refund:n,onUpdate:r}){let[i,a]=(0,x.useState)(``),[o,s]=(0,x.useState)(``),[c,l]=(0,x.useState)(``),[u,d]=(0,x.useState)(``),[f,p]=(0,x.useState)(!1),[m,h]=(0,x.useState)(``);return n?.status?(0,W.jsxs)(`section`,{className:`rudra-refund-panel`,children:[(0,W.jsx)(`h2`,{children:`Refund tracking`}),(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`b`,{children:pl(n.status)}),` · ₹`,Number(n.amount||0).toLocaleString(`en-IN`,{minimumFractionDigits:2})]}),(0,W.jsx)(`p`,{children:`The admin can update the expected refund initiation date. Bank holidays and settlement processing may delay the actual credit.`}),n.estimated_by&&(0,W.jsxs)(`p`,{children:[`Expected refund initiation by: `,(0,W.jsx)(`b`,{children:n.estimated_by})]}),n.reference&&(0,W.jsxs)(`p`,{children:[`Tracking reference: `,(0,W.jsx)(`b`,{children:n.reference})]}),n.note&&(0,W.jsx)(`p`,{children:n.note}),n.bank_details_received&&(0,W.jsxs)(`p`,{children:[`Bank details provided (account ending `,n.bank_account_last4,`).`]}),n.status===`closed`&&(0,W.jsx)(`p`,{className:`rudra-refund-closed`,children:`Refund case closed after the admin recorded successful settlement. Check your bank statement and contact support if the credit is missing.`}),n.status===`bank_details_requested`&&(0,W.jsxs)(`form`,{onSubmit:async n=>{n.preventDefault(),p(!0),h(``);try{let n=await fetch(`/react/api/orders/${encodeURIComponent(e)}/refund/bank-details`,{method:`POST`,credentials:`include`,cache:`no-store`,headers:{"Content-Type":`application/json`,"X-CSRF-Token":t},body:JSON.stringify({holder_name:i,bank_name:o,account_number:c,ifsc:u,csrf_token:t})}),a=await n.json();if(!n.ok||a.success===!1)throw Error(a.message||`Unable to save`);l(``),h(`Bank details submitted securely.`),await r()}catch(e){h(e instanceof Error?e.message:`Unable to save`)}finally{p(!1)}},autoComplete:`off`,children:[(0,W.jsx)(`h3`,{children:`Provide bank details for manual refund`}),(0,W.jsx)(`p`,{children:`Only the store admin can request this. If you paid with Razorpay, the original payment method is normally preferred.`}),(0,W.jsxs)(`label`,{children:[`Account holder`,(0,W.jsx)(`input`,{value:i,onChange:e=>a(e.target.value),required:!0,minLength:3,maxLength:120})]}),(0,W.jsxs)(`label`,{children:[`Bank name`,(0,W.jsx)(`input`,{value:o,onChange:e=>s(e.target.value),required:!0,minLength:3,maxLength:120})]}),(0,W.jsxs)(`label`,{children:[`Account number`,(0,W.jsx)(`input`,{type:`text`,inputMode:`numeric`,autoComplete:`off`,value:c,onChange:e=>l(e.target.value),required:!0,pattern:`[0-9]{6,20}`})]}),(0,W.jsxs)(`label`,{children:[`IFSC code`,(0,W.jsx)(`input`,{value:u,onChange:e=>d(e.target.value.toUpperCase()),required:!0,pattern:`[A-Z]{4}0[A-Z0-9]{6}`,maxLength:11})]}),(0,W.jsx)(`button`,{type:`submit`,disabled:f,children:f?`Submitting…`:`Submit bank details securely`})]}),m&&(0,W.jsx)(`p`,{role:`status`,children:m}),n.history?.length?(0,W.jsx)(`ol`,{children:n.history.map((e,t)=>(0,W.jsxs)(`li`,{children:[pl(e.status),` · `,e.at?.slice(0,10),e.note?` — ${e.note}`:``]},t))}):null]}):null}var hl=[`placed`,`confirmed`,`processing`,`packed`,`shipped`,`out_for_delivery`,`delivered`],gl=e=>({placed:`Order received`,confirmed:`Accepted by admin`,processing:`Preparing order`,packed:`Packed`,shipped:`Shipped`,out_for_delivery:`Out for delivery`,delivered:`Delivered`})[e]||e.replaceAll(`_`,` `),_l=e=>{if(!e)return``;let t=new Date(e.includes(`T`)?e:`${e}T12:00:00`);return Number.isNaN(t.getTime())?e:t.toLocaleString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`,...e.includes(`T`)?{hour:`numeric`,minute:`2-digit`}:{}})};function vl({order:e,compact:t=!1}){let n=hl.indexOf(String(e.status||``)),r=e.status_history||[];return(0,W.jsxs)(`section`,{className:`order-tracking ${t?`compact`:``}`,"aria-label":`Order delivery tracking`,children:[(0,W.jsx)(`h3`,{children:`Order tracking`}),e.estimated_delivery_date&&e.status!==`delivered`&&e.status!==`cancelled`&&(0,W.jsxs)(`p`,{className:`order-tracking-eta`,children:[`Estimated arrival: `,(0,W.jsx)(`strong`,{children:_l(e.estimated_delivery_date)})]}),e.status===`delivered`&&(0,W.jsxs)(`p`,{className:`order-tracking-delivered`,children:[`Delivered `,_l(e.delivered_at||``)]}),e.status===`cancelled`&&(0,W.jsx)(`p`,{className:`order-tracking-cancelled`,children:`This order was cancelled.`}),(0,W.jsx)(`ol`,{children:hl.map((e,t)=>{let i=[...r].reverse().find(t=>t.status===e),a=n>=t||!!i;return(0,W.jsxs)(`li`,{className:a?`done`:``,children:[(0,W.jsx)(`span`,{className:`order-tracking-dot`,children:a?`✓`:`○`}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`b`,{children:gl(e)}),i?.at&&(0,W.jsx)(`small`,{children:_l(i.at)}),i?.note&&(0,W.jsx)(`small`,{children:i.note})]})]},e)})}),(0,W.jsx)(`p`,{className:`order-tracking-foot`,children:`Status is updated directly by Rudraamshika admin. Estimated dates may change as your order progresses.`})]})}var yl=`/react/api/commerce`,bl=class extends Error{status;code;csrfToken;constructor(e,t,n=`REQUEST_FAILED`,r=``){super(e),this.name=`CommerceRequestError`,this.status=t,this.code=n,this.csrfToken=r}},xl=`
  @import url("https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");
  .react-order-detail-page {
    --order-detail-olive: #33371b;
    --order-detail-olive-hover: #454b24;
    --order-detail-olive-soft: #eef0e6;
    --order-detail-ink: #242815;
    --order-detail-muted: #626856;
    --order-detail-border: #d9ddcc;
    --order-detail-page-gutter: clamp(10px, 2vw, 36px);
    width: 100%;
    padding: 32px var(--order-detail-page-gutter) 56px;
    box-sizing: border-box;
    min-width: 0;
    overflow-x: clip;
    background: #f7f7f2;
    color: var(--order-detail-ink);
    font-family: "Nunito", Arial, Helvetica, sans-serif;
  }

  .react-order-detail-page *,
  .react-order-detail-page *::before,
  .react-order-detail-page *::after {
    box-sizing: border-box;
    font-family: "Nunito", Arial, Helvetica, sans-serif !important;
  }

  .order-detail-heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 24px;
  }

  .order-detail-eyebrow {
    display: block;
    margin-bottom: 8px;
    color: var(--order-detail-olive);
    font-size: 0.78rem;
    font-weight: 850;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .order-detail-heading h1 {
    margin: 0;
    color: var(--order-detail-ink);
    font-size: clamp(2rem, 4vw, 3.15rem);
    line-height: 1.05;
    letter-spacing: -0.04em;
    overflow-wrap: anywhere;
  }

  .order-detail-heading p {
    margin: 10px 0 0;
    color: var(--order-detail-muted);
  }

  .order-detail-heading-actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 9px;
  }

  .order-detail-button {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 11px 18px;
    border: 1px solid transparent;
    border-radius: 12px;
    font: inherit;
    font-size: 0.9rem;
    font-weight: 780;
    text-decoration: none;
    cursor: pointer;
    transition:
      transform 150ms ease,
      background-color 150ms ease,
      border-color 150ms ease;
  }

  .order-detail-button:hover {
    transform: translateY(-1px);
  }

  .order-detail-button:disabled {
    cursor: wait;
    opacity: 0.62;
    transform: none;
  }

  .order-detail-button-primary {
    border-color: var(--order-detail-olive);
    background: var(--order-detail-olive);
    color: #ffffff;
    box-shadow: 0 10px 24px rgba(51, 55, 27, 0.2);
  }

  .order-detail-button-primary:hover {
    border-color: var(--order-detail-olive-hover);
    background: var(--order-detail-olive-hover);
    color: #ffffff;
  }

  .order-detail-button:focus-visible,
  .order-detail-item-media:focus-visible,
  a.order-detail-item-name:focus-visible,
  .order-detail-coupon-form input:focus-visible {
    outline: 3px solid rgba(51, 55, 27, 0.22);
    outline-offset: 2px;
  }

  .order-detail-button-secondary {
    border-color: var(--order-detail-border);
    background: #ffffff;
    color: var(--order-detail-ink);
  }

  .order-detail-button-secondary:hover {
    border-color: var(--order-detail-olive);
    background: var(--order-detail-olive-soft);
  }

  .order-detail-button-full {
    width: 100%;
  }

  .order-detail-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(310px, 390px);
    align-items: start;
    gap: 24px;
  }

  .order-detail-card {
    border: 1px solid var(--order-detail-border);
    border-radius: 22px;
    background: #ffffff;
    box-shadow: 0 18px 46px rgba(51, 55, 27, 0.07);
  }

  .order-detail-main-card {
    padding: 24px;
  }

  .order-detail-main-card h2,
  .order-detail-summary h2 {
    margin: 0 0 18px;
    color: var(--order-detail-ink);
    font-size: 1.35rem;
  }

  .order-detail-items {
    display: grid;
    gap: 14px;
  }

  .order-detail-item {
    display: grid;
    grid-template-columns:
      160px minmax(0, 1fr) auto;
    grid-template-rows: auto auto;
    align-items: start;
    gap: 12px 18px;
    padding: 14px;
    border: 1px solid var(--order-detail-border);
    border-radius: 18px;
    background:
      linear-gradient(
        135deg,
        #ffffff 0%,
        #f7f7f2 100%
      );
    box-shadow:
      0 10px 28px
      rgba(51, 55, 27, 0.055);
    transition:
      transform 160ms ease,
      border-color 160ms ease,
      box-shadow 160ms ease;
  }

  .order-detail-item:hover {
    transform: translateY(-1px);
    border-color: var(--order-detail-olive);
    box-shadow:
      0 15px 34px
      rgba(51, 55, 27, 0.085);
  }

  .order-detail-item-media {
    grid-column: 1;
    grid-row: 1 / span 2;
    width: 160px;
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border: 1px solid var(--order-detail-border);
    border-radius: 15px;
    background:
      radial-gradient(
        circle at top left,
        #f7f7f2,
        var(--order-detail-olive-soft)
      );
    color: var(--order-detail-olive);
    text-decoration: none;
  }

  .order-detail-item-media img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
  }

  .order-detail-item-placeholder {
    font-size: 2.65rem;
    line-height: 1;
    filter:
      drop-shadow(
        0 8px 13px
        rgba(51, 55, 27, 0.15)
      );
  }

  .order-detail-item-copy {
    grid-column: 2;
    grid-row: 1;
    min-width: 0;
  }

  .order-detail-item-category {
    display: block;
    margin-bottom: 5px;
    color: var(--order-detail-olive);
    font-size: 0.7rem;
    font-weight: 850;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .order-detail-item-name {
    color: var(--order-detail-ink);
    font-size: 1rem;
    font-weight: 850;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  a.order-detail-item-name {
    text-decoration: none;
  }

  a.order-detail-item-name:hover {
    color: var(--order-detail-olive);
  }

  .order-detail-item-copy p {
    margin: 6px 0 0;
    color: var(--order-detail-muted);
    font-size: 0.87rem;
    line-height: 1.45;
  }

  .order-detail-item-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin-top: 10px;
  }

  .order-detail-item-pill {
    display: inline-flex;
    align-items: center;
    padding: 6px 9px;
    border: 1px solid var(--order-detail-border);
    border-radius: 999px;
    background: #f7f7f2;
    color: var(--order-detail-muted);
    font-size: 0.72rem;
    font-weight: 750;
  }

  .order-detail-fulfillment {
    grid-column: 2;
    grid-row: 2;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
    gap: 8px;
    margin: 0;
    padding: 11px;
    border: 1px solid var(--order-detail-border);
    border-radius: 12px;
    background: var(--order-detail-olive-soft);
  }

  .order-detail-fulfillment > div {
    min-width: 0;
  }

  .order-detail-fulfillment dt {
    margin: 0 0 4px;
    color: var(--order-detail-muted);
    font-size: 0.63rem;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .order-detail-fulfillment dd {
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--order-detail-ink);
    font-size: 0.77rem;
    font-weight: 850;
    line-height: 1.35;
  }


  .order-detail-subscription {
    display: grid;
    gap: 8px;
    margin-top: 12px;
    padding: 12px;
    border: 1px solid var(--order-detail-border);
    border-radius: 12px;
    background: #f7f7f2;
  }

  .order-detail-subscription-row {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: var(--order-detail-muted);
    font-size: 0.78rem;
  }

  .order-detail-subscription-row strong {
    color: var(--order-detail-ink);
    text-align: right;
  }

  .order-detail-subscription-list {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .order-detail-subscription-chip {
    padding: 5px 8px;
    border-radius: 8px;
    background: var(--order-detail-olive-soft);
    color: var(--order-detail-muted);
    font-size: 0.7rem;
    font-weight: 750;
  }

  .order-detail-item-price {
    grid-column: 3;
    grid-row: 1 / span 2;
    min-width: 170px;
    height: 100%;
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 5px;
    text-align: right;
  }

  .order-detail-item-subtotal {
    color: var(--order-detail-olive);
    font-size: 1.08rem;
    font-weight: 900;
  }

  .order-detail-item-price small {
    color: var(--order-detail-muted);
    font-size: 0.76rem;
    line-height: 1.4;
  }

  .order-detail-item-report {
    min-width: 170px;
    min-height: 46px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: auto;
    padding: 11px 18px;
    border: 1px solid #b42318;
    border-radius: 11px;
    background: #b42318;
    color: #ffffff;
    font-size: 0.88rem;
    font-weight: 850;
    line-height: 1.1;
    text-align: center;
    text-decoration: none;
    box-shadow: 0 8px 18px rgba(180, 35, 24, 0.18);
    transition:
      background-color 150ms ease,
      border-color 150ms ease,
      transform 150ms ease;
  }

  .order-detail-item-report:hover {
    border-color: #991b1b;
    background: #991b1b;
    color: #ffffff;
    transform: translateY(-1px);
  }

  .order-detail-empty-item {
    display: block;
    padding: 24px;
    border: 1px dashed var(--order-detail-border);
    border-radius: 16px;
    background: #f7f7f2;
    color: var(--order-detail-muted);
    text-align: center;
  }

  .order-detail-address-heading {
    margin-top: 30px !important;
  }

  .order-detail-address {
    padding: 19px;
    border: 1px solid var(--order-detail-border);
    border-radius: 16px;
    background: #f7f7f2;
  }

  .order-detail-address strong {
    color: var(--order-detail-ink);
    font-size: 1rem;
  }

  .order-detail-address p {
    margin: 7px 0 0;
    color: var(--order-detail-muted);
    line-height: 1.55;
  }

  .order-detail-gps {
    display: inline-flex;
    margin-top: 12px;
    padding: 7px 10px;
    border-radius: 999px;
    background: var(--order-detail-olive-soft);
    color: var(--order-detail-olive);
    font-size: 0.76rem;
    font-weight: 750;
  }

  .order-detail-summary {
    position: sticky;
    top: 94px;
    padding: 24px;
  }

  .order-detail-status {
    display: inline-flex;
    align-items: center;
    margin-bottom: 18px;
    padding: 7px 11px;
    border-radius: 999px;
    background: #f7f7f2;
    color: var(--order-detail-muted);
    font-size: 0.75rem;
    font-weight: 850;
    text-transform: capitalize;
  }

  .order-detail-status.placed,
  .order-detail-status.paid,
  .order-detail-status.delivered,
  .order-detail-status.completed {
    background: var(--order-detail-olive-soft);
    color: var(--order-detail-olive);
  }

  .order-detail-status.payment-pending,
  .order-detail-status.pending,
  .order-detail-status.processing {
    background: var(--order-detail-olive-soft);
    color: var(--order-detail-olive);
  }

  .order-detail-status.failed,
  .order-detail-status.cancelled,
  .order-detail-status.verification-failed {
    background: #fee2e2;
    color: #991b1b;
  }

  .order-detail-coupon {
    margin: 0 0 16px;
    padding: 15px;
    border: 1px solid var(--order-detail-border);
    border-radius: 15px;
    background: var(--order-detail-olive-soft);
  }

  .order-detail-coupon-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 11px;
  }

  .order-detail-coupon-head strong {
    color: var(--order-detail-ink);
  }

  .order-detail-coupon-head span {
    max-width: 160px;
    color: var(--order-detail-muted);
    font-size: 0.72rem;
    line-height: 1.35;
    text-align: right;
  }

  .order-detail-coupon-form {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 9px;
  }

  .order-detail-coupon-form input {
    width: 100%;
    min-width: 0;
    min-height: 43px;
    padding: 9px 11px;
    border: 1px solid var(--order-detail-border);
    border-radius: 10px;
    background: #ffffff;
    color: var(--order-detail-ink);
    font: inherit;
    font-weight: 700;
    text-transform: uppercase;
    outline: none;
  }

  .order-detail-coupon-form input:focus {
    border-color: var(--order-detail-olive);
    box-shadow: 0 0 0 3px rgba(51, 55, 27, 0.13);
  }

  .order-detail-coupon-current {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: 10px;
    padding: 9px 10px;
    border: 1px solid var(--order-detail-border);
    border-radius: 10px;
    background: var(--order-detail-olive-soft);
    color: var(--order-detail-olive);
    font-size: 0.78rem;
    font-weight: 760;
  }

  .order-detail-coupon-current .order-detail-button {
    min-height: 34px;
    padding: 6px 10px;
    font-size: 0.76rem;
  }

  .order-detail-coupon-message {
    margin: 9px 0 0;
    color: var(--order-detail-olive);
    font-size: 0.78rem;
    font-weight: 700;
    line-height: 1.45;
  }

  .order-detail-coupon-message.error {
    color: #b42332;
  }

  .order-detail-summary-discount,
  .order-detail-summary-discount strong {
    color: var(--order-detail-olive);
  }

  .order-detail-summary-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    padding: 12px 0;
    border-bottom: 1px solid var(--order-detail-border);
    color: var(--order-detail-muted);
  }

  .order-detail-summary-line strong {
    color: var(--order-detail-ink);
  }

  .order-detail-summary-grand {
    margin-bottom: 18px;
    padding: 18px 0;
    border-bottom: 0;
    color: var(--order-detail-ink);
    font-size: 1.08rem;
    font-weight: 820;
  }

  .order-detail-summary-grand strong {
    color: var(--order-detail-olive);
    font-size: 1.35rem;
  }

  .order-detail-payment-meta {
    margin: 0 0 18px;
    padding: 16px;
    border-radius: 14px;
    background: #f7f7f2;
  }

  .order-detail-payment-meta p {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 18px;
    margin: 0;
    padding: 7px 0;
    color: var(--order-detail-muted);
    font-size: 0.87rem;
  }

  .order-detail-payment-meta p + p {
    border-top: 1px solid var(--order-detail-border);
  }

  .order-detail-payment-meta strong {
    color: var(--order-detail-ink);
  }

  .order-detail-payment-meta span {
    text-align: right;
    text-transform: capitalize;
  }

  .order-detail-cod-online {
    margin: 0 0 16px;
    padding: 14px;
    border: 1px solid #d9ddcc;
    border-radius: 14px;
    background: #f7f7f2;
  }

  .order-detail-cod-online strong {
    display: block;
    margin-bottom: 5px;
    color: var(--order-detail-ink);
  }

  .order-detail-cod-online p {
    margin: 0;
    color: var(--order-detail-muted);
    font-size: 0.82rem;
    line-height: 1.45;
  }

  .order-detail-warning {
    margin: 16px 0 0;
    padding: 13px 14px;
    border: 1px solid #fecaca;
    border-radius: 12px;
    background: #fff1f2;
    color: #9f1d2d;
    font-size: 0.84rem;
    line-height: 1.5;
  }

  .order-detail-alert,
  .order-detail-loading,
  .order-detail-empty {
    padding: 24px;
    border-radius: 18px;
    text-align: center;
  }

  .order-detail-alert {
    border: 1px solid #fecaca;
    background: #fff1f2;
    color: #9f1d2d;
    font-weight: 650;
  }

  .order-detail-loading,
  .order-detail-empty {
    border: 1px solid var(--order-detail-border);
    background: #ffffff;
    box-shadow: 0 18px 46px rgba(51, 55, 27, 0.07);
    color: var(--order-detail-muted);
  }

  .order-detail-empty h2 {
    margin: 0 0 8px;
    color: var(--order-detail-ink);
  }

  .order-detail-empty p {
    margin: 0 0 20px;
  }

  @media (max-width: 1100px) {
    .react-order-detail-page {
      width: 100%;
      max-width: none;
      padding-top: 28px;
      padding-right: var(--order-detail-page-gutter);
      padding-bottom: 50px;
      padding-left: var(--order-detail-page-gutter);
    }

    .order-detail-layout {
      grid-template-columns: minmax(0, 1fr) 330px;
    }
  }

  @media (max-width: 850px) {
    .order-detail-layout {
      grid-template-columns: 1fr;
      gap: 12px;
    }

    .order-detail-summary {
      position: static;
      top: auto;
    }
  }

  @media (max-width: 620px) {
    .react-order-detail-page {
      min-height: 100dvh;
      padding-top: 12px;
      padding-right: var(--order-detail-page-gutter);
      padding-bottom: calc(88px + env(safe-area-inset-bottom, 0px));
      padding-left: var(--order-detail-page-gutter);
      background: #f7f7f2;
    }

    /* Compact mobile header. */
    .order-detail-heading {
      width: 100%;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-items: stretch;
      gap: 9px;
      margin: 0 0 12px;
      padding: 2px 0 0;
    }

    .order-detail-eyebrow,
    .order-detail-heading p {
      display: none;
    }

    .order-detail-heading h1 {
      margin: 0;
      font-size: clamp(1.42rem, 6.6vw, 1.72rem);
      line-height: 1.05;
      letter-spacing: -0.035em;
      overflow-wrap: anywhere;
    }

    .order-detail-heading-actions {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }

    .order-detail-heading-actions .order-detail-button {
      width: 100%;
      min-width: 0;
      min-height: 37px;
      padding: 7px 6px;
      border-radius: 9px;
      box-shadow: none;
      font-size: .69rem;
      line-height: 1.05;
      white-space: normal;
      text-align: center;
    }

    .order-detail-alert,
    .order-detail-loading,
    .order-detail-empty {
      padding: 14px 12px;
      border-radius: 13px;
      font-size: .83rem;
      line-height: 1.35;
    }

    .order-detail-layout {
      gap: 9px;
    }

    .order-detail-card {
      border-radius: 14px;
      box-shadow: 0 8px 22px rgba(51, 55, 27, .055);
    }

    .order-detail-main-card,
    .order-detail-summary {
      padding: 11px;
      border-radius: 14px;
    }

    .order-detail-main-card h2,
    .order-detail-summary h2 {
      margin-bottom: 10px;
      font-size: 1.05rem;
      line-height: 1.15;
    }

    .order-detail-items {
      gap: 8px;
    }

    /* Product stays visually dominant without using a tall card. */
    .order-detail-item {
      grid-template-columns: 118px minmax(0, 1fr);
      grid-template-rows: auto auto auto;
      align-items: start;
      gap: 10px;
      padding: 10px;
      border-radius: 14px;
      box-shadow: none;
    }

    .order-detail-item:hover {
      transform: none;
    }

    .order-detail-item-media {
      grid-column: 1;
      grid-row: 1;
      width: 118px;
      height: 148px;
      border-radius: 12px;
    }

    .order-detail-item-copy {
      grid-column: 2;
      grid-row: 1;
      align-self: start;
      min-width: 0;
      padding-top: 1px;
    }

    .order-detail-item-placeholder {
      font-size: 2rem;
    }

    .order-detail-item-category {
      margin-bottom: 3px;
      font-size: .57rem;
      letter-spacing: .035em;
    }

    .order-detail-item-name {
      font-size: .94rem;
      line-height: 1.16;
    }

    .order-detail-item-copy p {
      margin-top: 4px;
      font-size: .72rem;
      line-height: 1.3;
    }

    .order-detail-item-pills {
      gap: 4px;
      margin-top: 6px;
    }

    .order-detail-item-pill {
      padding: 4px 6px;
      font-size: .58rem;
      line-height: 1.1;
    }

    .order-detail-fulfillment {
      grid-column: 1 / -1;
      grid-row: 2;
      width: 100%;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0;
      margin: 0;
      padding: 3px 0;
      border: 0;
      border-top: 1px solid var(--order-detail-border);
      border-bottom: 1px solid var(--order-detail-border);
      border-radius: 0;
      background: transparent;
    }

    /* Plain professional detail layout — no individual cards/boxes. */
    .order-detail-fulfillment > div {
      min-width: 0;
      padding: 9px 10px;
      border-radius: 0;
      background: transparent;
    }

    .order-detail-fulfillment > div:nth-child(odd) {
      border-right: 1px solid var(--order-detail-border);
    }

    .order-detail-fulfillment > div:nth-child(n + 3) {
      border-top: 1px solid rgba(217, 221, 204, .72);
    }

    .order-detail-fulfillment dt {
      margin: 0 0 3px;
      color: var(--order-detail-muted);
      font-size: .53rem;
      font-weight: 800;
      letter-spacing: .025em;
      line-height: 1.1;
      text-transform: uppercase;
    }

    .order-detail-fulfillment dd {
      margin: 0;
      color: var(--order-detail-ink);
      font-size: .67rem;
      font-weight: 760;
      line-height: 1.25;
      overflow-wrap: anywhere;
    }

    .order-detail-subscription {
      gap: 5px;
      margin-top: 7px;
      padding: 8px;
      border-radius: 9px;
    }

    .order-detail-subscription-row {
      gap: 8px;
      font-size: .65rem;
      line-height: 1.25;
    }

    .order-detail-subscription-chip {
      padding: 4px 6px;
      font-size: .58rem;
    }

    .order-detail-item-price {
      grid-column: 1 / -1;
      grid-row: 3;
      width: 100%;
      min-width: 0;
      height: auto;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      justify-items: stretch;
      gap: 7px;
      padding-top: 8px;
      border-top: 1px solid var(--order-detail-border);
      text-align: left;
    }

    .order-detail-item-price small {
      font-size: .66rem;
      line-height: 1.25;
      text-align: left;
    }

    .order-detail-item-subtotal {
      font-size: .94rem;
      text-align: right;
    }

    .order-detail-item-report {
      grid-column: 1 / -1;
      width: 100%;
      min-width: 0;
      min-height: 44px;
      margin-top: 3px;
      padding: 10px 12px;
      border-radius: 10px;
      font-size: .78rem;
      box-shadow: none;
    }


    .order-detail-address-heading {
      margin-top: 15px !important;
    }

    .order-detail-address {
      padding: 11px;
      border-radius: 11px;
    }

    .order-detail-address strong {
      font-size: .88rem;
    }

    .order-detail-address p {
      margin-top: 5px;
      font-size: .72rem;
      line-height: 1.35;
    }

    .order-detail-gps {
      margin-top: 7px;
      padding: 5px 7px;
      font-size: .61rem;
      overflow-wrap: anywhere;
    }

    /* Summary is no longer sticky and is kept compact on phones. */
    .order-detail-summary {
      position: static;
    }

    .order-detail-status {
      margin-bottom: 10px;
      padding: 5px 8px;
      font-size: .63rem;
    }

    .order-detail-coupon {
      margin-bottom: 10px;
      padding: 10px;
      border-radius: 11px;
    }

    .order-detail-coupon-head {
      align-items: flex-start;
      gap: 5px;
      margin-bottom: 7px;
    }

    .order-detail-coupon-head strong {
      font-size: .82rem;
    }

    .order-detail-coupon-head span {
      max-width: 135px;
      font-size: .61rem;
      line-height: 1.25;
      text-align: right;
    }

    .order-detail-coupon-form {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 6px;
    }

    .order-detail-coupon-form input {
      min-height: 39px;
      padding: 8px 9px;
      border-radius: 8px;
      font-size: 16px;
    }

    .order-detail-coupon-form .order-detail-button {
      min-height: 39px;
      padding: 7px 10px;
      border-radius: 8px;
      font-size: .68rem;
      box-shadow: none;
    }

    .order-detail-coupon-current {
      margin-top: 7px;
      padding: 7px 8px;
      border-radius: 8px;
      font-size: .67rem;
    }

    .order-detail-coupon-current .order-detail-button {
      min-height: 31px;
      padding: 5px 8px;
      font-size: .65rem;
    }

    .order-detail-coupon-message {
      margin-top: 6px;
      font-size: .66rem;
      line-height: 1.3;
    }

    .order-detail-summary-line {
      gap: 10px;
      padding: 8px 0;
      font-size: .76rem;
    }

    .order-detail-summary-grand {
      margin-bottom: 10px;
      padding: 11px 0;
      font-size: .9rem;
    }

    .order-detail-summary-grand strong {
      font-size: 1.08rem;
    }

    .order-detail-payment-meta {
      margin-bottom: 10px;
      padding: 9px;
      border-radius: 10px;
    }

    .order-detail-payment-meta p {
      flex-direction: row;
      align-items: center;
      gap: 8px;
      padding: 6px 0;
      font-size: .7rem;
    }

    .order-detail-payment-meta span {
      max-width: 58%;
      text-align: right;
      overflow-wrap: anywhere;
    }

    .order-detail-cod-online {
      margin-bottom: 10px;
      padding: 9px;
      border-radius: 10px;
    }

    .order-detail-cod-online strong {
      font-size: .78rem;
    }

    .order-detail-cod-online p {
      font-size: .68rem;
      line-height: 1.3;
    }

    .order-detail-warning {
      margin-top: 9px;
      padding: 9px 10px;
      border-radius: 9px;
      font-size: .7rem;
      line-height: 1.35;
    }

    .order-detail-summary > .order-detail-button,
    .order-detail-button-full {
      min-height: 40px;
      padding: 8px 10px;
      border-radius: 9px;
      box-shadow: none;
      font-size: .75rem;
    }
  }

  @media (max-width: 390px) {
    .react-order-detail-page {
      --order-detail-page-gutter: 10px;
    }

    .order-detail-heading h1 {
      font-size: 1.34rem;
    }

    .order-detail-heading-actions {
      gap: 5px;
    }

    .order-detail-heading-actions .order-detail-button {
      min-height: 35px;
      padding-inline: 4px;
      font-size: .65rem;
    }

    .order-detail-main-card,
    .order-detail-summary {
      padding: 9px;
      border-radius: 12px;
    }

    .order-detail-item {
      grid-template-columns: 104px minmax(0, 1fr);
      gap: 8px;
      padding: 8px;
    }

    .order-detail-item-media {
      width: 104px;
      height: 130px;
    }

    .order-detail-coupon-form .order-detail-button {
      padding-inline: 8px;
      font-size: .64rem;
    }

    .order-detail-payment-meta p {
      font-size: .66rem;
    }
  }
  /* ================================================================
     ORDER DETAIL — SAME HORIZONTAL GUTTER AS PUBLIC ORDER PAGE
     ================================================================ */
  @media (min-width: 1700px) {
    .react-order-detail-page {
      --order-detail-page-gutter: clamp(32px, 2.5vw, 96px);
    }
  }

  @media (max-width: 1439px) {
    .react-order-detail-page {
      --order-detail-page-gutter: clamp(12px, 1.8vw, 24px);
    }
  }

  @media (max-width: 900px) {
    .react-order-detail-page {
      --order-detail-page-gutter: clamp(10px, 2vw, 18px);
    }
  }

  @media (max-width: 700px) {
    .react-order-detail-page {
      --order-detail-page-gutter: 10px;
    }
  }

  @media (max-width: 390px) {
    .react-order-detail-page {
      --order-detail-page-gutter: 10px;
    }
  }

  .react-order-detail-page,
  .order-detail-heading,
  .order-detail-layout,
  .order-detail-alert,
  .order-detail-loading,
  .order-detail-empty {
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
  }

  .order-detail-heading,
  .order-detail-layout,
  .order-detail-alert,
  .order-detail-loading,
  .order-detail-empty {
    width: 100%;
    margin-left: 0;
    margin-right: 0;
  }

`;function Sl(e){return`${``.replace(/\/$/,``)}${e}`}function Cl(e){return/^https?:\/\//i.test(e)?e:`${``.replace(/\/$/,``)}${e.startsWith(`/`)?e:`/${e}`}`}async function wl(e){let t=await e.json().catch(()=>({}));if(!e.ok)throw new bl(t.message||`Request failed (${e.status}).`,e.status,t.code||`REQUEST_FAILED`,t.csrf_token||``);return t}async function Tl(e,t,n){let r=new URLSearchParams({...t,csrf_token:n});return wl(await fetch(Cl(e),{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/x-www-form-urlencoded;charset=UTF-8`,"X-CSRF-Token":n},body:r.toString()}))}function El(){return window.Razorpay}async function Dl(){let e=El();if(e)return e;await new Promise((e,t)=>{let n=document.getElementById(`razorpay-checkout-js`);if(n){n.addEventListener(`load`,()=>e(),{once:!0}),n.addEventListener(`error`,()=>t(Error(`Razorpay Checkout could not be loaded.`)),{once:!0});return}let r=document.createElement(`script`);r.id=`razorpay-checkout-js`,r.src=`https://checkout.razorpay.com/v1/checkout.js`,r.async=!0,r.onload=()=>e(),r.onerror=()=>t(Error(`Razorpay Checkout could not be loaded.`)),document.head.appendChild(r)});let t=El();if(!t)throw Error(`Razorpay Checkout is unavailable.`);return t}function Ol(e,t){return`${e}${Number(t||0).toFixed(2)}`}function kl(e){return String(e||`pending`).trim().replace(/[-_]+/g,` `).replace(/\b\w/g,e=>e.toUpperCase())}function Al(e){let t=String(e||``).trim();if(!t)return`Date not scheduled`;let n=t.match(/^(\d{4})-(\d{2})-(\d{2})$/),r=n?new Date(Number(n[1]),Number(n[2])-1,Number(n[3]),12):new Date(t);return Number.isNaN(r.getTime())?t:new Intl.DateTimeFormat(`en-IN`,{weekday:`short`,day:`2-digit`,month:`short`,year:`numeric`,timeZone:`Asia/Kolkata`}).format(r)}function jl(e){let t=String(e||``).trim();if(!t)return``;let n=new Date(t);return Number.isNaN(n.getTime())?t:new Intl.DateTimeFormat(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`,hour:`numeric`,minute:`2-digit`,hour12:!0,timeZone:`Asia/Kolkata`}).format(n)}function Ml(e,t,n){let r=e;return[{label:`Product type`,value:r.product_type?kl(r.product_type):``},{label:`Expected delivery date`,value:t?Al(t):``},{label:`Delivery status`,value:n?kl(n):``},{label:`Delivered at`,value:jl(r.delivery_delivered_at)}].filter(e=>e.value)}function Nl(e){return String(e||`pending`).trim().toLowerCase().replace(/_/g,`-`).replace(/[^a-z0-9-]/g,``)}function Pl(e){if(!e)return`Date unavailable`;let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{dateStyle:`medium`,timeStyle:`short`}).format(t)}function Fl(e){return e?.latitude!==null&&e?.latitude!==void 0&&e?.longitude!==null&&e?.longitude!==void 0}function Y(e){let t=e;if(t.is_subscription||t.item_type===`subscription`)return`/subscriptions/item/${encodeURIComponent(String(e.item_id||``))}`;let n=String(e.item_id||``).trim();if(n)return J(n);let r=String(e.category_slug||``).trim(),i=String(e.slug||``).trim();return!r||!i?``:`/item/${encodeURIComponent(r)}/${encodeURIComponent(i)}`}function Il({item:e}){let[t,n]=(0,x.useState)(!1),r=String(e.image_url||``).trim(),i=Y(e),a=r&&!t?(0,W.jsx)(`img`,{src:r,alt:e.name,loading:`lazy`,onError:()=>n(!0)}):(0,W.jsx)(`span`,{className:`order-detail-item-placeholder`,"aria-hidden":`true`,children:`🥤`});return i?(0,W.jsx)(U,{className:`order-detail-item-media`,to:i,"aria-label":`Open ${e.name}`,children:a}):(0,W.jsx)(`div`,{className:`order-detail-item-media`,children:a})}function X(){let{orderId:e=``}=lt(),t=V(),n=B(),[r,i]=(0,x.useState)(null),[a,o]=(0,x.useState)(`₹`),[s,c]=(0,x.useState)(!0),[l,u]=(0,x.useState)(``),[d,f]=(0,x.useState)(``),[p,m]=(0,x.useState)(``),[h,g]=(0,x.useState)(``),[_,v]=(0,x.useState)(``),[y,b]=(0,x.useState)(``),[S,C]=(0,x.useState)(``),[w,T]=(0,x.useState)(!1),[E,D]=(0,x.useState)(!1),O=(0,x.useCallback)(async()=>{if(!e.trim()){u(`Order ID is missing.`),c(!1);return}c(!0),u(``);try{let t=await qi(e),n=t.order;i(t.order),o(t.currency_symbol||`₹`),f(t.csrf_token||``),m(t.coupon_api_url||`${yl}/orders/${encodeURIComponent(e)}/coupon`),g(t.payment_api_url||`${yl}/orders/${encodeURIComponent(e)}/payment`),v(String(n.coupon_code||``))}catch(e){if(e instanceof K&&e.status===401){let r=encodeURIComponent(`${n.pathname}${n.search}`);t(`${e.loginUrl||`/react/login`}?next=${r}`,{replace:!0});return}u(e instanceof Error?e.message:`Unable to load order details.`)}finally{c(!1)}},[n.pathname,n.search,t,e]);(0,x.useEffect)(()=>{O()},[O]);let k=(0,x.useMemo)(()=>{if(!r)return!1;let e=String(r.payment_method||``).toLowerCase(),t=String(r.payment_status||``).toLowerCase(),n=String(r.status||``).toLowerCase();return[`razorpay`,`cash_on_delivery`].includes(e)&&t!==`paid`&&t!==`cancelled`&&n!==`cancelled`},[r]),A=(0,x.useMemo)(()=>r?String(r.payment_method||``).toLowerCase()===`cash_on_delivery`&&String(r.payment_status||``).toLowerCase()!==`paid`&&String(r.status||``).toLowerCase()!==`cancelled`:!1,[r]),j=(0,x.useMemo)(()=>r?[`failed`,`cancelled`].includes(String(r.payment_status||``).toLowerCase()):!1,[r]),M=k&&String(r?.payment_method||``).toLowerCase()===`razorpay`,N=String(r?.coupon_code||``),P=Number(r?.discount||0);function ee(e,r){if(e instanceof bl){if(e.csrfToken&&f(e.csrfToken),e.status===401){let e=encodeURIComponent(`${n.pathname}${n.search}`);t(`/react/login?next=${e}`,{replace:!0})}return e.message}return e instanceof Error?e.message:r}async function F(e){if(r){if(!d){C(`The security token is unavailable. Refresh the page and try again.`);return}T(!0),b(``),C(``),u(``);try{let t=await Tl(p||`${yl}/orders/${encodeURIComponent(r.id)}/coupon`,{coupon_code:e.trim().toUpperCase()},d);t.order&&(i(t.order),v(String(t.order.coupon_code||``))),t.csrf_token&&f(t.csrf_token),t.payment_api_url&&g(t.payment_api_url);let n=String(t.order?.coupon_code||``);b(t.message||(n?`Coupon ${n} applied successfully.`:`Coupon removed successfully.`))}catch(e){C(ee(e,`Unable to update the coupon.`))}finally{T(!1)}}}async function I(t,n){try{await Tl(`${yl}/orders/${encodeURIComponent(e)}/razorpay/failed`,{reason:t},n)}catch{}}async function te(){if(!(!r||!k)){D(!0),u(``),C(``);try{let e=h||`${yl}/orders/${encodeURIComponent(r.id)}/payment`,t=await wl(await fetch(Cl(e),{credentials:`include`}));t.csrf_token&&f(t.csrf_token);let n=Math.round(Number(r.total||0)*100),a=Number(t.razorpay.amount||0);if(n>0&&a!==n)throw Error(`The Razorpay amount does not match the displayed order total. Apply the coupon again before continuing.`);let o=new(await(Dl()))({key:t.razorpay.key_id,amount:a,currency:t.razorpay.currency,name:t.razorpay.name,description:t.razorpay.description,order_id:t.razorpay.order_id,prefill:t.razorpay.prefill,theme:{color:`var(--order-detail-olive)`},retry:{enabled:!0,max_count:2},modal:{ondismiss:()=>{D(!1),b(`Payment window closed. You can retry this order.`)}},handler:e=>{(async()=>{try{let n=await Tl(`${yl}/orders/${encodeURIComponent(r.id)}/razorpay/verify`,{razorpay_payment_id:e.razorpay_payment_id,razorpay_order_id:e.razorpay_order_id,razorpay_signature:e.razorpay_signature},t.csrf_token);n.csrf_token&&f(n.csrf_token),n.order?i(n.order):await O(),b(n.message||`Payment verified successfully.`)}catch(e){u(ee(e,`Payment verification failed.`))}finally{D(!1)}})()}});o.on?.(`payment.failed`,e=>{let n=e.error?.description||e.error?.reason||`Razorpay payment attempt failed.`;I(n,t.csrf_token).finally(()=>{D(!1),u(n),O()})}),o.open()}catch(e){D(!1),u(ee(e,A?`Unable to start online payment for this COD order.`:`Unable to continue Razorpay payment.`))}}}return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:xl}),(0,W.jsx)(`main`,{className:`react-order-detail-page`,children:s?(0,W.jsx)(`section`,{className:`order-detail-loading`,children:`Loading order details…`}):l&&!r?(0,W.jsx)(`section`,{className:`order-detail-alert`,role:`alert`,children:l}):r?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`section`,{className:`order-detail-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`order-detail-eyebrow`,children:`Order details`}),(0,W.jsx)(`h1`,{children:r.order_number}),(0,W.jsxs)(`p`,{children:[`Placed on`,` `,Pl(r.created_at)]})]}),(0,W.jsxs)(`div`,{className:`order-detail-heading-actions`,children:[(0,W.jsx)(`a`,{className:`order-detail-button order-detail-button-secondary`,href:`/react/api/orders/${encodeURIComponent(r.id)}/invoice`,children:`⬇ Download Invoice PDF`}),(0,W.jsx)(U,{className:`order-detail-button order-detail-button-primary`,to:`/support/tickets/new?orderId=${encodeURIComponent(r.id)}&orderNumber=${encodeURIComponent(String(r.order_number||r.id))}&issueType=delivery_issue`,children:`Report Delivery / Order Issue`}),(0,W.jsx)(`a`,{className:`order-detail-button order-detail-button-secondary`,href:Sl(`/orders`),children:`Back to Orders`})]})]}),l?(0,W.jsx)(`section`,{className:`order-detail-alert`,role:`alert`,style:{marginBottom:18},children:l}):null,(0,W.jsx)(ml,{orderId:r.id,csrf:d,refund:r.refund,onUpdate:O}),(0,W.jsxs)(`div`,{className:`order-detail-layout`,children:[(0,W.jsxs)(`section`,{className:`order-detail-card order-detail-main-card`,children:[(0,W.jsxs)(`h2`,{children:[`Purchased Items`,r.item_count?` (${r.item_count})`:``]}),(0,W.jsx)(`div`,{className:`order-detail-items`,children:r.items?.length?r.items.map((e,t)=>{let n=e,i=!!(n.is_subscription||n.item_type===`subscription`),o=Y(e),s=Ml(e,r.estimated_delivery_date,r.status),c=Number(e.price||0);return(0,W.jsxs)(`article`,{className:`order-detail-item`,children:[(0,W.jsx)(Il,{item:e}),(0,W.jsxs)(`div`,{className:`order-detail-item-copy`,children:[(0,W.jsx)(`span`,{className:`order-detail-item-category`,children:e.category_name||`Product`}),o?(0,W.jsx)(U,{className:`order-detail-item-name`,to:o,children:e.name}):(0,W.jsx)(`strong`,{className:`order-detail-item-name`,children:e.name}),(0,W.jsxs)(`p`,{children:[e.size||`Product`,e.unit_label?` · ${e.unit_label}`:``]}),(0,W.jsxs)(`div`,{className:`order-detail-item-pills`,children:[i?(0,W.jsx)(`span`,{className:`order-detail-item-pill`,children:`Subscription`}):null,(0,W.jsxs)(`span`,{className:`order-detail-item-pill`,children:[`Quantity `,e.quantity]}),e.sku?(0,W.jsxs)(`span`,{className:`order-detail-item-pill`,children:[`SKU `,e.sku]}):null]}),i?(0,W.jsxs)(`div`,{className:`order-detail-subscription`,children:[(0,W.jsxs)(`div`,{className:`order-detail-subscription-row`,children:[(0,W.jsx)(`span`,{children:`Plan`}),(0,W.jsx)(`strong`,{children:String(n.subscription_plan_code||`subscription`).replace(`_`,` `)})]}),(0,W.jsxs)(`div`,{className:`order-detail-subscription-row`,children:[(0,W.jsx)(`span`,{children:`Delivery dates`}),(0,W.jsx)(`strong`,{children:n.delivery_count||n.delivery_dates?.length||0})]}),(0,W.jsxs)(`div`,{className:`order-detail-subscription-row`,children:[(0,W.jsx)(`span`,{children:`Starts`}),(0,W.jsx)(`strong`,{children:n.subscription_start_date||n.delivery_dates?.[0]||`—`})]}),n.subscription_combination_name?(0,W.jsxs)(`div`,{className:`order-detail-subscription-row`,children:[(0,W.jsx)(`span`,{children:`Combination`}),(0,W.jsx)(`strong`,{children:n.subscription_combination_name})]}):null,n.included_catalog_items?.length?(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`div`,{className:`order-detail-subscription-row`,children:(0,W.jsx)(`span`,{children:`Included items`})}),(0,W.jsx)(`div`,{className:`order-detail-subscription-list`,children:n.included_catalog_items.map((e,t)=>(0,W.jsxs)(`span`,{className:`order-detail-subscription-chip`,children:[e.name,e.unit_label?` · ${e.unit_label}`:``,Number(e.quantity||1)>1?` × ${e.quantity}`:``]},`included-${e.name}-${t}`))})]}):null,n.complimentary_items?.length?(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`div`,{className:`order-detail-subscription-row`,children:(0,W.jsx)(`span`,{children:`Complimentary items`})}),(0,W.jsx)(`div`,{className:`order-detail-subscription-list`,children:n.complimentary_items.map((e,t)=>(0,W.jsxs)(`span`,{className:`order-detail-subscription-chip`,children:[e.name,e.unit_label?` · ${e.unit_label}`:``]},`complimentary-${e.name}-${t}`))})]}):null,n.delivery_dates?.length?(0,W.jsxs)(`details`,{children:[(0,W.jsx)(`summary`,{children:`View all delivery dates`}),(0,W.jsx)(`div`,{className:`order-detail-subscription-list`,children:n.delivery_dates.map((e,t)=>(0,W.jsxs)(`span`,{className:`order-detail-subscription-chip`,children:[t+1,`. `,e]},`${e}-${t}`))})]}):null]}):null]}),s.length?(0,W.jsx)(`dl`,{className:`order-detail-fulfillment`,"aria-label":`${e.name} product and delivery details`,children:s.map(e=>(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`dt`,{children:e.label}),(0,W.jsx)(`dd`,{children:e.value})]},e.label))}):null,(0,W.jsxs)(`div`,{className:`order-detail-item-price`,children:[(0,W.jsx)(`strong`,{className:`order-detail-item-subtotal`,children:Ol(a,e.subtotal)}),(0,W.jsxs)(`small`,{children:[e.quantity,` ×`,` `,Ol(a,c)]}),e.item_id?(0,W.jsx)(U,{className:`order-detail-item-report`,to:`/support/tickets/new?orderId=${encodeURIComponent(r.id)}&orderNumber=${encodeURIComponent(String(r.order_number||r.id))}&itemId=${encodeURIComponent(String(e.item_id))}&itemName=${encodeURIComponent(String(e.name||`Item`))}&issueType=item_fault`,children:`Raise a Complaint`}):null]})]},e.item_id||`${e.name}-${t}`)}):(0,W.jsx)(`article`,{className:`order-detail-empty-item`,children:`No products are attached to this order.`})}),(0,W.jsx)(`h2`,{className:`order-detail-address-heading`,children:`Delivery Address`}),(0,W.jsxs)(`div`,{className:`order-detail-address`,children:[(0,W.jsx)(`strong`,{children:r.delivery_address?.recipient_name||r.customer_name||`Customer`}),(0,W.jsxs)(`p`,{children:[r.delivery_address?.address_line1||`Address unavailable`,r.delivery_address?.address_line2?`, ${r.delivery_address.address_line2}`:``]}),r.delivery_address?.landmark?(0,W.jsxs)(`p`,{children:[`Landmark:`,` `,r.delivery_address.landmark]}):null,(0,W.jsxs)(`p`,{children:[r.delivery_address?.city||``,r.delivery_address?.city&&r.delivery_address?.state?`, `:``,r.delivery_address?.state||``,r.delivery_address?.postal_code?` — ${r.delivery_address.postal_code}`:``]}),r.delivery_address?.phone?(0,W.jsxs)(`p`,{children:[`Phone:`,` `,r.delivery_address.phone]}):null,Fl(r.delivery_address)?(0,W.jsxs)(`span`,{className:`order-detail-gps`,children:[`GPS:`,` `,r.delivery_address.latitude,`,`,` `,r.delivery_address.longitude]}):null]})]}),(0,W.jsxs)(`aside`,{className:`order-detail-card order-detail-summary`,children:[(0,W.jsx)(`span`,{className:`order-detail-status ${Nl(r.status)}`,children:kl(r.status)}),(0,W.jsx)(vl,{order:r}),(0,W.jsx)(`h2`,{children:`Payment Summary`}),M?(0,W.jsxs)(`section`,{className:`order-detail-coupon`,"aria-label":`Apply coupon to unpaid order`,children:[(0,W.jsxs)(`div`,{className:`order-detail-coupon-head`,children:[(0,W.jsx)(`strong`,{children:`Coupon Code`}),(0,W.jsx)(`span`,{children:`Apply, change, or remove a coupon before retrying payment`})]}),(0,W.jsxs)(`div`,{className:`order-detail-coupon-form`,children:[(0,W.jsx)(`input`,{type:`text`,value:_,placeholder:`Enter coupon`,autoComplete:`off`,disabled:w||E,onChange:e=>{v(e.target.value.toUpperCase()),C(``),b(``)},onKeyDown:e=>{e.key===`Enter`&&_.trim()&&(e.preventDefault(),F(_))}}),(0,W.jsx)(`button`,{className:`order-detail-button order-detail-button-secondary`,type:`button`,disabled:w||E||!_.trim(),onClick:()=>void F(_),children:w?`Updating…`:N?`Update`:`Apply`})]}),N?(0,W.jsxs)(`div`,{className:`order-detail-coupon-current`,children:[(0,W.jsxs)(`span`,{children:[N,` applied`]}),(0,W.jsx)(`button`,{className:`order-detail-button order-detail-button-secondary`,type:`button`,disabled:w||E,onClick:()=>void F(``),children:`Remove`})]}):null,y?(0,W.jsx)(`p`,{className:`order-detail-coupon-message`,children:y}):null,S?(0,W.jsx)(`p`,{className:`order-detail-coupon-message error`,children:S}):null]}):null,(0,W.jsxs)(`div`,{className:`order-detail-summary-line`,children:[(0,W.jsx)(`span`,{children:`Subtotal`}),(0,W.jsx)(`strong`,{children:Ol(a,r.subtotal)})]}),(0,W.jsxs)(`div`,{className:`order-detail-summary-line`,children:[(0,W.jsx)(`span`,{children:`Delivery`}),(0,W.jsx)(`strong`,{children:Number(r.delivery_fee||0)>0?Ol(a,r.delivery_fee):`Free`})]}),P>0?(0,W.jsxs)(`div`,{className:`order-detail-summary-line order-detail-summary-discount`,children:[(0,W.jsxs)(`span`,{children:[`Coupon discount`,N?` (${N})`:``]}),(0,W.jsxs)(`strong`,{children:[`-`,Ol(a,P)]})]}):null,(0,W.jsxs)(`div`,{className:`order-detail-summary-line order-detail-summary-grand`,children:[(0,W.jsx)(`span`,{children:`Total`}),(0,W.jsx)(`strong`,{children:Ol(a,r.total)})]}),(0,W.jsxs)(`div`,{className:`order-detail-payment-meta`,children:[(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Payment Method`}),(0,W.jsx)(`span`,{children:kl(r.payment_method||`cash_on_delivery`)})]}),(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Payment Status`}),(0,W.jsx)(`span`,{children:kl(r.payment_status||`pending`)})]})]}),A?(0,W.jsxs)(`section`,{className:`order-detail-cod-online`,children:[(0,W.jsx)(`strong`,{children:`Cash on Delivery or Pay Online`}),(0,W.jsx)(`p`,{children:`You can still pay this COD order online from this page. If online payment succeeds, your order will be marked as paid and the store will not request COD payment.`})]}):null,k?(0,W.jsx)(`button`,{className:`order-detail-button order-detail-button-primary order-detail-button-full`,type:`button`,disabled:E||w,onClick:()=>void te(),children:E?`Opening Razorpay…`:A?`Pay Online Now`:`Continue Razorpay Payment`}):null,j?(0,W.jsx)(`p`,{className:`order-detail-warning`,children:`Payment was not completed and reserved product stock was released. Place a new order to try again.`}):null]})]})]}):(0,W.jsxs)(`section`,{className:`order-detail-empty`,children:[(0,W.jsx)(`h2`,{children:`Order not found`}),(0,W.jsx)(`p`,{children:`The requested order is unavailable.`}),(0,W.jsx)(U,{className:`order-detail-button order-detail-button-primary`,to:`/`,children:`Return to Store`})]})})]})}var Z={success:!0,authenticated:!0,orders:[],count:0,currency_symbol:`₹`,csrf_token:``},Q=class extends Error{status;loginUrl;csrfToken;constructor(e,t,n=``,r=``){super(e),this.name=`DeleteProcessingOrderError`,this.status=t,this.loginUrl=n,this.csrfToken=r}};async function Ll(e,t){let n=String(e.delete_processing_api_url||``).trim()||`/react/api/commerce/orders/${encodeURIComponent(e.id)}/delete-processing`,r=new URLSearchParams({csrf_token:t}),i=await fetch(n,{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/x-www-form-urlencoded;charset=UTF-8`,"X-CSRF-Token":t},body:r.toString()}),a=await i.json().catch(()=>({}));if(!i.ok||a.success!==!0)throw new Q(a.message||`Unable to delete the processing order.`,i.status,a.login_url||``,a.csrf_token||``);return a}var Rl=`

  @import url("https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");

  .react-orders-page {

    --orders-olive: #33371b;

    --orders-olive-hover: #454b24;

    --orders-olive-soft: #eef0e6;

    --orders-ink: #242815;

    --orders-muted: #626856;

    --orders-border: #d9ddcc;
    --orders-page-gutter: clamp(10px, 2vw, 36px);

    width:100%;

    padding: 32px var(--orders-page-gutter) 56px;

    box-sizing: border-box;
    min-width: 0;
    overflow-x: clip;

    background: #f7f7f2;

    color: var(--orders-ink);

    font-family: "Nunito", Arial, Helvetica, sans-serif;

  }



  .react-orders-page *,

  .react-orders-page *::before,

  .react-orders-page *::after {

    box-sizing: border-box;

    font-family: "Nunito", Arial, Helvetica, sans-serif !important;

  }



  .orders-page-heading {

    display: flex;

    align-items: flex-end;

    justify-content: space-between;

    gap: 24px;

    margin-bottom: 24px;

  }



  .orders-page-eyebrow {

    display: block;

    margin-bottom: 8px;

    color: var(--orders-olive);

    font-size: 0.78rem;

    font-weight: 850;

    letter-spacing: 0.09em;

    text-transform: uppercase;

  }



  .orders-page-heading h1 {

    margin: 0;

    color: var(--orders-ink);

    font-size: clamp(2rem, 4vw, 3.2rem);

    line-height: 1.05;

    letter-spacing: -0.04em;

  }



  .orders-page-heading p {

    margin: 10px 0 0;

    color: var(--orders-muted);

  }



  .orders-page-heading-actions {

    display: flex;

    align-items: center;

    justify-content: flex-end;

    flex-wrap: wrap;

    gap: 9px;

  }



  .orders-page-button {

    min-height: 44px;

    display: inline-flex;

    align-items: center;

    justify-content: center;

    padding: 11px 18px;

    border: 1px solid transparent;

    border-radius: 12px;

    font: inherit;

    font-size: 0.9rem;

    font-weight: 780;

    text-decoration: none;

    cursor: pointer;

    transition:

      transform 150ms ease,

      background-color 150ms ease,

      border-color 150ms ease;

  }



  .orders-page-button:hover {

    transform: translateY(-1px);

  }



  .orders-page-button-primary {

    border-color: var(--orders-olive);

    background: var(--orders-olive);

    color: #ffffff;

    box-shadow: 0 10px 24px rgba(51, 55, 27, 0.2);

  }



  .orders-page-button-primary:hover {

    border-color: var(--orders-olive-hover);

    background: var(--orders-olive-hover);

    color: #ffffff;

  }



  .orders-page-button:focus-visible {

    outline: 3px solid rgba(51, 55, 27, 0.22);

    outline-offset: 2px;

  }



  .orders-page-button-secondary {

    border-color: var(--orders-border);

    background: #ffffff;

    color: var(--orders-ink);

  }



  .orders-page-button-secondary:hover {

    border-color: var(--orders-olive);

    background: var(--orders-olive-soft);

  }



  .orders-page-button-danger {

    border-color: #fecaca;

    background: #fff7f7;

    color: #b42318;

  }



  .orders-page-button-danger:hover {

    border-color: #fca5a5;

    background: #fee2e2;

    color: #991b1b;

  }



  .orders-page-raise-issue {

    border-color: #b42318;

    background: #b42318;

    color: #ffffff;

    box-shadow: 0 8px 18px rgba(180, 35, 24, 0.16);

  }



  .orders-page-raise-issue:hover {

    border-color: #991b1b;

    background: #991b1b;

    color: #ffffff;

  }



  .orders-page-button:disabled {

    cursor: wait;

    opacity: 0.62;

    transform: none;

  }



  .orders-page-summary-strip {

    display: grid;

    grid-template-columns: repeat(3, minmax(0, 1fr));

    gap: 14px;

    margin-bottom: 22px;

  }



  .orders-page-stat {

    padding: 18px;

    border: 1px solid var(--orders-border);

    border-radius: 17px;

    background: #ffffff;

    box-shadow: 0 12px 30px rgba(51, 55, 27, 0.05);

  }



  .orders-page-stat span {

    display: block;

    color: var(--orders-muted);

    font-size: 0.76rem;

    font-weight: 740;

    text-transform: uppercase;

  }



  .orders-page-stat strong {

    display: block;

    margin-top: 7px;

    color: var(--orders-ink);

    font-size: 1.4rem;

  }



  .orders-page-list {

    display: grid;

    gap: 18px;

  }



  .orders-page-card {

    display: grid;

    grid-template-columns:

      minmax(390px, 1.65fr)

      minmax(150px, 0.55fr)

      minmax(180px, 0.65fr)

      auto;

    align-items: center;

    gap: 24px;

    padding: 20px 22px;

    border: 1px solid var(--orders-border);

    border-radius: 22px;

    background: #ffffff;

    box-shadow: 0 15px 38px rgba(51, 55, 27, 0.06);

  }



  .orders-page-products {

    min-width: 0;

    display: grid;

    grid-template-columns: 112px minmax(0, 1fr);

    align-items: center;

    gap: 18px;

  }



  .orders-page-products > .orders-page-fulfillment-details,

  .orders-page-products > .orders-page-extra-items,

  .orders-page-products > .orders-page-order-reference-wide {

    grid-column: 1 / -1;

  }



  .orders-page-products > .orders-page-order-reference-wide {

    margin: 0;

    color: #8a8f80;

    font-size: 0.72rem;

    line-height: 1.35;

  }



  .orders-page-products > .orders-page-order-reference-wide strong {

    color: var(--orders-muted);

    font-weight: 760;

  }



  .orders-page-image-stack {

    position: relative;

    width: 112px;

    height: 104px;

  }



  .orders-page-product-image {

    position: absolute;

    overflow: hidden;

    display: flex;

    align-items: center;

    justify-content: center;

    border: 3px solid #ffffff;

    border-radius: 18px;

    background:

      linear-gradient(

        145deg,

        #f7f7f2,

        var(--orders-olive-soft)

      );

    box-shadow:

      0 10px 24px rgba(51, 55, 27, 0.12);

  }



  .orders-page-product-image.primary {

    inset: 0 auto auto 0;

    z-index: 3;

    width: 88px;

    height: 96px;

  }



  .orders-page-product-image.secondary {

    right: 0;

    bottom: 0;

    z-index: 4;

    width: 54px;

    height: 58px;

    border-radius: 14px;

  }



  .orders-page-product-image.tertiary {

    right: 4px;

    top: 0;

    z-index: 2;

    width: 45px;

    height: 48px;

    border-radius: 13px;

  }



  .orders-page-product-image img {

    width: 100%;

    height: 100%;

    object-fit: cover;

  }



  .orders-page-product-image span {

    font-size: 2rem;

  }



  .orders-page-more-images {

    position: absolute;

    right: -2px;

    bottom: -4px;

    z-index: 6;

    min-width: 30px;

    height: 30px;

    display: inline-flex;

    align-items: center;

    justify-content: center;

    padding: 0 7px;

    border: 2px solid #ffffff;

    border-radius: 999px;

    background: var(--orders-olive);

    color: #ffffff;

    font-size: 0.68rem;

    font-weight: 850;

  }



  .orders-page-product-copy {

    min-width: 0;

  }



  .orders-page-product-copy > small {

    display: block;

    margin-bottom: 5px;

    color: var(--orders-olive);

    font-size: 0.7rem;

    font-weight: 850;

    letter-spacing: 0.06em;

    text-transform: uppercase;

  }



  .orders-page-product-copy h2 {

    margin: 0;

    overflow: hidden;

    color: var(--orders-ink);

    font-size: 1.15rem;

    line-height: 1.25;

    text-overflow: ellipsis;

    white-space: nowrap;

  }



  .orders-page-product-copy p {

    margin: 6px 0 0;

    color: var(--orders-muted);

    font-size: 0.84rem;

    line-height: 1.45;

  }



  .orders-page-product-copy .orders-page-order-reference {

    margin-top: 8px;

    color: #8a8f80;

    font-size: 0.72rem;

  }



  .orders-page-product-copy .orders-page-order-reference strong {

    color: var(--orders-muted);

    font-weight: 760;

  }



  .orders-page-item-chips {

    display: flex;

    flex-wrap: wrap;

    gap: 7px;

    margin-top: 10px;

  }



  .orders-page-item-chip {

    display: inline-flex;

    align-items: center;

    padding: 5px 9px;

    border: 1px solid var(--orders-border);

    border-radius: 999px;

    background: #f7f7f2;

    color: var(--orders-muted);

    font-size: 0.7rem;

    font-weight: 720;

  }



  .orders-page-fulfillment-details {

    display: grid;

    grid-template-columns: repeat(3, minmax(0, 1fr));

    gap: 7px;

    margin: 11px 0 0;

  }



  .orders-page-fulfillment-details > div {

    min-width: 0;

    padding: 8px 9px;

    border: 1px solid var(--orders-border);

    border-radius: 10px;

    background: var(--orders-olive-soft);

  }



  .orders-page-fulfillment-details dt {

    margin: 0 0 3px;

    color: var(--orders-muted);

    font-size: 0.61rem;

    font-weight: 800;

    letter-spacing: 0.05em;

    text-transform: uppercase;

  }



  .orders-page-fulfillment-details dd {

    margin: 0;

    overflow-wrap: anywhere;

    color: var(--orders-ink);

    font-size: 0.73rem;

    font-weight: 820;

    line-height: 1.3;

  }



  .orders-page-meta strong {

    display: block;

    margin-bottom: 7px;

    color: var(--orders-ink);

    font-size: 0.96rem;

  }



  .orders-page-meta p {

    margin: 0;

    color: var(--orders-muted);

    font-size: 0.84rem;

    line-height: 1.5;

  }



  .orders-page-payment-status {

    text-transform: capitalize;

  }



  .orders-page-actions {

    display: flex;

    min-width: 132px;

    flex-direction: column;

    gap: 9px;

  }



  .orders-page-status {

    display: inline-flex;

    width: fit-content;

    align-items: center;

    padding: 7px 11px;

    border-radius: 999px;

    background: #f7f7f2;

    color: var(--orders-muted);

    font-size: 0.74rem;

    font-weight: 820;

    text-transform: capitalize;

  }



  .orders-page-status.placed,

  .orders-page-status.paid,

  .orders-page-status.completed,

  .orders-page-status.delivered {

    background: var(--orders-olive-soft);

    color: var(--orders-olive);

  }



  .orders-page-status.pending,

  .orders-page-status.payment-pending,

  .orders-page-status.processing {

    background: var(--orders-olive-soft);

    color: var(--orders-olive);

  }



  .orders-page-status.failed,

  .orders-page-status.cancelled,

  .orders-page-status.verification-failed {

    background: #fee2e2;

    color: #991b1b;

  }



  .orders-page-total {

    color: var(--orders-olive) !important;

    font-size: 1.15rem !important;

  }



  .orders-page-alert,

  .orders-page-loading,

  .orders-page-empty {

    padding: 30px 24px;

    border-radius: 20px;

    text-align: center;

  }



  .orders-page-alert {

    border: 1px solid #fecaca;

    background: #fff1f2;

    color: #9f1d2d;

    font-weight: 650;

  }



  .orders-page-alert-success {

    margin-bottom: 18px;

    border-color: var(--orders-border);

    background: var(--orders-olive-soft);

    color: var(--orders-olive);

  }



  .orders-page-loading,

  .orders-page-empty {

    border: 1px solid var(--orders-border);

    background: #ffffff;

    box-shadow: 0 18px 46px rgba(51, 55, 27, 0.07);

  }



  .orders-page-empty > div {

    font-size: 4rem;

  }



  .orders-page-empty h2 {

    margin: 14px 0 8px;

    color: var(--orders-ink);

  }



  .orders-page-empty p {

    margin: 0 auto 22px;

    max-width: 520px;

    color: var(--orders-muted);

  }




  /* Match the PublicOrderPage horizontal gutter exactly. */
  @media (min-width: 1700px) {
    .react-orders-page {
      --orders-page-gutter: clamp(32px, 2.5vw, 96px);
    }
  }

  @media (max-width: 1439px) {
    .react-orders-page {
      --orders-page-gutter: clamp(12px, 1.8vw, 24px);
    }
  }

  @media (max-width: 900px) {
    .react-orders-page {
      --orders-page-gutter: clamp(10px, 2vw, 18px);
    }
  }

  @media (max-width: 700px) {
    .react-orders-page {
      --orders-page-gutter: 10px;
    }
  }

  @media (max-width: 390px) {
    .react-orders-page {
      --orders-page-gutter: 10px;
    }
  }

  .orders-page-heading,
  .orders-page-summary-strip,
  .orders-page-list,
  .orders-page-alert,
  .orders-page-loading,
  .orders-page-empty {
    width: 100%;
    min-width: 0;
    max-width: 100%;
    margin-left: 0;
    margin-right: 0;
    box-sizing: border-box;
  }

  @media (max-width: 1180px) {

    .react-orders-page {

      width: 100%;

      max-width: none;

      padding-top: 28px;
      padding-right: var(--orders-page-gutter);
      padding-bottom: 50px;
      padding-left: var(--orders-page-gutter);

    }



    .orders-page-card {

      grid-template-columns:

        minmax(340px, 1.4fr)

        minmax(145px, 0.55fr)

        auto;

    }



    .orders-page-card .orders-page-payment-column {

      grid-column: 2;

      grid-row: 2;

    }



    .orders-page-card > .orders-page-actions {

      grid-column: 3;

      grid-row: 1 / 3;

    }

  }



  @media (max-width: 820px) {

    .react-orders-page {
      min-height: 100dvh;

      padding-top: 12px;
      padding-right: var(--orders-page-gutter);
      padding-bottom: calc(88px + env(safe-area-inset-bottom, 0px));
      padding-left: var(--orders-page-gutter);

      background: #f7f7f2;

    }



    /* Compact mobile page header. */

    .orders-page-heading {

      width: 100%;

      display: grid;

      grid-template-columns: minmax(0, 1fr);

      align-items: stretch;

      gap: 10px;

      margin: 0 0 12px;

      padding: 2px 0 0;

    }



    .orders-page-eyebrow,

    .orders-page-heading p {

      display: none;

    }



    .orders-page-heading h1 {

      margin: 0;

      font-size: clamp(1.55rem, 7vw, 1.9rem);

      line-height: 1;

      letter-spacing: -0.035em;

    }



    .orders-page-heading-actions {

      width: 100%;

      display: grid;

      grid-template-columns: repeat(2, minmax(0, 1fr));

      gap: 7px;

    }



    .orders-page-heading-actions .orders-page-button {

      width: 100%;

      min-width: 0;

      min-height: 38px;

      padding: 8px 7px;

      border-radius: 9px;

      box-shadow: none;

      font-size: .72rem;

      line-height: 1.05;

      white-space: normal;

      text-align: center;

    }



    /* Keep order counters visible without taking three full rows. */

    .orders-page-summary-strip {

      grid-template-columns: repeat(3, minmax(0, 1fr));

      gap: 6px;

      margin-bottom: 10px;

    }



    .orders-page-stat {

      min-width: 0;

      padding: 10px 7px;

      border-radius: 12px;

      box-shadow: 0 6px 16px rgba(51, 55, 27, .04);

      text-align: center;

    }



    .orders-page-stat span {

      font-size: .58rem;

      line-height: 1.1;

      letter-spacing: .02em;

    }



    .orders-page-stat strong {

      margin-top: 4px;

      font-size: 1.12rem;

      line-height: 1;

    }



    .orders-page-alert,

    .orders-page-loading,

    .orders-page-empty {

      padding: 14px 12px;

      border-radius: 14px;

      font-size: .84rem;

    }



    .orders-page-alert-success {

      margin-bottom: 10px;

    }



    .orders-page-list {

      gap: 9px;

    }



    /* Mobile order card: product first, then status/payment, then actions. */

    .orders-page-card {

      width: 100%;

      min-width: 0;

      display: grid;

      grid-template-columns: repeat(2, minmax(0, 1fr));

      align-items: start;

      gap: 10px 8px;

      padding: 12px;

      border-radius: 15px;

      box-shadow: 0 8px 22px rgba(51, 55, 27, .055);

    }



    .orders-page-products {

      grid-column: 1 / -1;

      grid-template-columns: 108px minmax(0, 1fr);

      align-items: start;

      gap: 8px 12px;

    }



    .orders-page-products > .orders-page-fulfillment-details,

    .orders-page-products > .orders-page-extra-items,

    .orders-page-products > .orders-page-order-reference-wide {

      grid-column: 1 / -1;

      width: 100%;

    }



    .orders-page-products > .orders-page-fulfillment-details {

      margin-top: 1px;

    }



    .orders-page-products > .orders-page-extra-items {

      margin-top: 0;

    }



    .orders-page-products > .orders-page-order-reference-wide {

      margin-top: -1px;

      font-size: .62rem;

      line-height: 1.25;

      overflow-wrap: anywhere;

    }



    .orders-page-image-stack {

      width: 108px;

      height: 108px;

    }



    .orders-page-product-image {

      border-width: 2px;

      border-radius: 13px;

    }



    .orders-page-product-image.primary {

      width: 88px;

      height: 98px;

      border-radius: 14px;

    }



    .orders-page-product-image.secondary {

      width: 50px;

      height: 54px;

      border-radius: 11px;

    }



    .orders-page-product-image.tertiary {

      width: 43px;

      height: 47px;

      border-radius: 10px;

    }



    .orders-page-product-image span {

      font-size: 1.45rem;

    }



    .orders-page-more-images {

      min-width: 24px;

      height: 24px;

      padding-inline: 5px;

      font-size: .58rem;

    }



    .orders-page-product-copy > small {

      margin-bottom: 3px;

      font-size: .59rem;

      letter-spacing: .04em;

    }



    .orders-page-product-copy h2 {

      font-size: .98rem;

      line-height: 1.18;

      white-space: normal;

      display: -webkit-box;

      -webkit-line-clamp: 2;

      -webkit-box-orient: vertical;

    }



    .orders-page-product-copy p {

      margin-top: 4px;

      font-size: .72rem;

      line-height: 1.3;

    }



    .orders-page-product-copy .orders-page-order-reference {

      margin-top: 6px;

      font-size: .62rem;

      line-height: 1.25;

      overflow-wrap: anywhere;

    }



    .orders-page-item-chips {

      gap: 5px;

      margin-top: 7px;

    }



    .orders-page-item-chip {

      padding: 4px 6px;

      font-size: .6rem;

      line-height: 1.15;

    }



    .orders-page-fulfillment-details {

      display: grid;

      grid-template-columns: repeat(2, minmax(0, 1fr));

      gap: 0;

      margin-top: 8px;

      padding: 3px 0;

      border-top: 1px solid var(--orders-border);

      border-bottom: 1px solid var(--orders-border);

      background: transparent;

    }



    /* Plain professional delivery details — no individual cards. */

    .orders-page-fulfillment-details > div {

      min-width: 0;

      padding: 8px 9px;

      border: 0;

      border-radius: 0;

      background: transparent;

    }



    .orders-page-fulfillment-details > div:nth-child(odd) {

      border-right: 1px solid var(--orders-border);

    }



    .orders-page-fulfillment-details > div:nth-child(n + 3) {

      border-top: 1px solid rgba(217, 221, 204, .72);

    }



    .orders-page-fulfillment-details dt {

      margin: 0 0 3px;

      color: var(--orders-muted);

      font-size: .52rem;

      font-weight: 800;

      letter-spacing: .02em;

      line-height: 1.1;

      text-transform: uppercase;

    }



    .orders-page-fulfillment-details dd {

      margin: 0;

      color: var(--orders-ink);

      font-size: .65rem;

      font-weight: 760;

      line-height: 1.22;

      overflow-wrap: anywhere;

    }



    .orders-page-meta {

      min-width: 0;

      padding: 9px;

      border: 1px solid var(--orders-border);

      border-radius: 10px;

      background: #fafaf6;

    }



    .orders-page-meta strong {

      margin-bottom: 5px;

      font-size: .8rem;

    }



    .orders-page-meta p {

      font-size: .67rem;

      line-height: 1.25;

      overflow-wrap: anywhere;

    }



    .orders-page-status {

      max-width: 100%;

      padding: 5px 7px;

      font-size: .62rem;

      line-height: 1.1;

      white-space: normal;

    }



    .orders-page-total {

      font-size: .98rem !important;

    }



    .orders-page-card .orders-page-payment-column {

      grid-column: auto;

      grid-row: auto;

    }



    .orders-page-card > .orders-page-actions {

      grid-column: 1 / -1;

      grid-row: auto;

      width: 100%;

      min-width: 0;

      display: grid;

      grid-template-columns: repeat(2, minmax(0, 1fr));

      gap: 6px;

      padding-top: 1px;

    }



    .orders-page-card > .orders-page-actions .orders-page-button {

      width: 100%;

      min-width: 0;

      min-height: 37px;

      padding: 7px 5px;

      border-radius: 9px;

      box-shadow: none;

      font-size: .7rem;

      line-height: 1.05;

      white-space: normal;

      text-align: center;

    }



    .orders-page-card > .orders-page-actions .orders-page-raise-issue {

      border-color: #b42318;

      background: #b42318;

      color: #ffffff;

      font-weight: 820;

    }



    .orders-page-card > .orders-page-actions .orders-page-button-danger {

      grid-column: 1 / -1;

    }



    .orders-page-empty {

      padding: 24px 16px;

    }



    .orders-page-empty > div {

      font-size: 2.8rem;

    }



    .orders-page-empty h2 {

      margin: 10px 0 5px;

      font-size: 1.3rem;

    }



    .orders-page-empty p {

      margin-bottom: 14px;

      font-size: .82rem;

      line-height: 1.4;

    }



    .orders-page-empty .orders-page-button {

      width: 100%;

    }

  }



  @media (max-width: 480px) {

    .react-orders-page {
    }



    .orders-page-heading-actions {

      gap: 5px;

    }



    .orders-page-heading-actions .orders-page-button {

      min-height: 36px;

      padding-inline: 5px;

      font-size: .67rem;

    }



    .orders-page-summary-strip {

      gap: 5px;

    }



    .orders-page-stat {

      padding: 9px 5px;

    }



    .orders-page-stat span {

      font-size: .54rem;

    }



    .orders-page-stat strong {

      font-size: 1.04rem;

    }



    .orders-page-card {

      padding: 10px;

      gap: 8px 6px;

      border-radius: 13px;

    }



    .orders-page-products {

      grid-template-columns: 98px minmax(0, 1fr);

      gap: 7px 10px;

    }



    .orders-page-image-stack {

      width: 98px;

      height: 98px;

    }



    .orders-page-product-image.primary {

      width: 80px;

      height: 90px;

    }



    .orders-page-product-image.secondary {

      width: 46px;

      height: 50px;

    }



    .orders-page-product-image.tertiary {

      width: 39px;

      height: 43px;

    }



    .orders-page-meta {

      padding: 8px;

    }



    .orders-page-card > .orders-page-actions {

      gap: 5px;

    }



    .orders-page-card > .orders-page-actions .orders-page-button {

      min-height: 35px;

      font-size: .66rem;

    }

  }

`;function zl(e,t){return`${e}${Number(t||0).toFixed(2)}`}function Bl(e){return String(e||`pending`).trim().replace(/[-_]+/g,` `).replace(/\b\w/g,e=>e.toUpperCase())}function Vl(e,t){let n=[...new Set(e.map(e=>String(e.product_type||``).trim()).filter(Boolean))];return[{label:n.length>1?`Product types`:`Product type`,value:n.map(Bl).join(`, `)},{label:`Expected delivery date`,value:t?new Date(`${t}T12:00:00+05:30`).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`Asia/Kolkata`}):``}].filter(e=>e.value)}function Hl(e){return String(e||`pending`).trim().toLowerCase().replace(/_/g,`-`).replace(/[^a-z0-9-]/g,``)}function Ul(e){if(!e)return`Date unavailable`;let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{dateStyle:`medium`,timeStyle:`short`}).format(t)}function Wl(e){return typeof e.item_count==`number`&&e.item_count>0?e.item_count:(e.items||[]).reduce((e,t)=>e+Math.max(0,Number(t.quantity||0)),0)}function Gl(e){return[e.size,e.unit_label,`Qty ${Math.max(1,Number(e.quantity||1))}`].filter(Boolean).join(` · `)}function Kl(e){if(!e)return null;let t=e;return t.is_subscription||t.item_type===`subscription`?t:null}function ql({item:e,className:t}){return(0,W.jsx)(`div`,{className:`orders-page-product-image ${t}`,"aria-hidden":`true`,children:e?.image_url?(0,W.jsx)(`img`,{src:e.image_url,alt:``,loading:`lazy`}):(0,W.jsx)(`span`,{children:`🥤`})})}function Jl({order:e}){let t=Array.isArray(e.items)?e.items:[],n=Vl(t,e.estimated_delivery_date),r=t[0],i=Kl(r),a=t.slice(0,3),o=Math.max(0,t.length-3);return(0,W.jsxs)(`div`,{className:`orders-page-products`,children:[(0,W.jsxs)(`div`,{className:`orders-page-image-stack`,"aria-label":`${t.length} ordered product image${t.length===1?``:`s`}`,children:[(0,W.jsx)(ql,{item:a[0],className:`primary`}),a[1]?(0,W.jsx)(ql,{item:a[1],className:`secondary`}):null,a[2]?(0,W.jsx)(ql,{item:a[2],className:`tertiary`}):null,o>0?(0,W.jsxs)(`span`,{className:`orders-page-more-images`,children:[`+`,o]}):null]}),(0,W.jsxs)(`div`,{className:`orders-page-product-copy`,children:[(0,W.jsx)(`small`,{children:t.length===1?`Ordered product`:`${t.length} ordered products`}),(0,W.jsx)(`h2`,{children:r?.name||`Order products`}),(0,W.jsx)(`p`,{children:r?Gl(r):`${Wl(e)} item(s)`}),i?(0,W.jsxs)(`div`,{className:`orders-page-item-chips`,children:[(0,W.jsxs)(`span`,{className:`orders-page-item-chip`,children:[`Subscription ·`,` `,String(i.subscription_plan_code||`plan`).replace(`_`,` `)]}),(0,W.jsxs)(`span`,{className:`orders-page-item-chip`,children:[i.delivery_count||i.delivery_dates?.length||0,` `,`deliveries`]}),i.subscription_combination_name?(0,W.jsx)(`span`,{className:`orders-page-item-chip`,children:i.subscription_combination_name}):null,i.included_catalog_items?.map((e,t)=>(0,W.jsxs)(`span`,{className:`orders-page-item-chip`,children:[e.name,e.unit_label?` · ${e.unit_label}`:``]},`included-${e.name}-${t}`)),i.complimentary_items?.map((e,t)=>(0,W.jsxs)(`span`,{className:`orders-page-item-chip`,children:[`Complimentary: `,e.name]},`complimentary-${e.name}-${t}`))]}):null]}),n.length?(0,W.jsx)(`dl`,{className:`orders-page-fulfillment-details`,"aria-label":`Product and delivery details`,children:n.map(e=>(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`dt`,{children:e.label}),(0,W.jsx)(`dd`,{children:e.value})]},e.label))}):null,t.length>1?(0,W.jsxs)(`div`,{className:`orders-page-item-chips orders-page-extra-items`,children:[t.slice(1,3).map(e=>(0,W.jsxs)(`span`,{className:`orders-page-item-chip`,children:[e.name,` × `,Math.max(1,Number(e.quantity||1))]},`${e.item_id}-${e.name}`)),t.length>3?(0,W.jsxs)(`span`,{className:`orders-page-item-chip`,children:[`+`,t.length-3,` more`]}):null]}):null,(0,W.jsxs)(`p`,{className:`orders-page-order-reference orders-page-order-reference-wide`,children:[`Placed `,Ul(e.created_at),` · `,(0,W.jsx)(`strong`,{children:e.order_number})]})]})}function Yl(){let e=V(),t=B(),[n,r]=(0,x.useState)(Z),[i,a]=(0,x.useState)(!0),[o,s]=(0,x.useState)(``),[c,l]=(0,x.useState)(``),[u,d]=(0,x.useState)(``),f=(0,x.useCallback)(async()=>{a(!0),s(``),l(``);try{let e=await Ki();r(e)}catch(n){if(n instanceof K&&n.status===401){let r=encodeURIComponent(`${t.pathname}${t.search}`);e(`${n.loginUrl||`/react/login`}?next=${r}`,{replace:!0});return}s(n instanceof Error?n.message:`Unable to load your orders.`)}finally{a(!1)}},[t.pathname,t.search,e]);(0,x.useEffect)(()=>{let e=window.setTimeout(()=>{f()},0);return()=>{window.clearTimeout(e)}},[f]);let p=(0,x.useCallback)(async i=>{if(i.can_delete_processing===!0&&window.confirm(`Delete processing order ${i.order_number||i.id}? Reserved stock and coupon usage will be released.`)){d(i.id),s(``),l(``);try{let e=await Ll(i,n.csrf_token);r(t=>{let n=t.orders.filter(e=>e.id!==i.id);return{...t,orders:n,count:n.length,csrf_token:e.csrf_token||t.csrf_token}}),l(e.message||`The processing order was deleted.`)}catch(n){if(n instanceof Q&&(n.csrfToken&&r(e=>({...e,csrf_token:n.csrfToken})),n.status===401)){let r=encodeURIComponent(`${t.pathname}${t.search}`);e(`${n.loginUrl||`/react/login`}?next=${r}`,{replace:!0});return}s(n instanceof Error?n.message:`Unable to delete the processing order.`)}finally{d(``)}}},[t.pathname,t.search,e,n.csrf_token]),m=(0,x.useMemo)(()=>{let e=n.orders.filter(e=>String(e.payment_status||``).toLowerCase()===`paid`).length,t=n.orders.filter(e=>![`delivered`,`completed`,`cancelled`,`failed`].includes(String(e.status||``).toLowerCase())).length;return{total:n.orders.length,active:t,paid:e}},[n.orders]);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:Rl}),(0,W.jsxs)(`main`,{className:`react-orders-page`,children:[(0,W.jsxs)(`section`,{className:`orders-page-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`orders-page-eyebrow`,children:`Order history`}),(0,W.jsx)(`h1`,{children:`Your Orders`}),(0,W.jsx)(`p`,{children:`Review purchased products, delivery status, payment information, and order details.`})]}),(0,W.jsxs)(`div`,{className:`orders-page-heading-actions`,children:[(0,W.jsx)(U,{className:`orders-page-button orders-page-button-primary`,to:`/support/tickets`,children:`Help & My Tickets`}),(0,W.jsx)(U,{className:`orders-page-button orders-page-button-secondary`,to:`/`,children:`Continue Shopping`})]})]}),c?(0,W.jsx)(`section`,{className:`orders-page-alert orders-page-alert-success`,role:`status`,children:c}):null,o?(0,W.jsx)(`section`,{className:`orders-page-alert`,role:`alert`,children:o}):i?(0,W.jsx)(`section`,{className:`orders-page-loading`,children:`Loading your orders…`}):n.orders.length?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`section`,{className:`orders-page-summary-strip`,children:[(0,W.jsxs)(`article`,{className:`orders-page-stat`,children:[(0,W.jsx)(`span`,{children:`Total Orders`}),(0,W.jsx)(`strong`,{children:m.total})]}),(0,W.jsxs)(`article`,{className:`orders-page-stat`,children:[(0,W.jsx)(`span`,{children:`Active Orders`}),(0,W.jsx)(`strong`,{children:m.active})]}),(0,W.jsxs)(`article`,{className:`orders-page-stat`,children:[(0,W.jsx)(`span`,{children:`Paid Orders`}),(0,W.jsx)(`strong`,{children:m.paid})]})]}),(0,W.jsx)(`section`,{className:`orders-page-list`,children:n.orders.map(e=>{let t=e,r=t.can_delete_processing===!0,i=u===e.id;return(0,W.jsxs)(`article`,{className:`orders-page-card`,children:[(0,W.jsx)(Jl,{order:e}),(0,W.jsx)(vl,{order:e,compact:!0}),(0,W.jsxs)(`div`,{className:`orders-page-meta`,children:[(0,W.jsxs)(`strong`,{children:[Wl(e),` item(s)`]}),(0,W.jsx)(`span`,{className:`orders-page-status ${Hl(e.status)}`,children:Bl(e.status)})]}),(0,W.jsxs)(`div`,{className:`orders-page-meta orders-page-payment-column`,children:[(0,W.jsx)(`strong`,{className:`orders-page-total`,children:zl(n.currency_symbol,e.total)}),(0,W.jsxs)(`p`,{className:`orders-page-payment-status`,children:[Bl(e.payment_method),` · `,Bl(e.payment_status)]})]}),(0,W.jsxs)(`div`,{className:`orders-page-actions`,children:[(0,W.jsx)(U,{className:`orders-page-button orders-page-button-primary`,to:`/orders/${encodeURIComponent(e.id)}`,children:`View Details`}),(0,W.jsx)(U,{className:`orders-page-button orders-page-raise-issue`,to:`/support/tickets/new?orderId=${encodeURIComponent(e.id)}&orderNumber=${encodeURIComponent(String(e.order_number||e.id))}&issueType=delivery_issue`,children:`Raise Issue`}),r?(0,W.jsx)(`button`,{className:`orders-page-button orders-page-button-danger`,type:`button`,disabled:i,onClick:()=>{p(t)},children:i?`Deleting…`:`Delete`}):null]})]},e.id)})})]}):(0,W.jsxs)(`section`,{className:`orders-page-empty`,children:[(0,W.jsx)(`div`,{"aria-hidden":`true`,children:`📦`}),(0,W.jsx)(`h2`,{children:`No orders yet`}),(0,W.jsx)(`p`,{children:`Your completed and pending orders will appear here after you place an order.`}),(0,W.jsx)(U,{className:`orders-page-button orders-page-button-primary`,to:`/`,children:`Browse Products`})]})]})]})}var Xl=`/assets/contact-D9j2Ze_o.png`,Zl=`/assets/logo-dMQb27pQ.png`,Ql=``.replace(/\/$/,``),$l=`/react/login`,eu=`
  @media(min-width:761px){
    .user-register-page .react-auth-form-column{
      display:flex;
      align-items:center;
      justify-content:center;
      padding-left:clamp(24px,3vw,44px) !important;
      padding-right:clamp(24px,3vw,44px) !important;
      box-sizing:border-box;
    }

    .user-register-page .react-auth-card{
      width:100%;
      max-width:660px;
      margin-left:auto !important;
      margin-right:auto !important;
      padding:clamp(28px,3.2vw,44px) !important;
      box-sizing:border-box;
    }
  }

  .user-register-page .user-register-form,
  .user-register-page .user-register-complete{
    width:100%;
    max-width:520px;
    margin:0 auto;
  }

  .user-register-page .user-register-form{
    width:100% !important;
    max-width:520px !important;
    margin-left:auto !important;
    margin-right:auto !important;
    padding:0 !important;
    display:flex;
    flex-direction:column;
    gap:18px;
    box-sizing:border-box;
  }

  .user-register-page .user-register-form > h1,
  .user-register-page .user-register-form > .react-auth-eyebrow{
    width:100% !important;
    max-width:none !important;
    margin-left:0 !important;
    margin-right:0 !important;
    padding-left:0 !important;
    padding-right:0 !important;
    box-sizing:border-box;
    text-align:left;
  }

  .user-register-page .react-auth-field{
    width:100%;
    max-width:none;
    margin:0;
    display:flex;
    flex-direction:column;
    gap:7px;
  }

  .user-register-page .react-auth-field input,
  .user-register-page .react-auth-field textarea{
    width:100%;
    max-width:520px;
    box-sizing:border-box;
    border-radius:13px !important;
    border:1px solid rgba(216,221,197,.95) !important;
    background:#ffffff !important;
    color:#242815 !important;
    font:inherit;
    box-shadow:none !important;
    transition:
      border-color .18s ease,
      box-shadow .18s ease,
      transform .18s ease;
  }

  .user-register-page .react-auth-field input{
    min-height:46px;
    height:46px;
    padding:10px 13px !important;
  }

  .user-register-page .react-auth-field textarea{
    min-height:105px;
    padding:11px 13px !important;
    resize:vertical;
  }

  .user-register-page .react-auth-field input:focus,
  .user-register-page .react-auth-field textarea:focus{
    outline:none;
    border-color:#d6df45 !important;
    box-shadow:0 0 0 3px rgba(214,223,69,.13) !important;
  }

  .user-register-page .user-register-button,
  .user-register-page .user-register-link-button{
    width:100%;
    max-width:none;
    min-height:46px;
    margin:0;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    gap:8px;
    padding:10px 16px;
    border:1px solid #d6df45 !important;
    border-radius:14px !important;
    background:rgba(214,223,69,.13) !important;
    color:#ffffff !important;
    font:inherit;
    font-size:.9rem;
    font-weight:800;
    line-height:1.2;
    text-align:center;
    text-decoration:none;
    box-shadow:none !important;
    cursor:pointer;
    transition:
      background-color .2s ease,
      border-color .2s ease,
      color .2s ease,
      transform .2s ease;
  }

  .user-register-page .user-register-button:hover:not(:disabled),
  .user-register-page .user-register-link-button:hover{
    border-color:#eef08a !important;
    background:#4a5225 !important;
    color:#ffffff !important;
    transform:translateY(-1px);
  }

  .user-register-page .user-register-button:focus-visible,
  .user-register-page .user-register-link-button:focus-visible{
    outline:3px solid rgba(214,223,69,.22);
    outline-offset:2px;
  }

  .user-register-page .user-register-button:disabled{
    cursor:not-allowed;
    opacity:.55;
  }

  .user-register-page .user-register-actions{
    width:100%;
    max-width:none;
    margin:2px 0 0;
    display:flex;
    flex-direction:column;
    gap:14px;
  }

  .user-register-page .user-register-secondary-actions{
    width:100%;
    max-width:none;
    margin:2px 0 0;
    display:grid;
    grid-template-columns:1fr 1fr;
    gap:12px;
  }

  .user-register-page .user-register-secondary-actions .user-register-button{
    width:100%;
    min-width:0;
  }

  .user-register-page .react-auth-attempts{
    width:100%;
    max-width:520px;
    margin:-5px auto 0;
  }

  .user-register-page .user-register-complete{
    display:flex;
    flex-direction:column;
    gap:18px;
  }

  .user-register-page .user-register-complete > *{
    width:100%;
    max-width:520px;
    margin-left:auto;
    margin-right:auto;
  }

  .user-register-page .react-auth-mobile-image{
    margin-bottom:2px;
  }

  @media(max-width:600px){
    .user-register-page .user-register-form,
    .user-register-page .user-register-complete{
      max-width:100%;
    }

    .user-register-page .react-auth-field,
    .user-register-page .user-register-button,
    .user-register-page .user-register-link-button,
    .user-register-page .user-register-actions,
    .user-register-page .user-register-secondary-actions,
    .user-register-page .react-auth-attempts,
    .user-register-page .user-register-form > h1,
    .user-register-page .user-register-form > .react-auth-eyebrow{
      max-width:100%;
    }

    .user-register-page .user-register-secondary-actions{
      grid-template-columns:1fr;
    }
  }

  /* Mobile refinement for User Registration only */
  @media(max-width:760px){
    .user-register-page .react-auth-split-layout{
      width:100%;
      display:block !important;
      min-height:100dvh;
    }

    .user-register-page .react-auth-image-column{
      display:none !important;
    }

    .user-register-page .user-register-form,
    .user-register-page .user-register-complete{
      width:100% !important;
      max-width:none !important;
      margin:0 !important;
      padding:0 !important;
      gap:15px;
    }

    .user-register-page .react-auth-eyebrow{
      width:100% !important;
      margin:0 !important;
      padding:0 !important;
      font-size:.72rem !important;
      letter-spacing:.08em !important;
      text-align:left !important;
    }

    .user-register-page .react-auth-mobile-image{
      width:100%;
      max-width:none;
      margin:2px auto 10px !important;
      display:block !important;
      overflow:hidden;
      border-radius:16px;
    }

    .user-register-page .react-auth-mobile-image .react-auth-side-image{
      width:100%;
      height:auto;
      max-height:310px;
      display:block;
      object-fit:contain;
      object-position:center;
    }

    .user-register-page .react-auth-field{
      width:100%;
      max-width:none;
      margin:0;
      gap:6px;
    }

    .user-register-page .react-auth-field > span{
      font-size:.86rem;
      line-height:1.2;
    }

    .user-register-page .react-auth-field input{
      width:100%;
      max-width:none;
      height:44px;
      min-height:44px;
      padding:9px 12px !important;
      border-radius:12px !important;
      font-size:.94rem !important;
    }

    .user-register-page .react-auth-field textarea{
      width:100%;
      max-width:none;
      min-height:92px;
      padding:10px 12px !important;
      border-radius:12px !important;
      font-size:.94rem !important;
    }

    .user-register-page .user-register-button,
    .user-register-page .user-register-link-button{
      width:100%;
      max-width:none;
      min-height:44px;
      padding:10px 13px;
      border-radius:12px !important;
      font-size:.86rem;
    }

    .user-register-page .user-register-actions{
      width:100%;
      max-width:none;
      gap:11px;
      margin-top:1px;
    }

    .user-register-page .user-register-secondary-actions{
      width:100%;
      max-width:none;
      grid-template-columns:1fr;
      gap:10px;
    }

    .user-register-page .react-auth-otp-field input{
      font-size:1.05rem !important;
      letter-spacing:.2em;
      text-align:center;
    }

    .user-register-page .react-auth-attempts{
      width:100%;
      max-width:none;
      margin:-3px 0 0;
      font-size:.76rem;
    }

    .user-register-page .react-auth-notice{
      width:100%;
      box-sizing:border-box;
      margin-bottom:12px;
      font-size:.82rem;
      line-height:1.4;
    }
  }

  @media(max-width:420px){
    .user-register-page .user-register-form{
      gap:13px;
    }

    .user-register-page .react-auth-mobile-image{
      width:100%;
      max-width:none;
      margin-left:auto !important;
      margin-right:auto !important;
    }

    .user-register-page .react-auth-mobile-image .react-auth-side-image{
      max-height:280px;
    }

    .user-register-page .react-auth-field input{
      height:42px;
      min-height:42px;
      font-size:.9rem !important;
    }

    .user-register-page .react-auth-field textarea{
      min-height:84px;
      font-size:.9rem !important;
    }

    .user-register-page .user-register-button,
    .user-register-page .user-register-link-button{
      min-height:42px;
      font-size:.83rem;
    }
  }

`,tu={full_name:``,email:``,phone:``,address:``};function nu(e){return`${Ql}${e}`}async function ru(e){return await e.json().catch(()=>({}))}function iu(e,t){return e.message?.trim()||t}function au(){let e=V(),[t]=Fn(),n=t.get(`next`)||``,r=n.startsWith(`/`)&&!n.startsWith(`//`)&&!n.startsWith(`/\\`)?n:`/dashboard`,i=(0,x.useRef)(null),[a,o]=(0,x.useState)(`form`),[s,c]=(0,x.useState)(tu),[l,u]=(0,x.useState)(``),[d,f]=(0,x.useState)(``),[p,m]=(0,x.useState)(``),[h,g]=(0,x.useState)(0),[_,v]=(0,x.useState)(null),[y,b]=(0,x.useState)(null),[S,C]=(0,x.useState)(!0),[w,T]=(0,x.useState)(!1),[E,D]=(0,x.useState)(!1);(0,x.useEffect)(()=>{let t=!1;async function n(){try{let n=await fetch(nu(`/react/api/register/user/session`),{credentials:`include`,headers:{Accept:`application/json`}}),i=await ru(n);if(t)return;if(!n.ok||!i.success)throw Error(`Unable to load the registration session.`);if(f(i.csrf_token),i.authenticated){e(r,{replace:!0});return}i.pending_otp&&(m(i.pending_otp.masked_email),g(i.pending_otp.expiry_minutes),v(i.pending_otp.remaining_attempts),o(`otp`),i.pending_otp.expired&&b({kind:`info`,text:`The previous OTP expired. Use Resend OTP to continue.`}))}catch(e){t||b({kind:`error`,text:e instanceof Error?e.message:`Unable to load the registration session.`})}finally{t||C(!1)}}return n(),()=>{t=!0}},[e]),(0,x.useEffect)(()=>{a===`otp`&&window.setTimeout(()=>i.current?.focus(),50)},[a]);function O(e,t){c(n=>({...n,[e]:t}))}async function k(t){if(t.preventDefault(),b(null),!s.full_name.trim()){b({kind:`error`,text:`Enter your full name.`});return}if(!s.email.trim()){b({kind:`error`,text:`Enter your email address.`});return}if(!s.phone.trim()){b({kind:`error`,text:`Enter your contact number.`});return}if(!s.address.trim()){b({kind:`error`,text:`Enter your delivery address.`});return}T(!0);try{let t=await fetch(nu(`/react/api/register/user/request-otp`),{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-CSRF-Token":d},body:JSON.stringify({full_name:s.full_name.trim(),email:s.email.trim().toLowerCase(),phone:s.phone.trim(),address:s.address.trim()})}),n=await ru(t);if(n.csrf_token&&f(n.csrf_token),!t.ok||!n.success){if(n.code===`csrf_failed`){window.location.reload();return}if(n.redirect_url){n.redirect_url.startsWith(`/`)&&!n.redirect_url.startsWith(`//`)?e(n.redirect_url,{replace:!0}):window.location.assign(n.redirect_url);return}throw Error(iu(n,`Unable to send the registration OTP.`))}m(n.masked_email||s.email.trim().toLowerCase()),g(n.expiry_minutes||0),v(n.max_attempts??null),u(``),o(`otp`),b({kind:`success`,text:n.message||`Registration OTP sent successfully.`})}catch(e){b({kind:`error`,text:e instanceof Error?e.message:`Unable to send the registration OTP.`})}finally{T(!1)}}async function A(e){if(e.preventDefault(),b(null),!/^\d{6}$/.test(l)){b({kind:`error`,text:`Enter the complete six-digit OTP.`});return}T(!0);try{let e=await fetch(nu(`/react/api/register/user/verify-otp`),{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-CSRF-Token":d},body:JSON.stringify({otp:l})}),t=await ru(e);if(t.csrf_token&&f(t.csrf_token),typeof t.remaining_attempts==`number`&&v(t.remaining_attempts),!e.ok||!t.success){if(t.code===`csrf_failed`){window.location.reload();return}throw t.restart_required&&(o(`form`),u(``)),Error(iu(t,`Unable to verify the OTP.`))}if(!t.authenticated)throw Error(`Registration was verified, but the login session was not created. Please try again.`);let n=r===`/dashboard`?t.redirect_url||`/dashboard`:r;n.startsWith(`/`)&&!n.startsWith(`//`)?window.location.assign(n):window.location.assign(`/dashboard`);return}catch(e){b({kind:`error`,text:e instanceof Error?e.message:`Unable to verify the OTP.`})}finally{T(!1)}}async function j(){b(null),D(!0);try{let e=await fetch(nu(`/react/api/register/user/resend-otp`),{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-CSRF-Token":d},body:JSON.stringify({})}),t=await ru(e);if(!e.ok||!t.success){if(t.code===`csrf_failed`){window.location.reload();return}throw t.restart_required&&(o(`form`),u(``)),Error(iu(t,`Unable to resend the OTP.`))}m(t.masked_email||p),g(t.expiry_minutes||h),v(t.max_attempts??null),u(``),b({kind:`success`,text:t.message||`A new registration OTP was sent.`}),i.current?.focus()}catch(e){b({kind:`error`,text:e instanceof Error?e.message:`Unable to resend the OTP.`})}finally{D(!1)}}function M(e){u(e.replace(/\D/g,``).slice(0,6))}function N(e){e.key===`Enter`&&l.length!==6&&(e.preventDefault(),b({kind:`error`,text:`Enter the complete six-digit OTP.`}))}function P(){o(`form`),u(``),b(null)}return S?(0,W.jsx)(`main`,{className:`react-auth-shell`,children:(0,W.jsxs)(`section`,{className:`react-auth-card`,"aria-busy":`true`,children:[(0,W.jsx)(`div`,{className:`react-auth-loader`}),(0,W.jsx)(`p`,{className:`react-auth-loading-text`,children:`Loading user registration…`})]})}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:eu}),(0,W.jsx)(`main`,{className:`react-auth-shell react-auth-login-page user-register-page`,style:{backgroundColor:`#33371b`},children:(0,W.jsx)(`div`,{className:`react-auth-container`,children:(0,W.jsxs)(`div`,{className:`react-auth-split-layout`,children:[(0,W.jsx)(`div`,{className:`react-auth-image-column`,children:(0,W.jsx)(`div`,{className:`react-auth-image-container`,children:(0,W.jsx)(`img`,{src:Xl,alt:`Rudraamshika online store`,className:`react-auth-side-image`})})}),(0,W.jsx)(`div`,{className:`react-auth-form-column`,children:(0,W.jsxs)(`section`,{className:`react-auth-card`,children:[y&&(0,W.jsx)(`div`,{className:`react-auth-notice ${y.kind}`,role:y.kind===`error`?`alert`:`status`,children:y.text}),a===`form`?(0,W.jsxs)(`form`,{className:`react-auth-content user-register-form`,onSubmit:k,noValidate:!0,children:[(0,W.jsx)(`span`,{className:`react-auth-eyebrow`,children:`User Registration Form`}),(0,W.jsx)(`img`,{src:Zl,alt:`Rudraamshika logo`,className:`react-auth-logo`}),(0,W.jsx)(`div`,{className:`react-auth-mobile-image`,children:(0,W.jsx)(`img`,{src:Xl,alt:`Rudraamshika online store`,className:`react-auth-side-image`})}),(0,W.jsxs)(`label`,{className:`react-auth-field`,children:[(0,W.jsx)(`span`,{children:`Full name`}),(0,W.jsx)(`input`,{type:`text`,value:s.full_name,onChange:e=>O(`full_name`,e.target.value),autoComplete:`name`,required:!0,autoFocus:!0})]}),(0,W.jsxs)(`label`,{className:`react-auth-field`,children:[(0,W.jsx)(`span`,{children:`Email address`}),(0,W.jsx)(`input`,{type:`email`,value:s.email,onChange:e=>O(`email`,e.target.value),autoComplete:`email`,placeholder:`name@example.com`,required:!0})]}),(0,W.jsxs)(`label`,{className:`react-auth-field`,children:[(0,W.jsx)(`span`,{children:`Contact number`}),(0,W.jsx)(`input`,{type:`tel`,value:s.phone,onChange:e=>O(`phone`,e.target.value),autoComplete:`tel`,required:!0})]}),(0,W.jsxs)(`label`,{className:`react-auth-field`,children:[(0,W.jsx)(`span`,{children:`Delivery address`}),(0,W.jsx)(`textarea`,{rows:4,value:s.address,onChange:e=>O(`address`,e.target.value),required:!0})]}),(0,W.jsx)(`button`,{className:`user-register-button`,type:`submit`,disabled:w||!d,children:w?`Sending OTP...`:`Continue with Email OTP`}),(0,W.jsxs)(`div`,{className:`user-register-actions`,children:[(0,W.jsx)(U,{className:`user-register-link-button`,to:`${$l}?next=${encodeURIComponent(r)}`,children:`Already registered? Login`}),(0,W.jsx)(U,{className:`user-register-link-button`,to:`/`,children:`Back to Home`})]})]}):a===`otp`?(0,W.jsxs)(`form`,{className:`react-auth-content user-register-form`,onSubmit:A,noValidate:!0,children:[(0,W.jsx)(`span`,{className:`react-auth-eyebrow`,children:`Email verification`}),(0,W.jsx)(`img`,{src:Zl,alt:`Rudraamshika logo`,className:`react-auth-logo react-auth-otp-logo`}),(0,W.jsx)(`h1`,{children:`Verify User Registration`}),(0,W.jsxs)(`p`,{children:[`Enter the code sent to `,(0,W.jsx)(`strong`,{children:p}),h>0?` within ${h} minutes.`:`.`]}),(0,W.jsxs)(`label`,{className:`react-auth-field react-auth-otp-field`,children:[(0,W.jsx)(`span`,{children:`Registration OTP`}),(0,W.jsx)(`input`,{ref:i,type:`text`,value:l,onChange:e=>M(e.target.value),onKeyDown:N,inputMode:`numeric`,pattern:`[0-9]*`,maxLength:6,autoComplete:`one-time-code`,placeholder:`000000`,"aria-label":`Six-digit user registration OTP`})]}),_!==null&&(0,W.jsxs)(`small`,{className:`react-auth-attempts`,children:[_,` attempt`,_===1?``:`s`,` remaining`]}),(0,W.jsx)(`button`,{className:`user-register-button`,type:`submit`,disabled:w||l.length!==6,children:w?`Verifying…`:`Verify & Continue`}),(0,W.jsxs)(`div`,{className:`user-register-secondary-actions`,children:[(0,W.jsx)(`button`,{type:`button`,className:`user-register-button`,onClick:j,disabled:E,children:E?`Sending…`:`Resend OTP`}),(0,W.jsx)(`button`,{type:`button`,className:`user-register-button`,onClick:P,disabled:w||E,children:`Edit details`})]})]}):null]})})]})})})]})}var ou={recipient_name:``,phone:``,alternate_phone:``,address_line1:``,address_line2:``,landmark:``,city:``,state:``,postal_code:``,country:`India`,address_type:`home`,latitude:``,longitude:``,is_default:!1},su=`

  @import url("https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");

  .react-address-form-page {

    --address-olive: #33371b;

    --address-olive-hover: #454b24;

    --address-olive-soft: #eef0e6;

    --address-ink: #242815;

    --address-muted: #626856;

    --address-border: #d9ddcc;
    --address-page-gutter: clamp(10px, 2vw, 36px);

    width: 100%;

    padding: 32px var(--address-page-gutter) 56px;

    box-sizing: border-box;

    background: #f7f7f2;

    color: var(--address-ink);

    font-family: "Nunito", Arial, Helvetica, sans-serif;

  }



  .react-address-form-page *,

  .react-address-form-page *::before,

  .react-address-form-page *::after {

    box-sizing: border-box;

    font-family: "Nunito", Arial, Helvetica, sans-serif !important;

  }



  .address-form-heading {

    display: flex;

    align-items: flex-end;

    justify-content: space-between;

    gap: 24px;

    margin-bottom: 24px;

  }



  .address-form-eyebrow {

    display: block;

    margin-bottom: 8px;

    color: var(--address-olive);

    font-size: 0.78rem;

    font-weight: 700;

    letter-spacing: 0.09em;

    text-transform: uppercase;

  }



  .address-form-heading h1 {

    margin: 0;

    color: var(--address-ink);

    font-size: clamp(2rem, 4vw, 3.05rem);

    line-height: 1.05;

    letter-spacing: -0.04em;

    font-weight: 600;

  }



  .address-form-heading p {

    max-width: 760px;

    margin: 10px 0 0;

    color: var(--address-muted);

    line-height: 1.55;

  }



  .address-form-button {

    min-height: 44px;

    display: inline-flex;

    align-items: center;

    justify-content: center;

    padding: 11px 18px;

    border: 1px solid transparent;

    border-radius: 12px;

    font: inherit;

    font-size: 0.9rem;

    font-weight: 600;

    text-decoration: none;

    cursor: pointer;

    transition:

      transform 150ms ease,

      background-color 150ms ease,

      border-color 150ms ease;

  }



  .address-form-button:hover {

    transform: translateY(-1px);

  }



  .address-form-button:disabled {

    cursor: wait;

    opacity: 0.62;

    transform: none;

  }



  .address-form-button:focus-visible,

  .address-form-field input:focus-visible,

  .address-form-field select:focus-visible,

  .address-form-map a:focus-visible {

    outline: 3px solid rgba(51, 55, 27, 0.24);

    outline-offset: 3px;

  }



  .address-form-button-primary {

    border-color: var(--address-olive);

    background: var(--address-olive);

    color: #ffffff;

    box-shadow: 0 10px 24px rgba(51, 55, 27, 0.2);

  }



  .address-form-button-primary:hover {

    border-color: var(--address-olive-hover);

    background: var(--address-olive-hover);

    color: #ffffff;

  }



  .address-form-button-secondary {

    border-color: var(--address-border);

    background: #ffffff;

    color: var(--address-olive);

  }



  .address-form-button-secondary:hover {

    border-color: var(--address-olive);

    background: var(--address-olive-soft);

  }



  .address-form-card {

    padding: 24px;

    border: 1px solid var(--address-border);

    border-radius: 22px;

    background: #ffffff;

    box-shadow: 0 18px 46px rgba(51, 55, 27, 0.08);

  }



  .address-form-location-card {

    display: flex;

    align-items: center;

    justify-content: space-between;

    gap: 22px;

    margin-bottom: 14px;

    padding: 18px;

    border: 1px solid var(--address-border);

    border-radius: 16px;

    background: linear-gradient(135deg, var(--address-olive-soft), #fafaf6);

  }



  .address-form-location-card strong {

    color: var(--address-ink);

    font-weight: 600;

  }



  .address-form-location-card p {

    margin: 6px 0 0;

    color: var(--address-muted);

    line-height: 1.5;

  }



  .address-form-location-status {

    min-height: 22px;

    margin-bottom: 14px;

    color: var(--address-muted);

    font-size: 0.84rem;

    font-weight: 600;

  }



  .address-form-location-status.success {

    color: var(--address-olive);

  }



  .address-form-location-status.error {

    color: #b42332;

  }



  .address-form-grid {

    display: grid;

    grid-template-columns: repeat(2, minmax(0, 1fr));

    gap: 17px;

  }



  .address-form-field {

    display: grid;

    gap: 7px;

    color: var(--address-ink);

    font-size: 0.84rem;

    font-weight: 600;

  }



  .address-form-field-wide {

    grid-column: 1 / -1;

  }



  .address-form-field input,

  .address-form-field select {

    width: 100%;

    min-height: 46px;

    padding: 10px 12px;

    border: 1px solid var(--address-border);

    border-radius: 11px;

    background: #ffffff;

    color: var(--address-ink);

    font: inherit;

    font-weight: 500;

    outline: none;

  }



  .address-form-field input:focus,

  .address-form-field select:focus {

    border-color: var(--address-olive);

    box-shadow: 0 0 0 3px rgba(51, 55, 27, 0.16);

  }



  .address-form-map {

    min-height: 42px;

    display: flex;

    align-items: center;

    margin-top: 18px;

    padding: 12px 14px;

    border: 1px dashed var(--address-border);

    border-radius: 12px;

    background: #fafaf6;

  }



  .address-form-map a {

    color: var(--address-olive);

    font-size: 0.86rem;

    font-weight: 600;

  }



  .address-form-map a:hover {

    color: var(--address-olive-hover);

  }



  .address-form-map-empty {

    color: var(--address-muted);

    font-size: 0.84rem;

  }



  .address-form-default {

    display: flex;

    align-items: center;

    gap: 10px;

    margin-top: 18px;

    color: var(--address-ink);

    font-size: 0.88rem;

    font-weight: 600;

  }



  .address-form-default input {

    width: 18px;

    height: 18px;

    accent-color: var(--address-olive);

  }



  .address-form-actions {

    display: flex;

    flex-wrap: wrap;

    gap: 11px;

    margin-top: 22px;

    padding-top: 20px;

    border-top: 1px solid var(--address-border);

  }



  .address-form-alert,

  .address-form-loading {

    margin-bottom: 20px;

    padding: 15px 17px;

    border-radius: 13px;

  }



  .address-form-alert {

    border: 1px solid #fecaca;

    background: #fff1f2;

    color: #9f1d2d;

    font-weight: 600;

  }



  .address-form-alert ul {

    margin: 9px 0 0;

    padding-left: 20px;

  }



  .address-form-loading {

    border: 1px solid var(--address-border);

    background: #ffffff;

    color: var(--address-muted);

    text-align: center;

  }



  @media (max-width: 1000px) {

    .react-address-form-page {

      width: 100%;

      max-width: none;

      padding-top: 28px;
      padding-right: var(--address-page-gutter);
      padding-bottom: 50px;
      padding-left: var(--address-page-gutter);

    }

  }



  @media (max-width: 700px) {

    .react-address-form-page {

      min-height: 100dvh;

      padding-top: 12px;
      padding-right: var(--address-page-gutter);
      padding-bottom: calc(88px + env(safe-area-inset-bottom, 0px));
      padding-left: var(--address-page-gutter);

      background: #f7f7f2;

    }



    /* Compact mobile header: keep title and Back action on one row. */

    .address-form-heading {

      width: 100%;

      display: grid;

      grid-template-columns: minmax(0, 1fr) auto;

      align-items: center;

      gap: 9px;

      margin: 0 0 12px;

      padding: 2px 0 0;

    }



    .address-form-heading > div {

      min-width: 0;

    }



    .address-form-eyebrow,

    .address-form-heading p {

      display: none;

    }



    .address-form-heading h1 {

      margin: 0;

      font-size: clamp(1.42rem, 6.4vw, 1.72rem);

      line-height: 1.05;

      letter-spacing: -0.035em;

    }



    .address-form-heading .address-form-button {

      width: auto;

      min-height: 36px;

      padding: 7px 10px;

      border-radius: 9px;

      box-shadow: none;

      font-size: .7rem;

      white-space: nowrap;

    }



    .address-form-alert,

    .address-form-loading {

      margin-bottom: 10px;

      padding: 12px 11px;

      border-radius: 12px;

      font-size: .82rem;

      line-height: 1.35;

    }



    .address-form-alert ul {

      margin-top: 6px;

      padding-left: 17px;

    }



    /* Make the form feel like part of the page instead of a large desktop card. */

    .address-form-card {

      width: 100%;

      padding: 12px;

      border-radius: 15px;

      box-shadow: 0 8px 22px rgba(51, 55, 27, .055);

    }



    .address-form-location-card {

      align-items: stretch;

      flex-direction: column;

      gap: 10px;

      margin-bottom: 8px;

      padding: 11px;

      border-radius: 12px;

    }



    .address-form-location-card strong {

      font-size: .92rem;

      line-height: 1.1;

    }



    .address-form-location-card p {

      margin-top: 4px;

      font-size: .76rem;

      line-height: 1.35;

    }



    .address-form-location-card .address-form-button {

      width: 100%;

      min-height: 39px;

      padding: 8px 10px;

      border-radius: 9px;

      font-size: .76rem;

    }



    .address-form-location-status {

      min-height: 0;

      margin: 0 0 9px;

      padding: 0 2px;

      font-size: .73rem;

      line-height: 1.3;

    }



    .address-form-location-status:empty {

      display: none;

    }



    .address-form-grid {

      grid-template-columns: minmax(0, 1fr);

      gap: 10px;

    }



    .address-form-field-wide {

      grid-column: auto;

    }



    .address-form-field {

      gap: 5px;

      font-size: .76rem;

      line-height: 1.2;

    }



    .address-form-field input,

    .address-form-field select {

      min-height: 43px;

      padding: 9px 10px;

      border-radius: 9px;

      font-size: 16px;

    }



    .address-form-map {

      min-height: 40px;

      margin-top: 11px;

      padding: 10px 11px;

      border-radius: 10px;

    }



    .address-form-map a,

    .address-form-map-empty {

      font-size: .75rem;

      line-height: 1.3;

    }



    .address-form-default {

      min-height: 40px;

      margin-top: 10px;

      padding: 8px 9px;

      gap: 8px;

      border: 1px solid var(--address-border);

      border-radius: 10px;

      background: #fafaf6;

      font-size: .78rem;

    }



    .address-form-default input {

      width: 17px;

      height: 17px;

      flex: 0 0 17px;

    }



    .address-form-actions {

      display: grid;

      grid-template-columns: minmax(0, 1.35fr) minmax(0, .9fr);

      gap: 7px;

      margin-top: 12px;

      padding-top: 11px;

    }



    .address-form-actions .address-form-button {

      width: 100%;

      min-width: 0;

      min-height: 40px;

      padding: 8px 7px;

      border-radius: 9px;

      font-size: .76rem;

      white-space: nowrap;

    }



    .address-form-actions .address-form-button-primary {

      box-shadow: none;

    }

  }



  @media (max-width: 390px) {

    .react-address-form-page {

      --address-page-gutter: 10px;

    }



    .address-form-heading {

      gap: 6px;

    }



    .address-form-heading h1 {

      font-size: 1.34rem;

    }



    .address-form-heading .address-form-button {

      padding-inline: 8px;

      font-size: .66rem;

    }



    .address-form-card {

      padding: 10px;

      border-radius: 13px;

    }



    .address-form-location-card {

      padding: 10px;

    }



    .address-form-grid {

      gap: 9px;

    }



    .address-form-actions {

      grid-template-columns: minmax(0, 1.25fr) minmax(0, .85fr);

      gap: 6px;

    }



    .address-form-actions .address-form-button {

      min-height: 38px;

      font-size: .71rem;

    }

  }

  /* ================================================================
     ADDRESS FORM — SAME HORIZONTAL GUTTER AS PUBLIC ORDER PAGE
     ================================================================ */
  @media (min-width: 1700px) {
    .react-address-form-page {
      --address-page-gutter: clamp(32px, 2.5vw, 96px);
    }
  }

  @media (max-width: 1439px) {
    .react-address-form-page {
      --address-page-gutter: clamp(12px, 1.8vw, 24px);
    }
  }

  @media (max-width: 900px) {
    .react-address-form-page {
      --address-page-gutter: clamp(10px, 2vw, 18px);
    }
  }

  @media (max-width: 700px) {
    .react-address-form-page {
      --address-page-gutter: 10px;
    }
  }

  @media (max-width: 390px) {
    .react-address-form-page {
      --address-page-gutter: 10px;
    }
  }

  .react-address-form-page,
  .address-form-heading,
  .address-form-card,
  .address-form-alert,
  .address-form-loading {
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
  }

  .address-form-heading,
  .address-form-card,
  .address-form-alert,
  .address-form-loading {
    width: 100%;
    margin-left: 0;
    margin-right: 0;
  }

`;function cu(e){let t=e.address_type===`work`||e.address_type===`other`?e.address_type:`home`;return{recipient_name:e.recipient_name||``,phone:e.phone||``,alternate_phone:e.alternate_phone||``,address_line1:e.address_line1||``,address_line2:e.address_line2||``,landmark:e.landmark||``,city:e.city||``,state:e.state||``,postal_code:e.postal_code||``,country:e.country||`India`,address_type:t,latitude:e.latitude===null||e.latitude===void 0?``:String(e.latitude),longitude:e.longitude===null||e.longitude===void 0?``:String(e.longitude),is_default:!!e.is_default}}function lu(e){let t=[];if(e.recipient_name.trim().length<2&&t.push(`Enter the recipient's full name.`),e.phone.trim().length<8&&t.push(`Enter a valid contact number.`),e.address_line1.trim()||t.push(`House, flat, building, or street is required.`),e.city.trim()||t.push(`City is required.`),e.state.trim()||t.push(`State is required.`),e.postal_code.trim().length<4&&t.push(`Enter a valid postal code.`),e.latitude.trim()||e.longitude.trim()){let n=Number(e.latitude),r=Number(e.longitude);(!Number.isFinite(n)||n<-90||n>90||!Number.isFinite(r)||r<-180||r>180)&&t.push(`Enter valid GPS coordinates or leave both fields blank.`)}return t}function uu(e){return new Promise((t,n)=>{navigator.geolocation.getCurrentPosition(t,n,e)})}async function du(){try{return await uu({enableHighAccuracy:!0,timeout:12e3,maximumAge:0})}catch{return uu({enableHighAccuracy:!1,timeout:12e3,maximumAge:6e4})}}function fu(){let{addressId:e=``}=lt(),t=!!e.trim(),n=V(),r=B(),[i,a]=(0,x.useState)(ou),[o,s]=(0,x.useState)(t),[c,l]=(0,x.useState)(!1),[u,d]=(0,x.useState)(!1),[f,p]=(0,x.useState)(``),[m,h]=(0,x.useState)([]),[g,_]=(0,x.useState)(``),[v,y]=(0,x.useState)(``),b=(0,x.useRef)(``),S=t?`Edit Delivery Address`:`Add Delivery Address`,C=(0,x.useCallback)(e=>{if(e instanceof K){if(e.status===401||e.code===`AUTH_REQUIRED`){let t=encodeURIComponent(`${r.pathname}${r.search}`);n(`${e.loginUrl||`/react/login`}?next=${t}`,{replace:!0});return}e.csrfToken&&(b.current=e.csrfToken),e.errors.length&&h(e.errors),p(e.message);return}p(e instanceof Error?e.message:`Unable to save the address.`)},[r.pathname,r.search,n]),w=(0,x.useCallback)(async()=>{s(!0),p(``);try{let n=await Yi();if(b.current=n.csrf_token,t){let t=n.addresses.find(t=>String(t.id)===String(e));if(!t){p(`Delivery address not found.`);return}a(cu(t))}}catch(e){C(e)}finally{s(!1)}},[e,t,C]);(0,x.useEffect)(()=>{let e=window.setTimeout(()=>{w()},0);return()=>{window.clearTimeout(e)}},[w]);let T=(0,x.useMemo)(()=>{let e=Number(i.latitude),t=Number(i.longitude);return!Number.isFinite(e)||!Number.isFinite(t)?``:`https://www.openstreetmap.org/?mlat=${encodeURIComponent(e)}&mlon=${encodeURIComponent(t)}#map=17/${encodeURIComponent(e)}/${encodeURIComponent(t)}`},[i.latitude,i.longitude]);function E(e){let{name:t}=e.target,n=e.target instanceof HTMLInputElement&&e.target.type===`checkbox`?e.target.checked:e.target.value;a(e=>({...e,[t]:n})),h([]),p(``)}async function D(){if(!navigator.geolocation){_(`This browser does not support location access.`),y(`error`);return}if(!(window.location.protocol===`https:`||window.location.hostname===`localhost`||window.location.hostname===`127.0.0.1`)){_(`Location access requires HTTPS or localhost.`),y(`error`);return}d(!0),_(`Getting current location…`),y(``);try{let e=await du();a(t=>({...t,latitude:e.coords.latitude.toFixed(7),longitude:e.coords.longitude.toFixed(7)})),_(`Location captured with approximately ${Math.round(e.coords.accuracy||0)} metre accuracy.`),y(`success`)}catch{_(`Unable to capture location. Enter coordinates manually.`),y(`error`)}finally{d(!1)}}async function O(n){return t?Zi(e,i,n):Xi(i,n)}async function k(e){e.preventDefault();let t=lu(i);if(t.length){h(t),p(`Correct the address details.`);return}l(!0),p(``),h([]);try{let e=b.current;e||(e=(await Yi()).csrf_token,b.current=e);try{let t=await O(e);n(`/addresses`,{replace:!0,state:{message:t.message||`Delivery address saved.`}})}catch(e){if(e instanceof K&&e.code===`CSRF_FAILED`){let e=await Yi();b.current=e.csrf_token;let t=await O(e.csrf_token);n(`/addresses`,{replace:!0,state:{message:t.message||`Delivery address saved.`}});return}throw e}}catch(e){C(e)}finally{l(!1)}}return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:su}),(0,W.jsxs)(`main`,{className:`react-address-form-page`,children:[(0,W.jsxs)(`section`,{className:`address-form-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`address-form-eyebrow`,children:`Saved delivery locations`}),(0,W.jsx)(`h1`,{children:S}),(0,W.jsx)(`p`,{children:`Add the street address and pincode. GPS coordinates are optional.`})]}),(0,W.jsx)(U,{className:`address-form-button address-form-button-secondary`,to:`/addresses`,children:`Back to Addresses`})]}),f?(0,W.jsxs)(`section`,{className:`address-form-alert`,role:`alert`,children:[f,m.length?(0,W.jsx)(`ul`,{children:m.map(e=>(0,W.jsx)(`li`,{children:e},e))}):null]}):null,o?(0,W.jsx)(`section`,{className:`address-form-loading`,children:`Loading address…`}):(0,W.jsxs)(`form`,{className:`address-form-card`,onSubmit:e=>void k(e),children:[(0,W.jsxs)(`section`,{className:`address-form-location-card`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Delivery coordinates`}),(0,W.jsx)(`p`,{children:`GPS is optional. The complete delivery address and pincode are required.`})]}),(0,W.jsx)(`button`,{className:`address-form-button address-form-button-secondary`,type:`button`,disabled:u||c,onClick:()=>void D(),children:u?`Getting Location…`:`Use My Current Location`})]}),(0,W.jsx)(`div`,{className:[`address-form-location-status`,v].filter(Boolean).join(` `),role:`status`,children:g}),(0,W.jsxs)(`div`,{className:`address-form-grid`,children:[(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`Latitude`,(0,W.jsx)(`input`,{type:`number`,step:`any`,name:`latitude`,value:i.latitude,required:!0,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`Longitude`,(0,W.jsx)(`input`,{type:`number`,step:`any`,name:`longitude`,value:i.longitude,required:!0,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`Recipient full name`,(0,W.jsx)(`input`,{type:`text`,name:`recipient_name`,value:i.recipient_name,required:!0,autoComplete:`name`,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`Contact number`,(0,W.jsx)(`input`,{type:`tel`,name:`phone`,value:i.phone,required:!0,autoComplete:`tel`,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`Alternate contact number`,(0,W.jsx)(`input`,{type:`tel`,name:`alternate_phone`,value:i.alternate_phone,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`Address type`,(0,W.jsxs)(`select`,{name:`address_type`,value:i.address_type,onChange:E,children:[(0,W.jsx)(`option`,{value:`home`,children:`Home`}),(0,W.jsx)(`option`,{value:`work`,children:`Work`}),(0,W.jsx)(`option`,{value:`other`,children:`Other`})]})]}),(0,W.jsxs)(`label`,{className:`address-form-field address-form-field-wide`,children:[`House / Flat / Building / Street`,(0,W.jsx)(`input`,{type:`text`,name:`address_line1`,value:i.address_line1,required:!0,autoComplete:`address-line1`,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field address-form-field-wide`,children:[`Area / Locality`,(0,W.jsx)(`input`,{type:`text`,name:`address_line2`,value:i.address_line2,autoComplete:`address-line2`,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`Landmark`,(0,W.jsx)(`input`,{type:`text`,name:`landmark`,value:i.landmark,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`City`,(0,W.jsx)(`input`,{type:`text`,name:`city`,value:i.city,required:!0,autoComplete:`address-level2`,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`State`,(0,W.jsx)(`input`,{type:`text`,name:`state`,value:i.state,required:!0,autoComplete:`address-level1`,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`PIN / Postal code`,(0,W.jsx)(`input`,{type:`text`,name:`postal_code`,value:i.postal_code,required:!0,autoComplete:`postal-code`,onChange:E})]}),(0,W.jsxs)(`label`,{className:`address-form-field`,children:[`Country`,(0,W.jsx)(`input`,{type:`text`,name:`country`,value:i.country,required:!0,autoComplete:`country-name`,onChange:E})]})]}),(0,W.jsx)(`div`,{className:`address-form-map`,children:T?(0,W.jsx)(`a`,{target:`_blank`,rel:`noopener noreferrer`,href:T,children:`Open delivery point on map`}):(0,W.jsx)(`span`,{className:`address-form-map-empty`,children:`Enter valid coordinates to view the delivery point.`})}),(0,W.jsxs)(`label`,{className:`address-form-default`,children:[(0,W.jsx)(`input`,{type:`checkbox`,name:`is_default`,checked:i.is_default,onChange:E}),`Make this my default address`]}),(0,W.jsxs)(`div`,{className:`address-form-actions`,children:[(0,W.jsx)(`button`,{className:`address-form-button address-form-button-primary`,type:`submit`,disabled:c,children:c?`Saving…`:`Save Address`}),(0,W.jsx)(U,{className:`address-form-button address-form-button-secondary`,to:`/addresses`,children:`Cancel`})]})]})]})]})}var pu={success:!0,authenticated:!0,addresses:[],count:0,csrf_token:``},mu=`

  @import url("https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");

  .react-addresses-page {

    --addresses-olive: #33371b;

    --addresses-olive-hover: #454b24;

    --addresses-olive-soft: #eef0e6;

    --addresses-ink: #242815;

    --addresses-muted: #626856;

    --addresses-border: #d9ddcc;
    --addresses-page-gutter: clamp(10px, 2vw, 36px);

    width: 100%;

    padding: 32px var(--addresses-page-gutter) 56px;

    box-sizing: border-box;

    background: #f7f7f2;

    color: var(--addresses-ink);

    font-family: "Nunito", Arial, Helvetica, sans-serif;

  }



  .react-addresses-page *,

  .react-addresses-page *::before,

  .react-addresses-page *::after {

    box-sizing: border-box;

    font-family: "Nunito", Arial, Helvetica, sans-serif !important;

  }



  .addresses-page-heading {

    display: flex;

    align-items: flex-end;

    justify-content: space-between;

    gap: 24px;

    margin-bottom: 24px;

  }



  .addresses-page-eyebrow {

    display: block;

    margin-bottom: 8px;

    color: var(--addresses-olive);

    font-size: 0.78rem;

    font-weight: 850;

    letter-spacing: 0.09em;

    text-transform: uppercase;

  }



  .addresses-page-heading h1 {

    margin: 0;

    color: var(--addresses-ink);

    font-size: clamp(2rem, 4vw, 3.15rem);

    line-height: 1.05;

    letter-spacing: -0.04em;

  }



  .addresses-page-heading p {

    margin: 10px 0 0;

    color: var(--addresses-muted);

  }



  .addresses-page-button {

    min-height: 42px;

    display: inline-flex;

    align-items: center;

    justify-content: center;

    padding: 10px 16px;

    border: 1px solid transparent;

    border-radius: 11px;

    font: inherit;

    font-size: 0.86rem;

    font-weight: 780;

    text-decoration: none;

    cursor: pointer;

    transition:

      transform 150ms ease,

      background-color 150ms ease,

      border-color 150ms ease;

  }



  .addresses-page-button:hover {

    transform: translateY(-1px);

  }



  .addresses-page-button:disabled {

    cursor: wait;

    opacity: 0.6;

    transform: none;

  }



  .addresses-page-button-primary {

    border-color: var(--addresses-olive);

    background: var(--addresses-olive);

    color: #ffffff;

    box-shadow: 0 10px 24px rgba(51, 55, 27, 0.2);

  }



  .addresses-page-button-primary:hover {

    border-color: var(--addresses-olive-hover);

    background: var(--addresses-olive-hover);

    color: #ffffff;

  }



  .addresses-page-button-secondary {

    border-color: var(--addresses-border);

    background: #ffffff;

    color: var(--addresses-ink);

  }



  .addresses-page-button-secondary:hover {

    border-color: var(--addresses-olive);

    background: var(--addresses-olive-soft);

  }



  .addresses-page-button-success {

    border-color: var(--addresses-border);

    background: var(--addresses-olive-soft);

    color: var(--addresses-olive);

  }



  .addresses-page-button-success:hover {

    border-color: var(--addresses-olive);

    background: var(--addresses-olive);

    color: #ffffff;

  }



  .addresses-page-button-danger {

    border-color: #fecaca;

    background: #fff5f5;

    color: #b42332;

  }



  .addresses-page-button:focus-visible {

    outline: 3px solid rgba(51, 55, 27, 0.22);

    outline-offset: 2px;

  }



  .addresses-page-list {

    display: grid;

    grid-template-columns: repeat(2, minmax(0, 1fr));

    gap: 18px;

  }



  .addresses-page-card {

    position: relative;

    padding: 22px;

    border: 1px solid var(--addresses-border);

    border-radius: 20px;

    background: #ffffff;

    box-shadow: 0 15px 38px rgba(51, 55, 27, 0.06);

  }



  .addresses-page-card-default {

    border-color: var(--addresses-olive);

    box-shadow: 0 15px 38px rgba(51, 55, 27, 0.1);

  }



  .addresses-page-top {

    display: flex;

    align-items: flex-start;

    justify-content: space-between;

    gap: 18px;

  }



  .addresses-page-top strong {

    color: var(--addresses-ink);

    font-size: 1.08rem;

  }



  .addresses-page-type {

    display: inline-flex;

    padding: 6px 9px;

    border-radius: 999px;

    background: #f7f7f2;

    color: var(--addresses-muted);

    font-size: 0.71rem;

    font-weight: 820;

    text-transform: capitalize;

  }



  .addresses-page-default {

    display: inline-flex;

    margin-top: 12px;

    padding: 6px 9px;

    border-radius: 999px;

    background: var(--addresses-olive-soft);

    color: var(--addresses-olive);

    font-size: 0.7rem;

    font-weight: 850;

  }



  .addresses-page-card p {

    margin: 10px 0 0;

    color: var(--addresses-muted);

    line-height: 1.52;

  }



  .addresses-page-phone {

    color: var(--addresses-ink) !important;

  }



  .addresses-page-gps {

    display: block;

    margin-top: 12px;

    color: var(--addresses-olive);

    font-size: 0.74rem;

    font-weight: 700;

  }



  .addresses-page-actions {

    display: flex;

    flex-wrap: wrap;

    gap: 9px;

    margin-top: 20px;

    padding-top: 17px;

    border-top: 1px solid var(--addresses-border);

  }



  .addresses-page-alert,

  .addresses-page-loading,

  .addresses-page-empty {

    padding: 30px 24px;

    border-radius: 20px;

    text-align: center;

  }



  .addresses-page-alert-error {

    margin-bottom: 20px;

    border: 1px solid #fecaca;

    background: #fff1f2;

    color: #9f1d2d;

    font-weight: 650;

  }



  .addresses-page-alert-success {

    margin-bottom: 20px;

    border: 1px solid var(--addresses-border);

    background: var(--addresses-olive-soft);

    color: var(--addresses-olive);

    font-weight: 650;

  }



  .addresses-page-loading,

  .addresses-page-empty {

    border: 1px solid var(--addresses-border);

    background: #ffffff;

    box-shadow: 0 18px 46px rgba(51, 55, 27, 0.07);

  }



  .addresses-page-empty > div {

    font-size: 4rem;

  }



  .addresses-page-empty h2 {

    margin: 14px 0 8px;

    color: var(--addresses-ink);

  }



  .addresses-page-empty p {

    margin: 0 auto 22px;

    max-width: 520px;

    color: var(--addresses-muted);

  }



  @media (max-width: 1000px) {

    .react-addresses-page {

      width: 100%;

      max-width: none;

      padding-top: 28px;
      padding-right: var(--addresses-page-gutter);
      padding-bottom: 50px;
      padding-left: var(--addresses-page-gutter);

    }

  }



  @media (max-width: 760px) {

    .react-addresses-page {

      min-height: 100dvh;

      padding-top: 12px;
      padding-right: var(--addresses-page-gutter);
      padding-bottom: calc(88px + env(safe-area-inset-bottom, 0px));
      padding-left: var(--addresses-page-gutter);

      background: #f7f7f2;

    }



    /* Compact mobile heading: title + action stay in one clean row. */

    .addresses-page-heading {

      width: 100%;

      display: grid;

      grid-template-columns: minmax(0, 1fr) auto;

      align-items: center;

      gap: 10px;

      margin: 0 0 12px;

      padding: 2px 0 0;

    }



    .addresses-page-heading > div {

      min-width: 0;

    }



    .addresses-page-eyebrow,

    .addresses-page-heading p {

      display: none;

    }



    .addresses-page-heading h1 {

      margin: 0;

      font-size: clamp(1.55rem, 7vw, 1.9rem);

      line-height: 1;

      letter-spacing: -0.035em;

      white-space: nowrap;

    }



    .addresses-page-heading .addresses-page-button {

      width: auto;

      min-height: 38px;

      padding: 8px 12px;

      border-radius: 10px;

      box-shadow: none;

      font-size: .76rem;

      white-space: nowrap;

    }



    .addresses-page-alert,

    .addresses-page-loading,

    .addresses-page-empty {

      padding: 14px 12px;

      border-radius: 14px;

      font-size: .86rem;

    }



    .addresses-page-alert-error,

    .addresses-page-alert-success {

      margin-bottom: 10px;

    }



    .addresses-page-list {

      grid-template-columns: minmax(0, 1fr);

      gap: 9px;

    }



    .addresses-page-card {

      width: 100%;

      min-width: 0;

      padding: 13px;

      border-radius: 15px;

      box-shadow: 0 8px 22px rgba(51, 55, 27, .055);

    }



    .addresses-page-card-default {

      border-width: 1.5px;

      box-shadow: 0 8px 22px rgba(51, 55, 27, .085);

    }



    .addresses-page-top {

      align-items: center;

      gap: 10px;

    }



    .addresses-page-top strong {

      min-width: 0;

      font-size: 1rem;

      line-height: 1.15;

      overflow-wrap: anywhere;

    }



    .addresses-page-type {

      flex: 0 0 auto;

      padding: 5px 8px;

      font-size: .64rem;

    }



    .addresses-page-default {

      margin-top: 7px;

      padding: 4px 7px;

      font-size: .62rem;

    }



    .addresses-page-card p {

      margin-top: 7px;

      font-size: .82rem;

      line-height: 1.35;

      overflow-wrap: anywhere;

    }



    .addresses-page-phone {

      margin-top: 8px !important;

    }



    .addresses-page-gps {

      margin-top: 7px;

      font-size: .65rem;

      line-height: 1.3;

      overflow-wrap: anywhere;

    }



    .addresses-page-actions {

      display: grid;

      grid-template-columns: repeat(3, minmax(0, 1fr));

      gap: 6px;

      margin-top: 11px;

      padding-top: 10px;

    }



    .addresses-page-actions .addresses-page-button {

      width: 100%;

      min-width: 0;

      min-height: 36px;

      padding: 7px 5px;

      border-radius: 9px;

      font-size: .71rem;

      line-height: 1.05;

      white-space: normal;

    }



    /* When the address is already default there are only two actions. */

    .addresses-page-card-default .addresses-page-actions {

      grid-template-columns: repeat(2, minmax(0, 1fr));

    }



    .addresses-page-empty {

      padding: 24px 16px;

    }



    .addresses-page-empty > div {

      font-size: 2.8rem;

    }



    .addresses-page-empty h2 {

      margin: 10px 0 5px;

      font-size: 1.3rem;

    }



    .addresses-page-empty p {

      margin-bottom: 14px;

      font-size: .83rem;

      line-height: 1.4;

    }



    .addresses-page-empty .addresses-page-button {

      width: 100%;

    }

  }



  @media (max-width: 390px) {

    .react-addresses-page {

      --addresses-page-gutter: 10px;

    }



    .addresses-page-heading {

      gap: 7px;

    }



    .addresses-page-heading h1 {

      font-size: 1.45rem;

    }



    .addresses-page-heading .addresses-page-button {

      min-height: 36px;

      padding: 7px 9px;

      font-size: .7rem;

    }



    .addresses-page-card {

      padding: 11px;

      border-radius: 13px;

    }



    .addresses-page-actions {

      gap: 5px;

    }



    .addresses-page-actions .addresses-page-button {

      min-height: 34px;

      padding-inline: 3px;

      font-size: .67rem;

    }

  }

  /* ================================================================
     ADDRESSES PAGE — SAME HORIZONTAL GUTTER AS PUBLIC ORDER PAGE
     ================================================================ */
  @media (min-width: 1700px) {
    .react-addresses-page {
      --addresses-page-gutter: clamp(32px, 2.5vw, 96px);
    }
  }

  @media (max-width: 1439px) {
    .react-addresses-page {
      --addresses-page-gutter: clamp(12px, 1.8vw, 24px);
    }
  }

  @media (max-width: 900px) {
    .react-addresses-page {
      --addresses-page-gutter: clamp(10px, 2vw, 18px);
    }
  }

  @media (max-width: 700px) {
    .react-addresses-page {
      --addresses-page-gutter: 10px;
    }
  }

  @media (max-width: 390px) {
    .react-addresses-page {
      --addresses-page-gutter: 10px;
    }
  }

  .react-addresses-page,
  .addresses-page-heading,
  .addresses-page-list,
  .addresses-page-alert,
  .addresses-page-loading,
  .addresses-page-empty {
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
  }

  .addresses-page-heading,
  .addresses-page-list,
  .addresses-page-alert,
  .addresses-page-loading,
  .addresses-page-empty {
    width: 100%;
    margin-left: 0;
    margin-right: 0;
  }

`;function hu(){let e=V(),t=B(),n=t.state,[r,i]=(0,x.useState)(pu),[a,o]=(0,x.useState)(!0),[s,c]=(0,x.useState)(``),[l,u]=(0,x.useState)(n?.message||``),[d,f]=(0,x.useState)(``),p=(0,x.useRef)(``),m=(0,x.useCallback)(n=>{if(n instanceof K){if(n.status===401||n.code===`AUTH_REQUIRED`){let r=encodeURIComponent(`${t.pathname}${t.search}`);e(`${n.loginUrl||`/react/login`}?next=${r}`,{replace:!0});return}n.csrfToken&&(p.current=n.csrfToken);let r=n.errors.length?` ${n.errors.join(` `)}`:``;c(`${n.message}${r}`);return}c(n instanceof Error?n.message:`Unable to update addresses.`)},[t.pathname,t.search,e]),h=(0,x.useCallback)(e=>{i(e),p.current=e.csrf_token||p.current},[]),g=(0,x.useCallback)(async()=>{o(!0),c(``);try{let e=await Yi();h(e)}catch(e){m(e)}finally{o(!1)}},[h,m]);(0,x.useEffect)(()=>{let e=window.setTimeout(()=>{g()},0);return()=>{window.clearTimeout(e)}},[g]),(0,x.useEffect)(()=>{n?.message&&window.history.replaceState({},document.title)},[n?.message]);async function _(e){c(``),u(``);try{let t=p.current;if(!t){let e=await Yi();h(e),t=e.csrf_token}try{let n=await e(t);i(e=>({...e,addresses:n.addresses,count:n.addresses.length,csrf_token:n.csrf_token||e.csrf_token})),p.current=n.csrf_token||p.current,u(n.message||`Address updated.`)}catch(t){if(t instanceof K&&t.code===`CSRF_FAILED`){let t=await Yi();h(t);let n=await e(t.csrf_token);i(e=>({...e,addresses:n.addresses,count:n.addresses.length,csrf_token:n.csrf_token||e.csrf_token})),p.current=n.csrf_token||p.current,u(n.message||`Address updated.`);return}throw t}}catch(e){m(e)}}async function v(e){f(e.id),await _(t=>Qi(e.id,t)),f(``)}async function y(e){window.confirm(`Delete the address for ${e.recipient_name}?`)&&(f(e.id),await _(t=>$i(e.id,t)),f(``))}return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:mu}),(0,W.jsxs)(`main`,{className:`react-addresses-page`,children:[(0,W.jsxs)(`section`,{className:`addresses-page-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`addresses-page-eyebrow`,children:`Delivery locations`}),(0,W.jsx)(`h1`,{children:`Saved Addresses`}),(0,W.jsx)(`p`,{children:`Reuse locations from previous orders or add a new address.`})]}),(0,W.jsx)(U,{className:`addresses-page-button addresses-page-button-primary`,to:`/addresses/new`,children:`Add New Address`})]}),s?(0,W.jsx)(`section`,{className:`addresses-page-alert addresses-page-alert-error`,role:`alert`,children:s}):null,l?(0,W.jsx)(`section`,{className:`addresses-page-alert addresses-page-alert-success`,role:`status`,children:l}):null,a?(0,W.jsx)(`section`,{className:`addresses-page-loading`,children:`Loading saved addresses…`}):r.addresses.length?(0,W.jsx)(`section`,{className:`addresses-page-list`,children:r.addresses.map(e=>{let t=d===e.id,n=e.latitude!==null&&e.latitude!==void 0&&e.longitude!==null&&e.longitude!==void 0;return(0,W.jsxs)(`article`,{className:[`addresses-page-card`,e.is_default?`addresses-page-card-default`:``].filter(Boolean).join(` `),children:[(0,W.jsxs)(`div`,{className:`addresses-page-top`,children:[(0,W.jsx)(`strong`,{children:e.recipient_name}),(0,W.jsx)(`span`,{className:`addresses-page-type`,children:e.address_type||`other`})]}),e.is_default?(0,W.jsx)(`b`,{className:`addresses-page-default`,children:`Default`}):null,(0,W.jsxs)(`p`,{children:[e.address_line1,e.address_line2?`, ${e.address_line2}`:``]}),e.landmark?(0,W.jsxs)(`p`,{children:[`Landmark:`,` `,e.landmark]}):null,(0,W.jsxs)(`p`,{children:[e.city,`,`,` `,e.state,` —`,` `,e.postal_code,`,`,` `,e.country]}),(0,W.jsxs)(`p`,{className:`addresses-page-phone`,children:[(0,W.jsx)(`strong`,{children:`Phone:`}),` `,e.phone]}),n?(0,W.jsxs)(`small`,{className:`addresses-page-gps`,children:[`GPS: `,e.latitude,`,`,` `,e.longitude]}):null,(0,W.jsxs)(`div`,{className:`addresses-page-actions`,children:[(0,W.jsx)(U,{className:`addresses-page-button addresses-page-button-secondary`,to:`/addresses/${encodeURIComponent(e.id)}/edit`,children:`Edit`}),e.is_default?null:(0,W.jsx)(`button`,{className:`addresses-page-button addresses-page-button-success`,type:`button`,disabled:t,onClick:()=>void v(e),children:t?`Updating…`:`Set Default`}),(0,W.jsx)(`button`,{className:`addresses-page-button addresses-page-button-danger`,type:`button`,disabled:t,onClick:()=>void y(e),children:t?`Deleting…`:`Delete`})]})]},e.id)})}):(0,W.jsxs)(`section`,{className:`addresses-page-empty`,children:[(0,W.jsx)(`div`,{"aria-hidden":`true`,children:`📍`}),(0,W.jsx)(`h2`,{children:`No saved addresses`}),(0,W.jsx)(`p`,{children:`Add a location now or during checkout.`}),(0,W.jsx)(U,{className:`addresses-page-button addresses-page-button-primary`,to:`/addresses/new`,children:`Add Address`})]})]})]})}var gu=`

  @import url("https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");

  :root{

    --st-olive:#33371b;

    --st-olive-hover:#454b24;

    --st-olive-deep:#292d16;

    --st-olive-soft:#eef0e6;

    --st-olive-soft-2:#f7f7f2;

    --st-olive-border:#d9ddcc;

    --st-text:#242815;

    --st-muted:#626856;

    --st-white:#ffffff;
    --support-page-gutter:clamp(10px,2vw,36px);

  }



  .support-tickets-page{

    min-height:70vh;

    width:100%;

    padding:24px var(--support-page-gutter) 48px;

    background:var(--st-olive-soft-2);

    color:var(--st-text);

    font-family:"Nunito",Arial,Helvetica,sans-serif;

  }



  .support-tickets-page *,

  .support-tickets-page *::before,

  .support-tickets-page *::after{

    font-family:"Nunito",Arial,Helvetica,sans-serif !important;

  }



  .st-shell{

    width:100%;

    max-width:none;

    margin:0;

  }



  .st-head{

    display:flex;

    justify-content:space-between;

    align-items:flex-end;

    gap:18px;

    margin-bottom:22px;

  }



  .st-head h1{

    margin:5px 0;

    color:var(--st-olive-deep);

    font-size:clamp(2rem,4vw,3.4rem);

  }



  .st-head p{

    margin-bottom:0;

    color:var(--st-muted);

  }



  .st-actions{

    display:flex;

    gap:9px;

    flex-wrap:wrap;

  }



  .st-btn{

    display:inline-flex;

    align-items:center;

    justify-content:center;

    min-height:43px;

    padding:9px 14px;

    border:1px solid var(--st-olive);

    border-radius:11px;

    background:var(--st-olive);

    color:#fff;

    text-decoration:none;

    font-weight:850;

    transition:

      background-color .18s ease,

      border-color .18s ease,

      color .18s ease,

      box-shadow .18s ease;

  }



  .st-btn:hover{

    border-color:var(--st-olive-hover);

    background:var(--st-olive-hover);

  }



  .st-btn:focus-visible{

    outline:3px solid rgba(51,55,27,.22);

    outline-offset:2px;

  }



  .st-btn.secondary{

    border-color:var(--st-olive);

    background:var(--st-white);

    color:var(--st-olive);

  }



  .st-btn.secondary:hover{

    background:var(--st-olive-soft);

    color:var(--st-olive-deep);

  }



  .st-role-banner{

    display:flex;

    flex-wrap:wrap;

    align-items:center;

    gap:8px;

    margin:0 0 18px;

    padding:10px 12px;

    border:1px solid var(--st-olive-border);

    border-radius:12px;

    background:var(--st-olive-soft);

    color:var(--st-olive);

    font-size:.84rem;

    font-weight:750;

  }



  .st-grid{

    display:grid;

    gap:14px;

  }



  .st-ticket{

    padding:20px;

    border:1px solid var(--st-olive-border);

    border-radius:17px;

    background:var(--st-white);

    box-shadow:0 10px 30px rgba(51,55,27,.06);

  }



  .st-ticket-top{

    display:flex;

    justify-content:space-between;

    align-items:flex-start;

    gap:14px;

  }



  .st-ticket h2{

    margin:6px 0 4px;

    color:var(--st-olive-deep);

    font-size:1.2rem;

  }



  .st-number{

    color:var(--st-olive);

    font-weight:900;

  }



  .st-chip{

    display:inline-block;

    padding:5px 9px;

    border:1px solid rgba(51,55,27,.12);

    border-radius:999px;

    background:var(--st-olive-soft);

    color:var(--st-olive);

    font-size:.76rem;

    font-weight:850;

    text-transform:capitalize;

  }



  .st-meta{

    display:flex;

    flex-wrap:wrap;

    gap:10px;

    margin:11px 0;

    color:var(--st-muted);

    font-size:.85rem;

  }



  .st-meta span{

    padding:4px 7px;

    border:1px solid rgba(51,55,27,.06);

    border-radius:999px;

    background:var(--st-olive-soft-2);

  }



  .st-desc{

    line-height:1.6;

  }



  .st-updates{

    display:grid;

    gap:9px;

    margin-top:15px;

    padding-top:13px;

    border-top:1px solid #e7eadf;

  }



  .st-update{

    padding:10px 12px;

    border:1px solid rgba(51,55,27,.07);

    border-radius:10px;

    background:#f7f8f3;

  }



  .st-update strong{

    color:var(--st-olive);

  }



  .st-empty{

    padding:48px 20px;

    border:1px dashed #cfd6c4;

    border-radius:18px;

    background:var(--st-white);

    text-align:center;

  }



  .st-empty h2{

    color:var(--st-olive-deep);

  }



  .st-alert{

    padding:12px 14px;

    margin-bottom:16px;

    border:1px solid #f0c8c3;

    border-radius:10px;

    background:#fff0ef;

    color:#9b281d;

  }



  /* ================================================================

     MOBILE / WEBVIEW

     Matches the authenticated mobile header breakpoint and keeps the

     page compact, readable and touch friendly without changing desktop.

     ================================================================ */

  @media(max-width:820px){

    .support-tickets-page{

      min-height:calc(100dvh - 72px);

      padding:

        16px

        16px

        calc(94px + env(safe-area-inset-bottom));

      overflow-x:hidden;

    }



    .st-shell{

      width:100%;

      min-width:0;

    }



    .st-head{

      display:flex;

      align-items:stretch;

      flex-direction:column;

      gap:14px;

      margin-bottom:14px;

    }



    .st-head > div:first-child{

      min-width:0;

    }



    .st-head .st-number{

      display:inline-flex;

      align-items:center;

      width:max-content;

      min-height:27px;

      padding:5px 10px;

      border:1px solid var(--st-olive-border);

      border-radius:999px;

      background:var(--st-olive-soft);

      font-size:.74rem;

      line-height:1;

    }



    .st-head h1{

      margin:8px 0 5px;

      font-size:clamp(1.85rem,7.2vw,2.3rem);

      line-height:1.02;

      letter-spacing:-.025em;

    }



    .st-head p{

      max-width:38rem;

      margin:0;

      font-size:.91rem;

      line-height:1.48;

    }



    .st-actions{

      width:100%;

      display:grid;

      grid-template-columns:repeat(2,minmax(0,1fr));

      gap:8px;

    }



    .st-actions .st-btn{

      width:100%;

      min-width:0;

      min-height:46px;

      padding:10px 11px;

      border-radius:12px;

      font-size:.84rem;

      line-height:1.15;

      text-align:center;

    }



    .st-role-banner{

      gap:6px;

      margin:0 0 12px;

      padding:9px 10px;

      border-radius:11px;

      font-size:.75rem;

      line-height:1.25;

    }



    .st-grid{

      gap:11px;

    }



    .st-ticket{

      min-width:0;

      padding:15px;

      border-radius:15px;

      box-shadow:0 7px 22px rgba(51,55,27,.055);

    }



    .st-ticket-top{

      min-width:0;

      display:grid;

      grid-template-columns:minmax(0,1fr) auto;

      align-items:start;

      gap:9px;

    }



    .st-ticket-top > div{

      min-width:0;

    }



    .st-ticket .st-number{

      display:block;

      overflow:hidden;

      font-size:.77rem;

      line-height:1.2;

      text-overflow:ellipsis;

      white-space:nowrap;

    }



    .st-ticket h2{

      margin:5px 0 2px;

      font-size:1.04rem;

      line-height:1.23;

      overflow-wrap:anywhere;

    }



    .st-chip{

      max-width:42vw;

      padding:5px 8px;

      font-size:.66rem;

      line-height:1.15;

      text-align:center;

      white-space:normal;

    }



    .st-meta{

      gap:6px;

      margin:10px 0;

      font-size:.72rem;

      line-height:1.25;

    }



    .st-meta span{

      min-width:0;

      max-width:100%;

      padding:5px 7px;

      overflow-wrap:anywhere;

    }



    .st-ticket p{

      margin:9px 0;

      font-size:.87rem;

      line-height:1.48;

      overflow-wrap:anywhere;

    }



    .st-desc{

      margin-top:8px !important;

      line-height:1.55 !important;

    }



    .st-updates{

      gap:7px;

      margin-top:12px;

      padding-top:11px;

    }



    .st-updates > strong{

      font-size:.87rem;

    }



    .st-update{

      padding:9px 10px;

      border-radius:9px;

      font-size:.81rem;

      line-height:1.42;

      overflow-wrap:anywhere;

    }



    .st-alert{

      margin-bottom:12px;

      padding:10px 12px;

      border-radius:10px;

      font-size:.85rem;

      line-height:1.4;

    }



    .st-empty{

      padding:32px 16px;

      border-radius:15px;

    }



    .st-empty h2{

      margin:0 0 8px;

      font-size:1.34rem;

    }



    .st-empty p{

      max-width:30rem;

      margin:0 auto 16px;

      font-size:.87rem;

      line-height:1.48;

    }



    .st-empty .st-btn{

      width:100%;

      min-height:46px;

    }

  }



  @media(max-width:520px){

    .st-actions{

      grid-template-columns:1fr;

      gap:7px;

    }



    .st-actions .st-btn{

      min-height:44px;

    }

  }



  @media(max-width:480px){

    .support-tickets-page{

      padding:

        12px

        12px

        calc(90px + env(safe-area-inset-bottom));

    }



    .st-head{

      gap:11px;

      margin-bottom:12px;

    }



    .st-head h1{

      font-size:clamp(1.72rem,8.8vw,2rem);

    }



    .st-head p{

      font-size:.85rem;

    }



    .st-role-banner{

      gap:5px;

      padding:8px 9px;

      font-size:.69rem;

    }



    .st-ticket{

      padding:13px;

      border-radius:14px;

    }



    .st-ticket-top{

      gap:8px;

    }



    .st-ticket h2{

      font-size:.98rem;

    }



    .st-chip{

      max-width:38vw;

      padding:4px 7px;

      font-size:.62rem;

    }



    .st-meta{

      gap:5px;

      margin:9px 0;

      font-size:.68rem;

    }



    .st-ticket p{

      font-size:.83rem;

    }



    .st-update{

      padding:8px 9px;

      font-size:.77rem;

    }



    .st-empty{

      padding:27px 13px;

    }

  }



  @media(max-width:350px){
    .support-tickets-page{
      --support-page-gutter:10px;
    }



    .st-ticket-top{

      grid-template-columns:1fr;

    }



    .st-chip{

      width:max-content;

      max-width:100%;

    }

  }

  /* ================================================================
     SUPPORT TICKETS — SAME HORIZONTAL GUTTER AS PUBLIC ORDER PAGE
     ================================================================ */
  @media(min-width:1700px){
    .support-tickets-page{
      --support-page-gutter:clamp(32px,2.5vw,96px);
    }
  }

  @media(max-width:1439px){
    .support-tickets-page{
      --support-page-gutter:clamp(12px,1.8vw,24px);
    }
  }

  @media(max-width:900px){
    .support-tickets-page{
      --support-page-gutter:clamp(10px,2vw,18px);
    }
  }

  @media(max-width:700px){
    .support-tickets-page{
      --support-page-gutter:10px;
    }
  }

  .support-tickets-page,
  .st-shell,
  .st-head,
  .st-role-banner,
  .st-grid,
  .st-ticket,
  .st-alert,
  .st-empty{
    min-width:0;
    max-width:100%;
    box-sizing:border-box;
  }

  .st-shell,
  .st-head,
  .st-role-banner,
  .st-grid,
  .st-alert,
  .st-empty{
    width:100%;
    margin-left:0;
    margin-right:0;
  }

`;function _u(e){return e===`seller`?`Seller Support`:e===`delivery`?`Delivery Support`:`Customer Support`}function vu(e){return e===`seller`?`seller`:e===`delivery`?`delivery person`:`customer`}function yu(e){return e===`seller`?`/seller/bookings`:e===`delivery`?`/delivery/batches`:`/orders`}function bu(e){return e===`seller`?`Go to Seller Bookings`:e===`delivery`?`Go to Delivery Batches`:`Raise New Issue`}function xu(){let e=V(),[t,n]=(0,x.useState)([]),[r,i]=(0,x.useState)(`user`),[a,o]=(0,x.useState)(!0),[s,c]=(0,x.useState)(``),l=(0,x.useCallback)(async()=>{o(!0),c(``);try{let t=await fetch(`/react/api/support/tickets`,{credentials:`include`,headers:{Accept:`application/json`}}),r=await t.json().catch(()=>({}));if(t.status===401){e(r.login_url||`/react/login`,{replace:!0});return}if(!t.ok||r.success!==!0)throw Error(r.message||`Unable to load support tickets.`);i(r.requester_role||`user`),n(r.tickets||[])}catch(e){c(e instanceof Error?e.message:`Unable to load support tickets.`)}finally{o(!1)}},[e]);(0,x.useEffect)(()=>{l()},[l]);let u=vu(r),d=_u(r),f=yu(r),p=(0,x.useMemo)(()=>t.filter(e=>![`resolved`,`closed`].includes(String(e.status||``).toLowerCase())).length,[t]);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:gu}),(0,W.jsx)(`main`,{className:`support-tickets-page`,children:(0,W.jsxs)(`div`,{className:`st-shell`,children:[(0,W.jsxs)(`section`,{className:`st-head`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`st-number`,children:`Help & Support`}),(0,W.jsx)(`h1`,{children:`My Tickets`}),(0,W.jsx)(`p`,{children:`Track your support requests and see updates from the complaint-management team.`})]}),(0,W.jsxs)(`div`,{className:`st-actions`,children:[(0,W.jsx)(U,{className:`st-btn`,to:f,children:bu(r)}),r===`user`?(0,W.jsx)(U,{className:`st-btn secondary`,to:`/contact-us`,children:`Contact Us`}):null]})]}),(0,W.jsxs)(`div`,{className:`st-role-banner`,children:[(0,W.jsx)(`span`,{children:d}),(0,W.jsx)(`span`,{children:`·`}),(0,W.jsxs)(`span`,{children:[p,` active`]}),(0,W.jsx)(`span`,{children:`·`}),(0,W.jsxs)(`span`,{children:[t.length,` total tickets`]})]}),s?(0,W.jsx)(`div`,{className:`st-alert`,role:`alert`,children:s}):null,a?(0,W.jsx)(`div`,{className:`st-empty`,children:`Loading your tickets…`}):t.length?(0,W.jsx)(`section`,{className:`st-grid`,children:t.map(e=>{let t=e.last_requester_contact||e.last_customer_contact;return(0,W.jsxs)(`article`,{className:`st-ticket`,children:[(0,W.jsxs)(`div`,{className:`st-ticket-top`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`st-number`,children:e.ticket_number}),(0,W.jsx)(`h2`,{children:e.subject})]}),(0,W.jsx)(`span`,{className:`st-chip`,children:e.status.replaceAll(`_`,` `)})]}),(0,W.jsxs)(`div`,{className:`st-meta`,children:[(0,W.jsx)(`span`,{children:e.context_type?e.context_type.replaceAll(`_`,` `):d}),e.order_number||e.order_id?(0,W.jsxs)(`span`,{children:[`Order `,e.order_number||e.order_id]}):null,e.batch_number?(0,W.jsxs)(`span`,{children:[`Batch `,e.batch_number]}):null,e.item_name?(0,W.jsxs)(`span`,{children:[`Item: `,e.item_name]}):null,(0,W.jsx)(`span`,{children:e.issue_type.replaceAll(`_`,` `)}),(0,W.jsxs)(`span`,{children:[`Priority: `,e.priority]})]}),e.order_customer_name&&r!==`user`?(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Related customer:`}),` `,e.order_customer_name]}):null,(0,W.jsx)(`p`,{className:`st-desc`,children:e.description}),t?(0,W.jsxs)(`p`,{children:[(0,W.jsxs)(`strong`,{children:[`Support contacted this `,u,`:`]}),` `,t.name||`Support employee`,` (`,t.employee_id||`Employee ID unavailable`,`)`]}):null,e.updates?.length?(0,W.jsxs)(`div`,{className:`st-updates`,children:[(0,W.jsx)(`strong`,{children:`Support updates`}),e.updates.map(e=>(0,W.jsxs)(`div`,{className:`st-update`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:e.agent?.name||`Support team`}),e.agent?.employee_id?` (${e.agent.employee_id})`:``,` `,`·`,` `,new Date(e.created_at).toLocaleString()]}),e.message?(0,W.jsx)(`div`,{children:e.message}):null]},e.id))]}):null]},e.id)})}):(0,W.jsxs)(`section`,{className:`st-empty`,children:[(0,W.jsx)(`h2`,{children:`No tickets yet`}),(0,W.jsxs)(`p`,{children:[`New `,d.toLowerCase(),` tickets should start from the related`,` `,r===`delivery`?`delivery batch/order`:r===`seller`?`seller booking/order`:`customer order`,` `,`so the complaint-management team receives the correct context.`]}),(0,W.jsx)(U,{className:`st-btn`,to:f,children:bu(r)})]})]})})]})}var Su=[[`item_fault`,`Item fault / defect`],[`delivery_issue`,`Delivery issue`],[`damaged_item`,`Damaged item`],[`missing_item`,`Missing item`],[`wrong_item`,`Wrong item`],[`quality_issue`,`Quality issue`],[`payment_issue`,`Payment issue`],[`other`,`Other issue`]],Cu=`
  @import url("https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");
  .raise-ticket-page,
  .raise-ticket-page *,
  .raise-ticket-page *::before,
  .raise-ticket-page *::after {
    box-sizing: border-box;
    font-family: "Nunito", Arial, Helvetica, sans-serif !important;
  }

  .raise-ticket-page {
    min-height: 70vh;
    width: 100%;
    padding: 28px clamp(10px, 2vw, 36px) 56px;
    background: #f7f7f2;
    color: #242815;
    font-family: "Nunito", Arial, Helvetica, sans-serif;
  }

  .rt-card {
    width: 100%;
    max-width: none;
    margin: 0;
    padding: clamp(22px, 2.4vw, 34px);
    background: #fff;
    border: 1px solid #d9ddcc;
    border-radius: 22px;
    box-shadow: 0 16px 42px rgba(51, 55, 27, 0.08);
  }

  .rt-head {
    display: flex;
    justify-content: space-between;
    gap: 18px;
    align-items: flex-start;
    margin-bottom: 20px;
  }

  .rt-head > div {
    min-width: 0;
    flex: 1;
  }

  .rt-head span {
    display: inline-block;
    color: #33371b;
    font-size: 0.82rem;
    font-weight: 800;
  }

  .rt-head h1 {
    margin: 5px 0 8px;
    color: #242815;
    line-height: 1.08;
  }

  .rt-head p {
    margin: 0;
    color: #626856;
    line-height: 1.5;
  }

  .rt-head > div:first-child {
    max-width: 760px;
  }

  .rt-form {
    width: 100%;
  }

  .rt-context {
    margin-bottom: 18px;
    padding: 13px 15px;
    border: 1px solid #d9ddcc;
    border-radius: 12px;
    background: #eef0e6;
    overflow-wrap: anywhere;
  }

  .rt-form {
    display: grid;
    gap: 14px;
  }

  .rt-field {
    display: grid;
    gap: 7px;
  }

  .rt-field label {
    color: #33371b;
    font-weight: 850;
  }

  .rt-field input,
  .rt-field select,
  .rt-field textarea {
    width: 100%;
    min-width: 0;
    padding: 12px;
    border: 1px solid #d9ddcc;
    border-radius: 11px;
    background: #fff;
    color: #242815;
    font: inherit;
    outline: none;
  }

  .rt-field input:focus,
  .rt-field select:focus,
  .rt-field textarea:focus {
    border-color: #33371b;
    box-shadow: 0 0 0 3px rgba(51, 55, 27, 0.12);
  }

  .rt-field textarea {
    min-height: 170px;
    resize: vertical;
  }

  .rt-actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .rt-btn {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 10px 15px;
    border: 1px solid #33371b;
    border-radius: 11px;
    background: #33371b;
    color: #fff;
    font: inherit;
    font-weight: 850;
    text-decoration: none;
    cursor: pointer;
  }

  .rt-btn.secondary {
    background: #fff;
    color: #33371b;
  }

  .rt-btn:disabled {
    cursor: wait;
    opacity: 0.6;
  }

  .rt-alert {
    padding: 11px 13px;
    border-radius: 10px;
    background: #fff0ef;
    color: #9b281d;
  }

  .rt-success {
    padding: 18px;
    border-radius: 14px;
    background: #eef0e6;
    color: #33371b;
  }


  @media (min-width: 1100px) {
    .rt-card {
      padding-left: clamp(28px, 2.2vw, 42px);
      padding-right: clamp(28px, 2.2vw, 42px);
    }

    .rt-context,
    .rt-form,
    .rt-success {
      width: 100%;
    }
  }

  /* Match the responsive horizontal gutter used by the site header */
  @media (min-width: 1700px) {
    .raise-ticket-page {
      padding-left: clamp(32px, 2.5vw, 96px);
      padding-right: clamp(32px, 2.5vw, 96px);
    }
  }

  @media (max-width: 1439px) {
    .raise-ticket-page {
      padding-left: clamp(12px, 1.8vw, 24px);
      padding-right: clamp(12px, 1.8vw, 24px);
    }
  }

  @media (max-width: 900px) {
    .raise-ticket-page {
      padding-top: 22px;
      padding-left: clamp(10px, 2vw, 18px);
      padding-right: clamp(10px, 2vw, 18px);
      padding-bottom: 48px;
    }

    .rt-card {
      padding: 22px;
      border-radius: 19px;
    }
  }

  @media (max-width: 640px) {
    .raise-ticket-page {
      padding:
        14px
        clamp(8px, 3vw, 12px)
        calc(94px + env(safe-area-inset-bottom));
    }

    .rt-card {
      padding: 17px;
      border-radius: 17px;
    }

    .rt-head {
      flex-direction: column;
      gap: 14px;
      margin-bottom: 16px;
    }

    .rt-head .rt-btn {
      width: 100%;
    }

    .rt-context {
      margin-bottom: 16px;
      padding: 12px 13px;
    }

    .rt-field input,
    .rt-field select,
    .rt-field textarea {
      min-height: 48px;
      padding: 11px 12px;
      font-size: 16px;
    }

    .rt-field textarea {
      min-height: 145px;
    }

    .rt-actions {
      display: grid;
      grid-template-columns: 1fr;
      gap: 9px;
    }

    .rt-actions > * {
      width: 100%;
    }

    .rt-btn {
      min-height: 48px;
    }
  }

  @media (max-width: 480px) {
    .raise-ticket-page {
      padding:
        10px
        clamp(7px, 2.6vw, 10px)
        calc(92px + env(safe-area-inset-bottom));
    }

    .rt-card {
      padding: 14px;
      border-radius: 15px;
    }

    .rt-head {
      gap: 12px;
      margin-bottom: 14px;
    }

    .rt-head h1 {
      font-size: 1.75rem;
    }

    .rt-head p {
      font-size: 0.88rem;
    }

    .rt-context {
      padding: 11px 12px;
    }

    .rt-field textarea {
      min-height: 132px;
    }
  }

  @media (max-width: 340px) {
    .raise-ticket-page {
      padding-left: 7px;
      padding-right: 7px;
    }

    .rt-card {
      padding: 12px;
    }
  }
`;function wu(){let[e]=Fn(),t=V(),n=e.get(`orderId`)||``,r=e.get(`orderNumber`)||n,i=e.get(`itemId`)||``,a=e.get(`itemName`)||``,o=e.get(`issueType`)||(i?`item_fault`:`delivery_issue`),[s,c]=(0,x.useState)(``),[l,u]=(0,x.useState)(o),[d,f]=(0,x.useState)(a?`Issue with ${a}`:`Issue with order ${r}`),[p,m]=(0,x.useState)(``),[h,g]=(0,x.useState)(`normal`),[_,v]=(0,x.useState)(!1),[y,b]=(0,x.useState)(``),[S,C]=(0,x.useState)(``);(0,x.useEffect)(()=>{n||t(`/orders`,{replace:!0})},[t,n]),(0,x.useEffect)(()=>{fetch(`/react/api/support/session`,{credentials:`include`,headers:{Accept:`application/json`}}).then(e=>e.json()).then(e=>{e.authenticated?c(e.csrf_token||``):t(`/react/login`,{replace:!0})}).catch(()=>b(`Unable to initialise support. Refresh and try again.`))},[t]);let w=(0,x.useMemo)(()=>a?`Order ${r} · ${a}`:`Order ${r}`,[a,r]);return n?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:Cu}),(0,W.jsx)(`main`,{className:`raise-ticket-page`,children:(0,W.jsxs)(`section`,{className:`rt-card`,children:[(0,W.jsxs)(`div`,{className:`rt-head`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{children:`Order-linked support`}),(0,W.jsx)(`h1`,{children:`Raise an Issue`}),(0,W.jsx)(`p`,{children:`Complaints are linked to your purchased order so the support team can investigate the correct item and delivery.`})]}),(0,W.jsx)(U,{className:`rt-btn secondary`,to:`/orders`,children:`Back to Orders`})]}),(0,W.jsxs)(`div`,{className:`rt-context`,children:[(0,W.jsx)(`strong`,{children:w}),(0,W.jsx)(`br`,{}),(0,W.jsxs)(`small`,{children:[`Order ID: `,n]})]}),S?(0,W.jsxs)(`div`,{className:`rt-success`,children:[(0,W.jsx)(`h2`,{children:S}),(0,W.jsx)(`p`,{children:`Your complaint has been submitted. You can track it and see support updates from the employee who contacts you.`}),(0,W.jsxs)(`div`,{className:`rt-actions`,children:[(0,W.jsx)(U,{className:`rt-btn`,to:`/support/tickets`,children:`View My Tickets`}),(0,W.jsx)(U,{className:`rt-btn secondary`,to:`/orders`,children:`Back to Orders`})]})]}):(0,W.jsxs)(`form`,{className:`rt-form`,onSubmit:async e=>{if(e.preventDefault(),!_){v(!0),b(``);try{let e=await fetch(`/react/api/support/tickets`,{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-CSRF-Token":s},body:JSON.stringify({csrf_token:s,order_id:n,item_id:i,issue_type:l,subject:d,description:p,priority:h})}),t=await e.json().catch(()=>({}));if(!e.ok||t.success!==!0)throw Error(t.message||`Unable to raise the ticket.`);C(t.ticket?.ticket_number||`Ticket created`),c(t.csrf_token||s)}catch(e){b(e instanceof Error?e.message:`Unable to raise the ticket.`)}finally{v(!1)}}},children:[(0,W.jsxs)(`div`,{className:`rt-field`,children:[(0,W.jsx)(`label`,{children:`Issue type`}),(0,W.jsx)(`select`,{value:l,onChange:e=>u(e.target.value),children:Su.map(([e,t])=>(0,W.jsx)(`option`,{value:e,children:t},e))})]}),(0,W.jsxs)(`div`,{className:`rt-field`,children:[(0,W.jsx)(`label`,{children:`Subject`}),(0,W.jsx)(`input`,{required:!0,value:d,onChange:e=>f(e.target.value)})]}),(0,W.jsxs)(`div`,{className:`rt-field`,children:[(0,W.jsx)(`label`,{children:`Priority`}),(0,W.jsxs)(`select`,{value:h,onChange:e=>g(e.target.value),children:[(0,W.jsx)(`option`,{value:`low`,children:`Low`}),(0,W.jsx)(`option`,{value:`normal`,children:`Normal`}),(0,W.jsx)(`option`,{value:`high`,children:`High`}),(0,W.jsx)(`option`,{value:`urgent`,children:`Urgent`})]})]}),(0,W.jsxs)(`div`,{className:`rt-field`,children:[(0,W.jsx)(`label`,{children:`Describe the problem`}),(0,W.jsx)(`textarea`,{required:!0,minLength:10,value:p,onChange:e=>m(e.target.value),placeholder:`Tell us what happened, the item condition, delivery problem, missing quantity, or any other useful details.`})]}),y?(0,W.jsx)(`div`,{className:`rt-alert`,role:`alert`,children:y}):null,(0,W.jsxs)(`div`,{className:`rt-actions`,children:[(0,W.jsx)(`button`,{className:`rt-btn`,disabled:_||!s,type:`submit`,children:_?`Submitting…`:`Raise Complaint`}),(0,W.jsx)(U,{className:`rt-btn secondary`,to:`/support/tickets`,children:`My Tickets`})]})]})]})})]}):null}var Tu=()=>(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:`
        .privacy-page,
        .privacy-page * {
          box-sizing: border-box;
        }

        .privacy-page {
          width: 100%;
          min-height: 100vh;
          overflow: hidden;
          background: #f7f7f2;
          color: #242815;
          font-family: "Manrope", sans-serif;
        }

        .privacy-hero {
          position: relative;
          width: 100%;
          padding: 120px 0 90px;
          overflow: hidden;

          background:
            radial-gradient(
              circle at 10% 10%,
              rgba(113, 129, 65, 0.10),
              transparent 28%
            ),
            radial-gradient(
              circle at 90% 85%,
              rgba(113, 129, 65, 0.08),
              transparent 30%
            ),
            #f7f7f2;

          border-bottom: 1px solid #dfe5d9;
        }

      

        .privacy-hero::after {
          content: "";
          position: absolute;

          width: 240px;
          height: 240px;

          bottom: -160px;
          left: 5%;

          border-radius: 50%;

          background: rgba(238, 242, 233, 0.8);

          pointer-events: none;
        }

        .privacy-container,
        .privacy-content-container {
          width: 100%;
          max-width: 1800px;
          margin: 0 auto;
        }

        .privacy-hero-content {
          position: relative;
          z-index: 2;

          width: 100%;
          max-width: 900px;

          margin: 0 auto;

          text-align: center;
        }

        .privacy-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;

          margin-bottom: 22px;
          padding: 9px 16px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 11px;
          font-weight: 800;

          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .privacy-badge-icon {
          width: 15px;
          height: 15px;
        }

        .privacy-title {
          margin: 0;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(46px, 5.5vw, 72px);
          font-weight: 800;

          line-height: 0.98;
          letter-spacing: -1.5px;
        }

        .privacy-title span {
          color: #718141;
        }

        .privacy-hero-description {
          max-width: 760px;

          margin: 24px auto 0;

          color: #626856;

          font-size: 16px;
          line-height: 1.8;
        }

        .privacy-content {
          width: 100%;
          padding: 90px 0 110px;

          background: #f7f7f2;
        }

        .privacy-section-heading {
          width: 100%;
          max-width: 820px;

          margin: 0 auto 55px;

          text-align: center;
        }

        .privacy-section-label {
          display: inline-flex;
          align-items: center;

          margin-bottom: 18px;
          padding: 8px 15px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 10px;
          font-weight: 800;

          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .privacy-section-heading h2 {
          margin: 0 0 16px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(38px, 4vw, 56px);
          font-weight: 800;

          line-height: 1.02;
          letter-spacing: -1px;
        }

        .privacy-section-heading p {
          max-width: 650px;

          margin: 0 auto;

          color: #626856;

          font-size: 16px;
          line-height: 1.8;
        }

        .privacy-grid {
          display: grid;

          grid-template-columns: repeat(3, minmax(0, 1fr));

          gap: 24px;

          margin-bottom: 100px;
        }

        .privacy-card {
          position: relative;

          min-width: 0;

          padding: 32px;

          background: #ffffff;

          border: 1px solid #dce4d8;
          border-radius: 24px;

          box-shadow:
            0 10px 30px rgba(38, 56, 36, 0.05);

          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .privacy-card:hover {
          transform: translateY(-6px);

          border-color: #aab89d;

          box-shadow:
            0 18px 40px rgba(38, 56, 36, 0.09);
        }

        .privacy-card-icon {
          width: 58px;
          height: 58px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-bottom: 22px;

          border: 1px solid #d5dfcf;
          border-radius: 17px;

          background: #eef2e9;
          color: #596443;
        }

        .privacy-card-icon svg {
          width: 25px;
          height: 25px;
        }

        .privacy-card h3 {
          margin: 0 0 12px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: 27px;
          font-weight: 800;

          line-height: 1.1;
        }

        .privacy-card p {
          margin: 0 0 20px;

          color: #626856;

          font-size: 14px;
          line-height: 1.75;
        }

        .privacy-card ul {
          margin: 0;
          padding: 0;

          list-style: none;

          display: flex;
          flex-direction: column;

          gap: 10px;
        }

        .privacy-card li {
          position: relative;

          padding-left: 20px;

          color: #68705f;

          font-size: 13px;
          line-height: 1.5;
        }

        .privacy-card li::before {
          content: "";

          position: absolute;

          width: 6px;
          height: 6px;

          left: 0;
          top: 7px;

          border-radius: 50%;

          background: #718141;
        }

        .privacy-feature-section {
          margin-bottom: 100px;
        }

        .privacy-feature {
          display: grid;

          grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);

          gap: clamp(40px, 6vw, 100px);

          align-items: center;

          padding: clamp(30px, 4vw, 60px);

          background: #ffffff;

          border: 1px solid #dce4d8;
          border-radius: 28px;

          box-shadow:
            0 12px 35px rgba(38, 56, 36, 0.05);
        }

        .privacy-feature-content {
          min-width: 0;
        }

        .privacy-label {
          display: inline-flex;
          align-items: center;

          margin-bottom: 18px;
          padding: 8px 14px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 10px;
          font-weight: 800;

          letter-spacing: 0.13em;
          text-transform: uppercase;
        }

        .privacy-feature-content h2 {
          margin: 0 0 18px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(38px, 4vw, 54px);
          font-weight: 800;

          line-height: 1.02;
          letter-spacing: -1px;
        }

        .privacy-feature-content > p {
          max-width: 650px;

          margin: 0 0 30px;

          color: #626856;

          font-size: 15px;
          line-height: 1.8;
        }

        .privacy-points {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .privacy-point {
          display: flex;
          align-items: flex-start;

          gap: 15px;

          padding: 18px;

          background: #f7f7f2;

          border: 1px solid #e0e6dc;
          border-radius: 17px;

          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            background 0.3s ease;
        }

        .privacy-point:hover {
          transform: translateX(5px);

          border-color: #b7c3ad;

          background: #eef2e9;
        }

        .privacy-point-icon {
          width: 42px;
          height: 42px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 13px;

          background: #33371b;
          color: #ffffff;
        }

        .privacy-point-icon svg {
          width: 19px;
          height: 19px;
        }

        .privacy-point h4 {
          margin: 0 0 5px;

          color: #242815;

          font-size: 14px;
          font-weight: 800;
        }

        .privacy-point p {
          margin: 0;

          color: #68705f;

          font-size: 13px;
          line-height: 1.65;
        }

        .privacy-feature-image {
          min-height: 400px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 22px;

          background:
            radial-gradient(
              circle at center,
              #ffffff 0%,
              #eef2e9 70%
            );

          border: 1px solid #dce4d8;

          overflow: hidden;
        }

        .privacy-feature-image-inner {
          width: 210px;
          height: 210px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #33371b;
          color: #ffffff;

          box-shadow:
            0 25px 60px rgba(51, 55, 27, 0.18),
            0 0 0 18px rgba(113, 129, 65, 0.08);
        }

        .privacy-feature-image-inner svg {
          width: 85px;
          height: 85px;
          stroke-width: 1.4;
        }

        .privacy-share-section {
          display: grid;

          grid-template-columns: repeat(2, minmax(0, 1fr));

          gap: 24px;
        }

        .privacy-share-card {
          min-width: 0;

          padding: 34px;

          background: #ffffff;

          border: 1px solid #dce4d8;
          border-radius: 24px;

          box-shadow:
            0 10px 30px rgba(38, 56, 36, 0.05);

          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .privacy-share-card:hover {
          transform: translateY(-6px);

          border-color: #aab89d;

          box-shadow:
            0 18px 40px rgba(38, 56, 36, 0.09);
        }

        .privacy-share-icon {
          width: 58px;
          height: 58px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-bottom: 22px;

          border: 1px solid #d5dfcf;
          border-radius: 17px;

          background: #eef2e9;
          color: #596443;
        }

        .privacy-share-icon svg {
          width: 25px;
          height: 25px;
        }

        .privacy-share-card h3 {
          margin: 0 0 12px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: 30px;
          font-weight: 800;

          line-height: 1.05;
        }

        .privacy-share-card p {
          margin: 0 0 20px;

          color: #626856;

          font-size: 14px;
          line-height: 1.75;
        }

        .privacy-share-card ul {
          margin: 0;
          padding: 0;

          list-style: none;

          display: flex;
          flex-direction: column;

          gap: 10px;
        }

        .privacy-share-card li {
          position: relative;

          padding-left: 20px;

          color: #68705f;

          font-size: 13px;
        }

        .privacy-share-card li::before {
          content: "";

          position: absolute;

          width: 6px;
          height: 6px;

          left: 0;
          top: 6px;

          border-radius: 50%;

          background: #718141;
        }

        .privacy-footer-note {
          margin-top: 60px;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 10px;

          color: #87947b;

          font-size: 11px;
          font-weight: 700;

          letter-spacing: 0.08em;

          text-transform: uppercase;

          text-align: center;
        }

        .privacy-footer-note svg {
          width: 15px;
          height: 15px;
        }

        @media (max-width: 1100px) {
          .privacy-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .privacy-feature {
            grid-template-columns: 1fr;
          }

          .privacy-feature-image {
            min-height: 320px;
            order: -1;
          }

          .privacy-share-section {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .privacy-hero {
            padding: 95px 0 65px;
          }

          .privacy-container,
          .privacy-content-container {
            padding-left: 20px;
            padding-right: 20px;
          }

          .privacy-title {
            font-size: clamp(40px, 11vw, 56px);
            letter-spacing: -1px;
          }

          .privacy-hero-description {
            font-size: 14px;
            line-height: 1.7;
          }

          .privacy-content {
            padding: 65px 0 80px;
          }

          .privacy-section-heading {
            margin-bottom: 38px;
            text-align: left;
          }

          .privacy-section-heading h2 {
            font-size: clamp(34px, 9vw, 45px);
          }

          .privacy-section-heading p {
            margin: 0;
            font-size: 14px;
          }

          .privacy-grid {
            grid-template-columns: 1fr;
            gap: 18px;

            margin-bottom: 70px;
          }

          .privacy-card {
            padding: 25px;
            border-radius: 21px;
          }

          .privacy-feature-section {
            margin-bottom: 70px;
          }

          .privacy-feature {
            padding: 24px;
            border-radius: 22px;
            gap: 28px;
          }

          .privacy-feature-image {
            min-height: 260px;
            border-radius: 18px;
          }

          .privacy-feature-image-inner {
            width: 160px;
            height: 160px;
          }

          .privacy-feature-image-inner svg {
            width: 65px;
            height: 65px;
          }

          .privacy-feature-content h2 {
            font-size: clamp(35px, 9vw, 46px);
          }

          .privacy-share-section {
            gap: 18px;
          }

          .privacy-share-card {
            padding: 25px;
            border-radius: 21px;
          }

          .privacy-footer-note {
            margin-top: 45px;
          }
        }

        @media (max-width: 480px) {
          .privacy-hero {
            padding: 85px 0 55px;
          }

          .privacy-badge {
            padding: 8px 13px;
            font-size: 9px;
          }

          .privacy-title {
            font-size: 39px;
          }

          .privacy-content {
            padding: 55px 0 65px;
          }

          .privacy-card,
          .privacy-share-card {
            padding: 22px;
          }

          .privacy-card-icon,
          .privacy-share-icon {
            width: 52px;
            height: 52px;

            margin-bottom: 18px;
          }

          .privacy-card h3 {
            font-size: 25px;
          }

          .privacy-share-card h3 {
            font-size: 27px;
          }

          .privacy-point {
            padding: 15px;
          }

          .privacy-point-icon {
            width: 38px;
            height: 38px;
          }

          .privacy-point h4 {
            font-size: 13px;
          }

          .privacy-point p {
            font-size: 12px;
          }

          .privacy-feature-image {
            min-height: 220px;
          }

          .privacy-feature-image-inner {
            width: 135px;
            height: 135px;
          }

          .privacy-feature-image-inner svg {
            width: 55px;
            height: 55px;
          }
        }
      `}),(0,W.jsxs)(`div`,{className:`privacy-page`,children:[(0,W.jsx)(`section`,{className:`privacy-hero`,children:(0,W.jsx)(`div`,{className:`privacy-container`,children:(0,W.jsxs)(`div`,{className:`privacy-hero-content`,children:[(0,W.jsxs)(`div`,{className:`privacy-badge`,children:[(0,W.jsx)(Pr,{className:`privacy-badge-icon`}),`Your Privacy Matters`]}),(0,W.jsxs)(`h1`,{className:`privacy-title`,children:[`Privacy `,(0,W.jsx)(`span`,{children:`Policy`})]}),(0,W.jsx)(`p`,{className:`privacy-hero-description`,children:`At Fruveto, we believe your privacy is just as important as delivering fresh and healthy products. We are committed to protecting your personal information and providing a safe, transparent and secure experience.`})]})})}),(0,W.jsx)(`section`,{className:`privacy-content`,children:(0,W.jsxs)(`div`,{className:`privacy-content-container`,children:[(0,W.jsxs)(`div`,{className:`privacy-section-heading`,children:[(0,W.jsx)(`span`,{className:`privacy-section-label`,children:`Information & Privacy`}),(0,W.jsx)(`h2`,{children:`How We Collect & Use Your Information`}),(0,W.jsx)(`p`,{children:`We collect only the information required to provide you with a secure, seamless and personalized Fruveto experience.`})]}),(0,W.jsxs)(`div`,{className:`privacy-grid`,children:[(0,W.jsxs)(`div`,{className:`privacy-card`,children:[(0,W.jsx)(`div`,{className:`privacy-card-icon`,children:(0,W.jsx)(Hr,{})}),(0,W.jsx)(`h3`,{children:`Information We Collect`}),(0,W.jsx)(`p`,{children:`We collect basic information when you create an account, place an order or contact our support team.`}),(0,W.jsxs)(`ul`,{children:[(0,W.jsx)(`li`,{children:`Name & Contact Details`}),(0,W.jsx)(`li`,{children:`Delivery Address`}),(0,W.jsx)(`li`,{children:`Order History`}),(0,W.jsx)(`li`,{children:`Payment Information`}),(0,W.jsx)(`li`,{children:`Account Preferences`})]})]}),(0,W.jsxs)(`div`,{className:`privacy-card`,children:[(0,W.jsx)(`div`,{className:`privacy-card-icon`,children:(0,W.jsx)(Gr,{})}),(0,W.jsx)(`h3`,{children:`How We Use Your Information`}),(0,W.jsx)(`p`,{children:`Your information helps us process orders, manage deliveries, improve support and create a better shopping experience.`}),(0,W.jsxs)(`ul`,{children:[(0,W.jsx)(`li`,{children:`Order Processing`}),(0,W.jsx)(`li`,{children:`Delivery Management`}),(0,W.jsx)(`li`,{children:`Customer Support`}),(0,W.jsx)(`li`,{children:`Personalized Experience`}),(0,W.jsx)(`li`,{children:`Fraud Prevention`})]})]}),(0,W.jsxs)(`div`,{className:`privacy-card`,children:[(0,W.jsx)(`div`,{className:`privacy-card-icon`,children:(0,W.jsx)(_r,{})}),(0,W.jsx)(`h3`,{children:`Cookies & Analytics`}),(0,W.jsx)(`p`,{children:`Cookies help improve website performance, remember preferences and help us understand how customers use Fruveto.`}),(0,W.jsxs)(`ul`,{children:[(0,W.jsx)(`li`,{children:`Remember Preferences`}),(0,W.jsx)(`li`,{children:`Shopping Experience`}),(0,W.jsx)(`li`,{children:`Website Analytics`}),(0,W.jsx)(`li`,{children:`Performance Monitoring`}),(0,W.jsx)(`li`,{children:`Website Improvements`})]})]})]}),(0,W.jsx)(`section`,{className:`privacy-feature-section`,children:(0,W.jsxs)(`div`,{className:`privacy-feature`,children:[(0,W.jsxs)(`div`,{className:`privacy-feature-content`,children:[(0,W.jsxs)(`span`,{className:`privacy-label`,children:[(0,W.jsx)(Pr,{size:14,style:{marginRight:7}}),`Security First`]}),(0,W.jsx)(`h2`,{children:`Keeping Your Information Safe`}),(0,W.jsx)(`p`,{children:`Protecting your personal information is a priority. We follow modern security practices to help keep your account and information protected.`}),(0,W.jsxs)(`div`,{className:`privacy-points`,children:[(0,W.jsxs)(`div`,{className:`privacy-point`,children:[(0,W.jsx)(`div`,{className:`privacy-point-icon`,children:(0,W.jsx)(Cr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Secure Authentication`}),(0,W.jsx)(`p`,{children:`Protected login and secure communication for your Fruveto account.`})]})]}),(0,W.jsxs)(`div`,{className:`privacy-point`,children:[(0,W.jsx)(`div`,{className:`privacy-point-icon`,children:(0,W.jsx)(vr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Safe Payments`}),(0,W.jsx)(`p`,{children:`Payments are handled through trusted and secure payment providers.`})]})]}),(0,W.jsxs)(`div`,{className:`privacy-point`,children:[(0,W.jsx)(`div`,{className:`privacy-point-icon`,children:(0,W.jsx)(ar,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Continuous Monitoring`}),(0,W.jsx)(`p`,{children:`We monitor our systems to identify and respond to suspicious activity.`})]})]})]})]}),(0,W.jsx)(`div`,{className:`privacy-feature-image`,children:(0,W.jsx)(`div`,{className:`privacy-feature-image-inner`,children:(0,W.jsx)(Pr,{})})})]})}),(0,W.jsxs)(`section`,{className:`privacy-share-section`,children:[(0,W.jsxs)(`div`,{className:`privacy-share-card`,children:[(0,W.jsx)(`div`,{className:`privacy-share-icon`,children:(0,W.jsx)(Ur,{})}),(0,W.jsx)(`h3`,{children:`When We Share Information`}),(0,W.jsx)(`p`,{children:`We do not sell your personal information. Information is shared only when necessary to provide our services or meet legal requirements.`}),(0,W.jsxs)(`ul`,{children:[(0,W.jsx)(`li`,{children:`Delivery Partners`}),(0,W.jsx)(`li`,{children:`Payment Gateway Providers`}),(0,W.jsx)(`li`,{children:`Cloud Services`}),(0,W.jsx)(`li`,{children:`Customer Support`}),(0,W.jsx)(`li`,{children:`Legal Compliance`})]})]}),(0,W.jsxs)(`div`,{className:`privacy-share-card`,children:[(0,W.jsx)(`div`,{className:`privacy-share-icon`,children:(0,W.jsx)(Vr,{})}),(0,W.jsx)(`h3`,{children:`Your Privacy Rights`}),(0,W.jsx)(`p`,{children:`You may request access to your information, update your details or request account deletion, subject to applicable requirements.`}),(0,W.jsxs)(`ul`,{children:[(0,W.jsx)(`li`,{children:`Access Your Data`}),(0,W.jsx)(`li`,{children:`Update Information`}),(0,W.jsx)(`li`,{children:`Delete Account`}),(0,W.jsx)(`li`,{children:`Withdraw Consent`}),(0,W.jsx)(`li`,{children:`Export Personal Data`})]})]})]}),(0,W.jsxs)(`div`,{className:`privacy-footer-note`,children:[(0,W.jsx)(Pr,{}),`Your information deserves to stay protected`,(0,W.jsx)(or,{})]})]})})]})]}),Eu=()=>(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:`
        .terms-page,
        .terms-page * {
          box-sizing: border-box;
        }

        .terms-page {
          width: 100%;
          min-height: 100vh;
          overflow: hidden;
          background: #f7f7f2;
          color: #242815;
          font-family: "Manrope", sans-serif;
        }

        .terms-hero {
          position: relative;
          width: 100%;
          padding: 120px 0 90px;
          overflow: hidden;

          background:
            radial-gradient(
              circle at 10% 15%,
              rgba(113, 129, 65, 0.11),
              transparent 28%
            ),
            radial-gradient(
              circle at 90% 80%,
              rgba(113, 129, 65, 0.08),
              transparent 30%
            ),
            #f7f7f2;

          border-bottom: 1px solid #dfe5d9;
        }

        .terms-hero::after {
          content: "";

          position: absolute;

          width: 250px;
          height: 250px;

          left: 4%;
          bottom: -170px;

          border-radius: 50%;

          background: rgba(238, 242, 233, 0.8);

          pointer-events: none;
        }

        .terms-container,
        .terms-content-container {
          width: 100%;
          max-width: 1800px;

          margin: 0 auto;
        }

        .terms-hero-content {
          position: relative;
          z-index: 2;

          width: 100%;
          max-width: 900px;

          margin: 0 auto;

          text-align: center;
        }

        .terms-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;

          margin-bottom: 22px;
          padding: 9px 16px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 11px;
          font-weight: 800;

          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .terms-badge-icon {
          width: 15px;
          height: 15px;
        }

        .terms-title {
          margin: 0;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(46px, 5.5vw, 72px);
          font-weight: 800;

          line-height: 0.98;
          letter-spacing: -1.5px;
        }

        .terms-title span {
          color: #718141;
        }

        .terms-description {
          max-width: 760px;

          margin: 24px auto 0;

          color: #626856;

          font-size: 16px;
          line-height: 1.8;
        }

        .terms-content {
          width: 100%;
          padding: 90px 0 110px;

          background: #f7f7f2;
        }

        .terms-section-heading {
          width: 100%;
          max-width: 820px;

          margin: 0 auto 55px;

          text-align: center;
        }

        .terms-section-heading span {
          display: inline-flex;
          align-items: center;

          margin-bottom: 18px;
          padding: 8px 15px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 10px;
          font-weight: 800;

          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .terms-section-heading h2 {
          margin: 0 0 16px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(38px, 4vw, 56px);
          font-weight: 800;

          line-height: 1.02;
          letter-spacing: -1px;
        }

        .terms-section-heading p {
          max-width: 650px;

          margin: 0 auto;

          color: #626856;

          font-size: 16px;
          line-height: 1.8;
        }

        .terms-grid {
          display: grid;

          grid-template-columns: repeat(3, minmax(0, 1fr));

          gap: 24px;

          margin-bottom: 100px;
        }

        .terms-card,
        .terms-share-card {
          min-width: 0;

          padding: 32px;

          background: #ffffff;

          border: 1px solid #dce4d8;
          border-radius: 24px;

          box-shadow:
            0 10px 30px rgba(38, 56, 36, 0.05);

          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .terms-card:hover,
        .terms-share-card:hover {
          transform: translateY(-6px);

          border-color: #aab89d;

          box-shadow:
            0 18px 40px rgba(38, 56, 36, 0.09);
        }

        .terms-card-icon,
        .terms-share-icon {
          width: 58px;
          height: 58px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-bottom: 22px;

          border: 1px solid #d5dfcf;
          border-radius: 17px;

          background: #eef2e9;
          color: #596443;
        }

        .terms-card-icon svg,
        .terms-share-icon svg {
          width: 25px;
          height: 25px;
        }

        .terms-card h3,
        .terms-share-card h3 {
          margin: 0 0 12px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: 28px;
          font-weight: 800;

          line-height: 1.08;
        }

        .terms-card p,
        .terms-share-card p {
          margin: 0;

          color: #626856;

          font-size: 14px;
          line-height: 1.8;
        }

        .terms-feature-section {
          margin-bottom: 100px;
        }

        .terms-feature {
          display: grid;

          grid-template-columns:
            minmax(0, 1.15fr)
            minmax(320px, 0.85fr);

          gap: clamp(40px, 6vw, 100px);

          align-items: center;

          padding: clamp(30px, 4vw, 60px);

          background: #ffffff;

          border: 1px solid #dce4d8;
          border-radius: 28px;

          box-shadow:
            0 12px 35px rgba(38, 56, 36, 0.05);
        }

        .terms-feature-content {
          min-width: 0;
        }

        .terms-label {
          display: inline-flex;
          align-items: center;
          gap: 7px;

          margin-bottom: 18px;
          padding: 8px 14px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 10px;
          font-weight: 800;

          letter-spacing: 0.13em;
          text-transform: uppercase;
        }

        .terms-feature h2 {
          margin: 0 0 18px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(38px, 4vw, 54px);
          font-weight: 800;

          line-height: 1.02;
          letter-spacing: -1px;
        }

        .terms-feature > .terms-feature-content > p {
          max-width: 650px;

          margin: 0 0 30px;

          color: #626856;

          font-size: 15px;
          line-height: 1.8;
        }

        .terms-points {
          display: flex;
          flex-direction: column;

          gap: 13px;
        }

        .terms-point {
          display: flex;
          align-items: flex-start;

          gap: 15px;

          padding: 17px;

          background: #f7f7f2;

          border: 1px solid #e0e6dc;
          border-radius: 17px;

          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            background 0.3s ease;
        }

        .terms-point:hover {
          transform: translateX(5px);

          border-color: #b7c3ad;

          background: #eef2e9;
        }

        .terms-point-icon {
          width: 42px;
          height: 42px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 13px;

          background: #33371b;
          color: #ffffff;
        }

        .terms-point-icon svg {
          width: 19px;
          height: 19px;
        }

        .terms-point h4 {
          margin: 0 0 5px;

          color: #242815;

          font-size: 14px;
          font-weight: 800;
        }

        .terms-point p {
          margin: 0;

          color: #68705f;

          font-size: 13px;
          line-height: 1.65;
        }

        .terms-feature-visual {
          min-height: 400px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: 1px solid #dce4d8;
          border-radius: 22px;

          background:
            radial-gradient(
              circle at center,
              #ffffff 0%,
              #eef2e9 70%
            );

          overflow: hidden;
        }

        .terms-feature-icon {
          width: 210px;
          height: 210px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #33371b;
          color: #ffffff;

          box-shadow:
            0 25px 60px rgba(51, 55, 27, 0.18),
            0 0 0 18px rgba(113, 129, 65, 0.08);
        }

        .terms-feature-icon svg {
          width: 85px;
          height: 85px;

          stroke-width: 1.4;
        }

        .terms-share-section {
          display: grid;

          grid-template-columns: repeat(2, minmax(0, 1fr));

          gap: 24px;
        }

        .terms-share-card {
          padding: 34px;
        }

        .terms-footer-note {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 10px;

          margin-top: 60px;

          color: #87947b;

          font-size: 11px;
          font-weight: 700;

          letter-spacing: 0.08em;

          text-transform: uppercase;

          text-align: center;
        }

        .terms-footer-note svg {
          width: 15px;
          height: 15px;
        }

        @media (max-width: 1100px) {
          .terms-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .terms-feature {
            grid-template-columns: 1fr;
          }

          .terms-feature-visual {
            min-height: 320px;
            order: -1;
          }

          .terms-share-section {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .terms-hero {
            padding: 95px 0 65px;
          }

          .terms-container,
          .terms-content-container {
            padding-left: 20px;
            padding-right: 20px;
          }

          .terms-title {
            font-size: clamp(40px, 11vw, 56px);
            letter-spacing: -1px;
          }

          .terms-description {
            font-size: 14px;
            line-height: 1.7;
          }

          .terms-content {
            padding: 65px 0 80px;
          }

          .terms-section-heading {
            margin-bottom: 38px;
            text-align: left;
          }

          .terms-section-heading h2 {
            font-size: clamp(34px, 9vw, 45px);
          }

          .terms-section-heading p {
            margin: 0;
            font-size: 14px;
          }

          .terms-grid {
            grid-template-columns: 1fr;

            gap: 18px;

            margin-bottom: 70px;
          }

          .terms-card,
          .terms-share-card {
            padding: 25px;
            border-radius: 21px;
          }

          .terms-feature-section {
            margin-bottom: 70px;
          }

          .terms-feature {
            padding: 24px;
            border-radius: 22px;
            gap: 28px;
          }

          .terms-feature-visual {
            min-height: 260px;
            border-radius: 18px;
          }

          .terms-feature-icon {
            width: 160px;
            height: 160px;
          }

          .terms-feature-icon svg {
            width: 65px;
            height: 65px;
          }

          .terms-feature h2 {
            font-size: clamp(35px, 9vw, 46px);
          }

          .terms-share-section {
            gap: 18px;
          }

          .terms-footer-note {
            margin-top: 45px;
          }
        }

        @media (max-width: 480px) {
          .terms-hero {
            padding: 85px 0 55px;
          }

          .terms-badge {
            padding: 8px 13px;
            font-size: 9px;
          }

          .terms-title {
            font-size: 39px;
          }

          .terms-content {
            padding: 55px 0 65px;
          }

          .terms-card,
          .terms-share-card {
            padding: 22px;
          }

          .terms-card-icon,
          .terms-share-icon {
            width: 52px;
            height: 52px;

            margin-bottom: 18px;
          }

          .terms-card h3 {
            font-size: 25px;
          }

          .terms-share-card h3 {
            font-size: 27px;
          }

          .terms-point {
            padding: 15px;
          }

          .terms-point-icon {
            width: 38px;
            height: 38px;
          }

          .terms-point h4 {
            font-size: 13px;
          }

          .terms-point p {
            font-size: 12px;
          }

          .terms-feature-visual {
            min-height: 220px;
          }

          .terms-feature-icon {
            width: 135px;
            height: 135px;
          }

          .terms-feature-icon svg {
            width: 55px;
            height: 55px;
          }
        }
      `}),(0,W.jsxs)(`div`,{className:`terms-page`,children:[(0,W.jsx)(`section`,{className:`terms-hero`,children:(0,W.jsx)(`div`,{className:`terms-container`,children:(0,W.jsxs)(`div`,{className:`terms-hero-content`,children:[(0,W.jsxs)(`div`,{className:`terms-badge`,children:[(0,W.jsx)(yr,{className:`terms-badge-icon`}),`User Agreement`]}),(0,W.jsxs)(`h1`,{className:`terms-title`,children:[`Terms & `,(0,W.jsx)(`span`,{children:`Conditions`})]}),(0,W.jsx)(`p`,{className:`terms-description`,children:`Welcome to Fruveto. By accessing our website, creating an account or placing an order, you agree to follow these Terms & Conditions. Please read them carefully before using our services.`})]})})}),(0,W.jsx)(`section`,{className:`terms-content`,children:(0,W.jsxs)(`div`,{className:`terms-content-container`,children:[(0,W.jsxs)(`div`,{className:`terms-section-heading`,children:[(0,W.jsx)(`span`,{children:`Understanding Our Terms`}),(0,W.jsx)(`h2`,{children:`Simple, Clear & Transparent`}),(0,W.jsx)(`p`,{children:`These terms help keep the Fruveto experience fair, reliable and enjoyable for everyone.`})]}),(0,W.jsxs)(`div`,{className:`terms-grid`,children:[(0,W.jsxs)(`div`,{className:`terms-card`,children:[(0,W.jsx)(`div`,{className:`terms-card-icon`,children:(0,W.jsx)(Fr,{})}),(0,W.jsx)(`h3`,{children:`Orders`}),(0,W.jsx)(`p`,{children:`Orders are confirmed after successful payment and product availability. Fruveto may modify or cancel orders when products are unavailable or unexpected circumstances arise.`})]}),(0,W.jsxs)(`div`,{className:`terms-card`,children:[(0,W.jsx)(`div`,{className:`terms-card-icon`,children:(0,W.jsx)(vr,{})}),(0,W.jsx)(`h3`,{children:`Payments`}),(0,W.jsx)(`p`,{children:`Payments must be completed through approved payment methods. Prices shown on the website include applicable taxes unless otherwise mentioned.`})]}),(0,W.jsxs)(`div`,{className:`terms-card`,children:[(0,W.jsx)(`div`,{className:`terms-card-icon`,children:(0,W.jsx)(Br,{})}),(0,W.jsx)(`h3`,{children:`Delivery`}),(0,W.jsx)(`p`,{children:`Delivery times are estimates and may vary depending on location, traffic, weather and operational conditions.`})]})]}),(0,W.jsx)(`section`,{className:`terms-feature-section`,children:(0,W.jsxs)(`div`,{className:`terms-feature`,children:[(0,W.jsxs)(`div`,{className:`terms-feature-content`,children:[(0,W.jsxs)(`span`,{className:`terms-label`,children:[(0,W.jsx)(Nr,{size:14}),`Customer Responsibilities`]}),(0,W.jsx)(`h2`,{children:`Using Fruveto Responsibly`}),(0,W.jsx)(`p`,{children:`Customers are expected to use the Fruveto platform fairly and lawfully while keeping their account information secure and accurate.`}),(0,W.jsxs)(`div`,{className:`terms-points`,children:[(0,W.jsxs)(`div`,{className:`terms-point`,children:[(0,W.jsx)(`div`,{className:`terms-point-icon`,children:(0,W.jsx)(mr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Provide Accurate Information`}),(0,W.jsx)(`p`,{children:`Keep your account details, delivery address and contact information up to date.`})]})]}),(0,W.jsxs)(`div`,{className:`terms-point`,children:[(0,W.jsx)(`div`,{className:`terms-point-icon`,children:(0,W.jsx)(Cr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Account Security`}),(0,W.jsx)(`p`,{children:`You are responsible for maintaining the confidentiality of your account credentials.`})]})]}),(0,W.jsxs)(`div`,{className:`terms-point`,children:[(0,W.jsx)(`div`,{className:`terms-point-icon`,children:(0,W.jsx)(Nr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Prohibited Activities`}),(0,W.jsx)(`p`,{children:`Do not misuse the website, attempt unauthorized access or engage in fraudulent transactions.`})]})]})]})]}),(0,W.jsx)(`div`,{className:`terms-feature-visual`,children:(0,W.jsx)(`div`,{className:`terms-feature-icon`,children:(0,W.jsx)(Mr,{})})})]})}),(0,W.jsxs)(`section`,{className:`terms-share-section`,children:[(0,W.jsxs)(`div`,{className:`terms-share-card`,children:[(0,W.jsx)(`div`,{className:`terms-share-icon`,children:(0,W.jsx)(Or,{})}),(0,W.jsx)(`h3`,{children:`Returns & Refunds`}),(0,W.jsx)(`p`,{children:`Refunds and replacements are subject to our applicable refund policy. Customers should report product issues as soon as possible after delivery.`})]}),(0,W.jsxs)(`div`,{className:`terms-share-card`,children:[(0,W.jsx)(`div`,{className:`terms-share-icon`,children:(0,W.jsx)(Mr,{})}),(0,W.jsx)(`h3`,{children:`Policy Updates`}),(0,W.jsx)(`p`,{children:`Fruveto may update these Terms & Conditions from time to time. Continued use of our services after an update indicates acceptance of the revised terms.`})]})]}),(0,W.jsxs)(`div`,{className:`terms-footer-note`,children:[(0,W.jsx)(yr,{}),`Please review these terms before placing your order`,(0,W.jsx)(or,{})]})]})})]})]}),Du=()=>(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:`
        .refund-page,
        .refund-page * {
          box-sizing: border-box;
        }

        .refund-page {
          width: 100%;
          min-height: 100vh;
          overflow: hidden;
          background: #f7f7f2;
          color: #242815;
          font-family: "Manrope", sans-serif;
        }

        .refund-hero {
          position: relative;
          width: 100%;
          padding: 120px 0 90px;
          overflow: hidden;

          background:
            radial-gradient(
              circle at 10% 15%,
              rgba(113, 129, 65, 0.11),
              transparent 28%
            ),
            radial-gradient(
              circle at 90% 80%,
              rgba(113, 129, 65, 0.08),
              transparent 30%
            ),
            #f7f7f2;

          border-bottom: 1px solid #dfe5d9;
        }

        .refund-hero::after {
          content: "";

          position: absolute;

          width: 250px;
          height: 250px;

          left: 4%;
          bottom: -170px;

          border-radius: 50%;

          background: rgba(238, 242, 233, 0.8);

          pointer-events: none;
        }

        .refund-container,
        .refund-content-container {
          width: 100%;
          max-width: 1800px;

          margin: 0 auto;
        }

        .refund-hero-content {
          position: relative;
          z-index: 2;

          width: 100%;
          max-width: 900px;

          margin: 0 auto;

          text-align: center;
        }

        .refund-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;

          margin-bottom: 22px;
          padding: 9px 16px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 11px;
          font-weight: 800;

          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .refund-badge svg {
          width: 15px;
          height: 15px;
        }

        .refund-title {
          margin: 0;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(46px, 5.5vw, 72px);
          font-weight: 800;

          line-height: 0.98;
          letter-spacing: -1.5px;
        }

        .refund-title span {
          color: #718141;
        }

        .refund-description {
          max-width: 760px;

          margin: 24px auto 0;

          color: #626856;

          font-size: 16px;
          line-height: 1.8;
        }

        .refund-content {
          width: 100%;

          padding: 90px 0 110px;

          background: #f7f7f2;
        }

        .refund-section-heading {
          width: 100%;
          max-width: 820px;

          margin: 0 auto 55px;

          text-align: center;
        }

        .refund-section-heading span {
          display: inline-flex;
          align-items: center;

          margin-bottom: 18px;
          padding: 8px 15px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 10px;
          font-weight: 800;

          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .refund-section-heading h2 {
          margin: 0 0 16px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(38px, 4vw, 56px);
          font-weight: 800;

          line-height: 1.02;
          letter-spacing: -1px;
        }

        .refund-section-heading p {
          max-width: 650px;

          margin: 0 auto;

          color: #626856;

          font-size: 16px;
          line-height: 1.8;
        }

        .refund-grid {
          display: grid;

          grid-template-columns: repeat(3, minmax(0, 1fr));

          gap: 24px;

          margin-bottom: 100px;
        }

        .refund-card,
        .refund-share-card {
          min-width: 0;

          padding: 32px;

          background: #ffffff;

          border: 1px solid #dce4d8;
          border-radius: 24px;

          box-shadow:
            0 10px 30px rgba(38, 56, 36, 0.05);

          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .refund-card:hover,
        .refund-share-card:hover {
          transform: translateY(-6px);

          border-color: #aab89d;

          box-shadow:
            0 18px 40px rgba(38, 56, 36, 0.09);
        }

        .refund-icon {
          width: 58px;
          height: 58px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-bottom: 22px;

          padding: 15px;

          border: 1px solid #d5dfcf;
          border-radius: 17px;

          background: #eef2e9;
          color: #596443;
        }

        .refund-card h3,
        .refund-share-card h3 {
          margin: 0 0 12px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: 28px;
          font-weight: 800;

          line-height: 1.08;
        }

        .refund-card p,
        .refund-share-card p {
          margin: 0;

          color: #626856;

          font-size: 14px;
          line-height: 1.8;
        }

        .refund-feature-section {
          margin-bottom: 100px;
        }

        .refund-feature {
          display: grid;

          grid-template-columns:
            minmax(0, 1.15fr)
            minmax(320px, 0.85fr);

          gap: clamp(40px, 6vw, 100px);

          align-items: center;

          padding: clamp(30px, 4vw, 60px);

          background: #ffffff;

          border: 1px solid #dce4d8;
          border-radius: 28px;

          box-shadow:
            0 12px 35px rgba(38, 56, 36, 0.05);
        }

        .refund-feature-content {
          min-width: 0;
        }

        .refund-label {
          display: inline-flex;
          align-items: center;
          gap: 7px;

          margin-bottom: 18px;
          padding: 8px 14px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 10px;
          font-weight: 800;

          letter-spacing: 0.13em;
          text-transform: uppercase;
        }

        .refund-feature h2 {
          margin: 0 0 18px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(38px, 4vw, 54px);
          font-weight: 800;

          line-height: 1.02;
          letter-spacing: -1px;
        }

        .refund-feature-description {
          max-width: 650px;

          margin: 0 0 30px;

          color: #626856;

          font-size: 15px;
          line-height: 1.8;
        }

        .refund-points {
          display: flex;
          flex-direction: column;

          gap: 13px;
        }

        .refund-point {
          display: flex;
          align-items: flex-start;

          gap: 15px;

          padding: 17px;

          background: #f7f7f2;

          border: 1px solid #e0e6dc;
          border-radius: 17px;

          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            background 0.3s ease;
        }

        .refund-point:hover {
          transform: translateX(5px);

          border-color: #b7c3ad;

          background: #eef2e9;
        }

        .refund-point-icon {
          width: 42px;
          height: 42px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 13px;

          background: #33371b;
          color: #ffffff;
        }

        .refund-point-icon svg {
          width: 19px;
          height: 19px;
        }

        .refund-point h4 {
          margin: 0 0 5px;

          color: #242815;

          font-size: 14px;
          font-weight: 800;
        }

        .refund-point p {
          margin: 0;

          color: #68705f;

          font-size: 13px;
          line-height: 1.65;
        }

        .refund-feature-visual {
          min-height: 400px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: 1px solid #dce4d8;
          border-radius: 22px;

          background:
            radial-gradient(
              circle at center,
              #ffffff 0%,
              #eef2e9 70%
            );

          overflow: hidden;
        }

        .refund-visual-icon {
          width: 210px;
          height: 210px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #33371b;
          color: #ffffff;

          box-shadow:
            0 25px 60px rgba(51, 55, 27, 0.18),
            0 0 0 18px rgba(113, 129, 65, 0.08);
        }

        .refund-visual-icon svg {
          width: 85px;
          height: 85px;

          stroke-width: 1.4;
        }

        .refund-share-section {
          display: grid;

          grid-template-columns: repeat(2, minmax(0, 1fr));

          gap: 24px;
        }

        .refund-share-card {
          padding: 34px;
        }

        .refund-footer-note {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 10px;

          margin-top: 60px;

          color: #87947b;

          font-size: 11px;
          font-weight: 700;

          letter-spacing: 0.08em;

          text-transform: uppercase;

          text-align: center;
        }

        .refund-footer-note svg {
          width: 15px;
          height: 15px;
        }

        @media (max-width: 1100px) {
          .refund-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .refund-feature {
            grid-template-columns: 1fr;
          }

          .refund-feature-visual {
            min-height: 320px;

            order: -1;
          }

          .refund-share-section {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .refund-hero {
            padding: 95px 0 65px;
          }

          .refund-container,
          .refund-content-container {
            padding-left: 20px;
            padding-right: 20px;
          }

          .refund-title {
            font-size: clamp(40px, 11vw, 56px);

            letter-spacing: -1px;
          }

          .refund-description {
            font-size: 14px;
            line-height: 1.7;
          }

          .refund-content {
            padding: 65px 0 80px;
          }

          .refund-section-heading {
            margin-bottom: 38px;

            text-align: left;
          }

          .refund-section-heading h2 {
            font-size: clamp(34px, 9vw, 45px);
          }

          .refund-section-heading p {
            margin: 0;

            font-size: 14px;
          }

          .refund-grid {
            grid-template-columns: 1fr;

            gap: 18px;

            margin-bottom: 70px;
          }

          .refund-card,
          .refund-share-card {
            padding: 25px;

            border-radius: 21px;
          }

          .refund-feature-section {
            margin-bottom: 70px;
          }

          .refund-feature {
            padding: 24px;

            border-radius: 22px;

            gap: 28px;
          }

          .refund-feature-visual {
            min-height: 260px;

            border-radius: 18px;
          }

          .refund-visual-icon {
            width: 160px;
            height: 160px;
          }

          .refund-visual-icon svg {
            width: 65px;
            height: 65px;
          }

          .refund-feature h2 {
            font-size: clamp(35px, 9vw, 46px);
          }

          .refund-footer-note {
            margin-top: 45px;
          }
        }

        @media (max-width: 480px) {
          .refund-hero {
            padding: 85px 0 55px;
          }

          .refund-badge {
            padding: 8px 13px;

            font-size: 9px;
          }

          .refund-title {
            font-size: 39px;
          }

          .refund-content {
            padding: 55px 0 65px;
          }

          .refund-card,
          .refund-share-card {
            padding: 22px;
          }

          .refund-icon {
            width: 52px;
            height: 52px;

            margin-bottom: 18px;

            padding: 13px;
          }

          .refund-card h3 {
            font-size: 25px;
          }

          .refund-share-card h3 {
            font-size: 27px;
          }

          .refund-point {
            padding: 15px;
          }

          .refund-point-icon {
            width: 38px;
            height: 38px;
          }

          .refund-point h4 {
            font-size: 13px;
          }

          .refund-point p {
            font-size: 12px;
          }

          .refund-feature-visual {
            min-height: 220px;
          }

          .refund-visual-icon {
            width: 135px;
            height: 135px;
          }

          .refund-visual-icon svg {
            width: 55px;
            height: 55px;
          }
        }
      `}),(0,W.jsxs)(`div`,{className:`refund-page`,children:[(0,W.jsx)(`section`,{className:`refund-hero`,children:(0,W.jsx)(`div`,{className:`refund-container`,children:(0,W.jsxs)(`div`,{className:`refund-hero-content`,children:[(0,W.jsxs)(`div`,{className:`refund-badge`,children:[(0,W.jsx)(jr,{}),`Refund & Returns`]}),(0,W.jsxs)(`h1`,{className:`refund-title`,children:[`Refund `,(0,W.jsx)(`span`,{children:`& Returns`})]}),(0,W.jsx)(`p`,{className:`refund-description`,children:`We want every Fruveto order to arrive fresh and in perfect condition. If something isn't right, we're here to help with a simple and transparent refund process.`})]})})}),(0,W.jsx)(`section`,{className:`refund-content`,children:(0,W.jsxs)(`div`,{className:`refund-content-container`,children:[(0,W.jsxs)(`div`,{className:`refund-section-heading`,children:[(0,W.jsx)(`span`,{children:`Our Promise`}),(0,W.jsx)(`h2`,{children:`When Refunds Apply`}),(0,W.jsx)(`p`,{children:`We carefully inspect every order before delivery. Refunds or replacements are available for eligible issues reported within the required timeframe.`})]}),(0,W.jsxs)(`div`,{className:`refund-grid`,children:[(0,W.jsxs)(`div`,{className:`refund-card`,children:[(0,W.jsx)(Or,{className:`refund-icon`}),(0,W.jsx)(`h3`,{children:`Damaged Products`}),(0,W.jsx)(`p`,{children:`If your order arrives damaged or defective, contact us with photos within 24 hours of delivery.`})]}),(0,W.jsxs)(`div`,{className:`refund-card`,children:[(0,W.jsx)(zr,{className:`refund-icon`}),(0,W.jsx)(`h3`,{children:`Incorrect Items`}),(0,W.jsx)(`p`,{children:`If you receive the wrong products, we'll replace them or issue a refund where applicable.`})]}),(0,W.jsxs)(`div`,{className:`refund-card`,children:[(0,W.jsx)(gr,{className:`refund-icon`}),(0,W.jsx)(`h3`,{children:`Late Delivery`}),(0,W.jsx)(`p`,{children:`Refund eligibility for delayed deliveries depends on the cause and delivery conditions.`})]})]}),(0,W.jsx)(`section`,{className:`refund-feature-section`,children:(0,W.jsxs)(`div`,{className:`refund-feature`,children:[(0,W.jsxs)(`div`,{className:`refund-feature-content`,children:[(0,W.jsxs)(`span`,{className:`refund-label`,children:[(0,W.jsx)(jr,{size:14}),`Refund Process`]}),(0,W.jsx)(`h2`,{children:`How It Works`}),(0,W.jsx)(`p`,{className:`refund-feature-description`,children:`Our support team reviews every request carefully to ensure a fair and transparent resolution.`}),(0,W.jsxs)(`div`,{className:`refund-points`,children:[(0,W.jsxs)(`div`,{className:`refund-point`,children:[(0,W.jsx)(`div`,{className:`refund-point-icon`,children:(0,W.jsx)(pr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Submit Your Request`}),(0,W.jsx)(`p`,{children:`Contact our customer support with your order number and photographs if required.`})]})]}),(0,W.jsxs)(`div`,{className:`refund-point`,children:[(0,W.jsx)(`div`,{className:`refund-point-icon`,children:(0,W.jsx)(Pr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Verification`}),(0,W.jsx)(`p`,{children:`Our team verifies the issue and determines eligibility based on our refund policy.`})]})]}),(0,W.jsxs)(`div`,{className:`refund-point`,children:[(0,W.jsx)(`div`,{className:`refund-point-icon`,children:(0,W.jsx)(vr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Refund Processing`}),(0,W.jsx)(`p`,{children:`Approved refunds are processed back to the original payment method within 5–7 business days.`})]})]})]})]}),(0,W.jsx)(`div`,{className:`refund-feature-visual`,children:(0,W.jsx)(`div`,{className:`refund-visual-icon`,children:(0,W.jsx)(jr,{})})})]})}),(0,W.jsxs)(`section`,{className:`refund-share-section`,children:[(0,W.jsxs)(`div`,{className:`refund-share-card`,children:[(0,W.jsx)(Pr,{className:`refund-icon`}),(0,W.jsx)(`h3`,{children:`Non-Refundable Items`}),(0,W.jsx)(`p`,{children:`Products that have been consumed, stored improperly after delivery, or reported beyond the eligible period may not qualify for refunds.`})]}),(0,W.jsxs)(`div`,{className:`refund-share-card`,children:[(0,W.jsx)(Er,{className:`refund-icon`}),(0,W.jsx)(`h3`,{children:`Need Help?`}),(0,W.jsx)(`p`,{children:`Our customer support team is always available to resolve your concerns quickly and ensure a smooth shopping experience.`})]})]}),(0,W.jsxs)(`div`,{className:`refund-footer-note`,children:[(0,W.jsx)(Pr,{}),`Fresh products. Fair resolutions. Better experiences.`,(0,W.jsx)(or,{})]})]})})]})]}),Ou=()=>(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:`
        .shopping-page,
        .shopping-page * {
          box-sizing: border-box;
        }

        .shopping-page {
          width: 100%;
          min-height: 100vh;
          overflow: hidden;
          background: #f7f7f2;
          color: #242815;
          font-family: "Manrope", sans-serif;
        }

        .shopping-hero {
          position: relative;
          width: 100%;
          padding: 120px 0 90px;
          overflow: hidden;

          background:
            radial-gradient(
              circle at 10% 15%,
              rgba(113, 129, 65, 0.11),
              transparent 28%
            ),
            radial-gradient(
              circle at 90% 80%,
              rgba(113, 129, 65, 0.08),
              transparent 30%
            ),
            #f7f7f2;

          border-bottom: 1px solid #dfe5d9;
        }

        .shopping-hero::after {
          content: "";

          position: absolute;

          width: 250px;
          height: 250px;

          left: 4%;
          bottom: -170px;

          border-radius: 50%;

          background: rgba(238, 242, 233, 0.8);

          pointer-events: none;
        }

        .shopping-container,
        .shopping-content-container {
          width: 100%;
          max-width: 1800px;

          margin: 0 auto;
        }

        .shopping-hero-content {
          position: relative;
          z-index: 2;

          width: 100%;
          max-width: 900px;

          margin: 0 auto;

          text-align: center;
        }

        .shopping-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;

          margin-bottom: 22px;
          padding: 9px 16px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 11px;
          font-weight: 800;

          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .shopping-badge svg {
          width: 15px;
          height: 15px;
        }

        .shopping-title {
          margin: 0;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(46px, 5.5vw, 72px);
          font-weight: 800;

          line-height: 0.98;
          letter-spacing: -1.5px;
        }

        .shopping-title span {
          color: #718141;
        }

        .shopping-description {
          max-width: 760px;

          margin: 24px auto 0;

          color: #626856;

          font-size: 16px;
          line-height: 1.8;
        }

        .shopping-content {
          width: 100%;

          padding: 90px 0 110px;

          background: #f7f7f2;
        }

        .shopping-section-heading {
          width: 100%;
          max-width: 820px;

          margin: 0 auto 55px;

          text-align: center;
        }

        .shopping-section-heading span {
          display: inline-flex;
          align-items: center;

          margin-bottom: 18px;
          padding: 8px 15px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 10px;
          font-weight: 800;

          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .shopping-section-heading h2 {
          margin: 0 0 16px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(38px, 4vw, 56px);
          font-weight: 800;

          line-height: 1.02;
          letter-spacing: -1px;
        }

        .shopping-section-heading p {
          max-width: 650px;

          margin: 0 auto;

          color: #626856;

          font-size: 16px;
          line-height: 1.8;
        }

        .shopping-grid {
          display: grid;

          grid-template-columns: repeat(3, minmax(0, 1fr));

          gap: 24px;

          margin-bottom: 100px;
        }

        .shopping-card,
        .shopping-share-card {
          min-width: 0;

          padding: 32px;

          background: #ffffff;

          border: 1px solid #dce4d8;
          border-radius: 24px;

          box-shadow:
            0 10px 30px rgba(38, 56, 36, 0.05);

          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .shopping-card:hover,
        .shopping-share-card:hover {
          transform: translateY(-6px);

          border-color: #aab89d;

          box-shadow:
            0 18px 40px rgba(38, 56, 36, 0.09);
        }

        .shopping-icon {
          width: 58px;
          height: 58px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-bottom: 22px;

          padding: 15px;

          border: 1px solid #d5dfcf;
          border-radius: 17px;

          background: #eef2e9;
          color: #596443;
        }

        .shopping-card h3,
        .shopping-share-card h3 {
          margin: 0 0 12px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: 28px;
          font-weight: 800;

          line-height: 1.08;
        }

        .shopping-card p,
        .shopping-share-card p {
          margin: 0;

          color: #626856;

          font-size: 14px;
          line-height: 1.8;
        }

        .shopping-feature-section {
          margin-bottom: 100px;
        }

        .shopping-feature {
          display: grid;

          grid-template-columns:
            minmax(0, 1.15fr)
            minmax(320px, 0.85fr);

          gap: clamp(40px, 6vw, 100px);

          align-items: center;

          padding: clamp(30px, 4vw, 60px);

          background: #ffffff;

          border: 1px solid #dce4d8;
          border-radius: 28px;

          box-shadow:
            0 12px 35px rgba(38, 56, 36, 0.05);
        }

        .shopping-feature-content {
          min-width: 0;
        }

        .shopping-label {
          display: inline-flex;
          align-items: center;
          gap: 7px;

          margin-bottom: 18px;
          padding: 8px 14px;

          border: 1px solid #d5dfcf;
          border-radius: 999px;

          background: #eef2e9;
          color: #596443;

          font-size: 10px;
          font-weight: 800;

          letter-spacing: 0.13em;
          text-transform: uppercase;
        }

        .shopping-feature h2 {
          margin: 0 0 18px;

          color: #242815;

          font-family: "EB Garamond", Georgia, serif;

          font-size: clamp(38px, 4vw, 54px);
          font-weight: 800;

          line-height: 1.02;
          letter-spacing: -1px;
        }

        .shopping-feature-description {
          max-width: 650px;

          margin: 0 0 30px;

          color: #626856;

          font-size: 15px;
          line-height: 1.8;
        }

        .shopping-points {
          display: flex;
          flex-direction: column;

          gap: 13px;
        }

        .shopping-point {
          display: flex;
          align-items: flex-start;

          gap: 15px;

          padding: 17px;

          background: #f7f7f2;

          border: 1px solid #e0e6dc;
          border-radius: 17px;

          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            background 0.3s ease;
        }

        .shopping-point:hover {
          transform: translateX(5px);

          border-color: #b7c3ad;

          background: #eef2e9;
        }

        .shopping-point-icon {
          width: 42px;
          height: 42px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 13px;

          background: #33371b;
          color: #ffffff;
        }

        .shopping-point-icon svg {
          width: 19px;
          height: 19px;
        }

        .shopping-point h4 {
          margin: 0 0 5px;

          color: #242815;

          font-size: 14px;
          font-weight: 800;
        }

        .shopping-point p {
          margin: 0;

          color: #68705f;

          font-size: 13px;
          line-height: 1.65;
        }

        .shopping-feature-visual {
          min-height: 400px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: 1px solid #dce4d8;
          border-radius: 22px;

          background:
            radial-gradient(
              circle at center,
              #ffffff 0%,
              #eef2e9 70%
            );

          overflow: hidden;
        }

        .shopping-visual-icon {
          width: 210px;
          height: 210px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #33371b;
          color: #ffffff;

          box-shadow:
            0 25px 60px rgba(51, 55, 27, 0.18),
            0 0 0 18px rgba(113, 129, 65, 0.08);
        }

        .shopping-visual-icon svg {
          width: 85px;
          height: 85px;

          stroke-width: 1.4;
        }

        .shopping-share-section {
          display: grid;

          grid-template-columns: repeat(2, minmax(0, 1fr));

          gap: 24px;
        }

        .shopping-share-card {
          padding: 34px;
        }

        .shopping-footer-note {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 10px;

          margin-top: 60px;

          color: #87947b;

          font-size: 11px;
          font-weight: 700;

          letter-spacing: 0.08em;

          text-transform: uppercase;

          text-align: center;
        }

        .shopping-footer-note svg {
          width: 15px;
          height: 15px;
        }

        @media (max-width: 1100px) {
          .shopping-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .shopping-feature {
            grid-template-columns: 1fr;
          }

          .shopping-feature-visual {
            min-height: 320px;
            order: -1;
          }

          .shopping-share-section {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .shopping-hero {
            padding: 95px 0 65px;
          }

          .shopping-container,
          .shopping-content-container {
            padding-left: 20px;
            padding-right: 20px;
          }

          .shopping-title {
            font-size: clamp(40px, 11vw, 56px);
            letter-spacing: -1px;
          }

          .shopping-description {
            font-size: 14px;
            line-height: 1.7;
          }

          .shopping-content {
            padding: 65px 0 80px;
          }

          .shopping-section-heading {
            margin-bottom: 38px;
            text-align: left;
          }

          .shopping-section-heading h2 {
            font-size: clamp(34px, 9vw, 45px);
          }

          .shopping-section-heading p {
            margin: 0;
            font-size: 14px;
          }

          .shopping-grid {
            grid-template-columns: 1fr;

            gap: 18px;

            margin-bottom: 70px;
          }

          .shopping-card,
          .shopping-share-card {
            padding: 25px;
            border-radius: 21px;
          }

          .shopping-feature-section {
            margin-bottom: 70px;
          }

          .shopping-feature {
            padding: 24px;
            border-radius: 22px;
            gap: 28px;
          }

          .shopping-feature-visual {
            min-height: 260px;
            border-radius: 18px;
          }

          .shopping-visual-icon {
            width: 160px;
            height: 160px;
          }

          .shopping-visual-icon svg {
            width: 65px;
            height: 65px;
          }

          .shopping-feature h2 {
            font-size: clamp(35px, 9vw, 46px);
          }

          .shopping-footer-note {
            margin-top: 45px;
          }
        }

        @media (max-width: 480px) {
          .shopping-hero {
            padding: 85px 0 55px;
          }

          .shopping-badge {
            padding: 8px 13px;
            font-size: 9px;
          }

          .shopping-title {
            font-size: 39px;
          }

          .shopping-content {
            padding: 55px 0 65px;
          }

          .shopping-card,
          .shopping-share-card {
            padding: 22px;
          }

          .shopping-icon {
            width: 52px;
            height: 52px;
            margin-bottom: 18px;
            padding: 13px;
          }

          .shopping-card h3 {
            font-size: 25px;
          }

          .shopping-share-card h3 {
            font-size: 27px;
          }

          .shopping-point {
            padding: 15px;
          }

          .shopping-point-icon {
            width: 38px;
            height: 38px;
          }

          .shopping-point h4 {
            font-size: 13px;
          }

          .shopping-point p {
            font-size: 12px;
          }

          .shopping-feature-visual {
            min-height: 220px;
          }

          .shopping-visual-icon {
            width: 135px;
            height: 135px;
          }

          .shopping-visual-icon svg {
            width: 55px;
            height: 55px;
          }
        }
      `}),(0,W.jsxs)(`div`,{className:`shopping-page`,children:[(0,W.jsx)(`section`,{className:`shopping-hero`,children:(0,W.jsx)(`div`,{className:`shopping-container`,children:(0,W.jsxs)(`div`,{className:`shopping-hero-content`,children:[(0,W.jsxs)(`div`,{className:`shopping-badge`,children:[(0,W.jsx)(Ir,{}),`Shopping Policy`]}),(0,W.jsxs)(`h1`,{className:`shopping-title`,children:[`Shopping `,(0,W.jsx)(`span`,{children:`Policy`})]}),(0,W.jsx)(`p`,{className:`shopping-description`,children:`At Fruveto, we are committed to providing a seamless shopping experience with fresh products, secure ordering, and reliable delivery. Please review our shopping policy before placing an order.`})]})})}),(0,W.jsx)(`section`,{className:`shopping-content`,children:(0,W.jsxs)(`div`,{className:`shopping-content-container`,children:[(0,W.jsxs)(`div`,{className:`shopping-section-heading`,children:[(0,W.jsx)(`span`,{children:`Shop With Confidence`}),(0,W.jsx)(`h2`,{children:`Everything You Need To Know`}),(0,W.jsx)(`p`,{children:`Our policies are designed to ensure transparency, freshness, and customer satisfaction with every order.`})]}),(0,W.jsxs)(`div`,{className:`shopping-grid`,children:[(0,W.jsxs)(`div`,{className:`shopping-card`,children:[(0,W.jsx)(Or,{className:`shopping-icon`}),(0,W.jsx)(`h3`,{children:`Product Handling`}),(0,W.jsx)(`p`,{children:`Products are processed and packed according to their category, specifications and handling needs before dispatch.`})]}),(0,W.jsxs)(`div`,{className:`shopping-card`,children:[(0,W.jsx)(Br,{className:`shopping-icon`}),(0,W.jsx)(`h3`,{children:`Fast Delivery`}),(0,W.jsx)(`p`,{children:`Orders are delivered within the estimated delivery window depending on your location and product availability.`})]}),(0,W.jsxs)(`div`,{className:`shopping-card`,children:[(0,W.jsx)(Pr,{className:`shopping-icon`}),(0,W.jsx)(`h3`,{children:`Secure Shopping`}),(0,W.jsx)(`p`,{children:`Your personal information and payment details are protected using secure payment gateways and encrypted transactions.`})]})]}),(0,W.jsx)(`section`,{className:`shopping-feature-section`,children:(0,W.jsxs)(`div`,{className:`shopping-feature`,children:[(0,W.jsxs)(`div`,{className:`shopping-feature-content`,children:[(0,W.jsxs)(`span`,{className:`shopping-label`,children:[(0,W.jsx)(Ir,{size:14}),`Order Guidelines`]}),(0,W.jsx)(`h2`,{children:`How Shopping Works`}),(0,W.jsx)(`p`,{className:`shopping-feature-description`,children:`To ensure smooth processing and delivery, please follow these simple shopping guidelines while placing your order.`}),(0,W.jsxs)(`div`,{className:`shopping-points`,children:[(0,W.jsxs)(`div`,{className:`shopping-point`,children:[(0,W.jsx)(`div`,{className:`shopping-point-icon`,children:(0,W.jsx)(pr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Place Your Order`}),(0,W.jsx)(`p`,{children:`Browse our collection, add products to your cart, and complete checkout with accurate delivery information.`})]})]}),(0,W.jsxs)(`div`,{className:`shopping-point`,children:[(0,W.jsx)(`div`,{className:`shopping-point-icon`,children:(0,W.jsx)(gr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Order Confirmation`}),(0,W.jsx)(`p`,{children:`Orders are confirmed after successful payment and availability verification.`})]})]}),(0,W.jsxs)(`div`,{className:`shopping-point`,children:[(0,W.jsx)(`div`,{className:`shopping-point-icon`,children:(0,W.jsx)(Tr,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Delivery`}),(0,W.jsx)(`p`,{children:`Ensure someone is available at the delivery address to receive and inspect the order upon arrival.`})]})]})]})]}),(0,W.jsx)(`div`,{className:`shopping-feature-visual`,children:(0,W.jsx)(`div`,{className:`shopping-visual-icon`,children:(0,W.jsx)(Ir,{})})})]})}),(0,W.jsxs)(`section`,{className:`shopping-share-section`,children:[(0,W.jsxs)(`div`,{className:`shopping-share-card`,children:[(0,W.jsx)(Or,{className:`shopping-icon`}),(0,W.jsx)(`h3`,{children:`Order Cancellation`}),(0,W.jsx)(`p`,{children:`Orders can be cancelled before they are packed or dispatched. Once shipped, cancellations may no longer be possible.`})]}),(0,W.jsxs)(`div`,{className:`shopping-share-card`,children:[(0,W.jsx)(Br,{className:`shopping-icon`}),(0,W.jsx)(`h3`,{children:`Delivery Policy`}),(0,W.jsx)(`p`,{children:`Delivery timings may vary due to weather, traffic, holidays, or unforeseen operational conditions. We strive to deliver every order as quickly as possible.`})]})]}),(0,W.jsxs)(`div`,{className:`shopping-footer-note`,children:[(0,W.jsx)(mr,{}),`Fresh products. Secure shopping. Reliable delivery.`,(0,W.jsx)(or,{})]})]})})]})]}),ku=[{icon:`✦`,title:`Thoughtful Selection`,text:`Explore products arranged into clear categories, with item details, images and specifications where available.`},{icon:`◈`,title:`Clear Pricing`,text:`Review product prices and applicable offers, with delivery charges calculated according to the store's current settings.`},{icon:`♡`,title:`Customer-First Orders`,text:`Shop before signing in, follow order updates and contact the store's support team whenever you need assistance.`}];function Au(){let[e,t]=(0,x.useState)([]);(0,x.useEffect)(()=>{let e=!0;return ua().then(n=>{e&&t(n.filter(e=>e.is_active!==!1))}).catch(()=>{}),()=>{e=!1}},[]);let n=(0,x.useMemo)(()=>e.reduce((e,t)=>e+(t.items||[]).filter(e=>e.is_active!==!1).length,0),[e]),r=(0,x.useMemo)(()=>e.filter(t=>!t.parent_id||!e.some(e=>e.id===t.parent_id)).length,[e]);return(0,W.jsxs)(`div`,{className:`royal-about`,id:`about-top`,children:[(0,W.jsx)(`header`,{className:`royal-about-banner`,children:(0,W.jsxs)(`div`,{className:`royal-about-container`,children:[(0,W.jsx)(`p`,{className:`royal-about-kicker`,children:`THE RUDRAAMSHIKA COLLECTION`}),(0,W.jsx)(`h1`,{children:`About Rudraamshika`}),(0,W.jsx)(`p`,{children:`Discover more about the way we make online shopping simple.`}),(0,W.jsxs)(`nav`,{className:`royal-about-breadcrumb`,"aria-label":`Breadcrumb`,children:[(0,W.jsx)(U,{to:`/`,children:`Home`}),(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`›`}),(0,W.jsx)(`span`,{children:`About Us`})]})]})}),(0,W.jsxs)(`section`,{className:`royal-about-story royal-about-container`,"aria-labelledby":`royal-about-story-heading`,children:[(0,W.jsxs)(`div`,{className:`royal-about-copy`,children:[(0,W.jsx)(`p`,{className:`royal-about-eyebrow`,children:`✦ OUR STORE & OUR MISSION`}),(0,W.jsxs)(`h2`,{id:`royal-about-story-heading`,children:[`Where `,(0,W.jsx)(`em`,{children:`Choice`}),` Meets Thoughtful Shopping`]}),(0,W.jsx)(`p`,{children:`Rudraamshika brings together products from a range of categories in one convenient online store. Whether you are browsing clothing, electronics, home essentials or something else, we aim to make finding and comparing products straightforward.`}),(0,W.jsx)(`p`,{children:`Browse detailed product pages with images, available videos, documents and specifications. See the displayed price, discounts, stock availability and estimated delivery date before placing an order.`}),(0,W.jsx)(`p`,{children:`Orders are handled directly by the store administration. You can view updates through My Orders, and availability or delivery charges are determined by the store's current settings and supported service areas.`}),(0,W.jsxs)(U,{className:`royal-about-cta`,to:`/store`,children:[(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`▣`}),` Explore Our Products `,(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]})]}),(0,W.jsxs)(`div`,{className:`royal-about-showcase`,children:[(0,W.jsxs)(`div`,{className:`royal-about-art`,role:`img`,"aria-label":`Decorative illustration of the Rudraamshika product collections`,children:[(0,W.jsx)(`div`,{className:`royal-about-art-ring`,"aria-hidden":`true`}),(0,W.jsx)(`div`,{className:`royal-about-art-logo`,"aria-hidden":`true`,children:`R`}),(0,W.jsx)(`span`,{className:`royal-about-art-caption`,children:`THE RUDRAAMSHIKA COLLECTION`}),(0,W.jsxs)(`div`,{className:`royal-about-art-icons`,"aria-hidden":`true`,children:[(0,W.jsx)(`span`,{children:`◈`}),(0,W.jsx)(`span`,{children:`✦`}),(0,W.jsx)(`span`,{children:`◇`})]})]}),(0,W.jsxs)(`div`,{className:`royal-about-stat-grid`,"aria-label":`Our shopping features`,children:[(0,W.jsxs)(`div`,{className:`royal-about-stat`,children:[(0,W.jsx)(`strong`,{children:r||`—`}),(0,W.jsx)(`span`,{children:`Main categories currently listed`})]}),(0,W.jsxs)(`div`,{className:`royal-about-stat`,children:[(0,W.jsx)(`strong`,{children:n||`—`}),(0,W.jsx)(`span`,{children:`Active product listings`})]}),(0,W.jsxs)(`div`,{className:`royal-about-stat`,children:[(0,W.jsx)(`strong`,{children:`24/7`}),(0,W.jsx)(`span`,{children:`Online product browsing`})]}),(0,W.jsxs)(`div`,{className:`royal-about-stat`,children:[(0,W.jsx)(`strong`,{children:`✓`}),(0,W.jsx)(`span`,{children:`Order status tracking`})]})]}),(0,W.jsx)(`p`,{className:`royal-about-stat-note`,children:`Catalogue counts come from currently active listings; a dash means no items are loaded.`})]})]}),(0,W.jsx)(`section`,{className:`royal-about-values`,"aria-labelledby":`royal-about-values-heading`,children:(0,W.jsxs)(`div`,{className:`royal-about-container`,children:[(0,W.jsx)(`p`,{className:`royal-about-values-eyebrow`,children:`WHAT MATTERS TO US`}),(0,W.jsx)(`h2`,{id:`royal-about-values-heading`,children:`Our Core Pillars`}),(0,W.jsx)(`div`,{className:`royal-about-values-grid`,children:ku.map(e=>(0,W.jsxs)(`article`,{className:`royal-about-value-card`,children:[(0,W.jsx)(`span`,{className:`royal-about-value-icon`,"aria-hidden":`true`,children:e.icon}),(0,W.jsx)(`h3`,{children:e.title}),(0,W.jsx)(`p`,{children:e.text})]},e.title))})]})}),(0,W.jsxs)(`section`,{className:`royal-about-bottom royal-about-container`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`p`,{className:`royal-about-eyebrow`,children:`READY TO EXPLORE?`}),(0,W.jsx)(`h2`,{children:`Find your next favourite product.`}),(0,W.jsx)(`p`,{children:`Browse the latest products and categories in the shop.`})]}),(0,W.jsxs)(U,{to:`/categories`,className:`royal-about-cta`,children:[`Browse Categories `,(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]})]})]})}var ju=Object.entries(Object.assign({"../assets/ChatGPT Image Aug 8, 2026, 11_49_20 PM.png":`/assets/ChatGPT%20Image%20Aug%208_%202026_%2011_49_20%20PM-COvu7O1g.png`,"../assets/contact.png":`/assets/contact-D9j2Ze_o.png`,"../assets/fruits/apple.svg":`/assets/apple-G6gOL_3J.svg`,"../assets/fruits/banana.svg":`/assets/banana-8kQkdWCW.svg`,"../assets/fruits/grapes.svg":`/assets/grapes-C2-yJq-T.svg`,"../assets/fruits/melon.svg":`/assets/melon-Ddvhln76.svg`,"../assets/fruits/moon.svg":`data:image/svg+xml,%3csvg%20aria-hidden='true'%20class='e-font-icon-svg%20e-fas-moon'%20viewBox='0%200%20512%20512'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M283.211%20512c78.962%200%20151.079-35.925%20198.857-94.792%207.068-8.708-.639-21.43-11.562-19.35-124.203%2023.654-238.262-71.576-238.262-196.954%200-72.222%2038.662-138.635%20101.498-174.394%209.686-5.512%207.25-20.197-3.756-22.23A258.156%20258.156%200%200%200%20283.211%200c-141.309%200-256%20114.511-256%20256%200%20141.309%20114.511%20256%20256%20256z'%20fill='white'%20/%3e%3c/svg%3e`,"../assets/fruits/pineapple.svg":`/assets/pineapple-B21mMTxO.svg`,"../assets/fruits/plum.svg":`/assets/plum-Dmh3ei1f.svg`,"../assets/fruits/strawberry.svg":`/assets/strawberry-Dnx5tUsS.svg`,"../assets/fruits/sun.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2030%2030'%20width='60px'%20height='60px'%3e%3cpath%20d='M%2014.984375%200.98632812%20A%201.0001%201.0001%200%200%200%2014%202%20L%2014%205%20A%201.0001%201.0001%200%201%200%2016%205%20L%2016%202%20A%201.0001%201.0001%200%200%200%2014.984375%200.98632812%20z%20M%205.796875%204.7988281%20A%201.0001%201.0001%200%200%200%205.1015625%206.515625%20L%207.2226562%208.6367188%20A%201.0001%201.0001%200%201%200%208.6367188%207.2226562%20L%206.515625%205.1015625%20A%201.0001%201.0001%200%200%200%205.796875%204.7988281%20z%20M%2024.171875%204.7988281%20A%201.0001%201.0001%200%200%200%2023.484375%205.1015625%20L%2021.363281%207.2226562%20A%201.0001%201.0001%200%201%200%2022.777344%208.6367188%20L%2024.898438%206.515625%20A%201.0001%201.0001%200%200%200%2024.171875%204.7988281%20z%20M%2015%208%20A%207%207%200%200%200%208%2015%20A%207%207%200%200%200%2015%2022%20A%207%207%200%200%200%2022%2015%20A%207%207%200%200%200%2015%208%20z%20M%202%2014%20A%201.0001%201.0001%200%201%200%202%2016%20L%205%2016%20A%201.0001%201.0001%200%201%200%205%2014%20L%202%2014%20z%20M%2025%2014%20A%201.0001%201.0001%200%201%200%2025%2016%20L%2028%2016%20A%201.0001%201.0001%200%201%200%2028%2014%20L%2025%2014%20z%20M%207.9101562%2021.060547%20A%201.0001%201.0001%200%200%200%207.2226562%2021.363281%20L%205.1015625%2023.484375%20A%201.0001%201.0001%200%201%200%206.515625%2024.898438%20L%208.6367188%2022.777344%20A%201.0001%201.0001%200%200%200%207.9101562%2021.060547%20z%20M%2022.060547%2021.060547%20A%201.0001%201.0001%200%200%200%2021.363281%2022.777344%20L%2023.484375%2024.898438%20A%201.0001%201.0001%200%201%200%2024.898438%2023.484375%20L%2022.777344%2021.363281%20A%201.0001%201.0001%200%200%200%2022.060547%2021.060547%20z%20M%2014.984375%2023.986328%20A%201.0001%201.0001%200%200%200%2014%2025%20L%2014%2028%20A%201.0001%201.0001%200%201%200%2016%2028%20L%2016%2025%20A%201.0001%201.0001%200%200%200%2014.984375%2023.986328%20z'%3e%3c/path%3e%3c/svg%3e`,"../assets/fruits/watermelon.svg":`/assets/melon-Ddvhln76.svg`,"../assets/hero-handbags.webp":`/assets/hero-handbags-DvEUpIa4.webp`,"../assets/hero-mens.webp":`/assets/hero-mens-CMnLaAae.webp`,"../assets/hero-shoes.webp":`/assets/hero-shoes-8-I43EnS.webp`,"../assets/hero-skincare.webp":`/assets/hero-skincare-BTlKTml2.webp`,"../assets/hero-traditional.webp":`/assets/hero-traditional-BLi872HH.webp`,"../assets/hero-watches.webp":`/assets/hero-watches-Cws1zK3y.webp`,"../assets/hero-western.webp":`/assets/hero-western-Dl0t3eTU.webp`,"../assets/images/All Products.png":`/assets/All%20Products-BT4wZAvt.png`,"../assets/images/Biriyani and Meals.png":`/assets/Biriyani%20and%20Meals-BALWtxc7.png`,"../assets/images/Bowls.png":`/assets/Bowls-BWNh5deX.png`,"../assets/images/Bowls1.jpeg":`/assets/Bowls1-CHKzmmb8.jpeg`,"../assets/images/Bowls1.png":`/assets/Bowls1-R7sQEhKM.png`,"../assets/images/Dairy Products.png":`/assets/Dairy%20Products-D8oXTphp.png`,"../assets/images/Dry Fruits.png":`/assets/Dry%20Fruits-nBUv7B8o.png`,"../assets/images/Festival1.png":`/assets/Festival1-Bp5FE0jS.png`,"../assets/images/Flowers.png":`/assets/Flowers-DSTauTkS.png`,"../assets/images/Fruits.png":`/assets/Fruits-Dq56nARw.png`,"../assets/images/Gym Products.png":`/assets/Gym%20Products-DZwqe-4-.png`,"../assets/images/Juices.png":`/assets/Juices-_bFTCDCg.png`,"../assets/images/Offers.png":`/assets/Offers-fyokQEam.png`,"../assets/images/Salads.png":`/assets/Salads-QfooWME4.png`,"../assets/images/Salads1.png":`/assets/Salads1-CStvmEWM.png`,"../assets/images/Snacks.png":`/assets/Snacks-BDoBrBht.png`,"../assets/images/Tiffins.png":`/assets/Tiffins-F8iDsLM3.png`,"../assets/images/Vegetables.png":`/assets/Vegetables-C2bG73FB.png`,"../assets/images/clock.png":`/assets/clock-B4Zr7lz3.png`,"../assets/images/coconut-water.png":`/assets/coconut-water-Bm8kCcTW.png`,"../assets/images/contact.png":`/assets/contact-D9j2Ze_o.png`,"../assets/images/dairy.png":`/assets/dairy-DntUkx_p.png`,"../assets/images/delivery-bike.jpeg":`/assets/delivery-bike-C1Co51jL.jpeg`,"../assets/images/delivery.png":`/assets/truck-8UrEA24m.png`,"../assets/images/diet-plan.png":`/assets/diet-plan-CBdk99kC.png`,"../assets/images/dry-fruits.png":`/assets/dry-fruits-DCFmxZVW.png`,"../assets/images/email.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAGXRFWHRTb2Z0d2FyZQB3d3cuaW5rc2NhcGUub3Jnm+48GgAADEVJREFUeJztnW1sHMUZx//P7vouJDixCAKpqCCExIscUEgt4uC8OVZKjYUDDYFWLa1KIUHkqKrSfqmqlqqt1KrfKrUFESgSBBI7TkJCzEvsOATHqALaCBGhNK14KaSFFkjtxInv9ubph/PZe3c7u7N3e/ZdeH5SYnu88zwzO7+bnd3bPQOCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAjCOQJVMzgzrPQrKxbZyroCFi0kRRcpovn+W1uA5Vdc2kTL839hoV+AonLLYJuCH0O2L2iebndamlBWaRFZo7D4Y7D1CWz1Dyy66i2ih5QmcMXELgAPdCxUDZlvMrAWTG0AmnJZvKnI86NBORVtM1VEhdua5vGJ51eXyqob0Jby8pwEaBjE++FknqLm3k8RI7EJkB5qawFb3yPCBiKaU5JCJIgjz1kQ94DwO7ru6TcQAxULwC8su8CdY/8MQApMUzMaGe5gkaCsPAzgKVjqR3TtMx+hAioSIDN44xoQ9QHU5LeDRYKqSgCAPgOr9bT46SGUiW6FYwTBmgdgPsAA50unvgEze7Zmz5eicp+62nKfmFwQM2IewzZyWXUD2hJPngUAzUMFVCSA0zG8l5nvAaBEAl3dqknAYGymxVufQwVUJAAAJDpG/iQSzLgEDOB+Wrz1YVRIfGcBgzd+h4i2ALB0x1tZE8SyJmCQFcvgF2erGJHApG5FEjCY76cl22IZ/OJMsZA+sOxugvUoRIKAumVJwGDeTEu2/xExYrQGmHixZRG//qUGk20Ta159nAkbIWuCgLqR1wQKjHtNB59f39jAR77dbLJtqADpwdYllmW96X5m7+L+zqRJ0ET74cdEgtgkUATaSEu2PQYD+HhnEs7pXSD3TT7yrevDtg+fAZT6IXLzUZfb8MluHlo9J6wKMCkB1L0QCQLqhkrABJUyHvyjGxI41dQDoAsMC1APhtUJXAOMDy67pEG57wJwPJvuczIL19PNz0+YNCo91HYPMR6BrAkC6vrGU8TWJmrZvgUG8PHOJE5f0AdwlydYBi5dRi1P/UtXL3AGcFTmNmY4kynyxVFngi0yE0SeCZgYKePBz7/yWXUV5WlAg7o1qG7wIUBhnaZTX3Hd8V3GEqx59XGRwFgCJsZmauk1W/Ad3ZBA2u4F0O2bh2ldUH2tADy02gFh+VSr/CXYYbwwzJ0dbIJIEFCXFQEbjQf/eGeSz9o7AXQH5FnJPRtsXQytAOmJ01cB7HmF+3ZKDgfxScAEpKhlh/G0z2ONPSDuCslzHq6wrtTF0R8CKLvIsFMyE1QuweQrvy/CK592AtRtlMeyF+liaQUg0MXT8UI7JTNB+RIwkUpRy07zV/5oY+5UzzQP4WJdPL0AhAUROyULw+gSMBFvppbdxgs+PotegLsj5YFq0sXUCqBYzS0IVK3DAfN9+HxKoAi0yXjwj3cm+SxPLvgi5QECbhrRrwEKbkSOJEG0w0HHyKOfw5mACfwA3bDrURiQm/bn9YBLp/2QPEXlpQRfByh/epPDgb4uM5CiG579AwzITfvcC9ZP+7ryguZoCH8vQCSIlie4jQzilB1l8MezvWAVOu3rysMkCBDAcwwQCaLl8W/j5ODvjTD4bu4Kn2lbNOUq4LmikBkg8vQmEvjHYwDlDb5v3qgS6A0wuCFEJKhQAgYoZbdGGPzT7vQxX5s3qgT+hCwCS74RCaLlYYAjDn7ac54f1r/KJQg/BMy2BPV7ZxGDkLJb90Uc/MA3dnzymkigx+wQMJsS1OftZQyiiIM/0cvM3VW5sygAs7MAkWCq3EACBquIg3+mlxlmb+xo85YngflZgEgwVR4gAYM5Zbe9YD74Y2d6WVG3wf6qQIJyzgKm6ogEhhIwGNEHf+pOntK2xCuBP4aXgkWCEAkYiDj4o+PTgx9tf8UqQYRLwSKBRgIGIk77+cGP96aSAAnKuhDkdylYJCi+wkeMlN32UoTBP9XL8FzkmQkJ4r0ULBLk535iStkrIgz+yVO9zFQ47U/HC21jRRJoKPNS8OdeAiZW0QefJi/yxLu/DOv6EyhAcLKqS2B+Z1H74ceY+LsA3BmQwAXT3faKQbPB7+9M8smxnUxF1/ZrRILQQ8AsStDlNnzSZy7ByBMErAPwWRUl+BTE3c7K/U+YtIn7O5O8QPVx7lk9szxVkaDCdwPrRQJnzeF+J0uLQRiqggQHbLYXO8sPPG/Sltzgu7nBjypb3BKUtwiMkqx2JKC1w+83tB9eQ4SvgdXxSiVg4G9gvtNZeaCDVr30T5M2cH9nMjvf7VNMnnv4ZlkCDSFXAutTAgBw2g9vd14ZuZqgbgewF4R0BAkmAN4DVl91Vqy6xlk11GOaNz/4ALpyebz9mC0J9DiBv2UAxJh+ZJnBnH8E2lPOPPkIdOG24Pyj1n7besrN8uQlMH40nR6CAkb6APTxcFujm6E2gJcy4UpiuoSZz7csCww+BeYPCXRMZa0/O4n0CC0/PJaL8rJJqlyr+zuT2fmZPoC6vP3LdTnfD32fY95fRXX9CRZgKl5NSbCHh1avp/aDp0Lb7mFyQF+Y/Bc7PNzWmGW3D4y1QGn/ZlWCgI+BMLsQFHnaqer09mXXHR/iF2+8KLjtMwcPdCzMqjkvAmrtdGFp/2btcBDLPYG1JUFLxnJfz+xfujy8/dUl/Ur70mxCvQZgWa4kuH+zJ4E/5jeEREk2AxIQ8EWAhzL7W39i+glmccJHNySyh9p/ajENA3R5lP7VkgTVejJopmYCB1C/cE86b7mDrZ1BXYmTzKH2DvWf//6FgZ8D7FlH1aoEeqr5ZNBMSQAwX8nM/ZnB1oHMwNK1qBKZQ+03uS+vPkDMA0zc7NuPOpMg/Cwgn6ziU5HCbauz2kUHgI7MwNI3QXjScdV2uuk1o4s32q4PL79UuXQnYN3FSl1b+Elemn5E6N9MnB1A6c8CQgSIcXBmSoJc4XVg/Na17d9kBlqPgPgQwTrkcvZosin7DrW8kfHtbU9zYuLCpssd2M1MaiVAK7MuLfY0wnxwakoC/VmAXoCp+nUrAQC2AFoCpiVM/H2bbLj/s9304LITBBoFYTy3Hc1joNEFfcEmOAw1FY+ZPZ9jWM8S+BMwA6gqDs6MSlBc1yHg0uK8lN/xPm2pfwn0zPSTQZ66RTGqlie4bmle/7bUwC3nZcUrqObDbDwZJBLMtAQBGP7JGJFgOty5JcFsPhkkEtSABAaPh4sE54YE/oS/FyASaNtyLkhQ9tvBIkE+XB1IUP6DIWUkEwkixAsoj1sCDfpPCjX8oEiRIB+uPiUIeTCkgk6JBBHiBZTHIkEFdwSJBLq89SaBP0Z3BIkEurx1IkEAWgEswtnYOiUSRIgXUF6+BOPQoP+bQYzR4gaIBLq8NS/BGDQE/MUQdcJvx4sEury1KwEzPoAGvQCMY4XJRIJ6lcAmOgYNWgEaks7bAM4UJhMJ6lCCcSyYF10AuvnvEwBGSpOJBPUkAQHD1NybhoaQdwNVf9iOFwl0eWtDAibuRwCBAri2tRVgVySoWwlcy7G3I4BAAc5f985HYNqjTyYS1LQEjN10Q/+/EUDopWBL8S/BBS0sSiYS1KoECvg1QggVIHH7e38FsCM4mUhQcxIwtiVWvPQGQjC6KVRx5gcAj4kE0erOogSjNuFBGGAkwNz1H35ARJvCd6ZIUBsSUIqW7z8BAwxvCweSt737DIAtIkGNS8D0sLNi/5MwxFgAAEi6790Hxm6RoFYlwD476z6ACEQSgO5ANpnIfAOEfpGg5iR4zp479w5qP+giApEEAAC65cR48uMLb4UcDsqqWxUJCI/YWXUbtezVvu+vI/jZ4RDO9F16FxH9HqDG6UiekFNPq5KnyJuSPF+KygPjBdclw7ZUN09w3dK8/m0J3l88CtD9zqqDW1EmkWcAL+etf/9J5WavYaAHcrEoUt0KZwIG8zbbTlxTyeADFc4AXtI7LrteWfgxCLcC5MhMUJWZwAVot2L6VaL94BHEQGwC5Dn17OUXO4q/DuBmgNoAzM1lEgl0dQMlIBoHMMxM/Q0J9xlqG/kYMRK7AF64pzmRTo5fjSyuYuJLCHYjE8/zHnkKG2AVfAltpuVzBLN8AxTG19XV1fPdtnT76c10u9XS/NoTh+g0M8Ys0IdZpmOJpvG3dZ9pJAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAge/g9FKEN4XJGX9QAAAABJRU5ErkJggg==`,"../assets/images/faasi.png":`/assets/faasi-n_wCCDDp.png`,"../assets/images/festival.png":`/assets/festival-CkxMbovF.png`,"../assets/images/fruits1.png":`/assets/fruits1-F_5CNNQF.png`,"../assets/images/fruveto-hero-mobile.png":`/assets/fruveto-hero-mobile-BNgSpaFu.png`,"../assets/images/fruveto-hero-mobile1.png":`/assets/fruveto-hero-mobile1-CWyV9udn.png`,"../assets/images/fruveto-hero.png":`/assets/fruveto-hero-CVNYG1os.png`,"../assets/images/gym.png":`/assets/gym-I0x1yVOL.png`,"../assets/images/hygienic-kitchen.png":`/assets/hygienic-kitchen-BgY62cu4.png`,"../assets/images/large-combo.png":`/assets/large-combo-Btc7h3CV.png`,"../assets/images/large-trial.png":`/assets/large-trial-DY7gpV_m.png`,"../assets/images/location.png":`/assets/location-DvrKcCAQ.png`,"../assets/images/login-page-img.png":`/assets/login-page-img-PKjpW2q7.png`,"../assets/images/login-page-img1.png":`/assets/login-page-img1-DBggpi_N.png`,"../assets/images/login-page-img2.png":`/assets/login-page-img2-DEauzm2q.png`,"../assets/images/login-page-img3.png":`/assets/login-page-img3-hE-SMBxP.png`,"../assets/images/mini-combo.png":`/assets/mini-combo-CuNQo_HK.png`,"../assets/images/mini-trial.png":`/assets/mini-trial-oUpTGkEk.png`,"../assets/images/money.png":`/assets/money-Clot4ZHc.png`,"../assets/images/our-story.png":`/assets/our-story-C13Xcm-s.png`,"../assets/images/plant.png":`/assets/plant-D063oJE4.png`,"../assets/images/premium-sourcing.png":`/assets/premium-sourcing-CayteURb.png`,"../assets/images/safe-packaging.png":`/assets/safe-packaging-DmEACa-i.png`,"../assets/images/truck.png":`/assets/truck-8UrEA24m.png`,"../assets/images/whatsapp.png":`/assets/whatsapp-BBnuT-pF.png`,"../assets/logo.png":`/assets/logo-dMQb27pQ.png`,"../assets/logo1.png":`/assets/logo1-BQAgI5qa.png`,"../assets/logo2.png":`/assets/logo2-ChpN84XP.png`,"../assets/logo3.png":`/assets/logo3-CwSzjpNl.png`,"../assets/logo4.png":`/assets/logo4-nIuA-d0w.png`,"../assets/logo6.png":`/assets/logo6-Bel5H1LL.png`,"../assets/logo7.png":`/assets/logo7-CgJVTvgy.png`,"../assets/offer.png":`/assets/offer-Dzs2neQX.png`,"../assets/tata-cliq-fashion-logo.webp":`data:image/webp;base64,UklGRtQLAABXRUJQVlA4WAoAAAAgAAAA6wAAcwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg5gkAAFA2AJ0BKuwAdAA+MRiKQ6IhoRJLTGwgAwSyt34+TNWCB/ANK65n+QH5K/I7UH6z999oRIF6fe8f4L8zP8b7GfsL/KP+K9wD9M/7N9snwk+o7+H/5b1Afqp/hP8h7Jv9u9gHoAfpl1hv7Y+wB/Mf776o/+q/aH4IP2Y/63+z+AX+b/07/hfnxogH9G7Nf6h+N3W1+efWXj1RIPkn2w+3fkv+S/yJ/lvCX1JeoF6u/tn5VcFIAD8Z/p/+1/L3zsv6T8ZvcDvT/zP/M/kt6yXhXUA/yP/p/7x6+P+r90vt6/O/8t/xPcM/lv9T/2/94/d//G+Az0Tv1eGMMMVBTz0+9ZUzOyDFQU8aH6uZCfJp4MQJHI+88Kioe1lTKkn0V3ktKJ3XUd9kvDLbmHwizM4/ZK4f2x9zmtRgOuKno3Gr6Ua571RpXIZ4bsQ53wyTXyupObG58SrDk4PndY5Ky6JCqpEYN5kzMM9MI2ET7PgMmDal30uZCnvje1sTjPEhOzAnMbKu6xmcOu3JrxVaze4Tatq6RhejJlbIjbmFAZFqeQV3O/hg7RZUzSiz+Kgp56fesqZnZBioKeen3qYAAP7/4h0AJT/y8EtxR25mPyH5WJ+LZ/v1njqwrDLTrY/8wbR5z8Th3Ti2qdHrHIRy7Hy4E2/qv5mpnw/xVFvo7V4rfrJJgTxLpP1Q9I7inlpooNu6p2RD3HA0cArt9jzS3NHNRMSz/7W+f/Dzl6tVTTuTxyeitr8WifWWDX4yXMTngsVR6sKxeTsOnL++YOVw0bNfeo02hdoXkU7KaHB3ye9DnJDpQ6mX9tH+CxmLeVZbg9DpPnezhhyYHOhoSZspMgeVcSaUC3rcFI5C9mC3KUaXGAm2HJGl4Mns7d/gSiLdwG7TfEGxBNMM/sPggVp/6c7XzNSzPtaberhx6S9OPUyzbL5Sn4QXKifHdJqCfRcnn/w/Qz7tE4In8pOhx59GN+ee582EzvZroZ09Ks5ipBWn/KC0M3nOTREW6OZOFIt4E5GQkerMQCSp0C5LpgMMs8/lxjVnEx0Vv8M47037fYPj7Er/S5kYtN/6MjZRos5QNAkyzyXZsbMyYJ6/d9qZuw8blyfKgSrBTr2OWn2ecVdiE2JVApSboTBa5vUWOpFRHC2TeRjc59gcuAPHNoTcMBeplfbyKX9GLLaZLc7n48V+GXhTC4c6TuxXugZ4APn+U3CY4gDTKSKnJfTYzfY9bNkdgL79bW8SAt5ZBsuMgLZQiYo8X1VLhkaLIEItM1nSmYSAp0vPa3sBFQG2lMoy1y1BuRB+JtT1XkDJg6CkY6zOJ8TY1EtU/uyOyZjuErGNDAdz8K9rfYHE5ielywdSCfunKe/P8LcH+GsWFXXuVqF01kQQyKWaez1H6f0jhHn6zpGO0HZGF6REnPFDYheggfUbr0Jzof+UyJG8J2GXZvoN4R99/Aqrfo0mBXqxm9gg+W9f5PbXl45M/GZk4ekkz9nAz/v/eyJrC3IvI3/N5E6i+/fZYpjrg5PS5w4lES3KF9++zFLxxlzjsax31mXVx6fWu/E3iD9tRSe91Yrb/YNJRae7kHqll3pd3rsrLhwNqJC3eqU8DNNJkxK/bt+T5yhYojGE+9NVADjfx6hNBT0TyQgsRtgpQR2Iqo+ew88jNIJbdI9kwhKia0Geoyc6jdDIqeLEbv1WWrOk9MUtjBcTMfaC284TjgCFwHWynTvC/Xxpy+PWvYmFHXYAPLNNE+cxR4vvMUtwo7n0HJB16pzJguL8Z5SIdthwlnoXXdWKVANf/f5kKoqXAa3RrFyzTkl+GhxwD3Lt+m23vTJP3Ofnr03l1ZHk4g8yKnYkn6RchSbdPT2cM6O0NSC5X+hY8Fu66fqQZLp2q9imGNvRyyZCdvytZ9hHQ65h8ZS/g3kEe8M9Pd9TT05fJ//FrRkg8tXeUxfv1W520i7CAOUg6BopuVOvyYqgypjqwR+Pp6E/8sKPgDPfqSATxXedaST30lVWnjiu+hWwNMaGunp92tI7hyKI2x/tMYTqOBBZ6iDfxs2vVtqf465dIORtHdU9sEOnugA2rwNbgXxN1N/icy5AGinn3/7DrQ6N+XzJKwPLHnC4ZT3tIKUpEy9OIBD7I/tLn7f0q9w0YNrb4BfOprREBHZOucrX7xQ9jg1DRBCkI2OvtoxmGxarWm92aSZKX9Nb0/JD1fXHWM2dlRRTinMSgSVNaRhDMjdi+H0t+3kQ3878GckOtOmFTl+BqwwRm28q74bwb6/gZiN+ckp5ZUf+pImyotGgrf5riMJZJDJS4/PpMXKrpUvZnOcVSd6so1G6ktu5Th0b8aHK8tDAI5QRPiOBrWr7bUbvxy6z6DzndO9JoktHS0d9uE1fyF5BCfb19hXtz4uk0PBc7bxVRq3Y1q3NVa21b7eauf3mwitqeuhIrGFg0V7VHeuxgRNb2DuPSe8yFT7272ibv/z0UzIcKTqHmohqBaMIm0RKCQ4CGVYzwt2BPW5YYLJ39hZNeX4+RJEMlquiFIHEBkOdQG+en7ZPxcXg8sq1w0XoLKuiUsR23aK5XwY79Vxs1medJ1qidM//nHUR5kneT5RzGQHDBs6x94ahB/Ea46SofZv0/2nt/OnaizjrKVKseAKhfUaoFHrT9sIV0H3Gh1lsUTP0l51pj4G88PZhkqPx3zxVpdig8sCE6MlunjMrLTrWkx7yfyEsSki6iCavjfDiNSN5uzzW5smRXZehn3JBhJA6USNbJuAeWU0CSXsrurIIfZwoiQFL8nbeNO8ccXoo+gdkeD9tVdqLXPcwz+hI+Jjy+6Qn+UefGPi78AnE/801ADuKZ1A3jHUP4Gdf/aC4+UObMuW5BY+Z0/mJIUn08dvoi72Pa/6l95hHbetqWSFRQjhJJKtBCHL5YilNM8mZVp2PvkBbGgk4Q/SfwphMQqw4EsXFwa4/G9H4IcsYU+EvbHPNJMuN+WznN303R7iaxQYjJlzBK8Hn2GfcDGQL3l9Oc/UCJH0y7o+oC+4pBFZe/FrkLR/kXDWcp1EdscnNtuVeiQJAbp2+0Fyi6jU7ToFk7MHSjdL6Uxz9LLM6pNK1WpE/d+Uz3ujfMPwA++ixq00YfIJo6cyjg3Fnv/+PPgI1AiNI7i8whcsn2zWIw8Qc3VAE3Mo3ZS62+c/WbLSlOgpzurZJ/Cg5BcMYg1VK2PTL6yFg6xogrFesCPTh+LaDXgS8wg7YFtYxe3/Enihg3vHDrdIpprRr2naSVQHFe6gm8DEwK4tFLQuY7ut+NaIOIW/bDzVKS6Evy+tUWJdf3NhVxjW33uX2T0SFGyUJzNKfJS1H4X5V21FBjHnyToSPAfDpJI5cnc8Qr1Yu4H3oDmsxaIIAAAAAAAAA`})).find(([e])=>/contact(?:[-_ ]?us)?|support|help/i.test(e))?.[1]||``,Mu=`
  :root{
    --contact-olive:#751f2b;
    --contact-olive-hover:#590f1b;
    --contact-olive-soft:#faf0ed;
    --contact-page:#fbf6ee;
    --contact-border:#e7d6ba;
    --contact-text:#302226;
    --contact-muted:#75676b;
    --contact-danger:#9b281d;
  }

  .contact-page{
    min-height:70vh;
    width:100%;
    padding:24px clamp(20px,3.6vw,56px) 48px;
    background:var(--contact-page);
    color:var(--contact-text);
    font-family:"EB Garamond",Georgia,serif;
  }

  .contact-shell{
    width:100%;
    max-width:none;
    margin:0;
    display:grid;
    grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);
    gap:24px;
  }

  .contact-copy,
  .contact-form-card{
    padding:clamp(22px,4vw,38px);
    border:1px solid var(--contact-border);
    border-radius:22px;
    background:#fff;
    box-shadow:0 16px 42px rgba(51,55,27,.08);
  }

  .contact-form-card{
    display:flex;
    flex-direction:column;
    align-self:stretch;
  }

  .contact-copy{
    position:relative;
    min-height:680px;
    padding:0;
    overflow:hidden;
    display:flex;
    flex-direction:column;
    background:
      radial-gradient(circle at 12% 8%,rgba(255,255,255,.11),transparent 24%),
      linear-gradient(145deg,var(--contact-olive),var(--contact-olive-hover));
    color:#fff;
    isolation:isolate;
  }

  .contact-copy::before{
    content:"";
    position:absolute;
    width:260px;
    height:260px;
    top:-115px;
    right:-95px;
    z-index:-1;
    border:1px solid rgba(255,255,255,.12);
    border-radius:50%;
  }

  .contact-copy::after{
    content:"";
    position:absolute;
    width:170px;
    height:170px;
    left:-85px;
    bottom:120px;
    z-index:-1;
    border:1px solid rgba(255,255,255,.08);
    border-radius:50%;
  }

  .contact-copy-content{
    padding:clamp(26px,4vw,42px) clamp(24px,3vw,38px) 22px;
  }

  .contact-copy h1{
    margin:10px 0 18px;
    max-width:430px;
    font-size:clamp(2.65rem,5vw,4.8rem);
    line-height:.9;
    letter-spacing:-.045em;
  }

  .contact-kicker{
    color:inherit;
    font-size:.78rem;
    font-weight:900;
    letter-spacing:.1em;
    text-transform:uppercase;
  }

  .contact-form-card > .contact-kicker,
  .contact-form-card h2,
  .contact-field label{
    color:var(--contact-olive);
  }

  .contact-form-card h2{
    margin:8px 0 28px;
  }

  .contact-image-stage{
    position:relative;
    width:100%;
    flex:1;
    min-height:0;
    margin:0;
    padding:10px 18px 22px;
    overflow:hidden;
    display:flex;
    align-items:center;
    justify-content:center;
    background:transparent;
  }

  .contact-image-stage::before,
  .contact-image-stage::after{
    display:none;
  }

  .contact-image-stage img{
    width:auto;
    max-width:100%;
    height:420px;
    max-height:calc(100% - 8px);
    display:block;
    object-fit:contain;
    object-position:center;
    flex:0 0 auto;
    transform:none;
    transition:none;
  }

  .contact-image-stage:hover img{
    transform:none;
  }

  .contact-image-badge{
    position:absolute;
    top:24px;
    left:30px;
    z-index:3;
    display:inline-flex;
    align-items:center;
    gap:8px;
    padding:9px 13px;
    border:1px solid rgba(255,255,255,.28);
    border-radius:999px;
    background:rgba(51,55,27,.7);
    color:#fff;
    font-size:.75rem;
    font-weight:900;
    letter-spacing:.045em;
    backdrop-filter:blur(10px);
    -webkit-backdrop-filter:blur(10px);
  }

  .contact-image-badge::before{
    content:"";
    width:8px;
    height:8px;
    border-radius:50%;
    background:#efd9a9;
    box-shadow:0 0 0 4px rgba(223,233,188,.14);
  }

  .contact-image-caption{
    position:absolute;
    left:30px;
    right:30px;
    bottom:32px;
    z-index:3;
    display:flex;
    align-items:flex-end;
    justify-content:space-between;
    gap:16px;
    color:#fff;
  }

  .contact-image-caption strong{
    display:block;
    max-width:300px;
    font-size:clamp(1.25rem,2vw,1.7rem);
    line-height:1.05;
  }

  .contact-image-caption span{
    display:inline-flex;
    flex:0 0 auto;
    padding:7px 10px;
    border:1px solid rgba(255,255,255,.22);
    border-radius:999px;
    background:rgba(255,255,255,.1);
    color:rgba(255,255,255,.86);
    font-size:.7rem;
    font-weight:800;
    backdrop-filter:blur(8px);
    -webkit-backdrop-filter:blur(8px);
  }

  .contact-form{
    width:100%;
    flex:1;
    display:grid;
    grid-template-columns:minmax(0,1fr) minmax(0,1fr);
    column-gap:14px;
    row-gap:clamp(18px,2.2vh,28px);
    align-items:start;
    align-content:space-between;
  }

  .contact-field{
    min-width:0;
    display:grid;
    align-content:start;
    gap:7px;
  }

  .contact-field.full{
    grid-column:1/-1;
  }

  .contact-field label{
    font-weight:800;
  }

  .contact-field input,
  .contact-field textarea{
    width:100%;
    box-sizing:border-box;
    padding:12px 13px;
    border:1px solid var(--contact-border);
    border-radius:11px;
    outline:none;
    background:#fff;
    color:var(--contact-text);
    font:inherit;
    transition:border-color .18s ease,box-shadow .18s ease,background-color .18s ease;
  }

  .contact-field input{
    height:48px;
    min-height:48px;
  }

  .contact-field input:focus,
  .contact-field textarea:focus{
    border-color:var(--contact-olive);
    box-shadow:0 0 0 3px rgba(51,55,27,.12);
  }

  .contact-field input:disabled{
    background:#f1f2eb;
    color:#636855;
    cursor:not-allowed;
  }

  .contact-field textarea{
    min-height:190px;
    resize:vertical;
  }

  .contact-field.full{
    width:100%;
  }

  .contact-email-actions{
    min-height:40px;
    display:flex;
    flex-wrap:wrap;
    align-items:flex-start;
    gap:8px;
    margin-top:0;
  }

  .contact-otp-panel{
    grid-column:1/-1;
    display:grid;
    gap:12px;
    padding:15px;
    border:1px solid #d5dbc8;
    border-radius:14px;
    background:var(--contact-olive-soft);
  }

  .contact-otp-head{
    display:flex;
    align-items:flex-start;
    justify-content:space-between;
    gap:12px;
  }

  .contact-otp-head strong{
    display:block;
    color:var(--contact-olive);
  }

  .contact-otp-head small{
    display:block;
    margin-top:3px;
    color:var(--contact-muted);
    line-height:1.4;
  }

  .contact-otp-row{
    display:grid;
    grid-template-columns:minmax(0,1fr) auto;
    gap:9px;
  }

  .contact-otp-input{
    width:100%;
    min-height:44px;
    box-sizing:border-box;
    padding:10px 13px;
    border:1px solid #cbd2bd;
    border-radius:10px;
    outline:none;
    background:#fff;
    color:var(--contact-text);
    font:inherit;
    font-size:1.05rem;
    font-weight:800;
    letter-spacing:.22em;
  }

  .contact-otp-input:focus{
    border-color:var(--contact-olive);
    box-shadow:0 0 0 3px rgba(51,55,27,.12);
  }

  .contact-otp-actions{
    display:flex;
    flex-wrap:wrap;
    gap:8px;
  }

  .contact-small-btn{
    min-height:40px;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    padding:8px 13px;
    border:1px solid var(--contact-olive);
    border-radius:10px;
    background:#fff;
    color:var(--contact-olive);
    font:inherit;
    font-size:.84rem;
    font-weight:850;
    cursor:pointer;
    transition:background-color .18s ease,border-color .18s ease,color .18s ease;
  }

  .contact-small-btn.primary{
    background:var(--contact-olive);
    color:#fff;
  }

  .contact-small-btn:hover:not(:disabled){
    background:var(--contact-olive-soft);
  }

  .contact-small-btn.primary:hover:not(:disabled){
    border-color:var(--contact-olive-hover);
    background:var(--contact-olive-hover);
  }

  .contact-small-btn:disabled{
    cursor:not-allowed;
    opacity:.58;
  }

  .contact-verified{
    grid-column:1/-1;
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:12px;
    padding:12px 14px;
    border:1px solid #cfd7be;
    border-radius:12px;
    background:var(--contact-olive-soft);
    color:var(--contact-olive);
    font-size:.9rem;
    font-weight:800;
  }

  .contact-submit{
    grid-column:1/-1;
    min-height:46px;
    border:1px solid var(--contact-olive);
    border-radius:12px;
    background:var(--contact-olive);
    color:#fff;
    font:inherit;
    font-weight:900;
    cursor:pointer;
    transition:background-color .18s ease,border-color .18s ease,opacity .18s ease;
  }

  .contact-submit:hover:not(:disabled){
    border-color:var(--contact-olive-hover);
    background:var(--contact-olive-hover);
  }

  .contact-submit:disabled{
    cursor:not-allowed;
    opacity:.58;
  }

  .contact-alert{
    grid-column:1/-1;
    padding:11px 13px;
    border:1px solid #d4dac6;
    border-radius:10px;
    background:var(--contact-olive-soft);
    color:var(--contact-olive);
  }

  .contact-alert.error{
    border-color:#f0c8c3;
    background:#fff0ef;
    color:var(--contact-danger);
  }

  .contact-verification-note{
    grid-column:1/-1;
    margin:-2px 0 0;
    color:var(--contact-muted);
    font-size:.82rem;
    line-height:1.5;
  }

  @media(max-width:760px){
    .contact-page{
      padding:20px 16px 40px;
    }

    .contact-form-card{
      display:block;
    }

    .contact-shell{
      grid-template-columns:1fr;
    }

    .contact-copy{
      min-height:auto;
    }

    .contact-image-stage{
      min-height:340px;
      padding:8px 16px 20px;
    }

    .contact-image-stage img{
      height:320px;
      max-height:none;
    }

    .contact-form{
      grid-template-columns:1fr;
      row-gap:16px;
      align-content:start;
    }

    .contact-field.full,
    .contact-submit,
    .contact-alert,
    .contact-otp-panel,
    .contact-verified,
    .contact-verification-note{
      grid-column:auto;
    }
  }

  @media(max-width:480px){
    .contact-page{
      padding:18px 12px 34px;
    }

    .contact-copy,
    .contact-form-card{
      border-radius:17px;
    }

    .contact-copy-content{
      padding:24px 18px 18px;
    }

    .contact-image-stage{
      min-height:270px;
      margin:0;
      padding:4px 10px 16px;
    }

    .contact-image-stage img{
      width:auto;
      max-width:100%;
      height:250px;
      max-height:none;
      object-fit:contain;
    }

    .contact-image-caption{
      left:20px;
      right:20px;
      bottom:22px;
      align-items:flex-start;
      flex-direction:column;
      gap:9px;
    }

    .contact-image-caption strong{
      max-width:240px;
      font-size:1.2rem;
    }

    .contact-otp-row{
      grid-template-columns:1fr;
    }

    .contact-otp-row .contact-small-btn{
      width:100%;
    }

    .contact-verified{
      align-items:flex-start;
      flex-direction:column;
    }

    .contact-email-actions,
    .contact-otp-actions{
      width:100%;
    }

    .contact-email-actions .contact-small-btn,
    .contact-otp-actions .contact-small-btn{
      flex:1;
    }
  }
`,Nu={full_name:``,email:``,phone:``,subject:``,message:``};function Pu(){let[e,t]=(0,x.useState)(``),[n,r]=(0,x.useState)(!1),[i,a]=(0,x.useState)(Nu),[o,s]=(0,x.useState)(!1),[c,l]=(0,x.useState)(!1),[u,d]=(0,x.useState)(``),[f,p]=(0,x.useState)(!1),[m,h]=(0,x.useState)(!1),[g,_]=(0,x.useState)(``),[v,y]=(0,x.useState)(5),[b,S]=(0,x.useState)(null),[C,w]=(0,x.useState)(0),[T,E]=(0,x.useState)(``),[D,O]=(0,x.useState)(``);(0,x.useEffect)(()=>{let e=!0;return fetch(`/react/api/support/session`,{credentials:`include`,headers:{Accept:`application/json`}}).then(async n=>{let i=await n.json().catch(()=>({}));if(!n.ok||i.success!==!0)throw Error(`Unable to initialise the contact form.`);if(!e)return;r(!!i.authenticated),t(i.csrf_token||``);let o=i.user?.email||``;a(e=>({...e,full_name:e.full_name||i.user?.full_name||``,email:e.email||o,phone:e.phone||i.user?.phone||``}));let s=i.contact_otp;s?.verified&&s.verified_email&&o&&s.verified_email.toLowerCase()===o.toLowerCase()?(p(!0),h(!0),_(s.masked_email||s.verified_email),y(s.expiry_minutes||5)):s?.pending&&o&&(p(!0),h(!1),_(s.masked_email||o),y(s.expiry_minutes||5),S(typeof s.remaining_attempts==`number`?s.remaining_attempts:null),w(Math.max(0,Number(s.resend_seconds||0))))}).catch(t=>{e&&O(t instanceof Error?`${t.message} Refresh and try again.`:`Unable to initialise the contact form. Refresh and try again.`)}),()=>{e=!1}},[]),(0,x.useEffect)(()=>{if(C<=0)return;let e=window.setInterval(()=>{w(e=>Math.max(0,e-1))},1e3);return()=>window.clearInterval(e)},[C]);let k=(e,t)=>{a(n=>({...n,[e]:t}))},A=()=>{d(``),p(!1),h(!1),_(``),S(null),w(0),E(``),O(``)},j=async()=>{if(c)return;let n=i.full_name.trim(),r=i.email.trim();if(n.length<2){O(`Enter your name before requesting an OTP.`);return}if(!r||!r.includes(`@`)){O(`Enter a valid email address before requesting an OTP.`);return}if(!e){O(`Security token is not ready. Refresh the page and try again.`);return}l(!0),O(``),E(``);try{let a=await fetch(`/react/api/support/contact/request-otp`,{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-CSRF-Token":e},body:JSON.stringify({full_name:n,email:r,phone:i.phone,csrf_token:e})}),o=await a.json().catch(()=>({}));if(o.csrf_token&&t(o.csrf_token),!a.ok||o.success!==!0)throw o.retry_after_seconds&&w(Math.max(0,Number(o.retry_after_seconds))),Error(o.message||`Unable to send the verification OTP.`);d(``),p(!0),h(!1),_(o.masked_email||r),y(o.expiry_minutes||5),S(typeof o.max_attempts==`number`?o.max_attempts:null),w(Math.max(0,Number(o.retry_after_seconds||0))),E(o.message||`Verification OTP sent successfully.`)}catch(e){O(e instanceof Error?e.message:`Unable to send the verification OTP.`)}finally{l(!1)}},M=async()=>{if(c)return;let n=u.trim();if(!/^\d{6}$/.test(n)){O(`Enter the six-digit OTP sent to your email.`);return}l(!0),O(``),E(``);try{let r=await fetch(`/react/api/support/contact/verify-otp`,{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-CSRF-Token":e},body:JSON.stringify({otp:n,csrf_token:e})}),i=await r.json().catch(()=>({}));if(i.csrf_token&&t(i.csrf_token),!r.ok||i.success!==!0)throw typeof i.remaining_attempts==`number`&&S(i.remaining_attempts),(i.code===`otp_expired`||i.code===`maximum_attempts`||i.restart_required)&&d(``),Error(i.message||`Unable to verify the OTP.`);h(!0),S(null),E(i.message||`Email verified successfully.`)}catch(e){O(e instanceof Error?e.message:`Unable to verify the OTP.`)}finally{l(!1)}};return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`style`,{children:Mu}),(0,W.jsx)(`main`,{className:`contact-page`,children:(0,W.jsxs)(`div`,{className:`contact-shell`,children:[(0,W.jsxs)(`section`,{className:`contact-copy`,children:[(0,W.jsxs)(`div`,{className:`contact-copy-content`,children:[(0,W.jsx)(`span`,{className:`contact-kicker`,children:`Rudraamshika support`}),(0,W.jsx)(`h1`,{children:`Contact us`})]}),ju?(0,W.jsxs)(`div`,{className:`contact-image-stage`,children:[(0,W.jsx)(`img`,{src:ju,alt:`Rudraamshika customer support`}),(0,W.jsx)(`div`,{className:`contact-image-badge`,children:`We're here to help`}),(0,W.jsxs)(`div`,{className:`contact-image-caption`,children:[(0,W.jsx)(`strong`,{children:`Customer support for every Rudraamshika order.`}),(0,W.jsx)(`span`,{children:`Email verified support`})]})]}):null]}),(0,W.jsxs)(`section`,{className:`contact-form-card`,children:[(0,W.jsx)(`span`,{className:`contact-kicker`,children:`Send a message`}),(0,W.jsx)(`h2`,{children:`How can we help?`}),(0,W.jsxs)(`form`,{className:`contact-form`,onSubmit:async n=>{if(n.preventDefault(),!o){if(!m){O(`Verify your email with the OTP before sending your message.`);return}s(!0),O(``),E(``);try{let n=await fetch(`/react/api/support/contact`,{method:`POST`,credentials:`include`,headers:{Accept:`application/json`,"Content-Type":`application/json`,"X-CSRF-Token":e},body:JSON.stringify({...i,csrf_token:e})}),r=await n.json().catch(()=>({}));if(r.csrf_token&&t(r.csrf_token),!n.ok||r.success!==!0)throw(r.code===`email_verification_required`||r.code===`email_verification_mismatch`)&&(h(!1),p(!1),d(``),_(``)),Error(r.message||`Unable to send your message.`);E(`${r.message||`Your message has been received.`}${r.contact_number?` Reference: ${r.contact_number}`:``}`),a(e=>({...e,subject:``,message:``})),d(``),p(!1),h(!1),_(``),S(null),w(0)}catch(e){O(e instanceof Error?e.message:`Unable to send your message.`)}finally{s(!1)}}},children:[(0,W.jsxs)(`div`,{className:`contact-field`,children:[(0,W.jsx)(`label`,{htmlFor:`contact-name`,children:`Name`}),(0,W.jsx)(`input`,{id:`contact-name`,required:!0,value:i.full_name,onChange:e=>k(`full_name`,e.target.value)})]}),(0,W.jsxs)(`div`,{className:`contact-field`,children:[(0,W.jsx)(`label`,{htmlFor:`contact-email`,children:`Email`}),(0,W.jsx)(`input`,{id:`contact-email`,required:!0,type:`email`,disabled:f,value:i.email,onChange:e=>k(`email`,e.target.value)}),f?null:(0,W.jsx)(`div`,{className:`contact-email-actions`,children:(0,W.jsx)(`button`,{className:`contact-small-btn primary`,type:`button`,disabled:c||!e,onClick:()=>void j(),children:c?`Sending…`:`Send OTP`})})]}),f&&!m?(0,W.jsxs)(`div`,{className:`contact-otp-panel`,children:[(0,W.jsx)(`div`,{className:`contact-otp-head`,children:(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Verify your email`}),(0,W.jsxs)(`small`,{children:[`Enter the six-digit OTP sent to`,` `,g||i.email,`. It expires in`,` `,v,` minute`,v===1?``:`s`,`.`,b===null?``:` ${b} attempt${b===1?``:`s`} remaining.`]})]})}),(0,W.jsxs)(`div`,{className:`contact-otp-row`,children:[(0,W.jsx)(`input`,{className:`contact-otp-input`,"aria-label":`Six-digit email OTP`,autoComplete:`one-time-code`,inputMode:`numeric`,maxLength:6,placeholder:`000000`,value:u,onChange:e=>d(e.target.value.replace(/\D/g,``).slice(0,6))}),(0,W.jsx)(`button`,{className:`contact-small-btn primary`,type:`button`,disabled:c||u.length!==6,onClick:()=>void M(),children:c?`Verifying…`:`Verify OTP`})]}),(0,W.jsxs)(`div`,{className:`contact-otp-actions`,children:[(0,W.jsx)(`button`,{className:`contact-small-btn`,type:`button`,disabled:c||C>0,onClick:()=>void j(),children:C>0?`Resend in ${C}s`:`Resend OTP`}),(0,W.jsx)(`button`,{className:`contact-small-btn`,type:`button`,disabled:c,onClick:A,children:`Change email`})]})]}):null,m?(0,W.jsxs)(`div`,{className:`contact-verified`,role:`status`,children:[(0,W.jsxs)(`span`,{children:[`✓ Email verified: `,g||i.email]}),(0,W.jsx)(`button`,{className:`contact-small-btn`,type:`button`,onClick:A,children:`Change email`})]}):null,(0,W.jsxs)(`div`,{className:`contact-field full`,children:[(0,W.jsx)(`label`,{htmlFor:`contact-phone`,children:`Phone`}),(0,W.jsx)(`input`,{id:`contact-phone`,value:i.phone,onChange:e=>k(`phone`,e.target.value)})]}),(0,W.jsxs)(`div`,{className:`contact-field full`,children:[(0,W.jsx)(`label`,{htmlFor:`contact-subject`,children:`Subject`}),(0,W.jsx)(`input`,{id:`contact-subject`,required:!0,value:i.subject,onChange:e=>k(`subject`,e.target.value)})]}),(0,W.jsxs)(`div`,{className:`contact-field full`,children:[(0,W.jsx)(`label`,{htmlFor:`contact-message`,children:`Message`}),(0,W.jsx)(`textarea`,{id:`contact-message`,required:!0,minLength:10,value:i.message,onChange:e=>k(`message`,e.target.value)})]}),(0,W.jsx)(`p`,{className:`contact-verification-note`,children:`Email OTP verification is required for every new Contact Us submission. This page remains available without logging in.`}),T?(0,W.jsx)(`div`,{className:`contact-alert`,role:`status`,children:T}):null,D?(0,W.jsx)(`div`,{className:`contact-alert error`,role:`alert`,children:D}):null,(0,W.jsx)(`button`,{className:`contact-submit`,disabled:o||!e||!m,type:`submit`,children:o?`Sending…`:m?`Send to Support`:`Verify Email to Continue`})]})]})]})})]})}function Fu(){return(0,W.jsxs)(`footer`,{className:`rv-footer`,children:[(0,W.jsxs)(`div`,{className:`rv-footer-main`,children:[(0,W.jsxs)(`div`,{className:`rv-footer-brand`,children:[(0,W.jsxs)(U,{to:`/`,className:`rv-footer-logo`,children:[`TATA CLiQ `,(0,W.jsx)(`span`,{children:`FASHION`})]}),(0,W.jsx)(`p`,{children:`Everything you need, in one online store. Discover fashion, lifestyle and more.`}),(0,W.jsxs)(`div`,{className:`rv-footer-social`,children:[(0,W.jsx)(`a`,{href:`https://www.instagram.com/`,target:`_blank`,rel:`noreferrer`,children:`Instagram`}),(0,W.jsx)(`a`,{href:`https://www.facebook.com/`,target:`_blank`,rel:`noreferrer`,children:`Facebook`})]})]}),(0,W.jsxs)(`div`,{className:`rv-footer-column`,children:[(0,W.jsx)(`h3`,{children:`Shop`}),(0,W.jsx)(U,{to:`/categories`,children:`All Categories`}),(0,W.jsx)(U,{to:`/categories/clothing`,children:`Clothing`}),(0,W.jsx)(U,{to:`/categories/electronics`,children:`Electronics`}),(0,W.jsx)(U,{to:`/categories/home-kitchen`,children:`Home & Kitchen`})]}),(0,W.jsxs)(`div`,{className:`rv-footer-column`,children:[(0,W.jsx)(`h3`,{children:`Customer Service`}),(0,W.jsx)(U,{to:`/orders`,children:`My Orders`}),(0,W.jsx)(U,{to:`/support`,children:`Help & Support`}),(0,W.jsx)(U,{to:`/contact-us`,children:`Contact Us`}),(0,W.jsx)(U,{to:`/refund-policy`,children:`Returns & Refunds`})]}),(0,W.jsxs)(`div`,{className:`rv-footer-column`,children:[(0,W.jsx)(`h3`,{children:`About Rudraamshika`}),(0,W.jsx)(U,{to:`/about-us`,children:`About Us`}),(0,W.jsx)(U,{to:`/privacy-policy`,children:`Privacy Policy`}),(0,W.jsx)(U,{to:`/terms-conditions`,children:`Terms & Conditions`}),(0,W.jsx)(U,{to:`/shopping-policy`,children:`Shopping Policy`})]})]}),(0,W.jsxs)(`div`,{className:`rv-footer-bottom`,children:[(0,W.jsxs)(`p`,{children:[`© `,new Date().getFullYear(),` Rudraamshika. All rights reserved.`]}),(0,W.jsx)(`span`,{children:`Designed for a better shopping experience.`})]})]})}function Iu({children:e}){return(0,W.jsx)(W.Fragment,{children:e})}function Lu(){return(0,W.jsxs)(`div`,{className:`ra-admin-layout`,children:[(0,W.jsxs)(`aside`,{className:`ra-admin-sidebar`,children:[(0,W.jsx)(U,{to:`/admin`,className:`ra-admin-logo`,children:(0,W.jsxs)(`div`,{className:`ra-admin-logo-main`,children:[`TATA`,(0,W.jsx)(`br`,{}),`CLiQ `,(0,W.jsx)(`b`,{children:`FASHION`})]})}),(0,W.jsx)(`div`,{className:`ra-admin-sidebar-label`,children:`STORE MANAGEMENT`}),(0,W.jsx)(`nav`,{className:`ra-admin-menu`,children:[[`Dashboard`,`/admin`,`▦`],[`Orders`,`/admin/orders`,`🛒`],[`Products & Categories`,`/admin/catalog`,`◇`],[`Customers`,`/admin/customers`,`♙`],[`Complaints`,`/admin/complaints`,`☏`],[`Enquiries`,`/admin/enquiries`,`✉`],[`Offers & Coupons`,`/admin/offers`,`◇`],[`Delivery Charges`,`/admin/delivery-pricing`,`🚚`],[`Delivery Areas`,`/admin/service-areas`,`⌖`],[`Payments`,`/admin/payment-transactions`,`▣`],[`Settings`,`/admin/profile`,`⚙`]].map(([e,t,n])=>(0,W.jsxs)(On,{to:t,end:t===`/admin`,className:({isActive:e})=>`ra-admin-menu-link ${e?`active`:``}`,children:[(0,W.jsx)(`span`,{className:`ra-admin-menu-icon`,children:n}),(0,W.jsx)(`span`,{children:e})]},e))}),(0,W.jsxs)(`div`,{className:`ra-admin-sidebar-footer`,children:[(0,W.jsx)(`div`,{className:`ra-admin-avatar`,children:`A`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Admin`}),(0,W.jsx)(`small`,{children:`Store Administrator`})]})]})]}),(0,W.jsxs)(`div`,{className:`ra-admin-main`,children:[(0,W.jsxs)(`header`,{className:`ra-admin-topbar`,children:[(0,W.jsx)(`strong`,{children:`Store Administration`}),(0,W.jsxs)(U,{to:`/admin/profile`,className:`ra-admin-profile-link`,children:[(0,W.jsx)(`div`,{className:`ra-admin-avatar`,children:`A`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`strong`,{children:`Admin`}),(0,W.jsx)(`small`,{children:`Store Administrator`})]})]})]}),(0,W.jsx)(`div`,{className:`ra-admin-content`,children:(0,W.jsx)(Pt,{})})]})]})}function Ru(){let{pathname:e}=B();return(0,x.useEffect)(()=>{window.scrollTo({top:0,left:0,behavior:`instant`})},[e]),null}function zu(){let e=B().pathname.replace(/\/+$/,``)||`/`,t=e.startsWith(`/admin`)||[`/login`,`/react/login`,`/register`,`/register/user`,`/store/login`,`/store/register`].includes(e),n=[`/react/login`,`/login`,`/register`,`/register/user`,`/store/register`,`/store/login`].includes(e);return[`/`,`/home`,`/store`,`/about-us`,`/contact-us`,`/privacy-policy`,`/terms-conditions`,`/refund-policy`,`/shopping-policy`].includes(e),(0,W.jsxs)(Iu,{children:[(0,W.jsx)(Ru,{}),!n&&(0,W.jsx)(io,{}),(0,W.jsx)(`main`,{children:(0,W.jsxs)(It,{children:[(0,W.jsx)(H,{path:`/`,element:(0,W.jsx)(wo,{})}),(0,W.jsx)(H,{path:`/home`,element:(0,W.jsx)(wo,{})}),(0,W.jsx)(H,{path:`/store`,element:(0,W.jsx)(go,{})}),(0,W.jsx)(H,{path:`/juice`,element:(0,W.jsx)(Nt,{to:`/categories`,replace:!0})}),(0,W.jsx)(H,{path:`/categories`,element:(0,W.jsx)(go,{})}),(0,W.jsx)(H,{path:`/categories/:slug`,element:(0,W.jsx)(go,{})}),(0,W.jsx)(H,{path:`/wishlist`,element:(0,W.jsx)(Do,{})}),(0,W.jsx)(H,{path:`/gift-cards`,element:(0,W.jsx)(Yn,{})}),(0,W.jsx)(H,{path:`/corporate-gift-card`,element:(0,W.jsx)(Jr,{})}),(0,W.jsx)(H,{path:`/terms/cliq-cash-faq`,element:(0,W.jsx)(Xr,{})}),(0,W.jsx)(H,{path:`/about-us`,element:(0,W.jsx)(Qr,{})}),(0,W.jsx)(H,{path:`/terms/cliq-cash-tnc`,element:(0,W.jsx)($r,{})}),(0,W.jsx)(H,{path:`/my-account/cliq-care`,element:(0,W.jsx)(ii,{})}),(0,W.jsx)(H,{path:`/terms/contactus`,element:(0,W.jsx)(Zr,{})}),(0,W.jsx)(H,{path:`/item/id/:itemId`,element:(0,W.jsx)($c,{})}),(0,W.jsx)(H,{path:`/item/:categorySlug/:itemSlug`,element:(0,W.jsx)($c,{})}),(0,W.jsx)(H,{path:`/cart`,element:(0,W.jsx)(Vc,{})}),(0,W.jsx)(H,{path:`/store/cart`,element:(0,W.jsx)(Vc,{})}),(0,W.jsx)(H,{path:`/checkout`,element:(0,W.jsx)(Vc,{checkout:!0})}),(0,W.jsx)(H,{path:`/store/checkout`,element:(0,W.jsx)(Vc,{checkout:!0})}),(0,W.jsx)(H,{path:`/orders`,element:(0,W.jsx)(Yl,{})}),(0,W.jsx)(H,{path:`/orders/:orderId`,element:(0,W.jsx)(X,{})}),(0,W.jsx)(H,{path:`/addresses`,element:(0,W.jsx)(hu,{})}),(0,W.jsx)(H,{path:`/addresses/new`,element:(0,W.jsx)(fu,{})}),(0,W.jsx)(H,{path:`/addresses/:addressId/edit`,element:(0,W.jsx)(fu,{})}),(0,W.jsx)(H,{path:`/react/login`,element:(0,W.jsx)(fl,{})}),(0,W.jsx)(H,{path:`/store/login`,element:(0,W.jsx)(fl,{})}),(0,W.jsx)(H,{path:`/login`,element:(0,W.jsx)(fl,{})}),(0,W.jsx)(H,{path:`/register`,element:(0,W.jsx)(au,{})}),(0,W.jsx)(H,{path:`/register/user`,element:(0,W.jsx)(au,{})}),(0,W.jsx)(H,{path:`/store/register`,element:(0,W.jsx)(au,{})}),(0,W.jsx)(H,{path:`/dashboard`,element:(0,W.jsx)(Hc,{})}),(0,W.jsx)(H,{path:`/profile`,element:(0,W.jsx)(Gc,{})}),(0,W.jsx)(H,{path:`/support`,element:(0,W.jsx)(Nt,{to:`/support/tickets`,replace:!0})}),(0,W.jsx)(H,{path:`/support/tickets`,element:(0,W.jsx)(xu,{})}),(0,W.jsx)(H,{path:`/support/tickets/new`,element:(0,W.jsx)(wu,{})}),(0,W.jsxs)(H,{path:`/admin`,element:(0,W.jsx)(Lu,{}),children:[(0,W.jsx)(H,{index:!0,element:(0,W.jsx)(Qo,{})}),(0,W.jsx)(H,{path:`dashboard`,element:(0,W.jsx)(Qo,{})}),(0,W.jsx)(H,{path:`profile`,element:(0,W.jsx)(Gc,{})}),(0,W.jsx)(H,{path:`orders`,element:(0,W.jsx)(cs,{})}),(0,W.jsx)(H,{path:`complaints`,element:(0,W.jsx)(ms,{kind:`complaints`})}),(0,W.jsx)(H,{path:`enquiries`,element:(0,W.jsx)(ms,{kind:`enquiries`})}),(0,W.jsx)(H,{path:`orders/:orderId`,element:(0,W.jsx)(bs,{})}),(0,W.jsx)(H,{path:`customers`,element:(0,W.jsx)(Ts,{})}),(0,W.jsx)(H,{path:`accounts`,element:(0,W.jsx)(Nt,{to:`/admin/customers`,replace:!0})}),(0,W.jsx)(H,{path:`catalog`,element:(0,W.jsx)(js,{})}),(0,W.jsx)(H,{path:`catalog/categories/new`,element:(0,W.jsx)(Ps,{})}),(0,W.jsx)(H,{path:`catalog/categories/:categoryId/edit`,element:(0,W.jsx)(Ps,{})}),(0,W.jsx)(H,{path:`catalog/categories/:categoryId/items/new`,element:(0,W.jsx)(Ls,{})}),(0,W.jsx)(H,{path:`catalog/categories/:categoryId/items/:itemId/edit`,element:(0,W.jsx)(Ls,{})}),(0,W.jsx)(H,{path:`service-areas`,element:(0,W.jsx)(ks,{})}),(0,W.jsx)(H,{path:`offers`,element:(0,W.jsx)(ws,{})}),(0,W.jsx)(H,{path:`coupons`,element:(0,W.jsx)(ws,{})}),(0,W.jsx)(H,{path:`catalog/sales`,element:(0,W.jsx)(ws,{})}),(0,W.jsx)(H,{path:`delivery-pricing`,element:(0,W.jsx)(Ds,{})}),(0,W.jsx)(H,{path:`payment-transactions`,element:(0,W.jsx)(Gs,{})})]}),(0,W.jsx)(H,{path:`/complaint-management`,element:(0,W.jsx)(Nt,{to:`/admin/complaints`,replace:!0})}),(0,W.jsx)(H,{path:`/privacy-policy`,element:(0,W.jsx)(Tu,{})}),(0,W.jsx)(H,{path:`/terms-conditions`,element:(0,W.jsx)(Eu,{})}),(0,W.jsx)(H,{path:`/refund-policy`,element:(0,W.jsx)(Du,{})}),(0,W.jsx)(H,{path:`/shopping-policy`,element:(0,W.jsx)(Ou,{})}),(0,W.jsx)(H,{path:`/about-us`,element:(0,W.jsx)(Au,{})}),(0,W.jsx)(H,{path:`/contact-us`,element:(0,W.jsx)(Pu,{})}),(0,W.jsx)(H,{path:`/register/seller`,element:(0,W.jsx)(Nt,{to:`/register/user`,replace:!0})}),(0,W.jsx)(H,{path:`/register/delivery`,element:(0,W.jsx)(Nt,{to:`/register/user`,replace:!0})}),(0,W.jsx)(H,{path:`/seller/*`,element:(0,W.jsx)(Nt,{to:`/`,replace:!0})}),(0,W.jsx)(H,{path:`/delivery/*`,element:(0,W.jsx)(Nt,{to:`/`,replace:!0})}),(0,W.jsx)(H,{path:`/seller-delivery-manager/*`,element:(0,W.jsx)(Nt,{to:`/`,replace:!0})}),(0,W.jsx)(H,{path:`/subscription/*`,element:(0,W.jsx)(Nt,{to:`/categories`,replace:!0})}),(0,W.jsx)(H,{path:`/subscriptions/*`,element:(0,W.jsx)(Nt,{to:`/categories`,replace:!0})}),(0,W.jsx)(H,{path:`*`,element:(0,W.jsx)(Nt,{to:`/`,replace:!0})})]})}),!t&&(0,W.jsx)(Fu,{})]})}(0,Kn.createRoot)(document.getElementById(`root`)).render((0,W.jsx)(x.StrictMode,{children:(0,W.jsx)(En,{children:(0,W.jsx)(zu,{})})}));