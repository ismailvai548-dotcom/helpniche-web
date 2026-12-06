(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const t of s)if(t.type==="childList")for(const c of t.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function n(s){const t={};return s.integrity&&(t.integrity=s.integrity),s.referrerPolicy&&(t.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?t.credentials="include":s.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function o(s){if(s.ep)return;s.ep=!0;const t=n(s);fetch(s.href,t)}})();/*! Capacitor: https://capacitorjs.com/ - MIT License */var xt;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(xt||(xt={}));class on extends Error{constructor(a,n,o){super(a),this.message=a,this.code=n,this.data=o}}const Sa=e=>{var a,n;return e?.androidBridge?"android":!((n=(a=e?.webkit)===null||a===void 0?void 0:a.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},La=e=>{const a=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},o=n.Plugins=n.Plugins||{},s=()=>a!==null?a.name:Sa(e),t=()=>s()!=="web",c=D=>{const q=A.get(D);return!!(q?.platforms.has(s())||f(D))},f=D=>{var q;return(q=n.PluginHeaders)===null||q===void 0?void 0:q.find(R=>R.name===D)},w=D=>e.console.error(D),A=new Map,C=(D,q={})=>{const R=A.get(D);if(R)return console.warn(`Capacitor plugin "${D}" already registered. Cannot register plugins twice.`),R.proxy;const B=s(),_=f(D);let z;const Y=async()=>(!z&&B in q?z=typeof q[B]=="function"?z=await q[B]():z=q[B]:a!==null&&!z&&"web"in q&&(z=typeof q.web=="function"?z=await q.web():z=q.web),z),te=(j,K)=>{var W,g;if(_){const T=_?.methods.find(l=>K===l.name);if(T)return T.rtype==="promise"?l=>n.nativePromise(D,K.toString(),l):(l,d)=>n.nativeCallback(D,K.toString(),l,d);if(j)return(W=j[K])===null||W===void 0?void 0:W.bind(j)}else{if(j)return(g=j[K])===null||g===void 0?void 0:g.bind(j);throw new on(`"${D}" plugin is not implemented on ${B}`,xt.Unimplemented)}},oe=j=>{let K;const W=(...g)=>{const T=Y().then(l=>{const d=te(l,j);if(d){const u=d(...g);return K=u?.remove,u}else throw new on(`"${D}.${j}()" is not implemented on ${B}`,xt.Unimplemented)});return j==="addListener"&&(T.remove=async()=>K()),T};return W.toString=()=>`${j.toString()}() { [capacitor code] }`,Object.defineProperty(W,"name",{value:j,writable:!1,configurable:!1}),W},ie=oe("addListener"),P=oe("removeListener"),H=(j,K)=>{const W=ie({eventName:j},K).then(l=>l),g=async()=>{const l=await W;await P({eventName:j,callbackId:l})},T=new Promise(l=>W.then(()=>l({remove:g})));return T.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await g()},T},L=new Proxy({},{get(j,K){switch(K){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return _?H:ie;case"removeListener":return P;default:return oe(K)}}});return o[D]=L,A.set(D,{name:D,proxy:L,platforms:new Set([...Object.keys(q),..._?[B]:[]])}),L};return n.convertFileSrc||(n.convertFileSrc=D=>D),n.getPlatform=s,n.handleError=w,n.isNativePlatform=t,n.isPluginAvailable=c,n.registerPlugin=C,n.Exception=on,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},Ea=e=>e.Capacitor=La(e),Ne=Ea(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Et=Ne.registerPlugin;class wn{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(a,n){let o=!1;this.listeners[a]||(this.listeners[a]=[],o=!0),this.listeners[a].push(n);const t=this.windowListeners[a];t&&!t.registered&&this.addWindowListener(t),o&&this.sendRetainedArgumentsForEvent(a);const c=async()=>this.removeListener(a,n);return Promise.resolve({remove:c})}async removeAllListeners(){this.listeners={};for(const a in this.windowListeners)this.removeWindowListener(this.windowListeners[a]);this.windowListeners={}}notifyListeners(a,n,o){const s=this.listeners[a];if(!s){if(o){let t=this.retainedEventArguments[a];t||(t=[]),t.push(n),this.retainedEventArguments[a]=t}return}s.forEach(t=>t(n))}hasListeners(a){var n;return!!(!((n=this.listeners[a])===null||n===void 0)&&n.length)}registerWindowListener(a,n){this.windowListeners[n]={registered:!1,windowEventName:a,pluginEventName:n,handler:o=>{this.notifyListeners(n,o)}}}unimplemented(a="not implemented"){return new Ne.Exception(a,xt.Unimplemented)}unavailable(a="not available"){return new Ne.Exception(a,xt.Unavailable)}async removeListener(a,n){const o=this.listeners[a];if(!o)return;const s=o.indexOf(n);s!==-1&&this.listeners[a].splice(s,1),this.listeners[a].length||this.removeWindowListener(this.windowListeners[a])}addWindowListener(a){window.addEventListener(a.windowEventName,a.handler),a.registered=!0}removeWindowListener(a){a&&(window.removeEventListener(a.windowEventName,a.handler),a.registered=!1)}sendRetainedArgumentsForEvent(a){const n=this.retainedEventArguments[a];n&&(delete this.retainedEventArguments[a],n.forEach(o=>{this.notifyListeners(a,o)}))}}const qn=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Tn=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Aa extends wn{async getCookies(){const a=document.cookie,n={};return a.split(";").forEach(o=>{if(o.length<=0)return;let[s,t]=o.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=Tn(s).trim(),t=Tn(t).trim(),n[s]=t}),n}async setCookie(a){try{const n=qn(a.key),o=qn(a.value),s=a.expires?`; expires=${a.expires.replace("expires=","")}`:"",t=(a.path||"/").replace("path=",""),c=a.url!=null&&a.url.length>0?`domain=${a.url}`:"";document.cookie=`${n}=${o||""}${s}; path=${t}; ${c};`}catch(n){return Promise.reject(n)}}async deleteCookie(a){try{document.cookie=`${a.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const a=document.cookie.split(";")||[];for(const n of a)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(a){return Promise.reject(a)}}async clearAllCookies(){try{await this.clearCookies()}catch(a){return Promise.reject(a)}}}Et("CapacitorCookies",{web:()=>new Aa});const Ia=async e=>new Promise((a,n)=>{const o=new FileReader;o.onload=()=>{const s=o.result;a(s.indexOf(",")>=0?s.split(",")[1]:s)},o.onerror=s=>n(s),o.readAsDataURL(e)}),_a=(e={})=>{const a=Object.keys(e);return Object.keys(e).map(s=>s.toLocaleLowerCase()).reduce((s,t,c)=>(s[t]=e[a[c]],s),{})},Da=(e,a=!0)=>e?Object.entries(e).reduce((o,s)=>{const[t,c]=s;let f,w;return Array.isArray(c)?(w="",c.forEach(A=>{f=a?encodeURIComponent(A):A,w+=`${t}=${f}&`}),w.slice(0,-1)):(f=a?encodeURIComponent(c):c,w=`${t}=${f}`),`${o}&${w}`},"").substr(1):null,Ca=(e,a={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},a),s=_a(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(s.includes("application/x-www-form-urlencoded")){const t=new URLSearchParams;for(const[c,f]of Object.entries(e.data||{}))t.set(c,f);n.body=t.toString()}else if(s.includes("multipart/form-data")||e.data instanceof FormData){const t=new FormData;if(e.data instanceof FormData)e.data.forEach((f,w)=>{t.append(w,f)});else for(const f of Object.keys(e.data))t.append(f,e.data[f]);n.body=t;const c=new Headers(n.headers);c.delete("content-type"),n.headers=c}else(s.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class qa extends wn{async request(a){const n=Ca(a,a.webFetchExtra),o=Da(a.params,a.shouldEncodeUrlParams),s=o?`${a.url}?${o}`:a.url,t=await fetch(s,n),c=t.headers.get("content-type")||"";let{responseType:f="text"}=t.ok?a:{};c.includes("application/json")&&(f="json");let w,A;switch(f){case"arraybuffer":case"blob":A=await t.blob(),w=await Ia(A);break;case"json":w=await t.json();break;case"document":case"text":default:w=await t.text()}const C={};return t.headers.forEach((D,q)=>{C[q]=D}),{data:w,headers:C,status:t.status,url:t.url}}async get(a){return this.request(Object.assign(Object.assign({},a),{method:"GET"}))}async post(a){return this.request(Object.assign(Object.assign({},a),{method:"POST"}))}async put(a){return this.request(Object.assign(Object.assign({},a),{method:"PUT"}))}async patch(a){return this.request(Object.assign(Object.assign({},a),{method:"PATCH"}))}async delete(a){return this.request(Object.assign(Object.assign({},a),{method:"DELETE"}))}}Et("CapacitorHttp",{web:()=>new qa});var Mn;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Mn||(Mn={}));var Pn;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(Pn||(Pn={}));class Ta extends wn{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Et("SystemBars",{web:()=>new Ta});const r={logo:'<img src="./logo.png" alt="Niche Notes" class="brand-logo-img" />',menu:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',search:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.8-3.8"/></svg>',bulb:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',pin:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1 1 1 0 0 1 1 1z"/></svg>',pinFilled:'<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1 1 1 0 0 1 1 1z"/></svg>',edit:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',image:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2.5"/><circle cx="9" cy="9" r="1.8"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>',checklist:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="5.5" height="5.5" rx="1"/><path d="m3 16.5 1.8 1.8 3.7-3.7"/><path d="M12.5 7.5h8.5"/><path d="M12.5 16.5h8.5"/></svg>',archive:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>',trash:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',restore:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',tasks:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.3 2.3 4.8-4.8"/></svg>',sendToTask:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',check:'<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',tag:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".6" fill="currentColor"/></svg>',plus:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',close:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',arrowLeft:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',chevronDown:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',sun:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',moon:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',star:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',starFilled:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',note:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/></svg>',calendar:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>',bell:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',volume:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',play:'<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',stop:'<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>',mic:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>',wave:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg>',lock:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',unlock:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',folder:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',settings:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',moreVert:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/></svg>',camera:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',fingerprint:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/></svg>',eye:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>',brush:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg>',history:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>',timer:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/></svg>',shareCard:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>',copy:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',clock:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',repeat:'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',panelRight:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/></svg>',user:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',upload:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>',download:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',qr:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>',logout:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',google:'<svg viewBox="0 0 24 24" width="19" height="19"><path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"/><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/><path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.8-.4-2.8s.2-2 .4-2.8L1.6 6.4C.6 8.3 0 10.1 0 12s.6 3.7 1.6 5.6l3.7-2.8z"/><path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 20.4 7.4 23 12 23z"/></svg>',telegram:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="12" cy="12" r="11" fill="#2AABEE"/><path d="M5.4 11.8l11.2-4.3c.5-.2 1 .1.8.8l-1.9 9c-.1.6-.5.8-1 .5l-2.8-2.1-1.3 1.3c-.2.2-.3.3-.6.3l.2-2.9 5.2-4.7c.2-.2 0-.3-.3-.1L8.5 13.7l-2.8-.9c-.6-.2-.6-.6.1-1z" fill="#fff"/></svg>'},ke={GOOGLE_CLIENT_ID:"360304014009-c9hms2mgsefha6jnbgnvuo7u1sfgd171.apps.googleusercontent.com",TG_API_ID:30568360,TG_API_HASH:"fcfb72358a20ef6689f061f3a055b72a",APK_DOWNLOAD_URL:"https://raw.githubusercontent.com/ismailvai548-dotcom/nctone-release/main/Niche-Notes-v2.7.3-Official.apk",APK_FILENAME:"Niche-Notes-v2.7.3-Official.apk",STORE_PAGE_URL:"../niche-notes.html"};function kn(){try{const e=new URLSearchParams(window.location.search);return e.get("from")==="helpniche"||e.get("mode")==="app"||window.location.pathname.includes("niche-notes-web")?(sessionStorage.setItem("nn_from_helpniche","1"),!0):sessionStorage.getItem("nn_from_helpniche")==="1"}catch{return!1}}const Ma="modulepreload",Pa=function(e,a){return new URL(e,a).href},Nn={},Se=function(a,n,o){let s=Promise.resolve();if(n&&n.length>0){let c=function(C){return Promise.all(C.map(D=>Promise.resolve(D).then(q=>({status:"fulfilled",value:q}),q=>({status:"rejected",reason:q}))))};const f=document.getElementsByTagName("link"),w=document.querySelector("meta[property=csp-nonce]"),A=w?.nonce||w?.getAttribute("nonce");s=c(n.map(C=>{if(C=Pa(C,o),C in Nn)return;Nn[C]=!0;const D=C.endsWith(".css"),q=D?'[rel="stylesheet"]':"";if(!!o)for(let _=f.length-1;_>=0;_--){const z=f[_];if(z.href===C&&(!D||z.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${C}"]${q}`))return;const B=document.createElement("link");if(B.rel=D?"stylesheet":Ma,D||(B.as="script"),B.crossOrigin="",B.href=C,A&&B.setAttribute("nonce",A),document.head.appendChild(B),D)return new Promise((_,z)=>{B.addEventListener("load",_),B.addEventListener("error",()=>z(new Error(`Unable to preload CSS for ${C}`)))})}))}function t(c){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=c,window.dispatchEvent(f),!f.defaultPrevented)throw c}return s.then(c=>{for(const f of c||[])f.status==="rejected"&&t(f.reason);return a().catch(t)})},Na="keeptasks_vault_db",Ba=1,St="kv_store";let Ut=null;function aa(){return Ut||(Ut=new Promise((e,a)=>{const n=indexedDB.open(Na,Ba);n.onupgradeneeded=()=>{const o=n.result;o.objectStoreNames.contains(St)||o.createObjectStore(St)},n.onsuccess=()=>e(n.result),n.onerror=()=>a(n.error)}),Ut)}async function $n(e,a=null){try{const n=await aa();return await new Promise((o,s)=>{const c=n.transaction(St,"readonly").objectStore(St).get(e);c.onsuccess=()=>o(c.result!==void 0?c.result:a),c.onerror=()=>s(c.error)})}catch{return a}}async function st(e,a){const n=await aa();return new Promise((o,s)=>{const t=n.transaction(St,"readwrite");t.objectStore(St).put(a,e),t.oncomplete=()=>o(!0),t.onerror=()=>s(t.error)})}function le(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID().replace(/-/g,"").slice(0,16):Date.now().toString(36)+Math.random().toString(36).slice(2,10)}function Oa(e=new Date){const a=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${a}-${n}-${o}`}function oa(){const e=Date.now();return{version:1,updatedAt:e,notes:[{id:"sample-note-1",title:"জরুরি নোটসমূহ",content:"প্রতিদিনের প্রয়োজনীয় নোট ও কাজের হিসাব এখানে লিখে রাখুন। যেকোনো নোট সরাসরি টাস্ক তালিকায় পাঠানো যাবে।",type:"text",checklist:[],color:"default",pinned:!0,archived:!1,trashed:!1,deleted:!1,labels:["কাজ"],image:null,createdAt:e-2e3,updatedAt:e-2e3}],taskLists:[{id:"default",name:"আমার কাজ",updatedAt:e-3e3,deleted:!1},{id:"work",name:"অফিস",updatedAt:e-2900,deleted:!1},{id:"personal",name:"ব্যক্তিগত",updatedAt:e-2800,deleted:!1}],tasks:[{id:"sample-task-1",listId:"default",title:"আজকের কাজের তালিকা তৈরি করা",details:"",dueDate:Oa(new Date),starred:!1,completed:!1,completedAt:null,subtasks:[],sourceNoteId:null,deleted:!1,createdAt:e-1500,updatedAt:e-1500}],labels:[{id:"lbl-work",name:"কাজ",updatedAt:e-2900,deleted:!1},{id:"lbl-personal",name:"ব্যক্তিগত",updatedAt:e-2800,deleted:!1}],folders:[],customSounds:[],security:{pinHash:"",updatedAt:0},profile:{name:"",avatar:"",updatedAt:0}}}function ft(e=[],a=[]){const n=new Map;for(const o of e)o&&o.id&&n.set(o.id,o);for(const o of a){if(!o||!o.id)continue;const s=n.get(o.id);(!s||(o.updatedAt||0)>(s.updatedAt||0))&&n.set(o.id,o)}return Array.from(n.values())}function Kt(e,a){if(!a||typeof a!="object")return e;if(!e||typeof e!="object")return a;const n=e.profile||{name:"",avatar:"",updatedAt:0},o=a.profile||{name:"",avatar:"",updatedAt:0},s=(o.updatedAt||0)>(n.updatedAt||0)?o:n,t=e.security||{pinHash:"",updatedAt:0},c=a.security||{pinHash:"",updatedAt:0};let f=(c.updatedAt||0)>(t.updatedAt||0)?c:t;return!f.pinHash&&(c.pinHash||t.pinHash)&&(c.updatedAt||0)===(t.updatedAt||0)&&(f=c.pinHash?c:t),{version:1,updatedAt:Math.max(e.updatedAt||0,a.updatedAt||0,Date.now()),notes:ft(e.notes,a.notes),taskLists:ft(e.taskLists,a.taskLists),tasks:ft(e.tasks,a.tasks),labels:ft(e.labels,a.labels),folders:ft(e.folders||[],a.folders||[]),customSounds:ft(e.customSounds||[],a.customSounds||[]),security:f,profile:s}}function Bn(e,a){if(!a||typeof a!="object")return!1;if(!e||typeof e!="object"||(a.profile?.updatedAt||0)>(e.profile?.updatedAt||0))return!0;const n=a.security?.updatedAt||0,o=e.security?.updatedAt||0;if(n>o||a.security?.pinHash&&!e.security?.pinHash)return!0;const s=["notes","taskLists","tasks","labels","folders","customSounds"];for(const t of s){const c=new Map;for(const f of e[t]||[])f?.id&&c.set(f.id,f.updatedAt||0);for(const f of a[t]||[]){if(!f?.id)continue;const w=c.get(f.id);if(w===void 0||(f.updatedAt||0)>w)return!0}}return!1}async function Ra(){const e=await $n("vault_data",null);if(e&&Array.isArray(e.notes))return Array.isArray(e.folders)||(e.folders=[]),Array.isArray(e.customSounds)||(e.customSounds=[]),e.security||(e.security={pinHash:"",updatedAt:0}),e.profile||(e.profile={name:"",avatar:"",updatedAt:0}),e;const a=oa();return await st("vault_data",a),a}async function Ha(){const e=oa();await st("vault_data",e),await st("custom_reminder_sounds",[]);try{localStorage.removeItem("nn_fired_reminders")}catch{}return e}async function xn(e){return e.updatedAt=Date.now(),await st("vault_data",e),e}async function ja(){const e={theme:"dark",authProvider:null,user:null,googleUser:null,telegramUser:null,googleClientId:ke.GOOGLE_CLIENT_ID,tgApiId:ke.TG_API_ID,tgApiHash:ke.TG_API_HASH,tgChannelId:null,tgVaultMsgId:null,googleFileId:null,lastSyncAt:null,tasksPanelOpen:!0,defaultSoundId:"voice_bn_somoy",playInVibrateMode:!0},a=await $n("app_settings",{}),n={...e,...a,googleClientId:ke.GOOGLE_CLIENT_ID,tgApiId:ke.TG_API_ID||a.tgApiId||"",tgApiHash:ke.TG_API_HASH};return n.authProvider==="google"&&n.user&&!n.googleUser&&(n.googleUser=n.user),n.authProvider==="telegram"&&n.user&&!n.telegramUser&&(n.telegramUser=n.user),n}async function tn(e){return await st("app_settings",e),e}function ht(e,a=960,n=.78){return new Promise((o,s)=>{const t=new FileReader;t.onerror=()=>s(new Error("ছবি পড়া যায়নি")),t.onload=()=>{const c=new Image;c.onerror=()=>s(new Error("অবৈধ ছবি ফরম্যাট")),c.onload=()=>{let{width:f,height:w}=c;(f>a||w>a)&&(f>=w?(w=Math.round(w*a/f),f=a):(f=Math.round(f*a/w),w=a));const A=document.createElement("canvas");A.width=f,A.height=w,A.getContext("2d").drawImage(c,0,0,f,w);let D=A.toDataURL("image/webp",n);D.startsWith("data:image/webp")||(D=A.toDataURL("image/jpeg",n)),o(D)},c.src=t.result},t.readAsDataURL(e)})}const On="https://accounts.google.com/gsi/client",gn="https://www.googleapis.com/drive/v3/files",Rn="https://www.googleapis.com/upload/drive/v3/files",ia="keeptasks-vault-v1.json",Ua="openid email profile https://www.googleapis.com/auth/drive.appdata",Fa=["https://www.googleapis.com/auth/drive.appdata"];let Ft=!1,Hn=!1,Pe=null,Ht=0;function sa(){try{return Ne.isNativePlatform()}catch{return!1}}function la(e,a){Pe=e,Ht=a;try{localStorage.setItem("kt_google_token",JSON.stringify({token:e,expiresAt:a}))}catch{}}function ra(){try{const e=localStorage.getItem("kt_google_token")||sessionStorage.getItem("kt_google_token");if(!e)return!1;const a=JSON.parse(e);if(a.token&&a.expiresAt>Date.now()+3e4)return Pe=a.token,Ht=a.expiresAt,!0}catch{}return!1}function Ga(){return!!(Pe&&Ht>Date.now()+3e4)}function za(){return Ft&&window.google?.accounts?.oauth2?Promise.resolve():new Promise((e,a)=>{const n=document.querySelector(`script[src="${On}"]`);if(n){if(window.google?.accounts?.oauth2){Ft=!0,e();return}n.addEventListener("load",()=>{Ft=!0,e()}),n.addEventListener("error",()=>a(new Error("Google স্ক্রিপ্ট লোড করা যায়নি")));return}const o=document.createElement("script");o.src=On,o.async=!0,o.defer=!0,o.onload=()=>{Ft=!0,e()},o.onerror=()=>a(new Error("Google সার্ভিসে সংযোগ দেওয়া যায়নি। ইন্টারনেট চেক করুন।")),document.head.appendChild(o)})}async function Va(e){const{SocialLogin:a}=await Se(async()=>{const{SocialLogin:c}=await import("./index-DvQPMdn_.js").then(f=>f.r);return{SocialLogin:c}},[],import.meta.url);Hn||(await a.initialize({google:{webClientId:e.trim(),mode:"online"}}),Hn=!0);const o=(await a.login({provider:"google",options:{scopes:Fa}}))?.result,s=o?.accessToken?.token||"";if(!s)throw new Error("Google অ্যাক্সেস টোকেন পাওয়া যায়নি। Google Cloud-এ Android SHA-1 যুক্ত আছে কি না চেক করুন।");la(s,Date.now()+3400*1e3);const t=o?.profile||{};return{provider:"google",id:t.id||t.email||"google-user",name:t.name||t.givenName||t.email?.split("@")[0]||"Google User",email:t.email||"",avatar:t.imageUrl||""}}async function ca(e,a="select_account"){if(!e||!e.trim())throw new Error("Google Client ID পাওয়া যায়নি");if(sa())return Va(e);await za();const n=await new Promise((c,f)=>{const w=window.google.accounts.oauth2.initTokenClient({client_id:e.trim(),scope:Ua,prompt:a,callback:A=>{if(A.error){f(new Error(A.error_description||A.error));return}c(A)},error_callback:A=>{if(A?.type==="popup_failed_to_open"){f(new Error("পপআপ ব্লক হয়েছে — ব্রাউজারে পপআপ অনুমতি দিয়ে আবার চেষ্টা করুন"));return}if(A?.type==="popup_closed"){f(new Error("Google লগইন বাতিল করা হয়েছে"));return}f(new Error(A?.message||"Google লগইন সম্পন্ন হয়নি"))}});try{w.requestAccessToken()}catch(A){f(A)}}),o=Number(n.expires_in||3500);la(n.access_token,Date.now()+o*1e3);const s=await fetch("https://www.googleapis.com/oauth2/v3/userinfo",{headers:{Authorization:`Bearer ${Pe}`}});if(!s.ok)throw new Error("Google প্রোফাইল তথ্য আনা যায়নি");const t=await s.json();return{provider:"google",id:t.sub,name:t.name||t.email?.split("@")[0]||"Google User",email:t.email||"",avatar:t.picture||""}}function Lt(){const e=new Error("Google সিঙ্কের সেশন শেষ হয়েছে — পুনরায় সাইন ইন করুন");return e.code="GOOGLE_TOKEN_EXPIRED",e}function Bt(){Pe=null,Ht=0;try{localStorage.removeItem("kt_google_token"),sessionStorage.removeItem("kt_google_token")}catch{}}async function da(e,{silent:a=!1}={}){if(Ga()||ra())return Pe;if(a)throw Lt();return await ca(e,""),Pe}async function ua(e,a=null){if(a){const t=await fetch(`${gn}/${a}?fields=id,name`,{headers:{Authorization:`Bearer ${e}`}});if(t.status===401)throw Bt(),Lt();if(t.ok)return a}const n=encodeURIComponent(`name='${ia}' and trashed=false`),o=await fetch(`${gn}?spaces=appDataFolder&q=${n}&fields=files(id,name,modifiedTime)&pageSize=5`,{headers:{Authorization:`Bearer ${e}`}});if(o.status===401)throw Bt(),Lt();if(!o.ok){let t="";try{t=(await o.json())?.error?.message||""}catch{}throw o.status===403&&(t.includes("Google Drive API")||t.includes("disabled")||t.includes("has not been used"))?new Error("Google Cloud প্রজেক্টে Google Drive API এখনো Enable করা হয়নি"):o.status===403&&t.includes("insufficient")?new Error("লগইনের সময় Google Drive পারমিশনে টিক দিন"):new Error(t||`Google Drive সংযোগ ব্যর্থ (${o.status})`)}return(await o.json()).files?.[0]?.id||null}async function Wa(e,a=null,{silent:n=!1}={}){const o=await da(e,{silent:n}),s=await ua(o,a);if(!s)return{fileId:null,vault:null};const t=await fetch(`${gn}/${s}?alt=media`,{headers:{Authorization:`Bearer ${o}`}});if(t.status===401)throw Bt(),Lt();if(!t.ok)throw new Error(`Google Drive থেকে ডেটা পড়া যায়নি (${t.status})`);const c=await t.json();return{fileId:s,vault:c}}async function Ya(e,a,n=null,{silent:o=!1}={}){const s=await da(e,{silent:o}),t=await ua(s,n),c=JSON.stringify(a);if(t){const q=await fetch(`${Rn}/${t}?uploadType=media`,{method:"PATCH",headers:{Authorization:`Bearer ${s}`,"Content-Type":"application/json; charset=UTF-8"},body:c});if(q.status===401)throw Bt(),Lt();if(!q.ok)throw new Error(`Google Drive আপডেট ব্যর্থ (${q.status})`);return t}const f="-------KeepTasksVaultBoundary"+Date.now().toString(36),A=`--${f}\r
Content-Type: application/json; charset=UTF-8\r
\r
${JSON.stringify({name:ia,parents:["appDataFolder"],mimeType:"application/json"})}\r
--${f}\r
Content-Type: application/json; charset=UTF-8\r
\r
${c}\r
--${f}--`,C=await fetch(`${Rn}?uploadType=multipart&fields=id`,{method:"POST",headers:{Authorization:`Bearer ${s}`,"Content-Type":`multipart/related; boundary=${f}`},body:A});if(C.status===401)throw Bt(),Lt();if(!C.ok)throw new Error(`Google Drive ফাইল তৈরি ব্যর্থ (${C.status})`);return(await C.json()).id}async function Ka(){if(sa())try{const{SocialLogin:e}=await Se(async()=>{const{SocialLogin:a}=await import("./index-DvQPMdn_.js").then(n=>n.r);return{SocialLogin:a}},[],import.meta.url);await e.logout({provider:"google"})}catch{}else if(Pe&&window.google?.accounts?.oauth2)try{window.google.accounts.oauth2.revoke(Pe,()=>{})}catch{}Pe=null,Ht=0;try{localStorage.removeItem("kt_google_token"),sessionStorage.removeItem("kt_google_token")}catch{}}const Le=Et("CustomSound"),Be="voice_bn_somoy",Qt=[{id:"voice_bn_somoy",name:"বাংলা ভয়েস ১ (ডিফল্ট)",transcript:"সময় হয়ে গেছে, আপনার নির্ধারিত কাজটি একটু দেখে নিন।",url:"./sounds/voice_bn_somoy.mp3",rawFile:"voice_bn_somoy.mp3",rawName:"voice_bn_somoy",channelId:"nn_rem_v3_bn_somoy"},{id:"voice_bn_urgent",name:"বাংলা ভয়েস ২ (জরুরি)",transcript:"মনে করিয়ে দিচ্ছি, আপনার একটি জরুরি কাজের সময় হয়েছে।",url:"./sounds/voice_bn_urgent.mp3",rawFile:"voice_bn_urgent.mp3",rawName:"voice_bn_urgent",channelId:"nn_rem_v3_bn_urgent"},{id:"voice_bn_deri",name:"বাংলা ভয়েস ৩ (সতর্কতা)",transcript:"দেরি করবেন না, আপনার রিমাইন্ডার চেক করার সময় হয়েছে।",url:"./sounds/voice_bn_deri.mp3",rawFile:"voice_bn_deri.mp3",rawName:"voice_bn_deri",channelId:"nn_rem_v3_bn_deri"},{id:"voice_en_scheduled",name:"English Voice 1",transcript:"Hey, it's time for your scheduled task.",url:"./sounds/voice_en_scheduled.mp3",rawFile:"voice_en_scheduled.mp3",rawName:"voice_en_scheduled",channelId:"nn_rem_v3_en_scheduled"},{id:"voice_en_quick",name:"English Voice 2",transcript:"Quick reminder, you have a task waiting for you.",url:"./sounds/voice_en_quick.mp3",rawFile:"voice_en_quick.mp3",rawName:"voice_en_quick",channelId:"nn_rem_v3_en_quick"},{id:"soft_bell",name:"সফট বেল টোন",transcript:"শান্ত ক্লাসিক বেল সাউন্ড (কথা ছাড়া)",url:"./sounds/soft_bell.wav",rawFile:"soft_bell.wav",rawName:"soft_bell",channelId:"nn_rem_v3_soft_bell"}];let $e=[],Oe=null,vt=null,Ke=null,jn=!1,Un=Promise.resolve(),sn=null,_t=null,qt=null,ct=null,Ot=()=>Be,pa=()=>!0;async function fa(e){if(_e())try{await Le.setPlayInVibrateMode({enabled:!!e})}catch{}}function _e(){try{return Ne.isNativePlatform()}catch{return!1}}async function ut(){const e=await $n("custom_reminder_sounds",[]);return $e=Array.isArray(e)?e:[],$e}function Tt(){return[...Qt,...$e]}function Sn(e){return e?e.isCustom?"nn_rem_v3_"+e.id:e.channelId||Qt[0].channelId:Qt[0].channelId}function Re(e,a=Be){const n=Tt();return n.find(o=>o.id===e)||n.find(o=>o.id===a)||Qt[0]}async function Xa(e,a=""){if(!e)throw new Error("অডিও ফাইল নির্বাচন করুন");if(e.size>1.5*1024*1024)throw new Error("সর্বোচ্চ ১.৫ মেগাবাইটের মধ্যে ছোট অডিও ফাইল দিন");const n=await new Promise((A,C)=>{const D=new FileReader;D.onerror=()=>C(new Error("অডিও ফাইল পড়া যায়নি")),D.onload=()=>A(String(D.result)),D.readAsDataURL(e)}),o=(e.name.split(".").pop()||"mp3").toLowerCase().replace(/[^a-z0-9]/g,"")||"mp3",s="custom_"+le().slice(0,10),t="nn_rem_v3_"+s,c=(a||e.name.replace(/\.[^.]+$/,"")||"কাস্টম টোন").trim().slice(0,45),f=`${s}.${o}`,w={id:s,name:c,transcript:"ম্যানুয়ালি যুক্ত করা অডিও টোন",url:n,dataUrl:n,fileName:f,channelId:t,isCustom:!0,createdAt:Date.now(),updatedAt:Date.now(),deleted:!1};if(_e())try{await Le.registerSoundChannel({channelId:t,channelName:`রিমাইন্ডার: ${c}`,fileName:f,base64Data:n})}catch{}return await ut(),$e.push(w),await st("custom_reminder_sounds",$e),w}async function Ja(e){ge(),await ut();const a=$e.find(s=>s.id===e),n=Sn(a||{id:e,isCustom:!0}),o=a?.fileName||"";if($e=$e.filter(s=>s.id!==e),await st("custom_reminder_sounds",$e),_e()){try{await Le.deleteSoundChannel({channelId:n,fileName:o})}catch{}try{const{LocalNotifications:s}=await Se(async()=>{const{LocalNotifications:t}=await import("./esm-C5EdIF-5.js");return{LocalNotifications:t}},[],import.meta.url);await s.deleteChannel({id:n})}catch{}}}function Gt(){return vt}function Qa(e){Ke=e}function ge(){if(Oe){try{Oe.pause(),Oe.currentTime=0}catch{}Oe=null}vt=null,Ke&&Ke(null)}async function zt(e){if(vt===e&&Oe)return ge(),!1;ge();const a=Re(e);if(!a?.url)return!1;const n=new Audio(a.url);Oe=n,vt=a.id,Ke&&Ke(a.id),n.addEventListener("ended",()=>{Oe===n&&(Oe=null,vt=null,Ke&&Ke(null))}),n.addEventListener("error",()=>{Oe===n&&(Oe=null,vt=null,Ke&&Ke(null))});try{return await n.play(),!0}catch{return ge(),!1}}function Za(e=""){let a=2166136261;for(let n=0;n<e.length;n++)a^=e.charCodeAt(n),a=Math.imul(a,16777619);return Math.abs(a)%2147e6+100}function pe(e=new Date){const a=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${a}-${n}-${o}`}function rt(e=new Date){const a=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0");return`${a}:${n}`}const eo=["০","১","২","৩","৪","৫","৬","৭","৮","৯"];function Fn(e){return String(e).replace(/\d/g,a=>eo[Number(a)])}function Ln(e=""){if(!e||!e.includes(":"))return"";const[a,n]=e.split(":"),o=Number(a),s=String(Number(n||0)).padStart(2,"0");if(Number.isNaN(o))return e;let t="সকাল";o>=12&&o<15?t="দুপুর":o>=15&&o<18?t="বিকাল":o>=18&&o<20?t="সন্ধ্যা":(o>=20||o<4)&&(t="রাত");const c=o%12===0?12:o%12;return`${t} ${Fn(c)}:${Fn(s)}`}function to(e,a=Date.now()){if(!e||e.deleted||e.completed||!e.dueDate||!e.dueTime)return null;const[n,o,s]=e.dueDate.split("-").map(Number),[t,c]=e.dueTime.split(":").map(Number);if(!n||!o||!s||Number.isNaN(t)||Number.isNaN(c))return null;const f=new Date(n,o-1,s,t,c,0,0),w=e.repeat||"none";if(f.getTime()>a+1500)return f;if(w==="daily"){for(;f.getTime()<=a+1500;)f.setDate(f.getDate()+1);return f}if(w==="weekly"){for(;f.getTime()<=a+1500;)f.setDate(f.getDate()+7);return f}if(w==="monthly"){let A=0;for(;A<120;){const C=o-1+A,D=new Date(n,C+1,0).getDate(),q=new Date(n,C,Math.min(s,D),t,c,0,0);if(q.getTime()>a+1500)return q;A+=1}return null}return null}function En(e){const a=e.repeat||"none";if(a==="none"||!e.dueDate)return null;const[n,o,s]=e.dueDate.split("-").map(Number),c=pe(new Date);if(a==="monthly"){let w=0,A;do{w+=1;const C=o-1+w,D=new Date(n,C+1,0).getDate();A=new Date(n,C,Math.min(s,D),12,0,0)}while(pe(A)<c&&w<120);return pe(A)}const f=new Date(n,o-1,s,12,0,0);do f.setDate(f.getDate()+(a==="weekly"?7:1));while(pe(f)<c);return pe(f)}async function lt(){if(_e())try{const{LocalNotifications:e}=await Se(async()=>{const{LocalNotifications:o}=await import("./esm-C5EdIF-5.js");return{LocalNotifications:o}},[],import.meta.url);return(await e.checkPermissions()).display==="granted"?!0:(await e.requestPermissions()).display==="granted"}catch{return!1}if(typeof Notification<"u"&&Notification.permission==="default")try{await Notification.requestPermission()}catch{}return!0}async function nn(e){if(!_e()||!e?.dataUrl)return;const a=Sn(e);e.channelId=a;try{await Le.registerSoundChannel({channelId:a,channelName:`রিমাইন্ডার: ${e.name}`,fileName:e.fileName||`${e.id}.mp3`,base64Data:e.dataUrl})}catch{}}async function An(){if(!jn){await Le.initReminders(),await fa(pa());try{const{LocalNotifications:e}=await Se(async()=>{const{LocalNotifications:n}=await import("./esm-C5EdIF-5.js");return{LocalNotifications:n}},[],import.meta.url),a=await e.getPending();a?.notifications?.length>0&&await e.cancel({notifications:a.notifications.map(n=>({id:n.id}))})}catch{}await ut();for(const e of $e)await nn(e);Le.addListener("reminderFired",({title:e})=>{e&&ct&&ct(`রিমাইন্ডার: ${e}`)}),Le.addListener("reminderAction",({taskId:e,action:a})=>{!e||!qt||(a==="done"||a==="snooze10"||a==="open")&&qt({taskId:e,action:a})});try{const e=await Le.consumePendingAction(),a=Array.isArray(e?.actions)&&e.actions.length>0?e.actions:e?.taskId&&e?.action?[{taskId:e.taskId,action:e.action}]:[];if(qt)for(const n of a)n?.taskId&&(n.action==="done"||n.action==="snooze10"||n.action==="open")&&await qt({taskId:n.taskId,action:n.action})}catch{}jn=!0}}async function no(e=[]){await ut();const a=new Map;for(const o of $e)o?.id&&a.set(o.id,o);let n=!1;for(const o of e||[]){if(!o?.id)continue;if(o.deleted){const t=a.get(o.id);if(t&&(a.delete(o.id),n=!0,_e()))try{await Le.deleteSoundChannel({channelId:Sn(t),fileName:t.fileName||""})}catch{}continue}const s=a.get(o.id);o.dataUrl&&(!s||(o.updatedAt||0)>(s.updatedAt||0))&&(a.set(o.id,{...o,url:o.url||o.dataUrl,isCustom:!0}),n=!0)}if(n&&($e=Array.from(a.values()),await st("custom_reminder_sounds",$e)),_e())for(const o of $e)await nn(o);return $e}async function ma({fileName:e,mimeType:a,base64Data:n,title:o="ফাইল শেয়ার",mode:s="share"}){return _e()?Le.saveAndShareFile({fileName:e,mimeType:a,base64Data:n,title:o,mode:s}):null}function ga(){try{return JSON.parse(localStorage.getItem("nn_fired_reminders")||"{}")}catch{return{}}}function ao(e){try{const a=ga();a[e]=Date.now();const n=Date.now()-1728e5;for(const o of Object.keys(a))a[o]<n&&delete a[o];localStorage.setItem("nn_fired_reminders",JSON.stringify(a))}catch{}}function oo(e){sn&&clearInterval(sn),_t&&(document.removeEventListener("visibilitychange",_t),_t=null);const a=o=>{const s=String(o||"").split(":").map(Number);return s.length!==2||Number.isNaN(s[0])||Number.isNaN(s[1])?-1:s[0]*60+s[1]},n=()=>{const o=e()||[],s=new Date,t=pe(s),c=s.getHours()*60+s.getMinutes(),f=ga();for(const w of o){if(!w||w.deleted||w.completed||!w.dueDate||!w.dueTime)continue;const A=a(w.dueTime),C=c-A;if(A<0||C<0||C>2)continue;const D=w.repeat||"none";let q=w.dueDate===t;if(!q&&D==="daily"&&w.dueDate<=t)q=!0;else if(!q&&D==="weekly"&&w.dueDate<=t){const[_,z,Y]=w.dueDate.split("-").map(Number);q=new Date(_,z-1,Y).getDay()===s.getDay()}else if(!q&&D==="monthly"&&w.dueDate<=t){const[,,_]=w.dueDate.split("-").map(Number),z=new Date(s.getFullYear(),s.getMonth()+1,0).getDate();q=Math.min(_,z)===s.getDate()}if(!q)continue;const R=`${w.id}_${t}_${w.dueTime}`;if(f[R])continue;ao(R);const B=Re(w.soundId||Ot(),Ot());if(B?.url&&new Audio(B.url).play().catch(()=>{}),ct&&ct(`রিমাইন্ডার: ${w.title}`),typeof Notification<"u"&&Notification.permission==="granted")try{const _={icon:"./logo.png"};w.details?.trim()&&(_.body=w.details.trim()),new Notification(w.title?.trim()||"রিমাইন্ডার",_)}catch{}}};sn=setInterval(n,1e4),_t=()=>{document.visibilityState==="visible"&&n()},document.addEventListener("visibilitychange",_t)}async function io({getTasks:e,getDefaultSoundId:a,getPlayInVibrate:n,onReminderAction:o,onToast:s}){qt=o,ct=s,a&&(Ot=a),n&&(pa=n),await ut(),_e()?An().then(()=>ot(e())).catch(()=>{}):oo(e)}function ot(e=[]){_e()&&(Un=Un.then(async()=>{try{await An(),await ut();const a=Ot()||Be,n=Date.now(),o=[];for(const s of e){const t=to(s,n);if(!t)continue;const c=Re(s.soundId||a,a);c.isCustom&&await nn(c);const f=s.repeat||"none";o.push({id:Za(s.id),taskId:s.id,title:s.title?.trim()||"রিমাইন্ডার",body:s.details?.trim()||"",triggerAtMs:t.getTime(),rawName:c.isCustom?"":c.rawName,customFileName:c.isCustom?c.fileName||`${c.id}.mp3`:"",repeat:f,hour:t.getHours(),minute:t.getMinutes(),weekday:t.getDay()+1,dayOfMonth:t.getDate()})}await Le.scheduleReminders({reminders:o})}catch{}}))}async function so(e){if(!await lt())throw new Error("নোটিফিকেশন পারমিশন চালু করুন");await ut();const n=Ot()||Be,o=Re(e,n);return _e()?(await An(),o.isCustom&&await nn(o),await Le.scheduleTestReminder({title:"টেস্ট রিমাইন্ডার",body:"",rawName:o.isCustom?"":o.rawName,customFileName:o.isCustom?o.fileName||`${o.id}.mp3`:"",delayMs:3e3}),!0):(setTimeout(()=>{if(o?.url&&new Audio(o.url).play().catch(()=>{}),ct&&ct("টেস্ট রিমাইন্ডার"),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification("টেস্ট রিমাইন্ডার",{icon:"./logo.png"})}catch{}},2e3),!0)}async function Gn(){if(!_e())return{granted:!0,needsPermission:!1};try{return await Le.checkExactAlarmPermission()}catch{return{granted:!0,needsPermission:!1}}}async function zn(){if(_e())try{await Le.openExactAlarmSettings()}catch{}}let kt=null,ln=!1,Mt=!1;const hn=new Set;let V={vault:null,settings:null,syncState:"idle",syncMessage:"",googleAuthExpired:!1};function lo(e){return hn.add(e),()=>hn.delete(e)}function Fe(e={}){for(const a of hn)a(V,e)}function ce(){return V}async function In(){const e=V.vault,a=V.settings;if(!e||!a)return;const n=e.security?.pinHash||"",o=e.security?.updatedAt||0,s=a.notePinHash||"",t=a.notePinUpdatedAt||0;n&&n!==s&&(o>=t||!s)?V.settings=await tn({...a,notePinHash:n,notePinUpdatedAt:o}):!n&&s&&(e.security={pinHash:s,updatedAt:t||Date.now()},V.vault=await xn(e));try{await no(e.customSounds||[])}catch{}}async function ro(){const[e,a]=await Promise.all([Ra(),ja()]);V.vault=e,V.settings=a,V.syncState=navigator.onLine?"idle":"offline",V.googleAuthExpired=!1,document.documentElement.setAttribute("data-theme",a.theme||"dark"),await In();let n=0;window.addEventListener("online",()=>{V.settings?.authProvider&&V.settings.authProvider!=="local"?He({silent:!0}):(V.syncState="idle",Fe({syncOnly:!0}))}),window.addEventListener("offline",()=>{V.syncState="offline",V.syncMessage="অফলাইন মোড — নেট আসলে অটো সিঙ্ক হবে",Fe({syncOnly:!0})}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&(!navigator.onLine||!_n(V.settings)||Date.now()-n<2e4||(n=Date.now(),He({silent:!0})))});const o=!!(a.googleUser||a.authProvider==="google"),s=!!(a.telegramUser||a.authProvider==="telegram");return o&&ra(),navigator.onLine&&(o||s)&&He({silent:!0}),Fe(),V}async function Ae(e,{silentUi:a=!1}={}){return V.settings={...V.settings,...e},e.theme&&document.documentElement.setAttribute("data-theme",e.theme),await tn(V.settings),Fe({syncOnly:a}),V.settings}async function N(e){const a=structuredClone(V.vault);e(a),V.vault=await xn(a),ot(V.vault.tasks),Mt=!0,Fe(),ha()}function _n(e){return e?!!(e.googleUser||e.telegramUser||e.authProvider&&e.authProvider!=="local"):!1}function ha(){if(_n(V.settings)){if(!navigator.onLine){V.syncState="offline",Fe({syncOnly:!0});return}kt&&clearTimeout(kt),kt=setTimeout(()=>{He({silent:!0})},1600)}}async function He({silent:e=!1}={}){const a=V.settings;if(!_n(a))return;if(!navigator.onLine){V.syncState="offline",V.syncMessage="অফলাইনে আছেন",Fe({syncOnly:!0});return}if(ln){Mt=!0;return}const n=!!(a.googleUser||a.authProvider==="google"),o=!!(a.telegramUser||a.authProvider==="telegram");ln=!0,Mt=!1,V.syncState="syncing",V.syncMessage=n&&o?"Google Drive ও Telegram-এ সিঙ্ক হচ্ছে...":o?"Telegram-এর সাথে সিঙ্ক হচ্ছে...":"Google Drive-এর সাথে সিঙ্ক হচ্ছে...",Fe({syncOnly:!0});let s=!1,t=!1,c=!1,f="";try{let w=V.vault,A=a.googleFileId,C=a.tgChannelId,D=a.tgVaultMsgId;if(n&&a.googleClientId)try{const{fileId:R,vault:B}=await Wa(a.googleClientId,a.googleFileId,{silent:e});R&&(A=R),B&&(Bn(w,B)&&(s=!0),w=Kt(w,B))}catch(R){R?.code==="GOOGLE_TOKEN_EXPIRED"&&(c=!0),f=String(R?.message||R||"")}let q=null;if(o&&a.tgApiId&&a.tgApiHash)try{q=await Se(()=>import("./telegramSync-DC9pGUXY.js"),[],import.meta.url);const{channelId:R,msgId:B,vault:_}=await q.pullFromTelegramVault(a.tgApiId,a.tgApiHash,a.tgChannelId,a.tgVaultMsgId);R&&(C=R),B&&(D=B),_&&(Bn(w,_)&&(s=!0),w=Kt(w,_))}catch(R){f=String(R?.message||R||"")}if(s&&(w=Kt(V.vault,w),V.vault=await xn(w),await In(),ot(V.vault?.tasks||[])),n&&a.googleClientId&&!c)try{A=await Ya(a.googleClientId,V.vault,A,{silent:e}),c=!1,t=!0}catch(R){R?.code==="GOOGLE_TOKEN_EXPIRED"&&(c=!0),f=String(R?.message||R||"")}if(o&&q)try{const R=await q.pushToTelegramVault(a.tgApiId,a.tgApiHash,V.vault,C,D);C=R.channelId,D=R.msgId,t=!0}catch(R){f=String(R?.message||R||"")}if(V.googleAuthExpired=c,t)V.settings=await tn({...V.settings,googleFileId:A,tgChannelId:C,tgVaultMsgId:D,lastSyncAt:Date.now()}),V.syncState=c?"auth_needed":"synced",V.syncMessage=c?"Google সিঙ্ক সেশন শেষ — পুনরায় সংযুক্ত করুন":n&&o?"জিমেইল ও টেলিগ্রাম উভয় ক্লাউডে সিঙ্কড":"সব ডেটা সুরক্ষিত ও সিঙ্কড",s&&ot(V.vault?.tasks||[]);else if(c)V.syncState="auth_needed",V.syncMessage="Google সিঙ্ক সেশন শেষ — পুনরায় সংযুক্ত করুন";else if(f)throw new Error(f)}catch(w){const A=String(w?.message||w||"");V.googleAuthExpired=c,V.syncState=c?"auth_needed":e?"idle":"error",V.syncMessage=A}finally{ln=!1,Fe({syncOnly:!s}),Mt&&ha()}}async function co(){kt&&(clearTimeout(kt),kt=null),Mt=!1;const e=V.settings;if(Ka(),!!(e?.telegramUser||e?.authProvider==="telegram"||e?.authProvider==="dual"))try{await(await Se(()=>import("./telegramSync-DC9pGUXY.js"),[],import.meta.url)).signOutTelegram(e.tgApiId,e.tgApiHash)}catch{}ot([]),V.vault=await Ha(),V.settings=await tn({...e,authProvider:null,user:null,googleUser:null,telegramUser:null,tgChannelId:null,tgVaultMsgId:null,googleFileId:null,lastSyncAt:null,notePinHash:"",notePinUpdatedAt:0}),V.syncState="idle",V.syncMessage="",V.googleAuthExpired=!1,Fe()}function at(e=""){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function he({title:e,placeholder:a="",initialValue:n="",confirmText:o="যোগ করুন",inputType:s="text"}){const t=s==="password"?"password":"text";return new Promise(c=>{document.getElementById("inline-input-sheet")?.remove();const f=document.createElement("div");f.id="inline-input-sheet",f.className="modal-backdrop sub-modal-backdrop",f.innerHTML=`
      <form class="modal-box" style="max-width:380px;" id="sheet-input-form">
        <div class="sheet-handle"></div>
        <div class="composer-top">
          <h3 style="font-size:0.98rem;font-weight:600;">${at(e)}</h3>
          <button type="button" class="icon-btn" id="sheet-close-btn">${r.close}</button>
        </div>
        <input type="${t}" class="text-field" id="sheet-text-inp" placeholder="${at(a)}" value="${at(n)}" autocomplete="off" />
        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" class="btn-ghost" id="sheet-cancel-btn">বাতিল</button>
          <button type="submit" class="btn-primary">${at(o)}</button>
        </div>
      </form>
    `,document.body.appendChild(f);const w=f.querySelector("#sheet-text-inp");setTimeout(()=>w?.focus(),20);const A=C=>{f.remove(),c(C)};f.addEventListener("click",C=>{C.target===f&&A(null)}),f.querySelector("#sheet-close-btn")?.addEventListener("click",()=>A(null)),f.querySelector("#sheet-cancel-btn")?.addEventListener("click",()=>A(null)),f.querySelector("#sheet-input-form")?.addEventListener("submit",C=>{C.preventDefault();const D=w?.value?.trim()||"";A(D||null)})})}function Zt({title:e="নিশ্চিত করুন",message:a="",confirmText:n="হ্যাঁ, মুছে ফেলুন",cancelText:o="বাতিল",danger:s=!0}){return new Promise(t=>{document.getElementById("inline-confirm-sheet")?.remove();const c=document.createElement("div");c.id="inline-confirm-sheet",c.className="modal-backdrop sub-modal-backdrop",c.innerHTML=`
      <div class="modal-box" style="max-width:370px;">
        <div class="sheet-handle"></div>
        <div class="composer-top">
          <h3 style="font-size:0.98rem;font-weight:700;">${at(e)}</h3>
          <button type="button" class="icon-btn" id="conf-close-btn">${r.close}</button>
        </div>
        <div style="font-size:0.86rem;color:var(--text-secondary);line-height:1.5;">
          ${at(a)}
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" class="btn-ghost" id="conf-cancel-btn">${at(o)}</button>
          <button type="button" class="btn-primary" id="conf-ok-btn" style="${s?"background:var(--c-rose);":""}">
            ${at(n)}
          </button>
        </div>
      </div>
    `,document.body.appendChild(c);const f=w=>{c.remove(),t(!!w)};c.addEventListener("click",w=>{w.target===c&&f(!1)}),c.querySelector("#conf-close-btn")?.addEventListener("click",()=>f(!1)),c.querySelector("#conf-cancel-btn")?.addEventListener("click",()=>f(!1)),c.querySelector("#conf-ok-btn")?.addEventListener("click",()=>f(!0))})}const vn=Et("VoiceInput");let Je=null,tt=null,Pt=[],va=0,$t=null;const uo=12e4;let je=null,bt=null,Xe=null;function ba(){try{return Ne.isNativePlatform()}catch{return!1}}async function Nt(e="bn-BD"){if(ba()){if(!(await vn.ensureMicPermission())?.granted)throw new Error("মাইক্রোফোন ব্যবহারের অনুমতি দিন");const o=e.startsWith("bn")?"বাংলায় কথা বলুন...":"Speak now...";return((await vn.dictate({lang:e,prompt:o}))?.text||"").trim()}const a=window.SpeechRecognition||window.webkitSpeechRecognition;if(!a)throw new Error("এই ব্রাউজারে ভয়েস টাইপিং সাপোর্ট নেই (Chrome বা Android অ্যাপ ব্যবহার করুন)");return new Promise((n,o)=>{const s=new a;s.lang=e,s.interimResults=!1,s.maxAlternatives=1;let t=!1;s.onresult=c=>{t=!0;const f=c.results?.[0]?.[0]?.transcript||"";n(f.trim())},s.onerror=c=>{t||(t=!0,c.error==="not-allowed"?o(new Error("মাইক্রোফোন অনুমতি দেওয়া হয়নি")):c.error==="network"?o(new Error("ভয়েস টাইপিংয়ের জন্য ইন্টারনেট বা অফলাইন প্যাক প্রয়োজন")):n(""))},s.onend=()=>{t||(t=!0,n(""))},s.start()})}function po(){if(typeof MediaRecorder>"u")return"";const e=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg;codecs=opus"];for(const a of e)if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(a))return a;return""}function nt(){return!!(Je&&Je.state==="recording")}async function Vn(e=null){if(nt())return;if(ba()&&!(await vn.ensureMicPermission())?.granted)throw new Error("মাইক্রোফোন ব্যবহারের অনুমতি দিন");if(!navigator.mediaDevices?.getUserMedia)throw new Error("এই ডিভাইসে অডিও রেকর্ডার পাওয়া যায়নি");tt=await navigator.mediaDevices.getUserMedia({audio:!0});const a=po(),n={audioBitsPerSecond:24e3};a&&(n.mimeType=a),Pt=[],va=Date.now(),Je=new MediaRecorder(tt,n),Je.ondataavailable=o=>{o.data&&o.data.size>0&&Pt.push(o.data)},Je.start(250),$t&&clearTimeout($t),$t=setTimeout(()=>{nt()&&typeof e=="function"&&e()},uo)}function et(){return $t&&(clearTimeout($t),$t=null),new Promise((e,a)=>{if(!Je){e(null);return}const n=Je,o=Math.max(1,Math.round((Date.now()-va)/1e3)),s=n.mimeType||"audio/webm";n.onstop=()=>{if(tt&&(tt.getTracks().forEach(f=>f.stop()),tt=null),Je=null,Pt.length===0){e(null);return}const t=new Blob(Pt,{type:s});Pt=[];const c=new FileReader;c.onerror=()=>a(new Error("অডিও মেমো সেভ করা যায়নি")),c.onload=()=>{e({dataUrl:String(c.result),durationSec:o})},c.readAsDataURL(t)};try{n.stop()}catch(t){tt&&(tt.getTracks().forEach(c=>c.stop()),tt=null),Je=null,a(t)}})}function Vt(){return bt}function fo(e){Xe=e}function De(){if(je){try{je.pause(),je.currentTime=0}catch{}je=null}bt=null,Xe&&Xe(null)}async function rn(e,a){if(bt===e&&je)return De(),!1;if(De(),!a)return!1;const n=new Audio(a);je=n,bt=e,Xe&&Xe(e),n.onended=()=>{je===n&&(je=null,bt=null,Xe&&Xe(null))},n.onerror=()=>{je===n&&(je=null,bt=null,Xe&&Xe(null))};try{return await n.play(),!0}catch{return De(),!1}}const ya=Et("BiometricAuth"),mo=["জানু","ফেব্রু","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টে","অক্টো","নভে","ডিসে"];function Dn(){try{return Ne.isNativePlatform()}catch{return!1}}async function go(){if(!Dn())return!1;try{return!!(await ya.isAvailable())?.available}catch{return!1}}async function ho(){return Dn()?!!(await ya.authenticate({title:"প্রাইভেট নোট আনলক করুন",subtitle:"আপনার ফোনের ফিঙ্গারপ্রিন্ট বা ফেস লক ব্যবহার করুন",cancelText:"পাসওয়ার্ড দিন"}))?.verified:!1}function Dt(e=""){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function it(e){if(!e)return"";const a=new Date(e);if(Number.isNaN(a.getTime()))return"";const n=new Date,o=a.getFullYear()===n.getFullYear()&&a.getMonth()===n.getMonth()&&a.getDate()===n.getDate(),s=new Date(n);s.setDate(n.getDate()-1);const t=a.getFullYear()===s.getFullYear()&&a.getMonth()===s.getMonth()&&a.getDate()===s.getDate(),c=a.getHours(),f=String(a.getMinutes()).padStart(2,"0");let w="সকাল";c>=12&&c<15?w="দুপুর":c>=15&&c<18?w="বিকাল":c>=18&&c<20?w="সন্ধ্যা":(c>=20||c<4)&&(w="রাত");const A=c%12===0?12:c%12,C=`${w} ${A}:${f}`;return o?`আজ, ${C}`:t?`গতকাল, ${C}`:`${`${a.getDate()} ${mo[a.getMonth()]} ${a.getFullYear()}`}, ${C}`}function cn(e=""){let a=5381;const n=`nn_pin_salt_${e.trim()}`;for(let o=0;o<n.length;o++)a=(a<<5)+a^n.charCodeAt(o);return(a>>>0).toString(16)}function dn({mode:e="verify",savedHash:a="",autoBiometric:n=!0}){return new Promise(o=>{document.getElementById("pin-lock-sheet")?.remove();let s=a?e:"setup",t=!1,c=!1;const f=document.createElement("div");f.id="pin-lock-sheet",f.className="modal-backdrop sub-modal-backdrop",document.body.appendChild(f);let w=!1;const A=D=>{w||(w=!0,f.remove(),o(D))};f.addEventListener("click",D=>{D.target===f&&A(null)});async function C(D=!1){const q=await go();if(w)return;const R=s==="setup",B=s==="change";f.innerHTML=`
        <form class="modal-box" style="max-width:390px;" id="pin-form">
          <div class="sheet-handle"></div>
          <div class="composer-top">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="tasks-title-icon" style="background:var(--c-amber-soft);color:var(--c-amber);">${r.lock}</span>
              <h3 style="font-size:1rem;font-weight:700;">
                ${R?"পার্সোনাল পাসওয়ার্ড বা পিন সেট করুন":B?"পার্সোনাল পাসওয়ার্ড পরিবর্তন করুন":"প্রাইভেট নোট আনলক করুন"}
              </h3>
            </div>
            <button type="button" class="icon-btn" id="pin-close-btn">${r.close}</button>
          </div>

          <div style="font-size:0.81rem;color:var(--text-secondary);line-height:1.45;">
            ${R?"আপনার পছন্দমতো যেকোনো পার্সোনাল পাসওয়ার্ড বা পিন দিন। এই একটি লক এবং আপনার ফোনের ফিঙ্গারপ্রিন্ট/ফেস দিয়েই সব প্রাইভেট নোট খুলতে পারবেন।":B?"আগের পাসওয়ার্ড (অথবা ফিঙ্গারপ্রিন্ট) দিয়ে নতুন পার্সোনাল পাসওয়ার্ড বা পিন সেট করুন।":"আপনার পার্সোনাল পাসওয়ার্ড/পিন দিন অথবা ফোনের ফিঙ্গারপ্রিন্ট / ফেস লক ব্যবহার করুন।"}
          </div>

          <div id="pin-err-msg" class="error-banner" style="display:none;"></div>

          ${!R&&q?`
            <button
              type="button"
              class="provider-btn"
              id="btn-biometric-unlock"
              style="height:44px;background:var(--c-teal-soft);border-color:rgba(20,184,166,0.45);color:var(--c-teal);"
            >
              ${r.fingerprint}
              <span>${B&&c?"বায়োমেট্রিক ভেরিফাইড — নতুন পাসওয়ার্ড দিন":"ফিঙ্গারপ্রিন্ট / ফেস লক ব্যবহার করুন"}</span>
            </button>
          `:""}

          ${B&&!c?`
            <div class="field-group">
              <label>বর্তমান পাসওয়ার্ড বা পিন</label>
              <input
                type="${t?"text":"password"}"
                class="text-field"
                id="pin-old-input"
                placeholder="বর্তমান পাসওয়ার্ড লিখুন..."
                autocomplete="off"
              />
            </div>
          `:""}

          <div class="field-group">
            <label>${R||B?"নতুন পার্সোনাল পাসওয়ার্ড বা পিন":"পার্সোনাল পাসওয়ার্ড বা পিন"}</label>
            <div style="position:relative;display:flex;align-items:center;">
              <input
                type="${t?"text":"password"}"
                class="text-field"
                style="width:100%;padding-right:42px;"
                id="pin-code-input"
                placeholder="${R||B?"পছন্দমতো পাসওয়ার্ড বা পিন দিন...":"পাসওয়ার্ড বা পিন লিখুন..."}"
                autocomplete="off"
                required
              />
              <button
                type="button"
                class="icon-btn"
                id="toggle-pass-vis"
                style="position:absolute;right:6px;width:32px;height:32px;"
                title="পাসওয়ার্ড দেখুন"
              >
                ${r.eye}
              </button>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-top:4px;">
            <div>
              ${!R&&!B?`
                <button type="button" class="btn-ghost" id="switch-change-pin" style="height:32px;padding:0 8px;font-size:0.77rem;color:var(--c-blue);">
                  পাসওয়ার্ড পরিবর্তন
                </button>
              `:B?`
                <button type="button" class="btn-ghost" id="back-verify-pin" style="height:32px;padding:0 8px;font-size:0.77rem;">
                  ফিরে যান
                </button>
              `:""}
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn-ghost" id="pin-cancel-btn">বাতিল</button>
              <button type="submit" class="btn-primary btn-amber">
                ${R?"পাসওয়ার্ড সেভ ও লক করুন":B?"নতুন পাসওয়ার্ড সেভ":"আনলক করুন"}
              </button>
            </div>
          </div>
        </form>
      `;const _=f.querySelector("#pin-code-input"),z=f.querySelector("#pin-old-input"),Y=f.querySelector("#pin-err-msg"),te=ie=>{Y&&(Y.textContent=ie,Y.style.display="block")};f.querySelector("#pin-close-btn")?.addEventListener("click",()=>A(null)),f.querySelector("#pin-cancel-btn")?.addEventListener("click",()=>A(null)),f.querySelector("#toggle-pass-vis")?.addEventListener("click",()=>{t=!t,_&&(_.type=t?"text":"password"),z&&(z.type=t?"text":"password")}),f.querySelector("#switch-change-pin")?.addEventListener("click",()=>{s="change",c=!1,C(!1)}),f.querySelector("#back-verify-pin")?.addEventListener("click",()=>{s="verify",C(!1)});const oe=async()=>{try{const ie=await ho();if(w)return;ie&&(s==="change"?(c=!0,C(!1)):A({ok:!0,pinHash:a,viaBiometric:!0}))}catch{}};f.querySelector("#btn-biometric-unlock")?.addEventListener("click",oe),f.querySelector("#pin-form")?.addEventListener("submit",ie=>{ie.preventDefault();const P=(_?.value||"").trim();if(P.length<3){te("কমপক্ষে ৩ বা ৪ অক্ষরের পাসওয়ার্ড অথবা পিন দিন");return}if(s==="change"){if(!c){const j=(z?.value||"").trim();if(!j||cn(j)!==a){te("বর্তমান পাসওয়ার্ড সঠিক হয়নি"),z?.focus();return}}const L=cn(P);A({ok:!0,pinHash:L,changed:!0});return}const H=cn(P);if(!R&&H!==a){te("পাসওয়ার্ড বা পিন সঠিক হয়নি, আবার চেষ্টা করুন"),_.value="",_.focus();return}A({ok:!0,pinHash:H})}),setTimeout(()=>{z?z.focus():_?.focus()},30),D&&!R&&!B&&q&&n&&setTimeout(()=>{w||oe()},120)}C(!0)})}function un(){return new Promise(e=>{document.getElementById("sketch-pad-modal")?.remove();const a=["#0f172a","#ef4444","#2563eb","#059669","#d97706","#7c3aed"];let n=a[0],o=4,s=!1;const t=document.createElement("div");t.id="sketch-pad-modal",t.className="modal-backdrop sub-modal-backdrop",t.innerHTML=`
      <div class="modal-box" style="max-width:520px;">
        <div class="sheet-handle"></div>
        <div class="composer-top">
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="tasks-title-icon" style="background:var(--c-violet-soft);color:var(--c-violet);">${r.brush}</span>
            <h3 style="font-size:1rem;font-weight:700;">হাতের লেখা ও ড্রয়িং নোট</h3>
          </div>
          <button type="button" class="icon-btn" id="sketch-close">${r.close}</button>
        </div>

        <div style="border-radius:12px;overflow:hidden;border:1px solid var(--border-strong);background:#ffffff;touch-action:none;">
          <canvas id="sketch-canvas" width="680" height="440" style="width:100%;height:auto;display:block;cursor:crosshair;touch-action:none;"></canvas>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:7px;">
            ${a.map((_,z)=>`
              <button type="button" class="color-dot ${z===0?"selected":""}" data-pen-color="${_}" style="background:${_};width:24px;height:24px;"></button>`).join("")}
            <button type="button" class="date-chip" id="sketch-eraser-btn">ইরেজার</button>
            <button type="button" class="date-chip" id="sketch-clear-btn">মুছুন</button>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-ghost" id="sketch-cancel">বাতিল</button>
            <button type="button" class="btn-primary" id="sketch-save">নোটে যুক্ত করুন</button>
          </div>
        </div>
      </div>
    `,document.body.appendChild(t);const c=t.querySelector("#sketch-canvas"),f=c.getContext("2d");f.fillStyle="#ffffff",f.fillRect(0,0,c.width,c.height),f.lineCap="round",f.lineJoin="round";let w=!1,A=!1;const C=_=>{const z=c.getBoundingClientRect(),Y=_.touches?_.touches[0].clientX:_.clientX,te=_.touches?_.touches[0].clientY:_.clientY;return{x:(Y-z.left)*c.width/z.width,y:(te-z.top)*c.height/z.height}},D=_=>{_.preventDefault(),w=!0,A=!0;const z=C(_);f.beginPath(),f.moveTo(z.x,z.y)},q=_=>{if(!w)return;_.preventDefault();const z=C(_);f.strokeStyle=s?"#ffffff":n,f.lineWidth=s?22:o,f.lineTo(z.x,z.y),f.stroke()},R=()=>{w=!1};c.addEventListener("mousedown",D),c.addEventListener("mousemove",q),window.addEventListener("mouseup",R),c.addEventListener("touchstart",D,{passive:!1}),c.addEventListener("touchmove",q,{passive:!1}),c.addEventListener("touchend",R);const B=_=>{window.removeEventListener("mouseup",R),t.remove(),e(_)};t.querySelectorAll("[data-pen-color]").forEach(_=>{_.addEventListener("click",()=>{s=!1,n=_.dataset.penColor,t.querySelector("#sketch-eraser-btn")?.classList.remove("selected"),t.querySelectorAll("[data-pen-color]").forEach(z=>z.classList.remove("selected")),_.classList.add("selected")})}),t.querySelector("#sketch-eraser-btn")?.addEventListener("click",_=>{s=!s,_.currentTarget.classList.toggle("selected",s)}),t.querySelector("#sketch-clear-btn")?.addEventListener("click",()=>{f.fillStyle="#ffffff",f.fillRect(0,0,c.width,c.height),A=!1}),t.querySelector("#sketch-close")?.addEventListener("click",()=>B(null)),t.querySelector("#sketch-cancel")?.addEventListener("click",()=>B(null)),t.addEventListener("click",_=>{_.target===t&&B(null)}),t.querySelector("#sketch-save")?.addEventListener("click",()=>{if(!A){B(null);return}let _=c.toDataURL("image/webp",.85);_.startsWith("data:image/webp")||(_=c.toDataURL("image/jpeg",.85)),B(_)})})}function vo({note:e,onRestore:a}){document.getElementById("note-history-modal")?.remove();const n=Array.isArray(e.history)?e.history:[],o=document.createElement("div");o.id="note-history-modal",o.className="modal-backdrop sub-modal-backdrop",o.innerHTML=`
    <div class="modal-box" style="max-width:460px;">
      <div class="sheet-handle"></div>
      <div class="composer-top">
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="tasks-title-icon" style="background:var(--c-teal-soft);color:var(--c-teal);">${r.history}</span>
          <h3 style="font-size:1.02rem;font-weight:700;">নোটের সময় ও এডিট হিস্ট্রি</h3>
        </div>
        <button type="button" class="icon-btn" id="close-history-modal">${r.close}</button>
      </div>

      <div class="info-banner" style="display:flex;flex-direction:column;gap:4px;">
        <div><b>প্রথম তৈরি হয়েছে:</b> ${Dt(it(e.createdAt))}</div>
        <div><b>সর্বশেষ আপডেট:</b> ${Dt(it(e.updatedAt))}</div>
      </div>

      ${n.length===0?`
        <div class="empty-state" style="padding:26px 12px;">
          <div>এই নোটটি তৈরি হওয়ার পর এখনো কোনো পুরনো সংস্করণ জমা হয়নি।</div>
        </div>
      `:`
        <div style="font-size:0.8rem;font-weight:600;color:var(--text-secondary);">পূর্ববর্তী সংস্করণসমূহ (${n.length})</div>
        <div class="sound-studio-list">
          ${n.map((t,c)=>{const f=t.type==="checklist"?(t.checklist||[]).map(w=>`${w.done?"[x]":"[ ]"} ${w.text}`).join(" • "):t.content||"";return`
                <div class="sound-card" style="align-items:flex-start;cursor:default;">
                  <div class="sound-meta">
                    <div class="sound-title">${Dt(it(t.savedAt))}</div>
                    ${t.title?`<div style="font-size:0.84rem;font-weight:600;margin-top:2px;">${Dt(t.title)}</div>`:""}
                    <div class="sound-transcript" style="margin-top:2px;">${Dt(f.slice(0,140))}${f.length>140?"...":""}</div>
                  </div>
                  <button type="button" class="date-chip selected" data-restore-rev="${c}" style="flex-shrink:0;">
                    ফিরিয়ে আনুন
                  </button>
                </div>
              `}).join("")}
        </div>
      `}

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn-primary" id="done-history-modal">বন্ধ করুন</button>
      </div>
    </div>
  `,document.body.appendChild(o);const s=()=>o.remove();o.addEventListener("click",t=>{t.target===o&&s()}),o.querySelector("#close-history-modal")?.addEventListener("click",s),o.querySelector("#done-history-modal")?.addEventListener("click",s),o.querySelectorAll("[data-restore-rev]").forEach(t=>{t.addEventListener("click",()=>{const c=Number(t.dataset.restoreRev),f=n[c];f&&a&&(s(),a(f))})})}const Wn={default:{bg:"#ffffff",border:"#cbd5e1",fg:"#0f172a",sub:"#64748b"},amber:{bg:"#fef7dc",border:"#e5cf87",fg:"#0f172a",sub:"#785c18"},coral:{bg:"#fdeeef",border:"#eebec4",fg:"#0f172a",sub:"#88293b"},mint:{bg:"#ecf9f2",border:"#b2e0c7",fg:"#0f172a",sub:"#166544"},teal:{bg:"#ecfaf8",border:"#b0e0d9",fg:"#0f172a",sub:"#135e59"},sky:{bg:"#eef6fe",border:"#bad6f7",fg:"#0f172a",sub:"#1e4b85"},lavender:{bg:"#f4f1fe",border:"#d4c8f8",fg:"#0f172a",sub:"#523699"},rose:{bg:"#fdf0f6",border:"#ecc2da",fg:"#0f172a",sub:"#832552"},peach:{bg:"#fef2e8",border:"#efc9aa",fg:"#0f172a",sub:"#8a4218"},indigo:{bg:"#f0f3fe",border:"#c4cff8",fg:"#0f172a",sub:"#313f8f"}};function bo(e,a,n){const o=[];for(const s of String(a||"").split(`
`)){const t=s.split(" ");let c="";for(const f of t){const w=c?`${c} ${f}`:f;e.measureText(w).width>n&&c?(o.push(c),c=f):c=w}o.push(c)}return o.slice(0,18)}async function yo(e,a){const n=Wn[e.color||"default"]||Wn.default,o=720,s=document.createElement("canvas"),t=s.getContext("2d");t.font='500 24px "Hind Siliguri", "Inter", sans-serif';const c=e.type==="checklist"?(e.checklist||[]).map(_=>`${_.done?"[x]":"[ ]"} ${_.text}`).join(`
`):e.content||"",f=bo(t,c,o-110),w=Math.max(340,190+f.length*36);s.width=o,s.height=w,t.fillStyle=n.bg,t.fillRect(0,0,o,w),t.strokeStyle=n.border,t.lineWidth=10,t.strokeRect(5,5,o-10,w-10);let A=68;e.title&&(t.fillStyle=n.fg,t.font='700 30px "Hind Siliguri", "Inter", sans-serif',t.fillText(e.title.slice(0,46),48,A),A+=46),t.fillStyle=n.fg,t.font='500 23px "Hind Siliguri", "Inter", sans-serif';for(const _ of f)t.fillText(_,48,A),A+=35;t.fillStyle=n.sub,t.font='600 17px "Hind Siliguri", "Inter", sans-serif',t.fillText(`${it(e.createdAt)}  •  Niche Notes`,48,w-34);const C=`niche-note-${Date.now()}.png`;if(Dn())try{const _=s.toDataURL("image/png");await ma({fileName:C,mimeType:"image/png",base64Data:_,title:e.title||"নোট কার্ড শেয়ার করুন",mode:"share"});return}catch{a&&a("নোটের ছবি শেয়ার করা যায়নি");return}const D=await new Promise(_=>s.toBlob(_,"image/png"));if(!D)return;const q=new File([D],C,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[q]}))try{await navigator.share({title:e.title||"Niche Notes",files:[q]});return}catch{}const R=URL.createObjectURL(D),B=document.createElement("a");B.href=R,B.download=q.name,B.style.display="none",document.body.appendChild(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(R),1e3),a&&a("নোটের ছবি ডাউনলোড হয়েছে")}const Yn=[{id:"default",label:"সাধারণ"},{id:"amber",label:"হলুদ"},{id:"coral",label:"কোরাল"},{id:"mint",label:"সবুজ"},{id:"teal",label:"টিল"},{id:"sky",label:"আকাশি"},{id:"lavender",label:"বেগুনি"},{id:"rose",label:"গোলাপি"},{id:"peach",label:"কমলা"},{id:"indigo",label:"নীল"}];function wo(e=""){const a=String(e).replace("#","").trim();if(a.length!==6)return null;const n=parseInt(a,16);return Number.isNaN(n)?null:{r:n>>16&255,g:n>>8&255,b:n&255}}function Xt({color:e="default",customColor:a="",bgImage:n="",isLocked:o=!1}={}){if(!o&&n)return{extraClass:"has-card-bg-photo",styleAttr:`style="background-image:linear-gradient(rgba(12,16,26,0.52),rgba(12,16,26,0.68)),url('${n}');border-color:rgba(255,255,255,0.28) !important;"`};if(e==="custom"&&a){const s=wo(a);if(s){const t=document.documentElement.getAttribute("data-theme")==="light",c=t?`rgba(${s.r}, ${s.g}, ${s.b}, 0.16)`:`rgba(${s.r}, ${s.g}, ${s.b}, 0.22)`,f=t?`rgba(${s.r}, ${s.g}, ${s.b}, 0.34)`:`rgba(${s.r}, ${s.g}, ${s.b}, 0.32)`;return{extraClass:"",styleAttr:`style="background-color:${c} !important;border-color:${f} !important;"`}}}return{extraClass:`bg-note-${e||"default"}`,styleAttr:""}}const Kn=["#10b981","#0ea5e9","#8b5cf6","#f43f5e","#f59e0b","#14b8a6"];function Wt(e=""){let a=0;for(let n=0;n<e.length;n++)a=a*31+e.charCodeAt(n)>>>0;return Kn[a%Kn.length]}function X(e=""){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function yt(e=[]){return JSON.stringify((e||[]).map(a=>({t:a.text||"",d:!!a.done})))}function ko(e,a,n,o){const s=e.title||"",t=e.content||"";return s!==a||(e.type==="checklist"?yt(e.checklist)!==yt(o):t!==n)?((s.trim().length>0||t.trim().length>0||(e.checklist||[]).some(w=>w.text?.trim()))&&(e.history=Array.isArray(e.history)?e.history:[],e.history.unshift({id:le(),savedAt:e.updatedAt||e.createdAt||Date.now(),title:s,content:t,type:e.type||"text",checklist:structuredClone(e.checklist||[])}),e.history.length>15&&(e.history=e.history.slice(0,15))),!0):!1}function $o({showToast:e,onSendNoteToTasks:a,onCloseMobileDrawer:n,renderCalendarPane:o,onOpenSettings:s}){let t={filter:"all",voiceLang:"bn-BD",composerOpen:!1,composerType:"text",composerTitle:"",composerContent:"",composerChecklist:[{id:le(),text:"",done:!1}],composerColor:"amber",composerCustomColor:"",composerBgImage:null,composerPinned:!1,composerLocked:!1,composerFolderId:"",composerLabels:[],composerImage:null,composerAudio:null,showLabelPicker:!1,editingNoteId:null,editSessionOriginal:null,modalLabelOpen:!1,recordingTarget:null},c=null;function f(l){if(!l){t.editSessionOriginal=null;return}t.editSessionOriginal={noteId:l.id,savedAt:l.updatedAt||l.createdAt||Date.now(),title:l.title||"",content:l.content||"",type:l.type||"text",checklist:structuredClone(l.checklist||[])}}fo(()=>{const l=Vt();document.querySelectorAll("[data-play-memo]").forEach(d=>{const u=l&&d.dataset.playMemo===l;d.classList.toggle("playing",!!u),d.innerHTML=u?r.stop:r.play})});function w(){t.composerOpen=!1,t.composerType="text",t.composerTitle="",t.composerContent="",t.composerChecklist=[{id:le(),text:"",done:!1}],t.composerColor="amber",t.composerCustomColor="",t.composerBgImage=null,t.composerPinned=!1,t.composerLocked=t.filter==="private",t.composerFolderId=t.filter.startsWith("folder:")?t.filter.slice(7):"",t.composerLabels=[],t.composerImage=null,t.composerAudio=null,t.showLabelPicker=!1}function A(l){(t.filter==="trash"||t.filter==="archive"||t.filter==="calendar")&&(t.filter="all"),t.composerOpen=!0,t.composerLocked=t.filter==="private",t.composerFolderId=t.filter.startsWith("folder:")?t.filter.slice(7):"",t.filter.startsWith("label:")&&(t.composerLabels=[t.filter.slice(6)]),l(),setTimeout(()=>{const d=document.getElementById("composer-body")||document.getElementById("composer-title");d?.scrollIntoView({behavior:"smooth",block:"center"}),d?.focus()},30)}function C(){const l=ce();return l.vault?.security?.pinHash||l.settings?.notePinHash||""}async function D(l){const d=Date.now();await Ae({notePinHash:l,notePinUpdatedAt:d},{silentUi:!0}),await N(u=>{u.security={pinHash:l,updatedAt:d}})}async function q(){if(C())return!0;const l=await dn({mode:"setup",savedHash:""});return l?.ok?(await D(l.pinHash),e("আপনার পার্সোনাল লক পাসওয়ার্ড সেভ হয়েছে"),!0):!1}async function R(){const l=C(),u=await dn({mode:l?"change":"setup",savedHash:l,autoBiometric:!1});return u?.ok?(await D(u.pinHash),e("লক পাসওয়ার্ড আপডেট হয়েছে"),!0):!1}async function B(){const l=C();if(!l)return!0;const d=await dn({mode:"verify",savedHash:l,autoBiometric:!0});return d?.ok&&d?.changed&&d?.pinHash&&(await D(d.pinHash),e("নতুন পাসওয়ার্ড সেভ ও আনলক হয়েছে")),!!d?.ok}async function _(){if(nt()){const v=await et();v&&(t.composerAudio=v),t.recordingTarget=null}const l=t.composerTitle.trim(),d=t.composerContent.trim(),u=t.composerChecklist.map(v=>({...v,text:v.text.trim()})).filter(v=>v.text.length>0),i=t.composerType==="checklist"?u.length>0:d.length>0;if(!l&&!i&&!t.composerImage&&!t.composerAudio)return w(),!1;if(t.composerLocked&&!await q())return!1;const m=Date.now(),S={id:le(),title:l,content:t.composerType==="text"?d:"",type:t.composerType,checklist:t.composerType==="checklist"?u:[],color:t.composerColor,customColor:t.composerCustomColor||"",bgImage:t.composerBgImage||null,pinned:t.composerPinned,locked:t.composerLocked,folderId:t.composerFolderId||"",archived:!1,trashed:!1,deleted:!1,labels:[...t.composerLabels],image:t.composerImage,audioMemo:t.composerAudio,history:[],createdAt:m,updatedAt:m},b=t.composerLocked;return w(),await N(v=>{v.notes.unshift(S)}),e(b?"লক করা প্রাইভেট নোট সেভ হয়েছে":"নতুন নোট সেভ হয়েছে"),!0}function z(l,d){const u=(d||"").trim().toLowerCase();return(l||[]).filter(i=>{if(i.deleted)return!1;if(t.filter==="trash"){if(!i.trashed)return!1}else if(t.filter==="archive"){if(i.trashed||!i.archived)return!1}else if(t.filter==="private"){if(i.trashed||!i.locked)return!1}else if(t.filter.startsWith("folder:")){const $=t.filter.slice(7);if(i.trashed||i.folderId!==$)return!1}else if(t.filter.startsWith("label:")){const $=t.filter.slice(6);if(i.trashed||!(i.labels||[]).includes($))return!1}else if(i.trashed||i.archived)return!1;if(!u)return!0;const m=(i.title||"").toLowerCase().includes(u);if(i.locked)return m;const S=(i.content||"").toLowerCase().includes(u),b=(i.labels||[]).some($=>$.toLowerCase().includes(u)),v=(i.checklist||[]).some($=>($.text||"").toLowerCase().includes(u));return m||S||b||v})}function Y(l,d,u){const i=(d.labels||[]).filter(p=>!p.deleted),m=(d.folders||[]).filter(p=>!p.deleted),S=(d.notes||[]).filter(p=>!p.deleted),b=S.filter(p=>!p.trashed&&!p.archived).length,v=S.filter(p=>!p.trashed&&p.locked).length,$=S.filter(p=>!p.trashed&&p.archived).length,x=S.filter(p=>p.trashed).length;l.innerHTML=`
      <div class="sidebar-drawer-header">
        <span class="sidebar-drawer-brand">${r.logo}<span>Niche Notes</span></span>
        <button type="button" class="icon-btn" id="sidebar-close-btn" title="মেনু বন্ধ করুন">${r.close}</button>
      </div>

      <button class="nav-item ${t.filter==="all"?"active-amber":""}" data-nav-filter="all">
        <span class="nav-item-left">
          <span class="nav-icon-badge" style="background:var(--c-amber-soft);color:var(--c-amber);">${r.bulb}</span>
          <span>সব নোট</span>
        </span>
        ${b>0?`<span class="nav-count">${b}</span>`:""}
      </button>

      <button class="nav-item ${t.filter==="private"?"active-rose":""}" data-nav-filter="private">
        <span class="nav-item-left">
          <span class="nav-icon-badge" style="background:var(--c-rose-soft);color:var(--c-rose);">${r.lock}</span>
          <span>প্রাইভেট নোটস</span>
        </span>
        ${v>0?`<span class="nav-count">${v}</span>`:""}
      </button>

      <button class="nav-item ${t.filter==="calendar"?"active-teal":""}" data-nav-filter="calendar">
        <span class="nav-item-left">
          <span class="nav-icon-badge" style="background:var(--c-blue-soft);color:var(--c-blue);">${r.calendar}</span>
          <span>আজ ও ক্যালেন্ডার</span>
        </span>
      </button>

      <div class="nav-group-label">
        <span>ফোল্ডারসমূহ</span>
        <button class="icon-btn" id="sidebar-add-folder" style="width:24px;height:24px;color:var(--c-teal);" title="নতুন ফোল্ডার তৈরি করুন">
          ${r.plus}
        </button>
      </div>

      ${m.length===0?`
        <div style="padding:2px 12px 6px;font-size:0.75rem;color:var(--text-muted);">
          + বাটনে চেপে নতুন ফোল্ডার খুলুন
        </div>
      `:m.map(p=>{const O=S.filter(y=>!y.trashed&&y.folderId===p.id).length;return`
            <button class="nav-item ${t.filter===`folder:${p.id}`?"active-teal":""}" data-nav-filter="folder:${X(p.id)}">
              <span class="nav-item-left">
                <span class="nav-icon-badge" style="background:var(--c-teal-soft);color:var(--c-teal);">${r.folder}</span>
                <span style="overflow:hidden;text-overflow:ellipsis;">${X(p.name)}</span>
              </span>
              ${O>0?`<span class="nav-count">${O}</span>`:""}
            </button>
          `}).join("")}

      <div class="nav-group-label">
        <span>লেবেলসমূহ</span>
        <button class="icon-btn" id="sidebar-add-label" style="width:24px;height:24px;color:var(--c-violet);" title="নতুন লেবেল">
          ${r.plus}
        </button>
      </div>

      ${i.map(p=>{const O=Wt(p.name),h=S.filter(E=>!E.trashed&&(E.labels||[]).includes(p.name)).length;return`
            <button class="nav-item ${t.filter===`label:${p.name}`?"active-label":""}" data-nav-filter="label:${X(p.name)}">
              <span class="nav-item-left">
                <span class="nav-label-dot-wrap"><span class="label-color-dot" style="background:${O};"></span></span>
                <span style="overflow:hidden;text-overflow:ellipsis;">${X(p.name)}</span>
              </span>
              ${h>0?`<span class="nav-count">${h}</span>`:""}
            </button>
          `}).join("")}

      <div class="nav-group-label" style="margin-top:6px;">অন্যান্য</div>

      <button class="nav-item ${t.filter==="archive"?"active-teal":""}" data-nav-filter="archive">
        <span class="nav-item-left">
          <span class="nav-icon-badge" style="background:var(--c-teal-soft);color:var(--c-teal);">${r.archive}</span>
          <span>আর্কাইভ</span>
        </span>
        ${$>0?`<span class="nav-count">${$}</span>`:""}
      </button>

      <button class="nav-item ${t.filter==="trash"?"active-rose":""}" data-nav-filter="trash">
        <span class="nav-item-left">
          <span class="nav-icon-badge" style="background:var(--c-rose-soft);color:var(--c-rose);">${r.trash}</span>
          <span>ট্র্যাশ</span>
        </span>
        ${x>0?`<span class="nav-count">${x}</span>`:""}
      </button>

      <div class="sidebar-divider"></div>

      <button class="nav-item" id="sidebar-open-settings">
        <span class="nav-item-left">
          <span class="nav-icon-badge" style="background:var(--c-blue-soft);color:var(--c-blue);overflow:hidden;">
            ${d.profile?.avatar||ce().settings?.user?.avatar?`<img src="${X(d.profile?.avatar||ce().settings?.user?.avatar)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:7px;" />`:r.settings}
          </span>
          <span>প্রোফাইল ও সেটিংস</span>
        </span>
      </button>

      ${Ne.isNativePlatform()?"":`
        <div class="sidebar-divider"></div>
        ${`<a class="nav-item" id="sidebar-apk-download" href="${X(ke.APK_DOWNLOAD_URL)}" download="${X(ke.APK_FILENAME)}">
              <span class="nav-item-left">
                <span class="nav-icon-badge" style="background:var(--c-blue-soft);color:var(--c-blue);">${r.download}</span>
                <span>Android APK ডাউনলোড</span>
              </span>
            </a>`}
        ${kn()?`<a class="nav-item nav-item-store-back" href="${X(ke.STORE_PAGE_URL)}">
              <span class="nav-item-left">
                <span class="nav-icon-badge" style="background:var(--c-emerald-soft);color:var(--c-emerald);">${r.arrowLeft}</span>
                <span>Niche Notes পেজে ফিরুন</span>
              </span>
            </a>`:""}
      `}
    `,l.querySelector("#sidebar-close-btn")?.addEventListener("click",()=>{n&&n()}),l.querySelector("#sidebar-open-settings")?.addEventListener("click",()=>{n&&n(),s&&s()}),l.querySelector("#sidebar-apk-download")?.addEventListener("click",()=>{n&&n(),e("Niche Notes APK ডাউনলোড শুরু হয়েছে")}),l.querySelectorAll("[data-nav-filter]").forEach(p=>{p.addEventListener("click",()=>{t.filter=p.dataset.navFilter,t.composerLocked=t.filter==="private",t.composerFolderId=t.filter.startsWith("folder:")?t.filter.slice(7):"",n&&n(),u()})}),l.querySelector("#sidebar-add-folder")?.addEventListener("click",async()=>{const p=await he({title:"নতুন ফোল্ডার তৈরি করুন",placeholder:"যেমন: ব্যক্তিগত হিসাব, অফিস প্রজেক্ট, পাসওয়ার্ড"});if(!p)return;const O=p.trim();if(!O)return;let h=le();await N(y=>{y.folders=Array.isArray(y.folders)?y.folders:[];const E=y.folders.find(k=>!k.deleted&&k.name.toLowerCase()===O.toLowerCase());E?h=E.id:y.folders.push({id:h,name:O,updatedAt:Date.now(),deleted:!1})}),t.filter=`folder:${h}`,t.composerFolderId=h,n&&n(),e(`"${O}" ফোল্ডার তৈরি হয়েছে`),u()}),l.querySelector("#sidebar-add-label")?.addEventListener("click",async()=>{const p=await he({title:"নতুন লেবেল যোগ করুন",placeholder:"যেমন: আইডিয়া, বাজার, অফিস"});if(!p)return;const O=p.replace(/^#/,"");await N(h=>{h.labels.find(E=>E.name.toLowerCase()===O.toLowerCase()&&!E.deleted)||h.labels.push({id:le(),name:O,updatedAt:Date.now(),deleted:!1})}),e("নতুন লেবেল তৈরি হয়েছে")})}function te(l,d=new Map){const u=!!l.locked,i=it(l.createdAt),m=Array.isArray(l.history)?l.history.length:0,S=Vt(),b=`card_${l.id}`,v=l.folderId?d.get(l.folderId):"",$=v?`<span class="note-folder-mini">${r.folder}<span>${X(v)}</span></span>`:"",x=u?$:[$,...(l.labels||[]).map(Z=>`<span class="tag-badge"><span class="label-color-dot" style="background:${Wt(Z)};"></span>${X(Z)}</span>`)].filter(Boolean).join("");let p="";u?p=`
        <div class="locked-blur-wrap">
          <div class="locked-blur-content" aria-hidden="true">
            <div>একান্ত ব্যক্তিগত নোট এবং গোপনীয় তথ্য এখানে সংরক্ষিত রয়েছে।</div>
            <div>পাসওয়ার্ড অথবা ফিঙ্গারপ্রিন্ট দিয়ে আনলক করে দেখুন।</div>
            <div>সুরক্ষিত প্রাইভেট নোট।</div>
          </div>
        </div>
      `:l.type==="checklist"&&(l.checklist||[]).length>0?p=`<div class="note-checklist">
        ${l.checklist.slice(0,6).map(ue=>`
          <label class="check-row ${ue.done?"done":""}" data-stop-card="1">
            <input type="checkbox" data-note-check="${l.id}" data-item-id="${ue.id}" ${ue.done?"checked":""} />
            <span>${X(ue.text)}</span>
          </label>`).join("")}
        ${l.checklist.length>6?`<span class="tag-badge">+${l.checklist.length-6} আরও</span>`:""}
      </div>`:l.content&&(p=`<div class="note-card-body">${X(l.content)}</div>`);const O=l.audioMemo?.title||"ভয়েস নোট",h=!u&&l.audioMemo?.dataUrl?`
          <div class="memo-pill" data-stop-card="1">
            <div class="memo-pill-info">
              <span class="memo-wave-icon">${r.wave}</span>
              <span class="memo-pill-title">${X(O)}</span>
              <span class="memo-pill-dur">(${l.audioMemo.durationSec||1}s)</span>
            </div>
            <button type="button" class="play-preview-btn memo-play-btn ${S===b?"playing":""}" data-play-memo="${b}" data-memo-note="${l.id}">
              ${S===b?r.stop:r.play}
            </button>
          </div>
        `:"",y=Xt({color:l.color,customColor:l.customColor,bgImage:l.bgImage,isLocked:u}),E=(l.title||"").trim(),k=!!(!u&&l.image),I=!u&&!E&&!(l.content||"").trim()&&!!l.audioMemo?.dataUrl,U=E||(u?"প্রাইভেট নোট":l.type==="checklist"?"চেকলিস্ট":I?"ভয়েস মেমো":""),J=!U&&!l.trashed;return`
      <article class="note-card ${y.extraClass} ${J&&!k?"untitled-card":""}" ${y.styleAttr} data-open-note="${l.id}">
        ${k?`<img class="note-card-img" src="${l.image}" alt="" loading="lazy" />`:""}
        ${J?`
          <button class="icon-btn pin-btn pin-floating ${l.pinned?"pinned":""} ${k?"pin-below-img":""}" data-toggle-pin="${l.id}" title="${l.pinned?"আনপিন":"পিন করুন"}">
            ${l.pinned?r.pinFilled:r.pin}
          </button>
        `:`
          <div class="note-card-header">
            <div class="note-card-title ${!E&&I?"subtle-auto-title":""}">${X(U)}</div>
            ${l.trashed?"":`
              <div class="note-card-meta-icons">
                ${u?`<span class="locked-card-icon" title="লক করা">${r.lock}</span>`:""}
                <button class="icon-btn pin-btn ${l.pinned?"pinned":""}" data-toggle-pin="${l.id}" title="${l.pinned?"আনপিন":"পিন করুন"}">
                  ${l.pinned?r.pinFilled:r.pin}
                </button>
              </div>
            `}
          </div>
        `}
        ${p}
        ${h}
        ${x?`<div class="note-tags">${x}</div>`:""}
        <div class="note-card-footer" ${l.trashed?'data-stop-card="1"':""}>
          <div class="note-timestamp" title="তৈরির সময়">
            ${X(i)}${m>0?` • এডিট (${m})`:""}
          </div>
          ${l.trashed?`
            <div class="note-card-actions" style="opacity:1;">
              <button class="icon-btn" style="color:var(--c-emerald);" data-restore-note="${l.id}" title="পুনরুদ্ধার">${r.restore}</button>
              <button class="icon-btn" style="color:var(--c-rose);" data-destroy-note="${l.id}" title="মুছে ফেলুন">${r.trash}</button>
            </div>
          `:""}
        </div>
      </article>
    `}function oe(l,d,u,i){if(t.filter==="calendar"&&o){o(l,d,i,async k=>{await W(k,i)}),K(d,i);return}const m=(d.labels||[]).filter(k=>!k.deleted),S=(d.folders||[]).filter(k=>!k.deleted);t.filter.startsWith("folder:")&&!S.some(k=>k.id===t.filter.slice(7))?(t.filter="all",t.composerFolderId=""):t.filter.startsWith("label:")&&!m.some(k=>k.name===t.filter.slice(6))&&(t.filter="all");const b=new Map(S.map(k=>[k.id,k.name])),v=z(d.notes,u).sort((k,I)=>I.updatedAt-k.updatedAt),$=v.filter(k=>k.pinned&&t.filter==="all"),x=t.filter==="all"?v.filter(k=>!k.pinned):v,p=Vt(),O=t.filter.startsWith("folder:")?t.filter.slice(7):"",h=O?S.find(k=>k.id===O):null,y=t.filter==="private"?"প্রাইভেট নোটস (লক করা নোটসমূহ)":t.filter==="archive"?"আর্কাইভ করা নোট":t.filter==="trash"?"ট্র্যাশ বক্স":h?`ফোল্ডার: ${h.name}`:t.filter.startsWith("label:")?`লেবেল: ${t.filter.slice(6)}`:"",E=Xt({color:t.composerColor,customColor:t.composerCustomColor,bgImage:t.composerBgImage,isLocked:!1});l.innerHTML=`
      ${t.filter==="all"||t.filter.startsWith("folder:")||t.filter==="private"?`
        <div class="home-folders-bar" id="home-folders-sticky-bar">
          <button type="button" class="home-folder-chip ${t.filter==="all"?"active":""}" data-folder-filter="all">
            ${r.bulb}
            <span>সব নোট</span>
          </button>
          ${S.map(k=>`
              <button type="button" class="home-folder-chip ${t.filter===`folder:${k.id}`?"active":""}" data-home-folder="${X(k.id)}">
                ${r.folder}
                <span>${X(k.name)}</span>
              </button>`).join("")}
          <button type="button" class="home-folder-chip ${t.filter==="private"?"active":""}" data-folder-filter="private">
            ${r.lock}
            <span>প্রাইভেট</span>
          </button>
          <button type="button" class="home-folder-chip add-folder-chip" id="home-add-folder-chip">
            ${r.plus}
            <span>ফোল্ডার</span>
          </button>
        </div>
      `:""}

      ${y&&t.filter!=="all"?`
        <div class="active-filter-bar">
          <div class="section-label" style="font-size:0.92rem;margin:0;color:var(--text-primary);">
            ${t.filter==="private"?r.lock:h?r.folder:""}
            <span>${X(y)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            ${t.filter==="private"?`
              <button type="button" class="date-chip selected" id="btn-manage-lock-pass">
                ${r.lock} লক পাসওয়ার্ড সেটিংস
              </button>
            `:""}
            ${h?`
              <button type="button" class="icon-btn" id="btn-folder-options-menu" title="ফোল্ডার অপশন">
                ${r.moreVert}
              </button>
            `:""}
          </div>
        </div>
      `:""}

      ${t.filter!=="trash"&&t.filter!=="archive"?`
        <div class="composer-card ${E.extraClass} ${t.composerOpen?"":"is-collapsed"}" ${E.styleAttr}>
          ${t.composerOpen?`
            <div class="composer-expanded">
              ${t.composerImage?`
                <div class="composer-image-preview">
                  <img src="${t.composerImage}" alt="" />
                  <button class="remove-img-btn" id="remove-composer-img">${r.close}</button>
                </div>
              `:""}
              <div class="composer-top">
                <input class="note-title-input" id="composer-title" placeholder="শিরোনাম..." value="${X(t.composerTitle)}" />
                <div style="display:flex;gap:4px;">
                  <button type="button" class="icon-btn" style="${t.composerLocked?"color:var(--c-amber);background:var(--c-amber-soft);":""}" id="composer-lock-btn" title="${t.composerLocked?"লক চালু আছে":"প্রাইভেট লক করুন"}">
                    ${t.composerLocked?r.lock:r.unlock}
                  </button>
                  <button type="button" class="icon-btn" style="${t.composerPinned?"color:var(--c-amber);background:var(--c-amber-soft);":""}" id="composer-pin-btn" title="পিন করুন">
                    ${t.composerPinned?r.pinFilled:r.pin}
                  </button>
                </div>
              </div>

              ${t.composerLocked?`
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;background:var(--c-amber-soft);color:var(--c-amber);font-size:0.78rem;font-weight:600;">
                  <span style="display:inline-flex;align-items:center;gap:6px;">${r.lock} এই নোটটি প্রাইভেট লক অবস্থায় সেভ হবে</span>
                  <button type="button" class="date-chip selected" id="comp-lock-save-now">এখনই লক ও সেভ</button>
                </div>
              `:""}

              <!-- Folder Selector Bar inside Composer -->
              <div class="note-folder-row">
                <span class="note-folder-label">
                  ${r.folder} ফোল্ডার:
                </span>
                <select class="note-inline-select" id="composer-folder-select">
                  <option value="">সাধারণ (ফোল্ডার ছাড়া)</option>
                  ${S.map(k=>`<option value="${X(k.id)}" ${t.composerFolderId===k.id?"selected":""}>${X(k.name)}</option>`).join("")}
                </select>
                <button type="button" class="date-chip" id="composer-new-folder-btn" title="নতুন ফোল্ডার তৈরি করুন">
                  ${r.plus} নতুন ফোল্ডার
                </button>
              </div>

              ${t.composerType==="text"?`
                <textarea class="note-body-input" id="composer-body" placeholder="নোট লিখুন অথবা মাইক বাটনে চেপে মুখে বলুন...">${X(t.composerContent)}</textarea>
              `:`
                <div class="note-checklist">
                  ${t.composerChecklist.map((k,I)=>`
                    <div class="check-row ${k.done?"done":""}">
                      <input type="checkbox" data-comp-check="${I}" ${k.done?"checked":""} />
                      <input type="text" class="check-edit-input" data-comp-text="${I}" placeholder="আইটেম লিখুন..." value="${X(k.text)}" />
                      <button class="icon-btn" data-comp-del="${I}" style="width:28px;height:28px;">${r.close}</button>
                    </div>`).join("")}
                  <button class="btn-ghost" id="add-comp-check-row" style="align-self:flex-start;">
                    ${r.plus} নতুন লাইন
                  </button>
                </div>
              `}

              ${t.composerAudio?`
                <div class="memo-pill">
                  <div style="display:flex;align-items:center;gap:7px;font-size:0.81rem;font-weight:600;min-width:0;flex:1;">
                    <span style="color:var(--c-amber);display:inline-flex;flex-shrink:0;">${r.wave}</span>
                    <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${X(t.composerAudio.title||"ভয়েস নোট")}</span>
                    <span style="font-size:0.72rem;color:var(--text-secondary);flex-shrink:0;">(${t.composerAudio.durationSec}s)</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:5px;">
                    <button type="button" class="icon-btn" style="width:26px;height:26px;" id="comp-rename-memo-btn" title="ভয়েস নোটের নাম পরিবর্তন">${r.edit}</button>
                    <button type="button" class="play-preview-btn ${p==="comp_memo"?"playing":""}" style="width:30px;height:30px;" data-play-memo="comp_memo" id="comp-play-memo-btn">
                      ${p==="comp_memo"?r.stop:r.play}
                    </button>
                    <button type="button" class="icon-btn" style="width:26px;height:26px;color:var(--c-rose);" id="comp-remove-memo-btn">${r.close}</button>
                  </div>
                </div>
              `:""}

              ${t.composerLabels.length>0?`
                <div class="note-tags">
                  ${t.composerLabels.map(k=>`<span class="tag-badge"><span class="label-color-dot" style="background:${Wt(k)};"></span>${X(k)}</span>`).join("")}
                </div>
              `:""}

              <div class="color-row">
                ${Yn.map(k=>`
                  <button type="button" class="color-dot swatch-${k.id} ${t.composerColor===k.id&&!t.composerBgImage?"selected":""}" data-comp-color="${k.id}" title="${k.label}"></button>`).join("")}
                <label class="color-dot custom-color-wheel-dot ${t.composerColor==="custom"&&!t.composerBgImage?"selected":""}" title="অসংখ্য কাস্টম কালার থেকে বেছে নিন">
                  <input type="color" id="comp-custom-color-inp" value="${X(t.composerCustomColor||"#f59e0b")}" style="opacity:0;width:0;height:0;position:absolute;" />
                </label>
                <label class="date-chip ${t.composerBgImage?"selected":""}" style="cursor:pointer;flex-shrink:0;" title="কার্ডের ব্যাকগ্রাউন্ডে ফটো সেট করুন">
                  ${r.image} <span>কার্ড ফটো</span>
                  <input type="file" accept="image/*" id="comp-bg-img-inp" hidden />
                </label>
                ${t.composerBgImage?`
                  <button type="button" class="date-chip" id="comp-clear-bg-img" style="color:var(--c-rose);flex-shrink:0;">ফটো সরান</button>
                `:""}
              </div>

              ${t.showLabelPicker?`
                <div class="filter-bar">
                  ${m.map(k=>`
                    <button type="button" class="filter-chip ${t.composerLabels.includes(k.name)?"active":""}" data-comp-label="${X(k.name)}">
                      ${X(k.name)}
                    </button>`).join("")}
                </div>
              `:""}

              <div class="editor-footer-stack">
                <div class="editor-toolbar-row">
                  <button type="button" class="icon-btn" style="color:var(--c-blue);" id="comp-dictate-btn" title="মুখে বলে লিখুন (Voice-to-Text)">${r.mic}</button>
                  <button type="button" class="date-chip" id="comp-lang-btn" style="height:28px;flex-shrink:0;" title="ভয়েস ভাষা পরিবর্তন">${t.voiceLang==="bn-BD"?"বাংলা":"EN"}</button>
                  <button type="button" class="icon-btn ${t.recordingTarget==="composer"?"recording-pulse":""}" id="comp-record-memo-btn" title="${t.recordingTarget==="composer"?"রেকর্ড থামান":"অডিও মেমো রেকর্ড করুন"}">${r.wave}</button>
                  <button type="button" class="icon-btn" id="comp-sketch-btn" title="হাতে আঁকুন">${r.brush}</button>
                  <button type="button" class="icon-btn" id="toggle-comp-type" title="চেকলিস্ট">${r.checklist}</button>
                  <button type="button" class="icon-btn" id="toggle-comp-labels" title="লেবেল">${r.tag}</button>
                  <label class="icon-btn" title="ছবি" style="cursor:pointer;">
                    ${r.image}
                    <input type="file" accept="image/*" id="composer-img-input" hidden />
                  </label>
                </div>
                <div class="editor-actions-row">
                  <div class="editor-actions-right">
                    <button type="button" class="btn-ghost" id="cancel-composer-btn">বাতিল</button>
                    <button type="button" class="btn-primary btn-amber" id="save-composer-btn">${t.composerLocked?"লক ও সেভ করুন":"সেভ করুন"}</button>
                  </div>
                </div>
              </div>
            </div>
          `:`
            <div class="composer-collapsed" id="open-composer-bar">
              <div class="composer-collapsed-left">
                <span style="color:var(--c-amber);display:inline-flex;">${r.edit}</span>
                <span>নতুন একটি রঙিন নোট লিখুন...</span>
              </div>
              <div style="display:flex;gap:3px;" data-stop-open="1">
                <button class="icon-btn" style="color:var(--c-rose);" id="quick-open-voice" title="ভয়েস নোট বা ভয়েস টাইপিং">${r.mic}</button>
                <button class="icon-btn" style="color:var(--c-violet);" id="quick-open-sketch" title="হাতে আঁকুন">${r.brush}</button>
                <button class="icon-btn" style="color:var(--c-emerald);" id="quick-open-checklist" title="চেকলিস্ট নোট">${r.checklist}</button>
                <label class="icon-btn" style="color:var(--c-sky);cursor:pointer;" title="ছবি যুক্ত করুন">
                  ${r.image}
                  <input type="file" accept="image/*" id="quick-composer-img" hidden />
                </label>
              </div>
            </div>
          `}
        </div>
      `:""}

      ${v.length===0?`
        <div class="empty-state">
          <div class="empty-icon-circle">${t.filter==="private"?r.lock:h?r.folder:r.bulb}</div>
          <div>${u?"কোনো নোট খুঁজে পাওয়া যায়নি":t.filter==="trash"?"ট্র্যাশ বক্স একদম খালি":t.filter==="archive"?"কোনো আর্কাইভ করা নোট নেই":t.filter==="private"?"এখনো কোনো প্রাইভেট লক করা নোট নেই — যেকোনো নোটে লক আইকন চাপলে এখানে জমা হবে":h?`"${X(h.name)}" ফোল্ডারে এখনো কোনো নোট নেই — উপরে লিখে সেভ করুন`:"এখনো কোনো নোট নেই — উপরে ক্লিক করে নতুন নোট তৈরি করুন"}</div>
        </div>
      `:""}

      ${$.length>0?`
        <div class="section-label">${r.pinFilled} পিন করা নোট</div>
        <div class="notes-masonry">
          ${$.map(k=>te(k,b)).join("")}
        </div>
      `:""}

      ${x.length>0?`
        ${$.length>0?'<div class="section-label" style="color:var(--text-muted);">অন্যান্য নোট</div>':""}
        <div class="notes-masonry">
          ${x.map(k=>te(k,b)).join("")}
        </div>
      `:""}
    `,j(l,d,i),K(d,i)}function ie(l,d,u){document.getElementById("folder-options-sheet")?.remove();const i=document.createElement("div");i.id="folder-options-sheet",i.className="modal-backdrop sub-modal-backdrop",i.innerHTML=`
      <div class="modal-box" style="max-width:370px;">
        <div class="sheet-handle"></div>
        <div class="composer-top">
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="tasks-title-icon" style="background:var(--c-teal-soft);color:var(--c-teal);">${r.folder}</span>
            <h3 style="font-size:0.98rem;font-weight:700;">${X(l.name)}</h3>
          </div>
          <button type="button" class="icon-btn" id="close-folder-sheet">${r.close}</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <button type="button" class="provider-btn" id="sheet-rename-folder" style="justify-content:flex-start;height:42px;">
            ${r.edit}
            <span>ফোল্ডারের নাম পরিবর্তন করুন</span>
          </button>
          <button type="button" class="provider-btn" id="sheet-lock-all-folder" style="justify-content:flex-start;height:42px;">
            ${r.lock}
            <span>এই ফোল্ডারের সব নোট লক করুন</span>
          </button>
          <button type="button" class="provider-btn" id="sheet-delete-folder" style="justify-content:flex-start;height:42px;color:var(--c-rose);border-color:rgba(244,63,94,0.3);">
            ${r.trash}
            <span>ফোল্ডারটি মুছে ফেলুন</span>
          </button>
        </div>
      </div>
    `,document.body.appendChild(i);const m=()=>i.remove();i.addEventListener("click",S=>{S.target===i&&m()}),i.querySelector("#close-folder-sheet")?.addEventListener("click",m),i.querySelector("#sheet-rename-folder")?.addEventListener("click",async()=>{m();const S=await he({title:"ফোল্ডারের নাম পরিবর্তন করুন",initialValue:l.name,confirmText:"সেভ করুন"});!S||!S.trim()||(await N(b=>{const v=(b.folders||[]).find($=>$.id===l.id);v&&(v.name=S.trim(),v.updatedAt=Date.now())}),e("ফোল্ডারের নাম আপডেট হয়েছে"),u())}),i.querySelector("#sheet-lock-all-folder")?.addEventListener("click",async()=>{m(),await q()&&(await N(b=>{b.notes.forEach(v=>{!v.deleted&&!v.trashed&&v.folderId===l.id&&!v.locked&&(v.locked=!0,v.updatedAt=Date.now())})}),e("এই ফোল্ডারের সব নোট লক করা হয়েছে"),u())}),i.querySelector("#sheet-delete-folder")?.addEventListener("click",async()=>{m(),await Zt({title:"ফোল্ডার মুছে ফেলবেন?",message:`আপনি কি নিশ্চিতভাবে "${l.name}" ফোল্ডারটি মুছে ফেলতে চান? (ভেতরের নোটগুলো মুছে যাবে না, সব নোটে সুরক্ষিত থাকবে)`,confirmText:"হ্যাঁ, মুছে ফেলুন",cancelText:"না, থাকুক",danger:!0})&&(await N(b=>{const v=(b.folders||[]).find($=>$.id===l.id);v&&(v.deleted=!0,v.updatedAt=Date.now()),b.notes.forEach($=>{$.folderId===l.id&&($.folderId="",$.updatedAt=Date.now())})}),t.filter="all",t.composerFolderId="",e("ফোল্ডারটি মুছে ফেলা হয়েছে"),u())})}function P(l=12){try{navigator.vibrate?.(l)}catch{}}function H(l,d){const u=document.documentElement.clientWidth||window.innerWidth,i=document.documentElement.clientHeight||window.innerHeight,m=l.offsetWidth||268,S=l.offsetHeight||54,b=d.left+d.width/2,v=Math.min(Math.max(10,Math.round(b-m/2)),Math.max(10,u-m-10));let $=Math.round(d.top-S-10);$<68&&(d.bottom+S+14<i-72?$=Math.round(d.bottom+10):$=Math.max(72,Math.min(Math.round(d.top+14),i-S-80))),l.style.left=`${v}px`,l.style.top=`${$}px`}function L(l,d,u,i={}){document.getElementById("note-quick-actions-sheet")?.remove(),document.querySelectorAll(".reaction-target-card").forEach(G=>G.classList.remove("reaction-target-card")),window.getSelection?.()?.removeAllRanges?.();const m=i.anchorCard||document.querySelector(`[data-open-note="${l.id}"]`),S=m?m.getBoundingClientRect():{left:window.innerWidth/2-80,top:window.innerHeight/2-40,width:160,bottom:window.innerHeight/2+40};m&&m.classList.add("reaction-target-card");const b=[{id:"pin",label:l.pinned?"আনপিন":"পিন",icon:l.pinned?r.pinFilled:r.pin,tone:"rx-amber"},{id:"lock",label:l.locked?"লক খুলুন":"লক",icon:l.locked?r.unlock:r.lock,tone:"rx-violet"},{id:"folder",label:"ফোল্ডার",icon:r.folder,tone:"rx-teal"},...l.locked?[]:[{id:"task",label:"টাস্কে পাঠান",icon:r.sendToTask,tone:"rx-blue"}],{id:"archive",label:l.archived?"আনআর্কাইভ":"আর্কাইভ",icon:r.archive,tone:"rx-emerald"},{id:"trash",label:"ডিলিট",icon:r.trash,tone:"rx-rose"}],v=document.createElement("div");v.id="note-quick-actions-sheet",v.className="reaction-backdrop sub-modal-backdrop",v.innerHTML=`
      <div class="reaction-bar-popover" id="note-reaction-bar" role="toolbar" aria-label="নোট কুইক অ্যাকশন">
        ${b.map(G=>`
            <button type="button" class="reaction-btn ${G.tone}" data-rx-action="${G.id}" aria-label="${X(G.label)}">
              <span class="reaction-tooltip">${X(G.label)}</span>
              ${G.icon}
            </button>`).join("")}
      </div>
    `,document.body.appendChild(v);const $=v.querySelector("#note-reaction-bar");H($,S);let x=!!i.fromTouchHold,p=!1,O="",h=0;const y=Number(i.startX||0),E=Number(i.startY||0),k=()=>{window.removeEventListener("touchmove",ee,{capture:!0}),window.removeEventListener("touchend",F,{capture:!0}),window.removeEventListener("touchcancel",be,{capture:!0}),window.removeEventListener("pointermove",M,{capture:!0}),window.removeEventListener("pointerup",re,{capture:!0}),window.removeEventListener("pointercancel",be,{capture:!0})},I=()=>{k(),m?.classList.remove("reaction-target-card"),v.remove()},U=G=>{O!==G&&(O=G,$?.querySelectorAll("[data-rx-action]").forEach(ne=>{ne.classList.toggle("is-active",ne.dataset.rxAction===G)}),G&&P(8))},J=()=>{k(),x=!1;const G=(d.folders||[]).filter(Q=>!Q.deleted);v.innerHTML=`
        <div class="reaction-folder-popover" id="rx-folder-box">
          <div class="rx-folder-heading">ফোল্ডার নির্বাচন করুন</div>
          <button type="button" class="rx-folder-item ${l.folderId?"":"selected"}" data-rx-folder="">
            <span style="display:inline-flex;align-items:center;gap:7px;min-width:0;">
              ${r.bulb}
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">ফোল্ডার ছাড়া (সাধারণ)</span>
            </span>
            ${l.folderId?"":r.check}
          </button>
          ${G.map(Q=>{const se=(l.folderId||"")===Q.id;return`
                <button type="button" class="rx-folder-item ${se?"selected":""}" data-rx-folder="${X(Q.id)}">
                  <span style="display:inline-flex;align-items:center;gap:7px;min-width:0;">
                    ${r.folder}
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${X(Q.name)}</span>
                  </span>
                  ${se?r.check:""}
                </button>
              `}).join("")}
          <button type="button" class="rx-folder-item new-folder-row" id="rx-create-new-folder">
            <span style="display:inline-flex;align-items:center;gap:7px;">
              ${r.plus}
              <span>নতুন ফোল্ডার তৈরি</span>
            </span>
          </button>
        </div>
      `;const ne=v.querySelector("#rx-folder-box");ne&&H(ne,S),v.querySelectorAll("[data-rx-folder]").forEach(Q=>{Q.addEventListener("click",async se=>{se.stopPropagation();const ye=Q.dataset.rxFolder||"";I(),await N(Ge=>{const me=Ge.notes.find(ze=>ze.id===l.id);me&&(me.folderId=ye,me.updatedAt=Date.now())}),e(ye?"নোটটি ফোল্ডারে রাখা হয়েছে":"ফোল্ডার থেকে সরানো হয়েছে")})}),v.querySelector("#rx-create-new-folder")?.addEventListener("click",async Q=>{Q.stopPropagation(),I();const se=await he({title:"নতুন ফোল্ডার তৈরি করুন",placeholder:"ফোল্ডারের নাম লিখুন..."});if(!se||!se.trim())return;const ye=se.trim();let Ge=le();await N(me=>{me.folders=Array.isArray(me.folders)?me.folders:[];const ze=me.folders.find(Ve=>!Ve.deleted&&Ve.name.toLowerCase()===ye.toLowerCase());ze?Ge=ze.id:me.folders.push({id:Ge,name:ye,updatedAt:Date.now(),deleted:!1});const qe=me.notes.find(Ve=>Ve.id===l.id);qe&&(qe.folderId=Ge,qe.updatedAt=Date.now())}),e(`"${ye}" ফোল্ডারে রাখা হয়েছে`),u()})},Z=async G=>{if(G){if(G==="folder"){J();return}if(I(),G==="pin")await N(ne=>{const Q=ne.notes.find(se=>se.id===l.id);Q&&(Q.pinned=!Q.pinned,Q.updatedAt=Date.now())}),e(l.pinned?"নোট আনপিন করা হয়েছে":"নোট পিন করা হয়েছে");else if(G==="lock")if(l.locked){if(!await B())return;await N(Q=>{const se=Q.notes.find(ye=>ye.id===l.id);se&&(se.locked=!1,se.updatedAt=Date.now())}),e("নোটের লক সরানো হয়েছে")}else{if(!await q())return;await N(Q=>{const se=Q.notes.find(ye=>ye.id===l.id);se&&(se.locked=!0,se.updatedAt=Date.now())}),e("নোটটি লক করে প্রাইভেট করা হয়েছে")}else if(G==="task"){if(l.locked&&!await B())return;a&&a(l)}else if(G==="archive"){if(l.locked&&!await B())return;await N(ne=>{const Q=ne.notes.find(se=>se.id===l.id);Q&&(Q.archived=!Q.archived,Q.pinned=!1,Q.updatedAt=Date.now())}),e("আর্কাইভ আপডেট হয়েছে")}else if(G==="trash"){if(l.locked&&!await B())return;await N(ne=>{const Q=ne.notes.find(se=>se.id===l.id);Q&&(Q.trashed=!0,Q.pinned=!1,Q.updatedAt=Date.now())}),e("নোটটি ট্র্যাশে পাঠানো হয়েছে")}}},ue=(G,ne)=>{if(!$)return"";const Q=$.offsetLeft,se=$.offsetTop,ye=$.offsetWidth,Ge=$.offsetHeight,me=se-52,ze=Math.max(se+Ge+96,E+54);if(ne<me||ne>ze||G<Q-16||G>Q+ye+16)return"";let qe="",Ve=1/0;return $.querySelectorAll("[data-rx-action]").forEach(It=>{const jt=It.offsetWidth||40,an=Q+It.offsetLeft+jt/2,pt=Math.abs(G-an);pt<Ve&&pt<=jt*.78&&(Ve=pt,qe=It.dataset.rxAction||"")}),qe},xe=(G,ne)=>{if(!p){if(Math.hypot(G-y,ne-E)<9)return;p=!0}const Q=ue(G,ne);U(Q)},de=()=>{if(x=!1,h=Date.now(),k(),p&&O){const G=O;P(12),Z(G)}else U("")};function ee(G){if(!x)return;const ne=G.touches?.[0];ne&&(G.cancelable&&G.preventDefault(),xe(ne.clientX,ne.clientY))}function F(G){x&&(G.cancelable&&G.preventDefault(),de())}function M(G){!x||G.pointerType==="touch"||xe(G.clientX,G.clientY)}function re(G){!x||G.pointerType==="touch"||de()}function be(){x=!1,k(),U("")}x&&(window.addEventListener("touchmove",ee,{passive:!1,capture:!0}),window.addEventListener("touchend",F,{passive:!1,capture:!0}),window.addEventListener("touchcancel",be,{passive:!0,capture:!0}),window.addEventListener("pointermove",M,{passive:!0,capture:!0}),window.addEventListener("pointerup",re,{passive:!0,capture:!0}),window.addEventListener("pointercancel",be,{passive:!0,capture:!0})),$?.querySelectorAll("[data-rx-action]").forEach(G=>{G.addEventListener("click",ne=>{ne.stopPropagation(),P(10),Z(G.dataset.rxAction)})}),v.addEventListener("click",G=>{x||h&&Date.now()-h<240||G.target===v&&I()})}function j(l,d,u){l.querySelector("#btn-manage-lock-pass")?.addEventListener("click",async()=>{await R()}),l.querySelector("#btn-folder-options-menu")?.addEventListener("click",()=>{if(!t.filter.startsWith("folder:"))return;const i=t.filter.slice(7),m=(d.folders||[]).find(S=>S.id===i&&!S.deleted);m&&ie(m,d,u)}),l.querySelectorAll("[data-folder-filter]").forEach(i=>{i.addEventListener("click",()=>{const m=i.dataset.folderFilter;t.filter=m,t.composerFolderId="",u()})}),l.querySelectorAll("[data-home-folder]").forEach(i=>{i.addEventListener("click",()=>{const m=i.dataset.homeFolder;t.filter=`folder:${m}`,t.composerFolderId=m,u()})}),l.querySelector("#home-add-folder-chip")?.addEventListener("click",async()=>{const i=await he({title:"নতুন ফোল্ডার তৈরি করুন",placeholder:"ফোল্ডারের নাম লিখুন..."});if(!i)return;const m=i.trim();if(!m)return;let S=le();await N(b=>{b.folders=Array.isArray(b.folders)?b.folders:[];const v=b.folders.find($=>!$.deleted&&$.name.toLowerCase()===m.toLowerCase());v?S=v.id:b.folders.push({id:S,name:m,updatedAt:Date.now(),deleted:!1})}),e(`"${m}" ফোল্ডার তৈরি হয়েছে`),u()}),l.querySelector("#composer-folder-select")?.addEventListener("change",i=>{t.composerFolderId=i.target.value}),l.querySelector("#composer-new-folder-btn")?.addEventListener("click",async()=>{const i=await he({title:"নতুন ফোল্ডার তৈরি করুন",placeholder:"ফোল্ডারের নাম লিখুন..."});if(!i)return;const m=i.trim();if(!m)return;let S=le();await N(b=>{b.folders=Array.isArray(b.folders)?b.folders:[];const v=b.folders.find($=>!$.deleted&&$.name.toLowerCase()===m.toLowerCase());v?S=v.id:b.folders.push({id:S,name:m,updatedAt:Date.now(),deleted:!1})}),t.composerFolderId=S,e(`"${m}" ফোল্ডার নির্বাচন করা হয়েছে`),u()}),l.querySelector("#comp-lock-save-now")?.addEventListener("click",async()=>{De(),await _()||u()}),l.querySelector("#open-composer-bar")?.addEventListener("click",i=>{i.target.closest("[data-stop-open]")||A(u)}),l.querySelector("#quick-open-checklist")?.addEventListener("click",()=>{t.composerOpen=!0,t.composerType="checklist",t.composerColor="mint",u()}),l.querySelector("#quick-open-voice")?.addEventListener("click",()=>{t.composerOpen=!0,t.composerColor="coral",u()}),l.querySelector("#quick-open-sketch")?.addEventListener("click",async()=>{const i=await un();i&&(t.composerOpen=!0,t.composerImage=i,t.composerColor="lavender",u())}),l.querySelector("#quick-composer-img")?.addEventListener("change",async i=>{const m=i.target.files?.[0];if(m)try{t.composerImage=await ht(m),t.composerOpen=!0,t.composerColor="sky",u()}catch{e("ছবি যুক্ত করা যায়নি")}}),l.querySelector("#composer-title")?.addEventListener("input",i=>{t.composerTitle=i.target.value}),l.querySelector("#composer-body")?.addEventListener("input",i=>{t.composerContent=i.target.value}),l.querySelector("#composer-pin-btn")?.addEventListener("click",()=>{t.composerPinned=!t.composerPinned,u()}),l.querySelector("#composer-lock-btn")?.addEventListener("click",async()=>{!t.composerLocked&&!await q()||(t.composerLocked=!t.composerLocked,u())}),l.querySelector("#comp-lang-btn")?.addEventListener("click",()=>{t.voiceLang=t.voiceLang==="bn-BD"?"en-US":"bn-BD",u()}),l.querySelector("#comp-dictate-btn")?.addEventListener("click",async()=>{try{e(t.voiceLang==="bn-BD"?"বাংলায় কথা বলুন...":"Speak in English...");const i=await Nt(t.voiceLang);if(!i)return;if(t.composerType==="checklist"){const m=t.composerChecklist[t.composerChecklist.length-1];m&&!m.text.trim()?m.text=i:t.composerChecklist.push({id:le(),text:i,done:!1})}else t.composerContent=t.composerContent?`${t.composerContent.trim()} ${i}`:i;u()}catch(i){e(String(i?.message||i||"ভয়েস টাইপিং ব্যর্থ হয়েছে"))}}),l.querySelector("#comp-record-memo-btn")?.addEventListener("click",async()=>{try{if(t.recordingTarget==="composer"&&nt()){const i=await et();if(t.recordingTarget=null,i){const m=await he({title:"ভয়েস নোটের নাম দিন",placeholder:"যেমন: জরুরি কথা, আজকের নোট",initialValue:"ভয়েস নোট",confirmText:"সেভ করুন"});i.title=(m||"ভয়েস নোট").trim(),t.composerAudio=i,e("ভয়েস নোট যুক্ত হয়েছে")}u()}else await Vn(async()=>{if(t.recordingTarget==="composer")try{const i=await et();t.recordingTarget=null,i&&(i.title="ভয়েস নোট",t.composerAudio=i,e("সর্বোচ্চ ২ মিনিট অডিও রেকর্ড সম্পন্ন")),u()}catch{t.recordingTarget=null,u()}}),t.recordingTarget="composer",e("ভয়েস রেকর্ড হচ্ছে — থামাতে আবার চাপুন"),u()}catch(i){t.recordingTarget=null,e(String(i?.message||i||"মাইক্রোফোন চালু করা যায়নি")),u()}}),l.querySelector("#comp-rename-memo-btn")?.addEventListener("click",async()=>{if(!t.composerAudio)return;const i=await he({title:"ভয়েস নোটের নাম পরিবর্তন",initialValue:t.composerAudio.title||"ভয়েস নোট",confirmText:"সেভ করুন"});i&&i.trim()&&(t.composerAudio.title=i.trim(),u())}),l.querySelector("#comp-play-memo-btn")?.addEventListener("click",()=>{t.composerAudio?.dataUrl&&rn("comp_memo",t.composerAudio.dataUrl)}),l.querySelector("#comp-remove-memo-btn")?.addEventListener("click",()=>{De(),t.composerAudio=null,u()}),l.querySelector("#comp-sketch-btn")?.addEventListener("click",async()=>{const i=await un();i&&(t.composerImage=i,u())}),l.querySelector("#remove-composer-img")?.addEventListener("click",()=>{t.composerImage=null,u()}),l.querySelector("#composer-img-input")?.addEventListener("change",async i=>{const m=i.target.files?.[0];if(m)try{t.composerImage=await ht(m),u()}catch{e("ছবি যুক্ত করা যায়নি")}}),l.querySelector("#toggle-comp-labels")?.addEventListener("click",()=>{t.showLabelPicker=!t.showLabelPicker,u()}),l.querySelector("#toggle-comp-type")?.addEventListener("click",()=>{if(t.composerType==="text"){const i=t.composerContent.split(`
`).map(m=>m.trim()).filter(Boolean);t.composerChecklist=i.length?i.map(m=>({id:le(),text:m,done:!1})):[{id:le(),text:"",done:!1}],t.composerType="checklist"}else t.composerContent=t.composerChecklist.map(i=>i.text).filter(Boolean).join(`
`),t.composerType="text";u()}),l.querySelectorAll("[data-comp-color]").forEach(i=>{i.addEventListener("click",()=>{t.composerColor=i.dataset.compColor,t.composerCustomColor="",t.composerBgImage=null,u()})}),l.querySelector("#comp-custom-color-inp")?.addEventListener("change",i=>{t.composerColor="custom",t.composerCustomColor=i.target.value,t.composerBgImage=null,u()}),l.querySelector("#comp-bg-img-inp")?.addEventListener("change",async i=>{const m=i.target.files?.[0];if(m)try{t.composerBgImage=await ht(m,720,.78),e("কার্ডের ব্যাকগ্রাউন্ডে ফটো যুক্ত হয়েছে"),u()}catch{e("ছবি যুক্ত করা যায়নি")}}),l.querySelector("#comp-clear-bg-img")?.addEventListener("click",()=>{t.composerBgImage=null,u()}),l.querySelectorAll("[data-comp-label]").forEach(i=>{i.addEventListener("click",()=>{const m=i.dataset.compLabel;t.composerLabels.includes(m)?t.composerLabels=t.composerLabels.filter(S=>S!==m):t.composerLabels.push(m),u()})}),l.querySelectorAll("[data-comp-check]").forEach(i=>{i.addEventListener("change",()=>{const m=Number(i.dataset.compCheck);t.composerChecklist[m]&&(t.composerChecklist[m].done=i.checked,u())})}),l.querySelectorAll("[data-comp-text]").forEach(i=>{i.addEventListener("input",()=>{const m=Number(i.dataset.compText);t.composerChecklist[m]&&(t.composerChecklist[m].text=i.value)}),i.addEventListener("keydown",m=>{if(m.key==="Enter"){m.preventDefault(),t.composerChecklist.push({id:le(),text:"",done:!1}),u();const S=l.querySelectorAll("[data-comp-text]");S[S.length-1]?.focus()}})}),l.querySelectorAll("[data-comp-del]").forEach(i=>{i.addEventListener("click",()=>{const m=Number(i.dataset.compDel);t.composerChecklist.splice(m,1),t.composerChecklist.length===0&&t.composerChecklist.push({id:le(),text:"",done:!1}),u()})}),l.querySelector("#add-comp-check-row")?.addEventListener("click",()=>{t.composerChecklist.push({id:le(),text:"",done:!1}),u()}),l.querySelector("#cancel-composer-btn")?.addEventListener("click",async()=>{nt()&&await et(),t.recordingTarget=null,De(),w(),u()}),l.querySelector("#save-composer-btn")?.addEventListener("click",async()=>{De(),await _()||u()}),l.__nnScrollBound||(l.__nnScrollBound=!0,l.addEventListener("scroll",()=>{c&&c()},{passive:!0})),l.querySelectorAll("[data-open-note]").forEach(i=>{let m=null,S=!1,b=0,v=0;const $=()=>{m&&(clearTimeout(m),m=null),c===$&&(c=null)},x=(p,O,h)=>{if(h.closest("[data-stop-card]")||h.closest("[data-toggle-pin]"))return;const y=i.dataset.openNote,E=d.notes.find(k=>k.id===y);!E||E.trashed||(S=!1,b=p,v=O,$(),c=$,m=setTimeout(()=>{S=!0,P(14),L(E,d,u,{anchorCard:i,fromTouchHold:!0,startX:p,startY:O})},360))};i.addEventListener("touchstart",p=>{const O=p.touches?.[0];O&&x(O.clientX,O.clientY,p.target)},{passive:!0}),i.addEventListener("touchmove",p=>{const O=p.touches?.[0];O&&(Math.abs(O.clientX-b)>8||Math.abs(O.clientY-v)>8)&&$()},{passive:!0}),i.addEventListener("touchend",$),i.addEventListener("touchcancel",$),i.addEventListener("pointerdown",p=>{p.pointerType==="touch"||p.button!==0||x(p.clientX,p.clientY,p.target)}),i.addEventListener("pointermove",p=>{p.pointerType!=="touch"&&(Math.abs(p.clientX-b)>8||Math.abs(p.clientY-v)>8)&&$()}),i.addEventListener("pointerup",p=>{p.pointerType!=="touch"&&$()}),i.addEventListener("pointercancel",$),i.addEventListener("contextmenu",p=>{const O=i.dataset.openNote,h=d.notes.find(y=>y.id===O);!h||h.trashed||(p.preventDefault(),p.stopPropagation(),$(),S=!0,document.getElementById("note-quick-actions-sheet")||L(h,d,u,{anchorCard:i}))}),i.addEventListener("click",async p=>{if($(),S){S=!1;return}if(p.target.closest("[data-stop-card]")||p.target.closest("[data-toggle-pin]"))return;const O=i.dataset.openNote,h=d.notes.find(y=>y.id===O);h&&(h.locked&&!await B()||(f(h),t.editingNoteId=O,t.modalLabelOpen=!1,u()))})}),l.querySelectorAll("[data-memo-note]").forEach(i=>{i.addEventListener("click",m=>{m.stopPropagation();const S=d.notes.find(b=>b.id===i.dataset.memoNote);S?.audioMemo?.dataUrl&&rn(`card_${S.id}`,S.audioMemo.dataUrl)})}),l.querySelectorAll("[data-toggle-pin]").forEach(i=>{i.addEventListener("click",async m=>{m.stopPropagation();const S=i.dataset.togglePin;await N(b=>{const v=b.notes.find($=>$.id===S);v&&(v.pinned=!v.pinned,v.updatedAt=Date.now())})})}),l.querySelectorAll("[data-note-check]").forEach(i=>{i.addEventListener("change",async()=>{const m=i.dataset.noteCheck,S=i.dataset.itemId;await N(b=>{const v=b.notes.find(x=>x.id===m),$=v?.checklist?.find(x=>x.id===S);$&&($.done=i.checked,v.updatedAt=Date.now())})})}),l.querySelectorAll("[data-lock-note]").forEach(i=>{i.addEventListener("click",async m=>{m.stopPropagation();const S=i.dataset.lockNote,b=d.notes.find(v=>v.id===S);if(b)if(b.locked){if(!await B())return;await N($=>{const x=$.notes.find(p=>p.id===S);x&&(x.locked=!1,x.updatedAt=Date.now())}),e("নোটের লক সরানো হয়েছে")}else{if(!await q())return;await N($=>{const x=$.notes.find(p=>p.id===S);x&&(x.locked=!0,x.updatedAt=Date.now())}),e("নোটটি লক করে প্রাইভেট নোটে রাখা হয়েছে")}})}),l.querySelectorAll("[data-archive-note]").forEach(i=>{i.addEventListener("click",async()=>{const m=i.dataset.archiveNote;d.notes.find(b=>b.id===m)?.locked&&!await B()||(await N(b=>{const v=b.notes.find($=>$.id===m);v&&(v.archived=!v.archived,v.pinned=!1,v.updatedAt=Date.now())}),e("আর্কাইভ আপডেট হয়েছে"))})}),l.querySelectorAll("[data-trash-note]").forEach(i=>{i.addEventListener("click",async()=>{const m=i.dataset.trashNote;d.notes.find(b=>b.id===m)?.locked&&!await B()||(await N(b=>{const v=b.notes.find($=>$.id===m);v&&(v.trashed=!0,v.pinned=!1,v.updatedAt=Date.now())}),e("ট্র্যাশে সরানো হয়েছে"))})}),l.querySelectorAll("[data-restore-note]").forEach(i=>{i.addEventListener("click",async()=>{const m=i.dataset.restoreNote;await N(S=>{const b=S.notes.find(v=>v.id===m);b&&(b.trashed=!1,b.updatedAt=Date.now())}),e("নোট পুনরুদ্ধার হয়েছে")})}),l.querySelectorAll("[data-destroy-note]").forEach(i=>{i.addEventListener("click",async()=>{const m=i.dataset.destroyNote;d.notes.find(b=>b.id===m)?.locked&&!await B()||(await N(b=>{const v=b.notes.find($=>$.id===m);v&&(v.deleted=!0,v.updatedAt=Date.now())}),e("নোট মুছে ফেলা হয়েছে"))})}),l.querySelectorAll("[data-send-task]").forEach(i=>{i.addEventListener("click",async()=>{const m=d.notes.find(S=>S.id===i.dataset.sendTask);m&&(m.locked&&!await B()||a&&a(m))})})}function K(l,d){if(document.getElementById("note-edit-modal")?.remove(),!t.editingNoteId)return;const u=l.notes.find(h=>h.id===t.editingNoteId&&!h.deleted);if(!u){t.editingNoteId=null;return}const i=(l.labels||[]).filter(h=>!h.deleted),m=(l.folders||[]).filter(h=>!h.deleted),S=Array.isArray(u.history)?u.history.length:0,b=Vt(),v=`modal_${u.id}`,$=Xt({color:u.color,customColor:u.customColor,bgImage:u.bgImage,isLocked:!1}),x=document.createElement("div");x.id="note-edit-modal",x.className="modal-backdrop",x.innerHTML=`
      <div class="modal-box ${$.extraClass}" ${$.styleAttr}>
        <div class="sheet-handle"></div>
        ${u.image?`
          <div class="composer-image-preview">
            <img src="${u.image}" alt="" />
            <button class="remove-img-btn" id="modal-remove-img">${r.close}</button>
          </div>
        `:""}
        <div class="composer-top">
          <input class="note-title-input" id="modal-note-title" placeholder="শিরোনাম" value="${X(u.title)}" />
          <div style="display:flex;gap:4px;">
            <button class="icon-btn" style="${u.locked?"color:var(--c-amber);background:var(--c-amber-soft);":""}" id="modal-lock-btn" title="${u.locked?"লক খুলুন":"পিন লক করুন"}">
              ${u.locked?r.lock:r.unlock}
            </button>
            <button class="icon-btn" style="${u.pinned?"color:var(--c-amber);background:var(--c-amber-soft);":""}" id="modal-pin-btn" title="পিন">
              ${u.pinned?r.pinFilled:r.pin}
            </button>
          </div>
        </div>

        ${u.type==="checklist"?`
          <div class="note-checklist">
            ${(u.checklist||[]).map((h,y)=>`
              <div class="check-row ${h.done?"done":""}">
                <input type="checkbox" data-modal-check="${y}" ${h.done?"checked":""} />
                <input type="text" class="check-edit-input" data-modal-text="${y}" value="${X(h.text)}" placeholder="আইটেম..." />
                <button class="icon-btn" data-modal-del-item="${y}" style="width:28px;height:28px;">${r.close}</button>
              </div>`).join("")}
            <button class="btn-ghost" id="modal-add-check-item" style="align-self:flex-start;">${r.plus} নতুন আইটেম</button>
          </div>
        `:`
          <textarea class="note-body-input" id="modal-note-body" style="min-height:145px;" placeholder="নোট লিখুন...">${X(u.content)}</textarea>
        `}

        ${u.audioMemo?.dataUrl?`
          <div class="memo-pill">
            <div style="display:flex;align-items:center;gap:7px;font-size:0.81rem;font-weight:600;min-width:0;flex:1;">
              <span style="color:var(--c-amber);display:inline-flex;flex-shrink:0;">${r.wave}</span>
              <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${X(u.audioMemo.title||"ভয়েস নোট")}</span>
              <span style="font-size:0.72rem;color:var(--text-secondary);flex-shrink:0;">(${u.audioMemo.durationSec||1}s)</span>
            </div>
            <div style="display:flex;align-items:center;gap:5px;">
              <button type="button" class="icon-btn" style="width:26px;height:26px;" id="modal-rename-memo" title="ভয়েস নোটের নাম পরিবর্তন">${r.edit}</button>
              <button type="button" class="play-preview-btn ${b===v?"playing":""}" style="width:30px;height:30px;" data-play-memo="${v}" id="modal-play-memo">
                ${b===v?r.stop:r.play}
              </button>
              <button type="button" class="icon-btn" style="width:26px;height:26px;color:var(--c-rose);" id="modal-del-memo">${r.close}</button>
            </div>
          </div>
        `:""}

        <!-- Creation Time, Folder Selector & Clickable Edit History Pill -->
        <div class="note-meta-bar">
          <span>তৈরি: ${X(it(u.createdAt))}</span>
          <button type="button" class="date-chip" id="modal-open-history" title="এডিট হিস্ট্রি দেখুন">
            ${r.history}
            <span>এডিট হিস্ট্রি (${S})</span>
          </button>
        </div>

        <div class="note-folder-row">
          <span class="note-folder-label">
            ${r.folder} ফোল্ডার:
          </span>
          <select class="note-inline-select" id="modal-folder-select">
            <option value="">সাধারণ (ফোল্ডার ছাড়া)</option>
            ${m.map(h=>`<option value="${X(h.id)}" ${(u.folderId||"")===h.id?"selected":""}>${X(h.name)}</option>`).join("")}
          </select>
          <button type="button" class="date-chip" id="modal-new-folder-btn">
            ${r.plus} নতুন ফোল্ডার
          </button>
        </div>

        ${(u.labels||[]).length>0?`
          <div class="note-tags">
            ${u.labels.map(h=>`<span class="tag-badge"><span class="label-color-dot" style="background:${Wt(h)};"></span>${X(h)}</span>`).join("")}
          </div>
        `:""}

        <div class="color-row">
          ${Yn.map(h=>`
            <button class="color-dot swatch-${h.id} ${(u.color||"default")===h.id&&!u.bgImage?"selected":""}" data-modal-color="${h.id}" title="${h.label}"></button>`).join("")}
          <label class="color-dot custom-color-wheel-dot ${u.color==="custom"&&!u.bgImage?"selected":""}" title="অসংখ্য কাস্টম কালার থেকে বেছে নিন">
            <input type="color" id="modal-custom-color-inp" value="${X(u.customColor||"#f59e0b")}" style="opacity:0;width:0;height:0;position:absolute;" />
          </label>
          <label class="date-chip ${u.bgImage?"selected":""}" style="cursor:pointer;flex-shrink:0;" title="কার্ডের ব্যাকগ্রাউন্ডে ফটো সেট করুন">
            ${r.image} <span>কার্ড ফটো</span>
            <input type="file" accept="image/*" id="modal-bg-img-inp" hidden />
          </label>
          ${u.bgImage?`
            <button type="button" class="date-chip" id="modal-clear-bg-img" style="color:var(--c-rose);flex-shrink:0;">ফটো সরান</button>
          `:""}
        </div>

        ${t.modalLabelOpen?`
          <div class="filter-bar">
            ${i.map(h=>`
              <button class="filter-chip ${(u.labels||[]).includes(h.name)?"active":""}" data-modal-label="${X(h.name)}">
                ${X(h.name)}
              </button>`).join("")}
          </div>
        `:""}

        <div class="editor-footer-stack">
          <div class="editor-toolbar-row">
            <button class="icon-btn" style="color:var(--c-blue);" id="modal-dictate-btn" title="মুখে বলে লিখুন">${r.mic}</button>
            <button type="button" class="date-chip" id="modal-lang-btn" style="height:28px;flex-shrink:0;" title="ভয়েস ভাষা পরিবর্তন">${t.voiceLang==="bn-BD"?"বাংলা":"EN"}</button>
            <button class="icon-btn ${t.recordingTarget==="modal"?"recording-pulse":""}" id="modal-record-memo-btn" title="ভয়েস মেমো রেকর্ড">${r.wave}</button>
            <button class="icon-btn" id="modal-sketch-btn" title="হাতে আঁকুন">${r.brush}</button>
            <button class="icon-btn" id="modal-label-toggle" title="লেবেল">${r.tag}</button>
            <label class="icon-btn" title="ছবি" style="cursor:pointer;">
              ${r.image}
              <input type="file" accept="image/*" id="modal-img-input" hidden />
            </label>
            <button class="icon-btn" id="modal-copy-btn" title="লেখা কপি করুন">${r.copy}</button>
            <button class="icon-btn" style="color:var(--c-emerald);" id="modal-share-card-btn" title="কার্ড ছবি হিসেবে শেয়ার">${r.shareCard}</button>
            <button class="icon-btn" style="color:var(--c-sky);" id="modal-send-task" title="টাস্কে পাঠান">${r.sendToTask}</button>
          </div>
          <div class="editor-actions-row">
            <div class="editor-actions-left">
              <button class="icon-btn" id="modal-archive-btn" title="${u.archived?"আনআর্কাইভ":"আর্কাইভ করুন"}">${r.archive}</button>
              <button class="icon-btn" style="color:var(--c-rose);" id="modal-trash-btn" title="ট্র্যাশে পাঠান">${r.trash}</button>
            </div>
            <div class="editor-actions-right">
              <button class="btn-primary btn-amber" id="modal-close-save">সম্পন্ন</button>
            </div>
          </div>
        </div>
      </div>
    `,document.body.appendChild(x);const p=async({recordHistory:h=!1}={})=>{const y=x.querySelector("#modal-note-title")?.value??u.title,E=x.querySelector("#modal-note-body"),k=E?E.value:u.content,I=x.querySelectorAll("[data-modal-text]"),U=ce().vault?.notes?.find(de=>de.id===u.id)||u;let J=structuredClone(U.checklist||[]);U.type==="checklist"&&I.forEach(de=>{const ee=Number(de.dataset.modalText);J[ee]&&(J[ee].text=de.value)});const Z=U.type==="checklist"?"":k,ue=(U.title||"")!==y||(U.type==="checklist"?yt(U.checklist)!==yt(J):(U.content||"")!==Z);let xe=!1;if(h&&t.editSessionOriginal&&t.editSessionOriginal.noteId===U.id){const de=t.editSessionOriginal;xe=(de.title||"")!==y||(de.type||"text")!==(U.type||"text")||(U.type==="checklist"?yt(de.checklist)!==yt(J):(de.content||"")!==Z)}!ue&&!xe||await N(de=>{const ee=de.notes.find(F=>F.id===u.id);if(ee&&(ee.title=y,ee.type==="checklist"?ee.checklist=J:ee.content=k,ue&&(ee.updatedAt=Date.now()),h&&t.editSessionOriginal&&t.editSessionOriginal.noteId===ee.id)){const F=t.editSessionOriginal,M=(F.title||"").trim().length>0||(F.content||"").trim().length>0||(F.checklist||[]).some(re=>re.text?.trim());xe&&M&&(ee.history=Array.isArray(ee.history)?ee.history:[],ee.history.unshift({id:le(),savedAt:F.savedAt||ee.createdAt||Date.now(),title:F.title||"",content:F.content||"",type:F.type||"text",checklist:structuredClone(F.checklist||[])}),ee.history.length>15&&(ee.history=ee.history.slice(0,15)),ee.updatedAt=Date.now()),f(ee)}})},O=async()=>{if(t.recordingTarget==="modal"&&nt()){const h=await et();t.recordingTarget=null,h&&await N(y=>{const E=y.notes.find(k=>k.id===u.id);E&&(E.audioMemo=h)})}De(),await p({recordHistory:!0}),t.editingNoteId=null,t.editSessionOriginal=null,d()};x.addEventListener("click",h=>{h.target===x&&O()}),x.querySelector("#modal-close-save")?.addEventListener("click",O),x.querySelector("#modal-open-history")?.addEventListener("click",async()=>{await p({recordHistory:!0});const h=ce().vault.notes.find(y=>y.id===u.id)||u;vo({note:h,onRestore:async y=>{await N(E=>{const k=E.notes.find(I=>I.id===u.id);k&&(ko(k,y.title||"",y.content||"",y.checklist||[]),k.title=y.title||"",k.content=y.content||"",k.type=y.type||"text",k.checklist=structuredClone(y.checklist||[]),k.updatedAt=Date.now(),f(k))}),e("পূর্ববর্তী সংস্করণ ফিরিয়ে আনা হয়েছে"),d()}})}),x.querySelector("#modal-folder-select")?.addEventListener("change",async h=>{const y=h.target.value;await p(),await N(E=>{const k=E.notes.find(I=>I.id===u.id);k&&(k.folderId=y,k.updatedAt=Date.now())}),e(y?"নোটটি ফোল্ডারে সরানো হয়েছে":"নোটটি ফোল্ডার থেকে বের করা হয়েছে")}),x.querySelector("#modal-new-folder-btn")?.addEventListener("click",async()=>{await p();const h=await he({title:"নতুন ফোল্ডার তৈরি করুন",placeholder:"ফোল্ডারের নাম লিখুন..."});if(!h)return;const y=h.trim();if(!y)return;let E=le();await N(k=>{k.folders=Array.isArray(k.folders)?k.folders:[];const I=k.folders.find(J=>!J.deleted&&J.name.toLowerCase()===y.toLowerCase());I?E=I.id:k.folders.push({id:E,name:y,updatedAt:Date.now(),deleted:!1});const U=k.notes.find(J=>J.id===u.id);U&&(U.folderId=E,U.updatedAt=Date.now())}),e(`"${y}" ফোল্ডারে নোটটি রাখা হয়েছে`),d()}),x.querySelector("#modal-lock-btn")?.addEventListener("click",async()=>{if(u.locked)await p(),await N(h=>{const y=h.notes.find(E=>E.id===u.id);y&&(y.locked=!1,y.updatedAt=Date.now())}),e("নোটের লক সরানো হয়েছে");else{if(await p({recordHistory:!0}),!await q())return;await N(y=>{const E=y.notes.find(k=>k.id===u.id);E&&(E.locked=!0,E.updatedAt=Date.now())}),t.editingNoteId=null,t.editSessionOriginal=null,e("নোটটি লক করে প্রাইভেট নোটে সেভ করা হয়েছে"),d()}}),x.querySelector("#modal-pin-btn")?.addEventListener("click",async()=>{await p(),await N(h=>{const y=h.notes.find(E=>E.id===u.id);y&&(y.pinned=!y.pinned,y.updatedAt=Date.now())})}),x.querySelector("#modal-lang-btn")?.addEventListener("click",async()=>{await p(),t.voiceLang=t.voiceLang==="bn-BD"?"en-US":"bn-BD",d()}),x.querySelector("#modal-dictate-btn")?.addEventListener("click",async()=>{try{await p(),e(t.voiceLang==="bn-BD"?"বাংলায় কথা বলুন...":"Speak now...");const h=await Nt(t.voiceLang);if(!h)return;await N(y=>{const E=y.notes.find(k=>k.id===u.id);E&&(E.type==="checklist"?(E.checklist=E.checklist||[],E.checklist.push({id:le(),text:h,done:!1})):E.content=E.content?`${E.content.trim()} ${h}`:h,E.updatedAt=Date.now())})}catch(h){e(String(h?.message||h||"ভয়েস টাইপিং ব্যর্থ"))}}),x.querySelector("#modal-record-memo-btn")?.addEventListener("click",async()=>{try{if(await p(),t.recordingTarget==="modal"&&nt()){const h=await et();if(t.recordingTarget=null,h){const y=await he({title:"ভয়েস নোটের নাম দিন",placeholder:"যেমন: জরুরি কথা, আজকের নোট",initialValue:"ভয়েস নোট",confirmText:"সেভ করুন"});h.title=(y||"ভয়েস নোট").trim(),await N(E=>{const k=E.notes.find(I=>I.id===u.id);k&&(k.audioMemo=h,k.updatedAt=Date.now())}),e("ভয়েস নোট যুক্ত হয়েছে")}}else await Vn(async()=>{if(t.recordingTarget==="modal")try{const h=await et();t.recordingTarget=null,h?(h.title="ভয়েস নোট",await N(y=>{const E=y.notes.find(k=>k.id===u.id);E&&(E.audioMemo=h,E.updatedAt=Date.now())}),e("সর্বোচ্চ ২ মিনিট অডিও রেকর্ড সম্পন্ন")):d()}catch{t.recordingTarget=null,d()}}),t.recordingTarget="modal",e("রেকর্ড হচ্ছে — থামাতে আবার চাপুন"),d()}catch(h){t.recordingTarget=null,e(String(h?.message||h||"মাইক্রোফোন ত্রুটি"))}}),x.querySelector("#modal-rename-memo")?.addEventListener("click",async()=>{if(!u.audioMemo)return;await p();const h=await he({title:"ভয়েস নোটের নাম পরিবর্তন",initialValue:u.audioMemo.title||"ভয়েস নোট",confirmText:"সেভ করুন"});h&&h.trim()&&await N(y=>{const E=y.notes.find(k=>k.id===u.id);E?.audioMemo&&(E.audioMemo.title=h.trim(),E.updatedAt=Date.now())})}),x.querySelector("#modal-archive-btn")?.addEventListener("click",async()=>{De(),await p({recordHistory:!0}),await N(h=>{const y=h.notes.find(E=>E.id===u.id);y&&(y.archived=!y.archived,y.pinned=!1,y.updatedAt=Date.now())}),t.editingNoteId=null,t.editSessionOriginal=null,e("আর্কাইভ আপডেট হয়েছে"),d()}),x.querySelector("#modal-trash-btn")?.addEventListener("click",async()=>{De(),await p({recordHistory:!0}),await N(h=>{const y=h.notes.find(E=>E.id===u.id);y&&(y.trashed=!0,y.pinned=!1,y.updatedAt=Date.now())}),t.editingNoteId=null,t.editSessionOriginal=null,e("নোটটি ট্র্যাশে সরানো হয়েছে"),d()}),x.querySelector("#modal-play-memo")?.addEventListener("click",()=>{u.audioMemo?.dataUrl&&rn(v,u.audioMemo.dataUrl)}),x.querySelector("#modal-del-memo")?.addEventListener("click",async()=>{De(),await p(),await N(h=>{const y=h.notes.find(E=>E.id===u.id);y&&(y.audioMemo=null,y.updatedAt=Date.now())})}),x.querySelector("#modal-sketch-btn")?.addEventListener("click",async()=>{await p();const h=await un();h&&await N(y=>{const E=y.notes.find(k=>k.id===u.id);E&&(E.image=h,E.updatedAt=Date.now())})}),x.querySelector("#modal-copy-btn")?.addEventListener("click",async()=>{await p();const h=ce().vault.notes.find(k=>k.id===u.id)||u,y=h.type==="checklist"?(h.checklist||[]).map(k=>`${k.done?"[x]":"[ ]"} ${k.text}`).join(`
`):h.content||"",E=[h.title,y].filter(Boolean).join(`

`);try{await navigator.clipboard.writeText(E),e("নোটের লেখা কপি হয়েছে")}catch{e("কপি করা যায়নি")}}),x.querySelector("#modal-share-card-btn")?.addEventListener("click",async()=>{await p();const h=ce().vault.notes.find(y=>y.id===u.id)||u;await yo(h,e)}),x.querySelector("#modal-remove-img")?.addEventListener("click",async()=>{await p(),await N(h=>{const y=h.notes.find(E=>E.id===u.id);y&&(y.image=null,y.updatedAt=Date.now())})}),x.querySelector("#modal-img-input")?.addEventListener("change",async h=>{const y=h.target.files?.[0];if(y)try{const E=await ht(y);await p(),await N(k=>{const I=k.notes.find(U=>U.id===u.id);I&&(I.image=E,I.updatedAt=Date.now())})}catch{e("ছবি যুক্ত করা যায়নি")}}),x.querySelector("#modal-label-toggle")?.addEventListener("click",async()=>{await p(),t.modalLabelOpen=!t.modalLabelOpen,d()}),x.querySelectorAll("[data-modal-color]").forEach(h=>{h.addEventListener("click",async()=>{await p(),await N(y=>{const E=y.notes.find(k=>k.id===u.id);E&&(E.color=h.dataset.modalColor,E.customColor="",E.bgImage=null,E.updatedAt=Date.now())})})}),x.querySelector("#modal-custom-color-inp")?.addEventListener("change",async h=>{const y=h.target.value;await p(),await N(E=>{const k=E.notes.find(I=>I.id===u.id);k&&(k.color="custom",k.customColor=y,k.bgImage=null,k.updatedAt=Date.now())})}),x.querySelector("#modal-bg-img-inp")?.addEventListener("change",async h=>{const y=h.target.files?.[0];if(y)try{const E=await ht(y,720,.78);await p(),await N(k=>{const I=k.notes.find(U=>U.id===u.id);I&&(I.bgImage=E,I.updatedAt=Date.now())}),e("কার্ডের ব্যাকগ্রাউন্ডে ফটো সেট হয়েছে")}catch{e("ছবি যুক্ত করা যায়নি")}}),x.querySelector("#modal-clear-bg-img")?.addEventListener("click",async()=>{await p(),await N(h=>{const y=h.notes.find(E=>E.id===u.id);y&&(y.bgImage=null,y.updatedAt=Date.now())}),e("কার্ডের ব্যাকগ্রাউন্ড ফটো সরানো হয়েছে")}),x.querySelectorAll("[data-modal-label]").forEach(h=>{h.addEventListener("click",async()=>{const y=h.dataset.modalLabel;await p(),await N(E=>{const k=E.notes.find(I=>I.id===u.id);k&&(k.labels=k.labels||[],k.labels.includes(y)?k.labels=k.labels.filter(I=>I!==y):k.labels.push(y),k.updatedAt=Date.now())})})}),x.querySelectorAll("[data-modal-check]").forEach(h=>{h.addEventListener("change",async()=>{const y=Number(h.dataset.modalCheck);await p(),await N(E=>{const k=E.notes.find(I=>I.id===u.id);k?.checklist?.[y]&&(k.checklist[y].done=h.checked,k.updatedAt=Date.now())})})}),x.querySelectorAll("[data-modal-del-item]").forEach(h=>{h.addEventListener("click",async()=>{const y=Number(h.dataset.modalDelItem);await p(),await N(E=>{const k=E.notes.find(I=>I.id===u.id);k?.checklist&&(k.checklist.splice(y,1),k.updatedAt=Date.now())})})}),x.querySelector("#modal-add-check-item")?.addEventListener("click",async()=>{await p(),await N(h=>{const y=h.notes.find(E=>E.id===u.id);y&&(y.checklist=y.checklist||[],y.checklist.push({id:le(),text:"",done:!1}),y.updatedAt=Date.now())})}),x.querySelector("#modal-send-task")?.addEventListener("click",async()=>{await p({recordHistory:!0});const h=ce().vault.notes.find(y=>y.id===u.id)||u;a&&a(h),t.editingNoteId=null,d()})}async function W(l,d){if(!l)return!1;const i=(ce().vault?.notes||[]).find(m=>m.id===l&&!m.deleted);return i?i.locked&&!await B()?!1:(f(i),t.editingNoteId=l,d&&d(),!0):(e("মূল নোটটি পাওয়া যায়নি"),!1)}function g(){t.filter="all",t.editingNoteId=null,t.editSessionOriginal=null,t.modalLabelOpen=!1,w()}function T(l){return t.composerOpen?(nt()&&et().catch(()=>{}),t.recordingTarget=null,De(),w(),l&&l(),!0):t.filter!=="all"?(t.filter="all",t.composerFolderId="",l&&l(),!0):!1}return{render:oe,renderSidebar:Y,openNewNote:A,openNoteById:W,openLockSettingsDialog:R,resetViewState:g,handleBackPress:T}}const Xn=["#3b82f6","#10b981","#8b5cf6","#f43f5e","#14b8a6","#f59e0b"],wa="nn_focus_sessions_v1",Jn=["জানু","ফেব্রু","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টে","অক্টো","নভে","ডিসে"],xo=["০","১","২","৩","৪","৫","৬","৭","৮","৯"],en={normal:{rank:1,label:"সাধারণ"},medium:{rank:2,label:"মাঝারি"},high:{rank:3,label:"জরুরি"}},Qn=["normal","medium","high"];function So(e){return Xn[e%Xn.length]}function Yt(e){return(en[e]||en.normal).rank}function ae(e=""){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function we(e){return String(e).replace(/\d/g,a=>xo[Number(a)])}function fe(e=0){const a=new Date;return a.setDate(a.getDate()+e),pe(a)}function Zn(){const e=new Date,a=pe(e),n=new Date(e.getTime()+30*6e4);return pe(n)===a?{date:a,time:rt(n)}:e.getHours()===23&&e.getMinutes()<54?{date:a,time:"23:55"}:{date:pe(n),time:rt(n)}}function ka(){try{const e=JSON.parse(localStorage.getItem(wa)||"{}");return e?.date===fe(0)?Number(e.count||0):0}catch{return 0}}function Lo(){const e=ka()+1;try{localStorage.setItem(wa,JSON.stringify({date:fe(0),count:e}))}catch{}return e}function pn(e,a,n){return!e||e.completed||!e.dueDate?!1:!!(e.dueDate<a||e.dueDate===a&&e.dueTime&&e.dueTime<n)}function Ct(e,a){if(!e)return null;const n=fe(0),o=fe(1),s=rt(new Date);let t=e,c="normal";if(e===n)t="আজ",c=a&&a<s?"overdue":"today";else if(e===o)t="আগামীকাল",c="normal";else{const[w,A,C]=e.split("-").map(Number);w&&A&&C&&Jn[A-1]&&(t=`${we(C)} ${Jn[A-1]}`),e<n&&(c="overdue")}const f=a?Ln(a):"";return{label:f?`${t} • ${f}`:t,kind:c,hasTime:!!a}}function ea(e){return e==="daily"?"প্রতিদিন":e==="weekly"?"সাপ্তাহিক":e==="monthly"?"মাসিক":""}function fn(e="none",a=""){return[{val:"none",label:a?`${a} একবার`:"একবার"},{val:"daily",label:a?`${a} প্রতিদিন`:"প্রতিদিন"},{val:"weekly",label:a?`${a} প্রতি সপ্তাহে`:"প্রতি সপ্তাহে"},{val:"monthly",label:a?`${a} প্রতি মাসে`:"প্রতি মাসে"}].map(o=>`<option value="${o.val}" ${(e||"none")===o.val?"selected":""}>${o.label}</option>`).join("")}function ta(e,a,n=""){return`
    <option value="" ${n?"":"selected"}>ডিফল্ট (${ae(a.name)})</option>
    ${e.map(o=>`<option value="${o.id}" ${n===o.id?"selected":""}>${ae(o.name)}</option>`).join("")}
  `}function mt(e,a="due"){return[...e].sort((n,o)=>{if(a==="newest")return(o.createdAt||0)-(n.createdAt||0);if(a==="priority"){const w=Yt(o.priority)-Yt(n.priority);if(w!==0)return w;const A=+!!o.starred-+!!n.starred;if(A!==0)return A;const C=(n.dueDate||"9999-99-99").localeCompare(o.dueDate||"9999-99-99");if(C!==0)return C;const D=(n.dueTime||"99:99").localeCompare(o.dueTime||"99:99");return D!==0?D:(o.createdAt||0)-(n.createdAt||0)}const s=(n.dueDate||"9999-99-99").localeCompare(o.dueDate||"9999-99-99");if(s!==0)return s;const t=(n.dueTime||"99:99").localeCompare(o.dueTime||"99:99");if(t!==0)return t;const c=Yt(o.priority)-Yt(n.priority);if(c!==0)return c;const f=+!!o.starred-+!!n.starred;return f!==0?f:(o.createdAt||0)-(n.createdAt||0)})}function Eo({showToast:e,onOpenLinkedNote:a}){let n={activeListId:"default",sortBy:"due",quickTitle:"",quickDate:"",quickTime:"",quickRepeat:"none",quickSoundId:"",showReminderBar:!1,showCompleted:!0,newModalOpen:!1,newDraft:null,editingTaskId:null,soundStudioOpen:!1,focusOpen:!1,focusMinutes:25,focusTotalSec:1500,focusRemainingSec:1500,focusRunning:!1,focusEndAt:0,focusTaskId:"",focusSessionsToday:ka()},o=null,s=null;function t(g){const T=Math.max(0,Math.ceil(g)),l=String(Math.floor(T/60)).padStart(2,"0"),d=String(T%60).padStart(2,"0");return`${l}:${d}`}function c(){const g=ce(),T=g.settings?.defaultSoundId||Be,d=(g.vault?.tasks||[]).find(m=>m.id===n.focusTaskId&&!m.deleted)?.soundId||T,u=Re(d,T),i=u?.dataUrl||u?.url;i&&new Audio(i).play().catch(()=>{})}function f(){const g=document.getElementById("focus-clock-text");g&&(g.textContent=t(n.focusRemainingSec));const T=document.getElementById("focus-header-badge");T&&(T.textContent=n.focusRunning?t(n.focusRemainingSec):"ফোকাস",T.classList.toggle("is-running-clock",n.focusRunning));const l=document.getElementById("focus-bar-fill");if(l&&n.focusTotalSec>0){const d=Math.min(100,Math.max(0,(n.focusTotalSec-n.focusRemainingSec)/n.focusTotalSec*100));l.style.width=`${d.toFixed(1)}%`}}function w(){s&&(clearInterval(s),s=null)}function A(){n.focusRunning||(n.focusRemainingSec<=0&&(n.focusRemainingSec=n.focusMinutes*60,n.focusTotalSec=n.focusMinutes*60),n.focusRunning=!0,n.focusEndAt=Date.now()+n.focusRemainingSec*1e3,w(),s=setInterval(()=>{const g=Math.max(0,Math.round((n.focusEndAt-Date.now())/1e3));n.focusRemainingSec=g,f(),g<=0&&(w(),n.focusRunning=!1,n.focusRemainingSec=n.focusMinutes*60,n.focusSessionsToday=Lo(),c(),e(`ফোকাস সেশন সম্পন্ন হয়েছে! (আজ মোট ${we(n.focusSessionsToday)}টি)`),o&&o())},500),o&&o())}function C(){n.focusRunning&&(n.focusRemainingSec=Math.max(0,Math.round((n.focusEndAt-Date.now())/1e3)),n.focusRunning=!1,w(),o&&o())}function D(g=n.focusMinutes){w(),n.focusRunning=!1,n.focusMinutes=g,n.focusTotalSec=g*60,n.focusRemainingSec=g*60,o&&o()}function q(g,T){n.editingTaskId=g,T?T():o&&o()}function R(g){const T=Zn(),l=n.activeListId==="__all__"||n.activeListId==="__today__"||n.activeListId==="__starred__",d=(ce().vault?.taskLists||[]).find(i=>!i.deleted)?.id||"default";n.newDraft={title:n.quickTitle?.trim()||"",details:"",dueDate:T.date,dueTime:T.time,repeat:"none",soundId:"",priority:"normal",listId:l?d:n.activeListId,starred:n.activeListId==="__starred__",moreOpen:!1},n.newModalOpen=!0;const u=g||o;u&&u(),setTimeout(()=>document.getElementById("new-rem-title")?.focus(),40)}Qa(()=>{B()});function B(){const g=Gt();document.querySelectorAll("[data-preview-sound]").forEach(T=>{const l=T.dataset.previewSound,d=!!(g&&l===g);T.classList.toggle("playing",d),T.innerHTML=d?r.stop:r.play}),["modal-play-selected-btn","new-rem-play-btn"].forEach(T=>{const l=document.getElementById(T);if(!l)return;const d=l.dataset.targetSound,u=!!(g&&d===g);l.classList.toggle("playing",u),l.innerHTML=u?r.stop:r.play})}function _(){const g=document.getElementById("quick-task-input");g?.scrollIntoView({behavior:"smooth",block:"center"}),g?.focus()}async function z(g){const T=Date.now(),d=n.activeListId==="__all__"||n.activeListId==="__today__"||n.activeListId==="__starred__"?"default":n.activeListId,u=g.type==="checklist"&&Array.isArray(g.checklist)?g.checklist.filter(S=>S.text?.trim()).map(S=>({id:le(),title:S.text.trim(),completed:!!S.done})):[],i=g.title?.trim()||(g.content||"").split(`
`)[0]?.trim()?.slice(0,80)||"নতুন কাজ",m=g.type==="text"?(g.content||"").trim():"";await N(S=>{S.tasks.unshift({id:le(),listId:d,title:i,details:m,dueDate:"",dueTime:"",repeat:"none",soundId:"",priority:"normal",starred:!!g.pinned,completed:!1,completedAt:null,subtasks:u,sourceNoteId:g.id,deleted:!1,createdAt:T,updatedAt:T})}),e("নোটটি টাস্ক তালিকায় যুক্ত হয়েছে")}function Y(g,T,l){return!g||g.deleted?!1:T==="__all__"?!0:T==="__today__"?!!(g.dueDate&&g.dueDate<=l):T==="__starred__"?!!g.starred:g.listId===T}function te(g,T,l){const d=(T||"").trim().toLowerCase();return(g||[]).filter(u=>{if(!Y(u,n.activeListId,l))return!1;if(!d)return!0;const i=(u.title||"").toLowerCase().includes(d),m=(u.details||"").toLowerCase().includes(d),S=(u.subtasks||[]).some(b=>(b.title||"").toLowerCase().includes(d));return i||m||S})}function oe(g,T,l,d,u,i){const m=Ct(g.dueDate,g.dueTime),S=ea(g.repeat),b=g.subtasks||[],v=b.filter(I=>I.completed).length,$=g.dueTime&&g.soundId?Re(g.soundId,T):null,x=pn(g,l,d),p=g.priority||"normal",O=!!(g.sourceNoteId&&u.has(g.sourceNoteId)),h=(n.activeListId==="__all__"||n.activeListId==="__today__"||n.activeListId==="__starred__")&&g.listId&&i.has(g.listId),y=["task-item"];g.completed?y.push("completed"):(p==="high"?y.push("prio-high"):p==="medium"&&y.push("prio-medium"),x&&y.push("is-overdue"));const E=["task-circle"];g.completed?E.push("checked"):p==="high"?E.push("prio-high-ring"):p==="medium"?E.push("prio-medium-ring"):g.starred&&E.push("starred-ring");const k=m||S||$||b.length>0||p==="high"||p==="medium"||O||h;return`
      <div class="${y.join(" ")}">
        <div class="task-main-row">
          <button class="${E.join(" ")}" data-toggle-task="${g.id}" title="${g.completed?"অসম্পূর্ণ করুন":"সম্পন্ন করুন"}">
            ${g.completed?r.check:""}
          </button>
          <div class="task-content" data-edit-task="${g.id}">
            <div class="task-title-text">${ae(g.title)}</div>
            ${g.details?`<div class="task-details-text">${ae(g.details.slice(0,95))}${g.details.length>95?"...":""}</div>`:""}
            ${k?`
              <div class="task-badges">
                ${m?`<span class="due-pill ${m.kind}">${m.hasTime?r.bell:r.calendar} ${ae(m.label)}</span>`:""}
                ${p==="high"?'<span class="tag-badge prio-badge-high">জরুরি</span>':""}
                ${p==="medium"?'<span class="tag-badge prio-badge-medium">মাঝারি</span>':""}
                ${S?`<span class="tag-badge" style="color:var(--c-violet);background:var(--c-violet-soft);">${r.repeat} ${ae(S)}</span>`:""}
                ${h?`<span class="tag-badge">${ae(i.get(g.listId))}</span>`:""}
                ${$?`<span class="tag-badge" style="color:var(--c-amber);background:var(--c-amber-soft);">${r.volume} ${ae($.name)}</span>`:""}
                ${b.length>0?`
                  <span class="tag-badge subtask-prog-badge">
                    <span>${we(v)}/${we(b.length)} সাব-টাস্ক</span>
                    <span class="subtask-mini-progress"><span style="width:${Math.round(v/b.length*100)}%;"></span></span>
                  </span>
                `:""}
                ${O?`
                  <button type="button" class="linked-note-chip" data-open-linked-note="${g.sourceNoteId}" title="মূল নোট দেখুন">
                    ${r.note} নোট দেখুন
                  </button>
                `:""}
              </div>
            `:""}
          </div>
          <div class="task-row-actions">
            ${g.completed?"":`
              <button class="icon-btn" style="width:28px;height:28px;color:var(--c-teal);" data-focus-task="${g.id}" title="ফোকাস টাইমার শুরু করুন">
                ${r.timer}
              </button>
            `}
            <button class="icon-btn ${g.starred?"star-btn-active":""}" style="width:28px;height:28px;" data-star-task="${g.id}" title="গুরুত্বপূর্ণ">
              ${g.starred?r.starFilled:r.star}
            </button>
          </div>
        </div>

        ${!g.completed&&b.length>0?`
          <div class="subtasks-wrap">
            ${b.map(I=>`
              <label class="subtask-row ${I.completed?"done":""}">
                <input type="checkbox" data-subtask-check="${g.id}" data-sub-id="${I.id}" ${I.completed?"checked":""} />
                <span>${ae(I.title)}</span>
              </label>`).join("")}
          </div>
        `:""}
      </div>
    `}function ie(g,T,l,d,u,i){if(g.length===0)return"";if(n.sortBy!=="due")return mt(g,n.sortBy).map(p=>oe(p,T,l,d,u,i)).join("");const m=[],S=[],b=[],v=[];for(const x of g)pn(x,l,d)?m.push(x):x.dueDate===l?S.push(x):x.dueDate&&x.dueDate>l?b.push(x):v.push(x);return[{key:"overdue",label:"সময় অতিক্রান্ত",dotClass:"dot-rose",items:mt(m,"due")},{key:"today",label:"আজ",dotClass:"dot-emerald",items:mt(S,"due")},{key:"upcoming",label:"আসন্ন",dotClass:"dot-sky",items:mt(b,"due")},{key:"nodate",label:"তারিখহীন",dotClass:"dot-muted",items:mt(v,"due")}].filter(x=>x.items.length>0).map(x=>`
        <div class="task-group-section">
          <div class="task-group-header">
            <span class="task-group-title">
              <span class="task-group-dot ${x.dotClass}"></span>
              <span>${x.label}</span>
              <span class="task-group-count">${we(x.items.length)}</span>
            </span>
            ${x.key==="overdue"?`
              <button type="button" class="task-reschedule-btn" id="btn-reschedule-overdue">
                ${r.calendar} সব আজকের জন্য
              </button>
            `:""}
          </div>
          ${x.items.map(p=>oe(p,T,l,d,u,i)).join("")}
        </div>
      `).join("")}function P(g,T,l,d){o=d;const i=(ce().settings||{}).defaultSoundId||Be;Re(i,Be),Tt();const m=new Date,S=pe(m),b=rt(m),v=(T.taskLists||[]).filter(F=>!F.deleted),$=n.activeListId==="__all__"||n.activeListId==="__today__"||n.activeListId==="__starred__";!$&&!v.some(F=>F.id===n.activeListId)&&(n.activeListId=v[0]?.id||"default");const x=!$&&n.activeListId!=="default"&&v.find(F=>F.id===n.activeListId)||null,p=new Map(v.map(F=>[F.id,F.name])),O=new Set((T.notes||[]).filter(F=>!F.deleted).map(F=>F.id)),h=(T.tasks||[]).filter(F=>!F.deleted),y=F=>h.filter(M=>!M.completed&&Y(M,F,S)).length,E=te(T.tasks,l,S),k=E.filter(F=>!F.completed),I=E.filter(F=>F.completed).sort((F,M)=>(M.completedAt||0)-(F.completedAt||0)),U=E.length,J=I.length,Z=U>0?Math.round(J/U*100):0,ue=Ct(n.quickDate,n.quickTime),xe=y("__all__"),de=y("__today__"),ee=y("__starred__");g.innerHTML=`
      <div class="tasks-header">
        <div class="tasks-title-row">
          <div class="tasks-title">
            <span class="tasks-title-icon">${r.tasks}</span>
            <span>কাজ ও রিমাইন্ডার</span>
          </div>
          <div class="tasks-header-actions">
            <button class="tasks-action-pill pill-teal ${n.focusOpen||n.focusRunning?"is-active":""}" id="btn-toggle-focus-timer" title="ফোকাস ও পমোডোরো টাইমার">
              ${r.timer} <span class="pill-label ${n.focusRunning?"is-running-clock":""}" id="focus-header-badge">${n.focusRunning?t(n.focusRemainingSec):"ফোকাস"}</span>
            </button>
            <button class="tasks-action-pill pill-amber" id="btn-open-sound-studio" title="রিমাইন্ডার ভয়েস ও সাউন্ড সেটিংস">
              ${r.volume} <span class="pill-label">সাউন্ড</span>
            </button>
            <button class="tasks-action-pill pill-blue" id="btn-new-tasklist" title="নতুন টাস্ক লিস্ট">
              ${r.plus} <span class="pill-label">লিস্ট</span>
            </button>
          </div>
        </div>

        ${n.focusOpen?`
          <div class="focus-timer-card">
            <div class="focus-timer-top">
              <div class="focus-presets">
                ${[5,15,25,45].map(F=>`
                  <button type="button" class="date-chip ${n.focusMinutes===F?"selected":""}" data-focus-preset="${F}">
                    ${F===5?"৫ মিঃ (বিরতি)":F===15?"১৫ মিঃ":F===25?"২৫ মিঃ":"৪৫ মিঃ"}
                  </button>`).join("")}
              </div>
              <div class="focus-clock-text" id="focus-clock-text">
                ${t(n.focusRemainingSec)}
              </div>
            </div>

            <select class="reminder-input" id="focus-task-select">
              <option value="">সাধারণ ফোকাস সেশন</option>
              ${mt(k,"due").map(F=>`<option value="${F.id}" ${n.focusTaskId===F.id?"selected":""}>${ae(F.title)}</option>`).join("")}
            </select>

            <div class="focus-progress-track">
              <div class="focus-progress-fill" id="focus-bar-fill" style="width:${n.focusTotalSec>0?Math.min(100,Math.max(0,(n.focusTotalSec-n.focusRemainingSec)/n.focusTotalSec*100)).toFixed(1):0}%;"></div>
            </div>

            <div class="focus-timer-actions">
              <span class="focus-session-stat">আজকের সেশন: ${we(n.focusSessionsToday)}টি</span>
              <div style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="btn-ghost" id="focus-reset-btn" style="height:32px;padding:0 10px;font-size:0.78rem;">
                  ${r.restore} রিসেট
                </button>
                <button type="button" class="btn-primary" id="focus-start-pause-btn" style="height:32px;padding:0 14px;font-size:0.8rem;background:${n.focusRunning?"var(--c-amber)":"var(--c-teal)"};">
                  ${n.focusRunning?`${r.stop} বিরতি`:`${r.play} শুরু করুন`}
                </button>
              </div>
            </div>
          </div>
        `:""}

        <div class="task-lists-tabs">
          <button class="list-tab ${n.activeListId==="__all__"?"active":""}" data-task-list="__all__">
            <span>সব</span>
            ${xe>0?`<span class="tab-count">${we(xe)}</span>`:""}
          </button>
          <button class="list-tab ${n.activeListId==="__today__"?"active":""}" data-task-list="__today__">
            <span>আজ</span>
            ${de>0?`<span class="tab-count">${we(de)}</span>`:""}
          </button>
          <button class="list-tab starred-tab ${n.activeListId==="__starred__"?"active":""}" data-task-list="__starred__">
            <span style="color:var(--c-amber);display:inline-flex;">${r.starFilled}</span>
            <span>গুরুত্বপূর্ণ</span>
            ${ee>0?`<span class="tab-count">${we(ee)}</span>`:""}
          </button>
          ${v.map((F,M)=>{const re=y(F.id);return`
                <button class="list-tab ${n.activeListId===F.id?"active":""}" data-task-list="${F.id}">
                  <span class="label-color-dot" style="background:${So(M)};"></span>
                  <span>${ae(F.name)}</span>
                  ${re>0?`<span class="tab-count">${we(re)}</span>`:""}
                </button>`}).join("")}
        </div>

        ${x?`
          <div class="list-manage-bar">
            <span class="list-manage-name">${ae(x.name)}</span>
            <div class="list-manage-actions">
              <button type="button" class="list-manage-btn" id="btn-rename-tasklist">${r.edit} রিনেম</button>
              <button type="button" class="list-manage-btn danger" id="btn-delete-tasklist">${r.trash} মুছুন</button>
            </div>
          </div>
        `:""}
      </div>

      <form class="quick-task-form" id="quick-task-form">
        <div class="quick-task-row">
          <input
            type="text"
            class="quick-task-input"
            id="quick-task-input"
            placeholder="কাজ বা রিমাইন্ডার লিখুন..."
            value="${ae(n.quickTitle)}"
            autocomplete="off"
          />
          <button
            type="button"
            class="icon-btn"
            style="width:32px;height:32px;color:var(--c-rose);"
            id="quick-task-mic-btn"
            title="মুখে বলে কাজ লিখুন"
          >
            ${r.mic}
          </button>
          <button
            type="button"
            class="icon-btn ${n.showReminderBar||n.quickDate?"active":""}"
            style="width:32px;height:32px;"
            id="toggle-quick-date-btn"
            title="রিমাইন্ডার সেট করুন"
          >
            ${r.bell}
          </button>
          <button type="submit" class="quick-add-btn" id="top-add-task-btn" title="নতুন কাজ বা রিমাইন্ডার যোগ করুন">
            ${r.plus}
          </button>
        </div>

        ${ue&&!n.showReminderBar?`
          <div class="quick-date-bar" style="justify-content:space-between;">
            <span class="due-pill today">${r.bell} ${ae(ue.label)}${n.quickRepeat!=="none"?` (${ea(n.quickRepeat)})`:""}</span>
            <button type="button" class="icon-btn" id="clear-quick-date" style="width:24px;height:24px;">${r.close}</button>
          </div>
        `:""}

        ${n.showReminderBar?`
          <div class="quick-reminder-panel">
            <div class="quick-preset-row">
              <button type="button" class="date-chip ${n.quickDate===fe(0)?"selected":""}" data-quick-day="0">আজ</button>
              <button type="button" class="date-chip ${n.quickDate===fe(1)?"selected":""}" data-quick-day="1">আগামীকাল</button>
              <button type="button" class="date-chip ${n.quickDate===fe(2)?"selected":""}" data-quick-day="2">২ দিন পর</button>
            </div>

            <div class="reminder-grid-2">
              <input type="date" class="reminder-input" id="quick-task-date" value="${ae(n.quickDate)}" />
              <input type="time" class="reminder-input" id="quick-task-time" value="${ae(n.quickTime)}" />
            </div>

            <div class="reminder-sound-row">
              <select class="reminder-input" id="quick-task-repeat">
                ${fn(n.quickRepeat,"রিপিট:")}
              </select>
              ${n.quickDate||n.quickTime?`
                <button type="button" class="icon-btn" id="clear-quick-date" style="width:32px;height:32px;color:var(--c-rose);" title="মুছুন">${r.close}</button>
              `:""}
            </div>
          </div>
        `:""}
      </form>

      <div class="tasks-list-scroll">
        ${U>0?`
          <div class="tasks-overview-card">
            <div class="tasks-overview-top">
              <div class="tasks-overview-stats">
                <span>সম্পন্ন <strong>${we(J)}/${we(U)}</strong></span>
                <span class="tasks-overview-pct">${we(Z)}%</span>
              </div>
              <select class="tasks-sort-select" id="tasks-sort-select" title="সাজানোর ধরন">
                <option value="due" ${n.sortBy==="due"?"selected":""}>সময় অনুযায়ী</option>
                <option value="priority" ${n.sortBy==="priority"?"selected":""}>প্রায়োরিটি</option>
                <option value="newest" ${n.sortBy==="newest"?"selected":""}>নতুন আগে</option>
              </select>
            </div>
            <div class="tasks-progress-track">
              <div class="tasks-progress-fill" style="width:${Z}%;"></div>
            </div>
          </div>
        `:""}

        ${k.length===0&&I.length===0?`
          <div class="empty-state" style="padding:38px 12px;">
            <div class="empty-icon-circle" style="background:var(--c-blue-soft);color:var(--c-blue);">${r.bell}</div>
            <div>কোনো কাজ বা রিমাইন্ডার নেই</div>
            <button type="button" class="date-chip selected" id="empty-new-reminder-btn" style="margin-top:4px;">
              ${r.plus} নতুন রিমাইন্ডার যোগ করুন
            </button>
          </div>
        `:""}

        ${ie(k,i,S,b,O,p)}

        ${I.length>0?`
          <div class="completed-divider" id="toggle-completed-tasks">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              ${n.showCompleted?r.chevronDown:r.chevronRight}
              সম্পন্ন কাজ (${we(I.length)})
            </span>
            <button type="button" class="btn-ghost" id="clear-completed-btn" style="height:24px;padding:0 8px;font-size:0.74rem;color:var(--c-rose);">
              সব মুছুন
            </button>
          </div>
          ${n.showCompleted?I.map(F=>oe(F,i,S,b,O,p)).join(""):""}
        `:""}
      </div>

      <button type="button" class="desktop-task-fab" id="desktop-task-fab-btn" title="নতুন রিমাইন্ডার ও কাজ যোগ করুন">
        ${r.plus}
      </button>
    `,H(g,T,i,x,d),L(T,i),j(T,i,d),K(T,i,d)}function H(g,T,l,d,u){g.querySelector("#btn-toggle-focus-timer")?.addEventListener("click",()=>{n.focusOpen=!n.focusOpen,u()}),g.querySelectorAll("[data-focus-preset]").forEach(i=>{i.addEventListener("click",()=>{const m=Number(i.dataset.focusPreset)||25;D(m)})}),g.querySelector("#focus-task-select")?.addEventListener("change",i=>{n.focusTaskId=i.target.value}),g.querySelector("#focus-start-pause-btn")?.addEventListener("click",()=>{n.focusRunning?C():A()}),g.querySelector("#focus-reset-btn")?.addEventListener("click",()=>{D(n.focusMinutes)}),g.querySelectorAll("[data-focus-task]").forEach(i=>{i.addEventListener("click",()=>{n.focusTaskId=i.dataset.focusTask,n.focusOpen=!0,n.focusRunning?u():(D(n.focusMinutes),A())})}),g.querySelector("#desktop-task-fab-btn")?.addEventListener("click",()=>{R(u)}),g.querySelector("#empty-new-reminder-btn")?.addEventListener("click",()=>{R(u)}),g.querySelector("#tasks-sort-select")?.addEventListener("change",i=>{n.sortBy=i.target.value||"due",u()}),g.querySelector("#btn-reschedule-overdue")?.addEventListener("click",async()=>{const i=new Date,m=pe(i),S=rt(i),b=new Date(i.getFullYear(),i.getMonth(),i.getDate(),23,55,0,0),v=rt(new Date(Math.min(b.getTime(),Date.now()+60*6e4)));let $=0;await N(x=>{x.tasks.forEach(p=>{p.deleted||p.completed||!Y(p,n.activeListId,m)||pn(p,m,S)&&(p.dueDate=m,p.dueTime&&p.dueTime<=S&&(p.dueTime=v>S?v:"23:59"),p.updatedAt=Date.now(),$+=1)})}),$>0&&e(`${we($)}টি কাজ আজকের জন্য সেট করা হয়েছে`)}),g.querySelector("#quick-task-mic-btn")?.addEventListener("click",async()=>{try{e("বাংলায় কাজটি বলুন...");const i=await Nt("bn-BD");if(!i)return;n.quickTitle=n.quickTitle?`${n.quickTitle.trim()} ${i}`:i,u(),setTimeout(()=>document.getElementById("quick-task-input")?.focus(),20)}catch(i){e(String(i?.message||i||"ভয়েস টাইপিং ব্যর্থ হয়েছে"))}}),g.querySelector("#btn-open-sound-studio")?.addEventListener("click",()=>{n.soundStudioOpen=!0,u()}),g.querySelectorAll("[data-task-list]").forEach(i=>{i.addEventListener("click",()=>{n.activeListId=i.dataset.taskList,u()})}),g.querySelector("#btn-new-tasklist")?.addEventListener("click",async()=>{const i=await he({title:"নতুন টাস্ক লিস্ট",placeholder:"লিস্টের নাম লিখুন"});if(!i)return;const m=i.trim();if(!m)return;const S=le();await N(b=>{b.taskLists.push({id:S,name:m,updatedAt:Date.now(),deleted:!1})}),n.activeListId=S,e("নতুন লিস্ট তৈরি হয়েছে"),u()}),g.querySelector("#btn-rename-tasklist")?.addEventListener("click",async()=>{if(!d)return;const i=await he({title:"লিস্টের নাম পরিবর্তন করুন",placeholder:"নতুন নাম লিখুন",initialValue:d.name,confirmText:"সেভ করুন"});if(!i||!i.trim())return;const m=i.trim();await N(S=>{const b=(S.taskLists||[]).find(v=>v.id===d.id);b&&(b.name=m,b.updatedAt=Date.now())}),e("লিস্টের নাম আপডেট হয়েছে")}),g.querySelector("#btn-delete-tasklist")?.addEventListener("click",async()=>{!d||!await Zt({title:"লিস্ট মুছে ফেলবেন?",message:`"${d.name}" লিস্টটি মুছে যাবে এবং এর কাজগুলো "আমার কাজ" লিস্টে চলে যাবে।`,confirmText:"মুছে ফেলুন"})||(await N(m=>{const S=Date.now();(m.tasks||[]).forEach(v=>{v.listId===d.id&&!v.deleted&&(v.listId="default",v.updatedAt=S)});const b=(m.taskLists||[]).find(v=>v.id===d.id);b&&(b.deleted=!0,b.updatedAt=S)}),n.activeListId="default",e("লিস্ট মুছে ফেলা হয়েছে"),u())}),g.querySelector("#quick-task-input")?.addEventListener("input",i=>{n.quickTitle=i.target.value}),g.querySelector("#toggle-quick-date-btn")?.addEventListener("click",()=>{n.showReminderBar=!n.showReminderBar,n.showReminderBar?lt():ge(),u()}),g.querySelectorAll("[data-quick-day]").forEach(i=>{i.addEventListener("click",async()=>{await lt();const m=Number(i.dataset.quickDay)||0;n.quickDate=fe(m),n.quickTime||(n.quickTime=m===0?Zn().time:"09:00"),u()})}),g.querySelector("#quick-task-date")?.addEventListener("change",i=>{n.quickDate=i.target.value,u()}),g.querySelector("#quick-task-time")?.addEventListener("change",async i=>{await lt(),n.quickTime=i.target.value,n.quickTime&&!n.quickDate&&(n.quickDate=fe(0)),u()}),g.querySelector("#quick-task-repeat")?.addEventListener("change",i=>{n.quickRepeat=i.target.value}),g.querySelector("#clear-quick-date")?.addEventListener("click",()=>{ge(),n.quickDate="",n.quickTime="",n.quickRepeat="none",n.quickSoundId="",n.showReminderBar=!1,u()}),g.querySelector("#quick-task-form")?.addEventListener("submit",async i=>{i.preventDefault();const m=n.quickTitle.trim();if(!m){R(u);return}ge(),n.quickTime&&await lt();const S=Date.now(),v=n.activeListId==="__all__"||n.activeListId==="__today__"||n.activeListId==="__starred__"?"default":n.activeListId,$=n.activeListId==="__starred__",x=n.quickDate||(n.quickTime?fe(0):""),p=n.quickTime,O=x?n.quickRepeat:"none",h=p?n.quickSoundId:"";n.quickTitle="",n.quickDate="",n.quickTime="",n.quickRepeat="none",n.quickSoundId="",n.showReminderBar=!1,await N(y=>{y.tasks.unshift({id:le(),listId:v,title:m,details:"",dueDate:x,dueTime:p,repeat:O,soundId:h,priority:"normal",starred:$,completed:!1,completedAt:null,subtasks:[],sourceNoteId:null,deleted:!1,createdAt:S,updatedAt:S})}),p&&e(`রিমাইন্ডার সেট হয়েছে (${Ln(p)})`),setTimeout(()=>document.querySelector("#quick-task-input")?.focus(),10)}),g.querySelectorAll("[data-open-linked-note]").forEach(i=>{i.addEventListener("click",async m=>{m.stopPropagation();const S=i.dataset.openLinkedNote;S&&a&&await a(S)})}),g.querySelectorAll("[data-toggle-task]").forEach(i=>{i.addEventListener("click",async()=>{const m=i.dataset.toggleTask;let S=!1,b=!1,v=null;await N($=>{const x=$.tasks.find(p=>p.id===m);if(x){if(!x.completed&&x.repeat&&x.repeat!=="none"&&x.dueDate){const p=En(x);if(p){x.dueDate=p,x.updatedAt=Date.now(),S=!0;return}}v=x.completedAt||null,x.completed=!x.completed,b=x.completed,x.completedAt=x.completed?Date.now():null,x.updatedAt=Date.now()}}),S?e("আজকের কাজ সম্পন্ন — পরবর্তী রিমাইন্ডার সেট হয়েছে"):b&&e("কাজটি সম্পন্ন হয়েছে",{actionLabel:"ফিরিয়ে আনুন",onAction:async()=>{await N($=>{const x=$.tasks.find(p=>p.id===m);x&&(x.completed=!1,x.completedAt=v,x.updatedAt=Date.now())})}})})}),g.querySelectorAll("[data-star-task]").forEach(i=>{i.addEventListener("click",async()=>{const m=i.dataset.starTask;await N(S=>{const b=S.tasks.find(v=>v.id===m);b&&(b.starred=!b.starred,b.updatedAt=Date.now())})})}),g.querySelectorAll("[data-subtask-check]").forEach(i=>{i.addEventListener("change",async()=>{const m=i.dataset.subtaskCheck,S=i.dataset.subId;await N(b=>{const v=b.tasks.find(x=>x.id===m),$=v?.subtasks?.find(x=>x.id===S);$&&($.completed=i.checked,v.updatedAt=Date.now())})})}),g.querySelectorAll("[data-edit-task]").forEach(i=>{i.addEventListener("click",m=>{m.target.closest("[data-open-linked-note]")||(n.editingTaskId=i.dataset.editTask,u())})}),g.querySelector("#toggle-completed-tasks")?.addEventListener("click",i=>{i.target.closest("#clear-completed-btn")||(n.showCompleted=!n.showCompleted,u())}),g.querySelector("#clear-completed-btn")?.addEventListener("click",async i=>{i.stopPropagation();const m=pe(new Date);await Zt({title:"সম্পন্ন কাজগুলো মুছে ফেলবেন?",message:"এই তালিকার সম্পন্ন হওয়া সব কাজ স্থায়ীভাবে মুছে যাবে।",confirmText:"হ্যাঁ, মুছুন"})&&(await N(b=>{b.tasks.forEach(v=>{!v.deleted&&v.completed&&Y(v,n.activeListId,m)&&(v.deleted=!0,v.updatedAt=Date.now())})}),e("সম্পন্ন কাজগুলো মুছে ফেলা হয়েছে"))})}function L(g,T,l){if(document.getElementById("new-task-reminder-modal")?.remove(),!n.newModalOpen||!n.newDraft)return;const d=n.newDraft,u=(g.taskLists||[]).filter(M=>!M.deleted),i=Tt(),m=Re(T,Be),S=d.soundId||T,b=Gt(),v=Ct(d.dueDate,d.dueTime),$=d.priority&&d.priority!=="normal"||d.repeat&&d.repeat!=="none"||!!d.soundId,x=[{offset:0,label:"আজ"},{offset:1,label:"আগামীকাল"},{offset:2,label:"২ দিন পর"}],p=document.createElement("div");p.id="new-task-reminder-modal",p.className="modal-backdrop",p.innerHTML=`
      <div class="modal-box min-rem-modal">
        <div class="sheet-handle"></div>
        <div class="composer-top">
          <div class="modal-title-group">
            <span class="tasks-title-icon new-rem-header-badge">${r.bell}</span>
            <h3>নতুন রিমাইন্ডার</h3>
          </div>
          <button type="button" class="icon-btn" id="close-new-rem-modal" title="বন্ধ করুন">${r.close}</button>
        </div>

        <div class="min-rem-inputs">
          <div class="min-rem-title-row">
            <input
              type="text"
              class="min-rem-title-inp"
              id="new-rem-title"
              value="${ae(d.title)}"
              placeholder="কাজের শিরোনাম লিখুন..."
              autocomplete="off"
            />
            <button type="button" class="icon-btn" style="width:32px;height:32px;color:var(--c-blue);flex-shrink:0;" id="new-rem-mic-btn" title="মুখে বলে লিখুন">
              ${r.mic}
            </button>
          </div>
          <textarea
            class="min-rem-desc-inp"
            id="new-rem-details"
            rows="1"
            placeholder="বিবরণ (ঐচ্ছিক)..."
          >${ae(d.details)}</textarea>
        </div>

        <div class="min-rem-datetime">
          <div class="reminder-grid-2">
            <label class="min-picker-box" for="new-rem-date">
              <span class="min-picker-label">${r.calendar} তারিখ</span>
              <input type="date" id="new-rem-date" value="${ae(d.dueDate)}" />
            </label>
            <label class="min-picker-box" for="new-rem-time">
              <span class="min-picker-label">${r.clock} সময়</span>
              <input type="time" id="new-rem-time" value="${ae(d.dueTime)}" />
            </label>
          </div>

          <div class="min-rem-chips-row">
            <div class="min-rem-chips">
              ${x.map(M=>{const re=fe(M.offset);return`
                    <button
                      type="button"
                      class="date-chip ${d.dueDate===re?"selected":""}"
                      data-new-day-offset="${M.offset}"
                    >${M.label}</button>`}).join("")}
            </div>
            <span class="min-rem-preview" id="new-rem-schedule-preview">
              ${v?ae(v.label):"তারিখ ও সময়"}
            </span>
          </div>
        </div>

        <div class="min-rem-more-panel" id="new-rem-more-panel" ${d.moreOpen?"":"hidden"}>
          <div class="field-group">
            <label>প্রায়োরিটি</label>
            <div class="priority-pill-group">
              ${Qn.map(M=>`
                <button
                  type="button"
                  class="priority-pill prio-${M} ${d.priority===M?"active":""}"
                  data-new-priority="${M}"
                >${en[M].label}</button>`).join("")}
            </div>
          </div>

          <div class="reminder-grid-2">
            <div class="field-group" style="min-width:0;">
              <label for="new-rem-repeat">রিপিট</label>
              <select class="text-field" style="width:100%;min-width:0;height:36px;font-size:0.84rem;" id="new-rem-repeat">
                ${fn(d.repeat)}
              </select>
            </div>
            <div class="field-group" style="min-width:0;">
              <label for="new-rem-list">লিস্ট</label>
              <select class="text-field" style="width:100%;min-width:0;height:36px;font-size:0.84rem;" id="new-rem-list">
                ${u.map(M=>`<option value="${M.id}" ${d.listId===M.id?"selected":""}>${ae(M.name)}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="field-group">
            <label for="new-rem-sound">রিমাইন্ডার সাউন্ড</label>
            <div class="reminder-sound-row">
              <select class="text-field" style="flex:1;min-width:0;height:36px;font-size:0.84rem;" id="new-rem-sound">
                ${ta(i,m,d.soundId)}
              </select>
              <button
                type="button"
                class="play-preview-btn ${b===S?"playing":""}"
                id="new-rem-play-btn"
                data-target-sound="${S}"
                title="শুনুন"
              >
                ${b===S?r.stop:r.play}
              </button>
            </div>
          </div>
        </div>

        <div class="min-rem-footer">
          <button type="button" class="min-rem-more-btn ${d.moreOpen?"open":""}" id="new-rem-more-toggle">
            <span class="min-rem-more-dot ${$?"visible":""}" id="new-rem-more-dot"></span>
            <span>আরও অপশন</span>
            ${r.chevronDown}
          </button>
          <div style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="btn-ghost" id="new-rem-cancel">বাতিল</button>
            <button type="button" class="btn-primary" id="new-rem-submit">${r.check} সম্পন্ন</button>
          </div>
        </div>
      </div>
    `,document.body.appendChild(p);const O=p.querySelector("#new-rem-title"),h=p.querySelector("#new-rem-details"),y=p.querySelector("#new-rem-date"),E=p.querySelector("#new-rem-time"),k=p.querySelector("#new-rem-schedule-preview"),I=p.querySelector("#new-rem-sound"),U=p.querySelector("#new-rem-play-btn"),J=p.querySelector("#new-rem-more-panel"),Z=p.querySelector("#new-rem-more-toggle"),ue=p.querySelector("#new-rem-more-dot"),xe=()=>{h&&(h.style.height="auto",h.style.height=`${Math.min(96,Math.max(26,h.scrollHeight))}px`)};d.details&&xe();const de=()=>{if(!ue)return;const M=d.priority&&d.priority!=="normal"||d.repeat&&d.repeat!=="none"||!!d.soundId;ue.classList.toggle("visible",M)},ee=()=>{if(y&&(y.value=d.dueDate),E&&(E.value=d.dueTime),p.querySelectorAll("[data-new-day-offset]").forEach(M=>{const re=fe(Number(M.dataset.newDayOffset)||0);M.classList.toggle("selected",d.dueDate===re)}),k){const M=Ct(d.dueDate,d.dueTime);k.textContent=M?M.label:"তারিখ ও সময়"}},F=()=>{ge(),n.newModalOpen=!1,n.newDraft=null,p.remove()};p.addEventListener("click",M=>{M.target===p&&F()}),p.querySelector("#close-new-rem-modal")?.addEventListener("click",F),p.querySelector("#new-rem-cancel")?.addEventListener("click",F),Z?.addEventListener("click",()=>{d.moreOpen=!d.moreOpen,J&&(J.hidden=!d.moreOpen),Z.classList.toggle("open",d.moreOpen)}),O?.addEventListener("input",M=>{d.title=M.target.value}),h?.addEventListener("input",M=>{d.details=M.target.value,xe()}),p.querySelector("#new-rem-mic-btn")?.addEventListener("click",async()=>{try{e("বাংলায় কাজের শিরোনাম বলুন...");const M=await Nt("bn-BD");if(!M||!O)return;d.title=d.title?`${d.title.trim()} ${M}`:M,O.value=d.title,O.focus()}catch(M){e(String(M?.message||M||"ভয়েস টাইপিং ব্যর্থ হয়েছে"))}}),p.querySelectorAll("[data-new-day-offset]").forEach(M=>{M.addEventListener("click",()=>{const re=Number(M.dataset.newDayOffset)||0;d.dueDate=fe(re),d.dueTime||(d.dueTime="09:00"),ee()})}),y?.addEventListener("change",M=>{d.dueDate=M.target.value,ee()}),E?.addEventListener("change",M=>{d.dueTime=M.target.value,d.dueTime&&!d.dueDate&&(d.dueDate=fe(0)),ee()}),p.querySelectorAll("[data-new-priority]").forEach(M=>{M.addEventListener("click",()=>{d.priority=M.dataset.newPriority||"normal",p.querySelectorAll("[data-new-priority]").forEach(re=>{re.classList.toggle("active",re.dataset.newPriority===d.priority)}),de()})}),p.querySelector("#new-rem-repeat")?.addEventListener("change",M=>{d.repeat=M.target.value||"none",de()}),p.querySelector("#new-rem-list")?.addEventListener("change",M=>{d.listId=M.target.value||"default"}),I?.addEventListener("change",()=>{ge(),d.soundId=I.value||"",U&&(U.dataset.targetSound=d.soundId||T),de(),B()}),U?.addEventListener("click",()=>{zt(d.soundId||T)}),p.querySelector("#new-rem-submit")?.addEventListener("click",async()=>{const M=(O?.value??d.title).trim();if(!M){e("কাজের শিরোনাম লিখুন"),O?.focus();return}const re=(h?.value??d.details).trim();let be=(y?.value??d.dueDate)||"";const G=(E?.value??d.dueTime)||"";G&&!be&&(be=fe(0));const ne=be&&(p.querySelector("#new-rem-repeat")?.value||d.repeat)||"none";if(be&&G&&ne==="none"){const[qe,Ve,It]=be.split("-").map(Number),[jt,an]=G.split(":").map(Number),pt=new Date(qe,Ve-1,It,jt,an,0,0).getTime();if(!Number.isNaN(pt)&&pt<=Date.now()){e("ভবিষ্যতের দিন বা সময় নির্বাচন করুন"),E?.focus();return}}G&&await lt();const Q=p.querySelector("#new-rem-list")?.value||d.listId||"default",se=G?I?.value??d.soundId??"":"",ye=d.priority||"normal",Ge=!!d.starred||ye==="high",me=Ct(be,G);ge(),n.quickTitle="",n.newModalOpen=!1,n.newDraft=null,p.remove();const ze=Date.now();await N(qe=>{qe.tasks.unshift({id:le(),listId:Q,title:M,details:re,dueDate:be,dueTime:G,repeat:ne,soundId:se,priority:ye,starred:Ge,completed:!1,completedAt:null,subtasks:[],sourceNoteId:null,deleted:!1,createdAt:ze,updatedAt:ze})}),G&&me?(await Gn())?.needsPermission?e(`রিমাইন্ডার সেট (${me.label}) — সঠিক অ্যালার্ম চালু করুন`,{actionLabel:"অনুমতি দিন",duration:5e3,onAction:()=>zn()}):e(`রিমাইন্ডার সেট হয়েছে (${me.label})`):e("নতুন কাজ যুক্ত হয়েছে")})}function j(g,T,l){if(document.getElementById("task-edit-modal")?.remove(),!n.editingTaskId)return;const d=g.tasks.find(I=>I.id===n.editingTaskId&&!I.deleted);if(!d){n.editingTaskId=null;return}const u=(g.taskLists||[]).filter(I=>!I.deleted),i=Tt(),m=Re(T,Be),S=d.soundId||T,b=Gt();let v=d.priority||"normal";const $=document.createElement("div");$.id="task-edit-modal",$.className="modal-backdrop",$.innerHTML=`
      <div class="modal-box">
        <div class="sheet-handle"></div>
        <div class="composer-top">
          <input class="note-title-input" id="modal-task-title" value="${ae(d.title)}" placeholder="কাজের নাম" />
          <div style="display:flex;gap:4px;">
            <button type="button" class="icon-btn" style="color:var(--c-blue);" id="modal-task-dictate" title="মুখে বলে বিবরণ লিখুন">${r.mic}</button>
            <button type="button" class="icon-btn" style="color:var(--c-rose);" id="modal-task-delete" title="মুছুন">${r.trash}</button>
          </div>
        </div>

        ${d.createdAt?`
          <div style="font-size:0.75rem;color:var(--text-secondary);margin-top:-6px;">
            তৈরি: ${ae(it(d.createdAt))}
          </div>
        `:""}

        <div class="field-group">
          <label>বিবরণ</label>
          <textarea class="note-body-input" id="modal-task-details" style="min-height:66px;border:1px solid var(--border-subtle);border-radius:10px;padding:10px;" placeholder="অতিরিক্ত তথ্য...">${ae(d.details||"")}</textarea>
        </div>

        <div class="field-group">
          <label class="modal-section-label">${r.bell} রিমাইন্ডার তারিখ ও সময়</label>
          <div class="quick-preset-row">
            <button type="button" class="date-chip" data-modal-day="0">আজ</button>
            <button type="button" class="date-chip" data-modal-day="1">আগামীকাল</button>
            <button type="button" class="date-chip" data-modal-day="2">২ দিন পর</button>
          </div>
          <div class="reminder-grid-2">
            <input type="date" class="text-field" style="width:100%;min-width:0;height:40px;" id="modal-task-date" value="${ae(d.dueDate||"")}" />
            <input type="time" class="text-field" style="width:100%;min-width:0;height:40px;" id="modal-task-time" value="${ae(d.dueTime||"")}" />
          </div>
        </div>

        <div class="field-group">
          <label>প্রায়োরিটি</label>
          <div class="priority-pill-group">
            ${Qn.map(I=>`
              <button
                type="button"
                class="priority-pill prio-${I} ${v===I?"active":""}"
                data-modal-priority="${I}"
              >${en[I].label}</button>`).join("")}
          </div>
        </div>

        <div class="field-group">
          <label class="modal-section-label">${r.volume} রিমাইন্ডার ভয়েস / সাউন্ড</label>
          <div class="reminder-sound-row">
            <select class="text-field" style="flex:1;min-width:0;height:40px;" id="modal-task-sound">
              ${ta(i,m,d.soundId)}
            </select>
            <button
              type="button"
              class="play-preview-btn ${b===S?"playing":""}"
              id="modal-play-selected-btn"
              data-target-sound="${S}"
              title="শুনুন"
            >
              ${b===S?r.stop:r.play}
            </button>
          </div>
        </div>

        <div class="reminder-grid-2">
          <div class="field-group" style="min-width:0;">
            <label>রিপিট</label>
            <select class="text-field" style="width:100%;min-width:0;height:40px;" id="modal-task-repeat">
              ${fn(d.repeat)}
            </select>
          </div>
          <div class="field-group" style="min-width:0;">
            <label>লিস্ট</label>
            <select class="text-field" style="width:100%;min-width:0;height:40px;" id="modal-task-list">
              ${u.map(I=>`<option value="${I.id}" ${d.listId===I.id?"selected":""}>${ae(I.name)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field-group">
          <label>সাব-টাস্ক</label>
          <div class="note-checklist">
            ${(d.subtasks||[]).map((I,U)=>`
              <div class="check-row ${I.completed?"done":""}">
                <input type="checkbox" data-tmodal-subcheck="${U}" ${I.completed?"checked":""} />
                <input type="text" class="check-edit-input" data-tmodal-subtext="${U}" value="${ae(I.title)}" placeholder="সাব-টাস্ক..." />
                <button type="button" class="icon-btn" data-tmodal-subdel="${U}" style="width:28px;height:28px;">${r.close}</button>
              </div>`).join("")}
            <div class="subtask-add-row">
              <input type="text" class="text-field" id="tmodal-new-sub-input" placeholder="নতুন সাব-টাস্ক লিখে যোগ করুন..." />
              <button type="button" class="btn-ghost" id="tmodal-add-sub" style="height:36px;padding:0 11px;color:var(--c-blue);flex-shrink:0;">
                ${r.plus} যোগ
              </button>
            </div>
          </div>
        </div>

        <div class="composer-footer">
          <button type="button" class="btn-ghost" id="tmodal-cancel">বাতিল</button>
          <button type="button" class="btn-primary" id="tmodal-save">সেভ করুন</button>
        </div>
      </div>
    `,document.body.appendChild($);const x=$.querySelector("#modal-task-sound"),p=$.querySelector("#modal-play-selected-btn"),O=$.querySelector("#modal-task-date"),h=$.querySelector("#modal-task-time"),y=$.querySelector("#tmodal-new-sub-input");$.querySelectorAll("[data-modal-priority]").forEach(I=>{I.addEventListener("click",()=>{v=I.dataset.modalPriority||"normal",$.querySelectorAll("[data-modal-priority]").forEach(U=>{U.classList.toggle("active",U.dataset.modalPriority===v)})})}),x?.addEventListener("change",()=>{ge();const I=x.value||T;p&&(p.dataset.targetSound=I),B()}),p?.addEventListener("click",()=>{zt(x?.value||T)}),$.querySelectorAll("[data-modal-day]").forEach(I=>{I.addEventListener("click",()=>{const U=Number(I.dataset.modalDay)||0;O&&(O.value=fe(U)),h&&!h.value&&(h.value="09:00")})});const E=async()=>{ge();const I=$.querySelector("#modal-task-title")?.value?.trim()||d.title,U=$.querySelector("#modal-task-details")?.value??"";let J=O?.value??"";const Z=h?.value??"",ue=x?.value??"",xe=$.querySelector("#modal-task-repeat")?.value||"none",de=$.querySelector("#modal-task-list")?.value||d.listId,ee=$.querySelectorAll("[data-tmodal-subtext]");Z&&!J&&(J=fe(0)),Z&&await lt(),await N(F=>{const M=F.tasks.find(re=>re.id===d.id);M&&(M.title=I,M.details=U,M.dueDate=J,M.dueTime=Z,M.soundId=ue,M.priority=v,M.repeat=J?xe:"none",M.listId=de,ee.forEach(re=>{const be=Number(re.dataset.tmodalSubtext);M.subtasks[be]&&(M.subtasks[be].title=re.value)}),M.subtasks=(M.subtasks||[]).filter(re=>re.title.trim().length>0),M.updatedAt=Date.now())})};$.addEventListener("click",async I=>{I.target===$&&(await E(),n.editingTaskId=null,l())}),$.querySelector("#tmodal-cancel")?.addEventListener("click",()=>{ge(),n.editingTaskId=null,l()}),$.querySelector("#tmodal-save")?.addEventListener("click",async()=>{await E(),n.editingTaskId=null,l()}),$.querySelector("#modal-task-dictate")?.addEventListener("click",async()=>{try{e("বাংলায় কথা বলুন...");const I=await Nt("bn-BD");if(!I)return;const U=$.querySelector("#modal-task-details");U&&(U.value=U.value?`${U.value.trim()} ${I}`:I)}catch(I){e(String(I?.message||I||"ভয়েস টাইপিং ব্যর্থ"))}}),$.querySelector("#modal-task-delete")?.addEventListener("click",async()=>{ge();const I=d.id;n.editingTaskId=null,await N(U=>{const J=U.tasks.find(Z=>Z.id===I);J&&(J.deleted=!0,J.updatedAt=Date.now())}),e("টাস্ক মুছে ফেলা হয়েছে",{actionLabel:"ফিরিয়ে আনুন",onAction:async()=>{await N(U=>{const J=U.tasks.find(Z=>Z.id===I);J&&(J.deleted=!1,J.updatedAt=Date.now())})}})});const k=async()=>{const I=(y?.value||"").trim();if(!I){e("সাব-টাস্কের নাম লিখুন"),y?.focus();return}await E(),await N(U=>{const J=U.tasks.find(Z=>Z.id===d.id);J&&(J.subtasks=J.subtasks||[],J.subtasks.push({id:le(),title:I,completed:!1}),J.updatedAt=Date.now())}),setTimeout(()=>document.getElementById("tmodal-new-sub-input")?.focus(),20)};$.querySelector("#tmodal-add-sub")?.addEventListener("click",k),y?.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),k())}),$.querySelectorAll("[data-tmodal-subcheck]").forEach(I=>{I.addEventListener("change",async()=>{const U=Number(I.dataset.tmodalSubcheck);await E(),await N(J=>{const Z=J.tasks.find(ue=>ue.id===d.id);Z?.subtasks?.[U]&&(Z.subtasks[U].completed=I.checked,Z.updatedAt=Date.now())})})}),$.querySelectorAll("[data-tmodal-subdel]").forEach(I=>{I.addEventListener("click",async()=>{const U=Number(I.dataset.tmodalSubdel);await E(),await N(J=>{const Z=J.tasks.find(ue=>ue.id===d.id);Z?.subtasks&&(Z.subtasks.splice(U,1),Z.updatedAt=Date.now())})})})}function K(g,T,l){if(document.getElementById("sound-studio-modal")?.remove(),!n.soundStudioOpen)return;const d=Tt(),u=Gt(),i=ce().settings?.playInVibrateMode!==!1,m=document.createElement("div");m.id="sound-studio-modal",m.className="modal-backdrop",m.innerHTML=`
      <div class="modal-box" style="max-width:460px;">
        <div class="sheet-handle"></div>
        <div class="composer-top">
          <div class="modal-title-group">
            <span class="tasks-title-icon" style="background:var(--c-amber-soft);color:var(--c-amber);">${r.volume}</span>
            <h3>রিমাইন্ডার ভয়েস ও সাউন্ড</h3>
          </div>
          <button class="icon-btn" id="close-sound-studio">${r.close}</button>
        </div>

        <div class="modal-subcopy">
          পাশের প্লে বাটনে ট্যাপ করে শুনে দেখুন এবং যেকোনো একটিকে ডিফল্ট রিমাইন্ডার হিসেবে সিলেক্ট করুন। চাইলে নিজের পছন্দমতো অডিও ফাইলও যুক্ত করতে পারবেন।
        </div>

        <div class="sound-studio-list">
          ${d.map(b=>{const v=b.id===T,$=u===b.id;return`
                <div class="sound-card ${v?"selected":""}" data-select-default-sound="${b.id}">
                  <button
                    type="button"
                    class="play-preview-btn ${$?"playing":""}"
                    data-preview-sound="${b.id}"
                    title="বাজিয়ে শুনুন"
                  >
                    ${$?r.stop:r.play}
                  </button>
                  <div class="sound-meta">
                    <div class="sound-title">
                      <span>${ae(b.name)}</span>
                      ${b.isCustom?'<span class="tag-badge" style="color:var(--c-teal);background:var(--c-teal-soft);">কাস্টম</span>':""}
                    </div>
                    <div class="sound-transcript">${ae(b.transcript||"")}</div>
                  </div>
                  ${b.isCustom?`
                    <button type="button" class="icon-btn" style="width:28px;height:28px;color:var(--c-rose);" data-delete-custom-sound="${b.id}" title="মুছুন">
                      ${r.trash}
                    </button>
                  `:""}
                  <span class="sound-radio">${v?r.check:""}</span>
                </div>
              `}).join("")}
        </div>

        <button type="button" class="setting-toggle-row" id="btn-toggle-vibrate-media">
          <span class="setting-toggle-left">
            <span style="color:var(--c-teal);display:inline-flex;">${r.volume}</span>
            <span>ভাইব্রেট মোডেও মিডিয়া সাউন্ডে বাজবে</span>
          </span>
          <span class="toggle-pill ${i?"is-on":""}">${i?"চালু":"বন্ধ"}</span>
        </button>

        <div id="exact-alarm-perm-slot"></div>

        <div class="studio-footer">
          <div class="studio-footer-actions">
            <label class="studio-action-btn" style="color:var(--c-blue);">
              ${r.upload} <span>অডিও যোগ করুন</span>
              <input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg" id="inp-upload-custom-sound" hidden />
            </label>
            <button type="button" class="studio-action-btn" id="btn-test-reminder-notif" style="border-color:rgba(245,158,11,0.38);color:var(--c-amber);">
              ${r.bell} <span>টেস্ট (৩ সেঃ)</span>
            </button>
          </div>
          <button class="btn-primary studio-done-btn" id="done-sound-studio">সম্পন্ন</button>
        </div>
      </div>
    `,document.body.appendChild(m),Gn().then(b=>{const v=m.querySelector("#exact-alarm-perm-slot");!v||!m.isConnected||!b?.needsPermission||(v.innerHTML=`
        <button type="button" class="setting-toggle-row" id="btn-grant-exact-alarm">
          <span class="setting-toggle-left">
            <span style="color:var(--c-amber);display:inline-flex;">${r.bell}</span>
            <span>সঠিক সময়ে অ্যালার্ম অনুমতি</span>
          </span>
          <span class="toggle-pill" style="background:var(--c-amber-soft);color:var(--c-amber);">অনুমতি দিন</span>
        </button>
      `,v.querySelector("#btn-grant-exact-alarm")?.addEventListener("click",()=>{zn()}))});const S=()=>{ge(),n.soundStudioOpen=!1,m.remove()};m.addEventListener("click",b=>{b.target===m&&S()}),m.querySelector("#close-sound-studio")?.addEventListener("click",S),m.querySelector("#done-sound-studio")?.addEventListener("click",S),m.querySelector("#btn-toggle-vibrate-media")?.addEventListener("click",async()=>{const b=ce().settings?.playInVibrateMode===!1;await Ae({playInVibrateMode:b}),await fa(b),e(b?"ভাইব্রেট মোডেও মিডিয়া সাউন্ড চালু":"ভাইব্রেট মোডে সাইলেন্ট রাখা হয়েছে"),l()}),m.querySelector("#btn-test-reminder-notif")?.addEventListener("click",async()=>{const b=m.querySelector("#btn-test-reminder-notif");b&&(b.disabled=!0);try{await so(T),e("৩ সেকেন্ড পর রিমাইন্ডার নোটিফিকেশন ও সাউন্ড আসবে")}catch(v){e(String(v?.message||v||"নোটিফিকেশন পারমিশন চালু করুন"))}finally{b&&(b.disabled=!1)}}),m.querySelectorAll("[data-preview-sound]").forEach(b=>{b.addEventListener("click",v=>{v.stopPropagation(),zt(b.dataset.previewSound)})}),m.querySelectorAll("[data-select-default-sound]").forEach(b=>{b.addEventListener("click",async v=>{if(v.target.closest("[data-preview-sound]")||v.target.closest("[data-delete-custom-sound]"))return;const $=b.dataset.selectDefaultSound;await Ae({defaultSoundId:$}),ot(g.tasks||[]);const x=Re($);e(`ডিফল্ট সাউন্ড: ${x.name}`),l()})}),m.querySelectorAll("[data-delete-custom-sound]").forEach(b=>{b.addEventListener("click",async v=>{v.stopPropagation();const $=b.dataset.deleteCustomSound;await Ja($),await N(x=>{const p=(x.customSounds||[]).find(O=>O.id===$);p&&(p.deleted=!0,p.dataUrl="",p.updatedAt=Date.now())}),T===$&&await Ae({defaultSoundId:Be}),ot(g.tasks||[]),e("কাস্টম অডিও মুছে ফেলা হয়েছে"),l()})}),m.querySelector("#inp-upload-custom-sound")?.addEventListener("change",async b=>{const v=b.target.files?.[0];if(!v)return;const $=v.name.replace(/\.[^.]+$/,""),x=await he({title:"কাস্টম রিমাইন্ডারের নাম দিন",placeholder:"যেমন: আমার ভয়েস রিমাইন্ডার",initialValue:$,confirmText:"সেভ করুন"});if(x!==null)try{const p=await Xa(v,x||$);await N(O=>{O.customSounds=Array.isArray(O.customSounds)?O.customSounds:[],O.customSounds.push({id:p.id,name:p.name,transcript:p.transcript,dataUrl:p.dataUrl,fileName:p.fileName,channelId:p.channelId,isCustom:!0,createdAt:p.createdAt,updatedAt:Date.now(),deleted:!1})}),await Ae({defaultSoundId:p.id}),ot(g.tasks||[]),e(`"${p.name}" যুক্ত ও ডিফল্ট করা হয়েছে`),l(),zt(p.id)}catch(p){e(String(p?.message||p||"অডিও যুক্ত করা যায়নি"))}})}function W(){w(),ge(),n.activeListId="default",n.sortBy="due",n.quickTitle="",n.quickDate="",n.quickTime="",n.quickRepeat="none",n.quickSoundId="",n.showReminderBar=!1,n.newModalOpen=!1,n.newDraft=null,n.editingTaskId=null,n.soundStudioOpen=!1,n.focusOpen=!1,n.focusRunning=!1,n.focusMinutes=25,n.focusTotalSec=1500,n.focusRemainingSec=1500,n.focusTaskId=""}return{render:P,addTaskFromNote:z,focusQuickTask:_,openTaskEdit:q,openNewTaskModal:R,resetState:W}}const $a=["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"],Ao=["রবি","সোম","মঙ্গল","বুধ","বৃহঃ","শুক্র","শনি"],Io=["০","১","২","৩","৪","৫","৬","৭","৮","৯"];function Ye(e){return String(e).replace(/\d/g,a=>Io[Number(a)])}function gt(e=""){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _o(e,a){if(!e)return"";const[n,o,s]=e.split("-").map(Number);if(!n||!o||!s)return e;const t=`${Ye(s)} ${$a[o-1]} ${Ye(n)}`;return e===a?`আজ (${t})`:t}function Do({showToast:e,onSelectTaskEdit:a}){const n=new Date;let o={viewYear:n.getFullYear(),viewMonth:n.getMonth(),selectedDate:pe(n)};function s(t,c,f,w){const A=pe(new Date),C=(c.tasks||[]).filter(L=>!L.deleted),D=(c.notes||[]).filter(L=>!L.deleted&&!L.trashed),q=new Map,R=L=>(q.has(L)||q.set(L,{pendingTasks:0,doneTasks:0,notes:0}),q.get(L));C.forEach(L=>{if(!L.dueDate)return;const j=R(L.dueDate);L.completed?j.doneTasks+=1:j.pendingTasks+=1}),D.forEach(L=>{if(!L.createdAt)return;const j=pe(new Date(L.createdAt));R(j).notes+=1});const B=C.filter(L=>!L.completed&&L.dueDate===A).length,_=C.filter(L=>!L.completed&&L.dueDate&&L.dueDate<A).length,z=D.filter(L=>L.createdAt&&pe(new Date(L.createdAt))===A).length,te=new Date(o.viewYear,o.viewMonth,1).getDay(),oe=new Date(o.viewYear,o.viewMonth+1,0).getDate(),ie=[];for(let L=0;L<te;L++)ie.push('<div style="min-height:44px;"></div>');for(let L=1;L<=oe;L++){const j=String(o.viewMonth+1).padStart(2,"0"),K=String(L).padStart(2,"0"),W=`${o.viewYear}-${j}-${K}`,g=q.get(W),T=W===A,l=W===o.selectedDate,d=[];if(g?.pendingTasks>0){const u=W<A?"var(--c-rose)":"var(--c-blue)";d.push(`<span class="cal-dot" style="background:${u};"></span>`)}g?.doneTasks>0&&d.push('<span class="cal-dot" style="background:var(--c-emerald);"></span>'),g?.notes>0&&d.push('<span class="cal-dot" style="background:var(--c-amber);"></span>'),ie.push(`
        <button
          type="button"
          class="cal-day ${T?"today":""} ${l?"selected":""}"
          data-cal-date="${W}"
        >
          <span>${Ye(L)}</span>
          ${d.length>0?`<span class="cal-dots">${d.join("")}</span>`:'<span style="height:5px;"></span>'}
        </button>
      `)}const P=C.filter(L=>L.dueDate===o.selectedDate).sort((L,j)=>Number(L.completed)-Number(j.completed)||(L.dueTime||"99:99").localeCompare(j.dueTime||"99:99")),H=D.filter(L=>L.createdAt&&pe(new Date(L.createdAt))===o.selectedDate).sort((L,j)=>j.createdAt-L.createdAt);t.innerHTML=`
      <div class="cal-wrap">
        <div class="cal-header">
          <div class="cal-header-left">
            <span class="tasks-title-icon" style="background:var(--c-teal-soft);color:var(--c-teal);width:32px;height:32px;border-radius:10px;">
              ${r.calendar}
            </span>
            <div>
              <div class="cal-header-title">আজ ও ক্যালেন্ডার</div>
              <div class="cal-header-sub">তারিখ অনুযায়ী রিমাইন্ডার ও তৈরি করা নোট</div>
            </div>
          </div>
          ${o.selectedDate!==A||o.viewMonth!==new Date().getMonth()||o.viewYear!==new Date().getFullYear()?`
            <button type="button" class="date-chip selected" id="cal-jump-today">
              ${r.clock} আজকে ফিরুন
            </button>
          `:""}
        </div>

        <!-- Symmetric 3-Column Summary Cards -->
        <div class="cal-stats-grid">
          <div class="cal-stat-card stat-blue">
            <div class="cal-stat-top">
              <span>আজকের কাজ</span>
              <span style="color:var(--c-blue);display:inline-flex;">${r.tasks}</span>
            </div>
            <div class="cal-stat-val" style="color:var(--c-blue);">${Ye(B)} টি</div>
          </div>

          <div class="cal-stat-card stat-amber">
            <div class="cal-stat-top">
              <span>আজকের নোট</span>
              <span style="color:var(--c-amber);display:inline-flex;">${r.bulb}</span>
            </div>
            <div class="cal-stat-val" style="color:var(--c-amber);">${Ye(z)} টি</div>
          </div>

          <div class="cal-stat-card ${_>0?"stat-rose":"stat-emerald"}">
            <div class="cal-stat-top">
              <span>মেয়াদ পার</span>
              <span style="color:${_>0?"var(--c-rose)":"var(--c-emerald)"};display:inline-flex;">${r.bell}</span>
            </div>
            <div class="cal-stat-val" style="color:${_>0?"var(--c-rose)":"var(--c-emerald)"};">${Ye(_)} টি</div>
          </div>
        </div>

        <!-- Monthly Calendar Card -->
        <div class="cal-surface-card">
          <div class="cal-month-nav">
            <button type="button" class="icon-btn" id="cal-prev-month" title="আগের মাস">${r.arrowLeft}</button>
            <div class="cal-month-title">
              ${$a[o.viewMonth]} ${Ye(o.viewYear)}
            </div>
            <button type="button" class="icon-btn" id="cal-next-month" title="পরের মাস">${r.chevronRight}</button>
          </div>

          <div class="cal-grid">
            ${Ao.map(L=>`<div class="cal-weekday">${L}</div>`).join("")}
            ${ie.join("")}
          </div>

          <div class="cal-legend-row">
            <span class="cal-legend-item"><span class="cal-dot" style="background:var(--c-blue);"></span> নির্ধারিত কাজ</span>
            <span class="cal-legend-item"><span class="cal-dot" style="background:var(--c-emerald);"></span> সম্পন্ন কাজ</span>
            <span class="cal-legend-item"><span class="cal-dot" style="background:var(--c-amber);"></span> তৈরি করা নোট</span>
          </div>
        </div>

        <!-- Selected Day Details -->
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div class="section-label" style="font-size:0.88rem;color:var(--text-primary);margin:0;">
            ${r.calendar}
            <span>${gt(_o(o.selectedDate,A))}</span>
          </div>

          ${P.length===0&&H.length===0?`
            <div class="empty-state" style="padding:26px 14px;background:var(--bg-surface);border-radius:14px;border:1px solid var(--border-subtle);">
              <div class="empty-icon-circle" style="background:var(--c-teal-soft);color:var(--c-teal);">${r.calendar}</div>
              <div>এই তারিখে কোনো নির্ধারিত কাজ বা তৈরি করা নোট নেই</div>
            </div>
          `:""}

          ${P.length>0?`
            <div class="cal-agenda-card">
              <div class="cal-agenda-heading" style="color:var(--c-blue);">
                ${r.bell} কাজ ও রিমাইন্ডার (${Ye(P.length)})
              </div>
              ${P.map(L=>`
                  <div class="task-item ${L.completed?"completed":""}" style="box-shadow:none;background:var(--bg-app);">
                    <div class="task-main-row">
                      <button type="button" class="task-circle ${L.completed?"checked":L.starred?"starred-ring":""}" data-cal-toggle-task="${L.id}">
                        ${L.completed?r.check:""}
                      </button>
                      <div class="task-content" data-cal-edit-task="${L.id}">
                        <div class="task-title-text">${gt(L.title)}</div>
                        ${L.dueTime?`<div class="task-badges"><span class="due-pill today">${r.clock} ${gt(Ln(L.dueTime))}</span></div>`:""}
                      </div>
                    </div>
                  </div>
                `).join("")}
            </div>
          `:""}

          ${H.length>0?`
            <div style="display:flex;flex-direction:column;gap:8px;">
              <div class="cal-agenda-heading" style="color:var(--c-amber);">
                ${r.bulb} এই দিনে তৈরি করা নোট (${Ye(H.length)})
              </div>
              <div class="notes-masonry">
                ${H.map(L=>{const j=!!L.locked,K=j?"":L.type==="checklist"?(L.checklist||[]).map(g=>g.text).filter(Boolean).slice(0,3).join(" • "):(L.content||"").slice(0,120),W=Xt({color:L.color,customColor:L.customColor,bgImage:L.bgImage,isLocked:j});return`
                      <article class="note-card ${W.extraClass}" ${W.styleAttr} data-cal-open-note="${L.id}">
                        <div class="note-card-header">
                          <div class="note-card-title">${gt(L.title||(j?"গোপন নোট":"নোট"))}</div>
                          ${j?`<span style="color:var(--c-amber);display:inline-flex;">${r.lock}</span>`:""}
                        </div>
                        ${j?`
                          <div class="locked-blur-wrap">
                            <div class="locked-blur-content" aria-hidden="true">
                              <div>একান্ত ব্যক্তিগত নোট এবং গোপনীয় তথ্য এখানে সংরক্ষিত রয়েছে।</div>
                              <div>পাসওয়ার্ড অথবা ফিঙ্গারপ্রিন্ট দিয়ে আনলক করুন।</div>
                            </div>
                          </div>
                        `:K?`
                          <div class="note-card-body">${gt(K)}</div>
                        `:""}
                        <div class="note-card-footer">
                          <div class="note-timestamp">${gt(it(L.createdAt))}</div>
                        </div>
                      </article>
                    `}).join("")}
              </div>
            </div>
          `:""}
        </div>
      </div>
    `,t.querySelector("#cal-prev-month")?.addEventListener("click",()=>{o.viewMonth===0?(o.viewMonth=11,o.viewYear-=1):o.viewMonth-=1,f()}),t.querySelector("#cal-next-month")?.addEventListener("click",()=>{o.viewMonth===11?(o.viewMonth=0,o.viewYear+=1):o.viewMonth+=1,f()}),t.querySelector("#cal-jump-today")?.addEventListener("click",()=>{const L=new Date;o.viewYear=L.getFullYear(),o.viewMonth=L.getMonth(),o.selectedDate=pe(L),f()}),t.querySelectorAll("[data-cal-date]").forEach(L=>{L.addEventListener("click",()=>{o.selectedDate=L.dataset.calDate,f()})}),t.querySelectorAll("[data-cal-toggle-task]").forEach(L=>{L.addEventListener("click",async()=>{const j=L.dataset.calToggleTask;let K=!1;await N(W=>{const g=W.tasks.find(T=>T.id===j);if(g){if(!g.completed&&g.repeat&&g.repeat!=="none"&&g.dueDate){const T=En(g);if(T){g.dueDate=T,g.updatedAt=Date.now(),K=!0;return}}g.completed=!g.completed,g.completedAt=g.completed?Date.now():null,g.updatedAt=Date.now()}}),K&&e&&e("আজকের কাজ সম্পন্ন — পরবর্তী রিমাইন্ডার সেট হয়েছে")})}),t.querySelectorAll("[data-cal-edit-task]").forEach(L=>{L.addEventListener("click",()=>{a&&a(L.dataset.calEditTask,f)})}),t.querySelectorAll("[data-cal-open-note]").forEach(L=>{L.addEventListener("click",()=>{w&&w(L.dataset.calOpenNote)})})}return{render:s}}function Te(e=""){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Co(e){return e?e.deliveryType==="email"?`আপনার টেলিগ্রামে যুক্ত জিমেইলে (${e.emailPattern||"Email"}) কোড পাঠানো হয়েছে।`:e.deliveryType==="app"?"আপনার টেলিগ্রাম অ্যাপে পাঠানো ৫ সংখ্যার কোডটি লিখুন।":e.deliveryType==="sms"?"আপনার ফোন নম্বরে পাঠানো SMS কোডটি লিখুন।":"আপনার প্রাপ্ত ভেরিফিকেশন কোডটি লিখুন।":"আপনার টেলিগ্রামে পাঠানো কোডটি লিখুন।"}function qo({showToast:e,onAuthenticated:a}){let n="choose",o=!1,s="",t="",c="",f="",w="",A=null,C="";function D(){n="choose",o=!1,s="",c="",f="",C=""}async function q(){if(n==="tg-qr")try{(await Se(()=>import("./telegramSync-DC9pGUXY.js"),[],import.meta.url)).cancelTelegramQrLogin()}catch{}}function R(P){n=P,s=""}async function B(P,H){const L=!!P.telegramUser;await Ae({authProvider:L?"dual":"google",googleUser:H,user:P.user?.name&&P.user.provider!=="local"?P.user:H})}async function _(P,H){const L=!!P.googleUser;await Ae({authProvider:L?"dual":"telegram",telegramUser:H,user:P.user?.name&&P.user.provider!=="local"?P.user:H})}async function z(P,H){s="",o=!0,H();try{const L=await ca(P.googleClientId);await B(P,L),o=!1,e(`জিমেইল (${L.email||L.name}) যুক্ত হয়েছে`),He(),a()}catch(L){o=!1,s=String(L?.message||L||"Google লগইন সম্পন্ন হয়নি"),e&&e(s),H()}}async function Y(P,H){s="",o=!0,H();try{const j=await(await Se(()=>import("./telegramSync-DC9pGUXY.js"),[],import.meta.url)).checkExistingTelegramSession(P.tgApiId,P.tgApiHash);if(j){await _(P,j),o=!1,e(`টেলিগ্রাম (${j.name}) যুক্ত হয়েছে`),He(),a();return}o=!1,n="tg-phone",H(),setTimeout(()=>document.getElementById("inp-tg-phone")?.focus(),20)}catch(L){o=!1,s=String(L?.message||L||""),n="tg-phone",H()}}async function te(P,H){s="",C="",n="tg-qr",H();try{const j=await(await Se(()=>import("./telegramSync-DC9pGUXY.js"),[],import.meta.url)).startTelegramQrLogin(P.tgApiId,P.tgApiHash,{onQrSvg:K=>{C=K,H()},onScanned:()=>{e("যাচাই করা হচ্ছে...")},getPassword:async()=>await he({title:"Two-Step পাসওয়ার্ড",placeholder:"আপনার টেলিগ্রাম পাসওয়ার্ড লিখুন",confirmText:"নিশ্চিত করুন",inputType:"password"})||""});await _(P,j),e(`টেলিগ্রাম (${j.name}) যুক্ত হয়েছে`),He(),a()}catch(L){if(n!=="tg-qr")return;s=String(L?.message||L||"QR লগইন সম্পন্ন হয়নি"),n="tg-phone",H()}}function oe(P,H,L,{isModal:j=!1,onCloseModal:K=null}={}){let W="";n==="choose"?W=`
        <div class="auth-hero">
          <div class="auth-logo-wrap">${r.logo}</div>
          <h1>Niche Notes</h1>
          <p>আপনার নোট এবং কাজের তালিকা সিঙ্ক করতে সাইন ইন করুন</p>
        </div>

        ${s?`<div class="error-banner">${Te(s)}</div>`:""}

        <div class="auth-buttons">
          <button class="provider-btn" id="btn-login-telegram" ${o?"disabled":""}>
            ${r.telegram}
            <span>${o?"অপেক্ষা করুন...":"Continue with Telegram"}</span>
          </button>

          <button class="provider-btn" id="btn-login-google" ${o?"disabled":""}>
            ${r.google}
            <span>${o?"অপেক্ষা করুন...":"Continue with Google"}</span>
          </button>
        </div>

        ${j?"":`
          <button class="btn-ghost" id="btn-continue-local" style="width:100%;height:38px;">
            এখন সাইন ইন ছাড়াই ব্যবহার করুন
          </button>
        `}

        ${!j&&!Ne.isNativePlatform()?`
          <div class="auth-web-links">
            ${`<a href="${Te(ke.APK_DOWNLOAD_URL)}" download="${Te(ke.APK_FILENAME)}" class="auth-web-link-btn" id="auth-apk-download-btn">${r.download}<span>Android APK ডাউনলোড</span></a>`}
            ${kn()?`<a href="${Te(ke.STORE_PAGE_URL)}" class="auth-web-link-btn auth-web-back">${r.arrowLeft}<span>Niche Notes পেজে ফিরুন</span></a>`:""}
          </div>
        `:""}
      `:n==="tg-phone"?W=`
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="icon-btn" id="auth-back-btn" style="margin-left:-8px;">${r.arrowLeft}</button>
          <h3 style="font-size:1.02rem;font-weight:600;">ফোন নম্বর দিন</h3>
        </div>
        ${s?`<div class="error-banner">${Te(s)}</div>`:""}
        <form id="tg-phone-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="field-group">
            <label>আপনার টেলিগ্রাম নম্বর</label>
            <input
              type="tel"
              inputmode="tel"
              class="text-field"
              id="inp-tg-phone"
              placeholder="017XXXXXXXX বা +88017XXXXXXXX"
              value="${Te(t)}"
              required
            />
          </div>
          <button type="submit" class="btn-primary" style="height:44px;width:100%;" ${o?"disabled":""}>
            ${o?"কোড পাঠানো হচ্ছে...":"পরবর্তী"}
          </button>
        </form>
        <button class="btn-ghost desktop-only" id="btn-switch-qr" style="width:100%;">
          ${r.qr} QR কোড দিয়ে লগইন
        </button>
      `:n==="tg-code"?W=`
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="icon-btn" id="btn-back-phone" style="margin-left:-8px;">${r.arrowLeft}</button>
          <h3 style="font-size:1.02rem;font-weight:600;">কোড যাচাই করুন</h3>
        </div>
        <div class="info-banner">
          ${Te(Co(A))}
        </div>
        ${s?`<div class="error-banner">${Te(s)}</div>`:""}
        <form id="tg-code-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="field-group">
            <input
              type="text"
              inputmode="numeric"
              class="text-field code-field"
              id="inp-tg-code"
              placeholder="-----"
              maxlength="8"
              value="${Te(c)}"
              autocomplete="one-time-code"
              required
            />
          </div>
          <button type="submit" class="btn-primary" style="height:44px;width:100%;" ${o?"disabled":""}>
            ${o?"যাচাই হচ্ছে...":"লগইন করুন"}
          </button>
        </form>
        ${A?.nextType&&A.nextType!=="none"?`
          <button class="btn-ghost" id="btn-resend-code" style="width:100%;">পুনরায় কোড পাঠান</button>
        `:""}
      `:n==="tg-2fa"?W=`
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="icon-btn" id="btn-back-phone" style="margin-left:-8px;">${r.arrowLeft}</button>
          <h3 style="font-size:1.02rem;font-weight:600;">পাসওয়ার্ড দিন</h3>
        </div>
        <div class="info-banner">
          আপনার অ্যাকাউন্টে টু-স্টেপ পাসওয়ার্ড চালু আছে।${w?` ইঙ্গিত: ${Te(w)}`:""}
        </div>
        ${s?`<div class="error-banner">${Te(s)}</div>`:""}
        <form id="tg-2fa-form" style="display:flex;flex-direction:column;gap:12px;">
          <input type="password" class="text-field" id="inp-tg-pwd" placeholder="পাসওয়ার্ড" required />
          <button type="submit" class="btn-primary" style="height:44px;width:100%;" ${o?"disabled":""}>
            ${o?"যাচাই হচ্ছে...":"নিশ্চিত করুন"}
          </button>
        </form>
      `:n==="tg-qr"&&(W=`
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="icon-btn" id="btn-cancel-qr" style="margin-left:-8px;">${r.arrowLeft}</button>
          <h3 style="font-size:1.02rem;font-weight:600;">QR স্ক্যান করুন</h3>
        </div>
        <div class="info-banner">
          ফোনে Telegram খুলে Settings &gt; Devices &gt; Link Desktop Device থেকে স্ক্যান করুন।
        </div>
        <div class="qr-box">
          ${C||'<div style="padding:48px;color:#111;font-size:0.84rem;">লোড হচ্ছে...</div>'}
        </div>
      `),P.innerHTML=j?`<div class="modal-box" style="max-width:390px;">
          <div class="sheet-handle"></div>
          ${K?`<div style="display:flex;justify-content:flex-end;margin-bottom:-10px;"><button class="icon-btn" id="close-auth-modal">${r.close}</button></div>`:""}
          ${W}
        </div>`:`<div class="auth-screen"><div class="auth-card">${W}</div></div>`,ie(P,H,L,K)}function ie(P,H,L,j){P.querySelector("#close-auth-modal")?.addEventListener("click",async()=>{await q(),D(),j&&j()}),P.querySelector("#btn-login-google")?.addEventListener("click",()=>{z(H,L)}),P.querySelector("#btn-login-telegram")?.addEventListener("click",()=>{Y(H,L)}),P.querySelector("#btn-continue-local")?.addEventListener("click",async()=>{await Ae({authProvider:"local",user:{provider:"local",name:"অফলাইন",email:""}}),a()}),P.querySelector("#auth-apk-download-btn")?.addEventListener("click",()=>{e&&e("Niche Notes APK ডাউনলোড শুরু হয়েছে")}),P.querySelector("#auth-back-btn")?.addEventListener("click",async()=>{if(await q(),s="",j){D(),j();return}n="choose",L()}),P.querySelector("#tg-phone-form")?.addEventListener("submit",async K=>{K.preventDefault(),t=P.querySelector("#inp-tg-phone")?.value?.trim()||"",s="",o=!0,L();try{const g=await(await Se(()=>import("./telegramSync-DC9pGUXY.js"),[],import.meta.url)).sendTelegramLoginCode(H.tgApiId,H.tgApiHash,t);if(o=!1,g.phone&&(t=g.phone),g.alreadyLoggedIn){await _(H,g.user),e(`টেলিগ্রাম (${g.user.name}) যুক্ত হয়েছে`),He(),a();return}A=g,n="tg-code",L(),setTimeout(()=>P.querySelector("#inp-tg-code")?.focus(),20)}catch(W){o=!1,s=String(W?.message||W||"কোড পাঠানো যায়নি"),L()}}),P.querySelector("#btn-switch-qr")?.addEventListener("click",()=>{te(H,L)}),P.querySelector("#btn-cancel-qr")?.addEventListener("click",async()=>{await q(),s="",n="tg-phone",L()}),P.querySelector("#btn-back-phone")?.addEventListener("click",()=>{s="",n="tg-phone",L()}),P.querySelector("#btn-resend-code")?.addEventListener("click",async()=>{o=!0,s="",L();try{A=await(await Se(()=>import("./telegramSync-DC9pGUXY.js"),[],import.meta.url)).resendTelegramLoginCode(H.tgApiId,H.tgApiHash),o=!1,e("পুনরায় কোড পাঠানো হয়েছে"),L()}catch(K){o=!1,s=String(K?.message||K||""),L()}}),P.querySelector("#tg-code-form")?.addEventListener("submit",async K=>{if(K.preventDefault(),c=P.querySelector("#inp-tg-code")?.value?.trim()||"",!!c){o=!0,s="",L();try{const g=await(await Se(()=>import("./telegramSync-DC9pGUXY.js"),[],import.meta.url)).verifyTelegramCode(H.tgApiId,H.tgApiHash,c);if(o=!1,g.needPassword){w=g.hint||"",n="tg-2fa",L();return}await _(H,g.user),D(),e(`টেলিগ্রাম (${g.user.name}) যুক্ত হয়েছে`),He(),a()}catch(W){o=!1,s=String(W?.message||W||""),L()}}}),P.querySelector("#tg-2fa-form")?.addEventListener("submit",async K=>{K.preventDefault(),f=P.querySelector("#inp-tg-pwd")?.value||"",o=!0,s="",L();try{const g=await(await Se(()=>import("./telegramSync-DC9pGUXY.js"),[],import.meta.url)).verifyTelegram2FA(H.tgApiId,H.tgApiHash,f);o=!1,await _(H,g),D(),e(`টেলিগ্রাম (${g.name}) যুক্ত হয়েছে`),He(),a()}catch(W){o=!1,s=String(W?.message||W||""),L()}})}return{render:oe,resetState:D,setStep:R,handleGoogleClick:z,cleanupQrIfActive:q}}const na=document.getElementById("app");let Qe="",Ie="notes",bn=!0,Ze=!1,Rt=!1,wt=!1;const Cn=document.createElement("div");Cn.className="toast-container";document.body.appendChild(Cn);function ve(e,a={}){const{actionLabel:n="",onAction:o=null,duration:s=2400}=a||{},t=!!(n&&typeof o=="function"),c=document.createElement("div");if(c.className=t?"toast has-action":"toast",t){const w=document.createElement("span");w.className="toast-msg",w.textContent=e;const A=document.createElement("button");A.type="button",A.className="toast-action-btn",A.textContent=n;let C=!1;A.addEventListener("click",()=>{C||(C=!0,c.remove(),o())}),c.appendChild(w),c.appendChild(A)}else c.textContent=e;Cn.appendChild(c);const f=t?a?.duration||4200:s;setTimeout(()=>{c.isConnected&&(c.style.opacity="0",c.style.transition="opacity 0.2s",setTimeout(()=>c.remove(),220))},f)}const At=Eo({showToast:ve,onOpenLinkedNote:async e=>{Ie="notes",Me(),await dt.openNoteById(e,Ce)}}),To=Do({showToast:ve,onSelectTaskEdit:(e,a)=>At.openTaskEdit(e,a)}),dt=$o({showToast:ve,onCloseMobileDrawer:()=>{Ze=!1,Me()},onOpenSettings:()=>{Rt=!0,Ue()},renderCalendarPane:(e,a,n,o)=>{To.render(e,a,n,o)},onSendNoteToTasks:async e=>{await At.addTaskFromNote(e);const{settings:a}=ce();a.tasksPanelOpen||await Ae({tasksPanelOpen:!0})}}),We=qo({showToast:ve,onAuthenticated:()=>{wt=!1,Ce()}});function Ee(e=""){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let mn=!1;const yn=Ne.isNativePlatform();function Ce(){const{vault:e,settings:a}=ce();if(!e||!a)return;if(!a.authProvider){mn=!1,We.render(na,a,Ce);return}const n=!yn&&kn();let o=!1;if(!yn)try{o=sessionStorage.getItem("nn_web_apk_bar_dismissed")!=="1"}catch{o=!0}if(!mn){na.innerHTML=`
      <div class="app-shell">
        <header class="topbar">
          <div class="topbar-left">
            <div class="brand">
              ${r.logo}
              <span>Niche Notes</span>
            </div>
          </div>

          <div class="search-wrap">
            ${r.search}
            <input
              type="text"
              class="search-input"
              id="global-search-input"
              placeholder="নোট বা কাজ খুঁজুন..."
              value="${Ee(Qe)}"
            />
            <button class="search-clear" id="search-clear-btn" style="display:none;" title="মুছুন">${r.close}</button>
          </div>

          <div class="topbar-actions">
            <button class="icon-btn desktop-only" id="toggle-tasks-pane-btn" title="টাস্ক প্যানেল">
              ${r.panelRight}
            </button>

            <button class="user-chip" id="user-account-btn" title="প্রোফাইল ও সেটিংস"></button>

            <button class="icon-btn" id="sidebar-toggle-btn" title="মেনু">
              ${r.menu}
            </button>
          </div>
        </header>

        ${o?`
          <div class="web-apk-bar" id="web-apk-bar" role="region" aria-label="Android APK ও স্টোর লিংক">
            <div class="web-apk-bar-left">
              <img src="./logo.png" alt="Niche Notes" class="web-apk-bar-logo" />
              <span class="web-apk-bar-text">
                <strong>Niche Notes Web</strong><span class="web-apk-bar-sub"> · অফলাইন অ্যালার্ম ও দ্রুত অভিজ্ঞতার জন্য Android অ্যাপ নিন</span>
              </span>
            </div>
            <div class="web-apk-bar-actions">
              ${`<a href="${Ee(ke.APK_DOWNLOAD_URL)}" download="${Ee(ke.APK_FILENAME)}" class="web-apk-cta" id="web-apk-download-btn">${r.download}<span>APK ডাউনলোড</span></a>`}
              ${n?`<a href="${Ee(ke.STORE_PAGE_URL)}" class="web-apk-store-link">${r.arrowLeft}<span>পেজে ফিরুন</span></a>`:""}
              <button type="button" class="web-apk-close" id="web-apk-bar-close" title="বন্ধ করুন" aria-label="বন্ধ করুন">
                ${r.close}
              </button>
            </div>
          </div>
        `:""}

        <div class="drawer-backdrop" id="drawer-backdrop"></div>

        <main class="workspace" id="main-workspace" data-mobile-tab="${Ie}">
          <aside class="nav-sidebar" id="nav-sidebar-mount"></aside>
          <section class="notes-pane" id="notes-mount"></section>
          <aside class="tasks-pane" id="tasks-mount"></aside>
        </main>

        <button class="mobile-fab" id="mobile-fab-btn" aria-label="নতুন যোগ করুন">
          ${r.plus}
        </button>

        <nav class="mobile-bottom-nav" aria-label="প্রধান নেভিগেশন">
          <button class="mobile-tab-btn" id="mob-tab-notes" type="button">
            <span class="mob-tab-pill">${r.bulb}</span>
            <span class="mobile-tab-label">নোটস</span>
          </button>
          <button class="mobile-tab-btn" id="mob-tab-tasks" type="button">
            <span class="mob-tab-pill">${r.tasks}</span>
            <span class="mobile-tab-label" id="mob-tasks-label">টাস্কস</span>
          </button>
        </nav>
      </div>
    `,mn=!0;const s=document.getElementById("global-search-input"),t=document.getElementById("search-clear-btn");s?.addEventListener("input",c=>{Qe=c.target.value,t.style.display=Qe?"inline-flex":"none",Jt()}),t?.addEventListener("click",()=>{Qe="",s.value="",t.style.display="none",Jt()}),document.getElementById("sidebar-toggle-btn")?.addEventListener("click",()=>{window.innerWidth<=880?Ze=!Ze:bn=!bn,Me()}),document.getElementById("drawer-backdrop")?.addEventListener("click",()=>{Ze=!1,Me()}),document.getElementById("user-account-btn")?.addEventListener("click",()=>{Rt=!0,Ue()}),document.getElementById("toggle-tasks-pane-btn")?.addEventListener("click",()=>{const c=ce();Ae({tasksPanelOpen:!c.settings.tasksPanelOpen})}),document.getElementById("mobile-fab-btn")?.addEventListener("click",()=>{Ie==="notes"?dt.openNewNote(Ce):At.openNewTaskModal(Ce)}),document.getElementById("mob-tab-notes")?.addEventListener("click",()=>{Ie="notes",Me()}),document.getElementById("mob-tab-tasks")?.addEventListener("click",()=>{Ie="tasks",Me()}),document.getElementById("web-apk-download-btn")?.addEventListener("click",()=>{ve("Niche Notes APK ডাউনলোড শুরু হয়েছে")}),document.getElementById("web-apk-bar-close")?.addEventListener("click",()=>{try{sessionStorage.setItem("nn_web_apk_bar_dismissed","1")}catch{}document.getElementById("web-apk-bar")?.remove()})}Me(),Jt(),Ue()}function Me(){const{vault:e,settings:a,syncState:n,syncMessage:o}=ce();document.querySelector('meta[name="theme-color"]')?.setAttribute("content",a?.theme==="light"?"#ffffff":"#141926");const s=document.getElementById("nav-sidebar-mount");s&&(s.classList.toggle("collapsed",!bn&&window.innerWidth>880),s.classList.toggle("mobile-open",Ze)),document.getElementById("drawer-backdrop")?.classList.toggle("visible",Ze);const t=document.getElementById("user-account-btn");if(t){const q=a.googleUser||(a.authProvider==="google"?a.user:null),R=a.telegramUser||(a.authProvider==="telegram"?a.user:null),B=e.profile?.name||a.user?.name||q?.name||R?.name||"User",_=e.profile?.avatar||a.user?.avatar||q?.avatar||"",z=B.charAt(0).toUpperCase()||"U";t.innerHTML=`
      <span class="user-avatar">
        ${_?`<img src="${Ee(_)}" alt="" />`:a.authProvider==="local"?r.user:Ee(z)}
      </span>
      <span class="user-name-text">${Ee(B.split(" ")[0])}</span>
    `}const c=document.getElementById("toggle-tasks-pane-btn");c&&c.classList.toggle("active",!!a.tasksPanelOpen);const f=document.getElementById("main-workspace");f&&f.setAttribute("data-mobile-tab",Ie);const w=document.getElementById("tasks-mount");w&&w.classList.toggle("collapsed",!a.tasksPanelOpen);const A=document.getElementById("mobile-fab-btn");A&&A.classList.toggle("tasks-mode",Ie==="tasks");const C=(e.tasks||[]).filter(q=>!q.deleted&&!q.completed).length;document.getElementById("mob-tab-notes")?.classList.toggle("active-notes",Ie==="notes"),document.getElementById("mob-tab-tasks")?.classList.toggle("active-tasks",Ie==="tasks");const D=document.getElementById("mob-tasks-label");D&&(D.textContent=C>0?`টাস্কস (${C})`:"টাস্কস")}function Jt(){const{vault:e}=ce(),a=document.getElementById("nav-sidebar-mount"),n=document.getElementById("notes-mount"),o=document.getElementById("tasks-mount");a&&dt.renderSidebar(a,e,Ce),n&&dt.render(n,e,Qe,Ce),o&&At.render(o,e,Qe,Ce)}function Ue(){document.getElementById("account-settings-modal")?.remove(),document.getElementById("cloud-connect-modal")?.remove();const{vault:e,settings:a,syncState:n,googleAuthExpired:o}=ce();if(wt){const Y=document.createElement("div");Y.id="cloud-connect-modal",Y.className="modal-backdrop sub-modal-backdrop",document.body.appendChild(Y);const te=async()=>{await We.cleanupQrIfActive(),We.resetState(),wt=!1,Ue()};Y.addEventListener("click",oe=>{oe.target===Y&&te()}),We.render(Y,a,Ue,{isModal:!0,onCloseModal:()=>{wt=!1,Ue()}});return}if(!Rt)return;const s=(e.notes||[]).filter(Y=>!Y.deleted&&!Y.trashed).length,t=(e.tasks||[]).filter(Y=>!Y.deleted).length,c=!!(a.googleUser||a.authProvider==="google"),f=!!(a.telegramUser||a.authProvider==="telegram"),w=c&&(o||n==="auth_needed"),A=a.googleUser||(a.authProvider==="google"?a.user:null),C=a.telegramUser||(a.authProvider==="telegram"?a.user:null),D=e.profile?.name||a.user?.name||A?.name||C?.name||"ব্যবহারকারী",q=e.profile?.avatar||a.user?.avatar||A?.avatar||"",R=C?.handle||A?.email||C?.phone||"অটো-ব্যাকআপ ও ক্লাউড প্রোফাইল",B=D.charAt(0).toUpperCase()||"U",_=document.createElement("div");_.id="account-settings-modal",_.className="modal-backdrop",_.innerHTML=`
    <div class="modal-box" style="max-width:435px;gap:14px;">
      <div class="sheet-handle"></div>
      <div class="composer-top">
        <div class="modal-title-group">
          <span class="tasks-title-icon" style="background:var(--c-blue-soft);color:var(--c-blue);">${r.settings}</span>
          <h3>প্রোফাইল ও সেটিংস</h3>
        </div>
        <button class="icon-btn" id="close-acc-modal">${r.close}</button>
      </div>

      <!-- Profile Hero Card with Custom Avatar Upload (Synced to Gmail & Telegram) -->
      <div class="settings-hero-card">
        <label class="settings-avatar-label" title="প্রোফাইল ছবি পরিবর্তন করুন">
          ${q?`<img src="${Ee(q)}" alt="" />`:Ee(B)}
          <span class="settings-avatar-badge">
            ${r.camera}
          </span>
          <input type="file" accept="image/*" id="inp-profile-avatar" hidden />
        </label>

        <div class="settings-hero-meta">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="font-size:1rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${Ee(D)}</span>
            <button type="button" class="icon-btn" id="btn-edit-profile-name" style="width:24px;height:24px;" title="নাম পরিবর্তন করুন">${r.edit}</button>
          </div>
          <div style="font-size:0.79rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
            ${Ee(R)}
          </div>
          <div style="font-size:0.74rem;color:var(--c-emerald);font-weight:600;margin-top:2px;">
            ${s} টি নোট • ${t} টি কাজ • অটো-সিঙ্ক চালু
          </div>
        </div>
      </div>

      <!-- Dual Cloud Account Linking Cards (Google Drive + Telegram) -->
      <div class="settings-section">
        <div class="settings-section-title">
          ক্লাউড অ্যাকাউন্ট ও ব্যাকআপ লিংক (উভয়টি যুক্ত রাখা যাবে)
        </div>

        <!-- Google / Gmail Card -->
        <div class="cloud-link-card ${c&&!w?"connected":""}">
          <div class="cloud-link-main">
            <span style="display:inline-flex;flex-shrink:0;">${r.google}</span>
            <div style="min-width:0;flex:1;">
              <div style="font-size:0.87rem;font-weight:700;display:flex;align-items:center;gap:6px;">
                <span>Google (জিমেইল)</span>
                ${w?'<span class="due-pill overdue" style="font-size:0.68rem;padding:1px 7px;">মেয়াদ শেষ</span>':c?'<span class="due-pill today" style="font-size:0.68rem;padding:1px 7px;">সংযুক্ত</span>':""}
              </div>
              <div style="font-size:0.76rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${w?"সিঙ্ক চালু রাখতে আবার সাইন ইন করুন":c?Ee(A?.email||A?.name||"Google Drive অটো-ব্যাকআপ চালু"):"জিমেইল দিয়ে ব্যাকআপ ও লগইন যুক্ত করুন"}
              </div>
            </div>
          </div>
          ${c?w?'<button type="button" class="date-chip" id="btn-reconnect-google" style="flex-shrink:0;background:var(--c-amber-soft);color:var(--c-amber);border-color:rgba(245,158,11,0.4);">পুনরায় যুক্ত</button>':`<span style="color:var(--c-emerald);display:inline-flex;padding:4px;">${r.check}</span>`:`<button type="button" class="date-chip selected" id="btn-link-google" style="flex-shrink:0;">${r.plus} যুক্ত করুন</button>`}
        </div>

        <!-- Telegram Cloud Card -->
        <div class="cloud-link-card ${f?"connected":""}">
          <div class="cloud-link-main">
            <span style="display:inline-flex;flex-shrink:0;">${r.telegram}</span>
            <div style="min-width:0;flex:1;">
              <div style="font-size:0.87rem;font-weight:700;display:flex;align-items:center;gap:6px;">
                <span>Telegram ক্লাউড</span>
                ${f?'<span class="due-pill today" style="font-size:0.68rem;padding:1px 7px;">সংযুক্ত</span>':""}
              </div>
              <div style="font-size:0.76rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${f?Ee(C?.handle||C?.phone||C?.name||"Telegram অটো-ব্যাকআপ চালু"):"টেলিগ্রাম দিয়ে ব্যাকআপ ও লগইন যুক্ত করুন"}
              </div>
            </div>
          </div>
          ${f?`<span style="color:var(--c-emerald);display:inline-flex;padding:4px;">${r.check}</span>`:`<button type="button" class="date-chip selected" id="btn-link-telegram" style="flex-shrink:0;">${r.plus} যুক্ত করুন</button>`}
        </div>
      </div>

      <!-- Security, Theme & Local Backup Options -->
      <div class="settings-section">
        <div class="settings-section-title">অ্যাপ থিম, নিরাপত্তা ও ফাইল ব্যাকআপ</div>
        <button type="button" class="setting-toggle-row" id="btn-settings-theme-toggle">
          <span class="setting-toggle-left">
            <span style="color:${a.theme==="dark"?"var(--c-amber)":"var(--c-violet)"};display:inline-flex;">
              ${a.theme==="dark"?r.sun:r.moon}
            </span>
            <span>অ্যাপের থিম (${a.theme==="dark"?"ডার্ক মোড":"লাইট মোড"})</span>
          </span>
          <span class="toggle-pill ${a.theme==="dark"?"is-on":""}">${a.theme==="dark"?"লাইট করুন":"ডার্ক করুন"}</span>
        </button>

        <button type="button" class="setting-toggle-row" id="btn-settings-lock-pwd" style="justify-content:flex-start;">
          <span class="setting-toggle-left">
            <span style="color:var(--c-amber);display:inline-flex;">${r.lock}</span>
            <span>প্রাইভেট নোটের পাসওয়ার্ড সেটিংস</span>
          </span>
        </button>

        <div class="settings-dual-actions">
          <button class="studio-action-btn" id="btn-export-json">
            ${r.download} <span>ব্যাকআপ এক্সপোর্ট</span>
          </button>
          <label class="studio-action-btn">
            ${r.upload} <span>ব্যাকআপ ইমপোর্ট</span>
            <input type="file" accept="application/json" id="inp-import-json" hidden />
          </label>
        </div>
      </div>

      <div class="composer-footer" style="border-top:1px solid var(--border-subtle);padding-top:10px;">
        <button class="btn-ghost" id="acc-logout-btn" style="color:var(--c-rose);">
          ${r.logout} লগআউট
        </button>
        <button class="btn-primary" id="acc-done-btn">সম্পন্ন</button>
      </div>
    </div>
  `,document.body.appendChild(_);const z=()=>{Rt=!1,_.remove()};_.addEventListener("click",Y=>{Y.target===_&&z()}),_.querySelector("#close-acc-modal")?.addEventListener("click",z),_.querySelector("#acc-done-btn")?.addEventListener("click",z),_.querySelector("#inp-profile-avatar")?.addEventListener("change",async Y=>{const te=Y.target.files?.[0];if(te)try{const oe=await ht(te,256,.84);await N(ie=>{ie.profile={name:ie.profile?.name||D,avatar:oe,updatedAt:Date.now()}}),a.user&&await Ae({user:{...a.user,avatar:oe}}),ve("প্রোফাইল ছবি সেভ ও ক্লাউডে সিঙ্ক হচ্ছে")}catch{ve("ছবি যুক্ত করা যায়নি")}}),_.querySelector("#btn-edit-profile-name")?.addEventListener("click",async()=>{const Y=await he({title:"আপনার নাম পরিবর্তন করুন",initialValue:D,confirmText:"সেভ করুন"});if(!Y||!Y.trim())return;const te=Y.trim();await N(oe=>{oe.profile={name:te,avatar:oe.profile?.avatar||q,updatedAt:Date.now()}}),a.user&&await Ae({user:{...a.user,name:te}}),ve("প্রোফাইল নাম আপডেট হয়েছে")}),_.querySelector("#btn-link-google")?.addEventListener("click",async()=>{await We.handleGoogleClick(a,Ue)}),_.querySelector("#btn-reconnect-google")?.addEventListener("click",async()=>{await We.handleGoogleClick(a,Ue)}),_.querySelector("#btn-link-telegram")?.addEventListener("click",()=>{We.resetState(),We.setStep("tg-phone"),wt=!0,Ue()}),_.querySelector("#btn-settings-theme-toggle")?.addEventListener("click",async()=>{const Y=a.theme==="dark"?"light":"dark";await Ae({theme:Y})}),_.querySelector("#btn-settings-lock-pwd")?.addEventListener("click",async()=>{await dt.openLockSettingsDialog()}),_.querySelector("#btn-export-json")?.addEventListener("click",async()=>{const Y=`niche-notes-${pe(new Date)}.json`,te=JSON.stringify(e,null,2);let oe=!1;try{oe=Ne.isNativePlatform()}catch{oe=!1}if(oe){try{const L=new TextEncoder().encode(te);let j="";const K=32768;for(let T=0;T<L.length;T+=K)j+=String.fromCharCode(...L.subarray(T,T+K));const W=btoa(j),g=await ma({fileName:Y,mimeType:"application/json",base64Data:W,title:"ব্যাকআপ ফাইল সংরক্ষণ / শেয়ার করুন",mode:"download"});ve(g?.savedToDownloads?"Downloads ফোল্ডারে ব্যাকআপ সেভ হয়েছে":"ব্যাকআপ শেয়ার মেনু খোলা হয়েছে")}catch{ve("ব্যাকআপ এক্সপোর্ট করা যায়নি")}return}const ie=new Blob([te],{type:"application/json"}),P=URL.createObjectURL(ie),H=document.createElement("a");H.href=P,H.download=Y,H.style.display="none",document.body.appendChild(H),H.click(),H.remove(),setTimeout(()=>URL.revokeObjectURL(P),1e3),ve("ব্যাকআপ ডাউনলোড হয়েছে")}),_.querySelector("#inp-import-json")?.addEventListener("change",async Y=>{const te=Y.target.files?.[0];if(te)try{const oe=await te.text(),ie=JSON.parse(oe);if(!ie||typeof ie!="object"||!Array.isArray(ie.notes)&&!Array.isArray(ie.tasks))throw new Error("invalid backup structure");await N(P=>{const H=Kt(P,ie);P.notes=H.notes,P.tasks=H.tasks,P.taskLists=H.taskLists,P.labels=H.labels,P.folders=H.folders||[],P.customSounds=H.customSounds||[],P.security=H.security||P.security,P.profile=H.profile||P.profile}),await In(),z(),ve("ব্যাকআপ ইমপোর্ট হয়েছে")}catch{ve("সঠিক JSON ফাইল নির্বাচন করুন")}}),_.querySelector("#acc-logout-btn")?.addEventListener("click",async()=>{await Zt({title:"অ্যাকাউন্ট থেকে লগআউট করবেন?",message:"লগআউট করলে এই ফোনে থাকা লোকাল ডেটা পরিষ্কার হয়ে যাবে (ক্লাউডে সিঙ্ক করা ডেটা আপনার অ্যাকাউন্টে নিরাপদ থাকবে)।",confirmText:"হ্যাঁ, লগআউট করুন"})&&(z(),Qe="",Ie="notes",Ze=!1,dt.resetViewState(),At.resetState(),await co(),We.resetState(),Ce())})}"serviceWorker"in navigator&&(yn?navigator.serviceWorker.getRegistrations().then(e=>e.forEach(a=>a.unregister())).catch(()=>{}):window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})}));lo((e,a)=>{if(a?.syncOnly){Me(),Rt&&!wt&&Ue();return}Ce()});function xa(e){return e instanceof Element&&!!e.closest('input, textarea, [contenteditable="true"]')}document.addEventListener("selectstart",e=>{xa(e.target)||e.preventDefault()});document.addEventListener("contextmenu",e=>{xa(e.target)||e.preventDefault()});window.__nnHandleBack=()=>{const e=document.getElementById("note-quick-actions-sheet");if(e)return e.click(),!0;const a=document.querySelector(".sub-modal-backdrop")||document.querySelector(".modal-backdrop");if(a)return a.click(),!0;if(Ze)return Ze=!1,Me(),!0;if(Ie==="tasks")return Ie="notes",Me(),!0;if(Qe){Qe="";const n=document.getElementById("global-search-input"),o=document.getElementById("search-clear-btn");return n&&(n.value=""),o&&(o.style.display="none"),Jt(),!0}return!!dt.handleBackPress(Ce)};document.addEventListener("backbutton",e=>{window.__nnHandleBack&&window.__nnHandleBack()&&e.preventDefault()});ro().then(()=>{io({getTasks:()=>ce().vault?.tasks||[],getDefaultSoundId:()=>ce().settings?.defaultSoundId||"voice_bn_somoy",getPlayInVibrate:()=>ce().settings?.playInVibrateMode!==!1,onToast:ve,onReminderAction:async({taskId:e,action:a})=>{if(a==="done")await N(n=>{const o=n.tasks.find(s=>s.id===e);if(o){if(o.repeat&&o.repeat!=="none"&&o.dueDate){const s=En(o);if(s){o.dueDate=s,o.updatedAt=Date.now();return}}o.completed=!0,o.completedAt=Date.now(),o.updatedAt=Date.now()}}),ve("কাজটি সম্পন্ন করা হয়েছে");else if(a==="snooze10"){const n=(ce().vault?.tasks||[]).find(o=>o.id===e);if(n&&(!n.repeat||n.repeat==="none")){const o=new Date(Date.now()+6e5);await N(s=>{const t=s.tasks.find(c=>c.id===e);t&&(t.dueDate=pe(o),t.dueTime=rt(o),t.updatedAt=Date.now())})}ve("১০ মিনিট পর আবার রিমাইন্ডার দেবে")}else a==="open"&&(Ie="tasks",Me(),At.openTaskEdit(e,Ce))}})});export{wn as W,Se as _,Et as r};
